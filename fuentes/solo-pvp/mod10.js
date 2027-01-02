// ===================== MOD 10: cada mano a tu gusto · mis personajes · vestidor a media pelea =====================
// 1) Eliges en qué mano va el arma principal (izquierda o derecha); la otra mano lleva el escudo, otra arma o va libre.
//    Se logra reflejando el modelo completo (ropa, guardia y golpes), así que las estadísticas no cambian.
// 2) «Mis personajes»: guardas varios personajes y cambias entre ellos.
// 3) Vestidor: a media pelea (también en línea) cambias de personaje o ajustas arma, manos, estilo y color.
//    Mientras estás en el vestidor no puedes atacar ni te pueden pegar (máximo 45 s); el rival ve que estás ahí.

// ---------- 1) la mano del arma ----------
const SIDE10=ch=>ch&&ch.mano==='der'?'der':'izq',OTRA10=s=>s==='der'?'izq':'der',SN10={izq:'izquierda',der:'derecha'};
{const mp0=makePlayer;makePlayer=function(i,ch,cpu){const p=mp0(i,ch,cpu);if(SIDE10(ch)==='der'&&p&&p.M)p.M.root.scale.z*=-1;return p}}
// los textos que decían «izquierda» ahora dicen «la otra mano»
NOFF.d='La otra mano lleva lo que trae tu arma (la segunda daga, el escudo de la espada y escudo…).';
for(const it of Object.values(CAT.off)){if(it.d)it.d=it.d.replace('En la mano izquierda: ','En la otra mano: ').replace('Nada en la izquierda','Nada en la otra mano')}
const hands10=ch=>{const s=SIDE10(ch),o=OTRA10(s);return {main:s,other:o}};

// ---------- 2) mis personajes ----------
const clone10=o=>JSON.parse(JSON.stringify(o));
const roster10=()=>{if(!Array.isArray(save.roster))save.roster=[];return save.roster};
function rosterSave10(ch){const R=roster10(),c=clone10(ch),i=R.findIndex(x=>x&&x.name===c.name);if(i>=0)R[i]=c;else{if(R.length>=8)R.shift();R.push(c)}persist();return c}
const inRoster10=ch=>roster10().some(x=>x&&x.name===ch.name&&JSON.stringify(x)===JSON.stringify(ch));

