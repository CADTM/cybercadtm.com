// ===================== ARENAS =====================
// la Cripta ya construida pasa a su propio grupo para poder cambiar de arena
const criptaGroup=new THREE.Group();scene.children.slice(__mark).forEach(o=>criptaGroup.add(o));scene.add(criptaGroup);
function gridArr(W,D,v){const a=[];for(let x=0;x<W;x++){a[x]=[];for(let z=0;z<D;z++)a[x][z]=typeof v==='function'?v(x,z):v}return a}
function gridGround(m){return (wx,wz)=>{const x=Math.floor(wx),z=Math.floor(wz);if(x<0||z<0||x>=m.W||z>=m.D)return null;const h=m.H[x][z];if(h==null)return null;return h+(m.PH[x][z]||0)}}
function instG(geo,mat,list,group,rotX=0){
  const m=new THREE.InstancedMesh(geo,mat,list.length),o=new THREE.Object3D(),c=new THREE.Color();
  list.forEach((it,i)=>{o.position.set(it[0],it[1],it[2]);o.rotation.set(rotX,it[7]||0,0);o.scale.set(it[4]||1,it[5]||1,it[6]||1);o.updateMatrix();m.setMatrixAt(i,o.matrix);c.setRGB(...it[3]);m.setColorAt(i,c)});
  m.castShadow=true;m.receiveShadow=true;group.add(m);return m;}
function buildColumns(m,group,{mats,kind,bottom}){const lists={};for(const k in mats)lists[k]=[];
  for(let x=0;x<m.W;x++)for(let z=0;z<m.D;z++){const h=m.H[x][z];if(h==null)continue;const b=bottom?bottom(x,z):-1.5;
    for(let yb=b;yb<h-1e-3;yb+=.5){const k=kind(x,z,yb,h);if(!k||!lists[k])continue;const v=.84+R()*.18,e=[x+.5,yb+.25,z+.5,[v,v*.99,v*.97]];e.cell=x*1000+z;e.yb=yb;lists[k].push(e)}
    if(bottom&&R()<.45){const len=.8+R()*2;(lists.cone=lists.cone||[]).push([x+.5,b-len/2,z+.5,[.8,.85,.95],1,len,1])}}
  m._cellE=m._cellE||{};for(const k in mats)if(lists[k].length){const im=instG(BOX,mats[k],lists[k],group);lists[k].forEach((e,i)=>{if(e.cell==null)return;(m._cellE[e.cell]||(m._cellE[e.cell]=[])).push({im,i,e})})}
  if(lists.cone&&lists.cone.length)instG(new THREE.ConeGeometry(.42,1,5),mRock,lists.cone,group,Math.PI);}
function islandBottom(m){return (x,z)=>{const ed=Math.min(x,z,m.W-1-x,m.D-1-z);return -Math.round((1.5+ed*.35+R()*1.4)*2)/2}}
function canvasT(w,h,draw,rep){const c=makeCanvas(w,h);draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
function starfield(group,cx,cz,n=400,col=0xbfd8ff){const g=new THREE.BufferGeometry(),a=new Float32Array(n*3);
  for(let i=0;i<n;i++){const r=26+R()*30,t=R()*Math.PI*2,y=-12+R()*30;a[i*3]=cx+Math.cos(t)*r;a[i*3+1]=y;a[i*3+2]=cz+Math.sin(t)*r}
  g.setAttribute('position',new THREE.BufferAttribute(a,3));group.add(new THREE.Points(g,new THREE.PointsMaterial({color:col,size:2,sizeAttenuation:false,transparent:true,opacity:.8})));}
function plight(group,col,int,dist,x,y,z){const l=new THREE.PointLight(col,int,dist,2);l.position.set(x,y,z);group.add(l);return l}

var MAP=null;
function groundAt(wx,wz){return MAP?MAP.ground(wx,wz):criptaGround(wx,wz)}
const MAPS={};
MAPS.cripta={id:'cripta',name:'La Cripta Flotante',desc:'Ruinas flotantes con canales, terrazas y plataformas.',W,D,H,PH,floats,spawn:SPAWN.map(s=>({...s})),center:CENTER.clone(),group:criptaGroup,ground:criptaGround,preview:{x:9.5,z:14.5}};
MAP=MAPS.cripta;

// ---------- RING: cuadrilátero flotante entre las estrellas ----------
(function(){const W=16,D=16,g=new THREE.Group(),m={id:'ring',name:'El Ring Astral',desc:'Cuadrilátero flotante: las cuerdas se saltan, afuera es el vacío.',W,D,group:g,floats:[]};
  m.H=gridArr(W,D,(x,z)=>x>=1&&x<=14&&z>=1&&z<=14?.5:null);m.PH=gridArr(W,D,0);
  const mBase=M({color:0x2a2630,map:T_side});
  buildColumns(m,g,{mats:{base:[mBase,mBase,M({color:0x15131a}),mBase,mBase,mBase]},kind:()=> 'base',bottom:islandBottom(m)});
  const lona=canvasT(256,256,(c,w,h)=>{const gr=c.createRadialGradient(128,128,10,128,128,180);gr.addColorStop(0,'#8a1e2e');gr.addColorStop(1,'#3a0a16');c.fillStyle=gr;c.fillRect(0,0,w,h);
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=4;c.strokeRect(10,10,236,236);c.strokeStyle='#e8b45a';c.lineWidth=3;c.beginPath();c.arc(128,128,54,0,7);c.stroke();
    c.fillStyle='#e8b45a';c.beginPath();for(let i=0;i<10;i++){const r=i%2?20:46,a=-Math.PI/2+i*Math.PI/5;c.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r)}c.fill();
    c.font='bold 18px Cinzel, serif';c.textAlign='center';c.fillText('ARENA ASTRAL',128,214)});
  const mat=new THREE.Mesh(new THREE.PlaneGeometry(12,12),new THREE.MeshStandardMaterial({map:lona,roughness:.8}));mat.rotation.x=-Math.PI/2;mat.position.set(8,.505,8);mat.receiveShadow=true;g.add(mat);
  const gold=M({color:0xd9a441,metalness:.6,roughness:.35}),cols=[0xc0392e,0x2f6fc0,0xeeeeee,0xeeeeee];
  [[2.5,2.5],[13.5,2.5],[13.5,13.5],[2.5,13.5]].forEach(([x,z],i)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,1.9,10),gold);p.position.set(x,1.45,z);p.castShadow=true;g.add(p);
    const pad=new THREE.Mesh(new THREE.BoxGeometry(.34,1.1,.34),M({color:cols[i]}));pad.position.set(x,1.25,z);g.add(pad)});
  // cuerdas elásticas: cada lado se dobla donde lo empujan y rebota al peleador
  const rc=[0xc0392e,0xeeeeee,0x2f6fc0],L0=2.5,L1=13.5,IN=.42,MAXP=.75;
  const sides=[{ax:'z',v:L0,out:-1},{ax:'x',v:L1,out:1},{ax:'z',v:L1,out:1},{ax:'x',v:L0,out:-1}].map(sd=>({...sd,d:0,vel:0,at:8,segs:[]}));
  const cylY=new THREE.Vector3(0,1,0);
  for(let k=0;k<3;k++){const y=.5+.55+k*.33,mr=M({color:rc[k]});
    for(const sd of sides){const pair=[0,1].map(()=>{const r=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,1,6),mr);g.add(r);return r});sd.segs.push({y,pair})}}
  const ropeDraw=()=>{for(const sd of sides){const bend=sd.ax==='z'?new THREE.Vector3(sd.at,0,sd.v+sd.out*sd.d):new THREE.Vector3(sd.v+sd.out*sd.d,0,sd.at);
      const a=sd.ax==='z'?[new THREE.Vector3(L0,0,sd.v),new THREE.Vector3(L1,0,sd.v)]:[new THREE.Vector3(sd.v,0,L0),new THREE.Vector3(sd.v,0,L1)];
      for(const sg of sd.segs){const kk=1-(sg.y-1.05)*.35;for(let h=0;h<2;h++){const p0=a[h].clone().setY(sg.y),p1=bend.clone().setY(sg.y);if(sd.d){p1.sub(new THREE.Vector3().subVectors(bend,a[h]).setY(0).multiplyScalar(0)).add(new THREE.Vector3(0,0,0))}
        const bp=p1.clone();if(sd.ax==='z')bp.z=sd.v+sd.out*sd.d*kk;else bp.x=sd.v+sd.out*sd.d*kk;const dir=new THREE.Vector3().subVectors(bp,p0),len=dir.length()||.01;
        const r=sg.pair[h];r.position.copy(p0).addScaledVector(dir,.5);r.scale.set(1,len,1);r.quaternion.setFromUnitVectors(cylY,dir.normalize())}}}};
  ropeDraw();
  m.ropeHit=(p,dt)=>{if(p.dead||p.y>1.75||p.y<.2)return;for(const sd of sides){const along=sd.ax==='z'?p.x:p.z;if(along<L0-.1||along>L1+.1)continue;
      const pos=sd.ax==='z'?p.z:p.x,inner=sd.v-sd.out*IN,pen=(pos-inner)*sd.out;if(pen<=0)continue;
      const vk=sd.ax==='z'?'vz':'vx',mk=sd.ax==='z'?'mvz2':'mvx2',vout=((p[vk]||0)+(p[mk]||0))*sd.out;
      sd.at=Math.max(L0+.6,Math.min(L1-.6,along));sd.d=Math.max(sd.d,Math.min(MAXP,pen));
      if(vout>3.2&&!p.ropeCd){p[vk]=-sd.out*Math.min(11,vout*.9+1.5);p[mk]=0;p.ropeCd=.25;sd.vel=-vout*.6;shake(.06);p.stun=Math.max(p.stun,.12)}
      else{p[vk]-=sd.out*pen*40*dt;if(pen>MAXP){const lim=inner+sd.out*MAXP;if(sd.ax==='z')p.z=lim;else p.x=lim}}}
    if(p.ropeCd){p.ropeCd-=dt;if(p.ropeCd<=0)p.ropeCd=0}};
  const ropeStep=dt=>{let any=false;for(const sd of sides){const acc=-sd.d*90-sd.vel*7;sd.vel+=acc*dt;sd.d+=sd.vel*dt;if(sd.d<0&&sd.vel<0){sd.d*=.6}if(Math.abs(sd.d)<.002&&Math.abs(sd.vel)<.01){sd.d=0;sd.vel=0}else any=true}if(any)ropeDraw()};
  const beam=new THREE.MeshBasicMaterial({color:0xfff0c8,transparent:true,opacity:.035,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  for(const [x,z] of [[4,4],[12,4],[12,12],[4,12]]){const c=new THREE.Mesh(new THREE.ConeGeometry(2.4,10,24,1,true),beam);c.position.set(x,5.5,z);g.add(c)}
  plight(g,0xfff2d8,.9,22,8,9,8);plight(g,0xff6a5a,.8,12,2,4,14);plight(g,0x6ab0ff,.8,12,14,4,2);
  const crys=[];const cm=new THREE.MeshStandardMaterial({color:0x9fe8ff,emissive:0x3aa8ff,emissiveIntensity:.8,roughness:.2});
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,c=new THREE.Mesh(new THREE.OctahedronGeometry(.45),cm);c.position.set(8+Math.cos(a)*10,2+R()*2,8+Math.sin(a)*10);g.add(c);crys.push(c)}
  starfield(g,8,8);
  m.spawn=[{x:5.5,z:8,col:'#ff6a5a'},{x:10.5,z:8,col:'#5aa8ff'}];m.center=new THREE.Vector3(8,.6,8);m.preview={x:8,z:8};m.ground=gridGround(m);
  m.update=(dt,t)=>{crys.forEach((c,i)=>{c.rotation.y=t*.8+i;c.position.y=2.6+Math.sin(t*1.4+i)*.5});ropeStep(dt)};
  g.visible=false;scene.add(g);MAPS.ring=m;})();

