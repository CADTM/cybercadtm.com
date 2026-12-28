// ===================== DOS MANOS INDEPENDIENTES · ARMAS Y ESCUDOS NUEVOS · EXCLUSIVOS DE PROFESIÓN · MONJE FAJADOR =====================
// Cada mano se equipa aparte: la derecha lleva el arma principal; la izquierda puede llevar otra arma de una mano, un escudo o ir libre.
// Las armas de dos manos (espadas largas, lanzas largas, arcos, rifles, puños del monje…) ocupan las dos.
const NOFF={n:'Como viene el arma',d:'La mano izquierda lleva lo que trae tu arma (la segunda daga, el escudo de la espada y escudo…).',r:'comun',free:1,em:'🔁'};
const H2=new Set(['espadaLarga','lanza','martillo','guadana','baston','arco','arcoElfico','escopeta','rifle','hachaDoble','francotirador','gatling','minigun','kusarigama','shuriken','punos',
  'claymore','katana','mandoble','espadaFlamigera','alabarda','naginata','tridente','lanzaDragon','guantesBoxeo','nudillos','wagnak','cestus','punoDragon','fumaShuriken','senbon','shurikenTrueno']);
const BUILT={dagas:'dual',katares:'dual',revolveres:'dual',pistolasDobles:'dual',kunai:'dual',espadaEscudo:'shield',lanzaEscudo:'shield'};
const handsOf=id=>H2.has(id)?2:1;
const allowedFor=(cls,it)=>!it||!it.only||it.only.includes(cls);
const clsName=c=>(CAT.cls[c]&&CAT.cls[c].n)||c;
// ---------- armas nuevas ----------
const W6={
  // dagas sueltas (una mano: combínalas como quieras)
  dagaCurva:{n:'Kris ondulada',d:'Daga de hoja en ondas: corta y desangra.',r:'comun',price:60,range:1.3,dmg:0.8,kb:.65,cd:0.82,g:'dagger',el:'desangrar'},
  estilete:{n:'Estilete',d:'Aguja de acero para buscar el hueco: +8% de crítico.',r:'raro',price:90,range:1.35,dmg:0.74,kb:.55,cd:0.76,g:'dagger',el:'corte',crit:.08},
  dagaParada:{n:'Daga de parada',d:'La clásica de la mano izquierda: +8% de bloqueo.',r:'raro',price:85,range:1.25,dmg:0.7,kb:.6,cd:0.84,g:'dagger',el:'corte',block:.08},
  colmilloHielo:{n:'Colmillo de hielo',d:'Daga de hielo que no se derrite: congela.',r:'epico',price:170,range:1.35,dmg:0.86,kb:.65,cd:0.84,g:'dagger',el:'congelar'},
  dagaSombria:{n:'Daga sombría',d:'Forjada en la Bodega de las Sombras: embruja.',r:'epico',price:160,range:1.35,dmg:0.88,kb:.6,cd:0.82,g:'dagger',el:'embrujar',only:['asesino','ninja']},
  // katares (sólo asesino)
  katarJamadhar:{n:'Jamadhar',d:'Katar largo de empuñadura cruzada: +10% de crítico.',r:'raro',price:130,range:1.3,dmg:0.62,kb:.6,cd:0.66,g:'dagger',el:'corte',crit:.1,only:['asesino']},
  katarBrasa:{n:'Katar de brasa',d:'La hoja siempre está al rojo vivo: quema.',r:'epico',price:190,range:1.3,dmg:0.66,kb:.6,cd:0.68,g:'dagger',el:'quemar',only:['asesino']},
  // espadas de una mano
  gladius:{n:'Gladius',d:'Espada corta de gladiador, firme y rápida.',r:'comun',price:60,range:1.6,dmg:.98,kb:.9,cd:.9,g:'sword1',el:'corte'},
  cimitarra:{n:'Cimitarra',d:'Hoja curva del desierto: desangra.',r:'raro',price:110,range:1.7,dmg:1.02,kb:.85,cd:.92,g:'sword1',el:'desangrar'},
  estoque:{n:'Estoque',d:'Espada de esgrima larga y fina: muy rápida y +6% de crítico.',r:'raro',price:120,range:1.9,dmg:.9,kb:.7,cd:.8,g:'sword1',el:'corte',crit:.06},
  sableTrueno:{n:'Sable del trueno',d:'Sable cargado de rayos: electrocuta.',r:'epico',price:180,range:1.75,dmg:1.06,kb:.9,cd:.92,g:'sword1',el:'electro'},
  // espadas de dos manos
  claymore:{n:'Claymore',d:'Espada escocesa de dos manos con guarda en V.',r:'raro',price:150,range:2.05,dmg:1.32,kb:1.15,cd:1.12,g:'sword2',el:'corte'},
  katana:{n:'Katana',d:'Hoja curva de dos manos, rapidísima para su tamaño: +5% de crítico.',r:'raro',price:170,range:1.95,dmg:1.2,kb:.95,cd:.95,g:'sword2',el:'corte',crit:.05},
  mandoble:{n:'Mandoble',d:'La espada más grande del juego: lenta pero tumba a cualquiera.',r:'epico',price:240,range:2.25,dmg:1.52,kb:1.35,cd:1.36,g:'sword2',el:'corte',only:['caballero','paladin']},
  espadaFlamigera:{n:'Espada flamígera',d:'Hoja ondulada que arde: quema todo lo que toca.',r:'legend',price:360,range:2.1,dmg:1.45,kb:1.15,cd:1.2,g:'sword2',el:'quemar',only:['caballero']},
  // lanzas
  lanzaCorta:{n:'Lanza corta',d:'Lanza de una mano: va con escudo o con otra arma.',r:'comun',price:70,range:2,dmg:.96,kb:.95,cd:1,g:'spear1',el:'corte'},
  alabarda:{n:'Alabarda',d:'Lanza con hacha y pico: alcance enorme y golpe pesado.',r:'raro',price:160,range:2.5,dmg:1.3,kb:1.2,cd:1.3,g:'spear',el:'corte'},
  naginata:{n:'Naginata',d:'Lanza con hoja curva: barre y desangra.',r:'raro',price:150,range:2.4,dmg:1.15,kb:1,cd:1.05,g:'spear',el:'desangrar'},
  tridente:{n:'Tridente',d:'Tres puntas del mar: moja al rival (y el rayo le hace más).',r:'epico',price:200,range:2.3,dmg:1.15,kb:1,cd:1.08,g:'spear',el:'mojar'},
  lanzaDragon:{n:'Lanza del dragón',d:'Lanza de caballero con alas de dragón: quema.',r:'legend',price:380,range:2.6,dmg:1.36,kb:1.15,cd:1.12,g:'spear',el:'quemar',only:['caballero','paladin']},
  // puños (el monje)
  guantesBoxeo:{n:'Guantes de boxeo',d:'Guantes acolchados: empujan más (+20%).',r:'comun',price:60,range:1.35,dmg:1.04,kb:1.2,cd:.95,el:'aturdir'},
  nudillos:{n:'Nudillos de hierro',d:'Manoplas de metal en los nudillos: +18% de daño.',r:'raro',price:100,range:1.35,dmg:1.18,kb:1.05,cd:.95,el:'aturdir',only:['monje']},
  wagnak:{n:'Wagnak',d:'Garras de tigre entre los dedos: desangra y +6% de crítico.',r:'raro',price:130,range:1.4,dmg:1.08,kb:.9,cd:.9,el:'desangrar',crit:.06,only:['monje']},
  cestus:{n:'Cestus de púas',d:'Vendas con púas de bronce: pegan pesado y aturden.',r:'epico',price:170,range:1.35,dmg:1.2,kb:1.25,cd:1,el:'aturdir',only:['monje']},
  punoDragon:{n:'Puños del dragón',d:'Guanteletes con escamas de dragón: queman.',r:'legend',price:320,range:1.4,dmg:1.25,kb:1.15,cd:.95,el:'quemar',only:['monje']},
  // ninja
  kunaiSello:{n:'Kunai con sello',d:'Kunai suelto con sello explosivo: quema. Una mano.',r:'epico',price:160,range:1.3,dmg:0.62,kb:.85,cd:0.62,g:'dagger',el:'quemar',only:['ninja']},
  fumaShuriken:{n:'Fuma shuriken',d:'Shuriken gigante plegable: lento pero corta muchísimo.',r:'epico',price:220,ranged:'shuriken',range:8,dmg:1.1,kb:.8,cd:1.15,g:'dagger',el:'corte',big:1,only:['ninja']},
  senbon:{n:'Senbon',d:'Agujas finísimas: rapidísimas y a veces duermen.',r:'raro',price:140,ranged:'shuriken',range:8,dmg:.42,kb:.3,cd:.42,g:'dagger',el:'dormir',needle:1,only:['ninja']},
  shurikenTrueno:{n:'Shuriken del trueno',d:'Estrellas cargadas: electrocutan.',r:'raro',price:150,ranged:'shuriken',range:8,dmg:.62,kb:.45,cd:.62,g:'dagger',el:'electro',only:['ninja']},
  // pistolero
  pistola:{n:'Pistola de seis tiros',d:'Un solo revólver: combínalo con otra pistola o deja la mano libre.',r:'comun',price:50,ranged:'bullet',range:9,dmg:0.45,kb:.5,cd:0.52,g:'gun2',el:'corte',only:['pistolero']}};
