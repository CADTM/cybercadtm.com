// ===================== REMASTER ANIME 3D · SEGUNDA ENTREGA: EL ESPADACHÍN COMPLETO =====================
// Rostro anime (ojos grandes con iris y reflejos, cejas, expresiones), piel con sombreado suave, cabello en mechones con física ligera,
// guantes que dejan ver los dedos, proporciones heroicas y miniaturas reales en el creador. Sólo para el Espadachín hasta que se apruebe.
const ANIME_CLS=new Set(['caballero']);
const esAnime=ch=>!!(ch&&ANIME_CLS.has(ch.cls));
// ---------- 1. MINIATURAS DEL CREADOR ----------
// se dibujan con TU personaje completo (con su armadura) y la pieza probada; las de la pestaña abierta van primero y se dibujan varias por cuadro
thumbChar=(cat,id)=>{const c=save.char;let ch={...c};if(cat==='cls'){ch={...c,...CAT.cls[id].kit,cls:id,color:CAT.cls[id].color}}else ch[cat]=id;
  if(cat==='off'&&handsOf(ch.weapon)===2)ch.weapon='gladius';if(cat==='weapon'&&handsOf(id)===2)ch.off='auto';return ch};
thumbKey=(cat,id)=>{const c=save.char;return [cat,id,c.cls,c.body,c.color,c.hairColor,c.hair,c.skin,c.torso,c.head,c.face,c.arm,c.legs,c.feet,c.back,c.neck,c.weapon,c.off].join(':')};
thumbURL=function(cat,id){const k=thumbKey(cat,id);if(TH.cache[k])return TH.cache[k];if(!TH.wait[k]){TH.wait[k]=1;TH.q.unshift([cat,id,k])}return null};
thumbPump=function(){if(!TH.q.length)return;const t0=performance.now();let n=0;while(TH.q.length&&(n===0||performance.now()-t0<12)){const [cat,id,k]=TH.q.shift();n++;
  if(!document.querySelector('img[data-tk="'+CSS.escape(k)+'"]')){delete TH.wait[k];continue}
  try{TH.cache[k]=thumbRender(cat,id)}catch(e){console.warn('miniatura',cat,id,e);TH.cache[k]=iconURL('❔','#888')}delete TH.wait[k];
  document.querySelectorAll('img[data-tk="'+CSS.escape(k)+'"]').forEach(im=>{im.src=TH.cache[k];im.classList.add('ok')})}};