// ---------- BODEGA: almacén de un gremio de aventureros, con muelle al vacío ----------
(function(){const W=20,D=14,g=new THREE.Group(),m={id:'bodega',name:'La Bodega del Gremio',desc:'Cajas y barriles para trepar, desván colgante y muelle abierto al vacío.',W,D,group:g};
  m.H=gridArr(W,D,0);m.PH=gridArr(W,D,0);
  for(let x=0;x<W;x++){m.H[x][0]=3.5}for(let z=0;z<D;z++){m.H[0][z]=3.5}
  for(let x=1;x<W;x++)if(R()<.45||x>W-4)m.H[x][D-1]=null;for(let z=4;z<D;z++)if(R()<.4)m.H[W-1][z]=null;m.H[W-1][D-2]=null;
  const tWood=woodTex(false),mFloorW=M({map:tWood,color:0xb08a62}),mWallW=M({map:woodTex(false),color:0x6a4a30}),mBeam=M({color:0x4a2e1a});
  buildColumns(m,g,{mats:{floor:[mSide,mSide,mFloorW,mSide,mSide,mSide],wall:mWallW,rock:mRock},kind:(x,z,yb)=>yb+.5<=-1?'rock':(m.H[x][z]>=3&&yb>=0)?'wall':'floor',bottom:islandBottom(m)});
  const cr=new THREE.BoxGeometry(.86,.8,.86);
  const stack=(x,z,n)=>{for(let i=0;i<n;i++){const c=new THREE.Mesh(cr,mCrate);c.position.set(x+.5,.4+i*.8,z+.5);c.rotation.y=(R()-.5)*.2;c.castShadow=c.receiveShadow=true;g.add(c)}m.PH[x][z]=.8*n};
  [[4,3,1],[5,3,2],[5,4,1],[9,2,1],[10,2,2],[11,2,3],[10,3,1],[15,5,1],[16,5,2],[3,9,1],[13,9,2],[14,9,1],[8,7,1],[17,9,1]].forEach(a=>stack(...a));
  const brl=(x,z)=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.75,10),[mBarrel,mWood,mWood]);b.position.set(x+.5,.375,z+.5);b.castShadow=true;g.add(b);m.PH[x][z]=.75};
  [[1,5],[1,6],[2,12],[7,1],[12,6],[18,2],[6,11]].forEach(a=>brl(...a));
  // estantes en la pared del fondo
  for(let x=2;x<18;x+=4){for(let k=0;k<3;k++){const s=new THREE.Mesh(new THREE.BoxGeometry(3,.08,.5),mBeam);s.position.set(x+1.5,.9+k*.8,1.28);g.add(s);
      for(let j=0;j<4;j++){const it=new THREE.Mesh(new THREE.BoxGeometry(.3+R()*.3,.3+R()*.25,.3),M({color:[0x8a5a32,0x5a6a7a,0x9a3a2a,0x3a5a3a][j]}));it.position.set(x+.3+j*.75,1.05+k*.8,1.3);g.add(it)}}}
  // desván colgante y escalón
  m.floats=[{x0:13,x1:18,z0:1,z1:3.6,top:2.4,main:true},{x0:7,x1:9,z0:9.5,z1:11.5,top:1.3}];
  m.floats.forEach(f=>{const w=f.x1-f.x0,d=f.z1-f.z0,fm=[mWood.clone(),mFloorW.clone(),mWood.clone()];f.mats=fm;
    const slab=new THREE.Mesh(new THREE.BoxGeometry(w,.25,d),[fm[0],fm[0],fm[1],fm[2],fm[0],fm[0]]);slab.position.set((f.x0+f.x1)/2,f.top-.125,(f.z0+f.z1)/2);slab.castShadow=slab.receiveShadow=true;g.add(slab);
    const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w,.02,d)),new THREE.LineBasicMaterial({color:0xe8b45a,transparent:true,opacity:.5}));ed.position.set(slab.position.x,f.top+.01,slab.position.z);g.add(ed);
    const dummy=new THREE.Mesh(new THREE.PlaneGeometry(.01,.01),new THREE.MeshBasicMaterial({transparent:true,opacity:0}));g.add(dummy);
    for(const [cx,cz] of [[f.x0+.2,f.z0+.2],[f.x1-.2,f.z0+.2],[f.x0+.2,f.z1-.2],[f.x1-.2,f.z1-.2]]){const ch=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,4,4),mIron);ch.position.set(cx,f.top+2,cz);g.add(ch)}
    f.mesh=[slab,slab,ed,dummy]});
  // vigas del techo y faroles
  const lan=[];for(const [x,z] of [[5,5],[11,8],[16,7],[4,11]]){const ch=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.4,4),mIron);ch.position.set(x,3.9,z);g.add(ch);
    const box=new THREE.Mesh(new THREE.BoxGeometry(.32,.42,.32),new THREE.MeshStandardMaterial({color:0xffc070,emissive:0xff9a3a,emissiveIntensity:1.2}));box.position.set(x,3.05,z);g.add(box);
    lan.push(plight(g,0xffa050,1.5,9,x,2.9,z))}
  // barandal roto del muelle
  for(let x=1;x<W-3;x+=2)if(m.H[x][D-1]!=null){const p=new THREE.Mesh(new THREE.BoxGeometry(.1,.7,.1),mWood);p.position.set(x+.5,.35,D-.6);g.add(p)}
  starfield(g,10,7,250,0xffe2b0);
  m.spawn=[{x:3.5,z:6.5,col:'#ff6a5a'},{x:16.5,z:10.5,col:'#5aa8ff'}];m.center=new THREE.Vector3(10,.5,7);m.preview={x:6.5,z:6.5};m.ground=gridGround(m);
  m.update=(dt,t)=>{lan.forEach((l,i)=>l.intensity=1.4+Math.sin(t*9+i*2)*.12)};
  g.visible=false;scene.add(g);MAPS.bodega=m;})();

// ---------- COLISEO: arena de arena rodeada por una fosa sin fondo y gradas llenas ----------
(function(){const N=22,c0=11,g=new THREE.Group(),m={id:'coliseo',name:'El Gran Coliseo',desc:'Arena de combate rodeada por una fosa sin fondo y gradas con público.',W:N,D:N,group:g,floats:[]};
  const rr=(x,z)=>Math.hypot(x+.5-c0,z+.5-c0);
  m.H=gridArr(N,N,(x,z)=>{const r=rr(x,z);return r<7.6?0:r<9?null:r<9.8?2:r<10.6?3:r<11.4?4:null});m.PH=gridArr(N,N,0);
  // columnas rotas dentro de la arena (obstáculos para trepar)
  for(const [x,z,h] of [[7,8,1.6],[14,13,1.6],[8,14,.8],[13,7,.8]])m.PH[x][z]=h;
  const sand=canvasT(32,32,(c)=>{c.fillStyle='#c8a46a';c.fillRect(0,0,32,32);for(let i=0;i<90;i++){c.fillStyle=['#b8945a','#d8b47a','#a88450','#e0c08a'][i%4];c.fillRect((Math.random()*32)|0,(Math.random()*32)|0,1+((Math.random()*2)|0),1)}});
  sand.magFilter=THREE.NearestFilter;const mSand=M({map:sand}),mStone=M({map:T_wall,color:0xd8c8a8}),mStoneTop=M({map:T_tileFloor,color:0xe0d0b0});
  buildColumns(m,g,{mats:{sand:[mSide,mSide,mSand,mSide,mSide,mSide],stand:[mStone,mStone,mStoneTop,mStone,mStone,mStone],rock:mRock},
    kind:(x,z,yb)=>yb+.5<=-1?'rock':m.H[x][z]>=2?'stand':'sand',bottom:(x,z)=>m.H[x][z]>=2?-1:-Math.round((2+R()*1.4)*2)/2});
  // columnas rotas (visibles)
  const colM=M({color:0xe8dcc0,map:T_wall});
  for(const [x,z,h] of [[7,8,1.6],[14,13,1.6],[8,14,.8],[13,7,.8]]){const cy=new THREE.Mesh(new THREE.CylinderGeometry(.42,.48,h,12),colM);cy.position.set(x+.5,h/2,z+.5);cy.castShadow=cy.receiveShadow=true;g.add(cy)}
  // fosa: brillo de fuego al fondo
  const pit=new THREE.Mesh(new THREE.RingGeometry(7.6,9,64),new THREE.MeshBasicMaterial({color:0xff5a1a,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));pit.rotation.x=-Math.PI/2;pit.position.set(c0,-4,c0);g.add(pit);
  plight(g,0xff6a2a,1.4,14,c0,-3,c0);
  // arcos y columnas exteriores, estandartes y público
  const arch=M({color:0xd8c8a8,map:T_wall});const fans=[];
  const fanTex=canvasT(16,24,(c)=>{c.fillStyle='#fff';c.beginPath();c.arc(8,6,5,0,7);c.fill();c.fillRect(3,11,10,13)});
  const fanCols=[0xc0392e,0x2f6fc0,0xe8b45a,0x2f8a5a,0xd8892a,0xe0e0e8,0x7a3aa8];
  for(let i=0;i<28;i++){const a=i/28*Math.PI*2,x=c0+Math.cos(a)*11.6,z=c0+Math.sin(a)*11.6;if(Math.cos(a)+Math.sin(a)>-.35)continue;   // sólo al fondo, para no tapar la pelea
    const col=new THREE.Mesh(new THREE.CylinderGeometry(.32,.36,4.2,10),arch);col.position.set(x,4+2.1,z);col.castShadow=true;g.add(col);
    if(i%4===0){const b=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.8),new THREE.MeshStandardMaterial({color:i%8?0xa8302a:0x2f4f9a,side:THREE.DoubleSide}));b.position.set(c0+Math.cos(a)*11.2,6.2,c0+Math.sin(a)*11.2);b.lookAt(c0,6.2,c0);g.add(b)}}
  for(let i=0;i<90;i++){const a=R()*Math.PI*2,row=(R()*3)|0,r=9.4+row*.8,y=[2,3,4][row];
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:fanTex,color:fanCols[i%fanCols.length]}));s.center.set(.5,0);s.scale.set(.45,.65,1);s.position.set(c0+Math.cos(a)*r,y,c0+Math.sin(a)*r);s.userData.ph=R()*6;g.add(s);fans.push(s)}
  // antorchas en las gradas
  const torchL=[];for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.3,x=c0+Math.cos(a)*9.5,z=c0+Math.sin(a)*9.5;
    const f=new THREE.Sprite(new THREE.SpriteMaterial({map:T_flame,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));f.center.set(.5,0);f.position.set(x,2.1,z);f.scale.set(.5,.75,1);g.add(f);torchL.push(plight(g,0xffa050,1.2,8,x,2.8,z))}
  plight(g,0xffe2b0,.8,30,c0,10,c0);starfield(g,c0,c0,250,0xffe2b0);
  m.spawn=[{x:6.5,z:11.5,col:'#ff6a5a'},{x:16.5,z:11.5,col:'#5aa8ff'}];m.center=new THREE.Vector3(c0,.5,c0);m.preview={x:11,z:13.5};m.ground=gridGround(m);
  m.update=(dt,t)=>{fans.forEach(s=>s.position.y+=Math.sin(t*6+s.userData.ph)*.004);torchL.forEach((l,i)=>l.intensity=1.1+Math.sin(t*9+i)*.12);pit.material.opacity=.45+Math.sin(t*2)*.1};
  g.visible=false;scene.add(g);MAPS.coliseo=m;})();

// ---------- CASTILLO INFERNAL: plataforma de un castillo sobre un mar de lava ----------
(function(){const W=22,D=14,g=new THREE.Group(),m={id:'infierno',name:'El Castillo Infernal',desc:'Muralla sobre un mar de lava; los charcos de lava queman y te hacen saltar.',W,D,group:g};
  m.H=gridArr(W,D,0);m.PH=gridArr(W,D,0);
  for(let x=0;x<W;x++){m.H[x][0]=x%2?4:4.5}for(const x of [0,1,W-2,W-1]){m.H[x][0]=6.5;m.H[x][1]=6.5}
  for(let x=0;x<W;x++)if(R()<.5||x<2||x>W-3)m.H[x][D-1]=null;for(let z=3;z<D;z++){if(R()<.35)m.H[0][z]=null;if(R()<.35)m.H[W-1][z]=null}
  const lavaC=[[6,5],[7,5],[6,6],[14,8],[15,8],[15,9],[10,10],[11,10]];m.lavaSet=new Set(lavaC.map(([x,z])=>x*64+z));for(const [x,z] of lavaC)m.H[x][z]=-.5;
  m.lava=(wx,wz)=>m.lavaSet.has(Math.floor(wx)*64+Math.floor(wz));
  const mDark=M({map:T_side,color:0x6a4a44}),mDarkTop=M({map:T_tileFloor,color:0x8a5a50}),mWallR=M({map:T_wall,color:0x5a3a3a});
  buildColumns(m,g,{mats:{floor:[mDark,mDark,mDarkTop,mDark,mDark,mDark],wall:mWallR,rock:M({map:T_rock,color:0x5a3028})},kind:(x,z,yb)=>yb+.5<=-1?'rock':(m.H[x][z]>=3&&yb>=0)?'wall':'floor',bottom:islandBottom(m)});
  const lavaT=canvasT(64,64,(c)=>{c.fillStyle='#ff4a0a';c.fillRect(0,0,64,64);for(let i=0;i<60;i++){c.fillStyle=['#ffb340','#ff7a1a','#c81e00','#ffe08a'][i%4];c.beginPath();c.arc(Math.random()*64,Math.random()*64,2+Math.random()*6,0,7);c.fill()}},[1,1]);
  const lavaM=new THREE.MeshBasicMaterial({map:lavaT,color:0xffffff});
  for(const [x,z] of lavaC){const p=new THREE.Mesh(new THREE.PlaneGeometry(1,1),lavaM);p.rotation.x=-Math.PI/2;p.position.set(x+.5,-.28,z+.5);g.add(p)}
  const seaT=lavaT.clone();seaT.wrapS=seaT.wrapT=THREE.RepeatWrapping;seaT.repeat.set(16,12);
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(140,110),new THREE.MeshBasicMaterial({map:seaT,color:0xffa070}));sea.rotation.x=-Math.PI/2;sea.position.set(W/2,-7,D/2);g.add(sea);
  // torres con almenas y puerta ardiente
  for(const [x,z] of [[1,1],[W-1,1]]){const t=new THREE.Mesh(new THREE.ConeGeometry(1.6,3,8),M({color:0x3a1a1a}));t.position.set(x,8,z);g.add(t)}
  const gate=new THREE.Mesh(new THREE.PlaneGeometry(2.4,3.2),new THREE.MeshBasicMaterial({map:canvasT(32,44,(c)=>{const gr=c.createLinearGradient(0,0,0,44);gr.addColorStop(0,'#ffb340');gr.addColorStop(1,'#a01a00');c.fillStyle='#1a0a0a';c.fillRect(0,0,32,44);c.fillStyle=gr;c.beginPath();c.moveTo(3,44);c.lineTo(3,15);c.arc(16,15,13,Math.PI,0);c.lineTo(29,44);c.fill();c.fillStyle='rgba(20,5,5,.85)';for(let i=5;i<28;i+=5)c.fillRect(i,8,1.6,36)}),transparent:true}));gate.position.set(W/2,1.6,1.02);g.add(gate);
  // plataformas flotantes encadenadas
  m.floats=[{x0:4,x1:8,z0:8.5,z1:10.5,top:1.6},{x0:14,x1:18,z0:3.5,z1:5.5,top:1.8},{x0:9,x1:13,z0:5,z1:7,top:3,main:true}];
  m.floats.forEach(f=>{const w=f.x1-f.x0,d=f.z1-f.z0,fm=[mDark.clone(),mDarkTop.clone(),mRock.clone()];f.mats=fm;
    const slab=new THREE.Mesh(new THREE.BoxGeometry(w,.4,d),[fm[0],fm[0],fm[1],fm[2],fm[0],fm[0]]);slab.position.set((f.x0+f.x1)/2,f.top-.2,(f.z0+f.z1)/2);slab.castShadow=slab.receiveShadow=true;g.add(slab);
    const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w,.02,d)),new THREE.LineBasicMaterial({color:0xff6a2a,transparent:true,opacity:.7}));ed.position.set(slab.position.x,f.top+.01,slab.position.z);g.add(ed);
    const cone=new THREE.Mesh(new THREE.ConeGeometry(Math.min(w,d)*.45,.8,6),fm[2]);cone.rotation.x=Math.PI;cone.position.set(slab.position.x,f.top-.8,slab.position.z);g.add(cone);
    for(const [cx,cz] of [[f.x0+.2,f.z0+.2],[f.x1-.2,f.z1-.2]]){const ch=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,5,4),mIron);ch.position.set(cx,f.top+2.5,cz);g.add(ch)}
    const dummy=new THREE.Mesh(new THREE.PlaneGeometry(.01,.01),new THREE.MeshBasicMaterial({transparent:true,opacity:0}));g.add(dummy);f.mesh=[slab,cone,ed,dummy]});
  // braseros y luz roja
  const fl=[];for(const [x,z] of [[3,3],[18,3],[3,10],[18,11],[11,3]]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.34,.18,.5,8),mIron);b.position.set(x+.5,.25,z+.5);g.add(b);m.PH[x][z]=.5;
    const f=new THREE.Sprite(new THREE.SpriteMaterial({map:T_flame,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));f.center.set(.5,0);f.position.set(x+.5,.5,z+.5);f.scale.set(.8,1.2,1);g.add(f);fl.push(plight(g,0xff5a1a,1.5,8,x+.5,1.4,z+.5))}
  plight(g,0xff3a0a,2,40,W/2,-4,D/2);
  // brasas que suben
  const n=160,eg=new THREE.BufferGeometry(),ea=new Float32Array(n*3);for(let i=0;i<n;i++){ea[i*3]=R()*W*1.6-W*.3;ea[i*3+1]=-6+R()*14;ea[i*3+2]=R()*D*1.6-D*.3}
  eg.setAttribute('position',new THREE.BufferAttribute(ea,3));const emb=new THREE.Points(eg,new THREE.PointsMaterial({color:0xffa040,size:3,sizeAttenuation:false,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));g.add(emb);
  const sky=new THREE.Mesh(new THREE.SphereGeometry(90,24,12),new THREE.MeshBasicMaterial({color:0x5a0a0a,side:THREE.BackSide,transparent:true,opacity:.45}));sky.position.set(W/2,0,D/2);g.add(sky);
  m.spawn=[{x:4.5,z:6.5,col:'#ff6a5a'},{x:17.5,z:6.5,col:'#5aa8ff'}];m.center=new THREE.Vector3(11,.5,6.5);m.preview={x:9.5,z:8.5};m.ground=gridGround(m);
  m.update=(dt,t)=>{lavaT.offset.set(Math.sin(t*.3)*.1,t*.05);seaT.offset.set(t*.02,t*.03);fl.forEach((l,i)=>l.intensity=1.4+Math.sin(t*8+i)*.2);
    const a=eg.attributes.position.array;for(let i=0;i<n;i++){a[i*3+1]+=dt*(.8+(i%5)*.2);if(a[i*3+1]>9)a[i*3+1]=-6}eg.attributes.position.needsUpdate=true};
  g.visible=false;scene.add(g);MAPS.infierno=m;})();

