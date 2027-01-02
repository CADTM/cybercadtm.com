// ===================== MODO FARMEO: mazmorra de zombis y castillo encantado (5 niveles cada uno) =====================
// Reutiliza el motor de oleadas (daño, muerte, HUD, recompensas) con enemigos y reglas propias.
const FARM={on:false,id:null,lv:0,queue:[],spawnT:0,pauseT:0,kills:0,pts:0};
const FARM_CAP=4;   // enemigos vivos a la vez
const FARMS={
  mazmorra:{name:'🧟 Mazmorra de los muertos',map:'cripta',desc:'Farmeo de 5 niveles: oleadas de zombis. Nivel 5: jefe Señor Zombi.',boss:'El Señor Zombi',bossKind:'zombi',
    list:lv=>Array(3+lv).fill('zombi')},
  castillo:{name:'👻 Castillo encantado',map:'infierno',desc:'Farmeo de 5 niveles: fantasmas y cofres mímicos. Nivel 5: jefe Rey Fantasma.',boss:'El Rey Fantasma',bossKind:'fantasma',
    list:lv=>[...Array(2+lv).fill('fantasma'),...Array(Math.max(0,lv-1)).fill('mimico')]}
};
// aspecto y estadísticas base de cada enemigo del farmeo
const FK={
  zombi:{base:'monje',skin:'#7c9a6a',color:'#3b4a2c',spd:.72,hp:1,tag:'Zombi'},
  fantasma:{base:'mago',skin:'#dfe8ff',color:'#8fa0e0',spd:.95,hp:.8,tag:'Fantasma',ghost:true},
  mimico:{base:'monje',skin:'#a88a5a',color:'#6b4420',spd:.8,hp:1.3,tag:'Cofre mímico',mimic:true}
};
function farmQueue(id,lv){const q=FARMS[id].list(lv);if(lv===5)q.push('jefe');return q}

// el fantasma es translúcido y flota sobre el suelo
function farmGhostify(p){p.farmGhost=true;p.wrap.traverse(o=>{if(o.isMesh&&o.material&&o.material!==DOJO.R3.inkMat){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.5;o.material.depthWrite=false}})}
// el cofre mímico: oculta al personaje y muestra un cofre con dientes que muerde
function farmMimicify(p){p.farmMimic=true;p.M.root.visible=false;
  const g=new THREE.Group(),wood=new THREE.MeshStandardMaterial({color:0x6b4420,roughness:.8}),band=new THREE.MeshStandardMaterial({color:0xd8a83a,metalness:.6,roughness:.35}),tooth=new THREE.MeshStandardMaterial({color:0xf2f0e6,roughness:.5});
  const body=new THREE.Mesh(new THREE.BoxGeometry(70,46,46),wood);body.position.y=23;g.add(body);
  const lid=new THREE.Group();lid.position.set(0,46,-23);const lidM=new THREE.Mesh(new THREE.BoxGeometry(72,14,46),wood);lidM.position.set(0,7,23);lid.add(lidM);
  for(let i=0;i<7;i++){const t=new THREE.Mesh(new THREE.ConeGeometry(3,9,4),tooth);t.position.set(-27+i*9,-2,46);t.rotation.x=Math.PI;lid.add(t)}
  g.add(lid);const b=new THREE.Mesh(new THREE.BoxGeometry(74,6,50),band);b.position.set(0,24,0);g.add(b);
  p.wrap.add(g);p.farmMimicG={g,lid};}

