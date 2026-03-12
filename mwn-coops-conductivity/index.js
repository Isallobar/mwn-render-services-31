const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3442;
let cache=null,lf=null,fc=0,ec=0;
const STNS=['8574680','8575512','8577330','8573364'];
async function poll(){try{const results=[];for(const s of STNS){try{
const r=await fetch(`https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?date=latest&station=${s}&product=conductivity&time_zone=lst_ldt&units=english&format=json`,{cache:'no-store'});
if(r.ok)results.push({station:s,data:await r.json()});}catch(e){}}
cache=results;lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,600000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-coops-conductivity',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-coops-conductivity on '+P));
