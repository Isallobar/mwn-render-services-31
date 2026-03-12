const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3449;
cache={feeds:{
pollen_forecast:'https://www.pollen.com/forecast/current/pollen/21043',
allergy_forecast:'https://www.pollen.com/forecast/current/allergy/21043',
asthma_forecast:'https://www.pollen.com/forecast/current/asthma/21043',
cold_flu:'https://www.pollen.com/forecast/current/cold/21043'},
_mwn_label:'Pollen.com Forecasts (zip 21043 Columbia MD)'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-pollen-rss',status:'ok'}));
a.listen(P,()=>console.log('mwn-pollen-rss on '+P));
