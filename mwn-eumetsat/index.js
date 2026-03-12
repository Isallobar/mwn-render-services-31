const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3447;
cache={imagery:{
meteosat_atlantic:'https://eumetview.eumetsat.int/static/latestImages/EUMETSAT_MSGIODC_RGBNatColour_LowResolution.jpg',
dust_rgb:'https://eumetview.eumetsat.int/static/latestImages/EUMETSAT_MSG_RGBDust_FullResolution.jpg',
airmass:'https://eumetview.eumetsat.int/static/latestImages/EUMETSAT_MSG_RGBAirmass_FullResolution.jpg',
note:'Free registration at eumetsat.int for full API access'},
_mwn_label:'EUMETSAT Meteosat Imagery'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-eumetsat',status:'ok'}));
a.listen(P,()=>console.log('mwn-eumetsat on '+P));