// ---------- TREN: pelea sobre los techos de un tren cruzando un desfiladero ----------
(function(){const W=32,D=6,g=new THREE.Group(),m={id:'tren',name:'El Expreso del Desfiladero',desc:'Techos de un tren en marcha: salta entre vagones y aguanta el viento.',W,D,group:g,floats:[],wind:{x:-.7,z:0}};
  m.H=gridArr(W,D,null);m.PH=gridArr(W,D,0);
  const cars=[[1,7,0x7a2a22],[9,15,0x2a4a6a],[17,23,0x3a5a2a]];
  for(const [a,b] of cars)for(let x=a;x<=b;x++)for(let z=1;z<=4;z++)m.H[x][z]=1.5;
  for(let x=25;x<=30;x++)for(let z=1;z<=4;z++)m.H[x][z]=x<=27?2.5:1.5;
  const train=new THREE.Group();g.add(train);
  const win=canvasT(64,32,(c,w,h)=>{c.fillStyle='#e8d8b0';c.fillRect(0,0,w,h);c.fillStyle='#ffd27a';for(let i=0;i<4;i++){c.fillRect(4+i*15,8,10,12)}c.fillStyle='rgba(0,0,0,.25)';c.fillRect(0,26,w,6)});
  const mRoof=M({color:0x3a3a44,map:T_side}),mWheel=M({color:0x22232a,metalness:.6,roughness:.4});const wheels=[];
  const carBody=(a,b,col,h=1.4)=>{const len=b-a+1,cx=a+len/2;const body=new THREE.Mesh(new THREE.BoxGeometry(len-.1,h,4),[M({color:col,map:win}),M({color:col,map:win}),mRoof,mRoof,M({color:col}),M({color:col})]);
    body.position.set(cx,.1+h/2,3);body.castShadow=body.receiveShadow=true;train.add(body);
    for(const wx of [a+1,b])for(const wz of [1.05,4.95]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.18,14),mWheel);wh.rotation.x=Math.PI/2;wh.position.set(wx,-.15,wz);train.add(wh);wheels.push(wh)}
    const ch=new THREE.Mesh(new THREE.BoxGeometry(len-.6,.25,3.4),mIron);ch.position.set(cx,0,3);train.add(ch)};
  for(const [a,b,c] of cars)carBody(a,b,c);
  carBody(25,30,0x1c1c22);const cab=new THREE.Mesh(new THREE.BoxGeometry(3,1,4),M({color:0x2a1a14}));cab.position.set(26.5,2,3);cab.castShadow=true;train.add(cab);
  const chim=new THREE.Mesh(new THREE.CylinderGeometry(.35,.45,1.3,12),mIron);chim.position.set(29.6,2.15,3);train.add(chim);
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(.28,12,8),new THREE.MeshBasicMaterial({color:0xfff2b0}));lamp.position.set(31.05,1.1,3);train.add(lamp);plight(train,0xfff0c0,2,14,32.5,1.5,3);
  for(const x of [8,16,24]){const cp=new THREE.Mesh(new THREE.BoxGeometry(1,.15,.5),mIron);cp.position.set(x+.5,.25,3);train.add(cp)}
  // vía sobre un viaducto que pasa hacia atrás
  const deck=new THREE.Mesh(new THREE.BoxGeometry(80,.4,5),M({color:0x5a5048,map:T_side}));deck.position.set(16,-.8,3);deck.receiveShadow=true;g.add(deck);
  const sleeperT=canvasT(64,16,(c,w,h)=>{c.fillStyle='#3a2a1e';c.fillRect(0,0,w,h);c.fillStyle='#8a8a92';c.fillRect(0,3,w,2);c.fillRect(0,11,w,2);c.fillStyle='#2a1e14';for(let i=0;i<8;i++)c.fillRect(i*8,0,3,h)},[20,1]);
  const rails=new THREE.Mesh(new THREE.PlaneGeometry(80,2.4),new THREE.MeshStandardMaterial({map:sleeperT,roughness:.9}));rails.rotation.x=-Math.PI/2;rails.position.set(16,-.59,3);g.add(rails);
  const movers=[];
  for(let i=0;i<9;i++){const pil=new THREE.Mesh(new THREE.BoxGeometry(1.4,14,3.4),M({color:0x6a5e52,map:T_wall}));pil.position.set(-24+i*9,-8,3);g.add(pil);movers.push({o:pil,s:1,span:81})}
  for(let i=0;i<14;i++){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.06,.08,3,6),mWood);pole.position.set(-24+i*6,.8,-.2);g.add(pole);movers.push({o:pole,s:1,span:84})}
  const rock=new THREE.MeshStandardMaterial({color:0x8a6a4a,roughness:1,flatShading:true});
  for(let i=0;i<10;i++){const r=new THREE.Mesh(new THREE.DodecahedronGeometry(2+R()*3),rock);r.position.set(-30+i*8,-12-R()*4,-10-R()*12);g.add(r);movers.push({o:r,s:.5,span:80})}
  for(let i=0;i<10;i++){const r=new THREE.Mesh(new THREE.DodecahedronGeometry(2+R()*3),rock);r.position.set(-30+i*8,-12-R()*4,16+R()*12);g.add(r);movers.push({o:r,s:.5,span:80})}
  const mesas=new THREE.MeshStandardMaterial({color:0xb07850,roughness:1,flatShading:true});
  for(let i=0;i<6;i++){const ms=new THREE.Mesh(new THREE.CylinderGeometry(6+R()*4,9+R()*4,14+R()*10,7),mesas);ms.position.set(-40+i*18,-6,-34-R()*10);g.add(ms);movers.push({o:ms,s:.15,span:108})}
  const river=new THREE.Mesh(new THREE.PlaneGeometry(140,18),new THREE.MeshStandardMaterial({color:0x3a8ab8,emissive:0x0a2a44,map:T_water.clone()}));river.material.map.repeat.set(20,3);river.rotation.x=-Math.PI/2;river.position.set(16,-22,3);g.add(river);
  const smokeT=canvasT(32,32,(c)=>{const gr=c.createRadialGradient(16,16,2,16,16,16);gr.addColorStop(0,'rgba(240,240,240,.9)');gr.addColorStop(1,'rgba(200,200,200,0)');c.fillStyle=gr;c.fillRect(0,0,32,32)});
  const puffs=[];for(let i=0;i<18;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:smokeT,transparent:true,depthWrite:false}));s.userData.t=i/18;g.add(s);puffs.push(s)}
  const sky=new THREE.Mesh(new THREE.SphereGeometry(90,24,12),new THREE.MeshBasicMaterial({color:0xf0a070,side:THREE.BackSide,transparent:true,opacity:.35}));sky.position.set(16,0,3);g.add(sky);
  plight(g,0xffd0a0,1,40,16,10,3);
  m.spawn=[{x:4,z:2.5,col:'#ff6a5a'},{x:20,z:3.5,col:'#5aa8ff'}];m.center=new THREE.Vector3(12,1.5,2.5);m.preview={x:12,z:2.5};m.ground=gridGround(m);
  const SPD=14;
  m.update=(dt,t)=>{train.position.y=Math.sin(t*16)*.025;wheels.forEach(w=>w.rotation.y-=dt*SPD/.42);
    sleeperT.offset.x+=dt*SPD/4;river.material.map.offset.x+=dt*.4;
    movers.forEach(mv=>{mv.o.position.x-=dt*SPD*mv.s;if(mv.o.position.x<-30)mv.o.position.x+=mv.span});
    puffs.forEach(s=>{s.userData.t+=dt*.55;if(s.userData.t>1)s.userData.t-=1;const k=s.userData.t;s.position.set(29.6-k*12,2.9+k*3,3+Math.sin(k*9)*.4);const sc=.5+k*2.6;s.scale.set(sc,sc,1);s.material.opacity=.75*(1-k)})};
  g.visible=false;scene.add(g);MAPS.tren=m;})();


// ---------- objetos destruibles (barriles, cajas, jarrones, estatuas) ----------
const PROP_KIND={barril:{r:.36,h:.95,hp:16,col:0x7a5230},caja:{r:.42,h:.85,hp:22,col:0xa07a44},jarron:{r:.28,h:.8,hp:9,col:0xb86a3a},estatua:{r:.45,h:2.2,hp:42,col:0xc8c0b0},cofre:{r:.42,h:.7,hp:26,col:0x8a5a2a},olla:{r:.32,h:.6,hp:8,col:0x6a3a22}};
const crateTex=canvasT(32,32,(c)=>{c.fillStyle='#a07a44';c.fillRect(0,0,32,32);c.fillStyle='#7a5a2e';c.fillRect(0,0,32,3);c.fillRect(0,29,32,3);c.fillRect(0,0,3,32);c.fillRect(29,0,3,32);c.save();c.translate(16,16);c.rotate(.785);c.fillRect(-20,-2,40,4);c.restore()});
function propMesh(kind){const g=new THREE.Group(),K=PROP_KIND[kind];
  if(kind==='barril'){const b=new THREE.Mesh(new THREE.CylinderGeometry(.33,.3,.95,14),M({color:0x7a5230}));b.position.y=.475;g.add(b);for(const y of [.18,.77]){const h=new THREE.Mesh(new THREE.TorusGeometry(.33,.025,6,18),M({color:0x3a3a40,metalness:.6,roughness:.4}));h.rotation.x=Math.PI/2;h.position.y=y;g.add(h)}}
  else if(kind==='caja'){const b=new THREE.Mesh(new THREE.BoxGeometry(.78,.78,.78),M({map:crateTex}));b.position.y=.39;b.rotation.y=R()*1.5;g.add(b)}
  else if(kind==='jarron'){const pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(new THREE.Vector2(.08+Math.sin(t*Math.PI)*.22+(t>.85?.05:0),t*.8))}const b=new THREE.Mesh(new THREE.LatheGeometry(pts,14),M({color:0xb86a3a}));g.add(b)}
  else if(kind==='cofre'){const wood=M({color:0x8a5a2a}),gold=M({color:0xe8b84a,metalness:.7,roughness:.3});const b=new THREE.Mesh(new THREE.BoxGeometry(.8,.42,.55),wood);b.position.y=.21;g.add(b);
    const lid=new THREE.Mesh(new THREE.CylinderGeometry(.275,.275,.8,14,1,false,0,Math.PI),wood);lid.rotation.z=Math.PI/2;lid.position.y=.42;g.add(lid);
    for(const x of [-.3,0,.3]){const st=new THREE.Mesh(new THREE.BoxGeometry(.06,.44,.57),gold);st.position.set(x,.22,0);g.add(st)}const lk=new THREE.Mesh(new THREE.BoxGeometry(.1,.14,.06),gold);lk.position.set(0,.4,.29);g.add(lk);g.rotation.y=R()*6.28}
  else if(kind==='olla'){const pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(new THREE.Vector2(.12+Math.sin(t*Math.PI*.9)*.2+(t>.88?.04:0),t*.55))}const b=new THREE.Mesh(new THREE.LatheGeometry(pts,14),M({color:0x6a3a22}));g.add(b);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(.15,.03,6,14),M({color:0x4a2a18}));rim.rotation.x=Math.PI/2;rim.position.y=.55;g.add(rim);const lid=new THREE.Mesh(new THREE.SphereGeometry(.15,10,6,0,6.28,0,1.2),M({color:0x5a3020}));lid.position.y=.55;g.add(lid)}
  else{const base=new THREE.Mesh(new THREE.BoxGeometry(.8,.4,.8),M({map:T_wall,color:0xd8d0c0}));base.position.y=.2;g.add(base);const body=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,1.3,10),M({color:0xc8c0b0}));body.position.y=1.05;g.add(body);
    const head=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),M({color:0xc8c0b0}));head.position.y=1.9;g.add(head)}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}
function addProps(m,list){m.props=m.props||[];for(const [kind,x,z] of list){const K=PROP_KIND[kind],mesh=propMesh(kind);const y=m.ground(x,z)??0;mesh.position.set(x,y,z);m.group.add(mesh);
  m.props.push({kind,x,z,y,r:K.r,h:K.h,hp:K.hp,max:K.hp,mesh,alive:true,t:0})}}
