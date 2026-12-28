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
  const pink=M({color:0xf4a8c0,roughness:1}),trunk=M({color:0x4a2e22});for(const [x,z] of [[-2,4],[-2.5,D-4],[W+1.5,5],[W+2,D-5],[4,D+2],[W-4,D+2.5]]){const t=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,2.4,7),trunk);t.position.set(x,1.2,z);g.add(t);for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.8+R()*.4,8,6),pink);b.position.set(x+(R()-.5)*1.6,2.6+R()*.8,z+(R()-.5)*1.6);g.add(b)}}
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
  const lf=M({color:0x2e5a28,roughness:1}),tr=M({color:0x4a3220});for(let i=0;i<26;i++){const a=i/26*6.28,r=1+R()*.15,x=W/2+Math.cos(a)*(W/2+2)*r,z=D/2+Math.sin(a)*(D/2+2)*r,s=1+R()*.8;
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
