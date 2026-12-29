// ===================== REMASTER ANIME 3D · FASE PILOTO =====================
// 1) Sistema de modelos externos (GLB/GLTF) con respaldo procedural: si una pieza tiene archivo y carga, se usa; si no, se arma la pieza procedural de siempre.
// 2) Materiales cinematográficos (PBR: metal, rugosidad, mapas normales con grabados, reflejos de ambiente y luz de borde) que conviven con el contorno de tinta anime.
// 3) Personaje piloto: «Caballero del Grifo Solar», armadura original del Espadachín.
// ---------------------------------------------------------------------------------
// ---------- 1. MODELOS EXTERNOS ----------
// Registro: clave → {url, en:'spine'|'head'|'hips'|'arm.up'|'arm.fo'|'leg.th'|'leg.sh'|'leg.ft'|'hand', pos, rot, esc, lados:true (se pone en las dos extremidades)}
// Hoy está vacío a propósito: no hay archivos GLB todavía. Cuando existan, basta con registrarlos aquí (ver fuentes/solo-pvp/MODELOS.md).
const MODELOS3D={};
const GLB={cache:{},cargando:{},fallo:{},ok:typeof THREE.GLTFLoader==='function'};
function glbCargar(url){if(!GLB.ok||GLB.cache[url]||GLB.cargando[url]||GLB.fallo[url])return;GLB.cargando[url]=1;
  new THREE.GLTFLoader().load(url,g=>{GLB.cache[url]=g;delete GLB.cargando[url];g.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});try{if(typeof refreshPreview==='function')refreshPreview()}catch(e){}},
    undefined,(e)=>{console.warn('GLB no cargó',url,e&&e.message);GLB.fallo[url]=1;delete GLB.cargando[url]})}
// devuelve true si puso el modelo externo; si no, quien llama arma la pieza procedural
function modeloExterno(M,clave){const R=MODELOS3D[clave];if(!R)return false;const g=GLB.cache[R.url];if(!g){glbCargar(R.url);return false}
  const destinos=R.lados?[M.arm&&M.arm.f,M.arm&&M.arm.n,M.leg&&M.leg.f,M.leg&&M.leg.n]:[null];
  const resolver=(lado)=>{const [a,b]=R.en.split('.');if(!b)return M[a];const L=a==='arm'?M.arm:M.leg;return (lado||L.f)[b]};
  for(const lado of (R.lados?(R.en.startsWith('arm')?[M.arm.f,M.arm.n]:[M.leg.f,M.leg.n]):[null])){const par=resolver(lado);if(!par)continue;
    const o=THREE.SkeletonUtils?THREE.SkeletonUtils.clone(g.scene):g.scene.clone(true);if(R.pos)o.position.set(...R.pos);if(R.rot)o.rotation.set(...R.rot);if(R.esc)o.scale.setScalar(R.esc);
    if(lado===M.arm.n||lado===M.leg.n)o.scale.z*=-1;o.traverse(x=>{if(x.isMesh&&x.material){const ms=Array.isArray(x.material)?x.material:[x.material];for(const m of ms){if(m.isMeshStandardMaterial){m.envMap=ENV3D();m.envMapIntensity=1.1}OUTMATS.push(m)}}});par.add(o)}
  return true}
for(const k in MODELOS3D)glbCargar(MODELOS3D[k].url);