// ---------- PLAZA REDONDA: arena grande, plana y redonda ----------
(function(){const N=26,c0=13,g=new THREE.Group(),m={id:'plaza',name:'La Plaza Redonda',desc:'Arena grande y plana con barda alrededor; barriles, cajas y jarrones para romper.',W:N,D:N,group:g,floats:[]};
  const rr=(x,z)=>Math.hypot(x+.5-c0,z+.5-c0);
  m.H=gridArr(N,N,(x,z)=>{const r=rr(x,z);return r<11.2?0:r<12.2?1.1:null});m.PH=gridArr(N,N,0);
  const stone=canvasT(32,32,(c)=>{c.fillStyle='#a8a090';c.fillRect(0,0,32,32);c.strokeStyle='#8a8272';c.lineWidth=1;c.strokeRect(.5,.5,31,31);for(let i=0;i<60;i++){c.fillStyle=['#9c9484','#b4ac9c','#928a7a'][i%3];c.fillRect((Math.random()*32)|0,(Math.random()*32)|0,2,1)}});
  stone.magFilter=THREE.NearestFilter;const mTop=M({map:stone}),mWall=M({map:T_wall,color:0xd0c8b8}),mWallTop=M({map:T_wallTop,color:0xe0d8c8});
  buildColumns(m,g,{mats:{floor:[mSide,mSide,mTop,mSide,mSide,mSide],wall:[mWall,mWall,mWallTop,mWall,mWall,mWall],rock:mRock},kind:(x,z,yb)=>yb+.5<=-1?'rock':m.H[x][z]>=1?'wall':'floor',bottom:(x,z)=>-Math.round((2.5+R()*1.5)*2)/2});
  // mosaico central (sólo dibujo, no estorba)
  const mos=new THREE.Mesh(new THREE.RingGeometry(2.2,3,48),new THREE.MeshStandardMaterial({color:0xc9a23a,roughness:.6}));mos.rotation.x=-Math.PI/2;mos.position.set(c0,.012,c0);g.add(mos);
  const mos2=new THREE.Mesh(new THREE.RingGeometry(6.6,6.9,64),new THREE.MeshStandardMaterial({color:0x8a5a2a,roughness:.7}));mos2.rotation.x=-Math.PI/2;mos2.position.set(c0,.012,c0);g.add(mos2);
  const colM=M({color:0xe8dcc0,map:T_wall}),torchL=[];
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2,x=c0+Math.cos(a)*12.9,z=c0+Math.sin(a)*12.9;const cy=new THREE.Mesh(new THREE.CylinderGeometry(.35,.4,3.4,12),colM);cy.position.set(x,1.1+1.7,z);cy.castShadow=true;g.add(cy);
    if(i%3===0){const f=new THREE.Sprite(new THREE.SpriteMaterial({map:T_flame,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));f.center.set(.5,0);f.position.set(x,4.5,z);f.scale.set(.55,.85,1);g.add(f);torchL.push(plight(g,0xffa050,1.3,11,x,5,z))}}
  plight(g,0xffe2b0,.9,34,c0,12,c0);starfield(g,c0,c0,300,0xffe2b0);
  m.spawn=[{x:c0-5,z:c0+.5,col:'#ff6a5a'},{x:c0+5,z:c0+.5,col:'#5aa8ff'}];m.center=new THREE.Vector3(c0,.5,c0);m.preview={x:c0,z:c0+3};m.ground=gridGround(m);
  m.update=(dt,t)=>{torchL.forEach((l,i)=>l.intensity=1.2+Math.sin(t*9+i)*.12)};
  g.visible=false;scene.add(g);MAPS.plaza=m;
  addProps(m,[['barril',c0-7,c0-4],['barril',c0-6.4,c0-4.8],['caja',c0+7,c0+4],['caja',c0+6.2,c0+4.6],['jarron',c0-3,c0+8],['jarron',c0+3,c0+8],['jarron',c0-3,c0-8],['jarron',c0+3,c0-8],
    ['barril',c0+7.5,c0-3.5],['caja',c0-7.5,c0+3.5],['estatua',c0,c0-9.2],['estatua',c0,c0+9.2]]);})();
// ---------- PATIO DEL CASTILLO: arena grande, plana y cuadrada ----------
(function(){const W=26,D=22,g=new THREE.Group(),m={id:'patio',name:'El Patio del Castillo',desc:'Patio cuadrado y amplio entre murallas; cajas, barriles y estatuas que se rompen.',W,D,group:g,floats:[]};
  m.H=gridArr(W,D,(x,z)=>x===0||z===0||x===W-1||z===D-1?1.3:0);m.PH=gridArr(W,D,0);
  const tiles=canvasT(32,32,(c)=>{c.fillStyle='#8c8478';c.fillRect(0,0,32,32);c.fillStyle='#7a7266';c.fillRect(0,15,32,2);c.fillRect(15,0,2,32);for(let i=0;i<50;i++){c.fillStyle=['#968e82','#82796c'][i%2];c.fillRect((Math.random()*32)|0,(Math.random()*32)|0,2,1)}});
  tiles.magFilter=THREE.NearestFilter;const mTop=M({map:tiles}),mWall=M({map:T_wall,color:0xb0a898}),mWallTop=M({map:T_wallTop});
  buildColumns(m,g,{mats:{floor:[mSide,mSide,mTop,mSide,mSide,mSide],wall:[mWall,mWall,mWallTop,mWall,mWall,mWall],rock:mRock},kind:(x,z,yb)=>yb+.5<=-1?'rock':m.H[x][z]>=1?'wall':'floor',bottom:()=>-2});
  const towerM=M({map:T_wall,color:0xa8a090}),torchL=[];
  for(const [x,z] of [[.5,.5],[W-.5,.5],[.5,D-.5],[W-.5,D-.5]]){const t=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.2,5,12),towerM);t.position.set(x,2.5,z);t.castShadow=true;g.add(t);
    const roof=new THREE.Mesh(new THREE.ConeGeometry(1.35,1.6,12),M({color:0x7a2a2a}));roof.position.set(x,5.8,z);g.add(roof)}
  for(let i=0;i<6;i++){const x=3+i*4,z=.5;const b=new THREE.Mesh(new THREE.PlaneGeometry(1,2),new THREE.MeshStandardMaterial({color:i%2?0xa8302a:0x2f4f9a,side:THREE.DoubleSide}));b.position.set(x,2.6,z+.52);g.add(b);
    const f=new THREE.Sprite(new THREE.SpriteMaterial({map:T_flame,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));f.center.set(.5,0);f.position.set(x+2,1.5,z+.6);f.scale.set(.45,.7,1);g.add(f);if(i%2===0)torchL.push(plight(g,0xffa050,1.2,10,x+2,2,z+1))}
  plight(g,0xffe2b0,.85,36,W/2,12,D/2);starfield(g,W/2,D/2,250,0xbfd8ff);
  m.spawn=[{x:W/2-5.5,z:D/2,col:'#ff6a5a'},{x:W/2+5.5,z:D/2,col:'#5aa8ff'}];m.center=new THREE.Vector3(W/2,.5,D/2);m.preview={x:W/2,z:D/2+3};m.ground=gridGround(m);
  m.update=(dt,t)=>{torchL.forEach((l,i)=>l.intensity=1.1+Math.sin(t*8+i)*.12)};
  g.visible=false;scene.add(g);MAPS.patio=m;
  addProps(m,[['caja',3,3],['caja',3.9,3.2],['caja',3.4,4.1],['barril',W-3,3],['barril',W-3.8,3.4],['caja',3,D-3],['barril',W-3,D-3],['barril',W-3.6,D-3.8],
    ['estatua',W/2-6,3],['estatua',W/2+6,3],['jarron',W/2-2,D-2.5],['jarron',W/2+2,D-2.5],['caja',W/2,D-3]]);})();
addProps(MAPS.coliseo,[['barril',6,8],['caja',16,14],['jarron',11,4.5],['jarron',11,18]]);