for(const [id,w] of Object.entries(W6)){const {g,el,crit,...rest}=w;CAT.weapon[id]={...rest};if(g)WGRIP[id]=g;WEAPON_ELEM[id]=el;CAT.weapon[id].el=el;if(crit)CAT.weapon[id].critW=crit}
// exclusivos de profesión que ya existían
for(const [id,c] of Object.entries({katares:['asesino'],kunai:['ninja'],shuriken:['ninja'],kusarigama:['ninja'],gatling:['pistolero'],minigun:['pistolero'],francotirador:['pistolero'],pistolasDobles:['pistolero']}))if(CAT.weapon[id])CAT.weapon[id].only=c;
// cada arma dice cuántas manos usa y si es exclusiva
for(const [id,w] of Object.entries(CAT.weapon)){if(!w._hd){w._hd=1;const el=WEAPON_ELEM[id];if(W6[id]&&el&&ELEM[el])w.d+=' Daño: '+ELEM[el].em+' '+ELEM[el].n+'.';w.d+=handsOf(id)===2?' 🙌 Dos manos.':' ✋ Una mano'+(BUILT[id]?' (trae '+(BUILT[id]==='shield'?'escudo':'otra igual')+' en la izquierda).':'.');if(w.only)w.d+=' 🔒 Sólo '+w.only.map(clsName).join(' y ')+'.'}}
Object.assign(CLS_WPN,{asesino:[...new Set([...(CLS_WPN.asesino||[]),'dagaCurva','estilete','dagaParada','colmilloHielo','dagaSombria','katarJamadhar','katarBrasa'])],
  caballero:[...new Set([...(CLS_WPN.caballero||[]),'gladius','cimitarra','estoque','sableTrueno','claymore','katana','mandoble','espadaFlamigera','lanzaDragon'])],
  paladin:[...new Set([...(CLS_WPN.paladin||[]),'lanzaCorta','alabarda','tridente','lanzaDragon','mandoble'])],monje:[...new Set([...(CLS_WPN.monje||[]),'guantesBoxeo','nudillos','wagnak','cestus','punoDragon'])],
  ninja:[...new Set([...(CLS_WPN.ninja||[]),'kunaiSello','fumaShuriken','senbon','shurikenTrueno','dagaSombria','katana'])],pistolero:[...new Set([...(CLS_WPN.pistolero||[]),'pistola'])]});
