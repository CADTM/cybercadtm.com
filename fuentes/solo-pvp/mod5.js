// ===================== NINJA · CLONES · EVASIÓN Y ESCAPE · ATURDIR Y DORMIR · VELOCIDADES · SECCIONES 3D DEL EQUIPO =====================
// ---------- restaurar el peleador guardado: las profesiones que se definen más abajo (paladín, mercante, ninja) ya no regresan a Asesino al recargar ----------
(function(){const raw=RAW_CHAR;if(!raw||!raw.cls||!CAT.cls[raw.cls])return;const c=save.char;if(c.cls===raw.cls&&c.weapon===raw.weapon)return;
  c.cls=raw.cls;for(const k of ['weapon',...SLOTS,'sp','pw','dp','cu'])if(raw[k]&&CAT[k]&&CAT[k][raw[k]])c[k]=raw[k];else if(!CAT[k][c[k]])c[k]=CAT.cls[c.cls].kit[k];
  if(raw.disc&&DISC[raw.disc])c.disc=raw.disc;if(raw.ench&&CAT.ench[raw.ench])c.ench=raw.ench;if(c.cls!=='novato')save.owned['cls:'+c.cls]=1;persist()})();

// ---------- ATURDIR y DORMIR ----------
// Aturdido: no te mueves ni atacas. La Vitalidad lo acorta (−2.5% por punto) y las resistencias a «aturdir» también.
// Dormido: no haces nada hasta que se acaba o te pegan; el golpe que te despierta hace +25%. El Espíritu lo acorta (−2.5% por punto).
ELEM.dormir={n:'Dormir',em:'💤',col:0xb8c8ff};
CAT.ench.arrullo={n:'Encanto de arrullo',d:'Tus golpes a veces duermen al rival 1.5 s (el siguiente golpe lo despierta con +25%).',r:'epico',price:150,em:'💤',el:'dormir',col:0xb8c8ff};
{const sa0=stApply;stApply=function(a,o,A){if((A.elem||(a&&a.C&&a.C.elem))==='dormir'&&!A.thorn){if(!(o.sleepT>0)&&R()<.16)sleepOn(o,1.5);return}return sa0(a,o,A)}}
function sleepOn(o,dur){if(!o||o.dead||o.steelT>0||o.armorT>0||o.subT>0)return;const d=dur*(o.C.resSleep||1);if(d<.2)return;o.sleepT=Math.max(o.sleepT||0,d);o.stun=Math.max(o.stun,.1);
  if(o.cast)castBreak(o,'¡se durmió!');(o.fxOn||(o.fxOn={})).sleep={em:'💤',t:o.sleepT};floatTxt(o,'💤 ¡dormido!',0xb8c8ff,.8);for(let i=0;i<8;i++)spark(o.x+(R()-.5)*.6,o.y+1.8+R()*.6,o.z+(R()-.5)*.6,0xb8c8ff,.35)}
{const ad=applyDmg;applyDmg=function(a,o,A){
  if(o&&o.sleepT>0&&a&&a!==o&&!A.dot){A.dmg*=1.25;o.sleepT=0;o.stun=Math.max(o.stun,.12);if(o.fxOn)delete o.fxOn.sleep;floatTxt(o,'¡despierta! +25%',0xb8c8ff,.6)}
  if(A.stun&&o&&o.C)A.stun*=o.C.resStun||1;
  ad(a,o,A);
  if(A.stun>=.45&&o&&!o.dead){(o.fxOn||(o.fxOn={})).stun={em:'💫',t:A.stun};if(A.stun>=.8)floatTxt(o,'💫 aturdido',0xffe07a,.6)}
  if(A.sleep&&o&&!o.dead&&a!==o)sleepOn(o,A.sleep)}}

// ---------- VELOCIDAD DE ATAQUE y VELOCIDAD DE MOVIMIENTO ----------
// Movimiento (m/s) = base de la profesión × disciplina × cuerpo × (1 + 2% por Agilidad) × equipo − peso de la armadura (hasta −10%).
// Ataque: tiempo entre golpes = 0.36 s × profesión × arma × equipo ÷ (1 + 1.5% por Agilidad + 0.5% por Destreza). ASPD = 200 − 100 × ese tiempo.
const ARMOR_IDS=new Set(['cascoCaballero','cascoPaladin','caballero','paladin','gladiador','grebas','botasPlacas','escudoBrazo','guanteletes','kusariKatabira','tekko']);
const isArmorItem=(cat,id)=>{const it=CAT[cat]&&CAT[cat][id];if(!it||id==='ninguno')return false;return ARMOR_IDS.has(id)||!!(it.st&&it.st.def>=2&&cat!=='back'&&cat!=='neck')};
{const ca0=combatApply;combatApply=function(ch,C){C=ca0(ch,C);const SP=statParts(ch),st=SP.tot;let arm=0;
  for(const s of SLOTS){const x=CAT[s]&&CAT[s][ch[s]];if(x&&isArmorItem(s,ch[s]))arm+=Math.max(1,(x.st&&x.st.def)||1)}
  C.armorW=Math.min(.1,arm*.01);C.speed*=1-C.armorW;const k=1+(st.agi||0)*.015+(st.des||0)*.005;C.atk={...C.atk,cd:C.atk.cd/k};C.aspdK=k;
  C.resStun=Math.max(.3,1-(st.vit||0)*.025-((C.res&&C.res.aturdir)||0)*.6);C.resSleep=Math.max(.3,1-(st.esp||0)*.025-((C.res&&C.res.dormir)||0)*.8);return C}}
const aspdOf=C=>Math.max(100,Math.min(195,Math.round(200-C.atk.cd*100)));
Object.assign(STATS.agi,{d:'+2% de velocidad de movimiento, +1.5% de velocidad de ataque, +3 de esquiva y −1% de tiempo de casteo por punto'});
Object.assign(STATS.vit,{d:STATS.vit.d+'; además acorta el aturdimiento 2.5% por punto'});Object.assign(STATS.esp,{d:STATS.esp.d+'; además acorta el sueño 2.5% por punto'});
Object.assign(STATS.des,{d:STATS.des.d+' y +0.5% de velocidad de ataque'});

// ---------- CLONES ----------
// 1 clon: la mitad de tus virtudes pero mucha vida. Varios (2 a 4): cada uno con 1/4 de tu vida y todas tus bondades (elemento, críticos, precisión), y entre más son, más débil pega cada uno.
// Los clones del ninja son mejores: parecen tú, lanzan shuriken y explotan al caer.
const CLONES=[];let DP_ATK=null;
const T_shuri=(()=>{const c=makeCanvas(32,32),g=c.getContext('2d');g.translate(16,16);g.fillStyle='#c8ccd6';for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,-15);g.lineTo(4,-3);g.lineTo(-4,-3);g.fill()}
  g.fillStyle='#2a2a30';g.beginPath();g.arc(0,0,3.5,0,7);g.fill();g.strokeStyle='#ffffff';g.lineWidth=1;g.beginPath();g.arc(0,0,6,0,7);g.stroke();return new THREE.CanvasTexture(c)})();
TEXS.shuri=()=>T_shuri;
function cloneBar(){const bg=new THREE.Sprite(new THREE.SpriteMaterial({color:0x14101e,depthTest:false,transparent:true,opacity:.8}));bg.center.set(0,.5);bg.scale.set(.8,.08,1);bg.renderOrder=11;
  const fg=new THREE.Sprite(new THREE.SpriteMaterial({color:0xa08aff,depthTest:false}));fg.center.set(0,.5);fg.scale.set(.77,.05,1);fg.renderOrder=12;scene.add(bg,fg);return {bg,fg}}