// ---------- EL FOSO DE LAS OLEADAS: arena redonda con 4 portales de donde salen enemigos ----------
(function(){const N=26,c0=13,g=new THREE.Group(),m={id:'foso',name:'El Foso de las Oleadas',desc:'Modo supervivencia: los enemigos salen por oleadas de 4 portales y cada oleada es más difícil.',W:N,D:N,group:g,floats:[]};
  const rr=(x,z)=>Math.hypot(x+.5-c0,z+.5-c0);
  m.H=gridArr(N,N,(x,z)=>{const r=rr(x,z);return r<11.4?0:r<12.4?1.6:null});m.PH=gridArr(N,N,0);
  const st=canvasT(32,32,(c)=>{c.fillStyle='#3a3238';c.fillRect(0,0,32,32);c.strokeStyle='#2a2428';c.lineWidth=1;c.strokeRect(.5,.5,31,31);for(let i=0;i<70;i++){c.fillStyle=['#443a40','#2e282c','#4a3036'][i%3];c.fillRect((Math.random()*32)|0,(Math.random()*32)|0,2,1)}});
  st.magFilter=THREE.NearestFilter;const mTop=M({map:st}),mWall=M({map:T_wall,color:0x6a5a60}),mWallTop=M({map:T_wallTop,color:0x7a6a70});
  buildColumns(m,g,{mats:{floor:[mSide,mSide,mTop,mSide,mSide,mSide],wall:[mWall,mWall,mWallTop,mWall,mWall,mWall],rock:mRock},kind:(x,z,yb)=>yb+.5<=-1?'rock':m.H[x][z]>=1?'wall':'floor',bottom:()=>-3});
  const rune=new THREE.Mesh(new THREE.RingGeometry(3.2,3.6,6),new THREE.MeshBasicMaterial({color:0xff3a2a,transparent:true,opacity:.55}));rune.rotation.x=-Math.PI/2;rune.position.set(c0,.015,c0);g.add(rune);
  const rune2=new THREE.Mesh(new THREE.RingGeometry(8.6,8.85,64),new THREE.MeshBasicMaterial({color:0xa82a2a,transparent:true,opacity:.4}));rune2.rotation.x=-Math.PI/2;rune2.position.set(c0,.015,c0);g.add(rune2);
  const portals=[],lights=[];m.gates=[];
  for(let i=0;i<4;i++){const a=i/4*Math.PI*2+Math.PI/4,x=c0+Math.cos(a)*10.2,z=c0+Math.sin(a)*10.2;m.gates.push({x,z});
    const arch=new THREE.Mesh(new THREE.TorusGeometry(1.15,.18,8,24,Math.PI),M({color:0x2a2228}));arch.position.set(c0+Math.cos(a)*11.6,0,c0+Math.sin(a)*11.6);arch.rotation.y=-a+Math.PI/2;g.add(arch);
    const pm=new THREE.Mesh(new THREE.CircleGeometry(1.0,24,0,Math.PI),new THREE.MeshBasicMaterial({color:0xff4a2a,transparent:true,opacity:.6,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
    pm.position.copy(arch.position);pm.rotation.y=arch.rotation.y;g.add(pm);portals.push(pm);
    const ring=new THREE.Mesh(new THREE.RingGeometry(.7,.95,24),new THREE.MeshBasicMaterial({color:0xff5a3a,transparent:true,opacity:.5,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.02,z);g.add(ring);portals.push(ring);
    lights.push(plight(g,0xff4a2a,1.4,8,x,2,z))}
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,x=c0+Math.cos(a)*12.9,z=c0+Math.sin(a)*12.9;const b=new THREE.Mesh(new THREE.CylinderGeometry(.45,.3,1,8),M({color:0x2a2226}));b.position.set(x,2.1,z);g.add(b);
    const f=new THREE.Sprite(new THREE.SpriteMaterial({map:T_flame,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,color:0xff8a5a}));f.center.set(.5,0);f.position.set(x,2.55,z);f.scale.set(.7,1.1,1);g.add(f)}
  plight(g,0xffb08a,.7,34,c0,12,c0);starfield(g,c0,c0,300,0xff8a6a);
  m.spawn=[{x:c0,z:c0+.5,col:'#ff6a5a'},{x:c0+5,z:c0+.5,col:'#5aa8ff'}];m.center=new THREE.Vector3(c0,.5,c0);m.preview={x:c0,z:c0+3};m.ground=gridGround(m);
  m.update=(dt,t)=>{portals.forEach((p,i)=>p.material.opacity=.45+Math.sin(t*3+i)*.18);lights.forEach((l,i)=>l.intensity=1.2+Math.sin(t*6+i)*.25);rune.rotation.z=t*.3};
  g.visible=false;scene.add(g);MAPS.foso=m;
  addProps(m,[['jarron',c0-6,c0],['jarron',c0+6,c0],['barril',c0,c0-6],['barril',c0,c0+6]]);})();
// ---------- ESCENARIOS NUEVOS Y MEJORADOS: muros a medio hacer, cuadros, sacos, tablas y una construcción de dos pisos ----------
Object.assign(PROP_KIND,{muro:{r:.5,h:1.5,hp:30,col:0xa8553a},muroPiedra:{r:.5,h:1.3,hp:38,col:0x9a9488},muroYeso:{r:.5,h:2,hp:20,col:0xe8e2d6},
  cuadro:{r:.34,h:1.7,hp:10,col:0x8a5a2a},cuadroPared:{r:.3,h:2.2,hp:8,col:0x8a5a2a},sacos:{r:.45,h:.75,hp:18,col:0xc8bca0},tablas:{r:.5,h:.6,hp:14,col:0xb88a52}});
const brickTex=canvasT(64,64,(c)=>{c.fillStyle='#6a4a3a';c.fillRect(0,0,64,64);for(let r=0;r<8;r++)for(let k=-1;k<5;k++){const x=k*16+(r%2?8:0);c.fillStyle=['#a8553a','#b0603f','#9a4c34','#b86a48'][(r*7+k*3)&3];c.fillRect(x+1,r*8+1,14,6)}},[1,1]);
const stoneWTex=canvasT(64,64,(c)=>{c.fillStyle='#6a665e';c.fillRect(0,0,64,64);for(let r=0;r<4;r++)for(let k=-1;k<4;k++){const x=k*22+(r%2?11:0);c.fillStyle=['#a49e92','#9a9488','#b0aa9e','#8e887c'][(r+k)&3];c.fillRect(x+1,r*16+1,20,14)}});
const plasterTex=canvasT(32,32,(c)=>{c.fillStyle='#e8e2d6';c.fillRect(0,0,32,32);for(let i=0;i<60;i++){c.fillStyle=['#dcd6ca','#f0ebe0','#d6d0c2'][i%3];c.fillRect((Math.random()*32)|0,(Math.random()*32)|0,2,2)}});
// pinturas: paisajes y abstractos hechos a mano en canvas
const PAINT=[0,1,2,3,4,5].map(n=>canvasT(64,48,(c)=>{const pal=[['#1e3a6a','#e8a84a','#3a6a3a'],['#4a1e3a','#ff7a5a','#2a2a4a'],['#2a5a7a','#f0e6c8','#6a8a4a'],['#3a2a1a','#e8c87a','#7a3a2a'],['#0e1a2e','#9fd0ff','#e8e8f0'],['#5a2a5a','#ffd23a','#2a7a6a']][n];
  const gr=c.createLinearGradient(0,0,0,48);gr.addColorStop(0,pal[0]);gr.addColorStop(1,pal[1]);c.fillStyle=gr;c.fillRect(0,0,64,48);
  if(n%2===0){c.fillStyle='#fff3b0';c.beginPath();c.arc(44,14,6,0,7);c.fill();c.fillStyle=pal[2];c.beginPath();c.moveTo(0,48);c.lineTo(0,30);c.lineTo(18,18);c.lineTo(34,32);c.lineTo(50,22);c.lineTo(64,34);c.lineTo(64,48);c.fill()}
  else{for(let i=0;i<7;i++){c.fillStyle=pal[i%3];c.globalAlpha=.7;c.fillRect(Math.random()*50,Math.random()*36,8+Math.random()*18,6+Math.random()*14)}c.globalAlpha=1;c.strokeStyle=pal[2];c.lineWidth=3;c.beginPath();c.arc(32,24,12,0,5);c.stroke()}}));
const frameM=()=>M({color:0x8a5a2a,roughness:.5,metalness:.2});
{const pm0=propMesh;propMesh=function(kind){if(!['muro','muroPiedra','muroYeso','cuadro','cuadroPared','sacos','tablas'].includes(kind))return pm0(kind);const g=new THREE.Group();
  if(kind==='muro'||kind==='muroPiedra'||kind==='muroYeso'){const h=kind==='muroYeso'?1.9+R()*.2:.85+R()*.65,th=kind==='muroYeso'?.16:.3,mat=M({map:kind==='muro'?brickTex:kind==='muroPiedra'?stoneWTex:plasterTex});
    const b=new THREE.Mesh(new THREE.BoxGeometry(1,h,th),mat);b.position.y=h/2;g.add(b);
    // a medio terminar: ladrillos sueltos arriba y uno que otro caído
    if(kind!=='muroYeso'){const n=1+(R()*3|0);for(let i=0;i<n;i++){const k=new THREE.Mesh(new THREE.BoxGeometry(.24,.12,th*.9),mat);k.position.set(-.38+R()*.76,h+.06+(i>1?.12:0),0);g.add(k)}
      if(R()<.6){const k=new THREE.Mesh(new THREE.BoxGeometry(.24,.12,.14),mat);k.position.set((R()-.5)*.8,.06,th/2+.25);k.rotation.y=R()*2;g.add(k)}}
    else{const rail=new THREE.Mesh(new THREE.BoxGeometry(1.02,.06,th+.04),M({color:0xb8b2a6}));rail.position.y=h;g.add(rail);if(R()<.5){const ph=new THREE.Mesh(new THREE.PlaneGeometry(.5,.38),new THREE.MeshStandardMaterial({map:PAINT[(R()*6)|0]}));ph.position.set(0,h*.6,th/2+.01);g.add(ph)}}
    PROP_KIND[kind].h=h;g.userData.h=h}
  else if(kind==='cuadro'){const wood=M({color:0x6a4426});for(const [x,z,rx,rz] of [[-.25,.12,-.12,.12],[.25,.12,-.12,-.12],[0,-.2,.22,0]]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,1.7,5),wood);l.position.set(x,.82,z);l.rotation.set(rx,0,rz);g.add(l)}
    const fr=new THREE.Mesh(new THREE.BoxGeometry(.86,.66,.06),frameM());fr.position.set(0,1.15,.18);fr.rotation.x=-.12;g.add(fr);const pc=new THREE.Mesh(new THREE.PlaneGeometry(.74,.54),new THREE.MeshStandardMaterial({map:PAINT[(R()*6)|0],roughness:.7}));pc.position.set(0,1.15,.215);pc.rotation.x=-.12;g.add(pc)}
  else if(kind==='cuadroPared'){const fr=new THREE.Mesh(new THREE.BoxGeometry(1.05,.8,.06),frameM());fr.position.set(0,1.6,0);g.add(fr);const pc=new THREE.Mesh(new THREE.PlaneGeometry(.92,.67),new THREE.MeshStandardMaterial({map:PAINT[(R()*6)|0],roughness:.7}));pc.position.set(0,1.6,.035);g.add(pc)}
  else if(kind==='sacos'){const sm=M({color:0xc8bca0,roughness:1});for(const [x,y,z,r] of [[-.2,.13,0,.1],[.22,.13,.04,-.1],[0,.36,0,.4]]){const s=new THREE.Mesh(new THREE.BoxGeometry(.5,.24,.34),sm);s.position.set(x,y,z);s.rotation.y=r;s.scale.set(1,1,1);g.add(s);
      const lb=new THREE.Mesh(new THREE.PlaneGeometry(.22,.12),new THREE.MeshStandardMaterial({color:0x3a5a9a}));lb.position.set(x,y,z+.171);lb.rotation.y=r;g.add(lb)}}
  else{const wm=M({color:0xb88a52});for(let i=0;i<5;i++){const pl=new THREE.Mesh(new THREE.BoxGeometry(1.1,.08,.2),wm);pl.position.set((R()-.5)*.1,.05+i*.09,(i%3-1)*.22);pl.rotation.y=(R()-.5)*.15;g.add(pl)}}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}}
// props con giro y altura propios: [tipo, x, z, giro, y]
{const ap0=addProps;addProps=function(m,list){const n0=(m.props||[]).length;ap0(m,list);list.forEach((it,i)=>{const q=m.props[n0+i];if(!q)return;if(it[3]!=null)q.mesh.rotation.y=it[3];if(it[4]!=null){q.y=it[4];q.mesh.position.y=it[4]}if(q.mesh.userData.h)q.h=q.mesh.userData.h})}}
// muro de varios tramos: de (x0,z0) a (x1,z1); "huecos" deja tramos sin hacer (a medio terminar)
function wallRun(kind,x0,z0,x1,z1,gaps=[],y){const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L),a=-Math.atan2(z1-z0,x1-x0),out=[];for(let i=0;i<n;i++){if(gaps.includes(i))continue;const t=(i+.5)/n;out.push([kind,x0+(x1-x0)*t,z0+(z1-z0)*t,a,y])}return out}
// detalles del piso: grietas, manchas y hierbitas (sólo dibujo)
const T_crackDec=canvasT(64,64,(c)=>{c.strokeStyle='rgba(30,26,22,.75)';c.lineWidth=1.4;for(let k=0;k<5;k++){let x=32,y=32,a=k*1.25+Math.random();c.beginPath();c.moveTo(x,y);for(let s=0;s<6;s++){a+=(Math.random()-.5)*.9;x+=Math.cos(a)*5;y+=Math.sin(a)*5;c.lineTo(x,y)}c.stroke()}});
function floorDecor(g,ground,cx,cz,rad,n,cols){const mats=[new THREE.MeshBasicMaterial({map:T_crackDec,transparent:true,depthWrite:false,opacity:.32}),new THREE.MeshBasicMaterial({color:0x1a140e,transparent:true,depthWrite:false,opacity:.14})];
  for(let i=0;i<n;i++){const a=R()*6.28,r=R()*rad,x=cx+Math.cos(a)*r,z=cz+Math.sin(a)*r,y=ground(x,z);if(y==null)continue;const k=i%3===2?1:0,s=k?.6+R()*1.2:.7+R()*.9;
    const d=new THREE.Mesh(k?new THREE.CircleGeometry(.5,14):new THREE.PlaneGeometry(1,1),mats[k]);d.rotation.set(-Math.PI/2,0,R()*6.28);d.scale.setScalar(s);d.position.set(x,y+.013+i*.0002,z);g.add(d);
    if(cols&&i%4===0){const tf=new THREE.Mesh(new THREE.ConeGeometry(.06,.18,4),M({color:cols}));tf.position.set(x+.3,y+.09,z+.2);g.add(tf)}}}
// ---------- LA OBRA: construcción de dos pisos con escaleras, muros a medio levantar, sacos y tablas ----------
(function(){const W=28,D=22,g=new THREE.Group(),m={id:'obra',name:'La Obra en Construcción',desc:'Edificio de dos pisos sin terminar: sube por la escalera, rompe muros a medio levantar, sacos y tablas.',W,D,group:g,floats:[]};
  const TOP=2.6,X0=15,X1=25,Z0=3,Z1=11;
  const pillar=(x,z)=>(x===X0||x===X1-1||x===20)&&(z===Z0||z===Z1-1);
  m.H=gridArr(W,D,(x,z)=>{if(x===0||z===0||x===W-1||z===D-1)return 1.2;if(pillar(x,z))return TOP;
    if((x===22||x===23)&&z>=Z1&&z<=Z1+5)return Math.round((TOP-(z-Z1)*.45)*100)/100;return 0});m.PH=gridArr(W,D,0);
  const conc=canvasT(32,32,(c)=>{c.fillStyle='#8e8a84';c.fillRect(0,0,32,32);for(let i=0;i<90;i++){c.fillStyle=['#86827c','#9a968f','#7e7a74','#a29e96'][i%4];c.fillRect((Math.random()*32)|0,(Math.random()*32)|0,2,2)}c.strokeStyle='rgba(60,56,52,.4)';c.strokeRect(.5,.5,31,31)});conc.magFilter=THREE.NearestFilter;
  const mTop=M({map:conc}),mConc=M({map:conc,color:0xb0aca4}),mFence=M({color:0x6a6e76,metalness:.4,roughness:.5});
  buildColumns(m,g,{mats:{floor:[mSide,mSide,mTop,mSide,mSide,mSide],wall:[mConc,mConc,mTop,mConc,mConc,mConc],rock:mRock},kind:(x,z,yb)=>yb+.5<=-1?'rock':m.H[x][z]>=.4?'wall':'floor',bottom:()=>-2.5});
  // losa del segundo piso (se camina encima y por debajo)
  m.floats=[{x0:X0,x1:X1,z0:Z0,z1:Z1,top:TOP,main:true}];
  const slabM=mConc.clone(),slab=new THREE.Mesh(new THREE.BoxGeometry(X1-X0,.28,Z1-Z0),slabM);slab.position.set((X0+X1)/2,TOP-.14,(Z0+Z1)/2);slab.castShadow=true;slab.receiveShadow=true;g.add(slab);
  const slabTop=new THREE.Mesh(new THREE.PlaneGeometry(X1-X0,Z1-Z0),M({map:canvasT(32,32,(c)=>{c.fillStyle='#9a968e';c.fillRect(0,0,32,32);for(let i=0;i<70;i++){c.fillStyle=['#8e8a82','#a6a29a'][i%2];c.fillRect((Math.random()*32)|0,(Math.random()*32)|0,2,2)}},[X1-X0,Z1-Z0])}));
  slabTop.rotation.x=-Math.PI/2;slabTop.position.set((X0+X1)/2,TOP+.005,(Z0+Z1)/2);slabTop.receiveShadow=true;g.add(slabTop);
  {const F=m.floats[0],dm=()=>new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({transparent:true}));F.mats=[slabM,slabTop.material];F.mesh=[slab,slabTop,dm(),dm()]}
  // varillas saliendo de las columnas, barandal de tubo en la orilla y andamio al costado
  const reb=M({color:0x7a3a22,metalness:.5,roughness:.6});for(let x=0;x<W;x++)for(let z=0;z<D;z++)if(pillar(x,z))for(const [ox,oz] of [[.3,.3],[.7,.3],[.3,.7],[.7,.7]]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.9,4),reb);r.position.set(x+ox,TOP+.45,z+oz);r.rotation.z=(R()-.5)*.3;g.add(r)}
  const tube=(x0,y0,z0,x1,y1,z1,mat)=>{const a=new THREE.Vector3(x0,y0,z0),b=new THREE.Vector3(x1,y1,z1),L=a.distanceTo(b),t=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,L,6),mat||mFence);t.position.copy(a).add(b).multiplyScalar(.5);t.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());g.add(t)};
  tube(X0,TOP+.9,Z0,X1,TOP+.9,Z0);tube(X0,TOP+.9,Z0,X0,TOP+.9,Z1);tube(X1,TOP+.9,Z0,X1,TOP+.9,Z1);tube(X0,TOP+.9,Z1,21.9,TOP+.9,Z1);
  for(const [x,z] of [[X0,Z0],[X1,Z0],[X0,Z1],[X1,Z1],[21.9,Z1]])tube(x,TOP,z,x,TOP+.9,z);
  const scaf=M({color:0xd8a030,metalness:.5,roughness:.5});for(const z of [Z0+1,Z0+4,Z0+7])for(const x of [X1+.6,X1+1.6])tube(x,0,z,x,4.4,z,scaf);for(const y of [1.4,2.9,4.3])for(const x of [X1+.6,X1+1.6])tube(x,y,Z0+1,x,y,Z0+7,scaf);
  for(const y of [1.4,2.9,4.3]){const pl=new THREE.Mesh(new THREE.BoxGeometry(1.1,.06,6.2),M({color:0x9a7448}));pl.position.set(X1+1.1,y+.04,Z0+4);g.add(pl)}
  // malla de obra alrededor y grúa al fondo
  const net=new THREE.MeshStandardMaterial({color:0xff8a2a,transparent:true,opacity:.55,side:THREE.DoubleSide});for(const [x,z,ry,w] of [[W/2,.5,0,W],[W/2,D-.5,0,W],[.5,D/2,Math.PI/2,D],[W-.5,D/2,Math.PI/2,D]]){const n=new THREE.Mesh(new THREE.PlaneGeometry(w,.9),net);n.position.set(x,1.2+.45,z);n.rotation.y=ry;g.add(n)}
  const crM=M({color:0xe8b020,metalness:.4,roughness:.5});const mast=new THREE.Mesh(new THREE.BoxGeometry(.8,16,.8),crM);mast.position.set(-3,6,-3);g.add(mast);const jib=new THREE.Mesh(new THREE.BoxGeometry(18,.6,.6),crM);jib.position.set(4,14,-3);g.add(jib);
  const hook=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,6,4),mFence);hook.position.set(9,11,-3);g.add(hook);const lit=[plight(g,0xffd080,1.3,16,X0+2,TOP-.6,Z0+4),plight(g,0xffe0a0,1.1,30,8,8,14)];
  plight(g,0xffcf9a,.8,40,W/2,12,D/2);starfield(g,W/2,D/2,250,0xffd8b0);floorDecor(g,(x,z)=>m.H[Math.floor(x)]&&m.H[Math.floor(x)][Math.floor(z)]===0?0:null,W/2-3,D/2,9,26,0x5a7a3a);
  m.spawn=[{x:6,z:D/2+1,col:'#ff6a5a'},{x:13,z:D/2+3,col:'#5aa8ff'}];m.center=new THREE.Vector3(W/2,.5,D/2);m.preview={x:W/2,z:D/2+3};m.ground=gridGround(m);
  m.update=(dt,t)=>{lit[0].intensity=1.2+Math.sin(t*13)*.08;hook.rotation.z=Math.sin(t*.7)*.05};
  g.visible=false;scene.add(g);MAPS.obra=m;
  addProps(m,[...wallRun('muro',3,4,9,4,[2]),...wallRun('muro',3,4,3,9,[3]),...wallRun('muro',X0+1,Z1-.6,X0+5,Z1-.6,[1]),
    ...wallRun('muro',X0+1.5,Z0+2.5,X0+5.5,Z0+2.5,[1,3],TOP),...wallRun('muro',X1-1,Z0+1,X1-1,Z0+5,[2],TOP),
    ['sacos',6,15],['sacos',7,15.6],['sacos',X0+7,Z0+5,0,TOP],['tablas',10,17,.4],['tablas',X0+3,Z0+6,1.2,TOP],['barril',4.5,17],['barril',11,6],['caja',X0+2,Z0+1.5],['caja',X0+3,Z0+1.3],['caja',X0+7.5,Z0+1.5,0,TOP]]);})();
