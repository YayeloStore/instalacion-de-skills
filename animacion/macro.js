const {chromium}=require('playwright'),fs=require('fs');const d=process.argv[2];
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage();
await pg.setContent('<body></body>');await pg.addScriptTag({path:__dirname+'/node_modules/three/build/three.min.js'});await pg.addScriptTag({path:__dirname+'/escena.js'});await pg.evaluate(p=>init(p),d=='v');
await pg.evaluate(()=>frame(1));const o=await pg.evaluate(()=>proj([0,-1,-1]));console.log(d,o);
const u=await pg.evaluate(s=>frame(1,1.25,s,.72),[o[0]*.75,o[1]*.75]);fs.writeFileSync(__dirname+`/../docs/${d}/macro.jpg`,Buffer.from(u.split(',')[1],'base64'));await b.close()})()
