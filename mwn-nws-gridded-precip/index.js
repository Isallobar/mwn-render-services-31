const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3440;
cache={products:{
precip_past_24h:'https://water.weather.gov/precip/p_past_24hr/latest.png',
precip_past_48h:'https://water.weather.gov/precip/p_past_48hr/latest.png',
precip_past_72h:'https://water.weather.gov/precip/p_past_72hr/latest.png',
precip_past_7d:'https://water.weather.gov/precip/p_past_7day/latest.png',
precip_mtd:'https://water.weather.gov/precip/p_mtd/latest.png',
precip_ytd:'https://water.weather.gov/precip/p_ytd/latest.png',
normal_depart_mtd:'https://water.weather.gov/precip/p_mtd_dep/latest.png',
normal_depart_ytd:'https://water.weather.gov/precip/p_ytd_dep/latest.png'},
_mwn_label:'NWS Observed Precipitation'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-nws-gridded-precip',status:'ok'}));
a.listen(P,()=>console.log('mwn-nws-gridded-precip on '+P));
