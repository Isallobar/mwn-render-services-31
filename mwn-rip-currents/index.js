const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3454;const H={'User-Agent':'MWN/1.0'};
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://api.weather.gov/alerts/active?event=Rip%20Current%20Statement,High%20Surf%20Advisory,High%20Surf%20Warning,Beach%20Hazards%20Statement',{headers:H,cache:'no-store'});
const d=r.ok?await r.json():{features:[]};
cache={alerts:d.features?.filter(f=>{const a=f.properties.areaDesc||'';return a.includes('Maryland')||a.includes('Delaware')||a.includes('Virginia');})||[],
products:{surf_zone:'https://www.weather.gov/phi/surfzone'},_mwn_label:'Beach/Rip Current Alerts'};
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-rip-currents',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-rip-currents on '+P));
