const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3453;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://volcanoes.usgs.gov/hans2/api/volcanoAlerts',{cache:'no-store'});
cache=r.ok?await r.json():{note:'USGS Volcano Hazards'};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-volcanoes',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-volcanoes on '+P));
