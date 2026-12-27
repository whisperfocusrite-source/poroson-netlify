// Poroson Retail POS server on Netlify Functions, storing in Netlify Blobs.
// The shop is always taken from the signed-in session, never from the request.
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { promisify } from 'node:util';
import { getStore } from '@netlify/blobs';

export const config = { path: '/api/*' };

const scrypt = promisify(crypto.scrypt);
const DAY = 86400000;
const MAX = 4_000_000; // largest compressed shop (base64 characters); a Netlify function request is capped at 6 MB
const PLANS = [{ id: 1, name: 'Starter', price: 50000, max_staff: 3 }, { id: 2, name: 'Business', price: 120000, max_staff: 15 }, { id: 3, name: 'Pro', price: 250000, max_staff: 100 }];
const NAMES = { shop: 'sid', admin: 'aid' };
const sha = (v) => crypto.createHash('sha256').update(String(v)).digest('hex');
const rand = (n = 8) => crypto.randomBytes(n).toString('hex');

class Fail extends Error { constructor(status, message) { super(message); this.status = status; } }
const need = (ok, message, status = 400) => { if (!ok) throw new Fail(status, message); };
const text = (v, label, max) => {
  const s = typeof v === 'string' ? v.trim() : '';
  need(s && s.length <= max, `${label} is missing or too long`);
  return s;
};
const int = (v, label, min, max) => { need(Number.isInteger(v) && v >= min && v <= max, `${label} is not valid`); return v; };
const password = (v) => { need(typeof v === 'string' && v.length >= 8 && v.length <= 100, 'Password needs at least 8 characters'); return v; };

async function hash(secret) {
  const salt = crypto.randomBytes(16);
  return salt.toString('hex') + ':' + (await scrypt(secret, salt, 32)).toString('hex');
}
async function matches(secret, stored) {
  const [salt, key] = (stored || '00:00').split(':');
  const got = await scrypt(String(secret), Buffer.from(salt, 'hex'), 32);
  const want = Buffer.from(key, 'hex');
  return want.length === got.length && crypto.timingSafeEqual(got, want);
}

// ---- storage ----
const db = () => getStore({ name: 'poroson', consistency: 'strong' });
const read = (key) => db().get(key, { type: 'json' });
const write = (key, value, opts) => db().setJSON(key, value, opts);
const listAll = async (prefix) => {
  const { blobs } = await db().list({ prefix });
  return (await Promise.all(blobs.map((b) => read(b.key)))).filter(Boolean);
};
// Change a record only if nobody else changed it in between.
async function update(key, change) {
  for (let i = 0; i < 6; i++) {
    const cur = await db().getWithMetadata(key, { type: 'json' });
    const next = change(cur?.data ?? null);
    const { modified } = await write(key, next, cur ? { onlyIfMatch: cur.etag } : { onlyIfNew: true });
    if (modified) return next;
  }
  throw new Fail(503, 'The server is busy. Try again.');
}

// Every try is counted before the password is checked, so parallel guessing cannot slip past.
const attempt = (key, limit) => update('fail/' + sha(key), (f) => {
  const live = f && f.until > Date.now();
  need(!live || f.count < limit, 'Too many tries. Wait 15 minutes.', 429);
  return live ? { count: f.count + 1, until: f.until } : { count: 1, until: Date.now() + 900000 };
});
const forgive = (key) => db().delete('fail/' + sha(key));

const plans = async () => (await read('plans')) || PLANS;
const account = async (id) => {
  const a = /^[a-f0-9]{16}$/.test(id) && (await read('account/' + id));
  need(a, 'Shop not found', 404);
  return a;
};
const until = (a) => Math.max(a.trial_ends, a.paid_until);
async function subscription(a) {
  const u = until(a), all = await plans();
  return { until: u, active: u > Date.now(), days: Math.max(0, Math.ceil((u - Date.now()) / DAY)), trial: a.paid_until < Date.now() && a.trial_ends > Date.now(), plan: all.find((p) => p.id === a.plan_id) || all[0] };
}

