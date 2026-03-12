const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3438;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://services.swpc.noaa.gov/json/goes/primary/magnetometers-6-hour.json',{cache:'no-store'});
cache=r.ok?await r.json():[];lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,300000);
a.get('/',(q,r)=>r.json(cache||[]));a.get('/status',(q,r)=>r.json({service:'mwn-swpc-goes-mag',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-swpc-goes-mag on '+P));
