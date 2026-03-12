const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3457;
cache={resources:{
md_inventory:'https://mht.maryland.gov/research_mihp.shtml',
gis_data:'https://geodata.md.gov/imap/rest/services/Historic/MD_HistoricSites/MapServer'},
_mwn_label:'MD Historical Trust'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-md-historical-trust',status:'ok'}));
a.listen(P,()=>console.log('mwn-md-historical-trust on '+P));
