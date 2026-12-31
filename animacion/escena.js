let s0=7;const R=()=>{s0=(s0*16807)%2147483647;return s0/2147483647};
const rr=(a,b)=>a+(b-a)*R(), cl=(x)=>Math.max(0,Math.min(1,x)), sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*x*(x*(6*x-15)+10)};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
let ren,sc,cam,brush,hairs,meshes,P,W,H,out,octx;
function noiseTex(col,fn,n,rx,ry){const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),d=g.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=fn(x,y),i=(y*n+x)*4;d.data[i]=v[0];d.data[i+1]=v[1];d.data[i+2]=v[2];d.data[i+3]=255}g.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(col)t.colorSpace=THREE.SRGBColorSpace;return t}
const hgt=(x,z)=>{const e=cl((z+15)/7);return -2.2*(1-e)*(1-e)+.25*Math.sin(x*.16+z*.1)+.12*Math.sin(x*.4-z*.3)};
function stad(w,l){const r=w/2,s=new THREE.Shape(),h=l/2-r;s.absarc(0,h,r,0,Math.PI);s.absarc(0,-h,r,Math.PI,2*Math.PI);s.closePath();return s}
window.init=(port)=>{
 P=port;[W,H]=P?[640,1138]:[1280,720];
 ren=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setPixelRatio(1);ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.12;
 sc=new THREE.Scene();sc.background=new THREE.Color('#062a2c');
 cam=new THREE.PerspectiveCamera(P?40:30,W/H,1,200);
 sc.add(new THREE.HemisphereLight('#cfe6e6','#0a2f30',1.0));
 const k=new THREE.DirectionalLight('#ffe9cf',3.6);k.position.set(-24,24,-10);k.castShadow=true;k.shadow.mapSize.set(4096,4096);Object.assign(k.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:90});k.shadow.radius=3;k.shadow.bias=-.0004;k.shadow.normalBias=.02;sc.add(k);
 const f=new THREE.DirectionalLight('#bfe0ff',.7);f.position.set(18,20,26);sc.add(f);
 // tela
 const n=512,ns=[];for(let i=0;i<n*n;i++)ns.push(R());
 const weave=(x,y)=>{const a=Math.floor(x/8),b=Math.floor(y/8),o=(a+b)&1,u=(x%8)/8,v=(y%8)/8;return (o?Math.sin(u*Math.PI)*(.7+.3*Math.sin(v*Math.PI)):Math.sin(v*Math.PI)*(.7+.3*Math.sin(u*Math.PI)))};
 const bump=noiseTex(0,(x,y)=>{const v=weave(x,y)*190+ns[y*n+x]*60;return[v,v,v]},n,9,7);
 const colr=noiseTex(1,(x,y)=>{const t=(Math.floor(x/8)*37+Math.floor(y/8)*91)%17/17,v=.74+.14*weave(x,y)+.03*ns[y*n+x]+.08*t;return[14*v,104*v,104*v]},n,9,7);
 const fm=new THREE.MeshPhysicalMaterial({map:colr,bumpMap:bump,bumpScale:1.6,roughness:.95,sheen:.6,sheenColor:new THREE.Color('#2f9a97'),sheenRoughness:.5});
 const g=new THREE.PlaneGeometry(90,70,180,140);g.rotateX(-Math.PI/2);g.translate(0,0,20);const q=g.attributes.position;for(let i=0;i<q.count;i++)q.setY(i,hgt(q.getX(i),q.getZ(i)));g.computeVertexNormals();
 const m=new THREE.Mesh(g,fm);m.receiveShadow=true;sc.add(m);
 const bg=new THREE.PlaneGeometry(90,46,120,60);const bq=bg.attributes.position;for(let i=0;i<bq.count;i++){const x=bq.getX(i),y=bq.getY(i)+20;bq.setXYZ(i,x,y,-17-y*.22+2.2*Math.sin(cl((y+3)/20)*Math.PI*.6)+.3*Math.sin(x*.2))}bg.computeVertexNormals();
 const b=new THREE.Mesh(bg,fm);b.receiveShadow=true;sc.add(b);
 const pip=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,90,16),new THREE.MeshStandardMaterial({color:'#0a4f50',roughness:.8,bumpMap:bump,bumpScale:2}));pip.rotation.z=Math.PI/2;pip.position.set(0,-1.5,-14.2);pip.castShadow=pip.receiveShadow=true;sc.add(pip);
 // cepillo: +z = mango
 brush=new THREE.Group();sc.add(brush);
 const wh=new THREE.MeshPhysicalMaterial({color:'#eef0f0',roughness:.32,clearcoat:.4,clearcoatRoughness:.3}),gr=new THREE.MeshStandardMaterial({color:'#8b9297',roughness:.55});
 const add=(ge,ma,y=0,z=0)=>{const o=new THREE.Mesh(ge,ma);o.position.set(0,y,z);o.castShadow=o.receiveShadow=true;brush.add(o);return o};
 const ex=(sh,d,bv)=>{const e=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:6,curveSegments:40});e.translate(0,0,-d/2);e.rotateX(-Math.PI/2);return e};
 add(ex(stad(4.9,16.4),.9,.3),wh);
 const pg=new THREE.MeshStandardMaterial({color:'#6d7478',roughness:1});
 for(const y of[.72,-.72])add(ex(stad(4.3,15.6),.12,.05),pg,y);
 const hd=new THREE.Shape();hd.moveTo(-1.55,-7.7);hd.bezierCurveTo(-1.1,-9.2,-1.0,-9.6,-1.0,-10.8);hd.lineTo(1.0,-10.8);hd.bezierCurveTo(1.0,-9.6,1.1,-9.2,1.55,-7.7);add(ex(hd,.7,.28),wh);
 const gp=new THREE.Shape();gp.moveTo(-1.0,-10.9);gp.lineTo(-1.15,-20.6);gp.bezierCurveTo(-1.15,-22.7,1.15,-22.7,1.15,-20.6);gp.lineTo(1.0,-10.9);
 add(ex(gp,.75,.28),gr);
 // fibras
 const fc=new THREE.CatmullRomCurve3([V(0,0,0),V(.01,.12,0),V(.06,.22,0),V(.13,.25,0)]),fg=new THREE.TubeGeometry(fc,5,.026,5);
 const pts=[];for(let z=-7.7;z<7.7;z+=.125)for(let x=-2.1;x<2.1;x+=.125){const X=x+rr(-.03,.03),Z=z+rr(-.03,.03),dz=Math.max(0,Math.abs(Z)-5.65);if(Math.hypot(X,dz)<2.1)pts.push([X,Z])}
 const fi=new THREE.InstancedMesh(fg,new THREE.MeshStandardMaterial({color:'#fff',roughness:.6}),pts.length*2),d=new THREE.Object3D(),c=new THREE.Color();
 pts.forEach(([x,z],i)=>{for(const s of[0,1]){d.position.set(x,s?-.8:.8,z);d.rotation.set(s?Math.PI:0,rr(-.5,.5),0,'XYZ');d.scale.setScalar(rr(.85,1.15));d.updateMatrix();fi.setMatrixAt(i*2+s,d.matrix);c.setHSL(.55,.05,rr(.42,.68));fi.setColorAt(i*2+s,c)}});
 fi.receiveShadow=fi.castShadow=true;fi.frustumCulled=false;brush.add(fi);
 // pelos
 const NV=60,geo=[];for(let v=0;v<NV;v++){const L=rr(2,5.4),p=[];let a=0,x=0,z=0,cu=rr(-.3,.3);const N=9;for(let i=0;i<N;i++){p.push(V(x,.03+Math.sin(i/(N-1)*Math.PI)*rr(.05,.34),z));a+=cu+rr(-.2,.2);x+=Math.cos(a)*L/N;z+=Math.sin(a)*L/N}const o=p[4].clone();p.forEach(k=>{k.x-=o.x;k.z-=o.z});const cv=new THREE.CatmullRomCurve3(p),SG=20,tg=new THREE.TubeGeometry(cv,SG,P?.0165:.0135,4),ta=tg.attributes.position;for(let i=0;i<=SG;i++){const o=cv.getPointAt(i/SG),k=.35+.65*Math.sin(Math.PI*Math.min(1,.12+i/SG*.88));for(let j=0;j<5;j++){const n=i*5+j;ta.setXYZ(n,o.x+(ta.getX(n)-o.x)*k,o.y+(ta.getY(n)-o.y)*k,o.z+(ta.getZ(n)-o.z)*k)}}geo.push(tg)}
 hairs=[];const cls=[];for(let i=0;i<70;i++)cls.push([rr(-24,24),rr(-12.5,17),rr(.5,1.5)]);
 for(let i=0;i<5000;i++){let x,z;if(i%5<3){const c=cls[i%70],a=rr(0,6.28),r=c[2]*Math.sqrt(R())*1.2;x=c[0]+Math.cos(a)*r*1.4;z=c[1]+Math.sin(a)*r}else{x=rr(-25,25);z=rr(-13,20)}
  let px,pz;do{px=rr(-2.2,2.2);pz=rr(-7.6,7.6);if(R()<.45)px=-2.2+Math.abs(rr(-1.3,1.3))}while(Math.hypot(px,Math.max(0,Math.abs(pz)-5.5))>2.15);
  hairs.push({x,z,v:i%NV,r:rr(0,6.28),r2:rr(0,6.28),px,pz,py:-1.0-rr(0,.45),s:rr(.7,1.15),keep:R()<.09,c:[rr(.085,.115),rr(.45,.75),rr(.6,.88)]})}
 meshes=geo.map((ge,v)=>{const L=hairs.filter(h=>h.v==v),M=new THREE.InstancedMesh(ge,new THREE.MeshStandardMaterial({color:'#fff',roughness:.5}),L.length);L.forEach((h,i)=>{h.m=M;h.i=i;c.setHSL(...h.c);M.setColorAt(i,c)});M.castShadow=M.receiveShadow=true;M.frustumCulled=false;sc.add(M);return M});
 X0=P?5:9;X1=P?-10:-15;
 hairs.forEach(h=>{h.tc=9;if(h.keep||Math.abs(h.z-Z0)>8.1)return;const dz=Math.max(0,Math.abs(h.z-Z0)-5.6),e=Math.sqrt(Math.max(0,7.3-dz*dz));if(h.x<X0+1){for(let t=0;t<=.62;t+=.001)if(bx(t)-e<=h.x){h.tc=t;break}}else h.tc=-1});
 out=document.createElement('canvas');octx=out.getContext('2d');
};
let X0,X1;const Z0=-1;const bx=t=>X0+(X1-X0)*sm(.02,.56,t);
function pose(t){
 const u=sm(0,1,t),tg=P?V(0,-1,.5):V(0,0,1.2),off=P?V(1.5,43,31):V(2,34,31);cam.position.copy(tg).add(off.multiplyScalar(1-.1*u));cam.lookAt(tg);cam.updateMatrixWorld();
 const x=bx(t),q0=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,.1*Math.sin(t*9)+(P?0:.1),-.06*sm(.03,.12,t)+.06*sm(.5,.58,t)));
 const p0=V(x,1.45+hgt(x,0)*.5,Z0);
 const e=cam.matrixWorld.elements,rt=V(e[0],e[1],e[2]),up=V(e[4],e[5],e[6]),bk=V(e[8],e[9],e[10]);
 const an=P?-1.25:-.38;const zl=rt.clone().multiplyScalar(Math.cos(an)).add(up.clone().multiplyScalar(Math.sin(an))).normalize();
 const yl=bk.clone().multiplyScalar(-1).applyAxisAngle(rt,.12).normalize();zl.addScaledVector(yl,-zl.dot(yl)).normalize();const xl=yl.clone().cross(zl);
 const q1=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(xl,yl,zl));
 const p1=cam.position.clone().addScaledVector(bk,P?-31:-26.5).addScaledVector(zl,P?-1:-1.4);if(P)p1.addScaledVector(up,1.5);
 const w=sm(.57,.93,t);brush.position.lerpVectors(p0,p1,w);brush.position.y+=Math.sin(w*Math.PI)*2;brush.quaternion.slerpQuaternions(q0,q1,w);brush.updateMatrixWorld(true);
}
const O=()=>new THREE.Object3D(),d1=O(),d2=O(),mm=new THREE.Matrix4(),pp=V(),qq=new THREE.Quaternion(),ss=V(),p2=V(),q2=new THREE.Quaternion(),s2=V();
window.frame=(t,scale=1,sub=null,q=.74)=>{
 pose(t);
 for(const h of hairs){d1.position.set(h.x,hgt(h.x,h.z)+.03,h.z);d1.rotation.set(0,h.r,0);d1.scale.setScalar(h.s);d1.updateMatrix();
  const w=h.tc<0?1:sm(h.tc,h.tc+.03,t);
  if(w>0){d2.position.set(h.px,h.py,h.pz);d2.rotation.set(Math.PI,h.r2,0);d2.scale.setScalar(h.s*.8);d2.updateMatrix();mm.multiplyMatrices(brush.matrixWorld,d2.matrix);
   if(w<1){d1.matrix.decompose(pp,qq,ss);mm.decompose(p2,q2,s2);pp.lerp(p2,w);qq.slerp(q2,w);ss.lerp(s2,w);mm.compose(pp,qq,ss)}h.m.setMatrixAt(h.i,mm)}
  else h.m.setMatrixAt(h.i,d1.matrix)}
 meshes.forEach(m=>m.instanceMatrix.needsUpdate=true);
 const w=W*scale,hh=H*scale;ren.setSize(w*2,hh*2);
 if(sub)cam.setViewOffset(W,H,sub[0]*W,sub[1]*H,W/4,H/4);else cam.clearViewOffset();
 ren.render(sc,cam);out.width=w;out.height=hh;octx.imageSmoothingQuality='high';octx.drawImage(ren.domElement,0,0,w,hh);
 return out.toDataURL('image/jpeg',q)};
window.proj=(l)=>{const v=V(...l).applyMatrix4(brush.matrixWorld).project(cam);return[(v.x+1)/2,(1-v.y)/2]};
