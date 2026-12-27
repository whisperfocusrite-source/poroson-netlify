"use strict";
const KEY='poroson_retail_v1';
const FRAMED=window.self!==window.top; /* hosted preview blocks printing and downloads */
const TYPES={
 grocery:['Grocery / Super shop',[['Miniket rice','মিনিকেট চাল','Rice','kg',68,78,120],['Soybean oil 5L','সয়াবিন তেল ৫লি','Oil','pcs',800,860,24],['Sugar','চিনি','Grocery','kg',105,120,60],['Red lentil','মসুর ডাল','Grocery','kg',115,135,45],['Salt 1kg','লবণ','Grocery','pcs',34,42,80],['Eggs (dozen)','ডিম (ডজন)','Fresh','pcs',130,148,4],['Milk powder 500g','গুঁড়া দুধ','Dairy','pcs',390,440,18],['Tea 400g','চা পাতা','Beverage','pcs',190,225,30],['Biscuit pack','বিস্কুট','Snacks','pcs',22,30,150],['Bath soap','সাবান','Care','pcs',48,60,90]]],
 pharmacy:['Pharmacy',[['Paracetamol 500mg (strip)','প্যারাসিটামল','Tablet','pcs',9,12,200],['Antacid suspension','অ্যান্টাসিড সিরাপ','Syrup','pcs',78,95,40],['ORS sachet','ওরস্যালাইন','Other','pcs',5,6,500],['Vitamin C (strip)','ভিটামিন সি','Tablet','pcs',16,22,80],['Antiseptic liquid 100ml','অ্যান্টিসেপটিক','Care','pcs',48,60,35],['Gauze bandage','গজ ব্যান্ডেজ','Surgical','pcs',14,20,60],['Digital thermometer','থার্মোমিটার','Device','pcs',150,220,3],['Hand sanitizer','স্যানিটাইজার','Care','pcs',70,95,25]]],
 clothing:['Clothing & Fashion',[['Cotton panjabi','পাঞ্জাবি','Men','pcs',850,1350,20,'L / White'],['Formal shirt','শার্ট','Men','pcs',600,990,32,'M / Blue'],['Jeans pant','জিন্স','Men','pcs',750,1200,18,'32'],['Cotton saree','সুতি শাড়ি','Women','pcs',950,1550,15,'Red'],['Three-piece','থ্রি-পিস','Women','pcs',1100,1800,12,'Free size'],['Kids T-shirt','টি-শার্ট','Kids','pcs',180,320,40,'6-7 yrs'],['Scarf','ওড়না','Women','pcs',160,280,3],['Fabric','থান কাপড়','Fabric','meter',130,190,85]]],
 electronics:['Electronics & Mobile',[['Smartphone 6/128','স্মার্টফোন','Phone','pcs',14500,16500,8],['Feature phone','বাটন ফোন','Phone','pcs',1150,1450,15],['Fast charger','চার্জার','Accessory','pcs',280,450,40],['USB-C cable','ক্যাবল','Accessory','pcs',90,180,75],['Earbuds','ইয়ারবাড','Audio','pcs',750,1200,20],['Power bank 10000','পাওয়ার ব্যাংক','Accessory','pcs',950,1400,2],['LED bulb 12W','এলইডি বাল্ব','Electrical','pcs',110,160,100],['Ceiling fan','সিলিং ফ্যান','Appliance','pcs',2600,3200,6]]],
 stationery:['Stationery & Books',[['Exercise book 120p','খাতা','Paper','pcs',32,45,200],['Ball pen','কলম','Writing','pcs',4,6,600],['Pencil box','পেন্সিল বক্স','School','pcs',60,95,30],['A4 paper ream','এ৪ কাগজ','Paper','pcs',390,470,25],['Geometry box','জ্যামিতি বক্স','School','pcs',95,140,18],['Color pencils','রং পেন্সিল','Art','pcs',75,120,4],['File folder','ফাইল','Office','pcs',18,30,120]]],
 cosmetics:['Cosmetics & Beauty',[['Face wash 100ml','ফেসওয়াশ','Skin','pcs',180,250,35],['Sunscreen','সানস্ক্রিন','Skin','pcs',420,590,20],['Lipstick','লিপস্টিক','Makeup','pcs',260,420,45],['Shampoo 340ml','শ্যাম্পু','Hair','pcs',310,380,28],['Perfume 50ml','পারফিউম','Fragrance','pcs',650,990,12],['Hair oil','চুলের তেল','Hair','pcs',110,150,3]]],
 hardware:['Hardware & Building',[['Cement 50kg','সিমেন্ট','Building','pcs',500,550,100],['Nails','পেরেক','Fastener','kg',120,160,40],['PVC pipe 1in','পিভিসি পাইপ','Plumbing','meter',55,75,200],['Wall paint 4L','রং','Paint','pcs',1150,1400,16],['Hammer','হাতুড়ি','Tools','pcs',220,320,12],['Padlock','তালা','Security','pcs',140,220,2],['Electric wire','তার','Electrical','meter',28,38,500]]],
 general:['Other / General store',[['Sample item A','নমুনা পণ্য ক','General','pcs',50,70,50],['Sample item B','নমুনা পণ্য খ','General','pcs',120,160,30],['Sample item C','নমুনা পণ্য গ','General','kg',80,100,40]]]
};
const BN={Subscription:'সাবস্ক্রিপশন',Home:'হোম',Sell:'বিক্রি',Products:'পণ্য',Purchases:'ক্রয়',Customers:'ক্রেতা',Returns:'ফেরত',Expenses:'খরচ',Shift:'শিফট',Reports:'রিপোর্ট',Settings:'সেটিংস',Insights:'বিশ্লেষণ',Offers:'অফার','Sign out':'বের হোন','Today sales':'আজকের বিক্রি','Cash in drawer':'ড্রয়ারে নগদ','Customer due':'ক্রেতার বাকি','Supplier due':'সাপ্লায়ার বাকি','Low stock':'স্টক কম',Total:'মোট',Subtotal:'উপমোট',Discount:'ছাড়',Pay:'টাকা নিন',Hold:'রেখে দিন',Clear:'মুছুন','Walk-in customer':'সাধারণ ক্রেতা','Scan barcode or type product name':'বারকোড স্ক্যান বা পণ্যের নাম লিখুন','Cart is empty':'কার্ট খালি'};
const ROLES={owner:['Home','Sell','Insights','Offers','Products','Purchases','Customers','Returns','Expenses','Shift','Reports','Settings','Subscription'],manager:['Home','Sell','Insights','Offers','Products','Purchases','Customers','Returns','Expenses','Shift','Reports'],cashier:['Home','Sell','Customers','Returns','Shift']};

/* icons: simple line drawings */
const ICONS={Subscription:'M3 6h18v12H3zM3 10h18M7 15h4',Home:'M4 11l8-7 8 7M6 10v10h12V10',Sell:'M4 5h2l2 11h10l2-8H7M9 20h.01M17 20h.01',Products:'M12 3l8 4.5v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9',Purchases:'M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19h.01M17 19h.01',Customers:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 4a3.500 3.500 0 010 7M18 15c3 .5 4 3 4 6',Returns:'M9 7L4 12l5 5M4 12h11a5 5 0 010 10',Expenses:'M4 6h16v13H4zM4 10h16M15 15h2',Shift:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',Reports:'M4 20h16M7 20v-7M12 20V5M17 20v-10',Insights:'M12 3v9h9M20 16A9 9 0 118 4',Offers:'M3 12V4h8l10 10-7 7zM7.500 8.500h.01',grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',sound:'M4 10v4h4l5 4V6l-5 4zM16 9a4 4 0 010 6M19 6a8 8 0 010 12',mute:'M4 10v4h4l5 4V6l-5 4zM17 10l4 4M21 10l-4 4',menu:'M4 6h16M4 12h16M4 18h16',back:'M19 12H5M11 6l-6 6 6 6',expand:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',Settings:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',search:'M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4',out:'M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9',globe:'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',moon:'M20 14A8 8 0 1110 4a7 7 0 0010 10z',bag:'M5 8h14l-1 13H6zM9 8V6a3 3 0 016 0v2'};
const icon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[k]}"/></svg>`;
const initial=n=>esc([...String(n).trim()][0]||'?').toUpperCase();

/* helpers */
const $=(s,r=document)=>r.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{const n=Number(String(v??'').replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/,/g,''));return Number.isFinite(n)?n:0};
const pais=v=>Math.round(num(v)*100);
const tk=p=>(p<0?'-':'')+'৳'+(Math.abs(p)/100).toLocaleString('en-IN',{maximumFractionDigits:2});
const q3=n=>Math.round(n*1000)/1000;
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const day=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return d};
const when=d=>new Date(d).toLocaleString('en-GB',{dateStyle:'short',timeStyle:'short'});
const t=s=>S.shop.lang==='bn'&&BN[s]||s;

/* data */
let S,storageOk=true,me=null,view='Home',ui={q:'',cat:'',rep:'Daily sales',from:day(ago(6)),to:day(new Date()),pq:'',cq:'',ret:'',stock:'All',hist:[],drawer:false,autoFull:false,billOpen:false};
const mq=q=>window.matchMedia(q),narrow=mq('(max-width:1100px)'),phone=mq('(max-width:760px), (max-height:500px) and (pointer:coarse)'),touch=mq('(pointer:coarse)').matches;
function fresh(type,opts={}){
 const demo=!opts.real;
 const d={v:1,demo,seq:1,inv:1000,shop:{name:opts.name||'Poroson Store',type,address:opts.address||'Dhaka, Bangladesh',phone:opts.phone||'',bin:'',vat:0,vatIncluded:true,footer:'Thank you. Please come again.',lang:'en',mode:'light',color:'#0F5C4A',look:2,maxDisc:5},
  users:demo?[{id:1,name:'Owner',role:'owner',pin:'1234'},{id:2,name:'Manager',role:'manager',pin:'2222'},{id:3,name:'Cashier',role:'cashier',pin:'1111'}]:[{id:1,name:opts.owner,role:'owner',pin:opts.pin}],
  products:[],customers:[],suppliers:[],sales:[],returns:[],purchases:[],expenses:[],cash:[],shifts:[],held:[],moves:[],log:[],offers:[],cart:emptyCart()};
 d.seq=10;
 if(!demo)return d;
 TYPES[type][1].forEach((p,i)=>d.products.push({id:d.seq++,name:p[0],bn:p[1],cat:p[2],unit:p[3],cost:p[4]*100,price:p[5]*100,stock:p[6],variant:p[7]||'',barcode:String(8940001000+i),sku:'P'+String(i+1).padStart(3,'0'),low:5,expiry:type==='pharmacy'?day(ago(-25-i*60)):'',active:true}));
 d.customers=[['Rahim Uddin','01711-000001',45000],['Salma Akter','01811-000002',0],['Kamal Store','01911-000003',125000]].map(c=>({id:d.seq++,name:c[0],phone:c[1],due:c[2],points:0}));
 d.suppliers=[['City Distributors','01700-000010',850000],['Bengal Traders','01800-000011',0]].map(c=>({id:d.seq++,name:c[0],phone:c[1],due:c[2]}));
 for(let k=6;k>=0;k--)for(let j=0;j<3+(k*5)%3;j++){
  const lines=[0,1].slice(0,1+(j+k)%2).map(n=>{const p=d.products[(k*3+j+n*4)%d.products.length];return{pid:p.id,name:p.name,cat:p.cat,unit:p.unit,qty:1+(j+n)%2,price:p.price,cost:p.cost,disc:0,note:''}});
  const tot=sum(lines,l=>l.qty*l.price),at=ago(k);at.setHours(k?10+j*2:Math.max(0,at.getHours()-j),15);
  d.sales.push({id:d.seq++,no:++d.inv,at:at.toISOString(),by:'Cashier',cust:null,lines,sub:tot,disc:0,vat:0,round:0,total:tot,pay:[{m:j%3===2?'bKash':'Cash',amt:tot}],due:0,change:0});
 }
 d.shifts=[{id:d.seq++,by:'Owner',opened:new Date().toISOString(),opening:500000,closed:null}];
 d.expenses=[{id:d.seq++,at:new Date().toISOString(),cat:'Electricity',note:'Sample bill',amt:120000,m:'bKash',by:'Owner'}];
 const bx=d.products[d.products.length-2];
 d.offers=[{id:d.seq++,name:'Buy 3 get 1 free',kind:'bxgy',target:'product',pid:bx.id,cat:'',value:0,buy:3,free:1,from:'',to:'',active:true}];
 return d;
}
function migrate(d){d.offers||=[];d.shop.target??=d.demo?5000:0;if(!d.shop.look){d.shop.look=2;if(d.shop.color==='#C8321E')d.shop.color='#0F5C4A'}return d}
function emptyCart(){return{lines:[],cust:'',disc:'',discType:'amount'}}
const nid=()=>S.seq++;
const openShift=()=>S.shifts.find(s=>!s.closed);
const cashMove=(amt,why)=>{if(amt)S.cash.push({at:new Date().toISOString(),amt,why,shift:openShift()?.id})};
const drawer=s=>s.opening+sum(S.cash.filter(c=>c.shift===s.id),c=>c.amt);
const logIt=(a,d='')=>{S.log.unshift({at:new Date().toISOString(),who:me?.name||'',a,d});S.log.length=Math.min(S.log.length,300)};
const prod=id=>S.products.find(p=>p.id===id);
const cust=id=>S.customers.find(c=>c.id===Number(id));

