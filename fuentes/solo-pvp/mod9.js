// ===================== MOD 9: habilidades ordenadas por tipo, repulsión y la Plataforma del Gran Torneo =====================
// 1) Cada habilidad dice qué es: ACTIVA (la tocas en la barra) o PASIVA (se equipa aparte y funciona sola),
//    y para qué sirve (daño, repulsión, control, movilidad, defensa, mejora, invocación).
// 2) Habilidades de repulsión nuevas para quien pelea de lejos: arquero, pistolero, mago, sabio, paladín y ninja.
// 3) Escenario nuevo: una plataforma de losas de piedra; si tocas el pasto, quedas fuera.

// ---------- 1) clasificación ----------
const FN9={dmg:{n:'Daño',em:'💥'},rep:{n:'Repulsión',em:'🌀'},ctl:{n:'Control',em:'💫'},mov:{n:'Movilidad y escape',em:'🏃'},def:{n:'Defensa y cura',em:'🛡'},buf:{n:'Mejora',em:'✨'},sum:{n:'Invocación',em:'👥'}};
const ACT_MOV=new Set(['retreat','evade','breakfree','roll','vanish','burrow','smoke','sub','swap','haste','speed','agility','stalk']);
const ACT_DEF=new Set(['shield','armor','steel','fortress','acero','nullz','cleanse','wind','taunt']);
const ACT_BUF=new Set(['buff','berserk','might','warsong','vamp','thorns','furia']);
const ID_CTL=new Set(['silencio','suenoProfundo','nieblaSueno','kunaiSomnifero','golpeNuca','palmaAturdidora','bombaAturdidora','polvoSomnifero','arrastreLanza','jaula','quiebraArmas','plagio']);
const ID_REP=new Set(['palmaSismica','muroFuego','cargaEscudo','carroEmbestida','onda','rugidoBronce','terremoto']);
function fnOf9(cat,id){const S=CAT[cat]&&CAT[cat][id];if(!S)return [];const F=new Set(),g=S.g||{},c=S.cast||{};
  if(cat==='sp'||cat==='pw'){if(g.dmg||g.mul||c.dmg||(!S.g&&!S.cast))F.add('dmg');if(g.heal||c.heal)F.add('def')}
  if(S.rep||ID_REP.has(id)||(g.kb||0)>=1.6||['cone','pushproj','backshot','sanctum','nova'].includes(g.t)||['fuego','estacas'].includes(c.field))F.add('rep');
  if(ID_CTL.has(id)||(g.stun||0)>=.5||g.sleep||c.sleep||c.stun||['hielo','arena','agua'].includes(c.field)||S.act==='cage'||g.t==='pull')F.add('ctl');
  if(ACT_MOV.has(S.act)||g.t==='dash'||g.t==='leap'||g.t==='backshot'||S.speed)F.add('mov');
  if(ACT_DEF.has(S.act)||S.amt||S.hot||S.healNow||S.heal||(S.pb&&S.pb.take<1)||S.take||c.tg==='self')F.add('def');
  if(ACT_BUF.has(S.act)||S.cdBoost||S.shot||S.dmg||(S.pb&&(S.pb.dmg||S.pb.spd))||S.crit)F.add('buf');
  if(S.act==='clone'||/^sum_/.test(S.act||''))F.add('sum');
  if(!F.size)F.add(cat==='dp'?'buf':'dmg');return [...F]}
// cuándo funciona cada pasiva
const TRIG9={atk:{n:'Al atacar',em:'🗡',d:'Se disparan solas cuando tú conectas golpes.',ks:['onCombo','steal']},
  hit:{n:'Al recibir golpes',em:'🛡',d:'Se disparan solas cuando te pegan o cuando te cubres.',ks:['onHit','reflect','parry']},
  near:{n:'Al acercarse el rival',em:'🌀',d:'Se disparan solas cuando el rival entra a tu espacio.',ks:['onEngage','repel']},
  low:{n:'Con poca vida',em:'❤',d:'Se encienden solas cuando vas perdiendo.',ks:['lowHP','lowShield']},
  always:{n:'Siempre activas',em:'♻',d:'Trabajan todo el tiempo, sin hacer nada.',ks:['regen','regenSP','pulseHeal']}};
function trigOf9(P){for(const t in TRIG9)if(TRIG9[t].ks.includes(P&&P.k))return t;return 'always'}