// ---------- la mano izquierda ----------
CAT.off={auto:NOFF,ninguno:{n:'Mano libre',d:'Nada en la izquierda: más ligero (+3% de velocidad).',r:'comun',free:1,em:'✋'},
  rodela:{n:'Rodela',d:'Escudito redondo de metal: +7% de bloqueo sin pesar.',r:'comun',price:50,em:'🛡',shield:'rodela',block:.07,take:.97,spd:1},
  escudoRedondo:{n:'Escudo redondo',d:'De tablas con aro de hierro: +12% de bloqueo.',r:'raro',price:90,em:'🛡',shield:'redondo',block:.12,take:.95,spd:.98},
  escudoCaballero:{n:'Escudo heráldico',d:'Escudo de caballero con cruz dorada: +15% de bloqueo.',r:'raro',price:120,em:'🛡',shield:'heraldico',block:.15,take:.95,spd:.97,only:['caballero','paladin']},
  escudoTorre:{n:'Escudo torre',d:'Alto como una puerta: +20% de bloqueo y te cubre medio cuerpo.',r:'epico',price:190,em:'🛡',shield:'torre',block:.2,take:.92,spd:.93,hp:10,only:['caballero','paladin']},
  escudoGigante:{n:'Escudo gigante sagrado',d:'Te cubre de la cabeza a las rodillas: +26% de bloqueo, −12% de daño y +25 de vida, pero pesa.',r:'legend',price:340,em:'🛡',shield:'gigante',block:.26,take:.88,spd:.88,hp:25,only:['paladin']},
  escudoEspejo:{n:'Escudo espejo',d:'Espejo bendito: +18% de bloqueo y +12% de defensa mágica.',r:'epico',price:230,em:'🪞',shield:'espejo',block:.18,take:.93,spd:.96,mdef:.12,only:['paladin']}};
for(const [id,w] of Object.entries(CAT.weapon))if(handsOf(id)===1&&!BUILT[id]||['dagas','katares','kunai','revolveres'].includes(id)){if(BUILT[id]&&BUILT[id]!=='dual')continue;
  CAT.off['w_'+id]={ref:id,n:w.n,d:'En la mano izquierda: '+w.d.replace(/ ✋ Una mano[^.]*\./,''),r:w.r,price:w.price,free:w.free,cls:w.cls,only:w.only,em:'🗡'}}
for(const [id,s] of Object.entries(CAT.off))if(s.only&&!s._hd){s._hd=1;s.d+=' 🔒 Sólo '+s.only.map(clsName).join(' y ')+'.'}
CAT_NAMES.off='Mano izquierda';PARTS.arms.cats=['weapon','off','ench'];
const offItem=id=>CAT.off[id];
function offOf(ch){const o=ch.off||'auto';if(o==='auto'||handsOf(ch.weapon)===2)return 'auto';const it=CAT.off[o];if(!it)return 'auto';if(!allowedFor(ch.cls,it))return 'auto';
  if(it.ref){const W=CAT.weapon[it.ref],Wm=CAT.weapon[ch.weapon];if(!W||!Wm||!!W.ranged!==!!Wm.ranged)return 'auto';if(it.ref==='dagas'||it.ref==='katares'||it.ref==='kunai'||it.ref==='revolveres'){}}return o}