/* dialogs */
let toastT;function toast(m){$('#toast').innerHTML='<div class="toast" role="status">'+esc(m)+'</div>';clearTimeout(toastT);toastT=setTimeout(()=>$('#toast').innerHTML='',3500)}
let modalClicks={};
function modal(title,html,clicks={}){modalClicks=clicks;$('#modal').innerHTML=`<div class="veil"><div class="col" role="dialog" aria-label="${esc(title)}"><div class="row sp"><h2>${esc(title)}</h2><button data-x aria-label="Close">✕</button></div>${html}</div></div>`;stack($('#modal'))}
const close=()=>{$('#modal').innerHTML=''};
function field([k,label,type='text',val='',opts]){
 if(type==='select')return`<label>${esc(label)}<select name="${k}">${opts.map(o=>{const[v,n]=Array.isArray(o)?o:[o,o];return`<option value="${esc(v)}"${String(v)===String(val)?' selected':''}>${esc(n)}</option>`}).join('')}</select></label>`;
 return`<label>${esc(label)}<input name="${k}" type="${type==='num'?'text':type}" ${type==='num'?'inputmode="decimal"':''} value="${esc(val)}"></label>`;
}
let forms={},formN=0;
function formHtml(fields,label,submit){const id='f'+(++formN);forms[id]=submit;return`<form class="col" data-f="${id}">${fields.map(field).join('')}<button class="p">${esc(label)}</button></form>`}
function ask(title,fields,label,submit){modal(title,formHtml(fields,label,v=>{if(submit(v)!==false){close();save();render()}}))}
function confirmBox(msg,yes){modal('Please confirm',`<p>${esc(msg)}</p><button class="p" data-yes>Yes, continue</button>`,{yes:()=>{close();yes();}})}
/* manager approval for cashiers */
function approve(why,then){if(me.role!=='cashier')return then(me.name);modal('Manager approval',`<p>${esc(why)}</p>`+formHtml([['pin','Manager or owner PIN','password']],'Approve',v=>{const u=S.users.find(u=>u.role!=='cashier'&&u.pin===v.pin);if(!u)return toast('Wrong PIN');close();then(u.name)}))}