function spawnFarm(kind){
  const lv=FARM.lv,boss=kind==='jefe',F=FARMS[FARM.id],base=boss?F.bossKind:kind,K=FK[base];
  const ch={...PRESETS[K.base],skin:K.skin,color:K.color,name:boss?F.boss:K.tag};
  const p=makePlayer(1,ch,true);p.mob=true;p.boss=boss;p.stocks=1;p.mobLv=lv;p.farmKind=base;p.C.name=ch.name;
  const hpK=(.6+.08*lv)*(boss?3:1)*K.hp,dmgK=(.6+.05*lv)*(boss?1.3:1),spdK=K.spd*(boss?.9:1);
  p.C={...p.C,mods:{...p.C.mods},maxHP:Math.round(p.C.maxHP*hpK),staMax:Math.round((p.C.staMax||100)*Math.max(.6,hpK*.9)),grdMax:Math.round((p.C.grdMax||100)*(.6+.04*lv)),atk:{...p.C.atk,dmg:p.C.atk.dmg*dmgK},speed:p.C.speed*spdK};
  p.sta=staMax(p);p.grd=grdMax(p);p.lazyK=Math.max(0,.5-.05*lv);
  // aparecen en un anillo alrededor del centro de la arena
  const a=R()*Math.PI*2,rr=7.5+R()*2;p.x=CENTER.x+Math.cos(a)*rr;p.z=CENTER.z+Math.sin(a)*rr;p.y=groundAt(p.x,p.z)??0;p.inv=.7;
  const me=players[0],dx=me.x-p.x,dz=me.z-p.z,d=Math.hypot(dx,dz)||1;p.dir={x:dx/d,z:dz/d};
  if(boss){p.wrap.scale.multiplyScalar(1.35);p.C.weight=(p.C.weight||1)*1.6}
  if(K.ghost)farmGhostify(p);
  if(K.mimic)farmMimicify(p);
  p.lb.material.map=labelTex((boss?'👑 ':'Nv '+lv+' · ')+ch.name,boss?'#ffb02a':K.ghost?'#b8d0ff':K.mimic?'#e0a050':'#8fd07a');p.lb.material.needsUpdate=true;mobBar(p);
  shockwave(p.x,p.y+.05,p.z,K.ghost?0x8fb8ff:boss?0xffb02a:0x6aff6a,boss?3:1.5);
  players.push(p);waveHud();
}

function farmLevelClear(){
  const lv=FARM.lv,g=lv===5?20:4+lv*2;FARM.pts+=g;save.pts+=g;persist();
  const me=players[0];if(me&&!me.dead){me.pct=Math.max(0,me.pct-maxHP(me)*.2);me.sta=staMax(me);me.grd=grdMax(me);me.spv=SP_MAX;aura(me,0x7dff9a,1.2);updateHud()}
  if(lv>=5){farmOver(true);return}
  flash('¡NIVEL '+lv+' LIMPIO! +'+g+' pts');FARM.pauseT=3;waveHud();
}
function farmNext(){FARM.lv++;FARM.queue=farmQueue(FARM.id,FARM.lv);FARM.spawnT=.6;WAVE.n=FARM.lv;
  flash('NIVEL '+FARM.lv+'/5 · '+FARMS[FARM.id].name);waveHud()}

// reloj del farmeo: aparición escalonada, animaciones y fin de nivel
function farmTick(dt){
  const mobs=players.filter(q=>q.mob&&!q.dead);
  for(let i=0;i<mobs.length;i++)for(let j=i+1;j<mobs.length;j++){const a=mobs[i],b=mobs[j],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(d<.8&&d>1e-4){const k=(.8-d)*.5;a.x-=dx/d*k;a.z-=dz/d*k;b.x+=dx/d*k;b.z+=dz/d*k}}
  for(let i=players.length-1;i>=1;i--){const p=players[i];if(!p.mob)continue;
    if(p.bar){const f=Math.max(0,1-p.pct/maxHP(p))*Math.max(0,Math.min(1,(p.sta??1)/staMax(p)*1.2));const y=p.y+2.52*(p.wrap.scale.y/MSCALE);p.bar.bg.position.set(p.x-.55,y,p.z);p.bar.fg.position.set(p.x-.53,y,p.z);p.bar.fg.scale.x=1.06*Math.min(f,Math.max(0,1-p.pct/maxHP(p)))||.001;p.bar.bg.visible=p.bar.fg.visible=!p.dead}
    if(!p.dead){p.fT=(p.fT||0)+dt;
      if(p.farmGhost)p.y=(groundAt(p.x,p.z)??0)+1.3+.18*Math.sin(p.fT*2.5);
      if(p.farmMimicG)p.farmMimicG.lid.rotation.x=-.3*(.5+.5*Math.sin(p.fT*6))}
    if(p.dead){p.goneT-=dt;if(p.wrap)p.wrap.scale.multiplyScalar(Math.max(.5,1-dt*2.5));if(p.goneT<=0){removePlayer(p);players.splice(i,1)}}}
  if(game.state!=='play')return;
  if(FARM.pauseT>0){FARM.pauseT-=dt;if(FARM.pauseT<=0)farmNext();return}
  if(FARM.queue.length){FARM.spawnT-=dt;if(FARM.spawnT<=0&&mobs.length<FARM_CAP){FARM.spawnT=.9;spawnFarm(FARM.queue.shift())}return}
  if(mobs.length===0)farmLevelClear();
}

