const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3445;
cache={products:{
week2_temp:'https://www.cpc.ncep.noaa.gov/products/predictions/814day/814temp.new.gif',
week2_precip:'https://www.cpc.ncep.noaa.gov/products/predictions/814day/814prcp.new.gif',
week34_temp:'https://www.cpc.ncep.noaa.gov/products/predictions/WK34/gifs/WK34temp.gif',
week34_precip:'https://www.cpc.ncep.noaa.gov/products/predictions/WK34/gifs/WK34prcp.gif',
monthly_temp:'https://www.cpc.ncep.noaa.gov/products/predictions/30day/off15_temp.gif',
monthly_precip:'https://www.cpc.ncep.noaa.gov/products/predictions/30day/off15_prcp.gif',
seasonal_temp:'https://www.cpc.ncep.noaa.gov/products/predictions/long_range/lead01/off01_temp.gif',
seasonal_precip:'https://www.cpc.ncep.noaa.gov/products/predictions/long_range/lead01/off01_prcp.gif',
enso:'https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml'},
_mwn_label:'CPC Extended Outlooks'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-cpc-extended',status:'ok'}));
a.listen(P,()=>console.log('mwn-cpc-extended on '+P));
