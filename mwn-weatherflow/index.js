const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3446;
cache={note:'WeatherFlow Tempest needs API token from tempestwx.com/settings/tokens',
nearby_map:'https://tempestwx.com/map/39.29/-76.61/11',
example:'https://swd.weatherflow.com/swd/rest/observations/station/STATION_ID?token=TOKEN',
_mwn_label:'WeatherFlow Tempest PWS'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-weatherflow',status:'ok'}));
a.listen(P,()=>console.log('mwn-weatherflow on '+P));