// pertenencia: un arma comprada también sirve para la izquierda
owns=(o=>(cat,id)=>{if(cat==='off'){const it=CAT.off[id];if(!it)return false;if(it.ref)return o('weapon',it.ref)||!!save.owned['off:'+id];return o(cat,id)}if(cat==='weapon'&&save.owned['off:w_'+id])return true;return o(cat,id)})(owns);
// exclusivos: si cambias de profesión, lo que no puede usar regresa a lo de su kit
function fixOnly(ch){if(!ch||!ch.cls)return ch;let c=ch;const K=(CAT.cls[ch.cls]||{}).kit||{};
  for(const s of ['weapon',...SLOTS]){const it=CAT[s]&&CAT[s][ch[s]];if(it&&!allowedFor(ch.cls,it)){if(c===ch)c={...ch};c[s]=K[s]||(s==='weapon'?'punos':'ninguno')}}
  if(ch.off&&ch.off!=='auto'){const it=CAT.off[ch.off];if(!it||!allowedFor(ch.cls,it)||(it.ref&&!allowedFor(ch.cls,CAT.weapon[it.ref]))){if(c===ch)c={...ch};c.off='auto'}}return c}
{const p0=persist;persist=function(){if(save&&save.char){const f=fixOnly(save.char);if(f!==save.char)Object.assign(save.char,f)}return p0()}}
// ---------- estadísticas de la mano izquierda ----------
{const sf0=specFrom;specFrom=function(ch){const c=fixOnly(ch),C=sf0(c);try{offApply(c,C)}catch(e){console.error(e)}return C}}
function offApply(ch,C){const w=CAT.weapon[ch.weapon];if(!w)return;const W6m=W6[ch.weapon];
  if(W6m&&W6m.crit)C.critC=(C.critC||0)+W6m.crit;if(w.block)C.mods.block=Math.min(.85,(C.mods.block||0)+w.block);
  const o=offOf(ch);C.offId=o;if(o==='auto')return;const bi=BUILT[ch.weapon];
  if(bi==='dual'){C.atk={...C.atk,dmg:C.atk.dmg/1.3};C.critC=Math.max(0,(C.critC||0)-.04)}else if(bi==='shield'){C.mods.block=Math.max(0,(C.mods.block||0)-.12);C.mods.take/=.94}
  if(o==='ninguno'){C.speed*=1.03;return}const it=CAT.off[o];
  if(it.shield){C.mods.block=Math.min(.85,(C.mods.block||0)+it.block);C.mods.take*=it.take;C.speed*=it.spd;if(it.hp)C.maxHP+=it.hp;if(it.mdef)C.mdef=Math.min(.7,(C.mdef||0)+it.mdef);C.role=(C.role||'')+' · '+it.n;return}
  const W=CAT.weapon[it.ref];if(!W)return;const k=W.dmg/Math.max(.2,w.dmg);
  C.atk={...C.atk,dmg:C.atk.dmg*(1+.3*k),cd:C.atk.cd*(1+.15*((W.cd/Math.max(.2,w.cd))-1))};C.critC=(C.critC||0)+.04+((W6[it.ref]&&W6[it.ref].crit)||0)*.5;
  if(W.block)C.mods.block=Math.min(.85,(C.mods.block||0)+W.block);C.offElem=WEAPON_ELEM[it.ref]||W.el;C.dual=it.ref;C.role=(C.role||'')+' + '+W.n}
// los golpes normales alternan mano: el de la izquierda usa el elemento de su arma
{const h0=hit;hit=function(a,o,dx,dz,A,fromNet){if(a&&a.C&&a.C.offElem&&A&&A.normal&&!A.thorn){a._hand=!a._hand;if(a._hand)A={...A,elem:a.C.offElem}}return h0(a,o,dx,dz,A,fromNet)}}
// ---------- modelos de las armas nuevas, escudos y la mano izquierda ----------
const KC={steel:0xc8ccd6,dark:0x3a3e48,gold:0xc9a23a,wood:0x6a4a2a,leather:0x3a2a1e,red:0xb02a2a};
function mkW(M,hand,id,build){const gr=WGRIP[id],rz=gr==='spear'||gr==='staff2'||gr==='gun2'||gr==='gunL'?Math.PI:-Math.PI/2,g=new THREE.Group();hand.add(g);g.position.set(-1,0,0);build(g);g.rotation.set(0,0,rz);
  (M.wpn||(M.wpn=[])).push({g,rz,n:hand===M.arm.n.hand,mir:hand===M.arm.n.hand?1:0});return g}
