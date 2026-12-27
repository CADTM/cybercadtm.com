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
    for(let yb=b;yb<h-1e-3;yb+=.5){const k=kind(x,z,yb,h);if(!k||!lists[k])continue;const v=.84+R()*.18;lists[k].push([x+.5,yb+.25,z+.5,[v,v*.99,v*.97]])}
    if(bottom&&R()<.45){const len=.8+R()*2;(lists.cone=lists.cone||[]).push([x+.5,b-len/2,z+.5,[.8,.85,.95],1,len,1])}}
  for(const k in mats)if(lists[k].length)instG(BOX,mats[k],lists[k],group);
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
// cofres y ollas con premios en todos los escenarios
for(const id in MAPS){const mp=MAPS[id];if(!mp.ground||!mp.center||id==='tren')continue;const c=mp.center,g0=mp.ground(c.x,c.z);if(g0==null)continue;const out=[];
  for(let a=0,tries=0;out.length<3&&tries<60;tries++){a+=2.39;const r=3.2+(tries%5)*.9,x=c.x+Math.cos(a)*r,z=c.z+Math.sin(a)*r,g=mp.ground(x,z);if(g==null||Math.abs(g-g0)>.3)continue;
    if((mp.spawn||[]).some(s=>Math.hypot(s.x-x,s.z-z)<2.2)||out.some(o=>Math.hypot(o[1]-x,o[2]-z)<2)||(mp.props||[]).some(o=>Math.hypot(o.x-x,o.z-z)<1.2))continue;out.push([out.length===0?'cofre':'olla',x,z])}
  addProps(mp,out)}
const MAP_ORDER=['plaza','patio','coliseo','cripta','infierno','ring','bodega','tren','foso'];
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
