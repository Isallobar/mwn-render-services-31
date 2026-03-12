const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3451;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://mesonet.agron.iastate.edu/api/1/currents.json?network=MD_ASOS&network=DE_ASOS&network=VA_ASOS&network=PA_ASOS&network=WV_ASOS&network=DC_ASOS',{cache:'no-store'});
cache=r.ok?await r.json():{};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,300000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-isd-global-obs',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-isd-global-obs on '+P));