function unpack(z) {
  need(typeof z === 'string' && z.length > 0, 'Shop data is missing');
  need(z.length <= MAX, 'The shop data is too large for this server', 413);
  let d, json;
  try { json = zlib.gunzipSync(Buffer.from(z, 'base64'), { maxOutputLength: 40_000_000 }).toString(); d = JSON.parse(json); } catch { throw new Fail(400, 'Shop data is damaged'); }
  need(d && d.v === 1 && d.shop && Array.isArray(d.users) && d.users.length && Array.isArray(d.products) && Array.isArray(d.sales), 'Shop data is damaged');
  return d;
}
const staffCount = (d) => d.users.filter((u) => u && u.role !== 'owner').length;

// ---- sign-in ----
const cookie = (req, kind) => new RegExp(`(?:^|;\\s*)${NAMES[kind]}=([a-f0-9]{64})`).exec(req.headers.get('cookie') || '')?.[1];
const setCookie = (kind, value, seconds) => `${NAMES[kind]}=${value}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${seconds}`;
async function startSession(cookies, kind, uid, epoch) {
  const token = rand(32), days = kind === 'admin' ? 1 : 30;
  await write('session/' + sha(token), { kind, uid, epoch, expires: Date.now() + days * DAY });
  cookies.push(setCookie(kind, token, days * 86400));
}
const adminStamp = () => sha((process.env.SUPERADMIN_EMAIL || '') + '\n' + (process.env.SUPERADMIN_PASSWORD || ''));
async function whoami(req, kind) {
  const token = cookie(req, kind);
  const s = token && (await read('session/' + sha(token)));
  if (!s || s.kind !== kind || s.expires < Date.now()) return null;
  if (kind === 'admin') return s.epoch === adminStamp() ? { email: process.env.SUPERADMIN_EMAIL } : null;
  const a = await read('account/' + s.uid);
  return a && a.epoch === s.epoch ? a : null;
}

// ---- routes ----
const routes = {};
const route = (key, who, handler) => { routes[key] = { who, handler }; };

route('POST /api/register', 'public', async ({ body, cookies, ip }) => {
  await attempt('reg:' + ip, 5);
  const name = text(body.shop, 'Shop name', 60);
  const email = text(body.email, 'Email', 120).toLowerCase();
  need(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email), 'Email is not valid');
  need(typeof body.z === 'string' && body.z.length < 100000 && staffCount(unpack(body.z)) === 0, 'Shop data is damaged');
  const secret = await hash(password(body.password));
  const id = rand();
  const claimed = await write('email/' + sha(email), { id }, { onlyIfNew: true });
  need(claimed.modified, 'That email already has an account', 409);
  await write('data/' + id, { version: 1, z: body.z });
  await write('account/' + id, { id, name, email, secret, epoch: 0, trial_ends: Date.now() + 14 * DAY, paid_until: 0, plan_id: 1, suspended: 0, created: Date.now() });
  await startSession(cookies, 'shop', id, 0);
  return { ok: true };
});

route('POST /api/login', 'public', async ({ body, cookies, ip }) => {
  const email = text(body.email, 'Email', 120).toLowerCase();
  await attempt(`login:${email}:${ip}`, 5);
  await attempt('login:' + email, 30);
  const ref = await read('email/' + sha(email));
  const a = ref && (await read('account/' + ref.id));
  const ok = await matches(body.password ?? '', a?.secret);
  need(a && ok, 'Email or password is wrong', 401);
  await forgive(`login:${email}:${ip}`);
  await forgive('login:' + email);
  await startSession(cookies, 'shop', a.id, a.epoch);
  return { ok: true };
});

route('POST /api/admin/login', 'public', async ({ body, cookies, ip }) => {
  const { SUPERADMIN_EMAIL: email, SUPERADMIN_PASSWORD: pass } = process.env;
  need(email && pass && pass.length >= 10, 'Admin is not set up. Add SUPERADMIN_EMAIL and SUPERADMIN_PASSWORD (10 or more characters) in Netlify, then redeploy.', 503);
  await attempt('admin:' + ip, 5);
  const same = (a, b) => crypto.timingSafeEqual(Buffer.from(sha(a)), Buffer.from(sha(b)));
  const okEmail = same(String(body.email ?? '').trim().toLowerCase(), email.trim().toLowerCase());
  const okPass = same(body.password ?? '', pass);
  need(okEmail && okPass, 'Email or password is wrong', 401);
  await forgive('admin:' + ip);
  await startSession(cookies, 'admin', 'admin', adminStamp());
  return { ok: true };
});