// ---------- 2. MATERIALES CINEMATOGRÁFICOS ----------
// ambiente de estudio (cubo dibujado): cielo claro, horizonte cálido, piso oscuro y dos cajas de luz para los brillos del metal
let _env=null;function ENV3D(){if(_env)return _env;const S=128,faces=[];
  for(let f=0;f<6;f++){const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
    if(f===2){g.fillStyle='#fff8ee';g.fillRect(0,0,S,S);const r=g.createRadialGradient(S/2,S/2,4,S/2,S/2,S*.7);r.addColorStop(0,'#ffffff');r.addColorStop(1,'#d8d4e8');g.fillStyle=r;g.fillRect(0,0,S,S)}
    else if(f===3){g.fillStyle='#5a5268';g.fillRect(0,0,S,S)}
    else{const gr=g.createLinearGradient(0,0,0,S);gr.addColorStop(0,'#5a6a9a');gr.addColorStop(.3,'#c8d4f0');gr.addColorStop(.47,'#ffcf90');gr.addColorStop(.53,'#9a90ac');gr.addColorStop(1,'#5a5268');g.fillStyle=gr;g.fillRect(0,0,S,S);
      if(f===0||f===5){g.fillStyle='rgba(255,255,255,.95)';g.fillRect(S*.22,S*.12,S*.56,S*.24)}if(f===1){g.fillStyle='rgba(180,210,255,.85)';g.fillRect(S*.3,S*.18,S*.4,S*.16)}}
    faces.push(c)}
  _env=new THREE.CubeTexture(faces);_env.encoding=THREE.sRGBEncoding;_env.needsUpdate=true;return _env}
// mapa normal a partir de un dibujo de alturas (grabados): sobel sobre el canvas
const _nm={};function grabado(tipo){if(_nm[tipo])return _nm[tipo];const S=256,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,S,S);
  g.strokeStyle='#ffffff';g.lineCap='round';g.lineJoin='round';
  if(tipo==='filigrana'){g.lineWidth=5;for(let k=0;k<2;k++){g.beginPath();for(let i=0;i<=64;i++){const t=i/64,x=t*S,y=S*(.3+k*.4)+Math.sin(t*Math.PI*4)*S*.08;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
    g.lineWidth=3;for(let i=0;i<8;i++){const x=(i+.5)*S/8,y=S*(i%2?.3:.7);g.beginPath();g.arc(x,y,S*.05,0,7);g.stroke();g.beginPath();g.arc(x+S*.04,y-S*.06,S*.025,0,7);g.stroke()}
    g.fillStyle='#000000';for(let i=0;i<16;i++){g.beginPath();g.arc((i+.5)*S/16,S*.5,2.5,0,7);g.fill()}}
  else if(tipo==='sol'){g.lineWidth=6;g.beginPath();g.arc(S/2,S/2,S*.18,0,7);g.stroke();g.lineWidth=4;for(let i=0;i<16;i++){const a=i/16*Math.PI*2,r1=S*.24,r2=S*(i%2?.36:.44);g.beginPath();g.moveTo(S/2+Math.cos(a)*r1,S/2+Math.sin(a)*r1);g.lineTo(S/2+Math.cos(a)*r2,S/2+Math.sin(a)*r2);g.stroke()}
    g.lineWidth=3;g.beginPath();g.arc(S/2,S/2,S*.47,0,7);g.stroke()}
  else if(tipo==='plumas'){g.lineWidth=3;for(let r=0;r<4;r++)for(let i=0;i<6;i++){const x=(i+(r%2)*.5)*S/6,y=r*S/4;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+S/12,y+S/8,x,y+S/4);g.quadraticCurveTo(x-S/12,y+S/8,x,y);g.stroke()}}
  else{g.lineWidth=4;g.strokeRect(10,10,S-20,S-20);g.lineWidth=2;g.strokeRect(22,22,S-44,S-44)}
  const src=g.getImageData(0,0,S,S).data,out=g.createImageData(S,S),o=out.data,h=(x,y)=>src[(((y+S)%S)*S+((x+S)%S))*4]/255;
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){const dx=(h(x+1,y)-h(x-1,y))*2.2,dy=(h(x,y+1)-h(x,y-1))*2.2,l=Math.hypot(dx,dy,1),i=(y*S+x)*4;o[i]=(-dx/l*.5+.5)*255;o[i+1]=(dy/l*.5+.5)*255;o[i+2]=(1/l*.5+.5)*255;o[i+3]=255}
  g.putImageData(out,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return _nm[tipo]=t}