// ---------- 2) habilidades de repulsión ----------
Object.assign(PERK_TXT,{'g-cone':['empuje +25%','alcance +25%'],'g-pushproj':['empuje +25%','la flecha frena más'],'g-backshot':['salto 25% más largo','+1 flecha'],'g-sanctum':['círculo +20% más grande','dura +2 s'],'g-nova':['empuje +20%','radio +25%']});
const SK9={sp:{
  flechaRepulsion:{n:'Flecha de repulsión',cls:'arquero',d:'Flecha cargada de viento: avienta lejos al rival y lo frena un instante.',r:'raro',price:100,cd:6,cost:24,em:'🌬',g:{t:'pushproj',dmg:5,spd:28,kb:2.6,stun:.3,tex:'arrow',sc:[1.9,.5,1],col:0xbff0ff}},
  saltoRetirada:{n:'Salto de retirada',cls:'arquero',d:'Saltas hacia atrás y, en el aire, disparas una flecha que empuja al rival.',r:'comun',free:1,cd:7,cost:22,em:'🦘',g:{t:'backshot',v:11,dmg:4,kb:1.8,n:1,col:0x9fffc0}},
  escopetazo:{n:'Escopetazo de rechazo',cls:'pistolero',d:'Disparo corto en abanico: pega fuerte de cerca y avienta al rival.',r:'raro',price:110,cd:7,cost:26,em:'💥',g:{t:'cone',r:3.2,ang:1.9,dmg:8,kb:2.8,col:0xffb05a}},
  empujeEscudo:{n:'Empuje de escudo',cls:'paladin',d:'Golpe de escudo al frente: empuja y aturde.',r:'comun',free:1,cd:6,cost:22,em:'🛡',g:{t:'cone',r:2.2,ang:1.6,dmg:5,kb:2.6,stun:.4,col:0xfff0a0}},
  palmaViento:{n:'Palma de viento',cls:'ninja',d:'Una palmada de aire que avienta al rival lejos de ti.',r:'raro',price:100,cd:6.5,cost:22,em:'🍃',g:{t:'cone',r:3,ang:1.4,dmg:3,kb:3,col:0xbfffd8}}},
 pw:{
  novaEscarcha:{n:'Nova de escarcha',cls:'mago',d:'Explota hielo a tu alrededor: empuja a todos y los congela.',r:'raro',price:140,cd:12,cost:40,em:'❄',rep:1,g:{t:'nova',r:3,dmg:6,kb:2.2,elem:'congelar',col:0xcfefff}},
  circuloSagrado:{n:'Círculo sagrado',cls:'sabio',d:'Un círculo de luz alrededor tuyo por 5 s: el rival que intente entrar sale rebotado.',r:'raro',price:140,cd:16,cost:40,em:'🔆',g:{t:'sanctum',r:2.4,dur:5,dmg:2,col:0xfff2a0}}}};
Object.assign(CAT.sp,SK9.sp);Object.assign(CAT.pw,SK9.pw);
// cerca de estacas del arquero: como el muro de fuego, pero de madera y sangra
CAT.pw.cercaEstacas={n:'Cerca de estacas',cls:'arquero',d:'Clavas una cerca de estacas por 6 s entre tú y el rival: no lo deja pasar, lo empuja y lo hace sangrar. · Casteo 0.8 s (zona) · se interrumpe',r:'epico',price:190,cd:14,cost:38,em:'🪵',cast:{t:.8,int:1,tg:'zone',field:'estacas',r:2.75,len:5.5,dur:6,col:0xc8a070}};
// pasivas: rechazo cuando el rival se te mete
Object.assign(CAT.pas,{
  espacioVital:{n:'Espacio vital',d:'Cuando el rival se te pega a menos de 1.6 m, lo empuja una onda (cada 14 s).',r:'raro',price:150,tier:2,em:'🌀',k:'repel',r9:1.6,dmg:2,kb:2,cd:14,col:0xbfe8ff},
  vientoCazador:{n:'Viento del cazador',cls:'arquero',only:['arquero'],d:'Arquero: cuando el rival se te pega a menos de 1.8 m, una ráfaga lo avienta y lo frena (cada 9 s).',r:'epico',price:180,tier:2,em:'🦅',k:'repel',r9:1.8,dmg:3,kb:2.6,stun:.25,cd:9,col:0x9fffc0}});
// el genérico «r» de rareza no debe chocar con el radio: el radio va en r9

function coneHit9(p,G,k){const dx0=p.dir.x,dz0=p.dir.z,ca=Math.cos((G.ang||1.6)/2);
  for(let i=0;i<14;i++){const a=Math.atan2(dz0,dx0)+(R()-.5)*(G.ang||1.6),r=.6+R()*G.r;spark(p.x+Math.cos(a)*r,p.y+.9+R()*.8,p.z+Math.sin(a)*r,G.col,.5)}
  shockwave(p.x+dx0*1.2,p.y+.05,p.z+dz0*1.2,G.col,G.r*1.4);shake(.12);
  if(game.state!=='play')return;damageProps(p.x+dx0*G.r*.5,p.z+dz0*G.r*.5,G.r*.6,G.dmg*k*1.6,0,0,false);
  for(const e of enemiesOf(p)){if(!e||e.dead)continue;const dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz)||.01;if(d>G.r||Math.abs(e.y-p.y)>1.4)continue;if((dx*dx0+dz*dz0)/d<ca&&d>.9)continue;
    e.inv=Math.min(e.inv,0);hit(p,e,dx,dz,{dmg:G.dmg*k,kb:G.kb,stun:G.stun,elem:G.elem,push:G.kb*5})}}
{const h0=hit;hit=function(a,o,dx,dz,A,fromNet){const r0=o&&o.recoil;h0(a,o,dx,dz,A,fromNet);if(!A||!A.push||!o||o.remote||o.dead||o.recoil===r0)return;
  const n=Math.hypot(dx,dz)||1,k=(o.armorT>0?.4:1)*(o.C&&o.C.mods.take<1?.75:1);o.pvx9=dx/n*A.push*k;o.pvz9=dz/n*A.push*k;o.vx=o.pvx9;o.vz=o.pvz9;o.mvx2=0;o.mvz2=0;o.pushT9=.3}}
