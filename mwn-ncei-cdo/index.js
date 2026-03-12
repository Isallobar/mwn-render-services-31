const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3459;
cache={note:'NCEI CDO v2 needs free token from ncdc.noaa.gov/cdo-web/token',
endpoints:{
datasets:'https://www.ncei.noaa.gov/cdo-web/api/v2/datasets',
stations:'https://www.ncei.noaa.gov/cdo-web/api/v2/stations?locationid=FIPS:24&limit=100',
data:'https://www.ncei.noaa.gov/cdo-web/api/v2/data?datasetid=GHCND&locationid=FIPS:24&startdate=2024-01-01&enddate=2024-01-31'},
_mwn_label:'NCEI Climate Data Online v2'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-ncei-cdo',status:'ok'}));
a.listen(P,()=>console.log('mwn-ncei-cdo on '+P));