function cloneRemove(c,poof){const i=CLONES.indexOf(c);if(i>=0)CLONES.splice(i,1);scene.remove(c.mesh,c.bar.bg,c.bar.fg);if(poof){for(let j=0;j<14;j++)spark(c.x+(R()-.5)*.8,c.y+R()*2,c.z+(R()-.5)*.8,j%2?0xd8d0e8:0x8a7ab8,.55);shockwave(c.x,c.y+.05,c.z,0xb8a8ff,1.6)}}
function spawnClones(p,opt){for(const c of CLONES.filter(c=>c.owner===p))cloneRemove(c,true);const n=opt.n||1,ninja=!!opt.ninja,maxHP0=maxHP(p);
  let life=opt.life||10;if(SETS.ninja&&setCount(p.ch,SETS.ninja)>=6)life*=1.3;
  for(let i=0;i<n;i++){const def=defFrom(p.ch),M=DOJO.r3Build(def);dressModel(M,def);
    for(const m of M.mats){if(!m.color)continue;m.transparent=true;m.opacity=ninja?.93:.72;if(!ninja)m.color.lerp(new THREE.Color(0x6a4aff),.28);m.toneMapped=false}
    const mesh=new THREE.Group();mesh.add(M.root);M.root.visible=true;mesh.scale.setScalar(MSCALE*(p.ch.hgt||1));const G={...DOJO.guardOf({def})};G.hw=0;G.by=0;DOJO.r3Apply(M,G);
    const ang=(n>1?i/n:0)*Math.PI*2+Math.atan2(p.dir.z,p.dir.x)+Math.PI/2,x0=p.x+Math.cos(ang)*1.2,z0=p.z+Math.sin(ang)*1.2,ok=groundAt(x0,z0)!==null,x=ok?x0:p.x,z=ok?z0:p.z;
    mesh.position.set(x,p.y,z);scene.add(mesh);for(let j=0;j<12;j++)spark(x+(R()-.5)*.6,p.y+R()*2,z+(R()-.5)*.6,ninja?0xd8d8e8:0x8a6aff,.5);
    const hp=Math.max(10,maxHP0*(opt.hpK||.25));
    CLONES.push({owner:p,M,G,mesh,x,z,y:p.y,hp,max:hp,dmgK:opt.dmgK||.25,life,t:0,cd:.5+i*.3,atkT:0,combo:0,ninja,ang,shT:1.5+i*.7,bar:cloneBar(),n})}
  shockwave(p.x,p.y+.05,p.z,ninja?0xd8d8e8:0x8a6aff,2.4);floatTxt(p,(ninja?'🥷 ':'👥 ')+n+(n>1?' clones':' clon'),ninja?0xe8e8f4:0xb8a8ff,.8)}
function cloneHurt(c,dmg){if(!CLONES.includes(c))return;c.hp-=dmg;c.flash=.15;spark(c.x,c.y+1.3,c.z,0xffffff,.5);try{dmgPop({x:c.x,y:c.y,z:c.z,C:{},ch:{}},dmg,'n')}catch(e){}
  if(c.hp<=0){const p=c.owner;cloneRemove(c,true);if(c.ninja&&game.state==='play'){shockwave(c.x,c.y+.05,c.z,0xffa040,3);shake(.12);
      for(const e of enemiesOf(p))if(e&&!e.dead&&Math.hypot(e.x-c.x,e.z-c.z)<1.8)hit(p,e,e.x-c.x||.01,e.z-c.z,{dmg:p.C.atk.dmg*.9,kb:1.1,elem:'quemar'});floatTxt({x:c.x,y:c.y,z:c.z},'💥',0xffa040,.6)}}}
// daño a clones: lo que pega en una zona también les pega a los clones del rival que estén ahí
function cloneZone(x,z,r,dmg,atkr){if(!CLONES.length||!(dmg>0))return;let A=atkr;if(!A&&players.length){let bd=-1;for(const q of players){const d=Math.hypot(q.x-x,q.z-z);if(d>bd){bd=d;A=q}}}
  for(const c of CLONES.slice()){if(c.owner===A)continue;if(game.waves&&A&&A.mob===c.owner.mob)continue;if(Math.hypot(c.x-x,c.z-z)<r+.45)cloneHurt(c,dmg)}}
{const dp0=damageProps;damageProps=function(x,z,r,dmg,dx,dz,front){cloneZone(x,z,r,dmg/(front?1:1.5),DP_ATK);return dp0(x,z,r,dmg,dx,dz,front)}}
{const ra0=resolveAttack;resolveAttack=function(p){const k=DP_ATK;DP_ATK=p;try{return ra0(p)}finally{DP_ATK=k}}}
{const rh0=ringHit;ringHit=function(p,r,A,col){const k=DP_ATK;DP_ATK=p;try{return rh0(p,r,A,col)}finally{DP_ATK=k}}}
function cloneTick(dt){for(const c of CLONES.slice()){const p=c.owner;c.t+=dt;c.cd-=dt;c.shT-=dt;c.flash=(c.flash||0)-dt;
    if(c.t>c.life||p.dead||!players.includes(p)||(game.state!=='play'&&game.state!=='over')){cloneRemove(c,true);continue}
    const o=oppOf(p);c.atkT-=dt;let dx=0,dz=0,d=99;
    if(o&&!o.dead){const rng=!!p.C.atk.ranged,want=rng?4.5:Math.max(.9,p.C.atk.range*.8);c.ang+=dt*.4;
      const tx=o.x+Math.cos(c.ang)*want*.9,tz=o.z+Math.sin(c.ang)*want*.9;dx=o.x-c.x;dz=o.z-c.z;d=Math.hypot(dx,dz)||1;
      const mx=tx-c.x,mz=tz-c.z,md=Math.hypot(mx,mz);if(md>.25&&c.atkT<=0){const sp=p.C.speed*(c.ninja?1:.9)*dt,nx=c.x+mx/md*Math.min(md,sp),nz=c.z+mz/md*Math.min(md,sp),g=groundAt(nx,nz);if(g!==null&&g-c.y<.7){c.x=nx;c.z=nz;c.walk=(c.walk||0)+dt*8}}
      // ataque con el arma de su dueño (pega con tus bondades, pero con su parte del daño)
      const inR=rng?d<8:d<p.C.atk.range+.35;
      if(inR&&c.cd<=0&&Math.abs(o.y-c.y)<1.4){c.cd=p.C.atk.cd*(c.ninja?1.5:1.8)+R()*.25;c.atkT=.26;c.combo=(c.combo+1)%Math.max(1,(p.C.combo||[]).length);const nx=dx/d,nz=dz/d,D={dmg:p.C.atk.dmg*c.dmgK,kb:.35,normal:1,elem:p.C.elem};
        if(rng){const a=Math.atan2(dz,dx),n0=projs.length,tex=p.C.atk.ranged==='arrow'?T_arrow:p.C.atk.ranged==='orb'?T_orb:p.C.atk.ranged==='shuriken'?T_shuri:T_bullet;shoot(p,a,tex,tex===T_arrow?[1.1,.28,1]:tex===T_bullet?[1,.16,1]:[.6,.6,1],20,.6,D);for(let j=n0;j<projs.length;j++){const q=projs[j];q.x=c.x+nx*.5;q.z=c.z+nz*.5;q.y=c.y+1.3;q.spin=tex===T_shuri}}
        else setTimeout(()=>{if(game.state!=='play'||!CLONES.includes(c)||!o||o.dead)return;if(Math.hypot(o.x-c.x,o.z-c.z)<p.C.atk.range+.5){spark(o.x-nx*.3,o.y+1.3,o.z-nz*.3,c.ninja?0xffffff:0x8a6aff,.6);if(!p.remote)hit(p,o,nx,nz,D)}},110)}
      // el clon ninja lanza shuriken de vez en cuando
      if(c.ninja&&c.shT<=0&&d<9){c.shT=2.6+R();const a=Math.atan2(dz,dx),n0=projs.length;shoot(p,a,T_shuri,[.55,.55,1],22,.55,{dmg:p.C.atk.dmg*.45,kb:.3,normal:1,elem:'corte'});for(let j=n0;j<projs.length;j++){const q=projs[j];q.x=c.x;q.z=c.z;q.y=c.y+1.3;q.spin=true}}}
    const g=groundAt(c.x,c.z);c.y+=((g??c.y)-c.y)*Math.min(1,dt*10);
    // los disparos del rival también le pegan
    for(let j=projs.length-1;j>=0;j--){const q=projs[j];if(q.owner===p||(game.waves&&q.owner&&q.owner.mob===p.mob))continue;if(Math.hypot(q.x-c.x,q.z-c.z)<.5&&q.y>c.y&&q.y<c.y+2.2){scene.remove(q.s);projs.splice(j,1);cloneHurt(c,(q.A&&q.A.dmg)||4)}}
    if(!CLONES.includes(c))continue;
    c.mesh.position.set(c.x,c.y,c.z);if(o)c.mesh.rotation.y=-Math.atan2(dz,dx);
    const cmb=(p.C.combo||[])[c.combo]||['jabW','jab'],PZ=DOJO.PZ,P=c.atkT>0?{...c.G,...(PZ[c.atkT>.13?cmb[0]:cmb[1]]||PZ.jab),hw:0,by:0}:{...c.G,sy:(c.G.sy||0)+Math.sin(c.walk||0)*.04};DOJO.r3Apply(c.M,P);
    const fl=c.flash>0;for(const m of c.M.mats)if(m.emissive)m.emissive.setHex(fl?0x553344:0x000000);
    const k=Math.max(0,c.hp/c.max),hy=c.y+2.55;c.bar.bg.position.set(c.x-.4,hy,c.z);c.bar.fg.position.set(c.x-.385,hy,c.z);c.bar.fg.scale.x=.77*k;c.bar.fg.material.color.setHex(c.ninja?0xe8e8f4:0xa08aff)}}
{const mt0=minionTick;minionTick=function(dt){mt0(dt);cloneTick(dt);ninjaTick(dt)}}
{const cm0=clearMatch;clearMatch=function(){for(const c of CLONES.slice())cloneRemove(c,false);return cm0.apply(this,arguments)}}
// la CPU a veces se confunde y persigue a un clon
{const ci0=cpuInput;cpuInput=function(p){const o=oppOf(p),cl=o?CLONES.filter(c=>c.owner===o):[];if(cl.length){p.foolT=(p.foolT||0)-1/60;
    if(p.foolT<=0){p.foolT=1.8+R()*1.5;p.foolC=R()<(cl[0].ninja?.65:.45)?cl[(R()*cl.length)|0]:null}const c=p.foolC;
    if(c&&CLONES.includes(c)){const ox=o.x,oz=o.z;o.x=c.x;o.z=c.z;try{return ci0(p)}finally{o.x=ox;o.z=oz}}}return ci0(p)}}