// paleta de metales y gemas
const METALES={oro:{c:0xf2b13a,r:.26,m:.9,rim:0xffe8a0},plata:{c:0xc4ccd8,r:.24,m:.8,rim:0xbfe0ff},acero:{c:0x8a92a0,r:.34,m:.8,rim:0xbfd0ff},bronce:{c:0xc8783a,r:.36,rim:0xffc890},
  tela:{c:0x1a2040,r:.85,m:0,rim:0x6a7aff},gemaA:{c:0x3ad8ff,r:.08,m:.1,em:0x1aa8ff,rim:0xc8f4ff},gemaR:{c:0xff3a5a,r:.08,m:.1,em:0xff1a3a,rim:0xffc8d0}};
function cineMat(tipo,graba,rep){const P=METALES[tipo]||METALES.acero,m=new THREE.MeshStandardMaterial({color:P.c,metalness:P.m??1,roughness:P.r,envMap:ENV3D(),envMapIntensity:P.m===0?.35:1.6,side:THREE.DoubleSide});
  if(graba){m.normalMap=grabado(graba);m.normalScale=new THREE.Vector2(.55,.55);if(rep){m.normalMap=m.normalMap.clone();m.normalMap.needsUpdate=true;m.normalMap.repeat.set(rep,rep)}}
  if(P.em){m.emissive=new THREE.Color(P.em);m.emissiveIntensity=.85;m.userData.emisFix=1}
  m.userData.cine=1;m.userData.rimC=new THREE.Color(P.rim);
  m.onBeforeCompile=sh=>{sh.uniforms.uRimC={value:m.userData.rimC};sh.uniforms.uRimK={value:tipo.startsWith('gema')?.9:.55};
    sh.fragmentShader='uniform vec3 uRimC;\nuniform float uRimK;\n'+sh.fragmentShader.replace('#include <output_fragment>',
      'float rimF=pow(1.0-clamp(dot(normalize(normal),normalize(vViewPosition)),0.0,1.0),2.6);\noutgoingLight+=uRimC*rimF*uRimK;\n#include <output_fragment>')};
  m.customProgramCacheKey=()=>'cine1';return m}
// pieza con material cinematográfico y su contorno de tinta (reutiliza piece() para el contorno)
function pz(geo,tipo,par,pos,rot,sc,ink=.9,graba,rep){const P=piece(geo,0xffffff,par,pos,rot,sc,ink);const mesh=P.children[0],old=mesh.material,i=OUTMATS.indexOf(old);
  const m=cineMat(tipo,graba,rep);mesh.material=m;if(i>=0)OUTMATS[i]=m;else OUTMATS.push(m);mesh.castShadow=true;return P}
// geometrías con volumen
const G7={
  cap:(r,a,b,ws=24,hs=14)=>new THREE.SphereGeometry(r,ws,hs,Math.PI-a,2*a,Math.PI/2-b,2*b),      // casquete que mira hacia +x
  banda:(r1,r2,h,arc,off=0)=>new THREE.CylinderGeometry(r1,r2,h,28,1,true,-arc/2+Math.PI/2+off,arc),   // banda curva que mira hacia +x
  ext:(shape,depth,bevel=.8)=>{const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel*.8,bevelSegments:3,curveSegments:10});g.translate(0,0,-depth/2);return g},
  pluma:(L,W)=>{const s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(W,L*.35,W*.35,L);s.quadraticCurveTo(-W*.15,L*.55,0,0);return s},
  gema:(r)=>new THREE.OctahedronGeometry(r,0)};
function brillo(par,pos,col,s){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:typeof T_orb!=='undefined'?T_orb:null,color:col,transparent:true,opacity:.75,depthWrite:false,blending:THREE.AdditiveBlending}));sp.position.set(...pos);sp.scale.setScalar(s);par.add(sp);return sp}

