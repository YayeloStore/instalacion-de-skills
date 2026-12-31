const {chromium}=require('playwright'),http=require('http'),fs=require('fs');const [,,vp]=process.argv;
require('fs').mkdirSync(__dirname+'/salida',{recursive:true});
(async()=>{const R=__dirname+'/../docs';const T={html:'text/html',jpg:'image/jpeg'};
const sv=http.createServer((q,r)=>{const f=R+(q.url.split('?')[0]=='/'?'/index.html':q.url.split('?')[0]);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[f.split('.').pop()]});fs.createReadStream(f).pipe(r)}).listen(0);
const [w,h]=vp.split('x').map(Number),b=await chromium.launch(),pg=await b.newPage({viewport:{width:w,height:h}});pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.goto('http://localhost:'+sv.address().port,{waitUntil:'commit'});
await pg.waitForFunction(()=>document.getElementById('carga').classList.contains('fin'),null,{timeout:40000});
const P=[0,.24,.53,.75,.87,1];for(let i=0;i<P.length;i++){await pg.evaluate(p=>{const f=document.getElementById('film');scrollTo(0,p*(f.offsetHeight-innerHeight))},P[i]);await pg.waitForTimeout(900);await pg.screenshot({path:`${__dirname}/salida/s_${vp}_${i}.png`})}
console.log(vp,await pg.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,document.getElementById('escena').style.transform]));
await pg.evaluate(()=>{document.querySelectorAll('img[loading]').forEach(i=>i.loading='eager');document.getElementById('film').style.height='100px';scrollTo(0,0)});await pg.waitForTimeout(500);await pg.screenshot({path:`${__dirname}/salida/s_${vp}_f.png`,fullPage:true});
await b.close();sv.close()})()