function startFarm(id){const F=FARMS[id];game.online=false;clearMatch();selectMap(F.map);game.waves=true;
  Object.assign(FARM,{on:true,id,lv:0,queue:[],spawnT:0,pauseT:3,kills:0,pts:0});
  WAVE.from=0;WAVE.bless=[];WAVE.choosing=false;Object.assign(WAVE,{n:0,kills:0,toSpawn:0,spawnT:0,pause:0,boss:false,bossOut:false,pts:0});
  players=[makePlayer(0,save.char,false)];
  game.winner=null;game.state='play';game.matchSec=0;showScreen(null);document.getElementById('over').classList.remove('show');document.body.classList.remove('inmenu');buildHud();waveHud();flash('¡FARMEO: '+F.name+'!')}

function farmOver(won){if(game.state!=='play')return;game.state='over';const F=FARMS[FARM.id];
  save.farmDone=save.farmDone||{};if(won)save.farmDone[FARM.id]=(save.farmDone[FARM.id]||0)+1;persist();
  const o=document.getElementById('over');o.querySelector('h2').textContent=won?'¡FARMEO COMPLETADO!':'CAÍSTE EN EL NIVEL '+FARM.lv+'/5';o.querySelector('h2').style.color=won?'#ffd27a':'#ff6a5a';
  o.querySelector('p').textContent=(won?'Limpiaste los 5 niveles de '+F.name+'. ':'')+'Derrotaste '+FARM.kills+' enemigos y ganaste '+FARM.pts+' puntos.'+(won?' Completados: '+save.farmDone[FARM.id]+'.':'');
  o.classList.add('show');waveHud()}

// ---- enganche con el motor de oleadas (sólo actúa en farmeo) ----
const clearMatch0=clearMatch;clearMatch=function(){FARM.on=false;return clearMatch0()};
const waveTick0=waveTick;waveTick=function(dt){if(!FARM.on||!game.waves)return waveTick0(dt);return farmTick(dt)};
const waveHud0=waveHud;waveHud=function(){if(!FARM.on)return waveHud0();const e0=waveHudEl();e0.style.display='none';const card=document.getElementById('hp0');if(!card)return;
  let e=card.querySelector('.wvline');if(!e){e=document.createElement('div');e.className='wvline';const inf=card.children[1];inf.insertBefore(e,inf.firstChild)}
  const alive=players.filter(q=>q.mob&&!q.dead).length;
  e.innerHTML='<b>'+FARMS[FARM.id].name+' · NIVEL '+Math.max(1,FARM.lv)+'/5</b><span>👹 '+(alive+FARM.queue.length)+'</span><span>💀 '+FARM.kills+'</span><span>⭐ +'+FARM.pts+'</span>'};
const mobDie0=mobDie;mobDie=function(p,byKO){if(FARM.on&&p.mob)FARM.kills++;return mobDie0(p,byKO)};
const waveOver0=waveOver;waveOver=function(won){if(FARM.on)return farmOver(won);return waveOver0(won)};
const rematch0=rematch;rematch=function(){if(FARM.on&&game.state!=='play'){startFarm(FARM.id);return}return rematch0()};
const renderPlay0=renderPlay;renderPlay=function(){renderPlay0();const el_=document.getElementById('playBody');if(!el_)return;
  el_.insertAdjacentHTML('beforeend','<h4>Modo farmeo · 5 niveles</h4><div class="grid">'+Object.keys(FARMS).map(id=>'<button class="it" data-farm="'+id+'" style="--rc:#7dffb0"><b>'+FARMS[id].name+'</b><span>'+FARMS[id].desc+(save.farmDone&&save.farmDone[id]?' <i class="hm">✔ Completado '+save.farmDone[id]+' vez/veces</i>':'')+'</span></button>').join('')+'</div>');
  el_.querySelectorAll('[data-farm]').forEach(b=>b.onclick=()=>startFarm(b.dataset.farm))};
Object.assign(window.__dbg||{},{startFarm,FARM,farmOver});
