const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3448;const H={'User-Agent':'MWN/1.0'};
let cache={},lf=null,fc=0,ec=0;
const TYPES=['SPS','SVS','TOR','SVR','FFW','FLW'];
async function poll(){try{for(const t of TYPES){try{
const r=await fetch(`https://api.weather.gov/products/types/${t}/locations/LWX`,{headers:H,cache:'no-store'});if(!r.ok)continue;
const d=await r.json();const latest=d['@graph']?.[0];
if(latest?.['@id']){const r2=await fetch(latest['@id'],{headers:H});if(r2.ok){const txt=await r2.json();cache[t]={issued:txt.issuanceTime,text:txt.productText?.substring(0,2000)};}}}catch(e){}}
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,120000);
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-nws-special-wx',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nws-special-wx on '+P));