// ---------- 2. ROSTRO ANIME ----------
const EYE_TX={};
function ojoTextura(estado,iris){const k=estado+iris;if(EYE_TX[k])return EYE_TX[k];const S=128,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');
  const ic=new THREE.Color(iris),hex=v=>'#'+v.getHexString(),osc=hex(ic.clone().multiplyScalar(.35)),med=hex(ic),cla=hex(ic.clone().lerp(new THREE.Color(0xffffff),.45));
  const parpado=(top)=>{g.beginPath();g.moveTo(8,70);g.bezierCurveTo(30,top,92,top-6,120,56);g.bezierCurveTo(104,96,40,106,8,70);g.closePath()};
  const linea=(pts,w)=>{g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.strokeStyle='#120c10';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()};
  if(estado==='cerrado'){linea([[12,66],[40,80],[78,82],[116,66]],8);linea([[112,64],[124,58]],5);}
  else if(estado==='dolor'){linea([[110,48],[32,66],[104,86]],9)}
  else if(estado==='feliz'){linea([[12,80],[44,56],[84,54],[116,76]],8)}
  else{const top=estado==='medio'?56:estado==='enojo'?40:22;
    g.save();parpado(top);g.clip();g.fillStyle='#fbf8f4';g.fillRect(0,0,S,S);
    // iris grande con degradado, anillo oscuro, pupila y reflejos
    const cx=62,cy=66,r=33;const gr=g.createRadialGradient(cx,cy+8,4,cx,cy,r);gr.addColorStop(0,cla);gr.addColorStop(.55,med);gr.addColorStop(1,osc);g.fillStyle=gr;g.beginPath();g.ellipse(cx,cy,r*.86,r,0,0,7);g.fill();
    g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(cx,cy-r*.45,r*.86,r*.55,0,0,7);g.fill();
    g.strokeStyle=osc;g.lineWidth=3;g.beginPath();g.ellipse(cx,cy,r*.86,r,0,0,7);g.stroke();
    g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=1.2;for(let i=0;i<14;i++){const a=i/14*Math.PI*2;g.beginPath();g.moveTo(cx+Math.cos(a)*r*.32,cy+Math.sin(a)*r*.38);g.lineTo(cx+Math.cos(a)*r*.74,cy+Math.sin(a)*r*.86);g.stroke()}
    g.fillStyle='#0a0610';g.beginPath();g.ellipse(cx,cy+2,r*.3,r*.38,0,0,7);g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.ellipse(cx-11,cy-12,8,10,-.4,0,7);g.fill();g.beginPath();g.ellipse(cx+13,cy+15,3.6,3,0,0,7);g.fill();
    g.fillStyle='rgba(160,200,255,.35)';g.fillRect(0,top+6,S,6);g.restore();
    // línea de pestañas gruesa con colita, pliegue del párpado y pestaña de abajo
    linea([[8,70],[30,top+4],[92,top-2],[120,56],[126,50]],9);linea([[110,top+8],[124,top-2]],4);
    if(estado==='enojo')linea([[12,top-4],[60,top-10]],3);else{g.globalAlpha=.55;linea([[30,top-8],[90,top-14],[112,top-6]],2.4);g.globalAlpha=1}
    g.globalAlpha=.7;linea([[70,100],[100,92],[116,76]],2.6);g.globalAlpha=1}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return EYE_TX[k]=t}