// ---------- 3. CABALLERO DEL GRIFO SOLAR (piloto) ----------
const GRIFO={torso:'grifoSolar',head:'yelmoGrifo',arm:'brazalesGrifo',legs:'grebasGrifo',feet:'botasGrifo',back:'alasGrifo'};
Object.assign(CAT.torso,{grifoSolar:{n:'Coraza del Grifo Solar',cls:'caballero',free:1,only:['caballero'],r:'legend',d:'Armadura de remaster: pectoral esculpido de oro, placas de plata superpuestas, gema solar y grabados de filigrana.',hp:30,st:{def:3,vit:2},res:{corte:.2,quemar:.15},mods:{take:.9}}});
Object.assign(CAT.head,{yelmoGrifo:{n:'Tiara del Grifo',cls:'caballero',free:1,only:['caballero'],r:'legend',d:'Tiara de oro con cresta de grifo, alas laterales y gema en la frente; deja ver la cara y el pelo.',hp:6,st:{esp:1,def:1},mods:{}}});
Object.assign(CAT.arm,{brazalesGrifo:{n:'Hombreras y brazales del Grifo',cls:'caballero',free:1,only:['caballero'],r:'legend',d:'Hombreras ornamentadas de tres placas con plumas de oro y brazales grabados.',hp:10,st:{def:2},mods:{block:.06}}});
Object.assign(CAT.legs,{grebasGrifo:{n:'Grebas del Grifo',cls:'caballero',free:1,only:['caballero'],r:'legend',d:'Faldar de placas, musleras y rodilleras con púa, grebas de plata con filo de oro.',hp:8,st:{def:1,vit:1},mods:{}}});
Object.assign(CAT.feet,{botasGrifo:{n:'Escarpes del Grifo',cls:'caballero',free:1,only:['caballero'],r:'legend',d:'Botas de placas con punta de oro.',hp:4,st:{agi:1},mods:{speed:1.02}}});
Object.assign(CAT.back,{alasGrifo:{n:'Alas del Grifo Solar',cls:'caballero',free:1,only:['caballero'],r:'legend',d:'Alas de plumas de oro y plata que se abren detrás de la armadura.',st:{esp:1},mods:{pwr:1.05}}});
for(const [s,id] of Object.entries(GRIFO)){const it=CAT[s][id];if(!it._hd){it._hd=1;it.d+=' 🔒 Sólo Espadachín. Pieza piloto del remaster.'}}
SETS.grifo={n:'Armadura del Grifo Solar',em:'☀',pieces:GRIFO,b:[[2,'+6% defensa',{take:.94}],[4,'+8% poder de habilidades',{pwr:1.08}],[6,'Cosmos solar: aura dorada y −8% de daño recibido',{take:.92}]]};
LEGC.grebasGrifo=()=>0x1a2040;FEETC.botasGrifo=0xdfe4ee;
{const tc=torsoColors;torsoColors=function(o,cl){if(o==='grifoSolar')return {shirt:0x1a2040,sleeve:0x1a2040,vest:0x141a34,refl:0xc9a23a,strap:0x2a1a12,dark:0x0e1226,pocket:0x141a34};return tc(o,cl)}}
// --- coraza ---
function corazaGrifo(M){const S=M.spine,H=M.hips;
  // peto de plata grabado que envuelve el pecho, con pectorales de oro esculpidos encima y la gema solar al centro
  pz(new THREE.SphereGeometry(20,32,16,Math.PI-1.25,2.5,.8,1.25),'plata',S,[-.6,36,0],null,[1,1,.9],.8,'filigrana',3);
  for(const z of [-1,1]){pz(G7.cap(9.4,1.05,.72),'oro',S,[14.4,38.4,z*7.2],[0,z*.22,0],[.72,1,1.08],.7,'filigrana',2);
    pz(new THREE.TorusGeometry(8.6,.6,6,28,Math.PI),'oro',S,[19,38.4,z*7.2],[0,Math.PI/2+z*.22,-Math.PI/2],[1.08,1,1],.2)}
  pz(new THREE.CylinderGeometry(1.5,2,17,10),'oro',S,[20,35.4,0],null,null,.5);
  pz(new THREE.TorusGeometry(4.8,1,8,24),'oro',S,[21.2,39,0],[0,Math.PI/2,0],null,.5,'sol');
  pz(G7.gema(3.6),'gemaA',S,[22.2,39,0],null,[.7,1.25,1],.5);brillo(S,[23.6,39,0],0x6ae0ff,11).userData.pulse=1;
  // placas del abdomen superpuestas (plata con filo de oro)
  for(let i=0;i<3;i++){const y=25.4-i*5.4,r=18.6-i*.5;pz(G7.banda(r,r+.4,5.6,2.5),'plata',S,[0,y,0],null,[1,1,.92],.6,'marco',3);
    pz(new THREE.TorusGeometry(r+.3,.5,6,40,2.5),'oro',S,[0,y-2.8,0],[Math.PI/2,0,-2.5/2],[1,.92,1],.2)}
  // espaldar y cuello alto
  pz(G7.banda(18.2,18.8,24,2.6,Math.PI),'acero',S,[0,36,0],null,[1,1,.94],.6,'marco',2);
  pz(G7.banda(9.6,11.4,5.4,3.8),'oro',S,[0,50,0],null,null,.5,'filigrana',2);
  // cinturón con medallón y faldar (tassets)
  pz(G7.banda(17.4,17.4,4.6,5.6),'oro',H,[0,8.6,0],null,[1,1,.98],.5,'filigrana',4);pz(new THREE.CylinderGeometry(4.2,4.2,1.6,20),'oro',H,[17.6,8.6,0],[0,0,Math.PI/2],null,.4,'sol');
  pz(G7.gema(1.9),'gemaR',H,[18.8,8.6,0],null,[.6,1,1],.3);
  for(const a of [-.8,0,.8]){const g=new THREE.Group();H.add(g);g.rotation.y=-a;for(let k=0;k<2;k++)pz(G7.banda(17.8+k*.9,18.8+k*1.2,7.4,.92),k?'plata':'oro',g,[0,2.2-k*6.4,0],[0,0,-.1-k*.06],null,.5,k?'marco':'filigrana',2)}}
