const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3444;
cache={products:{
qpf_day1:'https://www.wpc.ncep.noaa.gov/qpf/p120i.gif',
qpf_day2:'https://www.wpc.ncep.noaa.gov/qpf/d12_fill.gif',
qpf_day3:'https://www.wpc.ncep.noaa.gov/qpf/d3_fill.gif',
qpf_5day:'https://www.wpc.ncep.noaa.gov/qpf/p168i.gif',
qpf_7day:'https://www.wpc.ncep.noaa.gov/qpf/p168i.gif',
marfc:'https://www.weather.gov/marfc/',
excessive_rain_d1:'https://www.wpc.ncep.noaa.gov/qpf/ero/ero_day1.png',
excessive_rain_d2:'https://www.wpc.ncep.noaa.gov/qpf/ero/ero_day2.png',
excessive_rain_d3:'https://www.wpc.ncep.noaa.gov/qpf/ero/ero_day3.png'},
_mwn_label:'WPC QPF & RFC Products'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-nws-rfc-qpf',status:'ok'}));
a.listen(P,()=>console.log('mwn-nws-rfc-qpf on '+P));