// ---------- EVASIÓN y ESCAPE ----------
{const hr0=hitRoll;hitRoll=function(a,o,A,fromNet,dx,dz){if(a&&o&&a!==o&&!A.thorn&&!A.dot){
    // sustitución: el golpe le pega a un tronco y apareces detrás de quien te atacó
    if(o.subT>0&&!o.remote){o.subT=0;if(o.fxOn)delete o.fxOn.sub;substitute(o,a);return false}
    // evasión: esquivas los próximos golpes físicos (también los críticos), la magia sí entra
    if(o.evadeT>0&&o.evadeN>0&&!A.magic){o.evadeN--;if(o.evadeN<=0){o.evadeT=0;if(o.fxOn)delete o.fxOn.evade}const s=R()<.5?1:-1,nx=-dz*s,nz=dx*s,g=groundAt(o.x+nx*.8,o.z+nz*.8);if(g!==null&&Math.abs(g-o.y)<.6){o.x+=nx*.8;o.z+=nz*.8}
      floatTxt(o,'💨 ¡esquiva!',0x7dffe0,.6);for(let i=0;i<6;i++)spark(o.x+(R()-.5)*.6,o.y+R()*2,o.z+(R()-.5)*.6,0x7dffe0,.35);return false}}
  return hr0(a,o,A,fromNet,dx,dz)}}
function substitute(o,a){const lg=new THREE.Mesh(new THREE.CylinderGeometry(.22,.24,1.1,10),new THREE.MeshStandardMaterial({color:0x7a5432,roughness:1}));lg.position.set(o.x,o.y+.6,o.z);lg.rotation.z=.3;scene.add(lg);
  for(let i=0;i<16;i++)spark(o.x+(R()-.5)*.9,o.y+R()*2,o.z+(R()-.5)*.9,0xe8e8f4,.55);setTimeout(()=>scene.remove(lg),1600);
  const bx=a.x-a.dir.x*1.1,bz=a.z-a.dir.z*1.1,g=groundAt(bx,bz);if(g!==null){o.x=bx;o.z=bz;o.y=g}const ddx=a.x-o.x,ddz=a.z-o.z,dd=Math.hypot(ddx,ddz)||1;o.dir={x:ddx/dd,z:ddz/dd};
  o.vx=o.vz=0;o.stun=0;o.inv=Math.max(o.inv,.35);o.critNext=true;floatTxt(o,'🪵 ¡Sustitución!',0xe8d8b0,.8);shockwave(o.x,o.y+.05,o.z,0xe8e8f4,1.8)}
function breakFree(p,S){const was=p.stun>0||p.sleepT>0;p.stun=0;p.sleepT=0;if(p.fxOn){delete p.fxOn.sleep;delete p.fxOn.stun}if(p.st){p.st.slow=0;p.st.freeze=0;p.st.fz=0;p.st.sand=0}
  for(const c of CAGES)if(c.target===p)c.t=Math.min(c.t,.05);p.inv=Math.max(p.inv,.3);setPB(p,'spd',1.35,2);aura(p,S.col,1.2);floatTxt(p,was?'⛓ ¡te liberas!':S.n,S.col,.8)}
function retreat(p,S){const bx=-p.dir.x,bz=-p.dir.z;p.vx=bx*(S.v||13);p.vz=bz*(S.v||13);p.vy=Math.max(p.vy||0,5.5);p.ground=false;p.inv=Math.max(p.inv,.45);if(p.st){p.st.slow=0;p.st.sand=0}
  for(const c of CAGES)if(c.target===p)c.t=Math.min(c.t,.05);setPB(p,'spd',1.3,2);for(let i=0;i<10;i++)spark(p.x+(R()-.5)*.6,p.y+R()*1.5,p.z+(R()-.5)*.6,S.col,.4);floatTxt(p,S.n,S.col,.7)}
function smokeBomb(p,S){const x0=p.x,z0=p.z,y0=p.y;for(let i=0;i<30;i++){const a=R()*6.28,r=R()*1.6;spark(x0+Math.cos(a)*r,y0+R()*2.4,z0+Math.sin(a)*r,i%3?0xbfc4cc:0x8a8e98,.9)}
  const sm=new THREE.Mesh(new THREE.SphereGeometry(1.6,14,10),new THREE.MeshBasicMaterial({color:0xc8ccd4,transparent:true,opacity:.55,depthWrite:false}));sm.position.set(x0,y0+1,z0);sm.scale.y=.8;scene.add(sm);
  const t0=performance.now();(function fade(){const k=(performance.now()-t0)/1800;if(k>=1){scene.remove(sm);return}sm.material.opacity=.55*(1-k);sm.scale.setScalar(1+k*.6);requestAnimationFrame(fade)})();
  const o=oppOf(p);let tx=p.x-p.dir.x*3.5,tz=p.z-p.dir.z*3.5;if(o&&!o.dead&&R()<.5){tx=o.x-o.dir.x*1.3;tz=o.z-o.dir.z*1.3}if(groundAt(tx,tz)!==null){p.x=tx;p.z=tz;p.y=groundAt(tx,tz)}
  p.vanT=S.dur;p.inv=Math.max(p.inv,.6);p.critNext=true;breakFree(p,{col:S.col,n:S.n});for(const e of enemiesOf(p))if(e&&!e.dead&&Math.hypot(e.x-x0,e.z-z0)<1.8&&e.cast)castBreak(e,'¡humo!');shake(.08)}
function shadowSwap(p,S){const cl=CLONES.filter(c=>c.owner===p);if(!cl.length){floatTxt(p,'sin clones',0xffffff,.6);return false}const o=oppOf(p);
  let best=cl[0];if(o)for(const c of cl)if(Math.hypot(c.x-o.x,c.z-o.z)>Math.hypot(best.x-o.x,best.z-o.z))best=c;const px=p.x,pz=p.z,py=p.y;p.x=best.x;p.z=best.z;p.y=best.y;best.x=px;best.z=pz;best.y=py;
  p.inv=Math.max(p.inv,.4);p.stun=0;for(const q of [p,best])for(let i=0;i<10;i++)spark(q.x+(R()-.5)*.6,q.y+R()*2,q.z+(R()-.5)*.6,0xe8e8f4,.45);floatTxt(p,S.n,S.col,.7);return true}
const ESC_ACTS=['breakfree'];
{const ra0=rpgActive;rpgActive=function(p,S){const a=S.act||'';
  if(a==='clone'){const lv=p._lv||1,n=S.nLv?S.nLv[Math.min(S.nLv.length,lv)-1]:(S.cnt||1);spawnClones(p,{n,hpK:S.hpK*(S.hpN?1/Math.max(1,n/4):1),dmgK:S.dmgN?S.dmgN/n:S.dmgK,life:S.life*(1+.08*(lv-1)),ninja:S.ninja});aura(p,S.col,1);return true}
  if(a==='evade'){p.evadeT=S.dur;p.evadeN=S.cnt;(p.fxOn||(p.fxOn={})).evade={em:'💨',t:S.dur};aura(p,S.col,1);floatTxt(p,S.cnt+' esquivas · '+S.dur+' s',S.col,.8);return true}
  if(a==='retreat'){retreat(p,S);return true}
  if(a==='breakfree'){breakFree(p,S);return true}
  if(a==='smoke'){smokeBomb(p,S);return true}
  if(a==='sub'){p.subT=S.dur;(p.fxOn||(p.fxOn={})).sub={em:'🪵',t:S.dur};aura(p,S.col,.8);floatTxt(p,S.n,S.col,.7);return true}
  if(a==='swap')return shadowSwap(p,S);
  return ra0(p,S)}}