// ---------- creador: barra de la mano y «mis personajes» ----------
(function css10(){const s=document.createElement('style');s.textContent=`
.hand10{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0 4px;padding:7px 9px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);font-size:12px}
.hand10 b{margin-right:4px}.hand10 button{font-size:12px;padding:4px 10px;border-radius:14px}.hand10 button.on{background:var(--gold,#e8b45a);color:#1a1208}.hand10 .mut{flex-basis:100%;margin:2px 0 0}
.ros10{margin:6px 0;padding:7px 9px;border-radius:10px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)}.ros10 h4{margin:0 0 5px;font-size:13px}
.ros10 .chips{display:flex;flex-wrap:wrap;gap:5px}.ros10 .chip{display:inline-flex;align-items:center;gap:4px;font-size:12px;padding:4px 6px 4px 10px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.25);color:inherit;cursor:pointer}
.ros10 .chip.on{border-color:var(--gold,#e8b45a);box-shadow:0 0 0 1px var(--gold,#e8b45a) inset}.ros10 .chip i{font-style:normal;opacity:.6;padding:0 4px}.ros10 .chip i:hover{opacity:1}
#vestBtn{position:fixed;left:50%;bottom:max(12px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:60;display:none;font:700 13px Inter,system-ui,sans-serif;padding:8px 14px;border-radius:20px;border:1px solid rgba(232,180,90,.7);background:rgba(20,16,10,.82);color:#ffe2a8;cursor:pointer}
#vestBtn kbd{margin-left:6px;font-size:10px;opacity:.7}#vestBtn[disabled]{opacity:.5}
body.touch #vestBtn{bottom:auto;top:max(10px,env(safe-area-inset-top));left:auto;right:10px;transform:none;font-size:12px;padding:6px 10px}
#vest10{position:fixed;inset:0;z-index:70;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.45);font-family:Inter,system-ui,sans-serif}
#vest10.on{display:flex}#vest10 .box{width:min(520px,94vw);max-height:90vh;overflow:auto;background:rgba(16,14,20,.96);border:1px solid rgba(232,180,90,.45);border-radius:14px;padding:12px 14px;color:#eee;box-shadow:0 10px 40px rgba(0,0,0,.6)}
#vest10 h3{margin:0 0 2px;font:700 17px Cinzel,serif;color:#ffe2a8}#vest10 .sub{font-size:12px;opacity:.75;margin:0 0 8px}#vest10 .t{font-weight:700;color:#ffd27a}
#vest10 .sec{margin:9px 0}#vest10 .sec>b{display:block;font-size:12px;margin-bottom:4px;color:#ffe2a8}#vest10 select{width:100%;font:13px Inter,system-ui;padding:7px;border-radius:8px;background:#221e28;color:#eee;border:1px solid rgba(255,255,255,.18)}
#vest10 .row{display:flex;gap:6px;flex-wrap:wrap}#vest10 .row button{flex:1;font-size:13px;padding:7px 8px;border-radius:9px;border:1px solid rgba(255,255,255,.18);background:#221e28;color:#eee;cursor:pointer}
#vest10 .row button.on{background:var(--gold,#e8b45a);color:#1a1208;border-color:transparent}#vest10 .note{font-size:11px;opacity:.7;margin:3px 0 0}
#vest10 .foot{display:flex;gap:8px;margin-top:12px}#vest10 .foot button{flex:1;font:700 14px Inter,system-ui;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:#2a2530;color:#eee;cursor:pointer}
#vest10 .foot .go{background:var(--gold,#e8b45a);color:#1a1208;border-color:transparent}#vest10 input[type=color]{width:60px;height:32px;border:none;background:none;padding:0}`;document.head.appendChild(s)})();
{const rc0=renderCreate;renderCreate=function(){const ch=save.char,h=hands10(ch);CAT_NAMES.weapon='🗡 Arma · mano '+SN10[h.main];CAT_NAMES.off='🛡 Mano '+SN10[h.other];rc0();
  const el_=document.getElementById('createBody');if(!el_)return;const tabs=el_.querySelector('.tabs');
  if(CREATE.part==='arms'&&!el_.querySelector('.hand10')){const two=handsOf(ch.weapon)===2,d=document.createElement('div');d.className='hand10';
    d.innerHTML='<b>✋ Arma principal en la mano:</b><button class="pt'+(h.main==='izq'?' on':'')+'" data-m="izq">Izquierda</button><button class="pt'+(h.main==='der'?' on':'')+'" data-m="der">Derecha</button><button class="pt" data-m="swap" title="Cambia de mano">⇄</button>'+
      '<p class="mut">'+(two?'🙌 Tu arma es de dos manos: usa las dos.':'La mano '+SN10[h.other]+' lleva lo que elijas en «Mano '+SN10[h.other]+'»: un escudo, otra arma de una mano o nada.')+' Cambiar de mano no cambia tus estadísticas.</p>';
    (tabs?tabs.after(d):el_.prepend(d));d.querySelectorAll('button').forEach(b=>b.onclick=()=>{const m=b.dataset.m;ch.mano=m==='swap'?OTRA10(SIDE10(ch)):m;persist();CREATE.try=null;refreshPreview();renderCreate()})}
  if(CREATE.part==='general'&&!el_.querySelector('.ros10')){const d=document.createElement('div');d.className='ros10';const R=roster10();
    d.innerHTML='<h4>👥 Mis personajes</h4><div class="chips">'+(R.length?R.map((c,i)=>'<span class="chip'+(c.name===ch.name?' on':'')+'" data-i="'+i+'">'+(CAT.cls[c.cls]?CAT.cls[c.cls].em||'':'')+' '+String(c.name).replace(/</g,'&lt;')+'<i data-x="'+i+'" title="Borrar">✕</i></span>').join(''):'<span class="mut">Todavía no guardas ninguno.</span>')+
      '</div><div class="row2" style="margin-top:6px"><button class="pt" id="ros10save">💾 Guardar este personaje</button></div><p class="mut tip">Cambia entre ellos aquí o a media pelea con el 🧥 Vestidor. Se guardan con su nombre: para tener otro, cámbiale el nombre.</p>';
    (tabs?tabs.after(d):el_.prepend(d));
    d.querySelector('#ros10save').onclick=()=>{rosterSave10(ch);toast('💾 Guardado: '+ch.name);renderCreate()};
    d.querySelectorAll('.chip').forEach(b=>b.onclick=e=>{const x=e.target.closest('[data-x]');const R=roster10();
      if(x){const c=R[+x.dataset.x];if(c&&confirm('¿Borrar a «'+c.name+'» de tus personajes?')){R.splice(+x.dataset.x,1);persist();renderCreate()}return}
      const c=R[+b.dataset.i];if(!c)return;if(!inRoster10(ch))rosterSave10(ch);for(const k of Object.keys(save.char))delete save.char[k];Object.assign(save.char,clone10(c));persist();CREATE.try=null;refreshPreview();renderCreate();toast('👤 Ahora usas a '+c.name)})}}}