// ---------- LA GALERÍA ABANDONADA: museo con cuadros en las paredes y en caballetes, mamparas de yeso y estatuas ----------
(function(){const W=24,D=20,g=new THREE.Group(),m={id:'galeria',name:'La Galería Abandonada',desc:'Museo en ruinas: cuadros colgados y en caballetes, mamparas de yeso y estatuas; todo se rompe.',W,D,group:g,floats:[]};
  m.H=gridArr(W,D,(x,z)=>x===0||z===0||x===W-1||z===D-1?3.2:0);m.PH=gridArr(W,D,0);
  const marble=canvasT(32,32,(c)=>{for(let y=0;y<2;y++)for(let x=0;x<2;x++){c.fillStyle=(x+y)%2?'#2a2a30':'#e8e4dc';c.fillRect(x*16,y*16,16,16)}c.strokeStyle='rgba(120,120,130,.35)';c.beginPath();c.moveTo(0,8);c.bezierCurveTo(10,2,20,20,32,10);c.stroke()});marble.magFilter=THREE.NearestFilter;
  const mTop=M({map:marble,roughness:.35,metalness:.1}),mWall=M({map:plasterTex,color:0xc8b8a8}),mWallTop=M({color:0x8a6a4a});
  buildColumns(m,g,{mats:{floor:[mSide,mSide,mTop,mSide,mSide,mSide],wall:[mWall,mWall,mWallTop,mWall,mWall,mWall],rock:mRock},kind:(x,z,yb)=>yb+.5<=-1?'rock':m.H[x][z]>=1?'wall':'floor',bottom:()=>-2});
  // alfombra, cordones de terciopelo y candelabro
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(4,D-5),M({color:0x4a0a14,roughness:1}));rug.rotation.x=-Math.PI/2;rug.position.set(W/2,.012,D/2);g.add(rug);
  const gold=M({color:0xd8b04a,metalness:.7,roughness:.3}),vel=M({color:0x8a1a2a});
  for(const x of [W/2-2.6,W/2+2.6])for(let z=4;z<=D-4;z+=3){const post=new THREE.Mesh(new THREE.CylinderGeometry(.05,.09,.9,8),gold);post.position.set(x,.45,z);g.add(post);if(z+3<=D-4){const rp=new THREE.Mesh(new THREE.TorusGeometry(1.5,.03,5,16,Math.PI),vel);rp.position.set(x,.85,z+1.5);rp.rotation.set(Math.PI,Math.PI/2,0);rp.scale.set(1,.25,1);g.add(rp)}}
  const chand=new THREE.Group();chand.position.set(W/2,5.2,D/2);g.add(chand);const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.05,6,24),gold);ring.rotation.x=Math.PI/2;chand.add(ring);
  for(let i=0;i<8;i++){const a=i/8*6.28,f=new THREE.Sprite(new THREE.SpriteMaterial({map:T_flame,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));f.center.set(.5,0);f.position.set(Math.cos(a),.05,Math.sin(a));f.scale.set(.18,.3,1);chand.add(f)}
  const chL=plight(g,0xffd8a0,1.6,22,W/2,4.6,D/2);plight(g,0xbfd0ff,.5,40,W/2,12,D/2);starfield(g,W/2,D/2,200,0xd8e0ff);floorDecor(g,(x,z)=>m.H[Math.floor(x)]&&m.H[Math.floor(x)][Math.floor(z)]===0?0:null,W/2,D/2,8,18);
  m.spawn=[{x:W/2-6,z:D/2,col:'#ff6a5a'},{x:W/2+6,z:D/2,col:'#5aa8ff'}];m.center=new THREE.Vector3(W/2,.5,D/2);m.preview={x:W/2,z:D/2+3};m.ground=gridGround(m);
  m.update=(dt,t)=>{chL.intensity=1.5+Math.sin(t*7)*.1;chand.rotation.y=Math.sin(t*.4)*.06};
  g.visible=false;scene.add(g);MAPS.galeria=m;
  const wallP=[];for(let x=3;x<W-2;x+=3.4){wallP.push(['cuadroPared',x,1.25,0],['cuadroPared',x,D-1.25,Math.PI])}for(let z=4;z<D-3;z+=3.6){wallP.push(['cuadroPared',1.25,z,Math.PI/2],['cuadroPared',W-1.25,z,-Math.PI/2])}
  addProps(m,[...wallP,['cuadro',5,6,.6],['cuadro',5,D-6,2.5],['cuadro',W-5,6,-.6],['cuadro',W-5,D-6,-2.5],['estatua',W/2,3],['estatua',W/2,D-3],
    ...wallRun('muroYeso',7,8.5,7,11.5),...wallRun('muroYeso',W-7,8.5,W-7,11.5,[1]),['jarron',3,3],['jarron',W-3,3],['jarron',3,D-3],['jarron',W-3,D-3]]);})();
// ---------- mejoras a los escenarios que ya existían: ruinas, muros a medio hacer, cuadros y grietas en el piso ----------
{const P=MAPS.plaza,c=13;addProps(P,[...wallRun('muroPiedra',c-9.6,c-2,c-9.6,c+2,[1]),...wallRun('muroPiedra',c+9.6,c-2,c+9.6,c+2,[2]),['tablas',c+4,c-6.5,.8],['sacos',c-4,c+6.5]]);floorDecor(P.group,P.ground,c,c,10,16,0x5a7a3a);
 const T=MAPS.patio,W=26,D=22;addProps(T,[...wallRun('muro',8,D-6,13,D-6,[2]),...wallRun('muro',W-8,6,W-8,10,[1]),['sacos',9,D-4.5],['tablas',W-6,8,1.4],
   ['cuadroPared',6,1.25,0],['cuadroPared',W-6,1.25,0],['cuadroPared',1.25,D/2,Math.PI/2],['cuadroPared',W-1.25,D/2,-Math.PI/2]]);floorDecor(T.group,T.ground,W/2,D/2,10,16,0x5a7a3a);
 const C=MAPS.coliseo;addProps(C,[...wallRun('muroPiedra',7,13,9,15,[]),...wallRun('muroPiedra',14,7,16,9,[1])]);floorDecor(C.group,C.ground,11,11,7,12);
 if(MAPS.foso)floorDecor(MAPS.foso.group,MAPS.foso.ground,13,13,10,14)}

// ---------- ESCENARIOS DE CADA PELEADOR: el Templo de la Montaña (monje) y el Claro del Bosque (arquero) ----------
Object.assign(PROP_KIND,{biombo:{r:.5,h:1.7,hp:12,col:0xf0e6d0},faro:{r:.3,h:1.3,hp:30,col:0x9a948a},arbol:{r:.45,h:3.4,hp:60,col:0x6a4a2a},roca:{r:.5,h:.8,hp:45,col:0x7a7670},tronco:{r:.55,h:.5,hp:24,col:0x7a5432}});
{const pm1=propMesh;propMesh=function(kind){if(!['biombo','faro','arbol','roca','tronco'].includes(kind))return pm1(kind);const g=new THREE.Group();
  if(kind==='biombo'){const wood=M({color:0x5a2e1a}),paper=M({map:canvasT(32,32,(c)=>{c.fillStyle='#f0e6d0';c.fillRect(0,0,32,32);c.strokeStyle='#5a2e1a';c.lineWidth=1.5;for(let i=0;i<=32;i+=8){c.beginPath();c.moveTo(i,0);c.lineTo(i,32);c.moveTo(0,i);c.lineTo(32,i);c.stroke()}c.fillStyle='rgba(200,60,80,.6)';c.beginPath();c.arc(22,10,4,0,7);c.fill()}),roughness:1,side:THREE.DoubleSide});
    for(let i=0;i<3;i++){const pn=new THREE.Mesh(new THREE.BoxGeometry(.34,1.55,.03),paper);pn.position.set((i-1)*.34,.85,i===1?.06:0);pn.rotation.y=i===1?0:(i?-.35:.35);g.add(pn);const fr=new THREE.Mesh(new THREE.BoxGeometry(.36,.05,.05),wood);fr.position.set((i-1)*.34,1.64,pn.position.z);g.add(fr)}}
  else if(kind==='faro'){const st=M({color:0x9a948a,roughness:1});const base=new THREE.Mesh(new THREE.CylinderGeometry(.26,.3,.25,6),st);base.position.y=.12;g.add(base);const col=new THREE.Mesh(new THREE.CylinderGeometry(.1,.12,.55,6),st);col.position.y=.52;g.add(col);
    const box=new THREE.Mesh(new THREE.BoxGeometry(.36,.3,.36),st);box.position.y=.95;g.add(box);const glow=new THREE.Mesh(new THREE.BoxGeometry(.24,.2,.37),new THREE.MeshBasicMaterial({color:0xffc070}));glow.position.y=.95;g.add(glow);
    const roof=new THREE.Mesh(new THREE.ConeGeometry(.36,.28,4),st);roof.position.y=1.24;roof.rotation.y=Math.PI/4;g.add(roof)}
  else if(kind==='arbol'){const tr=new THREE.Mesh(new THREE.CylinderGeometry(.16,.26,2,7),M({color:0x5a3a22,roughness:1}));tr.position.y=1;g.add(tr);const lf=M({color:0x3a6a2e,roughness:1});
    for(const [y,s] of [[2.2,1],[2.8,.8],[3.3,.55]]){const c=new THREE.Mesh(new THREE.ConeGeometry(.95*s,1.1,8),lf);c.position.y=y;g.add(c)}}
  else if(kind==='roca'){const r=new THREE.Mesh(new THREE.DodecahedronGeometry(.45,0),M({color:0x7a7670,roughness:1}));r.scale.set(1.2,.8,1);r.position.y=.32;r.rotation.set(R(),R(),R());g.add(r);const moss=new THREE.Mesh(new THREE.SphereGeometry(.22,6,4),M({color:0x4a7a3a}));moss.scale.set(1.4,.4,1.1);moss.position.set(.05,.62,0);g.add(moss)}
  else{const lg=new THREE.Mesh(new THREE.CylinderGeometry(.22,.24,1.2,8),M({color:0x7a5432,roughness:1}));lg.rotation.z=Math.PI/2;lg.position.y=.23;g.add(lg);const ring=new THREE.Mesh(new THREE.CircleGeometry(.21,10),M({color:0xc8a070}));ring.position.set(.61,.23,0);ring.rotation.y=Math.PI/2;g.add(ring)}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}}