/* files */
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);}
function copy(text){const no=()=>modal('Copy this text',`<textarea rows="10" readonly>${esc(text)}</textarea>`);navigator.clipboard?navigator.clipboard.writeText(text).then(()=>toast('Copied'),no):no()}
const csv=r=>'\uFEFF'+[r.cols,...r.rows,...(r.foot?[r.foot]:[])].map(row=>row.map(c=>{let s=typeof c==='object'?String(c.tk/100):String(c);if(typeof c==='string'&&/^[=+\-@]/.test(s))s="'"+s;return/[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}).join(',')).join('\r\n');

/* cart maths */
const gross=l=>Math.round(l.qty*l.price);
const amt=l=>gross(l)-(l.off||0); /* saved sale line, after offer */
const live=o=>o.active&&(!o.from||o.from<=day(new Date()))&&(!o.to||o.to>=day(new Date()));
function offerOff(l){
 let best=0;
 for(const o of S.offers){if(!live(o)||!(o.target==='all'||(o.target==='product'&&o.pid===l.pid)||(o.target==='category'&&o.cat===l.cat)))continue;
  const v=o.kind==='percent'?Math.round(gross(l)*o.value/100):Math.floor(l.qty/(o.buy+o.free))*o.free*l.price;best=Math.max(best,v)}
 return best;
}
const offerText=o=>(o.kind==='percent'?o.value+'% off':`Buy ${o.buy}, get ${o.free} free`)+' on '+(o.target==='all'?'everything':o.target==='category'?o.cat:prod(o.pid)?.name||'a removed product');
function calc(c=S.cart){
 const saved=sum(c.lines,offerOff),sub=sum(c.lines,gross)-saved;
 let manual=c.discType==='percent'?Math.round(sub*Math.min(100,Math.max(0,num(c.disc)))/100):pais(c.disc);manual=Math.min(sub,Math.max(0,manual));
 const cu=cust(c.cust),points=c.redeem&&cu?Math.max(0,Math.min(cu.points,Math.floor((sub-manual)/200))):0; /* 1 point = 1 Tk, up to half the bill */
 const disc=manual+points*100,net=sub-disc,v=S.shop.vat;
 const vat=S.shop.vatIncluded?Math.round(net*v/(100+v)):Math.round(net*v/100);
 const raw=S.shop.vatIncluded?net:net+vat,total=Math.round(raw/100)*100;
 return{saved,sub,manual,points,disc,vat,round:total-raw,total,pct:sub?manual*100/sub:0};
}
function addToCart(id,qty=1){
 const p=prod(id);if(!p)return;
 const l=S.cart.lines.find(l=>l.pid===id&&!l.note&&l.price===p.price);
 const have=sum(S.cart.lines.filter(l=>l.pid===id),l=>l.qty);
 if(have+qty>p.stock)return toast(`Only ${p.stock} ${p.unit} of ${p.name} in stock`);
 if(p.expiry&&p.expiry<day(new Date()))return toast(p.name+' has expired and cannot be sold');
 if(l)l.qty=q3(l.qty+qty);else S.cart.lines.push({pid:id,name:p.name+(p.variant?' ('+p.variant+')':''),cat:p.cat,unit:p.unit,qty,price:p.price,cost:p.cost,disc:0,note:''});
 beep();save();render();
}
function payDialog(){
 if(!S.cart.lines.length)return toast('Cart is empty');
 if(readOnly())return toast('Your subscription has ended. Renew to keep selling.');
 if(!openShift())return toast('Open a shift first (Shift page)');
 const c=calc();
 const go=()=>{
  const t0=c.total/100,quick=[...new Set([t0,Math.ceil(t0/100)*100,Math.ceil(t0/500)*500,Math.ceil(t0/1000)*1000])];
  modal('Take payment',`<div class="due"><span>Amount to pay</span><b>${tk(c.total)}</b></div><div class="row">${quick.map((q,i)=>`<button data-cash="${q}">${i?tk(q*100):'Exact cash'}</button>`).join('')}</div>`+formHtml([['cash','Cash received (Tk)','num',t0],['bkash','bKash (Tk)','num'],['nagad','Nagad (Tk)','num'],['card','Card (Tk)','num']],'Complete sale',v=>finish(v))+'<div id="bal" class="row sp total"></div><p class="m">An unpaid amount goes to the selected customer\'s due (baki).</p>');
  const sub=$('#modal form .p');sub.parentNode.insertBefore($('#bal'),sub);balance();
 };
 c.pct>S.shop.maxDisc+1e-9?approve(`Discount of ${c.pct.toFixed(1)}% is above the ${S.shop.maxDisc}% limit.`,go):go();
}
function balance(){
 const f=$('#modal form');if(!f||!$('#bal'))return;
 const d=['cash','bkash','nagad','card'].reduce((a,k)=>a+pais(f.elements[k].value),0)-calc().total;
 $('#bal').innerHTML=`<span>${d<0?'Due':'Change'}</span><span class="${d<0?'bad':''}">${tk(Math.abs(d))}</span>`;
}
function finish(v){
 const c=calc(),other=[['bKash',pais(v.bkash)],['Nagad',pais(v.nagad)],['Card',pais(v.card)]],cash=pais(v.cash);
 if(cash<0||other.some(o=>o[1]<0))return toast('Amounts cannot be negative');
 const nonCash=sum(other,o=>o[1]);
 if(nonCash>c.total)return toast('bKash, Nagad and card are more than the bill');
 const usedCash=Math.min(cash,c.total-nonCash),change=cash-usedCash,due=c.total-nonCash-usedCash,cu=cust(S.cart.cust);
 if(due>0&&!cu)return toast('Choose a customer to sell on due');
 for(const l of S.cart.lines){const p=prod(l.pid),want=sum(S.cart.lines.filter(x=>x.pid===l.pid),x=>x.qty);if(!p||want>p.stock)return toast('Not enough stock for '+l.name)}
 const sale={id:nid(),no:++S.inv,at:new Date().toISOString(),by:me.name,cust:cu?.id||null,lines:S.cart.lines.map(l=>({...l,off:offerOff(l)})),saved:c.saved,points:c.points,sub:c.sub,disc:c.disc,vat:c.vat,round:c.round,total:c.total,pay:[['Cash',usedCash],...other].filter(o=>o[1]>0).map(([m,amt])=>({m,amt})),due,change};
 sale.lines.forEach(l=>{const p=prod(l.pid);p.stock=q3(p.stock-l.qty)});
 if(cu){cu.due+=due;cu.points+=Math.floor(c.total/10000)-c.points}
 lastCart=JSON.parse(JSON.stringify(S.cart));ui.billOpen=false;S.sales.push(sale);cashMove(usedCash,'Sale #'+sale.no);S.cart=emptyCart();save();close();render();receipt(sale);
}
function receiptHtml(s){
 const h=S.shop,cu=cust(s.cust),r=(a,b,x='')=>`<tr><td>${a}</td><td class="n" ${x}>${b}</td></tr>`;
 return`<div class="paper"><center><b>${esc(h.name)}</b><br>${esc(h.address)}<br>${esc(h.phone)}${h.bin?'<br>BIN: '+esc(h.bin):''}</center><hr>Invoice #${s.no} · ${when(s.at)}<br>Served by ${esc(s.by)}${cu?'<br>Customer: '+esc(cu.name):''}<hr><table>${s.lines.map(l=>r(`${esc(l.name)}<br>${l.qty} ${l.unit} × ${tk(l.price)}${l.note?'<br>SN: '+esc(l.note):''}${l.off?'<br>Offer saved '+tk(l.off):''}`,tk(amt(l)))).join('')}</table><hr><table>${r('Subtotal',tk(s.sub))}${s.disc-(s.points||0)*100?r('Discount','-'+tk(s.disc-(s.points||0)*100)):''}${s.points?r(s.points+' points used','-'+tk(s.points*100)):''}${s.vat?r(h.vatIncluded?'VAT included':'VAT',tk(s.vat)):''}${s.round?r('Rounding',tk(s.round)):''}${r('<b>TOTAL</b>','<b>'+tk(s.total)+'</b>')}${s.pay.map(p=>r(p.m,tk(p.amt))).join('')}${s.change?r('Change',tk(s.change)):''}${s.due?r('<b>Due (this bill)</b>','<b>'+tk(s.due)+'</b>'):''}</table><hr><center>${s.saved?'You saved '+tk(s.saved)+' with offers<br>':''}${esc(h.footer)}</center></div>`;
}
function receipt(s){
 modal('Invoice #'+s.no,(Date.now()-Date.parse(s.at)<3000?`<div class="done"><span>✓</span>Sale complete${s.change?', change '+tk(s.change):''}</div>`:'')+receiptHtml(s)+`<div class="row">${FRAMED?'':'<button class="p" data-print>Print</button>'}<button data-copy>Copy as text</button></div>${FRAMED?'<p class="m">To print, use the app file opened directly in a browser.</p>':''}`,{
  print:()=>{$('#print').innerHTML=receiptHtml(s);window.print()},
  copy:()=>copy([S.shop.name,'Invoice #'+s.no+'  '+when(s.at),...s.lines.map(l=>`${l.name}  ${l.qty} x ${tk(l.price)} = ${tk(amt(l))}`),...(s.disc?['Discount: '+tk(s.disc)]:[]),'Total: '+tk(s.total),...(s.due?['Due: '+tk(s.due)]:[]),S.shop.footer].join('\n'))});
}

/* returns */
function returnDialog(s){
 const done=i=>sum(S.returns.filter(r=>r.sale===s.id),r=>sum(r.lines.filter(l=>l.i===i),l=>l.qty));
 const open=s.lines.map((l,i)=>({l,i,left:q3(l.qty-done(i))})).filter(x=>x.left>0);
 if(!open.length)return toast('Everything on this invoice is already returned');
 modal('Return from #'+s.no,formHtml([...open.map(x=>['q'+x.i,`${x.l.name}: quantity to return (max ${x.left})`,'num']),['reason','Reason'],['restock','Put goods back in stock','select','yes',[['yes','Yes'],['no','No, damaged']]]],'Make return',v=>{
  const pick=open.map(x=>({...x,q:num(v['q'+x.i])})).filter(x=>x.q);
  if(!pick.length)return toast('Enter a quantity');
  if(pick.some(x=>x.q<0||x.q>x.left))return toast('Quantity is more than what can be returned');
  if(!v.reason.trim())return toast('Write the reason');
  /* share the bill discount, VAT and rounding across lines; cumulative so parts add up exactly */
  const f=s.sub?s.total/s.sub:0,upTo=(l,q)=>Math.round(amt(l)*f*q/l.qty);
  const lines=pick.map(x=>({i:x.i,pid:x.l.pid,name:x.l.name,qty:x.q,cost:x.l.cost,amt:upTo(x.l,done(x.i)+x.q)-upTo(x.l,done(x.i))}));
  const total_=sum(lines,l=>l.amt),cu=cust(s.cust),offset=cu?Math.min(total_,Math.max(0,cu.due)):0,refund=total_-offset;
  const vat=s.total?Math.round(s.vat*total_/s.total):0;
  approve(`Return of ${tk(total_)} on invoice #${s.no}.`,by=>{
   if(refund&&!openShift())return toast('Open a shift first to give cash back');
   S.returns.push({id:nid(),sale:s.id,no:s.no,at:new Date().toISOString(),by:me.name,approved:by,reason:v.reason.trim(),lines,amt:total_,vat,offset,refund,restock:v.restock==='yes'});
   if(v.restock==='yes')lines.forEach(l=>{const p=prod(l.pid);if(p)p.stock=q3(p.stock+l.qty)});
   if(cu){cu.due-=offset;const before=sum(S.returns.filter(r=>r.sale===s.id),r=>r.amt)-total_,back=s.points&&s.total?Math.floor(s.points*(before+total_)/s.total)-Math.floor(s.points*before/s.total):0;cu.points=Math.max(0,cu.points+back-Math.floor(total_/10000))}
   cashMove(-refund,'Return #'+s.no);logIt('Return','#'+s.no+' '+tk(total_));save();close();render();
   toast(`Return saved. Give back ${tk(refund)} cash${offset?', and '+tk(offset)+' taken off due':''}`);
  });
 }));
}

/* purchases */
let pur={sup:'',paid:'',method:'Cash',lines:[]};
function savePurchase(){
 const sp=S.suppliers.find(s=>s.id===Number(pur.sup));
 if(!sp)return toast('Choose a supplier');
 if(!pur.lines.length||pur.lines.some(l=>!(num(l.qty)>0)||num(l.cost)<0))return toast('Add items with a quantity above zero');
 const total=sum(pur.lines,l=>Math.round(num(l.qty)*pais(l.cost))),paid=pais(pur.paid);
 if(paid<0||paid>total)return toast('Paid amount must be between 0 and the total');
 if(paid&&pur.method==='Cash'&&!openShift())return toast('Open a shift first to pay from the drawer');
 pur.lines.forEach(l=>{const p=prod(l.pid),q=num(l.qty),c=pais(l.cost),old=Math.max(0,p.stock);p.cost=Math.round((old*p.cost+q*c)/(old+q));p.stock=q3(p.stock+q);if(l.expiry)p.expiry=l.expiry});
 sp.due+=total-paid;
 S.purchases.push({id:nid(),at:new Date().toISOString(),sup:sp.id,supName:sp.name,lines:pur.lines.map(l=>({name:prod(l.pid).name,qty:num(l.qty),cost:pais(l.cost)})),total,paid,method:pur.method,by:me.name});
 if(pur.method==='Cash')cashMove(-paid,'Purchase from '+sp.name);
 pur={sup:'',paid:'',method:'Cash',lines:[]};save();render();toast('Purchase saved and stock updated');
}

/* reports */
const inR=d=>{const x=day(d);return x>=ui.from&&x<=ui.to};
const M=v=>({tk:v});
function group(list,key){const m=new Map;list.forEach(x=>{const k=key(x);m.has(k)||m.set(k,[]);m.get(k).push(x)});return[...m]}
function table(cols,rows,sumCols=[]){const foot=sumCols.length&&rows.length?cols.map((c,i)=>i===0?'Total':sumCols.includes(i)?(typeof rows[0][i]==='object'?M(sum(rows,r=>r[i].tk)):q3(sum(rows,r=>r[i]))):''):null;return{cols,rows,foot}}
const REPORTS={
 'Daily sales':()=>{const sales=S.sales.filter(s=>inR(s.at)),rets=S.returns.filter(r=>inR(r.at));const days=[...new Set([...sales,...rets].map(x=>day(x.at)))].sort();return table(['Date','Bills','Sales','Returns','Net sales','Sold on due'],days.map(d=>{const a=sales.filter(s=>day(s.at)===d),b=rets.filter(r=>day(r.at)===d),x=sum(a,s=>s.total),y=sum(b,r=>r.amt);return[d,a.length,M(x),M(y),M(x-y),M(sum(a,s=>s.due))]}),[1,2,3,4,5])},
 'Profit and loss':()=>{const s=S.sales.filter(s=>inR(s.at)),r=S.returns.filter(r=>inR(r.at));const sales=sum(s,x=>x.total-x.vat),ret=sum(r,x=>x.amt-x.vat),cogs=sum(s,x=>sum(x.lines,l=>Math.round(l.qty*l.cost)))-sum(r.filter(x=>x.restock),x=>sum(x.lines,l=>Math.round(l.qty*l.cost))),exp=sum(S.expenses.filter(e=>inR(e.at)),e=>e.amt);return table(['Item','Amount'],[['Sales without VAT',M(sales)],['Less returns',M(-ret)],['Less cost of goods sold',M(-cogs)],['Gross profit',M(sales-ret-cogs)],['Less expenses',M(-exp)],['Net profit',M(sales-ret-cogs-exp)]])},
 'Item sales':()=>table(['Item','Quantity sold','Sales before bill discount'],group(S.sales.filter(s=>inR(s.at)).flatMap(s=>s.lines),l=>l.name).map(([k,a])=>[k,q3(sum(a,l=>l.qty)),M(sum(a,amt))]).sort((a,b)=>b[2].tk-a[2].tk),[2]),
 'Category sales':()=>table(['Category','Sales before bill discount'],group(S.sales.filter(s=>inR(s.at)).flatMap(s=>s.lines),l=>l.cat||'Other').map(([k,a])=>[k,M(sum(a,amt))]),[1]),
 'Staff sales':()=>table(['Staff','Bills','Sales'],group(S.sales.filter(s=>inR(s.at)),s=>s.by).map(([k,a])=>[k,a.length,M(sum(a,s=>s.total))]),[1,2]),
 'Payment methods':()=>table(['Method','Received at sale'],group(S.sales.filter(s=>inR(s.at)).flatMap(s=>s.pay),p=>p.m).map(([k,a])=>[k,M(sum(a,p=>p.amt))]),[1]),
 'All invoices':()=>table(['Invoice','When','Staff','Customer','Total','Due'],S.sales.filter(s=>inR(s.at)).map(s=>['#'+s.no,when(s.at),s.by,cust(s.cust)?.name||'Walk-in',M(s.total),M(s.due)]).reverse(),[4,5]),
 'VAT':()=>table(['Date','VAT on sales','VAT on returns','Net VAT'],[...new Set([...S.sales,...S.returns].filter(x=>inR(x.at)).map(x=>day(x.at)))].sort().map(d=>{const a=sum(S.sales.filter(s=>day(s.at)===d),s=>s.vat),b=sum(S.returns.filter(s=>day(s.at)===d),s=>s.vat);return[d,M(a),M(b),M(a-b)]}),[1,2,3]),
 'Returns':()=>table(['When','Invoice','Reason','Approved by','Cash back','Off due'],S.returns.filter(r=>inR(r.at)).map(r=>[when(r.at),'#'+r.no,r.reason,r.approved,M(r.refund),M(r.offset)]),[4,5]),
 'Purchases':()=>table(['When','Supplier','Items','Total','Paid'],S.purchases.filter(p=>inR(p.at)).map(p=>[when(p.at),p.supName,p.lines.map(l=>l.qty+' × '+l.name).join('; '),M(p.total),M(p.paid)]),[3,4]),
 'Expenses':()=>table(['When','Type','Note','Method','Amount'],S.expenses.filter(e=>inR(e.at)).map(e=>[when(e.at),e.cat,e.note,e.m,M(e.amt)]),[4]),
 'Stock value':()=>table(['Product','Stock','Cost value','Selling value'],S.products.filter(p=>p.active).map(p=>[p.name,p.stock,M(Math.round(p.stock*p.cost)),M(Math.round(p.stock*p.price))]),[2,3]),
 'Customer dues':()=>table(['Customer','Phone','Due'],S.customers.filter(c=>c.due>0).map(c=>[c.name,c.phone,M(c.due)]),[2]),
 'Supplier dues':()=>table(['Supplier','Phone','Due'],S.suppliers.filter(c=>c.due>0).map(c=>[c.name,c.phone,M(c.due)]),[2]),
 'Activity log':()=>table(['When','Who','Action','Details'],S.log.filter(l=>inR(l.at)).map(l=>[when(l.at),l.who,l.a,l.d]))
};
const NOW=['Stock value','Customer dues','Supplier dues'];
const cell=c=>typeof c==='object'?`<td class="n">${tk(c.tk)}</td>`:`<td>${esc(c)}</td>`;
const tableHtml=r=>`<div class="scroll"><table><thead><tr>${r.cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${r.rows.map(x=>`<tr>${x.map(cell).join('')}</tr>`).join('')||`<tr><td colspan="${r.cols.length}" class="m">No records.</td></tr>`}</tbody>${r.foot?`<tfoot><tr>${r.foot.map(cell).join('')}</tr></tfoot>`:''}</table></div>`;

/* pages */
const lows=()=>S.products.filter(p=>p.active&&p.stock<=p.low);
const expiring=()=>S.products.filter(p=>p.active&&p.expiry&&p.stock>0&&p.expiry<=day(ago(-60)));
const since=n=>S.sales.filter(s=>day(s.at)>=day(ago(n-1)));
function forecast(){
 const first=S.sales.reduce((a,s)=>s.at<a?s.at:a,new Date().toISOString()),span=Math.min(30,Math.max(7,Math.ceil((Date.now()-Date.parse(first))/864e5)));
 const sold={};since(span).forEach(s=>s.lines.forEach(l=>sold[l.pid]=(sold[l.pid]||0)+l.qty));
 S.returns.filter(r=>day(r.at)>=day(ago(span-1))).forEach(r=>r.lines.forEach(l=>sold[l.pid]=(sold[l.pid]||0)-l.qty));
 return{span,list:S.products.filter(p=>p.active).map(p=>{const rate=Math.max(0,sold[p.id]||0)/span;return{p,rate,left:rate?p.stock/rate:Infinity,order:Math.max(0,Math.ceil(rate*21-p.stock),p.stock<=p.low?p.low*2-p.stock:0)}})};
}
const PAGES={
 Subscription:()=>subscriptionPage(),
 Insights(){const sales=since(30),rets=S.returns.filter(r=>day(r.at)>=day(ago(29))),rev=sum(sales,s=>s.total-s.vat)-sum(rets,r=>r.amt-r.vat),cost=a=>sum(a,x=>sum(x.lines,l=>Math.round(l.qty*l.cost))),gp=rev-cost(sales)+cost(rets.filter(r=>r.restock));
  const f=forecast(),need=f.list.filter(x=>x.order>0).sort((a,b)=>a.left-b.left).slice(0,12),slow=f.list.filter(x=>!x.rate&&x.p.stock>0).sort((a,b)=>b.p.stock*b.p.cost-a.p.stock*a.p.cost).slice(0,6);
  const hours=Array.from({length:24},(_,h)=>sales.filter(s=>new Date(s.at).getHours()===h).length),mx=Math.max(1,...hours);
  const mix=group(sales.flatMap(s=>s.pay),p=>p.m).map(([m,a])=>[m,sum(a,p=>p.amt)]),all=sum(mix,m=>m[1])||1,hue=['var(--pri)','var(--brass)','#C2506E','#4C7BD9'];
  const k=(l,v,h)=>`<div class="stat"><span class="m">${l}</span><b>${v}</b><span class="m">${h}</span></div>`;
  return`<div><h1>${esc(t('Insights'))}</h1><span class="m">Last 30 days</span></div><div class="stats">${k('Sales without VAT',tk(rev),sales.length+' bills')}${k('Gross profit',tk(gp),'before expenses')}${k('Profit margin',rev>0?(gp/rev*100).toFixed(1)+'%':'0%','of sales')}${k('Items per bill',sales.length?(sum(sales,s=>s.lines.length)/sales.length).toFixed(1):'0','average')}</div>
  <div class="card col"><h2>Reorder soon</h2><p class="m">Based on what sold in the last ${f.span} days. The suggestion covers about three weeks.</p>${need.length?`<div class="scroll"><table><thead><tr><th>Product</th><th class="n">In stock</th><th class="n">Sold per day</th><th class="n">Lasts</th><th class="n">Order</th><th></th></tr></thead><tbody>${need.map(x=>`<tr><td>${esc(x.p.name)}</td><td class="n">${x.p.stock} ${x.p.unit}</td><td class="n">${x.rate.toFixed(1)}</td><td class="n ${x.left<7?'bad':''}">${x.left===Infinity?'no sales':Math.floor(x.left)+' days'}</td><td class="n"><b>${x.order}</b></td><td><button data-a="order" data-v="${x.p.id}:${x.order}">Add to purchase</button></td></tr>`).join('')}</tbody></table></div>`:'<p>Stock is enough for now.</p>'}</div>
  <div class="two"><div class="card col"><h2>Busy hours</h2><div class="heat">${hours.map((n,h)=>({n,h})).filter(x=>x.h>=8&&x.h<=23||x.n).map(x=>`<span style="--a:${Math.round(x.n/mx*100)}%" title="${x.h}:00, ${x.n} bills"><i></i>${x.h}</span>`).join('')}</div><p class="m">Darker means more bills in that hour.</p></div>
  <div class="card col"><h2>How customers paid</h2><div class="mix">${mix.map((m,i)=>`<i style="width:${m[1]/all*100}%;background:${hue[i%4]}"></i>`).join('')}</div>${mix.map((m,i)=>`<div class="row sp"><span><span class="dot" style="background:${hue[i%4]}"></span>${esc(m[0])}</span><b>${tk(m[1])}</b></div>`).join('')||'<p class="m">No payments yet.</p>'}</div>
  <div class="card col"><h2>Not selling</h2>${slow.map(x=>`<div class="row sp line"><span>${esc(x.p.name)}</span><span class="m">${tk(Math.round(x.p.stock*x.p.cost))} tied up</span></div>`).join('')||'<p class="m">Every stocked item sold recently.</p>'}</div></div>`},
 Offers(){return`<div class="row sp"><div><h1>${esc(t('Offers'))}</h1><span class="m">Applied automatically at the counter. If two offers match, the bigger one is used.</span></div><button class="p" data-a="newOffer">+ New offer</button></div>
  <div class="two">${S.offers.map(o=>`<div class="coupon${live(o)?'':' off'}"><div class="big">${o.kind==='percent'?o.value+'%':o.buy+'+'+o.free}</div><div class="col"><div><b>${esc(o.name)}</b><br><span class="m">${esc(offerText(o))}${o.to?', until '+o.to:''}</span></div><div class="row"><button data-a="toggleOffer" data-v="${o.id}">${o.active?'Turn off':'Turn on'}</button><button data-a="delOffer" data-v="${o.id}">Delete</button></div></div></div>`).join('')||'<div class="card">No offers yet. Make one for a festival or to clear slow stock.</div>'}</div>`},
 Home(){const today=day(new Date()),ts=S.sales.filter(s=>day(s.at)===today),sh=openShift(),boss=me.role!=='cashier';
  const net=d=>sum(S.sales.filter(s=>day(s.at)===d),s=>s.total)-sum(S.returns.filter(s=>day(s.at)===d),s=>s.amt);
  const days=[6,5,4,3,2,1,0].map(n=>{const d=ago(n);return[n?d.toLocaleDateString('en-GB',{weekday:'short'}):'Today',net(day(d))]}),max=Math.max(1,...days.map(d=>d[1]));
  const pts=days.map((d,i)=>[(i+.5)*100,115-Math.max(0,d[1])/max*105]),path='M'+pts.map(p=>p.join(' ')).join(' L');
  const st=(ic,l,v,go,h)=>`<button class="stat" data-a="go" data-v="${go}"${ROLES[me.role].includes(go)?'':' disabled'}><span class="row">${icon(ic)}${esc(t(l))}</span><b>${v}</b><span class="m">${h}</span></button>`;
  const top=group(S.sales.filter(s=>day(s.at)>=day(ago(6))).flatMap(s=>s.lines),l=>l.name).map(([n,a])=>[n,sum(a,amt)]).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const alerts=[...lows().slice(0,6).map(p=>[p.name,`${p.stock} ${p.unit} left`]),...expiring().slice(0,6).map(p=>[p.name,'expires '+p.expiry])];
  return`<div class="row sp"><div><h1>${esc(t('Home'))}</h1><span class="m">${esc(me.name)}, ${new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</span></div><button class="p" data-a="go" data-v="Sell">+ New sale</button></div>
  <section class="hero"><div><div class="m">${esc(t('Today sales'))}</div><div class="big">${tk(sum(ts,s=>s.total))}</div><div class="m">${ts.length} bills${ts.length?', average '+tk(Math.round(sum(ts,s=>s.total)/ts.length/100)*100):''}</div>${S.shop.target?(()=>{const pc=Math.round(net(today)/(S.shop.target*100)*100);return`<div class="goal" role="img" aria-label="${pc}% of daily target"><i style="width:${Math.min(100,Math.max(0,pc))}%"></i></div><div class="m">${pc}% of ${tk(S.shop.target*100)} target</div>`})():''}</div>
  ${boss?`<div><svg viewBox="0 0 700 120" preserveAspectRatio="none" role="img" aria-label="Net sales, last 7 days"><path d="${path} L650 120 L50 120 Z" fill="#E0AC4B" opacity=".14"/><path d="${path}" fill="none" stroke="#E0AC4B" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg><div class="days">${days.map(d=>`<span><b>${Math.round(d[1]/100).toLocaleString('en-IN')}</b>${d[0]}</span>`).join('')}</div></div>`:''}</section>
  <div class="stats">${st('Expenses','Cash in drawer',sh?tk(drawer(sh)):'Closed','Shift',sh?'expected now':'open a shift')}${st('Customers','Customer due',tk(sum(S.customers,c=>c.due)),'Customers','to collect')}${boss?st('Purchases','Supplier due',tk(sum(S.suppliers,c=>c.due)),'Purchases','to pay'):''}${st('Products','Low stock',lows().length,'Products','items to reorder')}</div>
  <div class="two">${boss?`<div class="card col"><h2>Best sellers, 7 days</h2><div>${top.map(x=>`<div class="rank"><span>${esc(x[0])}</span><b>${tk(x[1])}</b><i style="width:${x[1]/top[0][1]*100}%"></i></div>`).join('')||'<p class="m">No sales yet. Start with New sale.</p>'}</div></div>`:''}
  <div class="card col"><h2>Needs attention</h2>${alerts.map(a=>`<div class="row sp line"><span>${esc(a[0])}</span><span class="bad">${a[1]}</span></div>`).join('')||'<p class="m">Nothing to reorder or expiring soon.</p>'}</div></div>`},
 Sell(){
  if(!S.cart.n){S.cart.n=1+Math.max(0,...S.held.map(h=>h.n||0));save()}
  const c=calc(),cu=cust(S.cart.cust),count=S.cart.lines.length,last=S.sales[S.sales.length-1];
  const cats=[['','All'],['*top','Popular'],...(S.offers.some(live)?[['*deal','Offers']]:[]),...[...new Set(S.products.filter(p=>p.active).map(p=>p.cat))].map(k=>[k,k])];
  const bills=[...S.held,S.cart].sort((a,b)=>a.n-b.n),pct=v=>S.cart.discType==='percent'&&num(S.cart.disc)===v;
  return`<div class="pos${ui.billOpen?' open':''}"><div class="col"><div class="bar"><div class="search">${icon('search')}<input id="q" data-i="q" aria-label="Find product" placeholder="${esc(t('Scan barcode or type product name'))}" value="${esc(ui.q)}" autocomplete="off"><kbd>F2</kbd></div>
   <div class="seg">${['grid','list'].map(v=>`<button class="${(S.shop.layout||'grid')===v?'on':''}" data-a="layout" data-v="${v}" aria-label="${v} view" title="${v} view">${icon(v)}</button>`).join('')}<button data-a="sound" aria-label="Scan sound" title="Scan sound">${icon(S.shop.sound===false?'mute':'sound')}</button></div></div>
  <div class="chips">${cats.map(([k,n])=>`<button class="${ui.cat===k?'on':''}" data-a="cat" data-v="${esc(k)}">${esc(n)}</button>`).join('')}</div>
  <div class="tiles ${S.shop.layout==='list'?'list':''}" id="tiles">${tilesHtml()}</div>
  <p class="m keys"><kbd>Enter</kbd> add &nbsp; <kbd>3*code</kbd> add three &nbsp; <kbd>F4</kbd> new bill &nbsp; <kbd>F9</kbd> pay</p></div>
  <aside class="bill" id="bill" aria-label="Current bill">
   <div class="sheethead"><button data-a="closeBill">${icon('back')}<span>Add more items</span></button></div><div class="tabs">${bills.map(b=>`<button class="${b===S.cart?'on':''}" data-a="bill" data-v="${b.n}">Bill ${b.n}${b.lines.length?`<i>${b.lines.length}</i>`:''}</button>`).join('')}<button data-a="hold" aria-label="New bill" title="Keep this bill and start another (F4)">+</button></div>
   <div class="row who2">${icon('Customers')}<select data-i="cust" aria-label="Customer"><option value="">${esc(t('Walk-in customer'))}</option>${S.customers.map(x=>`<option value="${x.id}"${String(x.id)===String(S.cart.cust)?' selected':''}>${esc(x.name)}${x.due?' (due '+tk(x.due)+')':''}</option>`).join('')}</select><button data-a="newCust" aria-label="Add customer" title="Add customer">+</button></div>
   ${cu?`<div class="cuinfo"><span>Due <b class="${cu.due?'bad':''}">${tk(cu.due)}</b></span><span>Points <b>${cu.points}</b></span>${cu.points?`<label class="check"><input type="checkbox" data-redeem${S.cart.redeem?' checked':''}>Use points</label>`:''}</div>`:''}
   <div class="lines">${S.cart.lines.map((l,i)=>`<div class="item"><button class="info" data-a="line" data-v="${i}" title="Edit price, quantity or note"><b>${esc(l.name)}</b><span class="m">${tk(l.price)} per ${l.unit}${l.note?', '+esc(l.note):''}</span>${offerOff(l)?`<span class="save">Offer saves ${tk(offerOff(l))}</span>`:''}</button>
    <div class="stepper"><button data-a="dec" data-v="${i}" aria-label="Less">−</button><input inputmode="decimal" data-c="qty" data-v="${i}" value="${l.qty}" aria-label="Quantity"><button data-a="inc" data-v="${i}" aria-label="More">+</button></div>
    <b class="amt">${tk(gross(l)-offerOff(l))}</b><button class="x" data-a="del" data-v="${i}" aria-label="Remove">✕</button></div>`).join('')||`<div class="empty">${icon('bag')}<p>${esc(t('Cart is empty'))}</p><p class="m">Scan a barcode or tap a product to start.</p>${last?`<button data-a="view" data-v="${last.id}">Show last receipt (#${last.no})</button>`:''}</div>`}</div>
   <div class="sum">
    <div class="disc"><span class="m">${esc(t('Discount'))}</span>${[0,5,10].map(v=>`<button class="${(v?pct(v):!num(S.cart.disc))?'on':''}" data-a="quickDisc" data-v="${v}">${v?v+'%':'None'}</button>`).join('')}<input inputmode="decimal" data-c="disc" value="${esc(S.cart.disc)}" aria-label="Discount value" placeholder="Other"><select data-c="discType" aria-label="Discount type"><option value="amount">৳</option><option value="percent"${S.cart.discType==='percent'?' selected':''}>%</option></select></div>
    <div class="row sp"><span>${esc(t('Subtotal'))}</span><span>${tk(c.sub)}</span></div>${c.saved?`<div class="row sp save"><span>Offer savings</span><span>${tk(c.saved)}</span></div>`:''}${c.manual?`<div class="row sp"><span>${esc(t('Discount'))}</span><span>-${tk(c.manual)}</span></div>`:''}${c.points?`<div class="row sp"><span>${c.points} points</span><span>-${tk(c.points*100)}</span></div>`:''}${c.vat?`<div class="row sp m"><span>VAT${S.shop.vatIncluded?' (included)':''}</span><span>${tk(c.vat)}</span></div>`:''}
    <button class="paybar" data-a="pay"${count?'':' disabled'}><span>${esc(t('Pay'))}<small>${q3(sum(S.cart.lines,l=>l.unit==='pcs'||l.unit==='box'?l.qty:1))} items</small></span><b>${tk(c.total)}</b></button>
    <div class="row sp"><button class="link" data-a="clear"${count?'':' disabled'}>${esc(t('Clear'))} bill</button><span class="m">${openShift()?'Shift open':'Open a shift to take payment'}</span></div>
   </div></aside></div>
  ${count?`<button class="fab" data-a="toBill"><span>${count} in bill</span><b>${tk(c.total)}</b></button>`:''}`},
 Products(){const list=S.products.filter(p=>p.active&&(ui.stock==='All'||(ui.stock==='Low'?lows():expiring()).includes(p))&&(p.name+p.bn+p.barcode+p.sku+p.cat).toLowerCase().includes(ui.pq.toLowerCase()));
  return`<div class="row sp"><h1>${esc(t('Products'))}</h1><button class="p" data-a="editProd">+ Add product</button></div><div class="row">${['All','Low','Expiring'].map(k=>`<button class="${ui.stock===k?'on':''}" data-a="stock" data-v="${k}">${k}</button>`).join('')}<input data-i="pq" id="pq" style="max-width:300px" placeholder="Search name, barcode, category" value="${esc(ui.pq)}"></div>
  <div class="card scroll"><table><thead><tr><th>Product</th><th>Barcode</th><th>Category</th><th class="n">Cost</th><th class="n">Price</th><th class="n">Stock</th><th>Expiry</th><th></th></tr></thead><tbody>${list.map(p=>`<tr><td>${esc(p.name)}${p.variant?' <span class="m">'+esc(p.variant)+'</span>':''}<br><span class="m">${esc(p.bn)}</span></td><td>${esc(p.barcode)}</td><td>${esc(p.cat)}</td><td class="n">${tk(p.cost)}</td><td class="n">${tk(p.price)}</td><td class="n ${p.stock<=p.low?'bad':''}">${p.stock} ${p.unit}</td><td>${p.expiry||'—'}</td><td><button data-a="editProd" data-v="${p.id}">Edit</button> <button data-a="adjust" data-v="${p.id}">Adjust stock</button> <button data-a="label" data-v="${p.id}">Label</button> <button data-a="photo" data-v="${p.id}">Photo</button></td></tr>`).join('')||'<tr><td colspan="8" class="m">No products found.</td></tr>'}</tbody></table></div>`},
 Purchases(){const total=sum(pur.lines,l=>Math.round(num(l.qty)*pais(l.cost)));
  return`<h1>${esc(t('Purchases'))}</h1><div class="two"><div class="card col"><h2>Receive goods</h2><div class="row"><select data-p="sup" style="flex:1" aria-label="Supplier"><option value="">Choose supplier</option>${S.suppliers.map(s=>`<option value="${s.id}"${String(s.id)===String(pur.sup)?' selected':''}>${esc(s.name)}</option>`).join('')}</select><button data-a="newSup">+ Supplier</button></div>
  <select data-p="add" aria-label="Add product"><option value="">Add a product…</option>${S.products.filter(p=>p.active).map(p=>`<option value="${p.id}">${esc(p.name+(p.variant?' '+p.variant:''))}</option>`).join('')}</select>
  ${pur.lines.map((l,i)=>`<div class="line col"><div class="row sp"><b>${esc(prod(l.pid).name)}</b><button data-a="purDel" data-v="${i}" aria-label="Remove">✕</button></div><div class="row"><label style="flex:1">Quantity<input inputmode="decimal" data-pl="qty" data-v="${i}" value="${esc(l.qty)}"></label><label style="flex:1">Unit cost<input inputmode="decimal" data-pl="cost" data-v="${i}" value="${esc(l.cost)}"></label><label style="flex:1">Expiry<input type="date" data-pl="expiry" data-v="${i}" value="${esc(l.expiry||'')}"></label></div></div>`).join('')}
  <div class="row sp total"><span>Total</span><span>${tk(total)}</span></div><div class="row"><label style="flex:1">Paid now (Tk)<input inputmode="decimal" data-p="paid" value="${esc(pur.paid)}"></label><label style="flex:1">Paid by<select data-p="method">${['Cash','bKash','Bank'].map(m=>`<option${pur.method===m?' selected':''}>${m}</option>`).join('')}</select></label></div><button class="p" data-a="savePur">Save purchase</button></div>
  <div class="card col"><h2>Suppliers</h2>${S.suppliers.map(s=>`<div class="row sp line"><span>${esc(s.name)}<br><span class="m">${esc(s.phone)}</span></span><span class="row"><b class="${s.due?'bad':''}">${tk(s.due)}</b><button data-a="paySup" data-v="${s.id}"${s.due>0?'':' disabled'}>Pay due</button></span></div>`).join('')||'<p class="m">No suppliers yet.</p>'}</div></div>`},
 Customers(){const list=S.customers.filter(c=>(c.name+c.phone).toLowerCase().includes(ui.cq.toLowerCase()));
  return`<div class="row sp"><h1>${esc(t('Customers'))}</h1><button class="p" data-a="newCust">+ Add customer</button></div><input id="cq" data-i="cq" placeholder="Search name or phone" value="${esc(ui.cq)}" style="max-width:320px"><div class="card scroll"><table><thead><tr><th>Name</th><th>Phone</th><th class="n">Due (baki)</th><th class="n">Points</th><th></th></tr></thead><tbody>${list.map(c=>`<tr><td>${esc(c.name)}</td><td>${esc(c.phone)}</td><td class="n ${c.due>0?'bad':''}">${tk(c.due)}</td><td class="n">${c.points}</td><td><button data-a="collect" data-v="${c.id}"${c.due>0?'':' disabled'}>Collect due</button> <button data-a="history" data-v="${c.id}">History</button> <button data-a="remind" data-v="${c.id}"${c.due>0?'':' disabled'}>Remind</button></td></tr>`).join('')||'<tr><td colspan="5" class="m">No customers found.</td></tr>'}</tbody></table></div>`},
 Returns(){const q=ui.ret.replace('#','').toLowerCase();const list=S.sales.filter(s=>{const c=cust(s.cust);return!q||(s.no+' '+(c?c.name+' '+c.phone:'')+' '+s.lines.map(l=>l.name+' '+l.note).join(' ')).toLowerCase().includes(q)}).slice(-30).reverse();
  return`<h1>${esc(t('Returns'))} and invoices</h1><input id="ret" data-i="ret" placeholder="Invoice number, customer, phone, item or serial" value="${esc(ui.ret)}" style="max-width:420px"><div class="card scroll"><table><thead><tr><th>Invoice</th><th>When</th><th>Items</th><th class="n">Total</th><th></th></tr></thead><tbody>${list.map(s=>`<tr><td>#${s.no}</td><td>${when(s.at)}</td><td>${esc(s.lines.map(l=>l.name).join(', ').slice(0,60))}</td><td class="n">${tk(s.total)}</td><td><button data-a="view" data-v="${s.id}">View</button> <button data-a="ret" data-v="${s.id}">Return</button></td></tr>`).join('')||'<tr><td colspan="5" class="m">No invoices found.</td></tr>'}</tbody></table></div><p class="m">For an exchange, return the old item and then make a new sale.</p>`},
 Expenses(){return`<h1>${esc(t('Expenses'))}</h1><div class="two"><div class="card col"><h2>Add expense</h2>${formHtml([['cat','Type','select','Rent',['Rent','Electricity','Salary','Transport','Food','Repair','Other']],['amt','Amount (Tk)','num'],['m','Paid by','select','Cash',['Cash','bKash','Bank']],['note','Note']],'Save expense',v=>{const a=pais(v.amt);if(a<=0)return toast('Enter an amount');if(v.m==='Cash'&&!openShift())return toast('Open a shift first');S.expenses.push({id:nid(),at:new Date().toISOString(),cat:v.cat,note:v.note,amt:a,m:v.m,by:me.name});if(v.m==='Cash')cashMove(-a,v.cat);save();render();toast('Expense saved')})}</div>
  <div class="card scroll"><h2>Recent</h2>${tableHtml(table(['When','Type','Amount'],S.expenses.slice(-20).reverse().map(e=>[when(e.at),e.cat,M(e.amt)])))}</div></div>`},
 Shift(){const s=openShift(),past=S.shifts.filter(x=>x.closed).slice(-8).reverse();
  return`<h1>${esc(t('Shift'))}</h1><div class="two">${s?`<div class="card col"><h2>Open since ${when(s.opened)}</h2><div class="row sp"><span>Opening cash</span><b>${tk(s.opening)}</b></div>${S.cash.filter(c=>c.shift===s.id).slice(-15).map(c=>`<div class="row sp m"><span>${esc(c.why)}</span><span>${tk(c.amt)}</span></div>`).join('')}<div class="row sp total"><span>Expected cash</span><span>${tk(drawer(s))}</span></div></div>
  <div class="card col"><h2>Close shift</h2>${formHtml([['counted','Cash counted now (Tk)','num']],'Close shift',v=>{if(v.counted==='')return toast('Count the cash first');const exp=drawer(s);Object.assign(s,{closed:new Date().toISOString(),expected:exp,counted:pais(v.counted)});logIt('Shift closed','difference '+tk(s.counted-exp));save();render();toast(s.counted===exp?'Cash matches':(s.counted>exp?'Excess ':'Shortage ')+tk(Math.abs(s.counted-exp)))})}</div>`:`<div class="card col"><h2>Start the day</h2><p>Count the cash in the drawer, then open the shift.</p>${formHtml([['opening','Opening cash (Tk)','num']],'Open shift',v=>{if(pais(v.opening)<0)return toast('Cannot be negative');S.shifts.push({id:nid(),by:me.name,opened:new Date().toISOString(),opening:pais(v.opening),closed:null});save();render()})}</div>`}
  <div class="card"><h2>Closed shifts</h2>${tableHtml(table(['Closed','Expected','Counted','Difference'],past.map(x=>[when(x.closed),M(x.expected),M(x.counted),M(x.counted-x.expected)])))}</div></div>`},
 Reports(){const r=REPORTS[ui.rep]();
  return`<h1>${esc(t('Reports'))}</h1><div class="row">${Object.keys(REPORTS).map(k=>`<button class="${ui.rep===k?'on':''}" data-a="rep" data-v="${k}">${k}</button>`).join('')}</div>${NOW.includes(ui.rep)?'<p class="m">Shows the position right now.</p>':`<div class="row">${[['Today',0],['7 days',6],['30 days',29]].map(([n,d])=>`<button data-a="range" data-v="${d}">${n}</button>`).join('')}<label>From<input type="date" data-i="from" value="${ui.from}"></label><label>To<input type="date" data-i="to" value="${ui.to}"></label></div>`}
  <div class="card col"><div class="row sp"><h2>${esc(ui.rep)}</h2><span class="row">${FRAMED?'':'<button data-a="csv">Download CSV</button>'}<button data-a="csvCopy">Copy</button></span></div>${tableHtml(r)}</div>`},
 Settings(){const h=S.shop;
  return`<h1>${esc(t('Settings'))}</h1><div class="two"><div class="card col"><h2>Shop</h2>${formHtml([['name','Shop name','text',h.name],['type','Business type','select',h.type,Object.entries(TYPES).map(([k,v])=>[k,v[0]])],['address','Address','text',h.address],['phone','Phone','text',h.phone],['bin','BIN number','text',h.bin],['vat','VAT %','num',h.vat],['vatIncluded','Selling prices include VAT','select',h.vatIncluded?'yes':'no',[['yes','Yes'],['no','No']]],['maxDisc','Cashier discount limit %','num',h.maxDisc],['target','Daily sales target (Tk, 0 for none)','num',h.target],['footer','Receipt footer','text',h.footer],['color','Brand colour','select',h.color,[['#0F5C4A','Emerald'],['#1F3A8A','Sapphire'],['#6B1F4D','Wine'],['#A33A22','Terracotta'],['#2A2F36','Graphite'],['#1D1A14','Black and gold']]]],'Save settings',v=>{if(!v.name.trim())return toast('Shop name is required');const vat=num(v.vat);if(vat<0||vat>50)return toast('VAT must be 0 to 50');Object.assign(h,v,{vat,vatIncluded:v.vatIncluded==='yes',maxDisc:Math.min(100,Math.max(0,num(v.maxDisc))),target:Math.max(0,num(v.target))});logIt('Settings changed');save();render();toast('Saved')})}</div>
  <div class="col"><div class="card col"><h2>Users</h2>${S.users.map(u=>`<div class="row sp line"><span>${esc(u.name)} <span class="m">${u.role}</span></span><button data-a="editUser" data-v="${u.id}">Edit</button></div>`).join('')}<button data-a="editUser">+ Add user</button></div>
  <div class="card col"><h2>Backup</h2><p class="m">Your data is saved in your shop account online. Download a backup now and then as your own copy.</p><div class="row">${FRAMED?'':'<button class="p" data-a="backup">Download backup</button>'}<button data-a="backupCopy">Copy backup</button></div><label>Restore from a backup file<input type="file" data-restore accept=".json,application/json"></label></div>
  <div class="card col"><h2>${S.demo?'Start your real shop':'Start over'}</h2><p class="m">Removes everything here, then asks for your shop name and owner PIN.</p><button data-a="newShop">Start an empty shop</button><button data-a="demo">Load sample data for a business type</button></div></div></div>`}
};
const weighed=u=>u!=='pcs'&&u!=='box';
function topIds(){const n={};S.sales.filter(x=>day(x.at)>=day(ago(29))).forEach(x=>x.lines.forEach(l=>n[l.pid]=(n[l.pid]||0)+1));return Object.keys(n).sort((a,b)=>n[b]-n[a]).slice(0,8).map(Number)}
const hasDeal=p=>S.offers.some(o=>live(o)&&(o.target==='all'||(o.target==='product'&&o.pid===p.id)||(o.target==='category'&&o.cat===p.cat)));
const photo=p=>/^data:image\/(jpeg|png|webp);base64,/.test(p.photo||'')?p.photo:'';
function tilesHtml(){const q=ui.q.trim().toLowerCase().replace(/^[\d.]+\s*\*\s*/,''),top=ui.cat==='*top'?topIds():null;
 const list=S.products.filter(p=>p.active&&(!ui.cat||(ui.cat==='*top'?top.includes(p.id):ui.cat==='*deal'?hasDeal(p):p.cat===ui.cat))&&(!q||(p.name+' '+p.bn+' '+p.barcode+' '+p.sku).toLowerCase().includes(q)));
 return list.slice(0,80).map(p=>{const name=S.shop.lang==='bn'&&p.bn||p.name,inBill=q3(sum(S.cart.lines.filter(l=>l.pid===p.id),l=>l.qty)),img=photo(p);
  return`<button class="tile${inBill?' picked':''}" style="--h:${[...p.cat].reduce((a,c)=>a+c.charCodeAt(0)*7,0)%360}" data-a="add" data-v="${p.id}"${p.stock>0?'':' disabled'}><span class="art">${img?`<img src="${esc(img)}" alt="">`:`<em>${initial(name)}</em>`}${hasDeal(p)?'<span class="ribbon">Offer</span>':''}${inBill?`<span class="count">${inBill}</span>`:''}</span><span class="nm">${esc(name)}${p.variant?` <small>${esc(p.variant)}</small>`:''}</span><span class="pr"><b>${tk(p.price)}</b><span class="m ${p.stock<=p.low?'bad':''}">${p.stock>0?p.stock+' '+p.unit:'Sold out'}</span></span></button>`}).join('')||'<p class="m">No product matches. Check the spelling or pick All.</p>'}

/* adding to the bill */
let audio;
function beep(){if(S.shop.sound===false)return;try{audio||=new AudioContext();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=880;g.gain.value=.05;o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.07)}catch(e){}}
function pick(id,qty){const p=prod(id);if(!p)return;if(qty)return addToCart(id,qty);weighed(p.unit)?weigh(p):addToCart(id)}
function weigh(p){
 modal(p.name,`<div class="due"><span>${tk(p.price)} per ${p.unit}</span><span>${p.stock} ${p.unit} in stock</span></div><div class="weights">${[.25,.5,1,2,5,10].map(q=>`<button data-wq="${q}" data-v="${p.id}">${q} ${p.unit}<small>${tk(Math.round(q*p.price))}</small></button>`).join('')}</div>`+formHtml([['q',`Other quantity (${p.unit})`,'num'],['m','Or sell by money (Tk)','num']],'Add to bill',v=>{const q=num(v.q)>0?q3(num(v.q)):q3(pais(v.m)/p.price);if(!(q>0))return toast('Enter a quantity or an amount');close();addToCart(p.id,q)}));
}
function lineDialog(i){
 const l=S.cart.lines[i],p=prod(l.pid);if(!l||!p)return;
 ask(l.name,[['qty',`Quantity (${l.unit})`,'num',l.qty],['price',`Price per ${l.unit} (Tk)`,'num',l.price/100],['note',S.shop.type==='electronics'?'Serial / IMEI':'Note on receipt','text',l.note]],'Update line',f=>{
  let q=q3(num(f.qty));if(!weighed(l.unit))q=Math.floor(q);const price=pais(f.price),others=sum(S.cart.lines.filter(x=>x!==l&&x.pid===l.pid),x=>x.qty);
  if(!(q>0)||!(price>0))return toast('Quantity and price must be above zero'),false;
  if(q+others>p.stock)return toast(`Only ${p.stock} ${p.unit} in stock`),false;
  const apply=by=>{if(price!==l.price)logIt('Price changed at counter',`${l.name}: ${tk(l.price)} to ${tk(price)}, approved by ${by}`);Object.assign(l,{qty:q,price,note:f.note});save();render()};
  if(price<l.price&&me.role==='cashier'){setTimeout(()=>approve(`Lower the price of ${l.name} to ${tk(price)}.`,apply));return}
  apply(me.name)});
}

/* Code 128 (set B) barcode */
const C128='212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112'.split(' ');
function barcode(text){
 const v=[...text].map(c=>c.charCodeAt(0)-32);if(!v.length||v.some(x=>x<0||x>94))return'';
 const all=[104,...v,(104+sum(v.map((x,i)=>x*(i+1)),x=>x))%103,106];let x=10,bars='';
 for(const code of all)[...C128[code]].forEach((w,i)=>{if(i%2===0)bars+=`<rect x="${x}" width="${w}" height="50"/>`;x+=Number(w)});
 return`<svg viewBox="0 0 ${x+10} 50" preserveAspectRatio="none" fill="#000" style="width:100%;height:46px">${bars}</svg>`;
}
function labelDialog(p){
 const one=`<div class="label"><b>${esc(S.shop.name)}</b><span>${esc(p.name)}${p.variant?' '+esc(p.variant):''}</span>${barcode(p.barcode)}<span>${esc(p.barcode)}</span><b>${tk(p.price)}</b></div>`;
 if(!barcode(p.barcode))return toast('Give this product a barcode in English letters or numbers first');
 modal('Price label',`<div class="paper">${one}</div>${FRAMED?'<p class="m">To print labels, use the app file opened directly in a browser.</p>':'<label>How many labels<input id="copies" inputmode="numeric" value="1"></label><button class="p" data-print>Print labels</button>'}`,{print:()=>{$('#print').innerHTML=`<div class="paper">${one.repeat(Math.min(200,Math.max(1,Math.floor(num($('#copies').value)))))}</div>`;window.print()}});
}

/* quick search, Ctrl+K */
function hits(q){
 q=q.trim().toLowerCase();const has=x=>x.toLowerCase().includes(q),can=v=>ROLES[me.role].includes(v);
 const list=[...ROLES[me.role].filter(has).map(v=>['go',v,t(v),'Page']),
  ...(q?S.products.filter(p=>p.active&&has(p.name+' '+p.bn+' '+p.barcode)).map(p=>['pick',p.id,p.name,`${tk(p.price)}, ${p.stock} ${p.unit}`]):[]),
  ...(q&&can('Customers')?S.customers.filter(c=>has(c.name+' '+c.phone)).map(c=>['person',c.id,c.name,'Due '+tk(c.due)]):[]),
  ...(q&&can('Returns')?S.sales.filter(s=>has('#'+s.no)).map(s=>['view',s.id,'Invoice #'+s.no,tk(s.total)]):[])].slice(0,9);
 return list.map(([a,v,n,h])=>`<button class="row sp" data-go="${a}" data-v="${v}"><span>${esc(n)}</span><span class="m">${esc(h)}</span></button>`).join('')||'<p class="m">Nothing found.</p>';
}
function palette(){modal('Quick search',`<input id="pal" placeholder="Page, product, customer or #invoice" autocomplete="off"><div class="col hits" id="hits">${hits('')}</div>`);$('#pal').focus()}

/* label each cell so tables can stack on small screens */
function stack(root){root.querySelectorAll('table').forEach(tb=>{if(tb.closest('.paper'))return;const h=[...tb.querySelectorAll('thead th')].map(x=>x.textContent);if(!h.length)return;tb.classList.add('stack');tb.querySelectorAll('tbody tr,tfoot tr').forEach(tr=>[...tr.children].forEach((c,i)=>{if(!c.colSpan||c.colSpan===1)c.dataset.l=h[i]||''}))})}

/* moving between sections */
function fullScreen(on){try{const d=document;if(on&&!d.fullscreenElement){d.documentElement.requestFullscreen?.()?.then(()=>ui.autoFull=true).catch(()=>{})}else if(!on&&d.fullscreenElement)d.exitFullscreen().catch(()=>{})}catch(e){}}
function goTo(v){
 if(v!==view){ui.hist.push(view);ui.hist=ui.hist.slice(-30)}
 if(v==='Sell')fullScreen(true);else if(view==='Sell'&&ui.autoFull){fullScreen(false);ui.autoFull=false}
 view=v;ui.drawer=false;ui.billOpen=false;render();scrollTo(0,0);
}
function goBack(){
 let v=ui.hist.pop();while(v&&(v===view||!ROLES[me.role].includes(v)))v=ui.hist.pop();
 v||='Home';if(view==='Sell'&&ui.autoFull){fullScreen(false);ui.autoFull=false}if(v==='Sell')fullScreen(true);
 view=v;ui.drawer=false;ui.billOpen=false;render();scrollTo(0,0);
}

/* shell */
function render(){
 const root=document.documentElement;root.dataset.mode=S.shop.mode;root.style.setProperty('--pri',S.shop.color);root.lang=S.shop.lang;
 forms=Object.fromEntries(Object.entries(forms).filter(([k])=>$('#modal [data-f="'+k+'"]')));
 if(!me){const sel=S.users.find(u=>u.id===ui.user)||S.users[0];ui.user=sel.id;
  const sample=S.products.filter(p=>p.active).slice(0,4);
  $('#app').innerHTML=`<div class="signin"><section class="showcase"><div class="brand"><span class="mono">${initial(S.shop.name)}</span><span><b>Poroson Retail POS</b><small>${esc(TYPES[S.shop.type][0])}</small></span></div>
  <div class="slip" aria-hidden="true">${sample.map(p=>`<div><span>${esc(p.name)}</span><span>${tk(p.price)}</span></div>`).join('')||'<div><span>Your products</span><span>৳0</span></div>'}<div class="sum"><span>Total</span><span>${tk(sum(sample,p=>p.price))}</span></div><div class="bars-code"></div></div>
  <div><h1>${esc(S.shop.name)}</h1><p>Sales, stock and baki, all at one counter.</p></div></section>
  <section class="panel col"><h2>Who is at the counter?</h2><div class="who">${S.users.map(u=>`<button class="${u.id===sel.id?'on':''}" data-a="who" data-v="${u.id}"><span class="mono">${initial(u.name)}</span><span>${esc(u.name)}</span><span class="m">${u.role}</span></button>`).join('')}</div>
  <form class="col pin" data-f="login"><input id="pin" name="pin" type="password" inputmode="${touch?'none':'numeric'}" maxlength="6" aria-label="PIN" placeholder="••••" autocomplete="off"><div class="pad">${[1,2,3,4,5,6,7,8,9,'Clear',0,'⌫'].map(k=>`<button type="button" data-a="key" data-v="${k}">${k}</button>`).join('')}</div><button class="p pay">Sign in</button></form>
  ${S.demo?'<p class="m">Sample data. PINs: Owner 1234, Manager 2222, Cashier 1111.</p><button data-a="newShop">Start my own shop</button>':''}<button class="link" data-a="acctOut">Sign out of this shop account</button></section></div>`;
  forms.login=v=>{if(sel.pin!==v.pin){$('#pin').value='';return toast('Wrong PIN')}me=sel;view='Home';render()};return}
 const focus=document.activeElement,fid=focus?.id,pos=focus?.selectionStart;
 const nav=ROLES[me.role].map(v=>`<button class="${v===view?'on':''}" data-a="go" data-v="${v}"${v===view?' aria-current="page"':''}>${icon(v)}<span>${esc(t(v))}</span></button>`).join('');
 const scrolls=[$('.rail nav')?.scrollLeft||0,$('.rail')?.scrollTop||0];
 const bare=view==='Sell'||S.shop.menuHidden||narrow.matches,showBack=view!=='Home'||ui.hist.length;
 $('#app').innerHTML=`<div class="shell${bare?' bare':''}${ui.drawer?' open':''}"><aside class="rail"><div class="brand"><span class="mono">${initial(S.shop.name)}</span><span><b>${esc(S.shop.name)}</b><small>Poroson Retail POS</small></span></div><button class="find" data-a="find">${icon('search')}<span>Quick search</span><kbd>Ctrl K</kbd></button><nav>${nav}</nav>
 <div class="foot">${view==='Sell'||narrow.matches?'':`<button data-a="hideMenu">${icon('menu')}${S.shop.menuHidden?'Keep menu open':'Hide menu'}</button>`}<button data-a="lang">${icon('globe')}${S.shop.lang==='bn'?'English':'বাংলা'}</button><button data-a="mode">${icon('moon')}${S.shop.mode==='dark'?'Light':'Dark'}</button><button data-a="out">${icon('out')}${esc(t('Sign out'))} (${esc(me.name)})</button></div></aside>
 ${bare&&ui.drawer?'<button class="scrim" data-a="drawer" aria-label="Close menu"></button>':''}
 <div class="page"><div class="topbar">${bare?`<button data-a="drawer" aria-expanded="${ui.drawer}">${icon('menu')}<span>Menu</span></button>`:''}${showBack?`<button data-a="back">${icon('back')}<span>${S.shop.lang==='bn'?'ফিরে যান':'Back'}</span></button>`:''}
  ${view==='Sell'?`<b class="title">${esc(S.shop.name)}</b>`:''}${S.demo?'<span class="m demo">Sample data. No real money moves.</span>':''}${storageOk?'':'<span class="bad">Not saved online yet. Check the internet and keep this page open.</span>'}
  ${readOnly()?'<span class="bad">Subscription ended. Nothing new can be saved.</span>':''}
  ${view==='Sell'?`<button data-a="full" class="end">${icon('expand')}<span>Full screen</span></button>`:''}</div><main class="col">${PAGES[view]()}</main></div></div>
 ${view==='Sell'?'':`<nav class="dock" aria-label="Main">${['Home','Sell','Products','Customers','Shift'].filter(v=>ROLES[me.role].includes(v)).slice(0,4).map(v=>`<button class="${v===view?'on':''}" data-a="go" data-v="${v}">${icon(v)}<span>${esc(t(v))}</span></button>`).join('')}<button data-a="drawer">${icon('menu')}<span>${S.shop.lang==='bn'?'আরও':'More'}</span></button></nav>`}`;
 stack($('#app'));document.body.classList.toggle('lock',view==='Sell'&&ui.billOpen&&phone.matches);
 $('.rail nav').scrollLeft=scrolls[0];$('.rail').scrollTop=scrolls[1];
 if(fid){const el=document.getElementById(fid);if(el){el.focus();try{el.setSelectionRange(pos,pos)}catch(e){}}}
}
function newShop(){modal('Start your shop',`<p class="bad">This removes all data now in the app.</p>`+formHtml([['name','Shop name'],['type','Business type','select','grocery',Object.entries(TYPES).map(([k,v])=>[k,v[0]])],['address','Address'],['phone','Phone'],['owner','Your name'],['pin','Owner PIN (4 to 6 digits)','password']],'Create shop',v=>{if(!v.name.trim()||!v.owner.trim())return toast('Shop name and your name are required');if(!/^\d{4,6}$/.test(v.pin))return toast('PIN must be 4 to 6 digits');S=migrate(fresh(v.type,{...v,real:true}));me=S.users[0];view='Products';close();save();render();toast('Shop created. Add your products.')}))}

/* actions */
const A={
 acctOut:()=>accountOut(),
 go:goTo,back:goBack,out:()=>{me=null;ui.hist=[];ui.drawer=false;fullScreen(false);render()},
 drawer:()=>{ui.drawer=!ui.drawer;render()},hideMenu:()=>{S.shop.menuHidden=!S.shop.menuHidden;ui.drawer=false;save();render()},full:()=>{ui.autoFull=false;fullScreen(!document.fullscreenElement)},lang:()=>{S.shop.lang=S.shop.lang==='bn'?'en':'bn';save();render()},mode:()=>{S.shop.mode=S.shop.mode==='dark'?'light':'dark';save();render()},
 cat:v=>{ui.cat=v;render()},find:palette,label:v=>labelDialog(prod(Number(v))),
 order:v=>{const[id,q]=v.split(':').map(Number),p=prod(id);if(!pur.lines.some(l=>l.pid===id))pur.lines.push({pid:id,qty:String(q),cost:String(p.cost/100),expiry:''});toast(p.name+' added to the purchase')},
 toggleOffer:v=>{const o=S.offers.find(o=>o.id===Number(v));o.active=!o.active;logIt('Offer '+(o.active?'on':'off'),o.name);save();render()},
 delOffer:v=>confirmBox('Delete this offer?',()=>{S.offers=S.offers.filter(o=>o.id!==Number(v));save();render()}),
 newOffer:()=>ask('New offer',[['name','Offer name, e.g. Eid sale'],['kind','Type','select','percent',[['percent','Percent off'],['bxgy','Buy some, get some free']]],['target','Applies to','select','category',[['category','One category'],['product','One product'],['all','Everything']]],['cat','Category (if one category)','select','',[...new Set(S.products.filter(p=>p.active).map(p=>p.cat))]],['pid','Product (if one product)','select','',S.products.filter(p=>p.active).map(p=>[p.id,p.name])],['value','Percent off (1 to 90)','num',10],['buy','Buy quantity (for free-item offers)','num',2],['free','Free quantity','num',1],['from','Starts (optional)','date'],['to','Ends (optional)','date']],'Save offer',f=>{
   const value=num(f.value),buy=Math.floor(num(f.buy)),free=Math.floor(num(f.free));
   if(!f.name.trim())return toast('Name the offer'),false;
   if(f.kind==='percent'&&!(value>=1&&value<=90))return toast('Percent must be 1 to 90'),false;
   if(f.kind==='bxgy'&&!(buy>=1&&free>=1))return toast('Buy and free must be at least 1'),false;
   if(f.from&&f.to&&f.from>f.to)return toast('The end date is before the start'),false;
   S.offers.push({id:nid(),name:f.name.trim(),kind:f.kind,target:f.target,cat:f.cat,pid:Number(f.pid),value,buy,free,from:f.from,to:f.to,active:true});logIt('Offer added',f.name)}),
 remind:v=>{const c=cust(v),en=`Dear ${c.name}, your due at ${S.shop.name} is ${tk(c.due)}. Please pay when you can. Thank you.`,bn=`প্রিয় ${c.name}, ${S.shop.name}-এ আপনার বাকি ${tk(c.due)}। সুবিধামতো পরিশোধ করার অনুরোধ রইল। ধন্যবাদ।`;
  modal('Due reminder',`<p class="m">${esc(c.phone)}. Copy a message and send it by SMS or WhatsApp.</p><p>${esc(bn)}</p><button class="p" data-bn>Copy Bangla</button><p>${esc(en)}</p><button data-en>Copy English</button>`,{bn:()=>copy(bn),en:()=>copy(en)})},who:v=>{ui.user=Number(v);render();if(!touch)$('#pin').focus()},key:v=>{const i=$('#pin');i.value=v==='Clear'?'':v==='⌫'?i.value.slice(0,-1):(i.value+v).slice(0,6)},add:v=>pick(Number(v)),line:v=>lineDialog(Number(v)),
 layout:v=>{S.shop.layout=v;save();render()},sound:()=>{S.shop.sound=S.shop.sound===false;save();render();toast(S.shop.sound?'Scan sound on':'Scan sound off')},
 quickDisc:v=>{S.cart.disc=v==='0'?'':v;S.cart.discType=v==='0'?'amount':'percent';save();render()},
 toBill:()=>{ui.billOpen=true;render()},closeBill:()=>{ui.billOpen=false;render()},
 bill:v=>{const i=S.held.findIndex(h=>h.n===Number(v));if(i<0)return;const[h]=S.held.splice(i,1);if(S.cart.lines.length)S.held.push(S.cart);S.cart={...h,lines:h.lines.filter(l=>prod(l.pid))};save();render()},
 photo:v=>{const p=prod(Number(v));modal('Photo of '+p.name,(photo(p)?`<img src="${esc(photo(p))}" alt="" style="width:240px;border-radius:12px;align-self:center">`:'')+`<label>Choose a picture<input type="file" accept="image/jpeg,image/png,image/webp" data-photo="${p.id}"></label>${photo(p)?'<button data-remove>Remove photo</button>':''}`,{remove:()=>{delete p.photo;close();save();render()}})},
 inc:v=>{const l=S.cart.lines[v],p=prod(l.pid);if(sum(S.cart.lines.filter(x=>x.pid===l.pid),x=>x.qty)+1>p.stock)return toast('No more in stock');l.qty=q3(l.qty+1);save();render()},
 dec:v=>{const l=S.cart.lines[v];l.qty=q3(l.qty-1);if(l.qty<=0)S.cart.lines.splice(v,1);save();render()},
 del:v=>{S.cart.lines.splice(v,1);save();render()},
 clear:()=>confirmBox('Clear this bill?',()=>{S.cart=emptyCart();save();render()}),
 pay:payDialog,
 hold:()=>{if(!S.cart.lines.length)return toast('This bill is still empty');S.held.push(S.cart);S.cart=emptyCart();save();render()},
 newCust:()=>ask('New customer',[['name','Name'],['phone','Phone'],['due','Old due, if any (Tk)','num']],'Save',v=>{if(!v.name.trim())return toast('Name is required'),false;const c={id:nid(),name:v.name.trim(),phone:v.phone,due:me.role==='cashier'?0:Math.max(0,pais(v.due)),points:0};S.customers.push(c);if(view==='Sell')S.cart.cust=c.id}),
 newSup:()=>ask('New supplier',[['name','Name'],['phone','Phone'],['due','Old due, if any (Tk)','num']],'Save',v=>{if(!v.name.trim())return toast('Name is required'),false;const s={id:nid(),name:v.name.trim(),phone:v.phone,due:Math.max(0,pais(v.due))};S.suppliers.push(s);pur.sup=s.id}),
 collect:v=>{const c=cust(v);ask('Collect due from '+c.name,[['amt',`Amount (due ${tk(c.due)})`,'num',c.due/100],['m','Received by','select','Cash',['Cash','bKash','Nagad','Card']]],'Receive',f=>{const a=pais(f.amt);if(a<=0||a>c.due)return toast('Enter an amount up to the due'),false;if(f.m==='Cash'&&!openShift())return toast('Open a shift first'),false;c.due-=a;if(f.m==='Cash')cashMove(a,'Due from '+c.name);logIt('Due collected',c.name+' '+tk(a)+' '+f.m)})},
 paySup:v=>{const s=S.suppliers.find(s=>s.id===Number(v));ask('Pay '+s.name,[['amt',`Amount (due ${tk(s.due)})`,'num',s.due/100],['m','Paid by','select','Cash',['Cash','bKash','Bank']]],'Pay',f=>{const a=pais(f.amt);if(a<=0||a>s.due)return toast('Enter an amount up to the due'),false;if(f.m==='Cash'&&!openShift())return toast('Open a shift first'),false;s.due-=a;if(f.m==='Cash')cashMove(-a,'Paid '+s.name);logIt('Supplier paid',s.name+' '+tk(a)+' '+f.m)})},
 history:v=>{const c=cust(v),list=S.sales.filter(s=>s.cust===c.id);modal(c.name,tableHtml(table(['Invoice','When','Total','Due'],list.slice(-20).reverse().map(s=>['#'+s.no,when(s.at),M(s.total),M(s.due)]))))},
 editProd:v=>{const p=prod(Number(v))||{unit:'pcs',low:5,cat:'',barcode:String(Date.now()).slice(-10)};
  ask(p.id?'Edit product':'Add product',[['name','Name (English)','text',p.name],['bn','Name (Bangla)','text',p.bn],['cat','Category','text',p.cat],['barcode','Barcode (scan or type)','text',p.barcode],['variant','Size / colour / variant','text',p.variant],['unit','Unit','select',p.unit,['pcs','kg','litre','meter','box']],['cost','Buying price (Tk)','num',p.cost!=null?p.cost/100:''],['price','Selling price (Tk)','num',p.price!=null?p.price/100:''],...(p.id?[]:[['stock','Opening stock','num']]),['low','Warn when stock is at or below','num',p.low],['expiry','Expiry date (optional)','date',p.expiry],...(p.id?[['active','Status','select','yes',[['yes','Selling'],['no','Remove from shop']]]]:[])],'Save',f=>{
   if(!f.name.trim()||!(pais(f.price)>0))return toast('Name and selling price are required'),false;
   if(f.barcode&&S.products.some(x=>x.active&&x.id!==p.id&&x.barcode===f.barcode.trim()))return toast('Another product has this barcode'),false;
   const d={name:f.name.trim(),bn:f.bn,cat:f.cat.trim()||'General',barcode:f.barcode.trim(),variant:f.variant,unit:f.unit,cost:Math.max(0,pais(f.cost)),price:pais(f.price),low:num(f.low),expiry:f.expiry,active:f.active!=='no'};
   if(p.id){logIt('Product edited',d.name+' price '+tk(p.price)+' → '+tk(d.price));Object.assign(p,d);S.cart.lines=S.cart.lines.filter(l=>l.pid!==p.id)}else{const id=nid();S.products.push({id,sku:'P'+id,stock:Math.max(0,num(f.stock)),...d})}})},
 adjust:v=>{const p=prod(Number(v));ask('Adjust stock: '+p.name,[['qty',`Counted stock now (${p.unit})`,'num',p.stock],['why','Reason','select','Stock count',['Stock count','Damaged','Expired','Lost','Own use']]],'Save',f=>{const n=num(f.qty);if(n<0)return toast('Stock cannot be negative'),false;logIt('Stock adjusted',`${p.name}: ${p.stock} → ${n} (${f.why})`);p.stock=q3(n)})},
 stock:v=>{ui.stock=v;render()},purDel:v=>{pur.lines.splice(v,1);render()},savePur:savePurchase,
 view:v=>receipt(S.sales.find(s=>s.id===Number(v))),ret:v=>returnDialog(S.sales.find(s=>s.id===Number(v))),
 rep:v=>{ui.rep=v;render()},range:v=>{ui.from=day(ago(Number(v)));ui.to=day(new Date());render()},
 csv:()=>download(ui.rep.replace(/ /g,'-')+'_'+ui.from+'_'+ui.to+'.csv',csv(REPORTS[ui.rep]()),'text/csv'),csvCopy:()=>copy(csv(REPORTS[ui.rep]()).slice(1)),
 backup:()=>download('poroson-backup-'+day(new Date())+'.json',JSON.stringify(S),'application/json'),backupCopy:()=>copy(JSON.stringify(S)),
 editUser:v=>{const u=S.users.find(u=>u.id===Number(v))||{role:'cashier'};ask(u.id?'Edit user':'Add user',[['name','Name','text',u.name],['role','Role','select',u.role,['cashier','manager','owner']],['pin',u.id?'New PIN (blank keeps the old one)':'PIN (4 to 6 digits)','password'],...(u.id&&u.id!==me.id?[['remove','Remove this user','select','no',[['no','No'],['yes','Yes']]]]:[])],'Save',f=>{
   if(f.remove==='yes'){S.users=S.users.filter(x=>x!==u);logIt('User removed',u.name);return}
   if(!f.name.trim())return toast('Name is required'),false;if((!u.id||f.pin)&&!/^\d{4,6}$/.test(f.pin))return toast('PIN must be 4 to 6 digits'),false;
   if(u.role==='owner'&&f.role!=='owner'&&S.users.filter(x=>x.role==='owner').length<2)return toast('At least one owner is needed'),false;
   if(u.id)Object.assign(u,{name:f.name.trim(),role:f.role,pin:f.pin||u.pin});else S.users.push({id:nid(),name:f.name.trim(),role:f.role,pin:f.pin});logIt('User saved',f.name)})},
 newShop,
 demo:()=>ask('Load sample data',[['type','Business type','select',S.shop.type,Object.entries(TYPES).map(([k,v])=>[k,v[0]])],['sure','Type DELETE to replace all current data']],'Load',f=>{if(f.sure!=='DELETE')return toast('Type DELETE to confirm'),false;S=migrate(fresh(f.type));me=S.users[0];view='Home'})
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.x!==undefined)return close();
 if(b.dataset.cash!==undefined){$('#modal input[name=cash]').value=b.dataset.cash;return balance()}
 if(b.dataset.go){const v=b.dataset.v,a=b.dataset.go;close();if(a==='pick'){goTo('Sell');return pick(Number(v))}if(a==='person'){ui.cq=cust(v).name;return goTo('Customers')}return A[a](v)}
 if(b.dataset.wq!==undefined){close();return addToCart(Number(b.dataset.v),Number(b.dataset.wq))}
 if(b.closest('#modal'))for(const k in modalClicks)if(b.dataset[k]!==undefined)return modalClicks[k]();
 if(b.dataset.a&&!b.disabled)A[b.dataset.a](b.dataset.v);
});
document.addEventListener('submit',e=>{e.preventDefault();const f=forms[e.target.dataset.f];if(f)f(Object.fromEntries(new FormData(e.target)))});
document.addEventListener('input',e=>{if(e.target.id==='pal')return $('#hits').innerHTML=hits(e.target.value);if(e.target.closest('#modal'))balance();const k=e.target.dataset.i;if(!k||k==='from'||k==='to'||k==='cust')return;ui[k]=e.target.value;if(k==='q')$('#tiles').innerHTML=tilesHtml();else render()});
document.addEventListener('change',e=>{const el=e.target,d=el.dataset;
 if(d.i==='cust'){S.cart.cust=el.value;S.cart.redeem=false;save();setTimeout(render,0)}
 else if(d.redeem!==undefined){S.cart.redeem=el.checked;save();setTimeout(render,0)}
 else if(d.i==='from'||d.i==='to'){ui[d.i]=el.value;render()}
 else if(d.c){ if(d.c==='disc'||d.c==='discType')S.cart[d.c]=el.value;
  else{const l=S.cart.lines[d.v];if(d.c==='note')l.note=el.value;else{const p=prod(l.pid);let q=q3(num(el.value));if(l.unit==='pcs'||l.unit==='box')q=Math.floor(q);const others=sum(S.cart.lines.filter(x=>x!==l&&x.pid===l.pid),x=>x.qty);if(q<=0)S.cart.lines.splice(d.v,1);else if(q+others>p.stock)toast(`Only ${p.stock} ${p.unit} in stock`);else l.qty=q}}
  save();setTimeout(render,0)}
 else if(d.p){if(d.p==='add'){const p=prod(Number(el.value));if(p)pur.lines.push({pid:p.id,qty:'1',cost:String(p.cost/100),expiry:''})}else pur[d.p]=el.value;setTimeout(render,0)}
 else if(d.pl){pur.lines[d.v][d.pl]=el.value;setTimeout(render,0)}
 else if(d.photo!==undefined&&el.files[0]){const p=prod(Number(d.photo)),img=new Image,url=URL.createObjectURL(el.files[0]);
  img.onload=()=>{const c=document.createElement('canvas');c.width=240;c.height=180;const k=Math.max(240/img.width,180/img.height),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,240,180);g.drawImage(img,(240-img.width*k)/2,(180-img.height*k)/2,img.width*k,img.height*k);p.photo=c.toDataURL('image/jpeg',.75);URL.revokeObjectURL(url);close();save();render();toast('Photo saved')};
  img.onerror=()=>{URL.revokeObjectURL(url);toast('That file is not a picture')};img.src=url}
 else if(d.restore!==undefined&&el.files[0])el.files[0].text().then(x=>{let n;try{n=JSON.parse(x)}catch(e){}if(!n||n.v!==1||!n.shop||!TYPES[n.shop.type]||!Array.isArray(n.products)||!Array.isArray(n.users)||!n.users.length)return toast('That is not a Poroson backup file');confirmBox('Replace all current data with this backup?',()=>{S=migrate(n);me=null;save();render()})});
});
document.addEventListener('keydown',e=>{
 if(!S)return;
 if(me&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();return palette()}
 if(e.key==='Escape'){if($('#modal').innerHTML)return close();if(ui.drawer||ui.billOpen){ui.drawer=ui.billOpen=false;render()}return}
 if(e.key==='Enter'&&e.target.id==='pal'){e.preventDefault();return $('#hits button')?.click()}
 if(!me||view!=='Sell'||$('#modal').innerHTML)return;
 if(e.key==='F9'){e.preventDefault();payDialog()}
 if(e.key==='F2'){e.preventDefault();$('#q').focus()}
 if(e.key==='F4'){e.preventDefault();A.hold()}
 if(e.key==='Enter'&&e.target.id==='q'){let q=ui.q.trim().toLowerCase(),n=0;const x=q.match(/^(\d+(?:\.\d+)?)\s*\*\s*(.+)$/);if(x){n=q3(Number(x[1]));q=x[2]}if(!q)return;const list=S.products.filter(p=>p.active);const hit=list.find(p=>p.barcode.toLowerCase()===q||p.sku.toLowerCase()===q);const m=hit?[hit]:list.filter(p=>(p.name+' '+p.bn).toLowerCase().includes(q));
  if(m.length===1){if(n&&!weighed(m[0].unit))n=Math.floor(n)||1;ui.q='';e.target.value='';pick(m[0].id,n);$('#tiles').innerHTML=tilesHtml()}else toast(m.length?'More than one match. Tap the product.':'No product with that code')}
});
[narrow,phone].forEach(m=>m.addEventListener('change',()=>{ui.drawer=false;if(!m.matches)ui.billOpen=false;if(S)render();else if(adminData&&onAdmin())adminRender()}));

