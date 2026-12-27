// Run: npm test   (uses Netlify's own local storage server)
import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { BlobsServer } from '@netlify/blobs/server';
import handler from './netlify/functions/api.mjs';

// The local storage server checks and writes in two steps. Netlify documents conditional writes as atomic,
// so run its writes one at a time here to behave the same way.
const put = BlobsServer.prototype.put;
let queue = Promise.resolve();
BlobsServer.prototype.put = function (...args) { const run = queue.then(() => put.apply(this, args)); queue = run.catch(() => {}); return run; };

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'poroson-'));
let server;
process.env.SUPERADMIN_EMAIL = 'admin@x.com';
process.env.SUPERADMIN_PASSWORD = 'admin-password-1';
test.before(async () => {
  server = new BlobsServer({ directory: dir, token: 'test' });
  const { port } = await server.start();
  const url = `http://127.0.0.1:${port}`;
  process.env.NETLIFY_BLOBS_CONTEXT = Buffer.from(JSON.stringify({ edgeURL: url, uncachedEdgeURL: url, token: 'test', siteID: 'site' })).toString('base64');
});
test.after(async () => { await server.stop(); fs.rmSync(dir, { recursive: true, force: true }); });

function client(ip = '1.1.1.1') {
  const jar = {};
  return async (p, body, headers = {}) => {
    const req = new Request('http://x' + p, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { cookie: Object.values(jar).join('; '), 'X-Poroson': '1', ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const res = await handler(req, { ip });
    for (const set of res.headers.getSetCookie()) { const pair = set.split(';')[0]; jar[pair.split('=')[0]] = pair; }
    return { status: res.status, body: await res.json() };
  };
}
const is = async (status, p) => { const r = await p; assert.equal(r.status, status, JSON.stringify(r.body)); return r.body; };
const shop = (name, staff = 0) => zlib.gzipSync(JSON.stringify({ v: 1, shop: { name }, products: [], sales: [], users: [{ id: 1, role: 'owner' }, ...Array.from({ length: staff }, (_, i) => ({ id: i + 2, role: 'cashier' }))] })).toString('base64');
const nameIn = (z) => JSON.parse(zlib.gunzipSync(Buffer.from(z, 'base64'))).shop.name;
const register = async (name, ip) => {
  const c = client(ip);
  await is(200, c('/api/register', { shop: name, email: name + '@x.com', password: 'password123', z: shop(name) }));
  return c;
};
let A, B, admin;

test('each shop only ever gets its own data', async () => {
  A = await register('alpha', '2.2.2.2');
  B = await register('beta', '3.3.3.3');
  admin = client();
  await is(200, admin('/api/admin/login', { email: 'admin@x.com', password: 'admin-password-1' }));
  const a = await is(200, A('/api/data'));
  assert.equal(nameIn(a.z), 'alpha');
  assert.equal(nameIn((await is(200, B('/api/data?id=' + a.account.id))).z), 'beta');
  await is(200, B('/api/data', { id: a.account.id, version: 1, z: shop('beta changed') }));
  assert.equal(nameIn((await is(200, A('/api/data'))).z), 'alpha');
  await is(409, client()('/api/register', { shop: 'x', email: 'alpha@x.com', password: 'password123', z: shop('x') }));
});

test('an older copy cannot overwrite a newer one, even at the same moment', async () => {
  const v = (await is(200, A('/api/data'))).version;
  const results = await Promise.all([A('/api/data', { version: v, z: shop('alpha') }), A('/api/data', { version: v, z: shop('alpha') })]);
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 409]);
});

test('signed out, forged and wrong-role requests are refused', async () => {
  await is(401, client()('/api/data'));
  await is(401, client()('/api/admin/overview'));
  await is(401, A('/api/admin/overview'));
  await is(401, admin('/api/data'));
  await is(403, A('/api/data', { version: 1, z: shop('x') }, { 'X-Poroson': '' }));
});

test('admin never receives shop data or passwords', async () => {
  const o = await is(200, admin('/api/admin/overview'));
  assert.equal(o.shops.length, 2);
  const s = JSON.stringify(o);
  assert.ok(!s.includes('secret') && !s.includes('"z"') && !s.includes('"users"'));
});

test('plan staff limit', async () => {
  const v = (await is(200, A('/api/data'))).version;
  await is(403, A('/api/data', { version: v, z: shop('alpha', 4) }));
  await is(200, A('/api/data', { version: v, z: shop('alpha', 3) }));
});

test('expiry, one-time approval, suspension, password reset, plans', async () => {
  const d = await is(200, B('/api/data'));
  const id = d.account.id;
  const { getStore } = await import('@netlify/blobs');
  const store = getStore({ name: 'poroson', consistency: 'strong' });
  await store.setJSON('account/' + id, { ...(await store.get('account/' + id, { type: 'json' })), trial_ends: 1 });
  await is(402, B('/api/data', { version: d.version, z: shop('beta') }));
  await is(200, B('/api/billing', { plan: 2, months: 1, method: 'bKash', trx: 'abc1' }));
  await is(409, A('/api/billing', { plan: 2, months: 1, method: 'bKash', trx: 'ABC1' }));
  const p = (await is(200, admin('/api/admin/overview'))).payments[0];
  const twice = await Promise.all([admin('/api/admin/payments/' + p.id, { approve: true }), admin('/api/admin/payments/' + p.id, { approve: true })]);
  assert.deepEqual(twice.map((r) => r.status).sort(), [200, 404]);
  assert.equal((await is(200, B('/api/data'))).account.sub.days, 30);
  await is(200, B('/api/data', { version: d.version, z: shop('beta') }));
  assert.equal((await is(200, B('/api/billing'))).payments[0].status, 'approved');
  await is(200, admin('/api/admin/shops/' + id, { suspended: true }));
  await is(403, B('/api/data'));
  await is(200, admin('/api/admin/shops/' + id, { suspended: false, password: 'brand-new-pass' }));
  await is(401, B('/api/data'));
  await is(200, B('/api/login', { email: 'beta@x.com', password: 'brand-new-pass' }));
  await is(200, B('/api/password', { old: 'brand-new-pass', password: 'another-pass-1' }));
  await is(200, B('/api/data'));
  await is(200, admin('/api/admin/plans/1', { price: 60000, max_staff: 5 }));
  assert.equal((await is(200, B('/api/billing'))).plans[0].price, 60000);
  await is(200, admin('/api/admin/logout', {}));
  await is(401, admin('/api/admin/overview'));
});

test('password guessing gets locked', async () => {
  const g = client('9.9.9.9');
  for (let i = 0; i < 5; i++) await is(401, g('/api/login', { email: 'alpha@x.com', password: 'wrong-pass' }));
  await is(429, g('/api/login', { email: 'alpha@x.com', password: 'password123' }));
});
