// Queue + token logic shared by the server and by the offline (browser-only) mode.
(function(r){
function engine(S,p,a){
 const V=id=>S.vendors.find(v=>v.id==id);
 const W=vid=>S.tokens.filter(t=>t.vid==vid&&t.status=="waiting").sort((x,y)=>x.t-y.t);
 const vout=v=>({id:v.id,name:v.name,cat:v.cat,lat:v.lat,lng:v.lng,avg:v.avg,upi:v.upi,open:v.open,items:v.items,walk:v.walk,app:W(v.id).length});
 const ok=(d,ch)=>[200,d,!!ch],bad=(c,e)=>[c,{error:e},false];
 const T=id=>S.tokens.find(t=>t.id==id);
 if(p=="/api/vendors")return ok(S.vendors.map(vout));
 if(p=="/api/tokens"){const ids=String(a.ids||"").split(",");return ok(S.tokens.filter(t=>ids.includes(t.id)).map(engine.tout.bind(null,S)))}
 if(p=="/api/join"){const v=V(a.vid);
  if(!v||!v.open)return bad(400,"This counter is closed right now");
  if(!Array.isArray(a.lines)||!a.lines.length)return bad(400,"Pick at least one item");
  const total=Math.max(0,Math.round(+a.total||0));
  const t={id:Math.random().toString(36).slice(2,10),vid:v.id,code:v.name[0].toUpperCase()+(100+Math.floor(Math.random()*900)),name:String(a.name||"").slice(0,30),lines:a.lines.slice(0,20).map(String),total,pay:"",paid:total>0?"unpaid":"na",utr:"",status:"waiting",t:Date.now(),walkSnap:v.walk};
  S.tokens.push(t);return ok(engine.tout(S,t),1)}
 if(p=="/api/cancel"){const t=T(a.id);if(t&&t.status=="waiting")t.status="cancelled";return ok({ok:1},1)}
 if(p=="/api/pay/upi"){const t=T(a.id);if(!t)return bad(404,"Token not found");
  const u=String(a.utr||"").replace(/\s/g,"");if(!/^\d{12}$/.test(u))return bad(400,"Enter the 12-digit UPI reference (UTR) from your payment app");
  t.paid="claimed";t.utr=u;t.pay="UPI";return ok(engine.tout(S,t),1)}
 if(p=="/api/pay/demo"){const t=T(a.id);if(!t)return bad(404,"Token not found");t.paid="paid";t.pay="Card (demo gateway)";return ok(engine.tout(S,t),1)}
 if(p=="/api/pay/counter"){const t=T(a.id);if(!t)return bad(404,"Token not found");if(t.paid=="unpaid")t.pay="At counter";return ok(engine.tout(S,t),1)}
 if(p.startsWith("/api/vendor/")){
  if(String(a.pin)!==String(S.pin))return bad(403,"Wrong PIN");
  const v=V(a.vid);if(!v)return bad(404,"No such counter");let ch=false;
  if(p=="/api/vendor/walk"){v.walk=Math.max(0,v.walk+(+a.delta||0));ch=true}
  if(p=="/api/vendor/next"){const w=W(v.id)[0];if(w){w.status="served";ch=true}}
  if(p=="/api/vendor/open"){v.open=!!a.open;ch=true}
  if(p=="/api/vendor/paid"){const t=T(a.tid);if(t&&t.vid==v.id){t.paid="paid";ch=true}}
  return ok({vendor:vout(v),queue:W(v.id).map(t=>({id:t.id,code:t.code,name:t.name,lines:t.lines,total:t.total,pay:t.pay,paid:t.paid,utr:t.utr}))},ch)}
 return bad(404,"Not found");
}
engine.tout=(S,t)=>{const v=S.vendors.find(x=>x.id==t.vid);let ahead=0;
 if(t.status=="waiting")ahead=S.tokens.filter(x=>x.vid==t.vid&&x.status=="waiting").sort((a,b)=>a.t-b.t).findIndex(x=>x.id==t.id)+Math.min(t.walkSnap,v.walk);
 return{id:t.id,code:t.code,vid:t.vid,vendor:v.name,upi:v.upi,lines:t.lines,total:t.total,pay:t.pay,paid:t.paid,utr:t.utr,status:t.status,ahead,eta:(ahead+1)*v.avg,avg:v.avg,name:t.name}};
r.UNIQ_ENGINE=engine;if(typeof module!="undefined")module.exports=engine;
})(typeof window!="undefined"?window:globalThis);
