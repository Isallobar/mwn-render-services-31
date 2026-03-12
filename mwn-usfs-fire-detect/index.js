const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3450;
let cache=null,lf=null,fc=0,ec=0;
async function poll(){try{
const url='https://services3.arcgis.com/T4QMspbfLg3qTGWY/arcgis/rest/services/WFIGS_Incident_Locations/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson&resultRecordCount=100';
const r=await fetch(url,{cache:'no-store'});cache=r.ok?await r.json():{};lf=new Date().toISOString();fc++;}catch(e){ec++;}}
poll();setInterval(poll,3600000);
a.get('/',(q,r)=>r.json(cache||{}));a.get('/status',(q,r)=>r.json({service:'mwn-usfs-fire-detect',lastFetch:lf,fetchCount:fc,errorCount:ec}));
a.listen(P,()=>console.log('mwn-usfs-fire-detect on '+P));