// ---------- 3) el vestidor ----------
const VEST={open:false,t:0,cd:0,draft:null,src:'actual',p:null};
const meP10=()=>game.online?(typeof localP==='function'?localP():null):players.find(q=>q&&!q.cpu&&!q.remote&&!q.dummy&&!q.mob);
const vestAllowed=()=>game.state==='play'&&!game.waves&&!!meP10();
// cambia el peleador en su lugar: conserva posición, daño, vidas y recargas
function rechar10(p,ch,fromNet){if(!p||!ch)return;const np=makePlayer(p.i,ch,p.cpu);const keep={x:p.x,y:p.y,z:p.z,vx:p.vx,vy:p.vy,vz:p.vz,dir:p.dir,yaw:p.yaw,ground:p.ground};
  scene.remove(p.wrap,p.sh,p.lb,p.ring);if(p.fsh)scene.remove(...p.fsh);
  for(const k of ['ch','def','C','M','wrap','sh','fsh','lb','ring','f'])p[k]=np[k];Object.assign(p,keep);p.atk=null;p.poseT=0;p.combo=0;
  p.pct=Math.min(p.pct,maxHP(p)*.95);p.sta=Math.min(p.sta??staMax(p),staMax(p));p.grd=Math.min(p.grd??grdMax(p),grdMax(p));p.spv=Math.min(p.spv,SP_MAX);
  for(let i=0;i<22;i++){const a=i/22*6.28;spark(p.x+Math.cos(a)*.8,p.y+.3+R()*1.6,p.z+Math.sin(a)*.8,i%2?0xffd27a:0xffffff,.5)}floatTxt(p,'🧥 '+p.C.name,0xffe2a8,1.2);
  if(game.online&&!fromNet&&!p.remote)netSend({t:'rechar',char:ch});buildHud()}
function vestOwnedWeapons(d){let L;try{L=visibleIds('weapon',d)}catch(e){L=Object.keys(CAT.weapon)}
  return [...new Set([d.weapon,...L])].filter(id=>CAT.weapon[id]&&(id===d.weapon||owns('weapon',id))&&allowedFor(d.cls,CAT.weapon[id]))}
