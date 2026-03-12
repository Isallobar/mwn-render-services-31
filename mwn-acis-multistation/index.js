const e=require('express'),c=require('cors'),a=e();a.use(c());const P=3441;
a.get('/',async(q,r)=>{const sdate=q.query.sdate||new Date().toISOString().slice(0,10),edate=q.query.edate||sdate;
try{const body=JSON.stringify({state:'MD',sdate,edate,elems:['maxt','mint','pcpn','snow','snwd']});
const f=await fetch('https://data.rcc-acis.org/MultiStnData',{method:'POST',headers:{'Content-Type':'application/json'},body});
r.json(await f.json());}catch(e){r.status(500).json({error:e.message});}});
a.get('/status',(q,r)=>r.json({service:'mwn-acis-multistation',status:'ok'}));
a.listen(P,()=>console.log('mwn-acis-multistation on '+P));