const signOut = (kind) => async ({ req, cookies }) => {
  const token = cookie(req, kind);
  if (token) await db().delete('session/' + sha(token));
  cookies.push(setCookie(kind, '', 0));
  return { ok: true };
};
route('POST /api/logout', 'public', signOut('shop'));
route('POST /api/admin/logout', 'public', signOut('admin'));

// ---- a shop's own data ----
route('GET /api/data', 'shop', async ({ shop, query }) => {
  const d = await read('data/' + shop.id);
  return { version: d.version, account: { id: shop.id, email: shop.email, sub: await subscription(shop) }, z: Number(query.get('v')) === d.version ? undefined : d.z };
});

route('POST /api/data', 'shop', async ({ shop, body }) => {
  const sub = await subscription(shop);
  need(sub.active, 'Your subscription has ended. Your data is safe. Renew to continue.', 402);
  const cur = await db().getWithMetadata('data/' + shop.id, { type: 'json' });
  // Refuse to overwrite a newer copy saved by another device.
  need(body.version === cur.data.version, 'Another device saved first.', 409);
  const next = unpack(body.z);
  const staff = staffCount(next);
  if (staff > sub.plan.max_staff) need(staff <= staffCount(unpack(cur.data.z)), `Your plan allows ${sub.plan.max_staff} staff besides owners. Upgrade to add more.`, 403);
  const { modified } = await write('data/' + shop.id, { version: cur.data.version + 1, z: body.z }, { onlyIfMatch: cur.etag });
  need(modified, 'Another device saved first.', 409);
  const name = String(next.shop.name || shop.name).slice(0, 60);
  if (name !== shop.name) await update('account/' + shop.id, (a) => ({ ...a, name }));
  return { version: cur.data.version + 1 };
});

route('POST /api/password', 'shop', async ({ shop, body, cookies, ip }) => {
  await attempt(`pw:${shop.id}:${ip}`, 5);
  need(await matches(body.old ?? '', shop.secret), 'Current password is wrong');
  const secret = await hash(password(body.password));
  const a = await update('account/' + shop.id, (x) => ({ ...x, secret, epoch: x.epoch + 1 }));
  await forgive(`pw:${shop.id}:${ip}`);
  await startSession(cookies, 'shop', a.id, a.epoch);
  return { ok: true };
});

// ---- subscription payments ----
const planName = (all, id) => all.find((p) => p.id === id)?.name || 'Plan';
route('GET /api/billing', 'shop', async ({ shop }) => {
  const all = await plans();
  const mine = await listAll(`pay/${shop.id}/`);
  return {
    plans: all,
    payments: mine.sort((a, b) => b.at - a.at).map((p) => ({ plan: planName(all, p.plan_id), months: p.months, amount: p.amount, trx: p.trx, status: p.status, at: p.at })),
    payTo: process.env.PAY_TO || 'Ask Poroson for the payment number.',
  };
});
route('POST /api/billing', 'shop', async ({ shop, body }) => {
  const plan = (await plans()).find((p) => p.id === body.plan);
  need(plan, 'Plan not found', 404);
  const months = int(body.months, 'Months', 1, 12);
  need(['bKash', 'Nagad', 'Bank'].includes(body.method), 'Choose how you paid');
  const trx = text(body.trx, 'Transaction ID', 40).toUpperCase();
  need((await listAll(`pay/${shop.id}/`)).filter((p) => p.status === 'pending').length < 3, 'You already have payments waiting for approval', 429);
  const claimed = await write(`trx/${body.method}/${sha(trx)}`, { shop: shop.id }, { onlyIfNew: true });
  need(claimed.modified, 'That transaction ID was already used', 409);
  const id = rand();
  await write(`pay/${shop.id}/${id}`, { id: `${shop.id}.${id}`, shop_id: shop.id, plan_id: plan.id, months, amount: plan.price * months, method: body.method, trx, status: 'pending', at: Date.now() });
  return { ok: true };
});