function vestOwnedOff(d){return Object.keys(CAT.off).filter(id=>{const it=CAT.off[id];if(!it||!allowedFor(d.cls,it))return false;if(id!=='auto'&&id!=='ninguno'&&!owns('off',id)&&d.off!==id)return false;return offOf({...d,off:id})===id||id==='auto'})}
function vestRender(){const box=document.querySelector('#vest10 .box');if(!box)return;const d=VEST.draft,h=hands10(d),R=roster10(),two=handsOf(d.weapon)===2,esc=s=>String(s).replace(/</g,'&lt;');
  const W=vestOwnedWeapons(d),O=vestOwnedOff(d),DS=Object.keys(DISC).filter(id=>owns('disc',id)||id===d.disc);
  box.innerHTML='<h3>🧥 Vestidor</h3><p class="sub">Aquí no puedes atacar ni te pueden pegar. Tienes <span class="t" id="vestT">'+Math.ceil(VEST.t)+'</span> s para volver.'+(game.online?' Tu rival ve que estás cambiándote.':'')+'</p>'+
    '<div class="sec"><b>👥 Cambiar de personaje</b><div class="row">'+['actual',...R.map((c,i)=>'r'+i)].map(k=>{const c=k==='actual'?save.char:R[+k.slice(1)];if(!c||(k!=='actual'&&c.name===save.char.name&&JSON.stringify(c)===JSON.stringify(save.char)))return '';return '<button data-src="'+k+'" class="'+(VEST.src===k?'on':'')+'">'+(k==='actual'?'✔ ':'')+(CAT.cls[c.cls]?CAT.cls[c.cls].em||'':'')+' '+esc(c.name)+'</button>'}).join('')+'</div>'+
      (R.length?'':'<p class="note">Guarda más personajes en el creador (General → Mis personajes) para cambiar entre ellos aquí.</p>')+'</div>'+
    '<div class="sec"><b>🗡 Arma</b><select id="vW">'+W.map(id=>'<option value="'+id+'"'+(id===d.weapon?' selected':'')+'>'+esc(CAT.weapon[id].n)+(handsOf(id)===2?' · 🙌 dos manos':' · ✋ una mano')+'</option>').join('')+'</select></div>'+
    '<div class="sec"><b>✋ Arma principal en la mano</b><div class="row"><button data-m="izq" class="'+(h.main==='izq'?'on':'')+'">Izquierda</button><button data-m="der" class="'+(h.main==='der'?'on':'')+'">Derecha</button></div></div>'+
    '<div class="sec"><b>🛡 Mano '+SN10[h.other]+'</b>'+(two?'<p class="note">🙌 Tu arma es de dos manos: ocupa las dos.</p>':'<select id="vO">'+O.map(id=>'<option value="'+id+'"'+(id===(d.off||'auto')?' selected':'')+'>'+(CAT.off[id].em||'')+' '+esc(CAT.off[id].n)+'</option>').join('')+'</select>')+'</div>'+
    '<div class="sec"><b>🥋 Estilo de pelea</b><select id="vD">'+DS.map(id=>'<option value="'+id+'"'+(id===d.disc?' selected':'')+'>'+esc(DISC[id].n)+'</option>').join('')+'</select></div>'+
    '<div class="sec"><b>🎨 Color de la ropa</b><input type="color" id="vC" value="'+(/^#[0-9a-f]{6}$/i.test(d.color||'')?d.color:'#8899aa')+'"></div>'+
    '<div class="foot"><button id="vNo">Cancelar</button><button id="vGo" class="go">⚔ Listo, a pelear</button></div>';
  const q=s=>box.querySelector(s);
  box.querySelectorAll('[data-src]').forEach(b=>b.onclick=()=>{VEST.src=b.dataset.src;VEST.draft=clone10(VEST.src==='actual'?save.char:R[+VEST.src.slice(1)]);vestRender()});
  box.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{d.mano=b.dataset.m;vestRender()});
  q('#vW').onchange=e=>{d.weapon=e.target.value;if(handsOf(d.weapon)===2||offOf(d)!==(d.off||'auto'))d.off='auto';vestRender()};
  if(q('#vO'))q('#vO').onchange=e=>{d.off=e.target.value};q('#vD').onchange=e=>{d.disc=e.target.value};q('#vC').oninput=e=>{d.color=e.target.value};
  q('#vNo').onclick=()=>vestClose(false);q('#vGo').onclick=()=>vestClose(true)}
function vestOpen(){if(VEST.open||!vestAllowed())return;if(VEST.cd>0){toast('🧥 El vestidor vuelve a abrir en '+Math.ceil(VEST.cd)+' s');return}const p=meP10();if(!p||p.dead)return;
  VEST.open=true;VEST.t=45;VEST.p=p;VEST.src='actual';VEST.draft=clone10(save.char);p.vest10=true;p.inv=Math.max(p.inv,.5);
  let o=document.getElementById('vest10');if(!o){o=document.createElement('div');o.id='vest10';o.innerHTML='<div class="box"></div>';document.body.appendChild(o);o.addEventListener('keydown',e=>e.stopPropagation())}
  o.classList.add('on');vestRender();floatTxt(p,'🧥 en el vestidor',0xffe2a8,1.4);if(game.online)netSend({t:'vest',on:1})}
