const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3443;
cache={maps:{
fim_library:'https://fim.wim.usgs.gov/fim/',
md_sites:'https://fim.wim.usgs.gov/fim/#state=MD',
api:'https://fim.wim.usgs.gov/fim/api/'},
_mwn_label:'USGS Flood Inundation Maps'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-usgs-flood-inundation',status:'ok'}));
a.listen(P,()=>console.log('mwn-usgs-flood-inundation on '+P));