// --- tiara / yelmo ---
function tiaraGrifo(M){const H=M.head;
  pz(new THREE.TorusGeometry(13.2,1.5,8,40,Math.PI*1.25),'oro',H,[0,17.4,0],[Math.PI/2,0,-Math.PI*.625+Math.PI],[1,1.05,1],.6,'filigrana',3);
  // placa frontal con gema
  const fr=new THREE.Shape();fr.moveTo(-4.5,0);fr.lineTo(4.5,0);fr.lineTo(2.6,6);fr.lineTo(0,9);fr.lineTo(-2.6,6);fr.lineTo(-4.5,0);
  pz(G7.ext(fr,1.2,.5),'oro',H,[13.2,16.2,0],[0,Math.PI/2,0],null,.6,'sol');pz(G7.gema(1.9),'gemaA',H,[14.3,19.4,0],null,[.6,1.1,1],.3);brillo(H,[15,19.4,0],0x6ae0ff,4.5).userData.pulse=1;
  // cresta de grifo (pico y penacho) y alas laterales
  const cr=new THREE.Shape();cr.moveTo(0,0);cr.quadraticCurveTo(-2,10,4,17);cr.quadraticCurveTo(1,12,6,9);cr.quadraticCurveTo(2,6,3,0);cr.lineTo(0,0);
  pz(G7.ext(cr,1.6,.5),'oro',H,[9,22,0],[0,Math.PI/2,0],[1,1,1],.6,'plumas');
  for(const z of [-1,1])for(let i=0;i<3;i++){const p=pz(G7.ext(G7.pluma(11-i*2,3.4),.9,.4),i?'plata':'oro',H,[2-i*2.4,18+i*.8,z*13.4],[z*-.25,z*(.15+i*.05),-.45-i*.35],[1,1,z],.5,'plumas')}}
