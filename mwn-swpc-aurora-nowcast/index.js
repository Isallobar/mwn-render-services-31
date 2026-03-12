const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3436;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{const r=await fetch('https://services.swpc.noaa.gov/json/ovation_aurora_latest.json',{cache:'no-store'});if(!r.ok)throw new Error(r.status);
const d=await r.json();const md_lat=39.29,md_lon=-76.61+360;
let maxProb=0;d.coordinates?.forEach(c=>{const[lon,lat,prob]=c;if(Math.abs(lat-md_lat)<2&&Math.abs(lon-md_lon)<3)maxProb=Math.max(maxProb,prob);});
cache={md_probability:maxProb,forecast_time:d.Forecast_Time,observation_time:d.Observation_Time,
imagery:{north:'https://services.swpc.noaa.gov/images/aurora-forecast-northern-hemisphere.jpg',
ovation:'https://services.swpc.noaa.gov/images/animations/ovation/north/latest.jpg'}};
lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,300000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-swpc-aurora-nowcast',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-swpc-aurora-nowcast on '+P));