function sanctum9(p,G){addField(p,'luz',p.x,p.z,{r:G.r,dur:G.dur,dmg:G.dmg,col:G.col})}
{const gs0=genSpecial;genSpecial=function(p,S,k){const G0=S&&!S.cast&&!S.copy&&S.g;if(!G0||!['cone','pushproj','backshot','sanctum','nova'].includes(G0.t))return gs0(p,S,k);
  skTrack(p,S);const lv=p._lv||1,five=lv>=5,G={...G0};
  if(lv>=3){if(G.t==='cone'){G.kb*=1.25;if(five)G.r*=1.25}else if(G.t==='pushproj'){G.kb*=1.25;if(five)G.stun=(G.stun||0)+.25}else if(G.t==='backshot'){G.v*=1.25;if(five)G.n=2}else if(G.t==='sanctum'){G.r*=1.2;if(five)G.dur+=2}}
  if(G.t==='cone'){p.atk={w:'crossW',s:'cross',n:1,sp:1};p.poseT=ATK_T;p.hitT=-1;coneHit9(p,G,k);return true}
  if(G.t==='pushproj'){p.atk={w:'crossW',s:'cross',n:1,sp:1};p.hitT=-1;const a=Math.atan2(p.dir.z,p.dir.x);shoot(p,a,TEXS[G.tex||'arrow'](),G.sc,G.spd,.9,{dmg:G.dmg*k,kb:G.kb,stun:G.stun,push:G.kb*5});for(let i=0;i<6;i++)spark(p.x+p.dir.x*(.6+i*.3),p.y+1.3,p.z+p.dir.z*(.6+i*.3),G.col,.35);return true}
  if(G.t==='backshot'){p.atk={w:'crossW',s:'cross',n:1,sp:1};p.hitT=-1;p.vx=-p.dir.x*G.v;p.vz=-p.dir.z*G.v;p.vy=6.5;p.ground=false;shockwave(p.x,p.y+.05,p.z,G.col,1.6);
    setTimeout(()=>{if(game.state!=='play'&&game.state!=='menu')return;const a=Math.atan2(p.dir.z,p.dir.x);for(let i=0;i<(G.n||1);i++)shoot(p,a+(i-((G.n||1)-1)/2)*.12,TEXS.arrow(),[1.7,.45,1],27,.9,{dmg:G.dmg*k,kb:G.kb,stun:.2,push:G.kb*5})},180);return true}
  if(G.t==='nova'){p.atk={w:'hadoW',s:'hado',n:1,sp:1};p.hitT=-1;p.poseT=.3;if(lv>=3){G.kb*=1.2;if(five)G.r*=1.25}setTimeout(()=>{if(game.state==='play')ringHit(p,G.r,{dmg:G.dmg*k,kb:G.kb,elem:G.elem,push:G.kb*5},G.col)},120);return true}
  if(G.t==='sanctum'){p.atk={w:'hadoW',s:'hado',n:1,sp:1};p.hitT=-1;p.poseT=.3;sanctum9(p,G);aura(p,G.col,1);return true}}}