// ---- admin panel: accounts and subscriptions, never a shop's sales or customers ----
route('GET /api/admin/overview', 'admin', async () => {
  const all = await plans();
  const accounts = await listAll('account/');
  const names = new Map(accounts.map((a) => [a.id, a.name]));
  return {
    plans: all,
    shops: accounts.sort((a, b) => b.created - a.created).map(({ secret, epoch, plan_id, ...a }) => ({ ...a, plan: planName(all, plan_id) })),
    payments: (await listAll('pay/')).sort((a, b) => b.at - a.at).slice(0, 500).map((p) => ({ ...p, shop: names.get(p.shop_id) || 'Unknown', plan: planName(all, p.plan_id) })),
  };
});
route('POST /api/admin/payments/:id', 'admin', async ({ id, body }) => {
  const m = /^([a-f0-9]{16})\.([a-f0-9]{16})$/.exec(id);
  need(m, 'Payment not found', 404);
  // Deciding is a one-time change, so two clicks cannot add the months twice.
  const p = await update(`pay/${m[1]}/${m[2]}`, (x) => {
    need(x && x.status === 'pending', 'Payment not found or already decided', 404);
    return { ...x, status: body.approve === true ? 'approved' : 'rejected' };
  });
  if (body.approve === true) {
    await update('account/' + p.shop_id, (a) => ({ ...a, paid_until: Math.max(Date.now(), until(a)) + p.months * 30 * DAY, plan_id: p.plan_id }));
  } else await db().delete(`trx/${p.method}/${sha(p.trx)}`);
  return { ok: true };
});
route('POST /api/admin/shops/:id', 'admin', async ({ id, body }) => {
  await account(id);
  const secret = body.password !== undefined ? await hash(password(body.password)) : null;
  const days = body.days !== undefined ? int(body.days, 'Days', 1, 366) : 0;
  await update('account/' + id, (a) => ({
    ...a,
    ...(body.suspended !== undefined ? { suspended: body.suspended ? 1 : 0 } : {}),
    ...(days ? { trial_ends: Math.max(Date.now(), until(a)) + days * DAY } : {}),
    ...(secret ? { secret, epoch: a.epoch + 1 } : {}),
  }));
  return { ok: true };
});
route('POST /api/admin/plans/:id', 'admin', async ({ id, body }) => {
  const price = int(body.price, 'Price', 0, 1e9), max_staff = int(body.max_staff, 'Staff', 0, 10000);
  await update('plans', (cur) => {
    const all = cur || PLANS;
    need(all.some((p) => p.id === Number(id)), 'Plan not found', 404);
    return all.map((p) => (p.id === Number(id) ? { ...p, price, max_staff } : p));
  });
  return { ok: true };
});

export default async (req, context) => {
  const url = new URL(req.url);
  const cookies = [];
  const send = (status, value) => {
    const headers = new Headers({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    cookies.forEach((c) => headers.append('Set-Cookie', c));
    return new Response(JSON.stringify(value), { status, headers });
  };
  try {
    const m = /^(\/api\/admin\/(?:payments|shops|plans))\/([a-f0-9.]+)$/.exec(url.pathname);
    const r = routes[`${req.method} ${m ? m[1] + '/:id' : url.pathname}`];
    need(r, 'Not found', 404);
    // Other websites cannot send this header, which blocks forged requests.
    if (req.method === 'POST') need(req.headers.get('x-poroson') === '1', 'Request refused', 403);
    let shop = null;
    if (r.who === 'shop') {
      shop = await whoami(req, 'shop');
      need(shop, 'Please sign in', 401);
      need(!shop.suspended, 'This shop account is suspended. Contact Poroson.', 403);
    }
    if (r.who === 'admin') need(await whoami(req, 'admin'), 'Sign in as admin', 401);
    let body = {};
    if (req.method === 'POST') {
      const raw = await req.text();
      need(raw.length <= MAX + 1000, 'Request is too large', 413);
      try { body = JSON.parse(raw || '{}'); } catch { throw new Fail(400, 'Bad request'); }
      need(body && typeof body === 'object', 'Bad request');
    }
    return send(200, await r.handler({ req, shop, body, cookies, ip: context?.ip || 'unknown', query: url.searchParams, id: m?.[2] }));
  } catch (e) {
    if (e instanceof Fail) return send(e.status, { error: e.message });
    console.error(e);
    return send(500, { error: 'Something went wrong on the server' });
  }
};
