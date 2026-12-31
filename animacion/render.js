const {chromium}=require('playwright'),fs=require('fs');const [,,mode,dir]=process.argv;
fs.mkdirSync(__dirname+'/salida',{recursive:true});
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await b.newPage();pg.on('console',m=>/error/i.test(m.type())&&console.log(m.text()));pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.setContent('<body></body>');await pg.addScriptTag({path:__dirname+'/node_modules/three/build/three.min.js'});await pg.addScriptTag({path:__dirname+'/escena.js'});
const port=dir=='v';await pg.evaluate(p=>init(p),port);
const sv=(f,d)=>fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));
if(mode=='test'){for(const i of[0,45,85,119]){const t=Date.now();sv(`${__dirname}/salida/t_${dir}_${i}.jpg`,await pg.evaluate(t=>frame(t),i/119));console.log(i,Date.now()-t)}}
else{const o=__dirname+'/../docs/'+dir;fs.mkdirSync(o,{recursive:true});const [A,B]=process.argv.slice(4).map(Number);for(let i=A;i<B;i++)sv(`${o}/${String(i).padStart(3,'0')}.jpg`,await pg.evaluate(t=>frame(t,1,null,.95),i/119));}
await b.close()})()