// --- hombreras y brazales ---
function hombrerasGrifo(M){for(const s of [M.arm.f,M.arm.n]){const sd=s===M.arm.n?1:-1,up=s.up,fo=s.fo;
    for(let i=0;i<3;i++)pz(new THREE.SphereGeometry(9.6-i*1.2,22,12,0,Math.PI*2,0,Math.PI*.42),i===0?'oro':'plata',up,[0,1.5-i*3.6,sd*1.5],[sd*.42,0,0],[1.08,.72,1],.7,i?'marco':'filigrana',2);
    pz(new THREE.TorusGeometry(8.4,.7,6,30),'oro',up,[0,-1,sd*2.6],[Math.PI/2+sd*.42,0,0],[1.08,1,1],.3);
    for(let k=0;k<3;k++)pz(G7.ext(G7.pluma(10-k*2,3),.8,.35),'oro',up,[-3+k*3,3.6,sd*6.5],[sd*(-.9-k*.12),0,.5-k*.5],[1,1,sd],.4,'plumas');
    pz(G7.gema(1.6),'gemaR',up,[7.6,0,sd*5],null,[.6,1,1],.3);
    // brazal grabado con filo de oro
    pz(G7.banda(8,6.6,16,4.6),'plata',fo,[0,-13,0],null,null,.6,'filigrana',2);
    for(const [y,r] of [[-5,8.1],[-21,6.7]])pz(new THREE.TorusGeometry(r,.6,6,24),'oro',fo,[0,y,0],[Math.PI/2,0,0],null,.2);
    pz(G7.gema(1.4),'gemaA',fo,[7.6,-13,0],null,[.6,1,1],.3);
    pz(DOJO.rbGeo(10,8,11,3),'tela',s.hand,[-1,0,0],null,null,.5);pz(G7.cap(6.4,.9,.8),'plata',s.hand,[-1,2.6,0],[0,0,-Math.PI/2],[.8,1,1],.4)}}
// --- grebas ---
function grebasGrifo(M){for(const s of [M.leg.f,M.leg.n]){
    pz(G7.banda(11,9.8,22,3.6),'plata',s.th,[0,-17,0],null,null,.6,'marco',2);pz(G7.banda(11.2,11,3.2,3.6),'oro',s.th,[0,-5.4,0],null,null,.3,'filigrana',3);
    pz(new THREE.SphereGeometry(6.8,18,12,0,Math.PI*2,0,Math.PI*.6),'oro',s.sh,[5,.5,0],[0,0,-Math.PI/2],[1,.8,1.05],.6,'sol');
    pz(new THREE.ConeGeometry(1.9,6.5,6),'oro',s.sh,[11.6,.5,0],[0,0,-Math.PI/2],null,.3);
    pz(G7.banda(9.4,6.9,30,4),'plata',s.sh,[0,-18,0],null,null,.6,'filigrana',2);
    const ri=new THREE.Shape();ri.moveTo(-1.3,0);ri.lineTo(1.3,0);ri.lineTo(.7,27);ri.lineTo(0,29);ri.lineTo(-.7,27);ri.lineTo(-1.3,0);pz(G7.ext(ri,1,.4),'oro',s.sh,[8.6,-33,0],[0,Math.PI/2,0],[1,1,1],.3)}}
function botasGrifo(M){for(const s of [M.leg.f,M.leg.n]){pz(DOJO.rbGeo(24,8,14,3),'plata',s.ft,[5.5,-1,0],null,null,.6,'marco');pz(G7.cap(7,.8,.6),'oro',s.ft,[13,0,0],null,[1,.7,1],.4,'filigrana')}}
function alasGrifo(M){const S=M.spine;pz(G7.banda(18.4,17.6,20,2.2,Math.PI),'oro',S,[0,22,0],null,[1,1,.92],.5,'plumas',2);
  for(const z of [-1,1]){const w=new THREE.Group();S.add(w);w.position.set(-17,42,z*8);w.rotation.set(z*.35,z*.35,0);w.userData.ala=z;
    pz(new THREE.CylinderGeometry(2.2,1.4,12,10),'oro',w,[0,0,0],[z*1.2,0,0],null,.4,'filigrana');
    for(let i=0;i<8;i++){const a=.15+i*.21,L=44-i*3.2;pz(G7.ext(G7.pluma(L,7.5-i*.4),1.1,.5),i%2?'plata':'oro',w,[0,0,z*2],[z*(-1.35+a*.25),0,-.2+a],[1,1,z],.5,'plumas')}
    pz(G7.gema(1.6),'gemaA',w,[1.6,0,z*1.5],null,[.6,1,1],.3)}}