const B6={
  dag(g,o){const L=o.len||20,col=o.col||KC.steel,em=o.emis?{metal:1,emis:o.emis}:{metal:1};piece(new THREE.CylinderGeometry(1.4,1.4,9,8),o.hc||KC.leather,g,[0,0,0]);
    piece(DOJO.rbGeo(2,2,o.gw||9,.5),o.gc||0x9ea4ac,g,[0,5,0],null,null,.6,{metal:1});
    if(o.wave){for(let i=0;i<4;i++)piece(DOJO.rbGeo(1,L/4+1,3.2,.4),col,g,[Math.sin(i*1.6)*1.1,6+L/8+i*L/4,0],[0,0,Math.sin(i*1.6)*.22],null,.6,em)}
    else if(o.curve){for(let i=0;i<4;i++)piece(DOJO.rbGeo(1,L/4+1,o.w||3.4,.4),col,g,[i*i*.35,6+L/8+i*L/4,0],[0,0,-i*.12],null,.6,em)}
    else piece(DOJO.rbGeo(1,L,o.w||3.4,.4),col,g,[0,5.5+L/2,0],null,null,.6,em);
    piece(new THREE.ConeGeometry((o.w||3.4)*.55,6,4),col,g,[o.curve?3.2:0,8+L,0],[0,Math.PI/4,o.curve?-.5:0],[.45,1,1],.6,em)},
  katar(g,o){piece(DOJO.rbGeo(5,2,2,.5),KC.leather,g,[0,0,0]);for(const sx of [-2.6,2.6])piece(DOJO.rbGeo(1,o.long?11:8,1.6,.3),o.gc||0x9ea4ac,g,[sx,3,0],null,null,.6,{metal:1});
    const L=o.long?28:20;piece(new THREE.ConeGeometry(3,L,4),o.col||KC.steel,g,[0,(o.long?10:6)+L/2,0],[0,Math.PI/4,0],[1,1,.25],.6,o.emis?{metal:1,emis:o.emis}:{metal:1})},
  sword(g,o){const L=o.len||36,W=o.w||4.2,col=o.col||KC.steel,em=o.emis?{metal:1,emis:o.emis}:{metal:1},H=o.hl||11;
    piece(new THREE.CylinderGeometry(1.5,1.5,H,8),o.hc||KC.leather,g,[0,0,0]);if(o.tsuba)piece(new THREE.CylinderGeometry(4,4,1.2,14),KC.gold,g,[0,H/2+.6,0],null,null,.5,{metal:1});
    else{piece(DOJO.rbGeo(2.4,2.4,o.gw||13,.6),o.gc||KC.gold,g,[0,H/2+1,0],null,null,.6,{metal:1});if(o.vguard)for(const z of [-1,1])piece(DOJO.rbGeo(1.6,6,1.6,.4),o.gc||KC.gold,g,[0,H/2+3,z*7],[z*.6,0,0],null,.5,{metal:1})}
    piece(new THREE.SphereGeometry(2,8,6),o.gc||KC.gold,g,[0,-H/2-1,0],null,null,.5,{metal:1});
    const y0=H/2+2;if(o.curve||o.wave){const n=o.wave?7:5;for(let i=0;i<n;i++){const t=i/(n-1),x=o.wave?Math.sin(i*1.9)*1.2:t*t*3.2;piece(DOJO.rbGeo(1.1,L/n+1.4,W*(o.wave?.9:1),.4),col,g,[x,y0+L/n/2+i*L/n,0],[0,0,o.wave?Math.sin(i*1.9)*.25:-t*.14],null,.6,em)}}
    else piece(DOJO.rbGeo(1.2,L,W,.5),col,g,[0,y0+L/2,0],null,null,.6,em);
    piece(new THREE.ConeGeometry(W*.57,7,4),col,g,[o.curve?3.6:0,y0+L+3,0],[0,Math.PI/4,o.curve?-.3:0],[.4,1,1],.6,em);if(o.fuller)piece(DOJO.rbGeo(1.3,L*.8,W*.25,.2),0x6a707a,g,[0,y0+L*.45,0],null,null,0,{metal:1})},
  spear(g,o){const S=o.len||104;piece(new THREE.CylinderGeometry(1.3,1.3,S,8),o.wc||KC.wood,g,[0,S/2-30,0]);const top=S-30;const em=o.emis?{metal:1,emis:o.emis}:{metal:1},col=o.col||KC.steel;
    if(o.head==='halberd'){piece(new THREE.ConeGeometry(2.6,16,4),col,g,[0,top+8,0],[0,Math.PI/4,0],[.5,1,1],.6,em);piece(DOJO.rbGeo(1,12,14,.6),col,g,[0,top-2,7],[0,0,0],null,.6,em);piece(new THREE.ConeGeometry(1.6,8,4),col,g,[0,top-2,-6],[Math.PI/2,0,0],null,.5,em)}
    else if(o.head==='naginata'){for(let i=0;i<5;i++){const t=i/4;piece(DOJO.rbGeo(1,6.4,4.4,.4),col,g,[t*t*4,top+3+i*5.6,0],[0,0,-t*.25],null,.6,em)}piece(new THREE.CylinderGeometry(2.6,2.6,1.4,12),KC.gold,g,[0,top,0],null,null,.5,{metal:1})}
    else if(o.head==='trident'){piece(DOJO.rbGeo(1.4,2,16,.5),col,g,[0,top,0],null,null,.6,em);for(const z of [-7,0,7]){piece(DOJO.rbGeo(1.2,z?12:16,1.2,.4),col,g,[0,top+(z?6:8),z],null,null,.5,em);piece(new THREE.ConeGeometry(1.4,5,4),col,g,[0,top+(z?14:18),z],null,null,.4,em)}}
    else if(o.head==='dragon'){piece(new THREE.ConeGeometry(3.4,22,4),col,g,[0,top+11,0],[0,Math.PI/4,0],[.5,1,1],.6,em);for(const z of [-1,1])piece(new THREE.ConeGeometry(2.6,14,3),KC.red,g,[0,top-1,z*6],[z*1.1,0,0],[1,1,.35],.5,{emis:0x5a1000});piece(new THREE.TorusGeometry(2.2,.7,6,12),KC.gold,g,[0,top-4,0],[Math.PI/2,0,0],null,.4,{metal:1})}
    else{piece(new THREE.ConeGeometry(3,13,4),col,g,[0,top+6,0],[0,Math.PI/4,0],[.5,1,1],.6,em);piece(new THREE.TorusGeometry(1.9,.6,6,12),KC.gold,g,[0,top-1,0],[Math.PI/2,0,0],null,.4,{metal:1})}},
  star(g,o){const s=o.s||1,col=o.col||0xb8bcc6;if(o.needle){for(let i=0;i<5;i++)piece(new THREE.CylinderGeometry(.35,.15,18,4),0xd8dde6,g,[(i-2)*1.2,8,0],[0,0,(i-2)*.06],null,.2,{metal:1});return}
    const n=o.fuma?4:4;for(let i=0;i<n;i++)piece(new THREE.ConeGeometry(1.8*s,8*s,3),col,g,[Math.cos(i*Math.PI/2)*4*s,6*s+Math.sin(i*Math.PI/2)*4*s,0],[0,0,i*Math.PI/2-Math.PI/2],[1,1,.3],.4,o.emis?{metal:1,emis:o.emis}:{metal:1});
    piece(new THREE.CylinderGeometry(2*s,2*s,1,10),0x2a2a30,g,[0,6*s,0],[Math.PI/2,0,0])}};