// escapismo: se puede usar aunque estés aturdido o dormido
{const ks0=kitStep;kitStep=function(p,inp,dt,ctrl,nb,edge){ks0(p,inp,dt,ctrl,nb,edge);if(ctrl||p.dead||!(p.stun>0||p.sleepT>0))return;
  for(let j=0;j<KIT_VIS;j++){const i=(p.kpage||0)*KIT_VIS+j,e=(p.C.kit||[])[i];if(!e)continue;const c=kitCat(e),id=kitId(e),S=CAT[c]&&CAT[c][id];if(S&&ESC_ACTS.includes(S.act)&&inp['k'+(j+1)]&&!(p.kcd&&p.kcd[i]>0)){const st=p.stun,sl=p.sleepT;p.stun=0;p.sleepT=0;useKit(p,i,nb);if(!(p.kcd&&p.kcd[i]>0)){p.stun=st;p.sleepT=sl}}}}}
function ninjaTick(dt){for(const p of players){if(p.evadeT>0)p.evadeT-=dt;if(p.subT>0)p.subT-=dt;
    if(p.sleepT>0){p.sleepT-=dt;p.stun=Math.max(p.stun,.1);p.zT=(p.zT||0)-dt;if(p.zT<=0){p.zT=.7;floatTxt(p,'z',0xb8c8ff,.5)}if(p.fxOn&&p.fxOn.sleep)p.fxOn.sleep.t=p.sleepT;if(p.sleepT<=0&&p.fxOn)delete p.fxOn.sleep}
    else if(p.stun>.35&&!p.dead){(p.fxOn||(p.fxOn={})).stun={em:'💫',t:p.stun}}}}

// ---------- habilidades nuevas ----------
const SK5={sp:{
  kunaiTriple:{n:'Kunai triple',cls:'ninja',d:'Básica. Lanzas 3 kunai en abanico que desangran.',r:'comun',free:1,tier:1,cd:4,cost:20,em:'🗡',g:{t:'proj',n:3,spread:.16,tex:'dag',sc:[1,.5,1],spd:26,dmg:5,elem:'desangrar'}},
  kunaiSomnifero:{n:'Kunai somnífero',cls:'ninja',d:'Intermedia. Un kunai con veneno de sueño: duerme 2.5 s al que toque.',r:'raro',price:120,tier:2,cd:9,cost:26,em:'💤',g:{t:'proj',n:1,tex:'dag',sc:[1.1,.55,1],spd:28,dmg:3,sleep:2.5,elem:'dormir'}},
  danzaHoja:{n:'Danza de la hoja',cls:'ninja',req:'kunaiTriple',d:'Superior. 7 cortes relámpago alrededor; el último aturde 0.8 s.',r:'epico',price:240,tier:3,cd:10,cost:40,em:'🍃',g:{t:'ring',r:2,dmg:3.4,hits:7,gap:85,w:'spinW',s:'spin',stun:.8,col:0xd8ffd0}},
  golpeNuca:{n:'Golpe a la nuca',cls:'asesino',d:'Intermedia. Golpe seco que aturde 1.2 s.',r:'raro',price:110,tier:2,cd:9,cost:24,em:'💫',g:{t:'strike',w:'crossW',s:'cross',mul:1.25,kbm:.6,range:1.6,stun:1.2,col:0xffe07a}},
  palmaAturdidora:{n:'Palma aturdidora',cls:'monje',d:'Intermedia. Palmazo de chi que aturde 1 s.',r:'raro',price:110,tier:2,cd:8,cost:22,em:'🖐',g:{t:'strike',w:'crossW',s:'cross',mul:1.4,kbm:.9,range:1.6,stun:1,col:0xffb06a}},
  suenoProfundo:{n:'Sueño profundo',cls:'sabio',d:'Intermedia. Hechizo que duerme 4 s al elegido. Se corta si te pegan.',r:'raro',price:140,tier:2,cd:12,cost:30,em:'😴',cast:{t:1,int:1,tg:'one',dmg:2,sleep:4,col:0xb8c8ff,fx:'orb',spd:30}}},
 pw:{
  pasoRelampago:{n:'Paso relámpago',cls:'ninja',d:'Básica. Cruzas como rayo y cortas al pasar.',r:'comun',free:1,tier:1,cd:5,cost:22,em:'⚡',g:{t:'dash',w:'s1LungeW',s:'s1Lunge',mul:1.5,kbm:1.1,v:19,range:1.9,col:0xe8e8ff}},
  shurikenFuma:{n:'Shuriken Fuma',cls:'ninja',d:'Intermedia. Un shuriken gigante que corta mucho.',r:'raro',price:130,tier:2,cd:7,cost:30,em:'✴',g:{t:'proj',n:1,tex:'shuri',sc:[1.7,1.7,1],spd:19,dmg:12,elem:'corte'}},
  katon:{n:'Katon: gran bola de fuego',cls:'ninja',req:'shurikenFuma',d:'Superior. Escupes una bola de fuego enorme en la zona del rival. Se corta si te pegan.',r:'epico',price:260,tier:3,cd:14,cost:45,em:'🔥',cast:{t:.9,int:1,tg:'zone',r:2.6,dmg:17,hits:1,elem:'quemar',col:0xff7a2a,pose:'castHold'}},
  nieblaSueno:{n:'Niebla del sueño',cls:'mago',d:'Intermedia. Niebla mágica en la zona: duerme 2.8 s. Se corta si te pegan.',r:'raro',price:150,tier:2,cd:13,cost:34,em:'🌫',cast:{t:1.2,int:1,tg:'zone',r:2.4,dmg:1,hits:1,sleep:2.8,col:0xb8c8ff,pose:'castUp'}},
  bombaAturdidora:{n:'Bomba aturdidora',d:'Básica. Lanzas una bomba a la zona del rival: aturde 1.1 s.',r:'raro',price:110,tier:1,cd:12,cost:28,em:'💣',g:{t:'rain',r:2,dmg:4,stun:1.1,col:0xffe07a,delay:600}},
  polvoSomnifero:{n:'Polvo somnífero',d:'Intermedia. Nube de polvo en la zona del rival: duerme 3 s.',r:'epico',price:150,tier:2,cd:15,cost:32,em:'✨',g:{t:'rain',r:2.2,dmg:1,sleep:3,col:0xb8c8ff,delay:650}}},
 dp:{
  bombaHumo:{n:'Bomba de humo',cls:'ninja',d:'Básica. ¡Puf! Desapareces 2.5 s en el humo, te quita ataduras y apareces lejos o detrás del rival con el siguiente golpe crítico.',r:'comun',free:1,tier:1,cd:14,ico:'💨',em:'💨',dur:2.5,col:0xbfc4cc,act:'smoke'},
  kawarimi:{n:'Sustitución',cls:'ninja',d:'Intermedia. 4 s: el próximo golpe le pega a un tronco y apareces detrás de quien te atacó.',r:'raro',price:140,tier:2,cd:16,ico:'🪵',em:'🪵',dur:4,col:0xe8d8b0,act:'sub'},
  bunshin:{n:'Bunshin: clon',cls:'ninja',d:'Intermedia. Un clon casi idéntico a ti (60% de tu daño, 90% de tu vida) que lanza shuriken y explota al caer. 14 s.',r:'epico',price:160,tier:2,cd:22,cost:35,ico:'🥷',em:'🥷',col:0xe8e8f4,act:'clone',cnt:1,hpK:.9,dmgK:.6,life:14,ninja:1},
  kageBunshin:{n:'Kage Bunshin: legión de sombras',cls:'ninja',req:'bunshin',d:'Superior. De 2 a 4 clones según el nivel (Nv1 2, Nv3 3, Nv5 4). Cada uno con 1/3 de tu vida y tus bondades; entre más son, menos pega cada uno. Lanzan shuriken y explotan.',r:'legend',price:300,tier:3,cd:26,cost:50,ico:'👥',em:'👥',col:0xe8e8f4,act:'clone',nLv:[2,2,3,3,4],hpK:1/3,dmgN:1.25,life:12,ninja:1},
  cambioSombra:{n:'Cambio de sombra',cls:'ninja',req:'kawarimi',d:'Superior. Cambias de lugar con tu clon más lejano al instante (necesitas clones).',r:'epico',price:220,tier:3,cd:7,ico:'🔄',em:'🔄',col:0xe8e8f4,act:'swap'},
  dobleSombra:{n:'Doble sombra',cls:'asesino',d:'Intermedia. Un clon con la mitad de tus virtudes pero mucha vida (80% de la tuya). 12 s.',r:'epico',price:170,tier:2,cd:22,cost:35,ico:'👤',em:'👤',col:0x8a6aff,act:'clone',cnt:1,hpK:.8,dmgK:.5,life:12},
  legionSombras:{n:'Legión de sombras',cls:'asesino',req:'dobleSombra',d:'Superior. De 2 a 4 clones según el nivel (Nv1 2, Nv3 3, Nv5 4), cada uno con 1/4 de tu vida y todas tus bondades; entre más son, más débil pega cada uno. 10 s.',r:'legend',price:280,tier:3,cd:26,cost:50,ico:'👥',em:'👥',col:0x8a6aff,act:'clone',nLv:[2,2,3,3,4],hpK:.25,dmgN:1,life:10},
  pasoFantasma:{n:'Paso fantasma',cls:'asesino',d:'Básica. 3 s: esquivas los próximos 3 golpes físicos.',r:'raro',price:90,tier:1,cd:15,ico:'👻',em:'👻',dur:3,cnt:3,col:0xb46bff,act:'evade'},
  evasionPerfecta:{n:'Evasión perfecta',d:'Intermedia. 3 s: esquivas los próximos 2 golpes físicos, hasta críticos. La magia sí te pega.',r:'raro',price:130,tier:2,cd:15,ico:'💨',em:'💨',dur:3,cnt:2,col:0x7dffe0,act:'evade'},
  retirada:{n:'Retirada',d:'Básica. Saltas hacia atrás sin que te peguen, rompes jaulas y lentitud y corres 30% más 2 s.',r:'comun',free:1,tier:1,cd:12,ico:'↩',em:'↩',col:0x9fffd8,act:'retreat',v:13},
  escapismo:{n:'Escapismo',d:'Intermedia. Te sueltas de todo: aturdido, dormido, congelado, lento o encerrado. Se puede usar aunque estés aturdido o dormido.',r:'epico',price:150,tier:2,cd:20,ico:'⛓',em:'⛓',col:0xffe8a0,act:'breakfree'},
  huidaMercader:{n:'Huida del mercader',cls:'mercante',d:'Básica. Sueltas monedas, saltas atrás y corres 30% más 2 s.',r:'comun',free:1,tier:1,cd:12,ico:'💰',em:'💰',col:0xffd23a,act:'retreat',v:12}}};