// campos nuevos: «estacas» (línea que no deja pasar) y «luz» (círculo que rechaza)
const T_stake9=(()=>{const c=makeCanvas(32,32),g=c.getContext('2d');g.fillStyle='#8a6038';g.fillRect(0,0,32,32);for(let i=0;i<32;i+=4){g.fillStyle=i%8?'#7a5230':'#9a6e44';g.fillRect(i,0,2,32)}return new THREE.CanvasTexture(c)})();
const FIELDS9=[];
{const af0=addField;addField=function(owner,type,x,z,C){if(type!=='estacas'&&type!=='luz')return af0(owner,type,x,z,C);
  if(type==='estacas'){const ddx=x-owner.x,ddz=z-owner.z,dd=Math.hypot(ddx,ddz);const ux=dd>.2?ddx/dd:owner.dir.x,uz=dd>.2?ddz/dd:owner.dir.z,k=Math.max(1.6,Math.min(3.5,dd*.5));x=owner.x+ux*k;z=owner.z+uz*k}
  const y=(groundAt(x,z)??owner.y??0)+.04,g=new THREE.Group();g.position.set(x,y,z);scene.add(g);const F={owner,type,x,z,y,g,t:C.dur||6,T:C.dur||6,r:C.r||2.4,side:new Map(),dmg:C.dmg||0};
  if(type==='estacas'){let nx=x-owner.x,nz=z-owner.z;const nl=Math.hypot(nx,nz)||1;nx/=nl;nz/=nl;if(nl<.2){nx=owner.dir.x;nz=owner.dir.z}F.nx=nx;F.nz=nz;F.tx=-nz;F.tz=nx;F.len=C.len||5.5;F.st=[];
    const wood=new THREE.MeshStandardMaterial({map:T_stake9,roughness:.9}),tip=new THREE.MeshStandardMaterial({color:0xd8c0a0,roughness:.8}),n=Math.round(F.len/.42);
    for(let i=0;i<n;i++){const u=(i/(n-1)-.5)*F.len,s=new THREE.Group(),h=1.1+R()*.35;const b=new THREE.Mesh(new THREE.CylinderGeometry(.09,.11,h,7),wood);b.position.y=h/2;s.add(b);const t=new THREE.Mesh(new THREE.ConeGeometry(.1,.3,7),tip);t.position.y=h+.15;s.add(t);
      s.position.set(F.tx*u,-1.4,F.tz*u);s.rotation.set(F.nx*.22*(i%2?1:-1)*.6,0,-F.nz*.22*(i%2?1:-1)*.6);s.traverse(o=>{if(o.isMesh){o.castShadow=true}});g.add(s);F.st.push(s)}
    for(const q of enemiesOf(owner))if(q){const v=(q.x-x)*F.nx+(q.z-z)*F.nz;F.side.set(q,v<0?-1:1)}
    floatTxt(owner,'🪵 cerca de estacas',0xc8a070,.8)}
  else{const disc=new THREE.Mesh(new THREE.CircleGeometry(F.r,40),new THREE.MeshBasicMaterial({color:C.col||0xfff2a0,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));disc.rotation.x=-Math.PI/2;g.add(disc);F.disc=disc;
    const wall=new THREE.Mesh(new THREE.CylinderGeometry(F.r,F.r,2.2,40,1,true),new THREE.MeshBasicMaterial({color:C.col||0xfff2a0,transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));wall.position.y=1.1;g.add(wall);F.wall=wall;
    F.follow=owner;floatTxt(owner,'🔆 círculo sagrado',0xfff2a0,.8)}
  FIELDS9.push(F);return F}}
function field9Tick(dt){for(let i=FIELDS9.length-1;i>=0;i--){const F=FIELDS9[i];F.t-=dt;const fade=Math.min(1,F.t/.5),grow=Math.min(1,(F.T-F.t)/.25);
    if(F.t<=0||(game.state!=='play'&&game.state!=='over')){scene.remove(F.g);FIELDS9.splice(i,1);continue}
    const E=enemiesOf(F.owner).filter(q=>q&&!q.dead&&!q.remote);
    if(F.type==='estacas'){F.st.forEach((s,j)=>{s.position.y=-1.4*(1-grow)-(1-fade)*1.4});
      for(const q of E){const dx=q.x-F.x,dz=q.z-F.z,u=dx*F.tx+dz*F.tz,v=dx*F.nx+dz*F.nz;
        if(Math.abs(u)>F.len/2+.35||Math.abs(q.y-F.y)>1.8||Math.abs(v)>.7){F.side.set(q,Math.sign(v)||1);continue}
        const sd=F.side.get(q)||(Math.sign(v)||1);q.x=F.x+F.tx*u+F.nx*sd*.74;q.z=F.z+F.tz*u+F.nz*sd*.74;q.vx=F.nx*sd*5.5;q.vz=F.nz*sd*5.5;
        if(!(q._stT>0)){q._stT=.6;q.pct+=3*(q.C.mods.take||1);q.noHit=0;q.hpFlash=.2;dmgPop(q,3,'dot',0xd0202a);const S=q.st||(q.st={});S.bleed=Math.max(S.bleed||0,3);S.bleedN=Math.min(5,(S.bleedN||0)+1);floatTxt(q,'🪵 ¡no puedes pasar!',0xc8a070,.6);updateHud()}}
      for(const q of players)if(q&&q._stT>0)q._stT-=dt;continue}
    // círculo sagrado: sigue a su dueño y saca a quien intente entrar
    const o=F.follow;if(o&&!o.dead){F.x=o.x;F.z=o.z;F.y=(o.ground?o.y:(groundAt(o.x,o.z)??o.y))+.04;F.g.position.set(F.x,F.y,F.z)}
    F.disc.material.opacity=.22*fade;F.wall.material.opacity=(.14+Math.sin(performance.now()/160)*.05)*fade;F.wall.scale.set(grow,1,grow);
    if(R()<.4){const a=R()*6.28;spark(F.x+Math.cos(a)*F.r,F.y+.2+R()*1.8,F.z+Math.sin(a)*F.r,0xfff2a0,.3)}
    for(const q of E){const dx=q.x-F.x,dz=q.z-F.z,d=Math.hypot(dx,dz)||.01;if(d>F.r+.25||Math.abs(q.y-F.y)>2)continue;const nx=dx/d,nz=dz/d;
      q.x=F.x+nx*(F.r+.3);q.z=F.z+nz*(F.r+.3);q.vx=nx*7;q.vz=nz*7;
      if(!(q._lzT>0)){q._lzT=.8;if(F.dmg){q.pct+=F.dmg*(q.C.mods.take||1);q.noHit=0;dmgPop(q,F.dmg,'dot',0xfff2a0);updateHud()}spark(q.x,q.y+1.2,q.z,0xfff2a0,.8);floatTxt(q,'🔆 ¡rebotas!',0xfff2a0,.6)}}
    for(const q of players)if(q&&q._lzT>0)q._lzT-=dt/Math.max(1,FIELDS9.length)}}
{const ft0=fieldTick;fieldTick=function(dt){ft0(dt);field9Tick(dt)}}

// pasiva «repel»: cuando el rival se mete a tu espacio, lo empuja
{const st0=stateTick;stateTick=function(p,dt){st0(p,dt);if(!p||p.remote||p.dead||game.state!=='play')return;
  if(p.pushT9>0){p.pushT9-=dt;const f=.45+.55*Math.max(0,p.pushT9)/.3;p.vx=p.pvx9*f;p.vz=p.pvz9*f;p.mvx2=0;p.mvz2=0}
  for(const P of pasList(p)){if(P.k!=='repel')continue;let best=null,bd=1e9;for(const e of enemiesOf(p)){if(!e||e.dead)continue;const d=Math.hypot(e.x-p.x,e.z-p.z);if(d<(P.r9||1.6)&&Math.abs(e.y-p.y)<1.3&&d<bd){bd=d;best=e}}
    if(best&&pasReady(p,P)){const dx=best.x-p.x||p.dir.x,dz=best.z-p.z||p.dir.z;shockwave(p.x,p.y+.05,p.z,P.col,3.2);for(let i=0;i<12;i++){const a=R()*6.28;spark(p.x+Math.cos(a)*.8,p.y+.4+R()*1.4,p.z+Math.sin(a)*.8,P.col,.45)}
      best.inv=Math.min(best.inv,0);hit(p,best,dx,dz,{dmg:P.dmg*PW(p),kb:P.kb,stun:P.stun,push:P.kb*5});pasFire(p,P)}}}}

// ---------- 1b) la clasificación en el creador ----------
(function css9(){const s=document.createElement('style');s.textContent=`
.kt9{display:flex;flex-wrap:wrap;gap:4px;margin:3px 0 2px}.kt9 .b9{font-style:normal;font-size:10px;font-weight:700;padding:1px 6px;border-radius:9px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);white-space:nowrap}
.kt9 .b9.act{background:rgba(232,180,90,.2);border-color:rgba(232,180,90,.6);color:#ffe2a8}.kt9 .b9.pas{background:rgba(110,220,160,.18);border-color:rgba(110,220,160,.55);color:#bfffd8}.kt9 .b9.rep{background:rgba(120,200,255,.2);border-color:rgba(120,200,255,.6);color:#cfefff}
.kf9{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}.kf9 button{font-size:11px;padding:4px 9px;border-radius:14px}.kf9 button.on{background:var(--gold,#e8b45a);color:#1a1208}
.legend9{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0}.legend9 div{font-size:11px;line-height:1.35;padding:6px 8px;border-radius:9px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}.legend9 b{display:block;font-size:12px}
.legend9 button{margin-top:4px;font-size:11px;padding:3px 8px}.pg9 h4{margin:10px 0 2px}.pg9 .mut{margin:0 0 4px}
@media (max-width:720px){.legend9{grid-template-columns:1fr}}`;document.head.appendChild(s)})();
CAT_NAMES.kit='⚡ Activas (barra)';CAT_NAMES.pas='♻ Pasivas (solas)';
const legend9=()=>'<div class="legend9"><div><b>⚡ Activas</b>Van en tu barra y <u>tú las tocas</u> (teclas 1–5). Gastan SP y tienen recarga.<br><button class="pt" data-go9="kit">Ver activas</button></div><div><b>♻ Pasivas</b>Se equipan aparte (hasta 3) y <u>funcionan solas</u>: al atacar, al recibir golpes, cuando el rival se acerca, con poca vida o siempre.<br><button class="pt" data-go9="pas">Ver pasivas</button></div></div>';
const badges9=(cat,id)=>{const S=CAT[cat][id];const f=fnOf9(cat,id).map(k=>'<span class="b9'+(k==='rep'?' rep':'')+'">'+FN9[k].em+' '+FN9[k].n+'</span>').join('');
  return '<div class="kt9"><span class="b9 act">⚡ ACTIVA · '+(cat==='sp'?'especial':cat==='pw'?'poder':'dopa')+(S.cast?' · con casteo':'')+'</span>'+f+'</div>'};
function wireLegend9(el_){el_.querySelectorAll('[data-go9]').forEach(b=>b.onclick=()=>{CREATE.cat[CREATE.part]=b.dataset.go9;renderCreate()})}
{const ke0=kitEditor;kitEditor=function(c,el_,h){ke0(c,el_,h);const kf=CREATE.kf||'sp',flt=CREATE.kfn9||'all';
  const tabs=el_.querySelector('.tabs .kft')&&el_.querySelector('.kft').parentNode;
  if(tabs){const bar=document.createElement('div');bar.className='kf9';bar.innerHTML='<button class="pt'+(flt==='all'?' on':'')+'" data-f="all">Todas</button>'+Object.keys(FN9).map(k=>'<button class="pt'+(flt===k?' on':'')+'" data-f="'+k+'">'+FN9[k].em+' '+FN9[k].n+'</button>').join('');tabs.after(bar);
    bar.querySelectorAll('button').forEach(b=>b.onclick=()=>{CREATE.kfn9=b.dataset.f;renderCreate()})}
  let shown=0;el_.querySelectorAll('.kit-it[data-id]').forEach(b=>{const id=b.dataset.id;if(!CAT[kf][id])return;const d=b.querySelector('div');if(d&&!d.querySelector('.kt9')){const st=d.querySelector('strong');st.insertAdjacentHTML('afterend',badges9(kf,id))}
    const ok=flt==='all'||fnOf9(kf,id).includes(flt);b.style.display=ok?'':'none';if(ok)shown++});
  const kl=el_.querySelector('.klist');if(kl&&!shown)kl.insertAdjacentHTML('afterbegin','<p class="mut">No hay habilidades de ese tipo en esta pestaña; prueba otra pestaña.</p>');
  const tip=el_.querySelector('p.tip');if(tip)tip.insertAdjacentHTML('beforebegin',legend9());wireLegend9(el_)}}
{const rc0=renderCreate;renderCreate=function(){rc0();if(CREATE.part!=='skills')return;const el_=document.getElementById('createBody');if(!el_)return;const cat=CREATE.cat&&CREATE.cat.skills;
  if(cat!=='pas')return;const grid=el_.querySelector('.tgrid');if(!grid)return;const tip=el_.querySelector('p.tip');if(tip)tip.insertAdjacentHTML('beforebegin',legend9());wireLegend9(el_);
  const wrap=document.createElement('div');wrap.className='pg9';const tiles=[...grid.querySelectorAll('.tile[data-id]')];
  for(const t in TRIG9){const mine=tiles.filter(b=>trigOf9(CAT.pas[b.dataset.id])===t);if(!mine.length)continue;const T=TRIG9[t];
    wrap.insertAdjacentHTML('beforeend','<h4>'+T.em+' '+T.n+'</h4><p class="mut tip">'+T.d+' Sólo una de cada tipo de efecto a la vez.</p>');const g=document.createElement('div');g.className='tgrid';mine.forEach(b=>{b.insertAdjacentHTML('beforeend','<u class="tr9">♻ PASIVA</u>');g.appendChild(b)});wrap.appendChild(g)}
  grid.replaceWith(wrap)}}

// ---------- 3) Plataforma del Gran Torneo ----------
(function(){const W=28,D=28,g=new THREE.Group(),m={id:'torneo',name:'La Plataforma del Gran Torneo',desc:'Placa de losas de piedra en medio del pasto, con gradas llenas y el gran salón al fondo. Si tocas el pasto, quedas fuera.',W,D,group:g,floats:[]};
  const P0=7,P1=20,onPlat=(x,z)=>x>=P0&&x<=P1&&z>=P0&&z<=P1;
  m.H=gridArr(W,D,(x,z)=>onPlat(x,z)?1:0);m.PH=gridArr(W,D,0);
  const tileT=canvasT(64,64,(c,w,h)=>{c.fillStyle='#c4bca8';c.fillRect(0,0,w,h);for(let i=0;i<260;i++){const v=200+(R()*40|0);c.fillStyle='rgba('+v+','+(v-6)+','+(v-18)+',.35)';c.fillRect(R()*w,R()*h,2,2)}
    c.strokeStyle='#6e6858';c.lineWidth=3;c.strokeRect(1.5,1.5,w-3,h-3);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.beginPath();c.moveTo(4,5);c.lineTo(w-5,5);c.stroke();
    if(R()<.5){c.strokeStyle='rgba(90,84,70,.4)';c.beginPath();c.moveTo(R()*w,R()*h);c.lineTo(R()*w,R()*h);c.stroke()}});
  const grassT=canvasT(64,64,(c,w,h)=>{c.fillStyle='#4f9a3a';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){c.fillStyle=R()<.5?'#5fae45':'#3f8430';c.fillRect(R()*w,R()*h,1,3)}});
  const stoneS=M({color:0xa8a090,roughness:.95}),stoneTop=M({map:tileT,roughness:.9}),grassTop=M({map:grassT,roughness:1}),dirt=M({color:0x5a4430,roughness:1});
  buildColumns(m,g,{mats:{plat:[stoneS,stoneS,stoneTop,stoneS,stoneS,stoneS],grass:[dirt,dirt,grassTop,dirt,dirt,dirt]},kind:(x,z)=>onPlat(x,z)?'plat':'grass',bottom:()=>-1});
  // pasto que sigue más allá (sólo se ve; afuera de la cuadrícula ya estás fuera)
  {const gt=canvasT(64,64,(c,w,h)=>{c.fillStyle='#4a9236';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){c.fillStyle=R()<.5?'#56a340':'#3d7e2c';c.fillRect(R()*w,R()*h,1,3)}},[60,60]);const gp=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({map:gt,roughness:1}));gp.rotation.x=-Math.PI/2;gp.position.set(W/2,-.03,D/2);gp.receiveShadow=true;g.add(gp)}
  // cielo de día
  const sky=canvasT(8,128,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2a6ad8');gr.addColorStop(.55,'#7ab8f0');gr.addColorStop(1,'#d8ecff');c.fillStyle=gr;c.fillRect(0,0,w,h)});
  const dome=new THREE.Mesh(new THREE.SphereGeometry(70,24,12),new THREE.MeshBasicMaterial({map:sky,side:THREE.BackSide,fog:false,depthWrite:false}));dome.position.set(W/2,-6,D/2);g.add(dome);
  const clouds=[];
  const hemi=new THREE.HemisphereLight(0xcfe8ff,0x4a7a30,.3);g.add(hemi);const sun=new THREE.DirectionalLight(0xfff2d8,.35);sun.position.set(W/2+12,26,D/2-14);sun.target.position.set(W/2,0,D/2);g.add(sun);g.add(sun.target);
  // borde de la placa: marco de piedra y escalones al frente y atrás (sólo adorno)
  const trim=M({color:0xb8b09c,roughness:.9});for(const [x,z,w,d] of [[W/2,P0-.08,14.3,.16],[W/2,P1+1.08,14.3,.16],[P0-.08,D/2,.16,14.3],[P1+1.08,D/2,.16,14.3]]){const b=new THREE.Mesh(new THREE.BoxGeometry(w,.12,d),trim);b.position.set(x,1.06,z);g.add(b)}
  for(const sgn of [-1,1])for(let k=0;k<3;k++){const st=new THREE.Mesh(new THREE.BoxGeometry(3.2,.33*(3-k),.5),stoneS);st.position.set(W/2,.165*(3-k),(sgn<0?P0-.25-k*.5:P1+1.25+k*.5));st.receiveShadow=true;g.add(st)}
  // faroles de piedra en las esquinas
  for(const [x,z] of [[P0-1.5,P0-1.5],[P1+2.5,P0-1.5],[P0-1.5,P1+2.5],[P1+2.5,P1+2.5]]){const l=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.35,.45,1.3,8),stoneS);b.position.y=.65;l.add(b);const bx=new THREE.Mesh(new THREE.BoxGeometry(.7,.55,.7),M({color:0xfff2c8,emissive:0xffc860,emissiveIntensity:.6}));bx.position.y=1.55;l.add(bx);
    const cap=new THREE.Mesh(new THREE.ConeGeometry(.65,.5,4),stoneS);cap.position.y=2.07;cap.rotation.y=Math.PI/4;l.add(cap);l.position.set(x,0,z);g.add(l)}
  // gradas con público a los lados
  const standM=M({color:0xa89a84,roughness:.95}),crowd=[];const shirt=[0xd8402a,0x2a6ad8,0xe8c23a,0x3aa84a,0xf2f2f2,0x8a3ab8,0xe87a2a,0x2ab8b8];
  const stand=(cx,cz,len,rot)=>{const sg=new THREE.Group();sg.position.set(cx,0,cz);sg.rotation.y=rot;for(let r=0;r<4;r++){const s=new THREE.Mesh(new THREE.BoxGeometry(len,.5,1),standM);s.position.set(0,.25+r*.5,r*1);s.receiveShadow=true;sg.add(s);
      const s2=new THREE.Mesh(new THREE.BoxGeometry(len,.25+r*.5,1),standM);s2.position.set(0,(.25+r*.5)/2-.12,r*1);sg.add(s2);
      for(let i=0;i<len/.55-1;i++){if(R()<.15)continue;const pg=new THREE.Group();const bd=new THREE.Mesh(new THREE.BoxGeometry(.32,.45,.24),M({color:shirt[(R()*shirt.length)|0]}));bd.position.y=.22;pg.add(bd);
        const hd=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),M({color:[0xf0c8a0,0xc8946a,0x8a5a3a,0xe8b890][(R()*4)|0]}));hd.position.y=.58;pg.add(hd);pg.position.set(-len/2+.5+i*.55,.5+r*.5,r*1);sg.add(pg);crowd.push({o:pg,b:pg.position.y,ph:R()*6.28,sp:3+R()*4})}}
    g.add(sg)};
  stand(W/2,-2.6,22,0);stand(-2.6,D/2,22,Math.PI/2);stand(W+2.6,D/2,22,-Math.PI/2);
  // el gran salón al fondo: base, pilares rojos y techos de dos pisos
  const hall=new THREE.Group();hall.position.set(W/2,0,D+9);const wallM=M({color:0xf2ead8,roughness:.9}),red=M({color:0xb8281e,roughness:.6}),roofM=M({color:0x2a6a5a,roughness:.7}),goldM=M({color:0xe8b84a,metalness:.6,roughness:.35});
  const base=new THREE.Mesh(new THREE.BoxGeometry(18,1.2,8),stoneS);base.position.y=.6;hall.add(base);const body=new THREE.Mesh(new THREE.BoxGeometry(15,5,6),wallM);body.position.y=3.7;hall.add(body);
  for(let i=0;i<7;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.28,.3,5,10),red);p.position.set(-7.2+i*2.4,3.7,-3.2);hall.add(p)}
  const roof1=new THREE.Mesh(new THREE.ConeGeometry(12.5,3,4,1),roofM);roof1.rotation.y=Math.PI/4;roof1.scale.set(1.45,1,.75);roof1.position.y=7.6;hall.add(roof1);
  const top=new THREE.Mesh(new THREE.BoxGeometry(7,2.6,3.4),wallM);top.position.y=9.6;hall.add(top);const roof2=new THREE.Mesh(new THREE.ConeGeometry(6.5,2.6,4,1),roofM);roof2.rotation.y=Math.PI/4;roof2.scale.set(1.4,1,.75);roof2.position.y=12;hall.add(roof2);
  const orb=new THREE.Mesh(new THREE.SphereGeometry(.45,12,10),goldM);orb.position.y=13.5;hall.add(orb);
  const sign=canvasT(256,64,(c,w,h)=>{c.fillStyle='#b8281e';c.fillRect(0,0,w,h);c.strokeStyle='#e8b84a';c.lineWidth=5;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#ffe8a8';c.font='bold 30px Cinzel, serif';c.textAlign='center';c.textBaseline='middle';c.fillText('GRAN TORNEO',w/2,h/2+2)});
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(6,1.5),new THREE.MeshBasicMaterial({map:sign}));sg.position.set(0,6.6,-3.32);sg.rotation.y=Math.PI;hall.add(sg);hall.rotation.y=Math.PI;hall.traverse(o=>{if(o.isMesh)o.castShadow=true});g.add(hall);
  // estandartes y palmeras
  const banners=[];const banT=canvasT(32,96,(c,w,h)=>{c.fillStyle='#e8b84a';c.fillRect(0,0,w,h);c.fillStyle='#b8281e';c.fillRect(3,3,w-6,h-14);c.fillStyle='#ffe8a8';c.beginPath();for(let i=0;i<10;i++){const r=i%2?5:11,a=-Math.PI/2+i*Math.PI/5;c.lineTo(16+Math.cos(a)*r,34+Math.sin(a)*r)}c.fill()});
  for(const [x,z] of [[P0-3.5,-5.5],[P1+4.5,-5.5],[-5.5,P0-3],[W+5.5,P0-3],[-5.5,P1+4],[W+5.5,P1+4]]){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,6,6),goldM);pole.position.set(x,3,z);g.add(pole);
    const b=new THREE.Mesh(new THREE.PlaneGeometry(1,3,1,6),new THREE.MeshStandardMaterial({map:banT,side:THREE.DoubleSide,roughness:.9}));b.position.set(x+.5,4.3,z);g.add(b);banners.push(b)}
  const trunkM=M({color:0x8a6a44,roughness:1}),leafM=M({color:0x3a8a2a,roughness:.9,side:THREE.DoubleSide});
  for(const [x,z] of [[-7,-6],[W+7,-6],[-8,D+4],[W+8,D+4],[-9,D/2-8],[W+9,D/2+8],[3,D+15],[W-3,D+15]]){const t=new THREE.Group();let y=0;for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.CylinderGeometry(.2-i*.015,.24-i*.015,1,7),trunkM);s.position.set(i*.08,y+.5,0);t.add(s);y+=.95}
    for(let i=0;i<7;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(.6,2.6),leafM);const a=i/7*6.28;l.position.set(.5+Math.cos(a)*1.1,y,Math.sin(a)*1.1);l.rotation.set(Math.PI/2-.5,0,-a+Math.PI/2);l.rotation.order='YXZ';l.rotation.y=-a;l.rotation.x=-1.05;t.add(l)}
    t.position.set(x,0,z);g.add(t);(m._palms=m._palms||[]).push(t)}
  // montañas lejanas
  const mtn=M({color:0x6a8aa8,roughness:1}),far=[hall];for(let i=0;i<14;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(7+R()*5,10+R()*8,6),mtn);const a=i/14*6.28;c.position.set(W/2+Math.sin(a)*58,-2,D/2+Math.cos(a)*58);g.add(c);far.push(c)}
  m.spawn=[{x:W/2-3.5,z:D/2+.5,col:'#ff6a5a'},{x:W/2+3.5,z:D/2+.5,col:'#5aa8ff'}];m.center=new THREE.Vector3(W/2+.5,1.1,D/2+.5);m.preview={x:W/2+.5,z:D/2+.5};m.ground=gridGround(m);
  // si tocas el pasto, quedas fuera (cuenta como caída)
  m.ropeHit=(p,dt)=>{if(p.dead||p.remote||!p.ground||game.state!=='play')return;const gy=groundAt(p.x,p.z);if(gy===null||gy>.5)return;
    floatTxt(p,'¡FUERA DE LA PLATAFORMA!',0xffe08a,1.2);for(let i=0;i<14;i++)spark(p.x+(R()-.5)*1.2,p.y+.2+R()*.6,p.z+(R()-.5)*1.2,i%2?0x7ac850:0xffe08a,.5);shake(.18);sfx('ko');p.x=-60;p.z=-60;p.y=-10;p.vx=p.vz=p.vy=0};
  // lo alto que queda entre la cámara y la plataforma se esconde, para no tapar la pelea
  const hideNear=()=>{if(typeof cam==='undefined'||!cam)return;const vx=cam.position.x-W/2,vz=cam.position.z-D/2,vl=Math.hypot(vx,vz)||1;for(const o of far.concat(m._palms||[])){const ox=o.position.x-W/2,oz=o.position.z-D/2,ol=Math.hypot(ox,oz)||1;o.visible=(ox*vx+oz*vz)/(ol*vl)<.2}};
  m.update=(dt,t)=>{hideNear();for(const c of crowd)c.o.position.y=c.b+Math.max(0,Math.sin(t*c.sp+c.ph))*.12;banners.forEach((b,i)=>{b.rotation.y=Math.sin(t*1.3+i)*.2});clouds.forEach((c,i)=>c.rotation.y=t*.01*(i%2?1:-1))};
  g.visible=false;scene.add(g);MAPS.torneo=m})();
{const i=MAP_ORDER.indexOf('ring');MAP_ORDER.splice(i<0?MAP_ORDER.length:i+1,0,'torneo')}
Object.assign(window.__dbg||{},{fnOf9,trigOf9,FIELDS9,coneHit9});
