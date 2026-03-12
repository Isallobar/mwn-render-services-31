const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3452;const H={'User-Agent':'MWN/1.0'};
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://api.weather.gov/alerts/active?event=Tsunami%20Warning,Tsunami%20Watch,Tsunami%20Advisory',{headers:H,cache:'no-store'});
cache=r.ok?await r.json():{features:[]};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,60000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-nws-tsu-alerts',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-nws-tsu-alerts on '+P));