Object.assign(CAT.sp,SK5.sp);Object.assign(CAT.pw,SK5.pw);Object.assign(CAT.dp,SK5.dp);
for(const c of ['sp','pw'])for(const id in SK5[c]){const S=SK5[c][id];if(S.cast)S.d+=' · Casteo '+S.cast.t.toFixed(1)+' s '+(S.cast.tg==='zone'?'(zona)':'(individual)')+(S.cast.int?' · se interrumpe':' · no se interrumpe')}
Object.assign(CAT.dp.clones,{d:'Invocas 2 copias tuyas que pelean 7 s (1/4 de tu vida y 30% de tu daño cada una). Cualquiera la puede usar; el asesino y el ninja tienen mejores.',act:'clone',cnt:2,hpK:.25,dmgK:.3,life:7});
// invocaciones viejas de clones (jefes) usan el nuevo sistema
{const sm0=summon;summon=function(p,kind,n,life){if(kind==='clon')return spawnClones(p,{n,hpK:.2,dmgK:.3,life});return sm0(p,kind,n,life)}}
// los proyectiles de habilidad: shuriken giran
{const sh0=shoot;shoot=function(p,a,tex,sc,spd,life,A,boom){sh0(p,a,tex,sc,spd,life,A,boom);if(tex===T_shuri&&projs.length)projs[projs.length-1].spin=true}}

// ---------- NINJA: profesión, armas y ropa ----------
CAT.cls.ninja={n:'Ninja',d:'Sigilo y velocidad: kunai, shuriken, kusarigama y ninjato. Domina los clones mejor que nadie (sus clones parecen él, lanzan shuriken y explotan), escapa con humo y sustitución y duerme a sus rivales.',r:'epico',price:300,color:'#2a2e3e',speed:5.5,weight:.84,dmg:.98,kb:.88,cd:.84,em:'🥷',
  combo:[['jabW','jab',.75],['crossW','cross',.8],['spinW','spin']],kit:{head:'hachimaki',face:'mascaraNinja',torso:'shinobi',back:'pergamino',neck:'ninguno',arm:'tekko',legs:'hakamaNinja',feet:'tabi',weapon:'kunai',sp:'kunaiTriple',pw:'pasoRelampago',dp:'bombaHumo',cu:'venda'}};
CLS_BASE.ninja={agi:5,des:3,fue:1,flee:.04};CLS_DISC.ninja='sombra';CLS_FX.ninja=0xc8ccff;
CAT.cls.ninja.d+=' Bonus base: '+stTxt(CLS_BASE.ninja);
Object.assign(CAT.weapon,{
  kunai:{n:'Kunai',cls:'ninja',d:'Cuchillos ninja en las dos manos: los ataques más rápidos.',r:'comun',free:1,range:1.3,dmg:.72,kb:.7,cd:.6},
  shuriken:{n:'Shuriken',cls:'ninja',d:'Estrellas que giran: lanzas una y en el remate tres.',r:'raro',price:120,ranged:'shuriken',range:8,dmg:.62,kb:.45,cd:.62},
  kusarigama:{n:'Kusarigama',cls:'ninja',d:'Hoz con cadena: alcance largo y cortes que giran.',r:'epico',price:170,range:2.3,dmg:1.02,kb:.95,cd:1}});
Object.assign(WGRIP,{kunai:'dagger',shuriken:'dagger',kusarigama:'sword1'});Object.assign(WEAPON_ELEM,{kunai:'desangrar',shuriken:'corte',kusarigama:'desangrar'});
for(const id of ['kunai','shuriken','kusarigama']){const w=CAT.weapon[id];w.el=WEAPON_ELEM[id];w.d+=' Daño: '+ELEM[w.el].em+' '+ELEM[w.el].n+'.'}
CLS_WPN.ninja=['kunai','shuriken','kusarigama','ninjato'];
Object.assign(CAT.head,{hachimaki:{n:'Hachimaki',cls:'ninja',d:'Banda con placa de metal en la frente.',r:'comun',free:1,hp:3,st:{agi:1},mods:{}},
  capuchaNinja:{n:'Capucha ninja',cls:'ninja',d:'Capucha negra que tapa todo menos los ojos.',r:'raro',price:90,hp:4,st:{agi:1,des:1},res:{dormir:.15},mods:{}}});
Object.assign(CAT.face,{mascaraNinja:{n:'Máscara ninja',cls:'ninja',d:'Tapa boca y nariz: no respiras el polvo de sueño.',r:'comun',free:1,st:{des:1},res:{dormir:.2},mods:{}}});
Object.assign(CAT.torso,{shinobi:{n:'Traje shinobi',cls:'ninja',d:'Ropa ninja ligera con faja roja: +6% de velocidad.',r:'comun',free:1,hp:6,st:{agi:2},res:{desangrar:.1},mods:{speed:1.06}},
  kusariKatabira:{n:'Cota de malla ninja',cls:'ninja',d:'Malla de cadenas debajo del traje: aguanta cortes sin pesar mucho.',r:'epico',price:160,hp:16,st:{def:2,agi:1},res:{corte:.2,desangrar:.15},mods:{take:.94}}});