/* ---- shop account, online saving, subscription and admin panel ---- */
let acct=null,version=0,synced='',busy=false,dirty=false,lastCart=null,billing=null,authTab='login',adminData=null,adminView='Overview',adminQ='',adminHist=[];
const onAdmin=()=>location.pathname.replace(/\/$/,'')==='/admin';
const readOnly=()=>!!acct&&!acct.sub.active;
const devKey=()=>'poroson_device_'+acct.id;
const shared=()=>JSON.stringify({...S,cart:undefined,held:undefined});

/* Shop data travels compressed, so it stays small. */
async function pack(text){
 const bytes=new Uint8Array(await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
 let out='';for(let i=0;i<bytes.length;i+=32768)out+=String.fromCharCode(...bytes.subarray(i,i+32768));
 return btoa(out);
}
async function unpack(z){
 const bytes=Uint8Array.from(atob(z),c=>c.charCodeAt(0));
 return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
}
async function api(path,data){
 const res=await fetch(path,data===undefined?undefined:{method:'POST',headers:{'Content-Type':'application/json','X-Poroson':'1'},body:JSON.stringify(data)});
 let json;try{json=await res.json()}catch(e){throw Object.assign(new Error('Cannot reach the server'),{status:res.ok?503:res.status})}
 if(!res.ok)throw Object.assign(new Error(json.error),{status:res.status});
 return json;
}
let lastPull=0;
async function getData(v){
 lastPull=Date.now();
 const r=await api('/api/data?v='+v);
 if(r.z!==undefined)r.data=await unpack(r.z);
 return r;
}

/* The bill being typed and held bills stay on this device; everything else is saved online. */
function keep(){
 try{localStorage.setItem(devKey(),JSON.stringify({cart:S.cart,held:S.held,pending:dirty?{version,data:shared()}:null}))}catch(e){}
}
function save(){
 if(!acct)return;
 dirty=shared()!==synced;keep();push();
}
async function push(){
 if(busy||!dirty||!acct)return;
 busy=true;
 const sending=shared();
 try{
  const r=await api('/api/data',{version,z:await pack(sending)});
  version=r.version;synced=sending;dirty=shared()!==synced;keep();
  if(!dirty)lastCart=null;
  if(!storageOk){storageOk=true;if(!$('#modal').innerHTML)render()}
 }catch(e){
  if(!e.status||e.status>=500){if(storageOk){storageOk=false;render()}busy=false;return} /* offline: try again later */
  busy=false;return refused(e);
 }
 busy=false;push();
}
/* The server said no (another device saved first, plan ended, or a plan limit). Show the saved copy. */
async function refused(e){
 const cart=lastCart;lastCart=null;dirty=false;
 try{await pull(true)}catch(x){return x.status===401||x.status===403?boot():toast(x.message)}
 if(cart&&!S.cart.lines.length){S.cart=cart;keep();render()}
 modal('Your last change was not saved',`<p>${esc(e.message)}</p><p>The screen now shows what is saved. Please do that last step again.${cart?' The bill is still here, so press Pay again and use the new receipt.':''}</p>`);
}
async function pull(force){
 const r=await getData(force?-1:version);
 acct=r.account;
 if(r.data===undefined||(!force&&(dirty||busy||$('#modal').innerHTML)))return; /* never replace work done while loading */
 const cart=S.cart,held=S.held;
 S=migrate({...JSON.parse(r.data),cart,held});
 version=r.version;synced=shared();dirty=false;
 if(me)me=S.users.find(u=>u.id===me.id)||null;
 close();keep();render();
}
/* Look for other devices' changes once a minute, and when the app is opened again, to stay inside Netlify's free plan. */
function refresh(){
 const typing=/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName||'');
 if(!acct||!S||dirty||busy||typing||$('#modal').innerHTML||document.hidden)return;
 pull().catch(e=>{if(e.status===401||e.status===403)boot()});
}
setInterval(()=>{
 if(!acct||!S)return;
 if(dirty)return push();
 if(Date.now()-lastPull>=60000)refresh();
},10000);
document.addEventListener('visibilitychange',()=>{if(Date.now()-lastPull>=5000)refresh()});
addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});

