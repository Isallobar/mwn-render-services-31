const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3439;
cache={products:{
jtwc_current:'https://www.metoc.navy.mil/jtwc/jtwc.html',
global_tropical:'https://www.metoc.navy.mil/jtwc/products/abpwweb.txt',
atlantic_sig:'https://www.nhc.noaa.gov/data/tcr/',
global_models:'https://www.tropicaltidbits.com/'},
_mwn_label:'JTWC Global Tropical'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-jtwc-tropical',status:'ok'}));
a.listen(P,()=>console.log('mwn-jtwc-tropical on '+P));