Object.assign(CAT.arm,{tekko:{n:'Tekko',cls:'ninja',d:'Protectores de metal en los antebrazos.',r:'comun',free:1,hp:4,st:{def:1,des:1},mods:{block:.05}}});
Object.assign(CAT.legs,{hakamaNinja:{n:'Pantalón ninja',cls:'ninja',d:'Pantalón amarrado con vendas en las espinillas.',r:'comun',free:1,st:{agi:1},mods:{}}});
Object.assign(CAT.feet,{tabi:{n:'Tabi',cls:'ninja',d:'Calzado de dedo separado: pasos silenciosos, +4% de velocidad.',r:'comun',free:1,st:{agi:1},mods:{speed:1.04}}});
Object.assign(CAT.back,{pergamino:{n:'Pergamino de jutsus',cls:'ninja',d:'Rollo sellado en la espalda: +5% de poder de habilidades.',r:'comun',free:1,st:{esp:1},mods:{pwr:1.05}}});
Object.assign(CAT.neck.amuleto,{res:{...(CAT.neck.amuleto.res||{}),dormir:.15}});
SETS.ninja={n:'Juego del Ninja',em:'🥷',pieces:{head:'hachimaki',face:'mascaraNinja',torso:'shinobi',arm:'tekko',legs:'hakamaNinja',feet:'tabi',weapon:'kunai'},b:[[2,'+8% velocidad',{speed:1.08}],[4,'+10% de esquivar',{dodge:.1}],[6,'Tus clones duran 30% más y resistes el sueño',{res:{dormir:.3}}]]};
PRESETS.ninja={...preset('Kage','angel','ninja',{color:'#2a2e3e',hairColor:'#0e0c10'}),disc:'sombra'};
// ropa ninja en el modelo
const NAVY=0x1e2230;
{const tc0=torsoColors;torsoColors=function(o,cl){if(o==='shinobi'||o==='kusariKatabira')return {shirt:NAVY,sleeve:0x22283a,vest:0x1a1e2a,refl:0x3a4258,strap:0x8a1e1e,dark:0x12141c,pocket:0x1a1e2a};return tc0(o,cl)}}
{const tp0=torsoPieces;torsoPieces=function(M,ch,cl){const o=ch.torso;if(o!=='shinobi'&&o!=='kusariKatabira')return tp0(M,ch,cl);const S=M.spine,P=M.hips;
  sashT(M,0x9a1e1e);piece(DOJO.rbGeo(3,26,1.6,.6),0x9a1e1e,P,[-4,-10,17],[0,0,.2]);for(const z of [-1,1])piece(DOJO.rbGeo(2,30,2,.6),0x2a3044,S,[16,40,z*5],[z*.5,0,0]);
  if(o==='kusariKatabira'){const mail=new THREE.MeshStandardMaterial({color:0x5a5e68,metalness:.8,roughness:.4,wireframe:true});const m=new THREE.Mesh(new THREE.SphereGeometry(19,16,10,0,Math.PI*2,Math.PI*.25,Math.PI*.4),mail);m.position.set(0,34,0);m.scale.set(.95,1.4,1.05);S.add(m)}}}
{const hp0=headPieces;headPieces=function(M,ch,cl){const h=ch.head,H=M.head;if(h==='hachimaki'){piece(new THREE.TorusGeometry(13.7,2.3,6,24),NAVY,H,[.5,17,0],[Math.PI/2,0,-.08],[1,1.05,1]);piece(DOJO.rbGeo(2,6,10,.8),0xb8bcc6,H,[15,18.5,0],null,null,.6,{metal:1});
    for(const z of [-2.5,2.5])piece(DOJO.rbGeo(14,2,3,.8),NAVY,H,[-20,14,z],[0,z*.12,-.6]);return}
  if(h==='capuchaNinja'){hood(M,NAVY,false);return}return hp0(M,ch,cl)}}
{const fp0=facePieces;facePieces=function(M,ch){if(ch.face==='mascaraNinja'){piece(new THREE.CylinderGeometry(14.2,15,7.5,18,1,true,Math.PI/2-1.25,2.5),NAVY,M.head,[.6,4.6,0]);return}return fp0(M,ch)}}
{const ap0=armPieces;armPieces=function(M,ch){if(ch.arm==='tekko'){for(const s of [M.arm.f,M.arm.n]){piece(new THREE.CylinderGeometry(6.6,6,15,12,1,true,-Math.PI/2-.8,1.6+Math.PI*.6),0x4a4e58,s.fo,[0,-28,0],null,null,.8,{metal:1});piece(DOJO.rbGeo(11,9,12,3),NAVY,s.hand,[-1,0,0],null,null,.6)}return}return ap0(M,ch)}}
{const lp0=legPieces;legPieces=function(M,ch,cl){if(ch.legs==='hakamaNinja'){for(const s of [M.leg.f,M.leg.n]){piece(new THREE.CylinderGeometry(7.4,6.8,22,12),0x2a3044,s.sh,[0,-22,0],null,null,.6);for(const y of [-14,-22,-30])piece(new THREE.TorusGeometry(7.3,.8,5,14),0xd8d0c0,s.sh,[0,y,0],[Math.PI/2,0,0],null,.3)}return}return lp0(M,ch,cl)}}
{const ft0=feetPieces;feetPieces=function(M,ch){if(ch.feet==='tabi'){for(const s of [M.leg.f,M.leg.n]){piece(DOJO.rbGeo(22,7,14,3),0x14161e,s.ft,[6,-1,0],null,null,.6);piece(DOJO.rbGeo(1,7.5,1.2,.3),0x3a3e4a,s.ft,[14,-1,-2],null,null,0)}return}return ft0(M,ch)}}
{const bp0=backPieces;backPieces=function(M,ch,cl){if(ch.back==='pergamino'){const g=new THREE.Group();M.spine.add(g);g.position.set(-17,24,0);g.rotation.set(0,0,.35);piece(new THREE.CylinderGeometry(4.6,4.6,34,14),0xe8dcb8,g,[0,0,0],[Math.PI/2,0,0]);
    for(const z of [-17,17])piece(new THREE.CylinderGeometry(5.4,5.4,2,14),0x9a1e1e,g,[0,0,z],[Math.PI/2,0,0]);piece(new THREE.TorusGeometry(25,1.2,6,24),0x3a2618,M.spine,[0,28,0],[0,0,.9],[.7,1,1]);return}return bp0(M,ch,cl)}}
// armas ninja en el modelo
{const wm0=weaponModel;weaponModel=function(M,w){if(!['kunai','shuriken','kusarigama'].includes(w))return wm0(M,w);const hf=M.arm.f.hand,hn=M.arm.n.hand,rz=-Math.PI/2;M.wpn=[];
  const mk=(hand,build)=>{const g=new THREE.Group();hand.add(g);g.position.set(-1,0,0);build(g);g.rotation.set(0,0,rz);M.wpn.push({g,rz,n:hand===hn});return g};
  const kunai=g=>{piece(new THREE.CylinderGeometry(1.2,1.2,10,8),0x2a1e1e,g,[0,0,0]);piece(new THREE.TorusGeometry(2.4,.6,6,12),0x8a8e98,g,[0,-6.5,0],null,null,.4,{metal:1});
    piece(new THREE.ConeGeometry(3.2,20,4),0x8a8e98,g,[0,15,0],[0,Math.PI/4,0],[1,1,.32],.6,{metal:1})};
  const star=g=>{for(let i=0;i<4;i++)piece(new THREE.ConeGeometry(1.8,8,3),0xb8bcc6,g,[Math.cos(i*Math.PI/2)*4,6+Math.sin(i*Math.PI/2)*4,0],[0,0,i*Math.PI/2-Math.PI/2],[1,1,.3],.4,{metal:1});piece(new THREE.CylinderGeometry(2,2,1,10),0x2a2a30,g,[0,6,0],[Math.PI/2,0,0])};
  if(w==='kunai'){mk(hf,kunai);mk(hn,kunai)}
  else if(w==='shuriken'){mk(hf,star);mk(hn,g=>{for(let k=0;k<3;k++){const s=new THREE.Group();s.position.set(0,k*1.4,0);g.add(s);star(s)}})}
  else mk(hf,g=>{piece(new THREE.CylinderGeometry(1.4,1.4,30,8),0x4a2e1e,g,[0,6,0]);piece(new THREE.TorusGeometry(10,1.1,4,16,Math.PI*.7),0xb8bcc6,g,[-8,22,0],[0,0,Math.PI*.15],[1,1,.35],.6,{metal:1});
      for(let i=0;i<6;i++)piece(new THREE.TorusGeometry(1.4,.4,4,8),0x6a6e78,g,[0,-10-i*2.6,0],[0,i%2?Math.PI/2:0,0],null,0,{metal:1});piece(new THREE.SphereGeometry(2.6,8,6),0x4a4e58,g,[0,-27,0],null,null,.4,{metal:1})})}}
// shuriken como arma a distancia
{const ws0=weaponShot;weaponShot=function(p,fin){const A=p.C.atk;if(A.ranged!=='shuriken')return ws0(p,fin);const sm=shotMul(p),a0=Math.atan2(p.dir.z,p.dir.x),D={dmg:A.dmg*(fin?1.25:1)*sm.dmg*pbv(p,'hawk'),kb:A.kb*(fin?1.2:.7),normal:1},n=fin?3:1;
  for(let i=0;i<n;i++)shoot(p,a0+(i-(n-1)/2)*.17,T_shuri,[.62,.62,1],21,.5*sm.life*pbv(p,'hawkL'),D);sfx('shot')}}