async function boot(){
 me=null;S=null;billing=null;
 if(onAdmin()){acct=null;return adminBoot()} /* the admin panel has its own link */
 let r;
 try{r=await getData(-1)}
 catch(e){
  if(e.status===401){acct=null;return authScreen()}
  acct=null;$('#app').innerHTML=`<main class="col"><div class="card col"><h2>${e.status===403?'Account suspended':'Cannot reach the server'}</h2><p>${esc(e.message)}</p><div class="row"><button class="p" data-s="retry">Try again</button><button data-s="logout">Sign out</button></div></div></main>`;return;
 }
 acct=r.account;version=r.version;
 let dev={};try{dev=JSON.parse(localStorage.getItem(devKey()))||{}}catch(e){}
 const unsent=dev.pending&&dev.pending.version===version?dev.pending.data:null;
 S=migrate({...JSON.parse(unsent||r.data),cart:dev.cart||emptyCart(),held:dev.held||[]});
 synced=JSON.stringify({...JSON.parse(r.data),cart:undefined,held:undefined});
 dirty=!!unsent;render();push();
 if(dev.pending&&!unsent&&dev.pending.data!==JSON.stringify({...JSON.parse(r.data),cart:undefined,held:undefined}))modal('Check your last work','<p>Changes made on this device while offline were not saved, because another device saved first. Please check your latest sales and enter any missing one again.</p>');
}
async function accountOut(){
 if(dirty)return toast('Some changes are not saved online yet. Wait for the internet.');
 try{localStorage.removeItem(devKey())}catch(e){}
 await api('/api/logout',{});authTab='login';boot();
}

