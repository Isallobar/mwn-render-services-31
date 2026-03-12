const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3455;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://mwn-glm-ingest-1.onrender.com/glm',{cache:'no-store'});
cache=r.ok?{glm:await r.json(),source:'GOES-19 GLM via mwn-glm-ingest',_mwn_label:'Lightning Data Hub'}:{note:'GLM ingest cold start — retry in 30s'};
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,60000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-lightning-data',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-lightning-data on '+P));