function decalGeo(W,H,curva,flipU){const g=new THREE.PlaneGeometry(W,H,10,8),P=g.attributes.position,uv=g.attributes.uv;
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i);P.setXYZ(i,-curva*x*x,y,-x);if(flipU)uv.setX(i,1-uv.getX(i))}g.computeVertexNormals();return g}
const SOFT_GRAD=(()=>{const n=32,d=new Uint8Array(n*4);for(let i=0;i<n;i++){const t=i/(n-1),v=Math.round(255*(.62+.38*Math.pow(t,.75)));d[i*4]=v;d[i*4+1]=v;d[i*4+2]=v;d[i*4+3]=255}
  const t=new THREE.DataTexture(d,n,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t})();
const IRIS_CLS={caballero:0x3a86e8};
function rostroAnime(M,ch){const H=M.head,E=M.mats.eyeM;if(!E)return;const eyeMats=new Set(Object.values(E));const ojos=[];
  const quitar=[];H.children.forEach(o=>{if(o.isMesh&&eyeMats.has(o.material))quitar.push(o)});
  const bolas=quitar.filter(o=>o.material===E.sc);for(const o of quitar)H.remove(o);
  for(const B of (M.brows||[]))if(B.m&&B.m.parent)B.m.parent.remove(B.m);
  const iris=IRIS_CLS[ch.cls]||0x3a86e8;M._anime={ojos:[],cejas:[],iris,estado:'',t:0};
  for(const b of bolas){const sg=b.position.z>0?1:-1,X=b.position.x,Y=b.position.y,z=b.position.z;
    const m=new THREE.MeshBasicMaterial({map:ojoTextura('abierto',iris),transparent:true,alphaTest:.35,depthWrite:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});m.userData.ojo=1;M.mats.push(m);
    const me=new THREE.Mesh(decalGeo(7,7.4,.06,sg>0),m);me.position.set(X+1.55,Y+.7,z+sg*.75);me.rotation.y=-sg*.32;me.renderOrder=2;H.add(me);M._anime.ojos.push(me);
    // ceja anime: trazo grueso que se afila hacia afuera
    const s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(3.2,2,7,.6);s.lineTo(7.2,-.3);s.quadraticCurveTo(3.4,.6,0,-1.8);s.closePath();
    const cg=new THREE.ExtrudeGeometry(s,{depth:.7,bevelEnabled:true,bevelThickness:.2,bevelSize:.15,bevelSegments:2});cg.translate(-3.6,0,0);
    const cm=DOJO.r3Mat(hx(ch.hairColor||'#17120f'),M.mats);cm.color.multiplyScalar(.7);const piv=new THREE.Group();piv.position.set(X+1.5,Y+6.3,z+sg*.7);piv.rotation.y=Math.PI/2-sg*.3;H.add(piv);
    const cj=new THREE.Mesh(cg,cm);cj.scale.set(sg>0?-1:1,1,1);piv.add(cj);M._anime.cejas.push({piv,sg})}
  for(const m of M.mats)if(m.userData&&m.userData.skin&&m.isMeshToonMaterial)m.gradientMap=SOFT_GRAD}
// expresión según lo que ya calcula el juego: M.lidC (párpados), M.bC (+ enojo / − dolor), M.mC (boca)
function animeExpr(M,forzar){const A=M._anime;if(!A)return;let e='abierto';const lid=M.lidC||0,b=M.bC||0;
  if(forzar)e=forzar;else if(b<-.6&&lid>.45)e='dolor';else if(lid>.8)e='cerrado';else if(lid>.4)e='medio';else if(b>.65)e='enojo';else if(M._win)e='feliz';
  if(e!==A.estado){A.estado=e;const t=ojoTextura(e,A.iris);for(const o of A.ojos)o.material.map=t,o.material.needsUpdate=true}
  for(const C of A.cejas){C.piv.rotation.z=(b>0?-.32*b:-.42*b)*(e==='feliz'?0:1);C.piv.position.y+=((b>0?-.5*b:.6*-b)-(C.dy||0));C.dy=(b>0?-.5*b:.6*-b)}}
// ---------- 3. CABELLO EN MECHONES ----------
// cada mechón es un tubo plano que se afila, con su contorno de tinta y un brillo anime (anillo de luz); cuelga de un pivote con resorte
function mechonGeo(pts,w0,d0,centro,ink){const curve=new THREE.CatmullRomCurve3(pts),seg=12,rad=8,pos=[],col=[],idx=[],T=new THREE.Vector3(),Rr=new THREE.Vector3(),S=new THREE.Vector3(),N=new THREE.Vector3(),P=new THREE.Vector3();
  for(let i=0;i<=seg;i++){const t=i/seg;curve.getPointAt(t,P);curve.getTangentAt(t,T);Rr.copy(P).sub(centro).normalize();S.crossVectors(T,Rr).normalize();N.crossVectors(S,T).normalize();
    const f=Math.pow(1-t,.8),w=w0*f+ink+.05,d=d0*f+ink+.05;
    for(let j=0;j<rad;j++){const a=j/rad*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);pos.push(P.x+S.x*ca*w+N.x*sa*d,P.y+S.y*ca*w+N.y*sa*d,P.z+S.z*ca*w+N.z*sa*d);
      const hl=sa>0&&t>.14&&t<.3?1.35:.85-.25*t;col.push(hl,hl,hl)}}
  for(let i=0;i<seg;i++)for(let j=0;j<rad;j++){const a=i*rad+j,b=i*rad+(j+1)%rad,c=(i+1)*rad+j,d=(i+1)*rad+(j+1)%rad;idx.push(a,c,b,b,c,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g}
const SC=new THREE.Vector3(-.6,16.6,0),SR=12.6;   // centro y radio del cráneo (coordenadas de la cabeza)
const sph=(th,ph,r=SR)=>new THREE.Vector3(SC.x+r*Math.sin(th)*Math.cos(ph),SC.y+r*Math.cos(th),SC.z+r*Math.sin(th)*Math.sin(ph));   // th desde la coronilla, ph=0 al frente (+x)
function peinado(estilo){const L=[];const add=(th,ph,dir,len,w,curv=.35,lift=1.2)=>L.push({th,ph,dir,len,w,curv,lift});
  // fleco: mechones al frente que caen sobre la frente
  for(let i=0;i<7;i++){const ph=-.78+i*.26;add(.6,ph,[1.25,-.85,Math.sin(ph)*.7],9+(i%2)*3,3.8,.45,1.1)}
  // coronilla: picos hacia arriba y atrás
  for(let i=0;i<7;i++){const ph=Math.PI*(.55+i*.15);add(.42,ph,[-.6+Math.cos(ph)*.4,.9,Math.sin(ph)*.6],estilo==='picos'?17:13,4.4,.25,1.6)}
  // lados: patillas que bajan junto a las orejas
  for(const s of [-1,1])for(let i=0;i<3;i++)add(1.15+i*.12,s*(1.25+i*.32),[.2-i*.3,-1.25,s*.45],11+i*2,3.6,.35,1);
  // nuca: mechones que salen hacia atrás (largos con «largo», cola con «cola»)
  const largo=estilo==='largo'||estilo==='melena';
  for(let i=0;i<7;i++){const ph=Math.PI*(.72+i*.093);add(1.05+(i%2)*.15,ph,[-1,largo?-1.7:-.55,Math.sin(ph)*.6],largo?30:13+(i%3)*2,4.6,.3,1.3)}
  for(let i=0;i<5;i++){const ph=Math.PI*(.8+i*.1);add(.75,ph,[-1,.15,Math.sin(ph)*.7],estilo==='picos'?18:14,4.6,.3,1.5)}
  if(estilo==='cola'||estilo==='trenza'||estilo==='chongo')for(let i=0;i<4;i++)L.push({th:1.2,ph:Math.PI,dir:[-1,-2,(i-1.5)*.12],len:30+i*2,w:3.4-i*.3,curv:.25,lift:1.4,cola:1});
  return L}
function cabelloAnime(M,ch){const H=M.head;
  // quita el pelo del modelo y el de los estilos (casco de pelo, picos, cola...) para poner los mechones
  const fuera=[];H.children.forEach(o=>{const m=o.children&&o.children[0]&&o.children[0].material;if(o.isGroup&&m&&(m.vertexColors&&m.userData.rim===.55||(m.userData&&m.userData.rim===.3&&m.color&&m.color.getHex()===hx(ch.hairColor||'#17120f'))))fuera.push(o)});
  for(const o of fuera)H.remove(o);
  const c=hx(ch.hairColor||'#17120f'),mat=DOJO.r3Mat(c,M.mats);mat.vertexColors=true;mat.userData.rim=.55;mat.side=THREE.DoubleSide;const ink=DOJO.R3.inkMat;
  const bm=DOJO.r3Mat(c,M.mats);bm.userData.rim=.55;const base=new THREE.Mesh(new THREE.SphereGeometry(SR+.35,24,16,0,Math.PI*2,0,Math.PI*.56),bm);base.position.copy(SC);base.rotation.z=.18;base.scale.set(1.02,1,1.04);H.add(base);
  M._pelo={locks:[],v:new THREE.Vector3(),last:null,off:new THREE.Vector2(),vel:new THREE.Vector2(),t:Math.random()*9};
  peinado(ch.hair||'corto').forEach((l,i)=>{const P0=sph(l.th,l.ph,SR-.6),out=P0.clone().sub(SC).normalize(),d=new THREE.Vector3(...l.dir).normalize();
    const P1=P0.clone().addScaledVector(out,l.lift).addScaledVector(d,l.len*.3),P2=P0.clone().addScaledVector(out,l.lift*1.3).addScaledVector(d,l.len*.66).addScaledVector(new THREE.Vector3(0,-1,0),l.len*l.curv*.25),P3=P0.clone().addScaledVector(d,l.len).addScaledVector(out,l.lift*.6);
    const pts=[P0,P1,P2,P3].map(p=>p.clone().sub(P0)),cen=SC.clone().sub(P0);const piv=new THREE.Group();piv.position.copy(P0);H.add(piv);
    piv.add(new THREE.Mesh(mechonGeo(pts,l.w,l.w*.5,cen,0),mat),new THREE.Mesh(mechonGeo(pts,l.w,l.w*.5,cen,.5),ink));
    M._pelo.locks.push({piv,k:Math.min(1,l.len/18)*(l.cola?1.6:1),ph:i*.7})})}
// física ligera: el pelo se queda atrás cuando la cabeza se mueve y se balancea solito
const _hv=new THREE.Vector3(),_hq=new THREE.Quaternion();
function peloTick(M,dt){const P=M._pelo;if(!P||!M.head)return;P.t+=dt;M.head.getWorldPosition(_hv);if(!P.last){P.last=_hv.clone();return}
  const v=_hv.clone().sub(P.last).divideScalar(Math.max(dt,.001));P.last.copy(_hv);M.head.getWorldQuaternion(_hq);v.applyQuaternion(_hq.invert());
  const tx=Math.max(-.5,Math.min(.5,-v.x*.06)),tz=Math.max(-.5,Math.min(.5,v.z*.06)),ty=Math.max(-.4,Math.min(.4,v.y*.05));
  P.vel.x+=((tz+ty*.3)-P.off.x)*dt*60*.08;P.vel.y+=(tx-P.off.y)*dt*60*.08;P.vel.multiplyScalar(Math.pow(.82,dt*60));P.off.addScaledVector(P.vel,dt*60*.5);
  for(const L of P.locks){const s=Math.sin(P.t*2.1+L.ph)*.025;L.piv.rotation.x=(P.off.x+s)*L.k;L.piv.rotation.z=(P.off.y+s*.6)*L.k}}
// ---------- 4. CUERPO: guantes con dedos y proporciones heroicas ----------
function cuerpoHeroico(M,ch){M.head.scale.setScalar(.93);for(const s of [M.arm.f,M.arm.n])s.up.position.z*=1.06;
  if(ch.arm==='brazalesGrifo')for(const s of [M.arm.f,M.arm.n])for(const o of [...s.hand.children.slice(0,2),...(s.handO?s.handO.children.slice(0,2):[])])if(o.isMesh&&o.material&&o.material.isMeshToonMaterial){const m=o.material.clone();m.color.setHex(0x1a2040);m.userData={...o.material.userData,skin:0};o.material=m;M.mats.push(m)}}
// el guante cuadrado del piloto tapaba los dedos: ahora el guante es la misma mano (con sus dedos) en color de tela
{const ap=armPieces;armPieces=function(M,ch){if(ch.arm!=='brazalesGrifo')return ap(M,ch);const n0=[M.arm.f.hand.children.length,M.arm.n.hand.children.length];ap(M,ch);
  [M.arm.f,M.arm.n].forEach((s,i)=>{while(s.hand.children.length>n0[i])s.hand.remove(s.hand.children[s.hand.children.length-1])})}}
{const dm=dressModel;dressModel=function(M,def){dm(M,def);const ch=def.ch;if(!esAnime(ch))return;try{rostroAnime(M,ch);cabelloAnime(M,ch);cuerpoHeroico(M,ch)}catch(e){console.error('remaster',e)}}}
{const dp=drawPlayer;drawPlayer=function(p,dt,t){dp(p,dt,t);const M=p.M;if(M&&M._anime){M._win=game.state==='over'&&!p.dead&&players.some(q=>q!==p&&q.dead);animeExpr(M);peloTick(M,dt)}}}
Object.assign(window.__dbg||{},{animeExpr:(M,e)=>animeExpr(M,e),esAnime,thumbRender:(c,i)=>thumbRender(c,i),ojoTextura});