// ---------- SECCIONES DEL EQUIPO: Ropa · Armaduras · Armería · Accesorios, cada una con su propio cuarto 3D ----------
Object.assign(PARTS,{ropa:{n:'👕 Ropa',cats:['torso','head','legs','feet'],flt:(c,id)=>id==='ninguno'||!isArmorItem(c,id)},
  armaduras:{n:'🛡 Armaduras',cats:['torso','head','arm','legs','feet'],flt:(c,id)=>isArmorItem(c,id)},
  accesorios:{n:'💍 Accesorios',cats:['face','neck','back','arm'],flt:(c,id)=>id==='ninguno'||!isArmorItem(c,id)}});
Object.assign(PARTS.arms,{n:'⚔ Armería',cats:['weapon','ench']});
Object.assign(PART_CAM,{ropa:{h:3.3,y:1.45},armaduras:{h:3.3,y:1.45},accesorios:{h:3,y:1.5},arms:{h:3.4,y:1.5}});CAT_NAMES.torso='Torso';
PART_GROUPS.length=0;PART_GROUPS.push(['Apariencia',['general','look']],['Equipo',['ropa','armaduras','arms','accesorios']],['Combate',['pose','stats','skills']]);
visibleIds=(f=>(cat,c)=>{const L=f(cat,c),P=PARTS[CREATE.part];return P&&P.flt?L.filter(id=>P.flt(cat,id)):L})(visibleIds);
{const sp0=setPart;setPart=function(p){return sp0({torso:'ropa',legs:'ropa',head:'ropa'}[p]||p)}}
const SEC_ROOM={ropa:'sastreria',armaduras:'salaArmaduras',arms:'armeria',accesorios:'joyeria'};
const ROOM_INFO={sastreria:{n:'La Sastrería',tip:'Telas, maniquíes y espejo: pruébate ropa de todas las profesiones.'},salaArmaduras:{n:'La Sala de Armaduras',tip:'Armaduras de placas, mallas y escudos en sus soportes.'},
  armeria:{n:'La Armería',tip:'Armas de cada profesión en la pared, con la fragua del herrero.'},joyeria:{n:'La Joyería',tip:'Vitrinas con anillos, amuletos, máscaras, capas y bufandas.'}};
function mannequin(g,x,z,ry,over,skinCol){const ch=preset('Maniquí','fel',over.cls||'novato',{...over});const def=defFrom(ch),Mo=DOJO.r3Build(def);dressModel(Mo,def);const sk=Mo.skinHex;
  for(const m of Mo.mats){if(m.color&&sk!=null&&m.color.getHex()===sk)m.color.setHex(skinCol||0xe8dcc8)}
  const w=new THREE.Group();w.add(Mo.root);Mo.root.visible=true;w.scale.setScalar(MSCALE*.92);const G={...DOJO.guardOf({def})};G.hw=0;G.by=0;DOJO.r3Apply(Mo,G);
  const ped=new THREE.Group();ped.position.set(x,0,z);ped.rotation.y=ry;g.add(ped);const base=new THREE.Mesh(new THREE.CylinderGeometry(.42,.48,.18,20),M({color:0x2a2420,roughness:.6}));base.position.y=.09;ped.add(base);
  w.position.y=.18;ped.add(w);return ped}
function weaponRack(g,x,z,ry,list){const r=new THREE.Group();r.position.set(x,0,z);r.rotation.y=ry;g.add(r);const board=new THREE.Mesh(new THREE.BoxGeometry(2.9,2.4,.1),M({color:0x5a3a22,roughness:1}));board.position.y=1.5;r.add(board);for(const y of [.5,2.5]){const bar=new THREE.Mesh(new THREE.BoxGeometry(2.9,.08,.16),M({color:0xc8963a,metalness:.6,roughness:.4}));bar.position.set(0,y,.08);r.add(bar)}
  list.forEach((w,i)=>{const fake={arm:{f:{hand:new THREE.Group(),fo:new THREE.Group()},n:{hand:new THREE.Group(),fo:new THREE.Group()}},mats:[]};OUTMATS=fake.mats;try{weaponModel(fake,w)}catch(e){return}
    const hold=new THREE.Group();hold.add(fake.arm.f.hand);const gr=WGRIP[w],lng=gr==='spear'||gr==='staff2'||gr==='gun2'||gr==='gunL';hold.scale.setScalar(MSCALE*(lng?.75:1.25));hold.rotation.z=lng?Math.PI:Math.PI/2;hold.position.set(-1.2+i*.34,1.05,.12);r.add(hold)});return r}
function roomShell(id,floorCol,wallCol,trim){const W=12,D=12,g=new THREE.Group(),m={id,name:ROOM_INFO[id].n,desc:ROOM_INFO[id].tip,W,D,group:g,floats:[],room:1};
  m.H=gridArr(W,D,0);m.PH=gridArr(W,D,0);m.ground=gridGround(m);const cx=W/2,cz=D/2;
  const fl=new THREE.Mesh(new THREE.CircleGeometry(6,40),M({color:floorCol,roughness:.9}));fl.rotation.x=-Math.PI/2;fl.position.set(cx,0,cz);fl.receiveShadow=true;g.add(fl);
  const rug=new THREE.Mesh(new THREE.CircleGeometry(1.3,32),M({color:trim,roughness:1}));rug.rotation.x=-Math.PI/2;rug.position.set(cx,.01,cz+1);g.add(rug);
  const wall=new THREE.Mesh(new THREE.CylinderGeometry(6,6,5,40,1,true),M({color:wallCol,roughness:1,side:THREE.BackSide}));wall.position.set(cx,2.5,cz);g.add(wall);
  const tr=new THREE.Mesh(new THREE.TorusGeometry(5.95,.06,6,60),M({color:trim}));tr.rotation.x=Math.PI/2;tr.position.set(cx,1.1,cz);g.add(tr);
  plight(g,0xfff0d8,1.1,16,cx+1,4.5,cz+2);plight(g,0xffd8a8,.6,10,cx-2,2.5,cz-2);
  m.spawn=[{x:cx-1.5,z:cz+1,col:'#ff6a5a'},{x:cx+1.5,z:cz+1,col:'#5aa8ff'}];m.center=new THREE.Vector3(cx,.5,cz);m.preview={x:cx,z:cz+1};
  g.visible=false;scene.add(g);MAPS[id]=m;return {m,g,cx,cz}}