function vestClose(apply){if(!VEST.open)return;VEST.open=false;const o=document.getElementById('vest10');if(o)o.classList.remove('on');const p=VEST.p;VEST.p=null;VEST.cd=10;
  if(p){p.vest10=false;p.inv=Math.max(p.inv,.8);if(game.online)netSend({t:'vest',on:0})}
  if(!apply||!p||game.state!=='play')return;let d=fixOnly(VEST.draft);if(handsOf(d.weapon)===2)d.off='auto';
  const changed=JSON.stringify(d)!==JSON.stringify(save.char);if(!changed)return;
  if(VEST.src!=='actual'&&!inRoster10(save.char))rosterSave10(save.char);
  for(const k of Object.keys(save.char))delete save.char[k];Object.assign(save.char,clone10(d));persist();rechar10(p,clone10(d),false)}
// sin controles mientras estás en el vestidor
{const ri0=readInput;readInput=function(p){if(p&&p.vest10)return NOIN;return ri0(p)}}
{const st0=stateTick;stateTick=function(p,dt){st0(p,dt);if(!p)return;if(p.vest10||p.vestR10){p.inv=Math.max(p.inv,.3);p.vT10=(p.vT10||0)-dt;if(p.vT10<=0){p.vT10=1.6;floatTxt(p,'🧥 en el vestidor',0xffe2a8,1.2)}}}}
// botón y tecla Z
(function(){const b=document.createElement('button');b.id='vestBtn';b.innerHTML='🧥 Vestidor<kbd>Z</kbd>';b.onclick=()=>VEST.open?vestClose(false):vestOpen();document.body.appendChild(b);
  addEventListener('keydown',e=>{if(e.code!=='KeyZ'||e.repeat)return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='SELECT'||t.tagName==='TEXTAREA'))return;if(VEST.open)vestClose(false);else if(vestAllowed())vestOpen()});
  let last=performance.now();setInterval(()=>{const now=performance.now(),dt=(now-last)/1000;last=now;VEST.cd=Math.max(0,VEST.cd-dt);
    const ok=vestAllowed();b.style.display=ok||VEST.open?'block':'none';b.disabled=!VEST.open&&VEST.cd>0;b.innerHTML=VEST.open?'🧥 Cerrar vestidor<kbd>Z</kbd>':VEST.cd>0?'🧥 Vestidor en '+Math.ceil(VEST.cd)+' s':'🧥 Vestidor<kbd>Z</kbd>';
    if(VEST.open){VEST.t-=dt;const e=document.getElementById('vestT');if(e)e.textContent=Math.max(0,Math.ceil(VEST.t));if(VEST.t<=0||game.state!=='play'||!VEST.p||!players.includes(VEST.p)){if(VEST.t<=0)toast('🧥 Se acabó el tiempo del vestidor');vestClose(false)}}},200)})();
// red: el rival ve cuando estás en el vestidor y recibe tu personaje nuevo
{const on0=onNet;onNet=function(d0){const d=limpiaRed(d0);if(d&&game.online&&typeof d.t==='string'){const r=players[1-NET.me];
    if(d.t==='vest'){if(r){r.vestR10=!!d.on;if(d.on)floatTxt(r,'🧥 '+(NET.rname||'Tu rival')+' está en el vestidor',0xffe2a8,1.6)}return}
    if(d.t==='rechar'){const c=cleanChar(d.char);if(!c||!r)return;NET.rchar=c;NET.rname=c.name;r.vestR10=false;rechar10(r,c,true);return}}return on0(d0)}}
Object.assign(window.__dbg||{},{VEST,vestOpen,vestClose,rechar10,roster10,rosterSave10,hands10,startOnline:(...a)=>startOnline(...a),onNet:d=>onNet(d),NET});