/* sign-in and sign-up, same look as the counter sign-in screen */
function authScreen(){
 const tabs=onAdmin()?[]:[['login','Sign in'],['register','Create shop account']];
 const forms_={
  login:()=>formHtml([['email','Email','email'],['password','Password','password']],'Sign in',v=>enter('/api/login',v)),
  register:()=>formHtml([['shop','Shop name'],['type','Business type','select','grocery',Object.entries(TYPES).map(([k,v])=>[k,v[0]])],['owner','Your name'],['email','Email','email'],['password','Password (8 or more)','password'],['pin','Owner PIN for the counter (4 to 6 digits)','password']],'Start 14-day free trial',v=>{
   if(!v.shop.trim()||!v.owner.trim())return toast('Shop name and your name are required');
   if(!/^\d{4,6}$/.test(v.pin))return toast('PIN must be 4 to 6 digits');
   const data=migrate(fresh(v.type,{real:true,name:v.shop.trim(),owner:v.owner.trim(),pin:v.pin}));
   return pack(JSON.stringify({...data,cart:undefined,held:undefined})).then(z=>enter('/api/register',{shop:v.shop,email:v.email,password:v.password,z}))}),
  admin:()=>formHtml([['email','Admin email','email'],['password','Password','password']],'Sign in to admin panel',async v=>{try{await api('/api/admin/login',v);adminView='Overview';adminHist=[];await adminBoot()}catch(e){toast(e.message)}})
 };
 forms={};
 $('#app').innerHTML=`<div class="signin"><section class="showcase"><div class="brand"><span class="mono">P</span><span><b>Poroson Retail POS</b><small>Every shop has its own account</small></span></div>
 <div class="slip" aria-hidden="true"><div><span>Miniket rice</span><span>৳78</span></div><div><span>Soybean oil 5L</span><span>৳860</span></div><div><span>Sugar</span><span>৳120</span></div><div class="sum"><span>Total</span><span>৳1,058</span></div><div class="bars-code"></div></div>
 <div><h1>Poroson Retail POS</h1><p>Sales, stock and baki, all at one counter.</p></div></section>
 <section class="panel col"><div class="tabs2">${tabs.map(([k,n])=>`<button class="${authTab===k?'on':''}" data-s="tab" data-v="${k}">${n}</button>`).join('')}</div>${onAdmin()?'<h2>Admin sign in</h2>':''}<div class="card">${forms_[onAdmin()?'admin':authTab]()}</div></section></div>`;
}
let entering=false;
async function enter(path,body){
 if(entering)return;entering=true;
 try{await api(path,body);await boot()}catch(e){toast(e.message)}
 entering=false;
}