// el Templo de la Montaña: dojo de tatami entre pilares rojos, faroles de piedra, biombos y cerezos
(function(){const W=24,D=20,g=new THREE.Group(),m={id:'templo',name:'El Templo de la Montaña',desc:'Dojo de tatami entre pilares rojos, faroles y biombos; cerezos y montañas alrededor. Casa del monje.',W,D,group:g,floats:[]};
  const pil=(x,z)=>(x===6||x===W-7)&&(z===5||z===D-6);
  m.H=gridArr(W,D,(x,z)=>x===0||z===0||x===W-1||z===D-1?1.1:pil(x,z)?3.2:0);m.PH=gridArr(W,D,0);
  const tatami=canvasT(32,64,(c)=>{c.fillStyle='#c8b878';c.fillRect(0,0,32,64);for(let y=0;y<64;y+=2){c.fillStyle=y%4?'#bfae6e':'#d0c084';c.fillRect(0,y,32,1)}c.fillStyle='#3a5a3a';c.fillRect(0,0,32,2);c.fillRect(0,62,32,2)});tatami.magFilter=THREE.NearestFilter;
  const mTop=M({map:tatami,roughness:1}),wood=M({color:0x8a2a1e,roughness:.7}),woodTop=M({color:0x4a1a10}),fence=M({color:0x6a4a32,roughness:1});
  buildColumns(m,g,{mats:{floor:[mSide,mSide,mTop,mSide,mSide,mSide],wall:[fence,fence,woodTop,fence,fence,fence],pil:[wood,wood,woodTop,wood,wood,wood],rock:mRock},kind:(x,z,yb)=>yb+.5<=-1?'rock':pil(x,z)?'pil':m.H[x][z]>=1?'wall':'floor',bottom:()=>-2.5});
  // vigas entre pilares, campana, torii y cerezos afuera, montañas al fondo
  for(const z of [5.5,D-5.5]){const b=new THREE.Mesh(new THREE.BoxGeometry(W-12,.3,.35),wood);b.position.set(W/2,3.3,z);g.add(b)}
  const bell=new THREE.Mesh(new THREE.CylinderGeometry(.35,.55,.9,12,1,true),M({color:0x8a6a3a,metalness:.7,roughness:.4,side:THREE.DoubleSide}));bell.position.set(W/2,2.6,5.5);g.add(bell);
  const tor=new THREE.Group();tor.position.set(W/2,0,-3);for(const x of [-2.2,2.2]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.22,.26,5,8),wood);p.position.set(x,2.5,0);tor.add(p)}
  for(const [y,w] of [[4.6,6.2],[5.2,7]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,.35,.4),y>5?woodTop:wood);b.position.y=y;tor.add(b)}g.add(tor);
  const pink=M({color:0xf4a8c0,roughness:1}),trunk=M({color:0x4a2e22});for(const [x,z] of [[-2,4],[-2.5,D-6],[W+1.5,3],[4,-2.5],[W-5,-2.5],[-3,D/2]]){const t=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,2.4,7),trunk);t.position.set(x,1.2,z);g.add(t);for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.8+R()*.4,8,6),pink);b.position.set(x+(R()-.5)*1.6,2.6+R()*.8,z+(R()-.5)*1.6);g.add(b)}}
  const mtn=M({color:0x3a4a6a,roughness:1});for(let i=0;i<6;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(5+R()*4,8+R()*6,5),mtn);c.position.set(-8+i*8,-2,-16-R()*4);g.add(c);const cap=new THREE.Mesh(new THREE.ConeGeometry(1.6,2.2,5),M({color:0xe8eef6}));cap.position.set(c.position.x,c.position.y+c.geometry.parameters.height/2-1,c.position.z);g.add(cap)}
  // pétalos que caen
  const pg=new THREE.BufferGeometry(),N=140,pa=new Float32Array(N*3);for(let i=0;i<N;i++){pa[i*3]=R()*W;pa[i*3+1]=R()*7;pa[i*3+2]=R()*D}pg.setAttribute('position',new THREE.BufferAttribute(pa,3));
  const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xffb6cc,size:.12,transparent:true,opacity:.9,depthWrite:false}));g.add(pts);
  const lit=[plight(g,0xffc070,1.1,14,7,1.5,D/2),plight(g,0xffc070,1.1,14,W-7,1.5,D/2)];plight(g,0xffe0f0,.7,40,W/2,12,D/2);starfield(g,W/2,D/2,220,0xffe0f0);
  m.spawn=[{x:W/2-6,z:D/2,col:'#ff6a5a'},{x:W/2+6,z:D/2,col:'#5aa8ff'}];m.center=new THREE.Vector3(W/2,.5,D/2);m.preview={x:W/2,z:D/2+3};m.ground=gridGround(m);
  m.update=(dt,t)=>{const a=pg.attributes.position.array;for(let i=0;i<N;i++){a[i*3+1]-=dt*.6;a[i*3]+=Math.sin(t+i)*dt*.3;if(a[i*3+1]<0){a[i*3+1]=7;a[i*3]=R()*W;a[i*3+2]=R()*D}}pg.attributes.position.needsUpdate=true;bell.rotation.z=Math.sin(t*.8)*.06;lit.forEach((l,i)=>l.intensity=1+Math.sin(t*5+i*2)*.08)};
  g.visible=false;scene.add(g);MAPS.templo=m;
  addProps(m,[['faro',3,3],['faro',W-3,3],['faro',3,D-3],['faro',W-3,D-3],['biombo',W/2-3,3.2,0],['biombo',W/2+3,3.2,0],['biombo',W/2-3,D-3.2,Math.PI],['biombo',W/2+3,D-3.2,Math.PI],['jarron',2.5,D/2],['jarron',W-2.5,D/2],['barril',4,D/2+3],['barril',W-4,D/2-3]]);})();
// el Claro del Bosque: pasto, árboles que se pueden tumbar, rocas, troncos y luciérnagas
(function(){const W=26,D=22,g=new THREE.Group(),m={id:'bosque',name:'El Claro del Bosque',desc:'Claro entre pinos: árboles, rocas y troncos para cubrirse y disparar. Casa del arquero.',W,D,group:g,floats:[]};
  m.H=gridArr(W,D,(x,z)=>{if(x===0||z===0||x===W-1||z===D-1)return 1.4;const dx=x-W/2,dz=z-D/2;return (dx*dx/40+dz*dz/30<1&&dx>3&&dz<-1)?.5:0});m.PH=gridArr(W,D,0);
  const grass=canvasT(32,32,(c)=>{c.fillStyle='#4a7a3a';c.fillRect(0,0,32,32);for(let i=0;i<120;i++){c.fillStyle=['#3e6a30','#5a8a44','#6a9a4a','#45733a'][i%4];c.fillRect((Math.random()*32)|0,(Math.random()*32)|0,1,2)}});grass.magFilter=THREE.NearestFilter;
  const mTop=M({map:grass,roughness:1}),dirt=M({color:0x6a4a2e,roughness:1}),cliff=M({color:0x6a665e,roughness:1}),cliffTop=M({map:grass,roughness:1});
  buildColumns(m,g,{mats:{floor:[dirt,dirt,mTop,dirt,dirt,dirt],wall:[cliff,cliff,cliffTop,cliff,cliff,cliff],rock:mRock},kind:(x,z,yb)=>yb+.5<=-1?'rock':m.H[x][z]>=1?'wall':'floor',bottom:()=>-2.5});
  // pinos alrededor, arroyo y luciérnagas
  const lf=M({color:0x2e5a28,roughness:1}),tr=M({color:0x4a3220});for(let i=0;i<26;i++){const a=i/26*6.28,r=1+R()*.15,x=W/2+Math.cos(a)*(W/2+2)*r,z=D/2+Math.sin(a)*(D/2+2)*r,s=1+R()*.8;if(Math.cos(a)>-.35&&Math.sin(a)>-.35)continue;
    const t=new THREE.Mesh(new THREE.CylinderGeometry(.2*s,.3*s,2*s,6),tr);t.position.set(x,s,z);g.add(t);for(const [y,k] of [[2.2,1],[3,.75],[3.7,.5]]){const c=new THREE.Mesh(new THREE.ConeGeometry(1.2*k*s,1.4*s,7),lf);c.position.set(x,y*s,z);g.add(c)}}
  const river=new THREE.Mesh(new THREE.PlaneGeometry(3,D+10),new THREE.MeshStandardMaterial({color:0x3a7ab8,roughness:.2,metalness:.3,transparent:true,opacity:.8}));river.rotation.x=-Math.PI/2;river.position.set(-3,.05,D/2);g.add(river);
  const fg=new THREE.BufferGeometry(),N=60,fa=new Float32Array(N*3);for(let i=0;i<N;i++){fa[i*3]=R()*W;fa[i*3+1]=.5+R()*2.5;fa[i*3+2]=R()*D}fg.setAttribute('position',new THREE.BufferAttribute(fa,3));
  const ff=new THREE.Points(fg,new THREE.PointsMaterial({color:0xd8ff7a,size:.14,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));g.add(ff);
  plight(g,0xbfd8ff,.8,44,W/2,13,D/2);plight(g,0xd8ff9a,.6,14,W/2,2,D/2);starfield(g,W/2,D/2,300,0xd8e8ff);floorDecor(g,(x,z)=>m.H[Math.floor(x)]&&m.H[Math.floor(x)][Math.floor(z)]===0?0:null,W/2,D/2,10,20,0x6a9a4a);
  m.spawn=[{x:W/2-7,z:D/2+2,col:'#ff6a5a'},{x:W/2+5,z:D/2+3,col:'#5aa8ff'}];m.center=new THREE.Vector3(W/2,.5,D/2);m.preview={x:W/2,z:D/2+3};m.ground=gridGround(m);
  m.update=(dt,t)=>{const a=fg.attributes.position.array;for(let i=0;i<N;i++){a[i*3]+=Math.sin(t*.7+i)*dt*.4;a[i*3+1]+=Math.cos(t*.9+i*1.3)*dt*.25;a[i*3+2]+=Math.cos(t*.6+i)*dt*.4}fg.attributes.position.needsUpdate=true;ff.material.opacity=.6+Math.sin(t*3)*.3;river.material.color.setHSL(.58,.5,.45+Math.sin(t)*.02)};
  g.visible=false;scene.add(g);MAPS.bosque=m;
  addProps(m,[['arbol',6,5],['arbol',W-6,D-5],['arbol',8,D-6],['arbol',W-9,6],['roca',W/2-2,4],['roca',W/2+3,D-4],['roca',4,D/2],['tronco',W/2,7,.4],['tronco',W/2-4,D-7,1.2],['tronco',W-4,D/2,2],['barril',3,4],['caja',W-3,D-3]]);})();
// ---------- cada profesión tiene su escenario (su "casa") ----------
const CLS_HOME={novato:'plaza',caballero:'coliseo',paladin:'patio',mago:'cripta',sabio:'galeria',asesino:'bodega',mercante:'obra',pistolero:'tren',monje:'templo',arquero:'bosque'};
for(const [c,id] of Object.entries(CLS_HOME))if(MAPS[id])(MAPS[id].homeOf=MAPS[id].homeOf||[]).push(c);

// ---------- EL MERCADO (casa del mercante) y LA ALDEA OCULTA (casa del ninja) ----------
Object.assign(PROP_KIND,{fuente:{r:1.15,h:1.5,hp:90,col:0xd8c8b0},puesto:{r:.85,h:2.3,hp:40,col:0xb8863a},canasta:{r:.32,h:.5,hp:8,col:0xc8a060},carreta:{r:.8,h:1.2,hp:34,col:0x8a5a32},bambu:{r:.35,h:3.2,hp:16,col:0x7aa84a},farolRojo:{r:.25,h:1.6,hp:10,col:0xd8402a}});
{const pm2=propMesh;propMesh=function(kind){if(kind==='fuente'){const g=new THREE.Group(),st=M({color:0xd8c8b0,roughness:1});const bowl=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.15,.5,18),st);bowl.position.y=.25;g.add(bowl);
    const w=new THREE.Mesh(new THREE.CircleGeometry(.95,18),new THREE.MeshStandardMaterial({color:0x4aa8e8,roughness:.1,metalness:.3}));w.rotation.x=-Math.PI/2;w.position.y=.48;g.add(w);const c=new THREE.Mesh(new THREE.CylinderGeometry(.14,.2,1.1,8),st);c.position.y=1;g.add(c);
    const top=new THREE.Mesh(new THREE.CylinderGeometry(.45,.3,.15,12),st);top.position.y=1.5;g.add(top);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}if(!['puesto','canasta','carreta','bambu','farolRojo'].includes(kind))return pm2(kind);const g=new THREE.Group(),wood=M({color:0x7a5232,roughness:1});
  const fruit=(par,x,y,z,n)=>{const cols=[0xff4a2a,0xffb02a,0x7ad83a,0xffe04a,0xb02aff,0xff7a9a];for(let i=0;i<n;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.08+R()*.04,8,6),M({color:cols[(R()*cols.length)|0],roughness:.6}));f.position.set(x+(R()-.5)*.5,y+R()*.08,z+(R()-.5)*.3);par.add(f)}};
  if(kind==='puesto'){const st=[0xd8402a,0x2a8ad8,0x3aa84a,0xe8a02a][(R()*4)|0];
    for(const [x,z] of [[-.75,-.45],[.75,-.45],[-.75,.45],[.75,.45]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,2.1,6),wood);p.position.set(x,1.05,z);g.add(p)}
    const cnt=new THREE.Mesh(new THREE.BoxGeometry(1.6,.7,.8),wood);cnt.position.y=.35;g.add(cnt);fruit(g,0,.75,0,14);
    const aw=canvasT(32,8,(c)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#f4ead8':'#'+st.toString(16).padStart(6,'0');c.fillRect(i*4,0,4,8)}});
    const roof=new THREE.Mesh(new THREE.BoxGeometry(1.8,.05,1.2),M({map:aw,roughness:1}));roof.position.set(0,2.15,.1);roof.rotation.x=.18;g.add(roof);
    for(let i=0;i<6;i++){const fl=new THREE.Mesh(new THREE.ConeGeometry(.08,.16,3),M({color:i%2?0xf4ead8:st}));fl.position.set(-.75+i*.3,1.98,.72);fl.rotation.x=Math.PI;g.add(fl)}}
  else if(kind==='canasta'){const b=new THREE.Mesh(new THREE.CylinderGeometry(.3,.22,.32,10,1,true),M({color:0xc8a060,roughness:1,side:THREE.DoubleSide}));b.position.y=.16;g.add(b);fruit(g,0,.3,0,7)}
  else if(kind==='carreta'){const bed=new THREE.Mesh(new THREE.BoxGeometry(1.5,.12,.9),wood);bed.position.y=.55;g.add(bed);for(const z of [-.45,.45]){const s=new THREE.Mesh(new THREE.BoxGeometry(1.5,.35,.06),wood);s.position.set(0,.75,z);g.add(s)}
    for(const z of [-.5,.5]){const w=new THREE.Mesh(new THREE.TorusGeometry(.32,.06,6,14),M({color:0x4a3220}));w.position.set(-.2,.34,z);g.add(w)}for(let i=0;i<5;i++){const sk=new THREE.Mesh(new THREE.SphereGeometry(.2,7,5),M({color:0xc8a878,roughness:1}));sk.scale.set(1.3,.8,1);sk.position.set(-.5+i*.25,.78,(R()-.5)*.4);g.add(sk)}
    const h=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1.1,5),wood);h.rotation.z=Math.PI/2+.2;h.position.set(1.2,.6,0);g.add(h)}
  else if(kind==='bambu'){const gm=M({color:0x7aa84a,roughness:.7}),jm=M({color:0x5a8a32});for(let k=0;k<3;k++){const bx=(R()-.5)*.4,bz=(R()-.5)*.4,h=2.4+R()*1.2;
      const c=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,h,7),gm);c.position.set(bx,h/2,bz);g.add(c);for(let y=.5;y<h;y+=.55){const j=new THREE.Mesh(new THREE.TorusGeometry(.07,.015,4,10),jm);j.rotation.x=Math.PI/2;j.position.set(bx,y,bz);g.add(j)}
      for(let i=0;i<3;i++){const lf=new THREE.Mesh(new THREE.ConeGeometry(.06,.5,3),M({color:0x5aa83a}));lf.position.set(bx+.15,h-.2-i*.3,bz);lf.rotation.z=-1.1;g.add(lf)}}}
  else{const pole=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,1.2,6),M({color:0x2a1a12}));pole.position.y=.6;g.add(pole);
    const lan=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshBasicMaterial({color:0xff5a3a}));lan.scale.y=1.3;lan.position.y=1.35;g.add(lan);for(const y of [1.07,1.63]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.05,8),M({color:0x1a1210}));r.position.y=y;g.add(r)}}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}}