const MODEL6={dagaCurva:['dag',{wave:1,len:20}],estilete:['dag',{len:22,w:1.8,gw:6}],dagaParada:['dag',{len:18,gw:15,gc:KC.gold,w:3.6}],colmilloHielo:['dag',{len:22,col:0x9ad8ff,emis:0x1a4a7a,curve:1}],
  dagaSombria:['dag',{len:21,col:0x4a2a6a,emis:0x2a0a4a,gc:0x1a1a22,curve:1}],katarJamadhar:['katar',{long:1,gc:KC.gold}],katarBrasa:['katar',{col:0xff7a3a,emis:0x7a2000}],
  gladius:['sword',{len:26,w:5,hl:9}],cimitarra:['sword',{len:34,w:4.6,curve:1,gc:KC.gold}],estoque:['sword',{len:44,w:1.8,gw:10,gc:0xc8ccd6,vguard:1}],sableTrueno:['sword',{len:36,curve:1,col:0xfff0a0,emis:0x5a4a00,gc:0x3a4a8a}],
  claymore:['sword',{len:52,w:5,hl:18,vguard:1,gw:16,fuller:1}],katana:['sword',{len:46,w:3,hl:20,curve:1,tsuba:1,hc:0x1a1a22}],mandoble:['sword',{len:62,w:6.4,hl:20,gw:22,fuller:1,gc:0x8a8e98}],
  espadaFlamigera:['sword',{len:54,w:5.6,hl:18,wave:1,col:0xffa040,emis:0x8a2a00,gw:18}],
  lanzaCorta:['spear',{len:86}],alabarda:['spear',{len:112,head:'halberd'}],naginata:['spear',{len:104,head:'naginata',wc:0x2a1a14}],tridente:['spear',{len:108,head:'trident',col:0x6ad8c8,wc:0x2a4a6a}],
  lanzaDragon:['spear',{len:116,head:'dragon',col:0xd8dde6,wc:0x3a1a14}],kunaiSello:['dag',{len:16,w:3.4,gw:3,hc:0x2a1e1e}],fumaShuriken:['star',{s:2.1}],senbon:['star',{needle:1}],shurikenTrueno:['star',{col:0xfff08a,emis:0x4a3a00}]};
// puños: van en las dos manos
const FIST6={guantesBoxeo:{col:0xc83a2a,big:1},nudillos:{col:0x8a8e98,ring:1},wagnak:{col:0x8a8e98,claw:1},cestus:{col:0x7a5a2a,spike:1},punoDragon:{col:0xb02a1a,dragon:1}};
function buildFists(M,id){const o=FIST6[id];for(const s of [M.arm.f,M.arm.n]){const g=new THREE.Group();s.hand.add(g);(M.wx||(M.wx=[])).push(g);
  if(o.big){piece(new THREE.SphereGeometry(7.5,12,10),o.col,g,[-1,0,0],null,[1.15,1,1.1],.7);piece(new THREE.CylinderGeometry(5.6,5,8,12),0xf4f0e8,s.fo,[0,-26,0],null,null,.5)}
  else{piece(DOJO.rbGeo(11,9.5,12.5,3),o.dragon?0x5a1a12:0x3a2a1e,g,[-1,0,0],null,null,.6);if(o.dragon)for(let i=0;i<4;i++)piece(new THREE.ConeGeometry(1.6,4,4),0xffa040,g,[-2+i*1.4,4.5,(i-1.5)*3],null,null,.3,{emis:0x6a2000,metal:1});
    if(o.ring)for(let i=0;i<4;i++)piece(new THREE.TorusGeometry(1.8,.9,6,10),o.col,g,[4.5,0,(i-1.5)*2.9],[0,Math.PI/2,0],null,.4,{metal:1});
    if(o.claw)for(let i=0;i<3;i++){const c=piece(new THREE.ConeGeometry(1.1,13,4),0xd8dde6,g,[10,0,(i-1)*3.4],[0,0,-Math.PI/2+.25],[1,1,.4],.4,{metal:1})}
    if(o.spike)for(let i=0;i<5;i++)piece(new THREE.ConeGeometry(1.2,5,5),0xc9a23a,g,[5,(i%2?2:-2),(i-2)*2.4],[0,0,-Math.PI/2],null,.3,{metal:1})}
  if(o.dragon)piece(new THREE.CylinderGeometry(6.4,5.6,14,10),0x6a1a12,s.fo,[0,-24,0],null,null,.6,{emis:0x2a0500})}}