/* owner's subscription page */
function subscriptionPage(){
 if(!billing){api('/api/billing').then(b=>{billing=b;if(view==='Subscription')render()}).catch(e=>toast(e.message));return`<h1>${esc(t('Subscription'))}</h1><div class="card">Loading…</div>`}
 const s=acct.sub;
 return`<h1>${esc(t('Subscription'))}</h1><section class="hero"><div><div class="m">${esc(s.plan.name)} plan${s.trial?', free trial':''}</div><div class="big">${s.active?s.days+' days':'Ended'}</div><div class="m">${s.active?'left, until ':'on '}${new Date(s.until).toLocaleDateString('en-GB',{dateStyle:'medium'})}</div></div><div class="m">${esc(billing.payTo)}<br>Send the money, then enter the transaction ID below.</div></section>
 <div class="stats">${billing.plans.map(p=>`<div class="stat"><span class="m">${esc(p.name)}</span><b>${tk(p.price)}</b><span class="m">a month, up to ${p.max_staff} staff</span></div>`).join('')}</div>
 <div class="two"><div class="card col"><h2>Pay</h2>${formHtml([['plan','Plan','select',s.plan.id,billing.plans.map(p=>[p.id,p.name+', '+tk(p.price)+' a month'])],['months','Months','select','1',['1','3','6','12']],['method','Paid by','select','bKash',['bKash','Nagad','Bank']],['trx','Transaction ID']],'Submit payment',async v=>{try{await api('/api/billing',{plan:Number(v.plan),months:Number(v.months),method:v.method,trx:v.trx});billing=null;render();toast('Sent for approval')}catch(e){toast(e.message)}})}</div>
 <div class="card col"><h2>Change account password</h2>${formHtml([['old','Current password','password'],['password','New password','password']],'Change password',async v=>{try{await api('/api/password',v);render();toast('Password changed')}catch(e){toast(e.message)}})}</div></div>
 <div class="card col"><h2>Your payments</h2>${tableHtml(table(['Date','Plan','Amount','Transaction','Status'],billing.payments.map(p=>[when(p.at),p.plan+' × '+p.months,M(p.amount),p.trx,p.status])))}</div>`;
}

