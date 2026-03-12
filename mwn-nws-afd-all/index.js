const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3458;const H={'User-Agent':'MWN/1.0'};
let cache={},lf=null,fc=0,ec=0;
const WFOS=['LWX','PHI','AKQ','RNK','CTP','PBZ','RLX'];
async function poll(){try{for(const wfo of WFOS){try{
const r=await fetch(`https://api.weather.gov/products/types/AFD/locations/${wfo}`,{headers:H,cache:'no-store'});if(!r.ok)continue;
const d=await r.json();const latest=d['@graph']?.[0];
if(latest?.['@id']){const r2=await fetch(latest['@id'],{headers:H});if(r2.ok){const t=await r2.json();cache[wfo]={issued:t.issuanceTime,text:t.productText?.substring(0,5000)};}}}catch(e){}}
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,1800000);
a.get('/',(q,r)=>r.json(cache));a.get('/:wfo',(q,r)=>{cache[q.params.wfo.toUpperCase()]?r.json(cache[q.params.wfo.toUpperCase()]):r.status(404).json({available:Object.keys(cache)});});
a.get('/status',(q,r)=>r.json({service:'mwn-nws-afd-all',lastFetch:lf,fetchCount:fc,errorCount:ec,wfos:Object.keys(cache)}));
a.listen(P,()=>console.log('mwn-nws-afd-all on '+P));