// los maniquíes se acomodan atrás del peleador (del lado que ve la cámara)
function ringPos(cx,cz,i,n,r){const a=Math.PI*1.25+(i-(n-1)/2)*(Math.PI*.9/Math.max(1,n-1)),x=cx+Math.cos(a)*r,z=cz+1+Math.sin(a)*r;return [x,z,-a-Math.PI/2]}
const ROOM_BUILD={
  sastreria(){const {m,g,cx,cz}=roomShell('sastreria',0x8a5a3a,0xd8c0a0,0x9a2a3a);const outfits=[{cls:'mago',torso:'mago',head:'sombreroMago',legs:'tunicaLarga'},{cls:'monje',torso:'monje',neck:'rosario'},{cls:'arquero',torso:'arquero',head:'capuchaArquero',back:'carcaj',feet:'botasAltas'},{cls:'pistolero',torso:'gabardina',head:'sombreroVaquero'},{cls:'sabio',torso:'sabio',head:'aroSabio'}];
    const peds=outfits.map((o,i)=>{const [x,z,ry]=ringPos(cx,cz,i,outfits.length,3.1);return mannequin(g,x,z,ry,{...o,weapon:'punos'})});
    const cols=[0xc83a3a,0x3a6ac8,0xe8c84a,0x3aa85a,0x8a3ac8,0xe8e0d0];for(let i=0;i<6;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.9,12),M({color:cols[i],roughness:1}));b.rotation.z=Math.PI/2;const a=Math.PI*.75+i*.09;b.position.set(cx+Math.cos(a)*5.3,.5+(i%3)*.38,cz+Math.sin(a)*5.3);g.add(b)}
    const mir=new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.4),new THREE.MeshStandardMaterial({color:0xd8e8f4,metalness:.95,roughness:.05}));const a=Math.PI*1.75;mir.position.set(cx+Math.cos(a)*5.7,1.6,cz+Math.sin(a)*5.7);mir.lookAt(cx,1.6,cz);g.add(mir);
    m.update=(dt,t)=>peds.forEach((p,i)=>p.rotation.y+=dt*.25*(i%2?1:-1));return m},
  salaArmaduras(){const {m,g,cx,cz}=roomShell('salaArmaduras',0x6a6660,0x8a8478,0x2a4a8a);const outfits=[{cls:'caballero',torso:'caballero',head:'cascoCaballero',legs:'grebas',feet:'botasPlacas',arm:'escudoBrazo'},{cls:'paladin',torso:'paladin',head:'cascoPaladin',legs:'grebas',feet:'botasPlacas'},{cls:'novato',torso:'gladiador',arm:'guanteletes'},{cls:'ninja',torso:'kusariKatabira',arm:'tekko',head:'hachimaki'}];
    const peds=outfits.map((o,i)=>{const [x,z,ry]=ringPos(cx,cz,i,outfits.length,3.1);return mannequin(g,x,z,ry,{...o,weapon:'punos'},0x9a9488)});
    for(let i=0;i<5;i++){const a=Math.PI*.95+i*.38,bn=new THREE.Mesh(new THREE.PlaneGeometry(.8,1.8),M({color:[0x8a1e1e,0x1e3a8a,0xe8c84a,0x1e6a3a,0x5a1e8a][i],side:THREE.DoubleSide,roughness:1}));bn.position.set(cx+Math.cos(a)*5.8,2.6,cz+Math.sin(a)*5.8);bn.lookAt(cx,2.6,cz);g.add(bn)}
    const tl=[];for(const a of [Math.PI*1.05,Math.PI*1.45,Math.PI*1.85]){const x=cx+Math.cos(a)*5.6,z=cz+Math.sin(a)*5.6;const f=new THREE.Mesh(new THREE.ConeGeometry(.12,.35,8),new THREE.MeshBasicMaterial({color:0xffa040}));f.position.set(x,2.1,z);g.add(f);tl.push(plight(g,0xff9a4a,.8,6,x,2.2,z))}
    m.update=(dt,t)=>{peds.forEach((p,i)=>p.rotation.y+=dt*.2*(i%2?1:-1));tl.forEach((l,i)=>l.intensity=.8+Math.sin(t*9+i*2)*.12)};return m},
  armeria(){const {m,g,cx,cz}=roomShell('armeria',0x5a4a3a,0x6a5a4a,0xc8963a);
    const sets=[['espadaLarga','claymore','katana','mandoble','espadaFlamigera','gladius','cimitarra','sableTrueno'],['alabarda','naginata','tridente','lanzaDragon','lanzaCorta','lanza','hachaDoble','guadana'],['dagaCurva','estilete','colmilloHielo','katarJamadhar','kunaiSello','ninjato','arcoElfico','rifle']];
    const racks=sets.map((L,i)=>{const [x,z,ry]=ringPos(cx,cz,i,3,3.7);return weaponRack(g,x,z,ry,L.filter(w=>CAT.weapon[w]))});
    const anv=new THREE.Mesh(new THREE.BoxGeometry(.7,.35,.35),M({color:0x3a3a40,metalness:.7,roughness:.4}));anv.position.set(cx+2.6,.6,cz-1.6);g.add(anv);const st=new THREE.Mesh(new THREE.CylinderGeometry(.18,.25,.45,8),M({color:0x4a3a2a}));st.position.set(cx+2.6,.22,cz-1.6);g.add(st);
    const fo=new THREE.Mesh(new THREE.BoxGeometry(1.2,1,1),M({color:0x5a4a44,roughness:1}));fo.position.set(cx-3.2,.5,cz+2.2);g.add(fo);const glow=new THREE.Mesh(new THREE.PlaneGeometry(.7,.4),new THREE.MeshBasicMaterial({color:0xff7a2a}));glow.position.set(cx-2.59,.5,cz+2.2);glow.rotation.y=Math.PI/2;g.add(glow);
    const fl=plight(g,0xff7a2a,1.2,7,cx-2.4,.8,cz+2.2);m.update=(dt,t)=>{fl.intensity=1.1+Math.sin(t*11)*.2+Math.sin(t*5.3)*.1;racks.forEach((r,i)=>r.position.y=Math.sin(t*1.2+i)*.03)};return m},
  joyeria(){const {m,g,cx,cz}=roomShell('joyeria',0x2a1a2e,0x3a1e3e,0xe8c84a);const gems=[];
    for(let i=0;i<4;i++){const [x,z,ry]=ringPos(cx,cz,i,4,2.9);const v=new THREE.Group();v.position.set(x,0,z);v.rotation.y=ry;g.add(v);
      const tb=new THREE.Mesh(new THREE.BoxGeometry(.9,.8,.6),M({color:0x1a1210,roughness:.5}));tb.position.y=.4;v.add(tb);const gl=new THREE.Mesh(new THREE.BoxGeometry(.88,.5,.58),new THREE.MeshStandardMaterial({color:0xd8f0ff,transparent:true,opacity:.18,roughness:0,metalness:.2}));gl.position.y=1.05;v.add(gl);
      const it=[()=>new THREE.TorusGeometry(.09,.025,6,16),()=>new THREE.OctahedronGeometry(.1),()=>new THREE.TorusGeometry(.12,.015,6,20),()=>new THREE.IcosahedronGeometry(.09)][i];const col=[0xd8dde6,0xff4a6a,0xe8c84a,0x6ad8ff][i];
      for(let k=0;k<3;k++){const gm=new THREE.Mesh(it(),new THREE.MeshStandardMaterial({color:col,metalness:.8,roughness:.2,emissive:col,emissiveIntensity:.25}));gm.position.set(-.28+k*.28,.95,0);v.add(gm);gems.push(gm)}}
    const bust=mannequin(g,cx-3.2,cz-.6,Math.PI*.3,{cls:'asesino',torso:'plebeyo',face:'mascara',neck:'bufanda',back:'capaSombras',weapon:'punos'},0x3a2a3e);
    const bust2=mannequin(g,cx+.2,cz-3.3,Math.PI*1.05,{cls:'sabio',torso:'sabio',neck:'amuleto',head:'diadema',face:'lentes',weapon:'punos'},0x3a2a3e);
    const ch=new THREE.Group();ch.position.set(cx,4.2,cz);g.add(ch);for(let i=0;i<10;i++){const a=i/10*6.28,c=new THREE.Mesh(new THREE.OctahedronGeometry(.08),new THREE.MeshBasicMaterial({color:0xfff2c8}));c.position.set(Math.cos(a)*.7,-.2-Math.sin(i)*.1,Math.sin(a)*.7);ch.add(c)}
    plight(g,0xffe0f0,.8,10,cx,3.6,cz);m.update=(dt,t)=>{gems.forEach((gm,i)=>{gm.rotation.y=t*1.4+i;gm.position.y=.95+Math.sin(t*2+i)*.03});ch.rotation.y=t*.2;bust.rotation.y+=dt*.15;bust2.rotation.y-=dt*.15};return m}};
function roomMap(id){if(!MAPS[id]&&ROOM_BUILD[id]){const sv=OUTMATS;try{ROOM_BUILD[id]()}catch(e){console.error(e)}OUTMATS=sv}return MAPS[id]?id:null}
{const ct0=creatorTick;creatorTick=function(){ct0();if(game.state!=='menu')return;const r=inCreate()&&SEC_ROOM[CREATE.part]?roomMap(SEC_ROOM[CREATE.part]):null,want=r||pickMap('own');
  if(MAPS[want]&&MAP!==MAPS[want]){selectMap(want);const tip=document.getElementById('roomTip');if(tip)tip.remove();if(r){const d=document.createElement('div');d.id='roomTip';d.innerHTML='<b>'+MAPS[r].name+'</b><span>'+MAPS[r].desc+'</span>';document.body.appendChild(d);setTimeout(()=>d.classList.add('out'),3200);setTimeout(()=>d.remove(),4200)}}}}
// las salas no son arenas: si alguien quedó con una guardada, regresa a su casa
if(MAPS[save.map]&&MAPS[save.map].room)save.map='auto';
Object.assign(window.__dbg||{},{CLONES,spawnClones,sleepOn,rpgActive:(p,S)=>rpgActive(p,S),hit:(...a)=>hit(...a),specFrom:c=>specFrom(c),aspdOf,setPart:p=>setPart(p),roomMap,genSpecial:(p,S,k)=>genSpecial(p,S,k),cloneZone,preset:(...a)=>preset(...a)});
Object.assign(window.__dbg||{},{DOJO,dressModel:(M,d)=>dressModel(M,d),defFrom:c=>defFrom(c),MSCALE,CLS_HOME,CLS_BASE,CLS_WPN,SETS,ELEM,STATS,DISC,PRESETS});