// escudos en el antebrazo izquierdo
function buildShield(M,kind){const fo=M.arm.n.fo,g=new THREE.Group();fo.add(g);(M.wx||(M.wx=[])).push(g);g.position.set(0,-18,6);
  const T=(w,h,col,y=0,ink=1.2)=>piece(DOJO.rbGeo(w,h,2.6,1.2),col,g,[0,y,0],null,null,ink,{metal:1});
  if(kind==='rodela'){g.position.z=7.5;piece(new THREE.CylinderGeometry(11,11,2,18),0x8a8e98,g,[0,0,0],[Math.PI/2,0,0],null,1,{metal:1});piece(new THREE.SphereGeometry(2.6,8,6),KC.gold,g,[0,0,1.4],null,[1,1,.6],.5,{metal:1})}
  else if(kind==='redondo'){piece(new THREE.CylinderGeometry(14,14,2.4,20),0x7a5232,g,[0,0,0],[Math.PI/2,0,0],null,1.2);for(const x of [-6,0,6])piece(DOJO.rbGeo(.4,26,.4,.1),0x4a3220,g,[x,0,1.3],null,null,0);
    piece(new THREE.TorusGeometry(14,1.2,6,24),0x4a4e58,g,[0,0,1.2],null,null,.5,{metal:1});piece(new THREE.SphereGeometry(3.4,10,8),0x6a6e78,g,[0,0,1.6],null,[1,1,.6],.5,{metal:1})}
  else if(kind==='heraldico'){T(26,24,0x2a4a9a,4);piece(DOJO.rbGeo(18.4,18.4,2.6,1),0x2a4a9a,g,[0,-8,-.1],[0,0,Math.PI/4],null,1.2,{metal:1});
    piece(DOJO.rbGeo(4,30,1,.3),KC.gold,g,[0,-1,1.5],null,null,.3,{metal:1});piece(DOJO.rbGeo(18,4,1,.3),KC.gold,g,[0,5,1.5],null,null,.3,{metal:1})}
  else if(kind==='torre'){g.position.set(0,-20,7);T(28,52,0x6a4a2a,0);for(const y of [-20,0,20])piece(DOJO.rbGeo(29,2.4,1,.4),0x4a4e58,g,[0,y,1.5],null,null,.3,{metal:1});
    piece(new THREE.SphereGeometry(3,8,6),0x8a8e98,g,[0,0,2],null,[1,1,.6],.4,{metal:1})}
  else if(kind==='gigante'){g.position.set(0,-16,9);T(38,74,0xe8e4d8,0,1.4);piece(DOJO.rbGeo(41,77,1.6,1.2),KC.gold,g,[0,0,-.6],null,null,.4,{metal:1});
    piece(new THREE.CylinderGeometry(8,8,1.2,20),KC.gold,g,[0,10,1.7],[Math.PI/2,0,0],null,.4,{metal:1,emis:0x3a2a00});for(let i=0;i<12;i++){const a=i/12*Math.PI*2;piece(new THREE.ConeGeometry(1.5,8,3),KC.gold,g,[Math.cos(a)*11.5,10+Math.sin(a)*11.5,1.7],[0,0,a-Math.PI/2],[1,1,.3],.2,{metal:1})}
    piece(DOJO.rbGeo(5,30,1.2,.4),KC.gold,g,[0,-18,1.7],null,null,.3,{metal:1})}
  else if(kind==='espejo'){piece(new THREE.CylinderGeometry(16,16,2.2,26),0xe8f4ff,g,[0,0,0],[Math.PI/2,0,0],null,1.2,{metal:1,emis:0x1a2a3a});piece(new THREE.TorusGeometry(16,1.6,8,30),KC.gold,g,[0,0,1.1],null,null,.5,{metal:1});
    for(let i=0;i<8;i++){const a=i/8*Math.PI*2;piece(new THREE.SphereGeometry(1.2,6,5),0x6ad8ff,g,[Math.cos(a)*13,Math.sin(a)*13,1.6],null,null,.2,{emis:0x1a6aaa})}}}
// arma de la derecha puesta en la izquierda
function leftWeapon(M,id){if(MODEL6[id]){const [b,o]=MODEL6[id];mkW(M,M.arm.n.hand,id,g=>B6[b](g,o));return}
  const fk={arm:{f:{hand:new THREE.Group(),fo:new THREE.Group(),ua:new THREE.Group()},n:{hand:new THREE.Group(),fo:new THREE.Group(),ua:new THREE.Group()}},mats:M.mats,spine:new THREE.Group(),hips:new THREE.Group(),head:new THREE.Group(),leg:M.leg,_ch:{}};
  try{wm6(fk,id)}catch(e){return}const hn=M.arm.n.hand;for(const e of (fk.wpn||[]))if(!e.n){hn.add(e.g);(M.wpn||(M.wpn=[])).push({g:e.g,rz:e.rz,n:true,mir:1})}}
let wm6=null;
{const wm0=weaponModel;wm6=wm0;weaponModel=function(M,w){const ch={...(M._ch||{}),weapon:w},hn=M.arm.n.hand,fo=M.arm.n.fo,k0=hn.children.length,k1=fo.children.length;
  if(FIST6[w]){M.wpn=[];buildFists(M,w)}else if(MODEL6[w]){M.wpn=[];const [b,o]=MODEL6[w];mkW(M,M.arm.f.hand,w,g=>B6[b](g,o))}
  else if(w==='pistola'){wm0(M,'revolveres');stripLeft(M,hn,fo,k0,k1)}else wm0(M,w);
  const o=offOf(ch);if(o==='auto')return;
  stripLeft(M,hn,fo,k0,k1);if(o==='ninguno')return;const it=CAT.off[o];if(it.shield)buildShield(M,it.shield);else if(it.ref)leftWeapon(M,it.ref)}}