// el Mercado: plaza de piedra con puestos de colores, papel picado, carretas y canastas de fruta
(function(){const W=24,D=20,g=new THREE.Group(),m={id:'mercado',name:'El Mercado',desc:'Plaza de puestos de colores con papel picado, carretas y canastas: todo se rompe y vuela fruta. Casa del mercante.',W,D,group:g,floats:[]};
  m.H=gridArr(W,D,(x,z)=>x===0||z===0||x===W-1||z===D-1?1.2:0);m.PH=gridArr(W,D,0);
  const cob=canvasT(32,32,(c)=>{c.fillStyle='#8a7a66';c.fillRect(0,0,32,32);for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=['#c8b49a','#bca88e','#d2bea2','#b49e84'][(x+y*3)%4];c.fillRect(x*8+(y%2)*4+1,y*8+1,6,6)}});cob.magFilter=THREE.NearestFilter;
  const mTop=M({map:cob,roughness:1}),wall=M({color:0xe8c89a,roughness:1}),wallTop=M({color:0xb0603a,roughness:1});
  buildColumns(m,g,{mats:{floor:[mSide,mSide,mTop,mSide,mSide,mSide],wall:[wall,wall,wallTop,wall,wall,wall],rock:mRock},kind:(x,z,yb)=>yb+.5<=-1?'rock':m.H[x][z]>=1?'wall':'floor',bottom:()=>-2.5});
  // fachadas de colores al fondo, papel picado colgando y una fuente
  const cols=[0xe86a4a,0x4ab8e8,0xf4c84a,0x8ad86a,0xe84a9a,0xffffff];for(let i=0;i<6;i++){const h=3+R()*2,b=new THREE.Mesh(new THREE.BoxGeometry(4,h,2),M({color:cols[i],roughness:1}));b.position.set(2+i*4,h/2,-1.5);g.add(b);
    for(const x of [-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(.7,.9,.05),M({color:0x2a3a5a}));w.position.set(2+i*4+x,h-1.2,-.48);g.add(w)}}
  for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(2,3.4,4),M({color:cols[(i+2)%6],roughness:1}));b.position.set(-1.6,1.7,2+i*4);g.add(b)}
  const papel=[];for(let r=0;r<4;r++){const z=3+r*4.5;const line=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,W,4),M({color:0x222222}));line.rotation.z=Math.PI/2;line.position.set(W/2,3.4,z);g.add(line);
    for(let i=0;i<22;i++){const f=new THREE.Mesh(new THREE.PlaneGeometry(.55,.6),new THREE.MeshStandardMaterial({color:cols[(i+r)%5],side:THREE.DoubleSide,roughness:1}));f.position.set(1+i*1.03,3.05-Math.sin(i/21*Math.PI)*.35,z);g.add(f);papel.push(f)}}

  plight(g,0xffe0b0,.9,44,W/2,13,D/2);plight(g,0xffb070,.7,14,W/2,3,D/2);
  m.spawn=[{x:W/2-6,z:D/2+2,col:'#ff6a5a'},{x:W/2+6,z:D/2+2,col:'#5aa8ff'}];m.center=new THREE.Vector3(W/2,.5,D/2);m.preview={x:W/2,z:D/2+3.5};m.ground=gridGround(m);
  m.update=(dt,t)=>{papel.forEach((f,i)=>{f.rotation.x=Math.sin(t*2+i*.7)*.35})};
  g.visible=false;scene.add(g);MAPS.mercado=m;
  addProps(m,[['fuente',W/2,D/2],['puesto',3.5,3.5],['puesto',8,3],['puesto',W-8,3],['puesto',W-3.5,3.5],['puesto',3,D-3.5],['puesto',W-3,D-3.5],['carreta',W/2-4,D-3],['carreta',W/2+4.5,3.6],
    ['canasta',6,6],['canasta',W-6,6.5],['canasta',5,D-6],['canasta',W-5,D-6.5],['sacos',W/2-1,4],['barril',2.5,D/2],['barril',W-2.5,D/2],['caja',W/2+2,D-3]]);})();
// la Aldea Oculta: plataforma de madera en la noche, bambú, faroles rojos y luna llena
(function(){const W=24,D=22,g=new THREE.Group(),m={id:'aldea',name:'La Aldea Oculta',desc:'Noche de luna llena entre bambú y faroles rojos, sobre una plataforma de madera. Casa del ninja.',W,D,group:g,floats:[]};
  const deck=(x,z)=>x>=8&&x<=15&&z>=3&&z<=6;
  m.H=gridArr(W,D,(x,z)=>x===0||z===0||x===W-1||z===D-1?1.1:deck(x,z)?.6:0);m.PH=gridArr(W,D,0);
  const planks=canvasT(32,32,(c)=>{for(let y=0;y<32;y+=4){c.fillStyle=(y/4)%2?'#5a3e2a':'#654630';c.fillRect(0,y,32,4);c.fillStyle='#3a2618';c.fillRect(0,y+3,32,1);c.fillRect(((y*7)%28),y,1,3)}});planks.magFilter=THREE.NearestFilter;
  const mTop=M({map:planks,roughness:1}),fence=M({color:0x2a1e18,roughness:1}),fTop=M({color:0x1a1210});
  buildColumns(m,g,{mats:{floor:[mSide,mSide,mTop,mSide,mSide,mSide],deck:[fence,fence,mTop,fence,fence,fence],wall:[fence,fence,fTop,fence,fence,fence],rock:mRock},kind:(x,z,yb)=>yb+.5<=-1?'rock':m.H[x][z]>=1?'wall':deck(x,z)?'deck':'floor',bottom:()=>-2.5});
  // luna, pagodas, tejados y niebla
  const moonM=new THREE.Mesh(new THREE.CircleGeometry(3.2,32),new THREE.MeshBasicMaterial({color:0xfff4d8,fog:false}));moonM.position.set(W/2-4,14,-14);g.add(moonM);
  const halo=new THREE.Mesh(new THREE.CircleGeometry(5,32),new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.18,depthWrite:false,fog:false}));halo.position.copy(moonM.position).add(new THREE.Vector3(0,0,-.1));g.add(halo);
  const roofM=M({color:0x2a2a3a,roughness:.8}),wallM=M({color:0xe8e0cc,roughness:1}),beam=M({color:0x6a2a1e});
  const pagoda=(x,z,lv,s)=>{for(let i=0;i<lv;i++){const y=i*1.6*s;const b=new THREE.Mesh(new THREE.BoxGeometry(2.2*s*(1-i*.15),1.2*s,2.2*s*(1-i*.15)),wallM);b.position.set(x,y+.6*s,z);g.add(b);
      const r=new THREE.Mesh(new THREE.ConeGeometry(2.4*s*(1-i*.13),.7*s,4),roofM);r.position.set(x,y+1.5*s,z);r.rotation.y=Math.PI/4;g.add(r)}};
  pagoda(4,-4,4,1.2);pagoda(W-3,-5,3,1.1);pagoda(-4,D/2-2,2,1.2);pagoda(-5,D-5,2,1.1);
  for(let i=0;i<7;i++){const h=new THREE.Mesh(new THREE.BoxGeometry(3,1.6,2.5),wallM);h.position.set(-2.5,.8,1+i*3);g.add(h);const r=new THREE.Mesh(new THREE.ConeGeometry(2.3,.9,4),roofM);r.position.set(-2.5,2.05,1+i*3);r.rotation.y=Math.PI/4;r.scale.z=1.2;g.add(r)}
  // dojo en la plataforma: techo sobre pilares
  for(const [x,z] of [[8.3,3.3],[15.7,3.3],[8.3,6.7],[15.7,6.7]]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,2.6,8),beam);p.position.set(x,1.9,z);g.add(p)}
  const dr=new THREE.Mesh(new THREE.ConeGeometry(5.6,1.2,4),roofM);dr.position.set(12,3.8,5);dr.rotation.y=Math.PI/4;dr.scale.set(1.05,1,.55);g.add(dr);
  const lanterns=[];for(let i=0;i<8;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),new THREE.MeshBasicMaterial({color:0xff4a2a}));l.scale.y=1.3;l.position.set(8.6+i*.95,3.05,6.9);g.add(l);lanterns.push(l)}
  const L1=plight(g,0xff6a3a,1.2,12,12,2.6,6),L2=plight(g,0xff6a3a,.9,12,5,1.8,D-4),L3=plight(g,0xff6a3a,.9,12,W-5,1.8,D-4);plight(g,0x8aa8ff,.9,46,W/2-4,14,-6);starfield(g,W/2,D/2,380,0xd8e4ff);
  const leaves=new THREE.BufferGeometry(),N=70,la=new Float32Array(N*3);for(let i=0;i<N;i++){la[i*3]=R()*W;la[i*3+1]=R()*6;la[i*3+2]=R()*D}leaves.setAttribute('position',new THREE.BufferAttribute(la,3));
  g.add(new THREE.Points(leaves,new THREE.PointsMaterial({color:0x9ad86a,size:.1,transparent:true,opacity:.8,depthWrite:false})));
  m.spawn=[{x:W/2-6,z:D/2+3,col:'#ff6a5a'},{x:W/2+6,z:D/2+3,col:'#5aa8ff'}];m.center=new THREE.Vector3(W/2,.5,D/2);m.preview={x:W/2,z:D/2+3};m.ground=gridGround(m);
  m.update=(dt,t)=>{const a=leaves.attributes.position.array;for(let i=0;i<N;i++){a[i*3+1]-=dt*.5;a[i*3]+=Math.sin(t+i)*dt*.6;if(a[i*3+1]<0){a[i*3+1]=6;a[i*3]=R()*W}}leaves.attributes.position.needsUpdate=true;
    lanterns.forEach((l,i)=>l.position.y=3.05+Math.sin(t*1.5+i)*.04);[L1,L2,L3].forEach((l,i)=>l.intensity=1+Math.sin(t*6+i*2)*.12)};
  g.visible=false;scene.add(g);MAPS.aldea=m;
  addProps(m,[['bambu',2.5,D-3],['bambu',4,D-2.5],['bambu',W-2.5,D-3],['bambu',W-4.2,D-2.4],['bambu',2.5,9],['bambu',W-2.5,10],['farolRojo',6,D-5],['farolRojo',W-6,D-5],['farolRojo',3,4],['farolRojo',W-3,4],
    ['faro',7,12],['faro',W-7,12],['biombo',12,D-3,Math.PI],['jarron',9,4.5],['jarron',15,4.5]]);})();
CLS_HOME.mercante='mercado';CLS_HOME.ninja='aldea';
for(const id in MAPS)delete MAPS[id].homeOf;for(const [c,id] of Object.entries(CLS_HOME))if(MAPS[id])(MAPS[id].homeOf=MAPS[id].homeOf||[]).push(c);

// lo de adentro del escenario aguanta menos que antes (los muros de alrededor aguantan muchísimo)
for(const k in PROP_KIND)if(k!=='cofre')PROP_KIND[k].hp=Math.max(4,Math.round(PROP_KIND[k].hp*.6));for(const id in MAPS)for(const q of (MAPS[id].props||[]))if(q.kind!=='cofre'){q.max=PROP_KIND[q.kind].hp;q.hp=q.max}
// cofres y ollas con premios en todos los escenarios
for(const id in MAPS){const mp=MAPS[id];if(!mp.ground||!mp.center||id==='tren')continue;const c=mp.center,g0=mp.ground(c.x,c.z);if(g0==null)continue;const out=[];
  for(let a=0,tries=0;out.length<3&&tries<60;tries++){a+=2.39;const r=3.2+(tries%5)*.9,x=c.x+Math.cos(a)*r,z=c.z+Math.sin(a)*r,g=mp.ground(x,z);if(g==null||Math.abs(g-g0)>.3)continue;
    if((mp.spawn||[]).some(s=>Math.hypot(s.x-x,s.z-z)<2.2)||out.some(o=>Math.hypot(o[1]-x,o[2]-z)<2)||(mp.props||[]).some(o=>Math.hypot(o.x-x,o.z-z)<1.2))continue;out.push([out.length===0?'cofre':'olla',x,z])}
  addProps(mp,out)}
const MAP_ORDER=['plaza','mercado','aldea','patio','obra','galeria','templo','bosque','coliseo','cripta','infierno','ring','bodega','tren','foso'];
function selectMap(id){MAP=MAPS[id]||MAPS.cripta;for(const k in MAPS)MAPS[k].group.visible=(MAPS[k]===MAP);
  floats=MAP.floats;SPAWN[0]={...MAP.spawn[0]};SPAWN[1]={...MAP.spawn[1]};CENTER.copy(MAP.center);
  moon.target.position.copy(CENTER);moon.position.set(CENTER.x-14,24,CENTER.z+10);
  if(typeof camTarget!=='undefined')camTarget.copy(CENTER);const h1=document.querySelector('#title h1');if(h1)h1.textContent=MAP.name.toUpperCase();}
// ruta para la CPU en el laberinto (búsqueda por casillas)
function navStep(p,o){const sx=Math.floor(p.x),sz=Math.floor(p.z),tx=Math.floor(o.x),tz=Math.floor(o.z);
  const ok=(x,z)=>{const g=MAP.ground(x+.5,z+.5);return g!==null&&g<.8};
  const key=(x,z)=>x*64+z,prev=new Map([[key(sx,sz),-1]]),q=[[sx,sz]];
  while(q.length){const [x,z]=q.shift();if(x===tx&&z===tz)break;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,nz=z+dz,k=key(nx,nz);if(!prev.has(k)&&ok(nx,nz)){prev.set(k,key(x,z));q.push([nx,nz])}}}
  let k=key(tx,tz);if(!prev.has(k))return null;let last=k;while(prev.get(k)!==-1&&prev.get(k)!==undefined){last=k;k=prev.get(k);if(k===key(sx,sz))break}
  return {x:Math.floor(last/64)+.5,z:(last%64)+.5}}