/* admin panel: shop accounts and subscriptions only */
async function adminBoot(){
 try{adminData=await api('/api/admin/overview')}catch(e){if(e.status!==401)toast(e.message);return authScreen()}
 adminRender();
}
const ADMIN_ICONS={Overview:'Home',Shops:'Products',Payments:'Subscription',Plans:'Offers'};
function adminRender(){
 const d=adminData,now=Date.now(),date=x=>new Date(x).toLocaleDateString('en-GB',{dateStyle:'medium'});
 const until=s=>Math.max(s.trial_ends,s.paid_until),pending=d.payments.filter(p=>p.status==='pending');
 const state=s=>s.suspended?'Suspended':until(s)<now?'Ended':s.paid_until>now?'Paying':'Trial';
 const rows=(heads,body,empty)=>`<div class="scroll"><table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${body.join('')||`<tr><td colspan="${heads.length}" class="m">${empty}</td></tr>`}</tbody></table></div>`;
 const payRows=list=>rows(['Shop','Plan','Amount','Method','Transaction','Status',''],list.map(p=>`<tr><td>${esc(p.shop)}</td><td>${esc(p.plan)} × ${p.months}</td><td>${tk(p.amount)}</td><td>${p.method}</td><td>${esc(p.trx)}</td><td>${p.status}</td><td>${p.status==='pending'?`<button class="p" data-s="approve" data-v="${p.id}">Approve</button> <button data-s="reject" data-v="${p.id}">Reject</button>`:''}</td></tr>`),'No payments.');
 const stat=(l,v,h)=>`<div class="stat"><span class="m">${l}</span><b>${v}</b><span class="m">${h}</span></div>`;
 forms={};
 const pages={
  Overview:()=>`<h1>Overview</h1><div class="stats">${stat('Shops',d.shops.length,'accounts')}${stat('Paying',d.shops.filter(s=>state(s)==='Paying').length,'now')}${stat('Free trial',d.shops.filter(s=>state(s)==='Trial').length,'now')}${stat('Waiting',pending.length,'payments to check')}${stat('Collected',tk(sum(d.payments.filter(p=>p.status==='approved'),p=>p.amount)),'approved in total')}</div><div class="card col"><h2>Payments to check</h2><p class="m">Approve only after you see the money in your own account.</p>${payRows(pending)}</div>`,
  Shops:()=>`<h1>Shops</h1><input id="adminQ" placeholder="Search shop or email" value="${esc(adminQ)}" style="max-width:320px"><div class="card">${rows(['Shop','Email','Plan','Status','Valid until','Joined',''],d.shops.filter(s=>(s.name+' '+s.email).toLowerCase().includes(adminQ.toLowerCase())).map(s=>`<tr><td>${esc(s.name)}</td><td>${esc(s.email)}</td><td>${esc(s.plan)}</td><td class="${s.suspended||until(s)<now?'bad':''}">${state(s)}</td><td>${date(until(s))}</td><td>${date(s.created)}</td><td><button data-s="extend" data-v="${s.id}">Add days</button> <button data-s="reset" data-v="${s.id}">Reset password</button> <button data-s="suspend" data-v="${s.id}">${s.suspended?'Unsuspend':'Suspend'}</button></td></tr>`),'No shops found.')}</div>`,
  Payments:()=>`<h1>Payments</h1><div class="card">${payRows(d.payments)}</div>`,
  Plans:()=>`<h1>Plans</h1><div class="two">${d.plans.map(p=>`<div class="card col"><h2>${esc(p.name)}</h2>${formHtml([['price','Price a month (Tk)','num',p.price/100],['max_staff','Staff allowed (besides owners)','num',p.max_staff]],'Save plan',v=>adminDo('/api/admin/plans/'+p.id,{price:pais(v.price),max_staff:num(v.max_staff)},'Saved'))}</div>`).join('')}</div>`
 };
 const nav=Object.keys(pages).map(v=>`<button class="${v===adminView?'on':''}" data-s="go" data-v="${v}">${icon(ADMIN_ICONS[v])}<span>${v}</span></button>`).join('');
 const bare=narrow.matches;
 $('#app').innerHTML=`<div class="shell${bare?' bare':''}${ui.drawer?' open':''}"><aside class="rail"><div class="brand"><span class="mono">P</span><span><b>Poroson</b><small>Admin panel</small></span></div><nav>${nav}</nav><div class="foot"><button data-s="logout">${icon('out')}Sign out</button></div></aside>${bare&&ui.drawer?'<button class="scrim" data-s="drawer" aria-label="Close menu"></button>':''}
 <div class="page"><div class="topbar">${bare?`<button data-s="drawer">${icon('menu')}<span>Menu</span></button>`:''}${adminHist.length?`<button data-s="back">${icon('back')}<span>Back</span></button>`:''}</div><main class="col">${pages[adminView]()}</main></div></div>`;
 stack($('#app'));
}
async function adminDo(path,body,message){
 try{await api(path,body);close();await adminBoot();toast(message)}catch(e){toast(e.message)}
}
const shopById=v=>adminData.shops.find(s=>s.id===v);
const SA={
 tab:v=>{authTab=v;authScreen()},retry:()=>boot(),logout:async()=>{await api(onAdmin()?'/api/admin/logout':'/api/logout',{});authTab='login';boot()},
 go:v=>{if(v!==adminView)adminHist.push(adminView);adminView=v;ui.drawer=false;adminRender();scrollTo(0,0)},
 back:()=>{adminView=adminHist.pop()||'Overview';ui.drawer=false;adminRender()},drawer:()=>{ui.drawer=!ui.drawer;adminRender()},
 approve:v=>adminDo('/api/admin/payments/'+v,{approve:true},'Approved'),reject:v=>adminDo('/api/admin/payments/'+v,{approve:false},'Rejected'),
 suspend:v=>adminDo('/api/admin/shops/'+v,{suspended:!shopById(v).suspended},'Updated'),
 extend:v=>modal('Add days: '+shopById(v).name,formHtml([['days','Days to add','num',7]],'Add',f=>adminDo('/api/admin/shops/'+v,{days:num(f.days)},'Days added'))),
 reset:v=>modal('New password for '+shopById(v).name,formHtml([['password','New password (8 or more)','password']],'Set password',f=>adminDo('/api/admin/shops/'+v,{password:f.password},'Password changed')))
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)SA[b.dataset.s](b.dataset.v)});
document.addEventListener('input',e=>{if(e.target.id!=='adminQ')return;adminQ=e.target.value;const at=e.target.selectionStart;adminRender();const el=$('#adminQ');el.focus();el.setSelectionRange(at,at)});
boot();