function stripLeft(M,hn,fo,k0,k1){while(hn.children.length>k0)hn.remove(hn.children[hn.children.length-1]);while(fo.children.length>k1)fo.remove(fo.children[fo.children.length-1]);
  M.wpn=(M.wpn||[]).filter(e=>!e.n);M.wx=(M.wx||[]).filter(g=>g.parent)}
{const dm0=dressModel;dressModel=function(M,def){M._ch=def.ch;return dm0(M,def)}}
// shuriken nuevos a distancia (fuma: grande y lento; senbon: agujas)
{const ws1=weaponShot;weaponShot=function(p,fin){const id=p.ch.weapon,w=W6[id];if(!w||w.ranged!=='shuriken')return ws1(p,fin);const A=p.C.atk,sm=shotMul(p),a0=Math.atan2(p.dir.z,p.dir.x),
  D={dmg:A.dmg*(fin?1.25:1)*sm.dmg,kb:A.kb*(fin?1.2:.7),normal:1,elem:w.el},n=w.big?1:fin?3:w.needle?2:1,sc=w.big?[1.5,1.5,1]:w.needle?[.8,.22,1]:[.62,.62,1];
  for(let i=0;i<n;i++)shoot(p,a0+(i-(n-1)/2)*.12,w.needle?T_arrow:T_shuri,sc,w.big?16:w.needle?28:21,.5*sm.life,D);sfx('shot')}}
// ---------- monje fajador: más corpulento y en guardia de boxeador que presiona ----------
DOJO.STYLE.fajador={guard:{sp:-.38,hd:.24,sy:-.36,hy:-.16,aFu:.98,aFf:2.32,aFx:.22,aNu:.92,aNf:2.4,aNx:.26,lFt:.72,lFs:-1.08,lNt:-.44,lNs:-.78,wrF:1.4,wrN:1.4},
  block:{sp:-.45,hd:.32,sy:-.12,aFu:1.22,aFf:2.32,aFx:.3,aNu:1.2,aNf:2.36,aNx:.32},weave:{sy:.42,sp:.18,spd:.14},amp:1.3,twist:1.35};
DISC.fajador={n:'Fajador de la montaña',free:1,r:'comun',em:'🥊',d:'Agachado y siempre encima del rival: la cabeza no deja de moverse, ganchos al cuerpo y uppercuts. Aguanta más (−5% de daño recibido).',sty:'fajador',
  combo:[['jabW','bodyjab',.8],['hookW','hook'],['crossW','bodycross'],['hookW','headhook'],['upW','upper'],['bolW','bolado']],m:{kb:1.08,take:.95,speed:.98}};
CLS_DISC.monje='fajador';
{const df0=defFrom;defFrom=function(ch){const d=df0(fixOnly(ch));if(ch&&ch.cls==='monje'&&d&&d.body)d.body={...d.body,w:d.body.w*1.22,h:d.body.h*1.03};return d}}
if(save.char&&save.char.cls==='monje'&&!save.fajador){save.fajador=1;if(!save.char.disc||save.char.disc==='taekwondo')save.char.disc='fajador';persist()}
// ---------- creador: candados de exclusivos y lista de la mano izquierda ----------
visibleIds=(f=>(cat,c)=>{let L=f(cat,c);if(cat==='off'){const ch=save.char;if(handsOf(ch.weapon)===2)return ['auto'];const rg=!!(CAT.weapon[ch.weapon]||{}).ranged;
  L=L.filter(id=>{const it=CAT.off[id];if(!it)return false;if(it.ref){const W=CAT.weapon[it.ref];return W&&!!W.ranged===rg}return rg?(id==='auto'||id==='ninguno'):true})}return L})(visibleIds);
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.tile[data-cat][data-id]');if(!t)return;const it=CAT[t.dataset.cat]&&CAT[t.dataset.cat][t.dataset.id];
  const ref=it&&it.ref?CAT.weapon[it.ref]:null,bad=!allowedFor(save.char.cls,it)||(ref&&!allowedFor(save.char.cls,ref));
  if(bad){e.stopPropagation();e.preventDefault();const only=(it.only||ref.only).map(clsName).join(' o ');toast6('🔒 Sólo lo puede usar: '+only)}},true);
function toast6(t){let d=document.getElementById('toast6');if(!d){d=document.createElement('div');d.id='toast6';document.body.appendChild(d)}d.textContent=t;d.classList.add('on');clearTimeout(d._t);d._t=setTimeout(()=>d.classList.remove('on'),2200)}
{const rc0=renderCreate;renderCreate=function(){const r=rc0.apply(this,arguments);try{for(const t of document.querySelectorAll('#createBody .tile[data-cat][data-id]')){const it=CAT[t.dataset.cat]&&CAT[t.dataset.cat][t.dataset.id];if(!it)continue;
    const ref=it.ref?CAT.weapon[it.ref]:null,only=it.only||(ref&&ref.only);if(only&&!t.querySelector('.only6')){const ok=only.includes(save.char.cls);t.classList.toggle('lock6',!ok);const b=document.createElement('span');b.className='only6';b.textContent=(ok?'⭐ ':'🔒 ')+only.map(clsName).join('/');t.appendChild(b)}
    if(t.dataset.cat==='weapon'&&!t.querySelector('.hand6')){const b=document.createElement('span');b.className='hand6';b.textContent=handsOf(t.dataset.id)===2?'🙌':'✋';t.appendChild(b)}}
  if(CREATE.part==='arms'&&handsOf(save.char.weapon)===2){const h=document.querySelector('#createBody .tile[data-cat=off]');if(h&&!document.getElementById('off2h')){const n=document.createElement('p');n.id='off2h';n.className='hint';n.textContent='🙌 Tu arma es de dos manos: ocupa también la izquierda. Elige un arma de una mano para poder poner otra arma o un escudo.';h.parentNode.insertBefore(n,h)}}}catch(e){}return r}}
Object.assign(window.__dbg||{},{offOf,handsOf,fixOnly,W6,CAT_OFF:CAT.off,WGRIP,GRIP_GUARD});
if(save.char&&!save.char.off)save.char.off='auto';