// conectar al vestidor
{const tp=torsoPieces;torsoPieces=function(M,ch,cl){if(ch.torso!=='grifoSolar')return tp(M,ch,cl);if(!modeloExterno(M,'grifo.torso'))corazaGrifo(M)}}
{const hp=headPieces;headPieces=function(M,ch,cl){if(ch.head!=='yelmoGrifo')return hp(M,ch,cl);if(!modeloExterno(M,'grifo.head'))tiaraGrifo(M)}}
{const ap=armPieces;armPieces=function(M,ch){if(ch.arm!=='brazalesGrifo')return ap(M,ch);if(!modeloExterno(M,'grifo.arm'))hombrerasGrifo(M)}}
{const lp=legPieces;legPieces=function(M,ch,cl){if(ch.legs!=='grebasGrifo')return lp(M,ch,cl);if(!modeloExterno(M,'grifo.legs'))grebasGrifo(M)}}
{const fp=feetPieces;feetPieces=function(M,ch){if(ch.feet!=='botasGrifo')return fp(M,ch);if(!modeloExterno(M,'grifo.feet'))botasGrifo(M)}}
{const bp=backPieces;backPieces=function(M,ch,cl){if(ch.back!=='alasGrifo')return bp(M,ch,cl);if(!modeloExterno(M,'grifo.back'))alasGrifo(M)}}
ARMOR_IDS.add('grifoSolar');ARMOR_IDS.add('yelmoGrifo');ARMOR_IDS.add('brazalesGrifo');ARMOR_IDS.add('grebasGrifo');ARMOR_IDS.add('botasGrifo');
// rival de la CPU con la armadura completa
PRESETS.grifo={...preset('Helios del Grifo','fel','caballero',{...GRIFO,weapon:'espadaLarga',color:'#c9a23a',hairColor:'#f4e2b0'}),disc:CLS_DISC.caballero};
// ---------- cosmos solar: aura de energía con la armadura completa (fase de efectos) ----------
const COSMOS=[];
function cosmosTick(dt){for(const p of players){const full=p.ch&&Object.entries(GRIFO).every(([s,id])=>p.ch[s]===id);
    if(!full||p.dead){if(p._cos){for(const s of p._cos.sp)scene.remove(s);p._cos=null}continue}
    if(!p._cos){p._cos={sp:[],t:0};for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:T_orb,color:i%3?0xffd86a:0xfff4c8,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));s.userData={a:Math.random()*6.28,h:Math.random()*2.3,sp:.6+Math.random()*.9,r:.5+Math.random()*.35};scene.add(s);p._cos.sp.push(s)}}
    const C=p._cos;C.t+=dt;const k=Math.min(1,.35+(p.cast?.6:0)+(p.atkT>0?.25:0));
    for(const s of C.sp){const u=s.userData;u.a+=dt*u.sp*1.6;u.h+=dt*u.sp*.9;if(u.h>2.4)u.h=0;s.position.set(p.x+Math.cos(u.a)*u.r,p.y+u.h,p.z+Math.sin(u.a)*u.r);s.material.opacity=k*Math.sin(u.h/2.4*Math.PI)*.85;s.scale.setScalar(.12+.1*Math.sin(C.t*3+u.a))}}
  // latido de las gemas en todos los modelos con la armadura
  const t=performance.now()/1000;for(const p of players)if(p.M&&p.M._brillos)for(const b of p.M._brillos)b.material.opacity=.5+.35*Math.sin(t*3+b.id)}
{const mt=minionTick;minionTick=function(dt){mt(dt);cosmosTick(dt)}}
{const dm=dressModel;dressModel=function(M,def){dm(M,def);const L=[];M.root.traverse(o=>{if(o.isSprite&&o.userData.pulse)L.push(o)});M._brillos=L}}
Object.assign(window.__dbg||{},{GRIFO,MODELOS3D,GLB,cineMat,ENV3D});
