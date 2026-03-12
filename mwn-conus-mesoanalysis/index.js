const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3456;
const BASE='https://www.spc.noaa.gov/exper/mesoanalysis/new/';
cache={products:{
sbcape:BASE+'500mb.gif',mucape:BASE+'mucape.gif',mlcape:BASE+'mlcape.gif',
lr75:BASE+'lr75.gif',shr6:BASE+'shr6.gif',eshr:BASE+'eshr.gif',
srh1:BASE+'srh1.gif',srh3:BASE+'srh3.gif',stp:BASE+'stp.gif',
scp:BASE+'scp.gif',3cvr:BASE+'3cvr.gif',mcsm:BASE+'mcsm.gif',
lllr:BASE+'lllr.gif',tadv:BASE+'tadv.gif',pwat:BASE+'pwat.gif',
ttd:BASE+'ttd.gif',mcon:BASE+'mcon.gif',dvvr:BASE+'dvvr.gif'},
_mwn_label:'SPC Mesoanalysis (40+ params)'};
a.get('/',(q,r)=>r.json(cache));a.get('/status',(q,r)=>r.json({service:'mwn-conus-mesoanalysis',status:'ok'}));
a.listen(P,()=>console.log('mwn-conus-mesoanalysis on '+P));
