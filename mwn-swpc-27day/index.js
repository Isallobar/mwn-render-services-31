const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3437;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://services.swpc.noaa.gov/text/27-day-outlook.txt',{cache:'no-store'});
cache=r.ok?{text:await r.text(),_mwn_label:'SWPC 27-Day Outlook'}:{};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,86400000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-swpc-27day',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-swpc-27day on '+P));
