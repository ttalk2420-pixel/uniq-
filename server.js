// uniq backend. No npm install needed. Run: node server.js
const http=require('http'),https=require('https'),fs=require('fs'),path=require('path'),os=require('os'),crypto=require('crypto');
const engine=require('./public/engine.js'),SEED=require('./public/vendors.js');
const PORT=process.env.PORT||3000,PIN=process.env.VENDOR_PIN||'1234';
const RZ_ID=process.env.RAZORPAY_KEY_ID,RZ_SECRET=process.env.RAZORPAY_KEY_SECRET; // optional: real card/netbanking/UPI gateway
const DB=path.join(__dirname,'data.json');
let S=fs.existsSync(DB)?JSON.parse(fs.readFileSync(DB,'utf8')):{vendors:JSON.parse(JSON.stringify(SEED)),tokens:[]};
S.pin=PIN;
const save=()=>fs.writeFileSync(DB,JSON.stringify(S));
const clients=new Set(),bcast=()=>clients.forEach(r=>r.write('data: u\n\n'));
setInterval(()=>clients.forEach(r=>r.write(': ping\n\n')),25000);
const send=(res,c,o)=>{res.writeHead(c,{'Content-Type':'application/json'});res.end(JSON.stringify(o))};
const readBody=req=>new Promise(r=>{let d='';req.on('data',c=>{d+=c;if(d.length>1e5)req.destroy()});req.on('end',()=>{try{r(JSON.parse(d||'{}'))}catch(e){r({})}})});
function rz(p,data){return new Promise((ok,no)=>{const b=JSON.stringify(data);
 const r=https.request({host:'api.razorpay.com',path:p,method:'POST',auth:RZ_ID+':'+RZ_SECRET,headers:{'Content-Type':'application/json','Content-Length':Buffer.byteLength(b)}},res=>{let d='';res.on('data',c=>d+=c);res.on('end',()=>{try{const j=JSON.parse(d);res.statusCode<300?ok(j):no(new Error((j.error&&j.error.description)||'Gateway error'))}catch(e){no(e)}})});
 r.on('error',no);r.end(b)})}
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml'};
http.createServer(async(req,res)=>{
 const u=new URL(req.url,'http://x'),p=u.pathname;
 try{
  if(p=='/api/stream'){res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache',Connection:'keep-alive'});res.write('retry: 2000\n\n');clients.add(res);req.on('close',()=>clients.delete(res));return}
  if(p=='/api/config')return send(res,200,{razorpay:RZ_ID||null});
  if(p.startsWith('/api/')){
   const a={...Object.fromEntries(u.searchParams),...(req.method=='POST'?await readBody(req):{})};
   if(p=='/api/pay/order'){ if(!RZ_ID)return send(res,400,{error:'Gateway not configured'});
     const t=S.tokens.find(x=>x.id==a.id);if(!t||t.total<=0)return send(res,404,{error:'Nothing to pay'});
     const o=await rz('/v1/orders',{amount:t.total*100,currency:'INR',receipt:t.id});t.orderId=o.id;save();
     return send(res,200,{key:RZ_ID,orderId:o.id,amount:o.amount})}
   if(p=='/api/pay/verify'){const t=S.tokens.find(x=>x.id==a.id);
     const sig=crypto.createHmac('sha256',RZ_SECRET||'').update(a.orderId+'|'+a.paymentId).digest('hex');
     if(!t||t.orderId!==a.orderId||sig!==a.signature)return send(res,400,{error:'Payment could not be verified'});
     t.paid='paid';t.pay='Razorpay';save();bcast();return send(res,200,engine.tout(S,t))}
   if(p=='/api/pay/demo'&&RZ_ID)return send(res,400,{error:'Demo payments are disabled when a real gateway is configured'});
   const [code,data,changed]=engine(S,p,a);if(changed){save();bcast()}return send(res,code,data)}
  const root=path.join(__dirname,'public'),f=path.join(root,p=='/'?'index.html':p);
  if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end('Not found')}
  res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);
 }catch(e){send(res,500,{error:e.message||'Server error'})}
}).listen(PORT,'0.0.0.0',()=>{
 console.log('\n  uniq is running\n  Open:  http://localhost:'+PORT+'   (GPS works on localhost)');
 Object.values(os.networkInterfaces()).flat().filter(i=>i.family=='IPv4'&&!i.internal).forEach(i=>console.log('  LAN:   http://'+i.address+':'+PORT+'   (phones need https for GPS, see README)'));
 console.log('  Vendor PIN: '+PIN+'   Payments: '+(RZ_ID?'Razorpay LIVE/TEST keys active':'UPI + demo gateway (set RAZORPAY_KEY_ID/RAZORPAY_KEY_SECRET for real card payments)')+'\n');
});
