s=open('v1.html').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(a[:80],s.count(a)); s=s.replace(a,b)
rep('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>','<script src="vendor/three-0.149.0.min.js"></script><script src="vendor/gltf-0.149.0.min.js"></script>')
# CSS
rep("  #score{","  #hud{position:fixed;bottom:34px;left:50%;transform:translateX(-50%);display:flex;gap:14px;pointer-events:none}\n  #hud .card{display:flex;align-items:center;gap:10px;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:6px 14px 6px 6px;backdrop-filter:blur(6px);min-width:240px}\n  #hud .card.p0{border-color:rgba(255,122,107,.5)}#hud .card.p1{border-color:rgba(107,182,255,.5)}\n  #hud .face{width:52px;height:52px;border-radius:10px;border:2px solid;display:flex;align-items:center;justify-content:center;font:800 15px Cinzel,serif;background:rgba(255,255,255,.06)}\n  #hud .who{font:700 11px Inter;letter-spacing:.12em}#hud .nm{font:600 11px Inter;opacity:.8}\n  #hud .stk i{display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--gold);margin-right:4px;box-shadow:0 0 6px var(--gold)}#hud .stk i.off{background:#333;box-shadow:none}\n  #hud .bar{display:flex;gap:4px;margin-top:4px;pointer-events:auto}\n  #hud .sl{position:relative;width:34px;height:34px;padding:0;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:15px}\n  #hud .sl b{position:relative;z-index:1}#hud .sl kbd{position:absolute;right:1px;bottom:1px;font-size:8px;padding:0 2px;margin:0;z-index:1}\n  #hud .sl i{position:absolute;left:0;right:0;bottom:0;background:rgba(0,0,0,.65)}#hud .sl.rdy{border-color:var(--gold);box-shadow:0 0 8px rgba(232,180,90,.45)}\n  #hud .card.buff{box-shadow:0 0 16px rgba(180,107,255,.55)}#hud .card.eng .who::after{content:' · ENFRENTADOS';color:#e8b45a}\n  #hud .pct{margin-left:auto;font:800 30px Cinzel,serif;text-shadow:0 2px 0 #000;min-width:70px;text-align:right}\n  .ov{position:fixed;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;background:rgba(6,10,14,.7);backdrop-filter:blur(3px);z-index:5;padding:20px}\n  .ov.show{display:flex}.ov h2{font:800 34px Cinzel,serif;letter-spacing:.1em;margin:0 0 10px}.ov p{font-size:13px;opacity:.8}.ov .row{display:flex;gap:10px;margin-top:8px}\n  #score{")
rep("#help{bottom:40px;","#help{bottom:110px;")
rep("@media (max-width:720px){#help{display:none}","@media (max-width:1400px){#help{display:none}")
s=s.replace("#tools{max-width:60vw}}","#tools{max-width:60vw}}\n  @media (max-width:720px){#hud .card{min-width:0;padding-right:10px}#hud .nm{display:none}  #hud .pct{font-size:22px;min-width:50px}#title p{display:none}}",1)
# HTML
rep('<button id="bReset">Reiniciar<kbd>R</kbd></button>','<button id="bReset">Revancha<kbd>R</kbd></button>\n  <button id="bSel">Menú <kbd>Esc</kbd></button>')
a=s.index('<div id="help" class="panel">');b=s.index('<div id="flash"></div>')
s=s[:a]+'''<div id="help" class="panel">
  <div><b class="p1">P1</b> mover <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> · saltar <kbd>Espacio</kbd> · golpe <kbd>F</kbd> · guardia <kbd>G</kbd> (un toque) · habilidades <kbd>1</kbd>–<kbd>5</kbd> · girar barra <kbd>X</kbd></div>
  <div>🎮 control (Steam Deck / Xbox): stick o cruceta moverse · <kbd>A</kbd> golpe · <kbd>B</kbd> saltar · <kbd>X</kbd> guardia · <kbd>Y</kbd> <kbd>LB</kbd> <kbd>RB</kbd> <kbd>LT</kbd> <kbd>RT</kbd> habilidades 1–5 · <kbd>View</kbd> girar barra · <kbd>L3</kbd> gesto · <kbd>R3</kbd> bala · stick derecho: ↔ girar cámara, ↑ siguiente objetivo · <kbd>Menú</kbd> rendirse / menú</div>
  <div>🎯 precisión contra 💨 esquiva: si tu esquiva supera la precisión del rival, sus golpes físicos fallan más (mínimo 25% le atinan) · los críticos nunca fallan · la magia no se esquiva, la frena la defensa mágica</div>
  <div>🎤 órdenes por voz: <kbd>M</kbd> o el botón «Voz» · di el nombre de una habilidad, «bala de fuego», «arma lanza», «siguiente objetivo», «saludo»</div>
  <div>🎯 elegir objetivo: toca o haz clic sobre el enemigo, o <kbd>Tab</kbd> · durante un casteo, la guardia lo cancela (recuperas la mitad del SP)</div>
  <div><b class="p2">P2</b> <kbd>↑</kbd><kbd>←</kbd><kbd>↓</kbd><kbd>→</kbd> · saltar <kbd>Enter</kbd> · golpe <kbd>K</kbd> · guardia <kbd>L</kbd> (un toque) · habilidades <kbd>6</kbd>–<kbd>0</kbd> · girar barra <kbd>U</kbd></div>
  <div><b>Cámara</b> rueda = zoom · <kbd>Q</kbd>/<kbd>E</kbd> girar · <kbd>V</kbd> 2D/ISO</div>
  <div class="note">Modo melee: al entrar en el círculo del rival los dos se encaran siempre; fuera del círculo puedes darle la espalda y alejarte. Barra de habilidades: hasta 10 en el creador, 5 en pantalla; gira la barra para usar las otras 5 (también con clic). Mantén el golpe para combos largos. Gana quien deja al rival sin vida o sin resistencia.</div>
</div>

<div id="hud"></div>
'''+s[b:]
rep('<div id="flash"></div>','<div id="flash"></div><div id="critFlash"></div>\n<div id="over" class="ov"><h2></h2><p></p><div class="row"><button id="bAgain" class="on">Revancha<kbd>R</kbd></button><button id="bPick">Menú<kbd>Esc</kbd></button></div></div>')
# JS: módulo DOJO + juego
L=s.split('\n')
i0=next(i for i,l in enumerate(L) if '// ---------- peleadores 2D (sprites) ----------' in l)
i1=next(i for i,l in enumerate(L) if l.startswith('function groundAt('))
j0=next(i for i,l in enumerate(L) if l.startswith('const CTRL=['))
j1=next(i for i,l in enumerate(L) if l.startswith('let flashT=0;'))
chunk=open('r3chunk.js').read()
dojo="""// ===== Motor 3D de personajes del Dojo de Entrenamiento (copiado de cybercadtm.com/dojo, encapsulado) =====
const DOJO=(function(THREE){let frame=0,P1=null,P2=null,introT=0,introMax=130,mode='train',scene='fight',DPRK=1,infLife=true;
const R3={ok:true,models:new Map(),T:THREE,scene:new THREE.Scene()};
{const g=new Uint8Array([78,78,78,255,112,112,112,255,152,152,152,255,192,192,192,255,226,226,226,255,255,255,255,255]);R3.grad=new THREE.DataTexture(g,6,1,THREE.RGBAFormat);R3.grad.minFilter=R3.grad.magFilter=THREE.NearestFilter;R3.grad.needsUpdate=true;
 R3.inkMat=new THREE.MeshBasicMaterial({color:0x120e18,side:THREE.BackSide});R3.keyV=new THREE.Vector3(.3,.7,.6).normalize();}
"""+chunk+"""
return {r3Build,pose3,r3Apply,PZ,FEL_POSES,R3,guardOf,blockOf,relP,STYLE,mixP,ease,r3Eyes,r3Face,r3Part,r3Mat,rbGeo,tick(){frame++}};})(THREE);
"""
game=open('game3.js').read()+'\n'+open('mod5.js').read()+'\n'+open('mod6.js').read()+'\n'+open('mod7.js').read()+'\n'+open('mod8.js').read()+'\n'+open('mod9.js').read()+'\n'+open('net.js').read()+'\n'+open('touch.js').read()+'\n'+open('mod10.js').read()+'\n'+open('mod11.js').read();maps=open('maps.js').read()
newkey="""addEventListener('keydown',e=>{if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter'].includes(e.code))e.preventDefault();
  if(!keys[e.code]){if(e.code==='KeyQ')rotate(-1);if(e.code==='KeyE')rotate(1);if(e.code==='KeyV')toggleView();if(e.code==='KeyC')toggleCam();if(e.code==='KeyR'&&game.state!=='menu')rematch();if(e.code==='Escape'&&game.state!=='menu'){if(game.state==='play')askSurrender();else openMenu('main')}}
  keys[e.code]=true});"""
mid=L[i1:j0]
# reemplazar keydown dentro de mid
ms='\n'.join(mid)
k0=ms.index("addEventListener('keydown'");k1=ms.index("keys[e.code]=true});")+len("keys[e.code]=true});")
ms=ms[:k0]+newkey+ms[k1:]
ms=ms.replace('function groundAt(wx,wz){','function criptaGround(wx,wz){',1)
L=L[:i0]+[dojo]+[maps]+[ms]+[game]+L[j1+1:]
s='\n'.join(L)
rep("function resetAll(){players.forEach(p=>{p.ko=0;respawn(p);document.getElementById('ko'+(p.i+1)).textContent=0});userZoom=1}\n","")
rep("if(dyn){const a=","if(dyn&&(players.length===2||game.waves&&players[0])){const a=(game.waves?[players[0],oppOf(players[0])||players[0]]:players).map(p=>p.y<-2?SPAWN[p.i]:p);const _u=")
rep("document.getElementById('bReset').onclick=resetAll;","document.getElementById('bReset').onclick=rematch;document.getElementById('bSel').onclick=()=>game.state==='play'?askSurrender():openMenu('main');document.getElementById('bAgain').onclick=rematch;document.getElementById('bPick').onclick=()=>openMenu('main');")
rep("const players=[makePlayer(0),makePlayer(1)];","openMenu('main');")
rep("  players.forEach(p=>stepPlayer(p,dt));","  DOJO.tick();{const gd=gameDt(dt);players.forEach(p=>stepPlayer(p,gd,t));stepProjs(gd)}stepFx(dt);propsTick(dt);minionTick(dt);waveTick(dt);fxIconTick(dt);pracTick(dt);castTick(dt);fieldTick(dt);uiTick(dt);padRead();crackTick(dt);monkTick(dt);marksTick(dt);postTick(dt);smokeTick(dt);fxTick(dt);netTick(dt);tickProgress(dt);if(MAP.update)MAP.update(dt,t);hudAcc+=dt;if(hudAcc>.1){hudAcc=0;hudTick()}\n  floats.forEach(f=>{const under=players.some(p=>p.x>f.x0-.3&&p.x<f.x1+.3&&p.z>f.z0-.3&&p.z<f.z1+.3&&p.y<f.top-.3);const tg=under?.08:1;\n    f.mats.forEach(m=>{m.opacity+=(tg-m.opacity)*Math.min(1,dt*8);const tr=m.opacity<.98;if(m.transparent!==tr){m.transparent=tr;m.needsUpdate=true}m.depthWrite=!tr});\n    const op=f.mats[0].opacity;f.mesh[2].material.opacity=.7*op;f.mesh[3].material.opacity=.75*op;f.mesh[0].castShadow=f.mesh[1].castShadow=op>.5});")
rep("const slab=new THREE.Mesh(new THREE.BoxGeometry(w,.4,d),[mSide,mSide,mPlatTop,mRock,mSide,mSide]);","const fm=[mSide.clone(),mPlatTop.clone(),mRock.clone()];f.mats=fm;const slab=new THREE.Mesh(new THREE.BoxGeometry(w,.4,d),[fm[0],fm[0],fm[1],fm[2],fm[0],fm[0]]);")
rep("const cone=new THREE.Mesh(new THREE.ConeGeometry(Math.min(w,d)*.48,f.main?1.8:.9,6),mRock);","const cone=new THREE.Mesh(new THREE.ConeGeometry(Math.min(w,d)*.48,f.main?1.8:.9,6),fm[2]);")
rep("cone.rotation.x=Math.PI;cone.position.set(slab.position.x,f.top-.4-(f.main?.9:.45),slab.position.z);","cone.rotation.x=Math.PI;cone.scale.y=f.main?.4:.5;cone.position.set(slab.position.x,f.top-.4-(f.main?.36:.22),slab.position.z);")
rep("cam.lookAt(camTarget);","cam.lookAt(camTarget);if(shakeA>0){cam.position.x+=(R()-.5)*shakeA;cam.position.y+=(R()-.5)*shakeA;shakeA=Math.max(0,shakeA-dt*1.2)}")
rep("hh=Math.min(12,Math.max(6.8,5+Math.hypot","hh=Math.min(11.5,Math.max(6,4.4+Math.hypot")
rep("a[0].z-a[1].z)*.4))}","a[0].z-a[1].z)*.4))}\n  if(dyn&&game.state!=='menu'&&players.length){const F=camFit();tx=F.x;tz=F.z;hh=F.h}")
rep("<p>Arena compartida · prototipo de escenario v0.1</p>","<p>Arenas de fantasía · crea tu peleador · <span id=\"ptsBadge\"></span></p>")

# ----- cambios para menú, arenas y progresión -----
rep("Object.assign(moon.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:70});moon.shadow.bias=-0.0006;","Object.assign(moon.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:70});moon.shadow.bias=-0.0006;\nconst __mark=scene.children.length;")
rep("const floats=[","let floats=[")
rep("  let tx=CENTER.x,tz=CENTER.z,hh=9.5;","  let tx=CENTER.x,tz=CENTER.z,hh=9.5;\n  if(game.state==='menu'){const mc=menuCam(),ax=camAxes(),side=mc.side;tx=MAP.preview.x+ax.rx*side;tz=MAP.preview.z+ax.rz*side;hh=mc.h}")
rep("camTarget.y=mode==='side'?1.2:.5;","camTarget.y=game.state==='menu'?(groundAt(MAP.preview.x,MAP.preview.z)??0)+menuCam().y:(mode==='side'?1.2:.5)+(CENTER.y-.5);")
rep("camTarget.x+=(tx-camTarget.x)*dt*3;camTarget.z+=(tz-camTarget.z)*dt*3;","const ck=game.state==='menu'?1:dt*5;camTarget.x+=(tx-camTarget.x)*Math.min(1,ck);camTarget.z+=(tz-camTarget.z)*Math.min(1,ck);")
rep("halfH+=(hh/userZoom-halfH)*Math.min(1,dt*3);","{const hT=game.state==='menu'?hh:(dyn?hh:hh/userZoom*(MOBILE?.72:1));halfH+=(hT-halfH)*Math.min(1,dt*(game.state==='menu'?8:(hT>halfH?6:2.2)))}")
menuHTML="""<div id="toast"></div>
<div id="modal" class="ov"><div class="box"><h3></h3><div class="mb"></div><div class="row"><button id="modalOk">Cerrar</button></div></div></div>
<div id="menu"><div id="cInfo"></div>
  <section class="scr" id="scr-main"><h1>SOLO PVP</h1><h2 class="sub">DUELOS 1 VS 1</h2><p id="mainSub"></p>
    <div class="col"><button class="big on" data-go="play">Jugar</button><button class="big" data-go="waves">⚔ Modo oleadas</button><button class="big" data-go="practice">🎯 Sala de pruebas</button><button class="big" data-go="herrero">⚒ Herrero y mercado</button><button class="big" id="bkBtn">💾 Pasar progreso a otro dispositivo</button><button class="big" data-go="online">Jugar en línea</button><button class="big" data-go="create">Crear personaje</button><button class="big" data-go="shop">Mejoras (puntos)</button><button class="big" data-go="chest">Cofres por tiempo</button><button class="big" data-go="support">Apoyar el juego</button></div></section>
  <section class="scr side" id="scr-create"><div class="hd"><h3>Crea tu peleador</h3><span id="ptsTop" class="pill"></span></div><div id="createBody"></div><div class="row"><button data-go="main">Volver</button><button class="on" data-go="play">Listo, a jugar</button></div></section>
  <section class="scr side" id="scr-shop"><div class="hd"><h3>Mejoras</h3><span id="ptsShop" class="pill"></span></div><p class="mut">Ganas 1 punto por cada minuto de pelea. Las mejoras son de nivel más alto que lo que te dan al iniciar.</p><div id="shopBody"></div><div class="row"><button data-go="main">Volver</button></div></section>
  <section class="scr side" id="scr-chest"><div class="hd"><h3>Cofres por tiempo jugado</h3></div><div id="chestBody"></div><div class="row"><button data-go="main">Volver</button></div></section>
  <section class="scr side" id="scr-herrero"><div class="hd"><h3>⚒ Herrero</h3></div><div id="herBody"></div></section>
  <section class="scr side" id="scr-practice"><div class="hd"><h3>🎯 Sala de pruebas</h3></div><div id="pracBody"></div></section>
  <section class="scr side" id="scr-online"><div class="hd"><h3>Jugar en línea</h3></div><div id="onlineBody"></div><div class="row"><button data-go="main">Volver</button></div></section>
  <section class="scr side" id="scr-play"><div class="hd"><h3>Elige arena y rival</h3></div><div id="playBody"></div><div class="row"><button data-go="main">Volver</button><button class="on big" data-go="fight">¡A pelear!</button></div></section>
  <section class="scr side" id="scr-support"><div class="hd"><h3>Apoyar el juego</h3></div><div id="supportBody"></div><div class="row"><button data-go="main">Volver</button></div></section>
</div>"""
rep('<div id="flash"></div>','<div id="flash"></div>\n'+menuHTML)
css="""  #menu{position:fixed;inset:0;z-index:6;display:none;pointer-events:none}#menu.show{display:block}
  .scr{display:none;pointer-events:auto}.scr.show{display:block}
  #scr-main{position:absolute;right:6vw;top:50%;transform:translateY(-50%);width:min(380px,90vw);text-align:center;background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:26px 24px;backdrop-filter:blur(8px)}
  #scr-main h1{font:800 44px Cinzel,serif;letter-spacing:.14em;color:var(--gold);margin:0}#scr-main .sub{font:600 13px Inter;letter-spacing:.4em;opacity:.7;margin:4px 0 14px}
  #scr-main p{font-size:13px;line-height:1.6}.col{display:flex;flex-direction:column;gap:8px;margin-top:14px}button.big{padding:12px;font-size:14px}
  .scr.side{position:absolute;right:16px;top:16px;bottom:16px;width:min(560px,94vw);overflow:auto;background:rgba(10,15,22,.9);border:1px solid var(--line);border-radius:16px;padding:18px;backdrop-filter:blur(8px)}
  .hd{display:flex;align-items:center;justify-content:space-between;gap:10px}.hd h3{font:800 20px Cinzel,serif;color:var(--gold);margin:0}.pill{font:700 12px Inter;background:rgba(232,180,90,.15);border:1px solid var(--line);border-radius:99px;padding:4px 10px}
  .scr h4{font:700 12px Inter;letter-spacing:.12em;text-transform:uppercase;opacity:.75;margin:16px 0 8px}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
  .it{text-align:left;display:flex;flex-direction:column;gap:3px;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.1);border-left:3px solid var(--rc);background:rgba(255,255,255,.04);min-height:84px}
  .it small{font:700 9px Inter;letter-spacing:.1em;text-transform:uppercase;color:var(--rc)}.it b{font:700 13px Inter}.it span{font:400 11px Inter;opacity:.7;line-height:1.35}.it em{font:700 11px Inter;font-style:normal;color:var(--gold);margin-top:auto}
  .it.sel{background:rgba(232,180,90,.16);border-color:var(--gold);box-shadow:0 0 0 1px var(--gold) inset}.it.lock{opacity:.62}.it.lock:hover{opacity:1}
  .row2{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end;margin:10px 0}.row2 label{font:600 12px Inter;display:flex;flex-direction:column;gap:4px;flex:1;min-width:160px}
  .row2 input[type=text],.row2 input:not([type]),.row2 select{font:600 13px Inter;color:var(--ink);background:rgba(255,255,255,.06);border:1px solid var(--line);border-radius:8px;padding:8px}
  .row2 input[type=checkbox]{margin-right:6px}.row2 label:has(input[type=checkbox]){flex-direction:row;align-items:center}
  .sw{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font:600 12px Inter;margin:6px 0}
  .parts{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 2px}.pt{padding:7px 11px;font-size:12px;border-radius:20px}.pt.on{background:linear-gradient(180deg,#e8b45a,#b07a2a);color:#1a1206;border-color:#ffd88a}
  .tip{font-size:11px;margin:6px 0 4px}.stb,.gdb{position:relative;height:5px;border-radius:3px;background:rgba(255,255,255,.08);margin:2px 0;overflow:hidden;width:150px}.stb i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#d8a020,#ffe07a);transition:width .12s}.gdb i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#4a8aff,#bfe4ff);transition:width .1s}.gdb.on{box-shadow:0 0 8px #6ab8ff}.gdb.on i{background:linear-gradient(90deg,#7ad0ff,#fff)}.gdb.brk i{background:#ff5a5a;animation:gbk .3s infinite}@keyframes gbk{50%{opacity:.3}}.stb span,.gdb span{position:absolute;right:3px;top:-3px;font:800 6px Inter;opacity:.7;letter-spacing:.06em}.hrt{display:inline-block;animation:hb 1s infinite;margin-right:4px}@keyframes hb{0%,40%,100%{transform:scale(1)}15%{transform:scale(1.32)}28%{transform:scale(1.12)}}.pct.hitf{animation:hpf .25s}@keyframes hpf{30%{transform:translateX(-4px) scale(1.12);color:#ff5a5a}70%{transform:translateX(3px)}}.strow{display:grid;grid-template-columns:30px 1fr 38px;gap:8px;align-items:center;margin:6px 0}.strow .se{font-size:20px;text-align:center}.strow b{font:700 12px Inter}.strow b em{font-style:normal;color:#ffd84a;margin-left:4px}.strow small{display:block;font-size:10px;opacity:.7}.lkrow{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0}.lkrow .pt{font-size:11px;padding:5px 9px}select.lks{background:#141a24;color:#e8e0d0;border:1px solid rgba(255,255,255,.15);border-radius:8px;padding:4px 6px;font:12px Inter;max-width:190px;margin-left:6px}.bls{min-width:120px;padding:10px}.bls small{opacity:.75;font-weight:500}.prlist{display:flex;flex-direction:column;gap:4px;max-height:34vh;overflow:auto}.prlist .pt{text-align:left;font-size:12px}.wvline{display:flex;flex-wrap:wrap;gap:8px;font:700 11px Inter;color:#ffe0d8;margin-bottom:2px}.wvline b{color:#ff6a5a;letter-spacing:.06em}.runs{margin:8px auto;font:12px Inter;opacity:.9;text-align:left;max-width:340px}.runs b{color:#ffd27a}.loot{color:#ffd27a;font-weight:700}#waveHud{position:fixed;top:92px;left:16px;z-index:30;display:flex;gap:10px;align-items:center;background:rgba(20,10,14,.78);border:1px solid rgba(255,106,90,.45);border-radius:12px;padding:6px 14px;font:700 13px Inter;color:#ffe0d8;pointer-events:none}#waveHud b{color:#ff6a5a;letter-spacing:.08em}body.inmenu #waveHud{display:none!important}.strow small.stsrc{color:#ffd84a;opacity:.9}.stp{width:34px;height:34px;border-radius:50%;font:800 18px Inter;padding:0}.setrow{padding:6px 8px;border-radius:10px;border:1px solid rgba(255,255,255,.08);margin:4px 0;opacity:.75}.setrow.on{border-color:var(--gold);opacity:1;background:rgba(232,180,90,.08)}.setrow b{font:700 12px Inter}.setrow b em{font-style:normal;color:#ffd84a}.setrow small{display:block;font-size:10px;opacity:.6}.setrow small.ok{opacity:1;color:#7dff9a}.sts{font-size:13px;min-height:14px;letter-spacing:1px}.hpb{position:relative;height:9px;border-radius:5px;background:rgba(255,60,60,.15);margin:4px 0 2px;overflow:hidden;width:150px}.hpb i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#c0302a,#ff7a5a);transition:width .15s}.hpb u{position:absolute;left:0;top:0;bottom:0;background:rgba(159,232,255,.75)}.combo{position:fixed;top:38%;z-index:12;font:800 13px Inter;color:#ffe2a8;text-shadow:0 2px 6px #000;opacity:0;transition:opacity .3s;pointer-events:none}.combo b{font-size:34px;color:#fff;margin-right:4px}.combo small{display:block;font-size:11px;color:#ffd84a}.combo.c0{left:22px}.combo.c1{right:22px;text-align:right}.combo.pop b{animation:cpop .25s}@keyframes cpop{0%{transform:scale(1.6)}100%{transform:scale(1)}}#qchat{position:fixed;left:50%;transform:translateX(-50%);top:8px;z-index:12;display:none;gap:4px;align-items:center;font-size:16px;background:rgba(10,15,22,.7);padding:4px 6px;border-radius:14px}#qchat button{padding:4px 8px;font-size:11px;border-radius:10px}
  #cInfo{display:none;position:absolute;right:16px;top:16px;width:290px;max-height:calc(100% - 32px);overflow:auto;background:rgba(10,15,22,.9);border:1px solid var(--line);border-radius:16px;padding:14px;backdrop-filter:blur(8px);z-index:3}
  body:not(.touch) #scr-create.side{left:16px;right:auto;width:min(430px,38vw)}
  .tgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:7px;margin:6px 0}
  .tile{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px 7px;border-radius:12px;border:1px solid rgba(255,255,255,.1);border-bottom:3px solid var(--rc);background:rgba(255,255,255,.04);min-height:104px}
  .tile img{width:70px;height:70px;border-radius:10px;background:radial-gradient(circle at 50% 40%,rgba(255,255,255,.12),rgba(0,0,0,.25));object-fit:contain;image-rendering:auto}
  .tile b{font:700 10.5px Inter;text-align:center;line-height:1.15}.tile u{text-decoration:none;font:800 8px Inter;letter-spacing:.08em;text-transform:uppercase;color:var(--rc)}
  .tile em{position:absolute;top:4px;left:4px;font:800 9px Inter;font-style:normal;background:rgba(0,0,0,.65);color:var(--gold);padding:1px 5px;border-radius:6px}
  .tile i{position:absolute;top:4px;right:5px;font-style:normal;font:900 12px Inter;color:#1a1206;background:var(--gold);border-radius:50%;width:17px;height:17px;display:grid;place-items:center}
  .tile.lock img{filter:saturate(.35) brightness(.8)}.tile.sel{background:rgba(232,180,90,.14);border-color:var(--gold)}.tile.cur{box-shadow:0 0 0 2px #fff inset}
  .ihd{display:flex;gap:10px;align-items:center}.ihd img{width:64px;height:64px;border-radius:12px;background:rgba(255,255,255,.06)}.ihd small{font:800 9px Inter;letter-spacing:.08em;text-transform:uppercase;color:var(--rc,#e8b45a)}.ihd b{display:block;font:700 16px Inter}.ihd span{display:block;font-size:12px;opacity:.7}
  .ibtn{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.ibtn button{padding:7px 12px;font-size:12px}
  .stats2{display:flex;flex-direction:column;gap:4px}.srow{display:grid;grid-template-columns:92px 1fr 58px;align-items:center;gap:6px;font-size:11px}.srow small{opacity:.75}.srow b{text-align:right;font:700 11px Inter}.srow em{font-style:normal;margin-left:2px;font-size:9px}
  .sbar{height:6px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}.sbar i{display:block;height:100%;background:linear-gradient(90deg,#b07a2a,#ffd88a)}
  .srow.up b,.srow.up em{color:#7dff9a}.srow.dn b,.srow.dn em{color:#ff7a6a}.srow.up .sbar i{background:linear-gradient(90deg,#2a8a4a,#7dff9a)}.srow.dn .sbar i{background:linear-gradient(90deg,#8a2a2a,#ff7a6a)}
  .infoIn{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:10px;margin:6px 0}.infoIn .stats2{max-height:120px;overflow:auto}.spb{position:relative;height:7px;border-radius:4px;background:rgba(255,255,255,.1);margin:4px 0 2px;overflow:hidden;width:150px}.spb i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#2f7fff,#7fd0ff)}.spb span{position:absolute;right:3px;top:-3px;font:800 8px Inter;opacity:.8}.kitrow{display:flex;gap:5px;align-items:stretch;margin:4px 0}.kitrow em{writing-mode:vertical-rl;transform:rotate(180deg);font:800 9px Inter;opacity:.6;letter-spacing:.08em}.kslot{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 3px;border-radius:10px;position:relative}.kslot kbd{position:absolute;top:2px;left:4px;font-size:8px}.kslot b{font-size:20px}.kslot span{font:700 9px Inter;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kslot small{font-size:8px;opacity:.65}.kslot.sel{border-color:var(--gold);box-shadow:0 0 10px rgba(232,180,90,.5);background:rgba(232,180,90,.15)}.kslot.empty{opacity:.55}.klist{display:flex;flex-direction:column;gap:5px;max-height:46vh;overflow:auto;padding-right:3px}.kit-it{display:flex;gap:8px;align-items:center;text-align:left;padding:7px 9px;border-left:3px solid var(--rc);border-radius:10px;position:relative}.kit-it b{font-size:24px}.kit-it strong{display:block;font-size:12px}.kit-it span{display:block;font-size:10px;opacity:.75}.kit-it small{display:block;font-size:9px;opacity:.6}.kit-it.on{background:rgba(232,180,90,.14)}.kit-it.lock{opacity:.6}.klv{font-style:normal;font-size:9px;color:#ffd27a;margin-left:4px}.kup{position:absolute;right:8px;bottom:6px;font:800 9px Inter;background:rgba(232,180,90,.2);border:1px solid rgba(232,180,90,.5);color:#ffd27a;border-radius:8px;padding:2px 6px;cursor:pointer}.kup.max{background:none;border-color:transparent}.kit-it i{position:absolute;right:8px;top:6px;font:800 10px Inter;font-style:normal;color:#ffd27a}.shoptabs{position:sticky;top:0;z-index:2;background:rgba(16,18,26,.95);padding:6px 0}.sts{display:flex;flex-wrap:wrap;gap:3px;min-height:0}.sts .fx{display:inline-flex;align-items:center;gap:1px;font-size:13px;background:rgba(120,200,255,.12);border-radius:6px;padding:0 4px}.sts .fx.bad{background:rgba(255,80,80,.16)}.sts .fx small{font:700 9px Inter;opacity:.85}.sl s{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 14px Inter;text-decoration:none;color:#fff;text-shadow:0 1px 3px #000;z-index:2;pointer-events:none}.sl{position:relative}#critFlash{position:fixed;inset:0;pointer-events:none;z-index:5;opacity:0;background:radial-gradient(circle at 50% 50%,rgba(255,220,90,.0) 40%,rgba(255,200,60,.38) 100%)}#critFlash.on{animation:crf .35s ease-out}@keyframes crf{0%{opacity:1}100%{opacity:0}}.sl.gap{margin-left:9px}.sl.rot{border-color:#ffd27a;margin-left:6px;position:relative}.sl.rot em{position:absolute;top:-6px;right:-4px;font:800 8px Inter;background:#ffd27a;color:#201810;border-radius:6px;padding:0 3px}.sl.empty{opacity:.3}.sl.nosp b{filter:grayscale(1) brightness(.6)}.pasv{display:flex;gap:3px;margin-top:3px}.pasv span{font-size:13px;opacity:.55;transition:.2s;filter:grayscale(.4)}.pasv span.on{opacity:1;transform:scale(1.5);filter:none;text-shadow:0 0 8px #fff}#tbtns .te{position:absolute;right:auto;left:-46px;bottom:150px;width:44px;height:44px;border-radius:50%;font-size:20px}.code{font:800 46px Inter;letter-spacing:10px;color:#ffd88a;text-align:center;margin:10px 0 2px;text-shadow:0 0 18px rgba(232,180,90,.5)}#onlineBody input{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.2);color:#fff;border-radius:10px;padding:8px}button:disabled{opacity:.45;cursor:not-allowed}.sl{display:flex;align-items:center;gap:8px;margin:7px 0;font:600 12px Inter}.sl label{flex:1;display:flex;align-items:center;gap:8px}.sl input{flex:1;accent-color:#e8b45a}.sl span{min-width:74px;text-align:right;color:#ffe2a8;font-size:11px}.bd{padding:6px 10px;font-size:11px}.bd.sel{background:rgba(232,180,90,.28);border-color:var(--gold)}
  #hots{position:fixed;left:0;top:0;width:0;height:0;z-index:15;pointer-events:none}
  .hot{position:absolute;left:0;top:0;pointer-events:auto;margin:-14px 0 0 -12px;padding:4px 10px 4px 22px;font:700 11px Inter;border-radius:14px;background:rgba(10,12,20,.72);border:1px solid rgba(232,180,90,.55);color:#ffe2a8;white-space:nowrap;backdrop-filter:blur(3px)}
  .hot i{position:absolute;left:6px;top:50%;width:9px;height:9px;margin-top:-4.5px;border-radius:50%;background:#e8b45a;box-shadow:0 0 0 0 rgba(232,180,90,.7);animation:hp 1.6s infinite}
  .hot.on{background:#e8b45a;color:#1a1206}.hot.on i{background:#fff}
  @keyframes hp{0%{box-shadow:0 0 0 0 rgba(232,180,90,.7)}100%{box-shadow:0 0 0 10px rgba(232,180,90,0)}}.cw{width:24px;height:24px;border-radius:50%;padding:0;border:2px solid rgba(255,255,255,.2)}.cw.sel{border-color:#fff;box-shadow:0 0 0 2px var(--gold)}
  .tabs{display:flex;flex-wrap:wrap;gap:4px;margin:12px 0 10px}.tb{padding:6px 10px;font-size:11px}.tb.on{background:rgba(232,180,90,.28);border-color:var(--gold)}
  .mut{opacity:.65;font-size:12px;line-height:1.5}
  .stats{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}.stats span{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:5px 8px;display:flex;flex-direction:column}.stats small{font:600 9px Inter;opacity:.6;letter-spacing:.06em;text-transform:uppercase}.stats b{font:700 13px Inter}.scr .row{display:flex;gap:8px;justify-content:flex-end;margin-top:16px}
  .prog{height:10px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden;margin:10px 0 4px}.prog i{display:block;height:100%;background:linear-gradient(90deg,#c06bff,#ffb340)}
  .tbl{width:100%;border-collapse:collapse;font-size:12px;margin-top:10px}.tbl td,.tbl th{padding:6px;border-bottom:1px solid rgba(255,255,255,.08);text-align:left}.tbl tr.done{opacity:.45}
  .btnlink{display:inline-block;padding:10px 14px;border-radius:8px;background:rgba(232,180,90,.25);border:1px solid var(--gold);color:#fff;text-decoration:none;font:700 13px Inter}
  #modal{z-index:9}#modal .box{background:#121a24;border:1px solid var(--line);border-radius:14px;padding:18px;width:min(420px,92vw)}#modal h3{font:800 18px Cinzel,serif;color:var(--gold);margin:0 0 10px}#modal p{font-size:13px;line-height:1.5}
  .rw{border-left:4px solid var(--rc);background:rgba(255,255,255,.05);border-radius:8px;padding:12px;display:flex;flex-direction:column;gap:4px;margin:6px 0}.rw small{font:700 10px Inter;letter-spacing:.1em;text-transform:uppercase;color:var(--rc)}.rw b{font:800 18px Cinzel,serif}.rw span{font-size:12px;opacity:.75}
  #toast{position:fixed;left:50%;top:18px;transform:translate(-50%,-30px);background:rgba(14,20,28,.9);border:1px solid var(--line);border-radius:99px;padding:8px 16px;font:700 12px Inter;opacity:0;transition:.3s;z-index:8;pointer-events:none}#toast.show{opacity:1;transform:translate(-50%,0)}
  body.inmenu #hud,body.inmenu #help,body.inmenu #tools,body.inmenu #view{display:none}
"""
rep("  #hud{position:fixed;","XXCSS  #hud{position:fixed;")
s=s.replace("XXCSS",css,1)

# ----- teléfono: controles táctiles y diseño adaptable -----
rep('<meta name="viewport" content="width=device-width,initial-scale=1">','<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">')
touchHTML="""<div id="touch"><div id="joy"><i></i></div>
  <div id="tbtns">
    <button data-k="atk" class="ta"><b>✊</b><small>Golpe</small></button>
    <button data-k="jump" class="tj"><b>⤒</b><small>Saltar</small></button>
    <button data-k="def" class="td"><b>🛡</b><small>Guardia</small></button>
    <div id="troul"><button data-k="k1" class="ts s1"><b>✦</b><small></small><i></i></button>
    <button data-k="k2" class="ts s2"><b>☄</b><small></small><i></i></button>
    <button data-k="k3" class="ts s3"><b>⚡</b><small></small><i></i></button>
    <button data-k="k4" class="ts s4"><b>✚</b><small></small><i></i></button>
    <button data-k="k5" class="ts s5"><b>✧</b><small></small><i></i></button></div>
    <button data-k="rot" class="ts tr"><b>⟳</b><small>1/1</small></button>
    <button data-k="blt" class="ts tbl" style="display:none"><b>•</b><small>bala</small></button>
    <button data-k="em" class="te"><b>🙌</b></button>
  </div></div>"""
rep('<div id="toast"></div>',touchHTML+'\n<div id="toast"></div>')
tcss="""  canvas{touch-action:none}
  #touch{display:none;position:fixed;inset:0;pointer-events:none;z-index:4}
  body.touch #touch{display:block}body.touch.inmenu #touch{display:none}
  #joy{position:absolute;left:calc(18px + env(safe-area-inset-left));bottom:calc(18px + env(safe-area-inset-bottom));width:140px;height:140px;border-radius:50%;background:rgba(14,20,28,.45);border:2px solid rgba(232,180,90,.35);pointer-events:auto;touch-action:none}
  #joy i{position:absolute;left:43px;top:43px;width:54px;height:54px;border-radius:50%;background:rgba(232,180,90,.55);box-shadow:0 0 14px rgba(232,180,90,.5);transition:transform .04s}
  #joy.on{border-color:var(--gold)}
  #tbtns{position:absolute;right:calc(14px + env(safe-area-inset-right));bottom:calc(14px + env(safe-area-inset-bottom));width:250px;height:210px;pointer-events:none}
  #tbtns button{position:absolute;pointer-events:auto;touch-action:none;border-radius:50%;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(14,20,28,.55);border:2px solid rgba(232,180,90,.4);color:#fff;overflow:hidden;-webkit-user-select:none;user-select:none}
  #tbtns button b{font-size:22px;line-height:1;position:relative;z-index:1}#tbtns button small{font:700 8px Inter;letter-spacing:.04em;opacity:.85;position:relative;z-index:1;max-width:90%;overflow:hidden;white-space:nowrap}
  #tbtns button.on{background:rgba(232,180,90,.5);border-color:#fff;transform:scale(.94)}
  #tbtns .ta{right:0;bottom:0;width:86px;height:86px;border-color:var(--gold)}#tbtns .ta b{font-size:30px}
  #tbtns .tj{right:96px;bottom:0;width:64px;height:64px}#tbtns .td{right:10px;bottom:96px;width:62px;height:62px}
  #tbtns .ts{width:50px;height:50px}#tbtns .ts b{font-size:18px}#tbtns .ts i{position:absolute;left:0;right:0;bottom:0;background:rgba(0,0,0,.65)}#tbtns .ts.rdy{border-color:var(--gold);box-shadow:0 0 10px rgba(232,180,90,.5)}
  #tbtns .s1{right:170px;bottom:6px}#tbtns .s2{right:164px;bottom:62px}#tbtns .s3{right:132px;bottom:112px}#tbtns .s4{right:84px;bottom:150px}#tbtns .s5{right:28px;bottom:166px}#tbtns .tr{right:222px;bottom:70px;width:40px;height:40px;border-color:#ffd27a}#tbtns .tr b{font-size:17px}#tbtns .ts.empty{opacity:.3}#troul{position:absolute;inset:0;pointer-events:none;transform-origin:calc(100% - 43px) calc(100% - 43px);transition:transform .28s cubic-bezier(.2,1.4,.4,1)}#troul.drag{transition:none}#tbtns .ts s{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 15px Inter;text-decoration:none;text-shadow:0 1px 3px #000;z-index:2}
  body.touch #help,body.touch #view,body.touch #toggleHelp{display:none!important}
  body.touch #title{top:calc(8px + env(safe-area-inset-top));left:calc(8px + env(safe-area-inset-left));padding:6px 10px}body.touch #title h1{font-size:13px}body.touch #title p{display:none}
  body.touch #tools{top:calc(8px + env(safe-area-inset-top));right:calc(8px + env(safe-area-inset-right));padding:4px;gap:4px;max-width:none}body.touch #tools button{padding:6px 8px;font-size:11px}body.touch #tools kbd{display:none}
  body.touch #bRotL,body.touch #bRotR,body.touch #bView{display:none}
  body.touch #hud{top:calc(46px + env(safe-area-inset-top));bottom:auto;left:calc(8px + env(safe-area-inset-left));transform:none;flex-direction:column;gap:4px}body.touch #hud .card{min-width:0;padding:4px 8px 4px 4px;gap:6px}body.touch #hud .face{width:30px;height:30px;font-size:10px}
  body.touch #hud .nm,body.touch #hud .bar{display:none}body.touch #hud .pct{font-size:20px;min-width:46px}body.touch #hud .who{font-size:9px}
  body.touch #flash{font-size:30px;top:30%}body.touch footer{display:none}
  body.touch .scr{touch-action:pan-y}body.touch .scr.side{left:8px;right:8px;top:8px;bottom:8px;width:auto;padding:14px}body.touch #scr-create.side{left:auto;width:min(56vw,520px)}
  body.touch #scr-main{right:calc(12px + env(safe-area-inset-right));width:min(380px,52vw);max-height:calc(100vh - 24px);overflow:auto;padding:14px 16px}body.touch #scr-main h1{font-size:26px}body.touch #scr-main .sub{margin:2px 0 6px;font-size:10px}
  body.touch #scr-main p{font-size:11px;margin:4px 0}body.touch .col{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}body.touch .col .big{padding:9px 6px;font-size:12px}body.touch .col .big:first-child{grid-column:span 2}
  @media (orientation:portrait){body.touch #tbtns{transform:scale(.86);transform-origin:right bottom}body.touch #joy{width:120px;height:120px}body.touch #joy i{left:33px;top:33px}
    body.touch .scr.side{top:auto;height:62vh}body.touch #scr-create.side{left:8px;width:auto;height:54vh}body.touch #scr-main{top:auto;bottom:12px;transform:translateX(50%)}}
  /* --- teléfono: menús y tarjetas compactas, sin encimarse --- */
  #hud .tn{display:none}
  #pracSk{position:fixed;left:10px;top:84px;z-index:8;width:290px;font:600 12px Inter;color:#e8eef6}
  #pracSk .ps-tg{background:rgba(20,24,34,.85);border:1px solid rgba(255,210,122,.6);color:#ffd27a;border-radius:10px;padding:6px 10px;font:800 12px Inter;cursor:pointer}
  #pracSk .ps-in{margin-top:6px;background:rgba(14,18,28,.88);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:8px;backdrop-filter:blur(6px)}
  #pracSk .ps-row{display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin-bottom:6px}#pracSk .ps-row span{opacity:.7;margin-right:2px}
  #pracSk button.ps-tab,#pracSk button.ps-s{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);color:#e8eef6;border-radius:8px;padding:4px 7px;font:700 11px Inter;cursor:pointer}
  #pracSk button.ps-s{min-width:24px;padding:3px 4px}#pracSk button.on{border-color:#ffd27a;background:rgba(255,210,122,.2)}
  #pracSk .ps-cls{width:100%;margin-bottom:6px;background:#1a2030;color:#e8eef6;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:4px}
  #pracSk .ps-h{font:800 11px Inter;color:#ffd27a;margin:6px 0 2px;letter-spacing:.04em}#pracSk .ps-h small,#pracSk .ps-tab small{opacity:.55;font-size:9px}#pracSk .ps-jobs{max-height:140px;overflow:auto}
  #pracSk .ps-list{max-height:max(150px,calc(100vh - 470px));overflow:auto;display:grid;gap:4px}
  #pracSk .ps-it{display:flex;gap:8px;align-items:center;text-align:left;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:#e8eef6;border-radius:9px;padding:5px 7px;cursor:pointer}
  #pracSk .ps-it b{font-size:18px;width:24px;text-align:center}#pracSk .ps-it span{display:flex;flex-direction:column;font:700 12px Inter}#pracSk .ps-it i{font-style:normal;color:#9fd0ff;font-size:10px}#pracSk .ps-it small{opacity:.6;font-weight:600;font-size:10px}
  body.touch #pracSk{top:48px;width:230px}body.touch #pracSk .ps-list{max-height:34vh}body.touch #pracSk .ps-in{padding:6px}
  /* --- computadora: tarjetas discretas, transparentes, solo nombre, barras finas y la barra de habilidades chica --- */
  body:not(.touch) #hud{bottom:10px;gap:40px}
  body:not(.touch) #hud .card{background:transparent!important;border:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important;padding:0;gap:6px;min-width:0;width:230px;align-items:flex-end}
  body:not(.touch) #hud .card>div:nth-child(2){min-width:0;flex:1}
  body:not(.touch) #hud .face,body:not(.touch) #hud .who,body:not(.touch) #hud .nm{display:none}
  body:not(.touch) #hud .tn{display:block;font:800 12px Inter;text-shadow:0 1px 3px #000,0 0 6px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  body:not(.touch) #hud .stk{transform:scale(.75);transform-origin:left center;margin:0}
  body:not(.touch) #hud .hpb{height:6px}body:not(.touch) #hud .stb,body:not(.touch) #hud .gdb{height:3px;width:100%;margin:1px 0}body:not(.touch) #hud .stb span,body:not(.touch) #hud .gdb span{display:none}body:not(.touch) #hud .spb{height:4px}
  body:not(.touch) #hud .hpb,body:not(.touch) #hud .stb,body:not(.touch) #hud .gdb,body:not(.touch) #hud .spb{opacity:.85}
  body:not(.touch) #hud .pct{font-size:18px;min-width:44px;text-shadow:0 1px 3px #000,0 0 6px #000}
  body:not(.touch) #hud .bar{gap:3px;margin-top:3px}body:not(.touch) #hud .sl{width:26px;height:26px;font-size:12px;border-radius:6px;background:rgba(10,14,22,.55)}body:not(.touch) #hud .sl kbd{font-size:7px}
  body:not(.touch) #hud .sts .fx{font-size:10px;padding:0 2px}body:not(.touch) #hud .wvline{font-size:10px;text-shadow:0 1px 3px #000}
  #tbtns .tbl{right:226px;bottom:122px;width:40px;height:40px;border-color:#ff9a3a}#tbtns .tbl b{font-size:16px}
  #gearBtn{display:none;position:fixed;top:12px;right:12px;z-index:9;width:38px;height:38px;border-radius:10px;font-size:18px;padding:0;background:rgba(14,18,28,.7);border:1px solid rgba(255,255,255,.2);color:#e8eef6;cursor:pointer}
  body.ingame:not(.touch) #gearBtn{display:block}body.ingame:not(.touch):not(.toolsOpen) #tools{display:none}body.ingame.toolsOpen:not(.touch) #tools{top:56px}
  body.ingame #title p{display:none}body.ingame:not(.touch) #title{padding:6px 12px;transform:scale(.8);transform-origin:top left;opacity:.85}
  #hud .blt{font-size:10px;color:#ffd27a;margin-left:4px}
  #forgeCv{width:100%;max-width:560px;border-radius:12px;border:1px solid rgba(255,180,90,.35);display:block;margin:6px auto}
  .herInfo{margin:6px 0;font:600 13px Inter}.herList{display:flex;flex-wrap:wrap;gap:5px;max-height:30vh;overflow:auto}.herList .pt{display:flex;flex-direction:column;align-items:flex-start;text-align:left}.herList small{opacity:.6;font-size:10px}
  .rf{font-weight:900}.rf1{color:#7fc4ff}.rf2{color:#c06bff}.rf3{color:#ffd23a}
  .mkIt{display:flex;flex-wrap:wrap;gap:6px;align-items:center;width:100%;padding:6px;border:1px solid rgba(255,255,255,.1);border-radius:9px}.mkIt span{flex:1;min-width:140px}
  .misBox{margin-top:8px;text-align:left}.misBox h4{margin:4px 0}.mis{display:flex;gap:6px;align-items:center;font:600 12px Inter;margin:3px 0}.mis span{flex:1}.mis i{width:70px;height:6px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden}.mis i u{display:block;height:100%;background:linear-gradient(90deg,#3ad07a,#b8ffcf)}.mis.ok span{color:#7dffb0}.mis .pt{padding:3px 7px;font-size:11px}
  #vozLog{position:fixed;left:50%;bottom:120px;transform:translateX(-50%);z-index:9;pointer-events:none;font:700 13px Inter;color:#eaf4ff;background:rgba(14,18,28,.78);border:1px solid rgba(160,200,255,.4);border-radius:10px;padding:6px 12px;opacity:0;transition:opacity .3s;max-width:80vw;text-align:center}
  #vozLog.ok{border-color:#7dffb0}#vozLog.no{border-color:#ff8a7a}#vozB.on{border-color:#7dffb0;color:#7dffb0}body.touch #vozLog{bottom:auto;top:96px}
  body.pad #touch{display:none!important}
  .kit-it .kpk{display:block;font:600 10.5px Inter;color:#9fe0b8;margin-top:2px}.kit-it .kpk.nx{color:#ffd27a}
  #over.ov{inset:auto;top:64px;left:50%;transform:translateX(-50%);background:rgba(10,14,22,.78);backdrop-filter:none;-webkit-backdrop-filter:none;border:1px solid rgba(255,255,255,.15);border-radius:14px;padding:10px 18px;max-width:min(560px,92vw)}
  #over.ov h2{margin:0 0 4px}#over.ov p{margin:0 0 6px;font-size:12px}
  .parts{display:flex;flex-wrap:wrap;gap:8px}.parts .pgrp{display:flex;flex-direction:column;gap:3px}.parts .pgrp small{font:800 9px Inter;letter-spacing:.12em;text-transform:uppercase;opacity:.55}.parts .pgrp>div{display:flex;gap:4px;flex-wrap:wrap}
  .sheet{display:grid;gap:2px;margin:4px 0;font:600 12px Inter}.sheet .shh,.sheet .shr{display:grid;grid-template-columns:1.3fr .6fr 2fr;gap:6px;align-items:center;padding:3px 6px;border-radius:6px}
  .sheet .shh{font:800 10px Inter;opacity:.6;text-transform:uppercase;letter-spacing:.08em}.sheet .shr:nth-child(odd){background:rgba(255,255,255,.04)}.sheet .shr b{font-size:14px}
  .sheet .src{display:flex;flex-wrap:wrap;gap:4px}.sheet i,.lg{font-style:normal;font-size:10.5px;padding:1px 6px;border-radius:8px}.b0{background:rgba(180,190,205,.18);color:#d8e0ea}.b1{background:rgba(255,210,122,.2);color:#ffd27a}.b2{background:rgba(125,255,176,.16);color:#9fffc4}
  .stbars{display:grid;gap:4px;margin:6px 0}.sbx{display:grid;grid-template-columns:1fr 1.4fr;gap:6px;align-items:center;font:600 12px Inter}.sbx .bar{display:flex;height:8px;border-radius:5px;background:rgba(255,255,255,.08);overflow:hidden}.sbx .bar u{display:block;height:100%}.sbx u.b0{background:#9aa6b8}.sbx u.b1{background:#ffd27a}.sbx u.b2{background:#7dffb0}
  #hud .card.broke .tn::after{content:' 👕✖';color:#ffb06a}
  #roomTip{position:fixed;left:50%;top:70px;transform:translateX(-50%);background:rgba(16,12,22,.82);border:1px solid #e8b45a;border-radius:12px;padding:8px 16px;color:#fff;z-index:40;text-align:center;transition:opacity .9s;pointer-events:none}#roomTip b{display:block;color:#ffd27a;font-size:15px}#roomTip span{font-size:12px;opacity:.85}#roomTip.out{opacity:0}
  #toast6{position:fixed;left:50%;bottom:90px;transform:translateX(-50%) translateY(20px);background:#2a1430;border:1px solid #ff6a9a;color:#fff;padding:9px 16px;border-radius:12px;z-index:80;opacity:0;transition:.25s;pointer-events:none;font-weight:600}#toast6.on{opacity:1;transform:translateX(-50%)}
  .tile .only6{position:absolute;left:4px;bottom:4px;font-size:9.5px;background:rgba(0,0,0,.72);padding:1px 5px;border-radius:6px;color:#ffd27a;max-width:92%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tile.lock6{opacity:.55;filter:grayscale(.6)}.tile .hand6{position:absolute;right:4px;top:4px;font-size:11px}.tile{position:relative}
  .it .hm{display:block;font-style:normal;color:#7dffb0;font-size:10.5px;margin-top:2px}
  #castUI{position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:7}
  #castUI .cbar{position:absolute;left:0;top:0;min-width:120px;text-align:center;font:800 11px Inter;color:#eaf4ff;text-shadow:0 1px 3px #000}
  #castUI .cbar i{display:block;height:6px;margin-top:2px;border-radius:4px;background:rgba(0,0,0,.55);border:1px solid rgba(160,200,255,.6);overflow:hidden}
  #castUI .cbar u{display:block;height:100%;width:0;background:linear-gradient(90deg,#5aa8ff,#bfe4ff)}
  #castUI .cbar.lock{color:#ffe7a0}#castUI .cbar.lock i{border-color:rgba(255,210,120,.8)}#castUI .cbar.lock u{background:linear-gradient(90deg,#e8a83a,#fff0a0)}
  body.touch #hud .card{background:transparent!important;border:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important;padding:0 4px}
  body.touch #hud .face{display:none}body.touch #hud .who{display:none}body.touch #hud .tn{display:block;font:800 11px Inter;text-shadow:0 1px 3px #000,0 0 6px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  body.touch #hud .pct{text-shadow:0 1px 3px #000;font-size:13px}body.touch #hud .stk{display:none}body.touch #hud .hpb,body.touch #hud .stb,body.touch #hud .gdb,body.touch #hud .spb{opacity:.85}body.touch .wvline{text-shadow:0 1px 3px #000}
  body.touch #hud{flex-direction:row;flex-wrap:nowrap;gap:6px;left:calc(8px + env(safe-area-inset-left));right:auto;top:calc(44px + env(safe-area-inset-top));max-width:calc(100vw - 16px)}
  body.touch #hud .card{width:min(210px,44vw);padding:3px 6px 3px 3px;gap:5px;border-radius:10px}body.touch #hud .card>div:nth-child(2){min-width:0;flex:1}
  body.touch #hud .stk{transform:scale(.7);transform-origin:left center;margin:0}body.touch #hud .hpb{height:6px}body.touch #hud .stb,body.touch #hud .gdb{height:3px;width:100%}body.touch #hud .stb span,body.touch #hud .gdb span{display:none}
  body.touch #hud .spb{height:4px}body.touch #hud .pct{font-size:15px;min-width:40px}body.touch #hud .face{width:24px;height:24px;font-size:9px}body.touch #hud .sts .fx{font-size:10px;padding:0 2px}body.touch #hud .sts .fx small{font-size:7px}body.touch #hud .pasv{display:none}
  body.touch .wvline{font-size:9px;gap:4px}
  @media (orientation:portrait){body.touch:not(.inmenu) #title{display:none}body.touch #hud{top:calc(48px + env(safe-area-inset-top))}body.touch #hud .card{width:calc(50vw - 12px)}
    body.touch #scr-main{left:8px;right:8px;width:auto;top:auto;bottom:calc(10px + env(safe-area-inset-bottom));transform:none;max-height:60vh}}
  @media (orientation:landscape) and (max-height:500px){body.touch #hud{left:calc(170px + env(safe-area-inset-left));top:calc(6px + env(safe-area-inset-top))}body.touch #tools{top:auto;bottom:auto}body.touch #title{max-width:150px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}body.touch #title h1{font-size:11px}
    body.touch #tools{top:calc(52px + env(safe-area-inset-top))}body.touch .scr.side{top:6px;bottom:6px}body.touch #scr-main{max-height:calc(100vh - 12px)}}
  #rotHint{display:none}
"""
rep("  #touch-placeholder","  #touch-placeholder") if False else None
s=s.replace("  #menu{position:fixed;inset:0;z-index:6;",tcss+"  #menu{position:fixed;inset:0;z-index:6;",1)
# rendimiento en teléfono y cámara en vertical
rep("renderer.setPixelRatio(Math.min(devicePixelRatio,2));","const MOBILE=(window.matchMedia&&matchMedia('(pointer:coarse)').matches);renderer.setPixelRatio(Math.min(devicePixelRatio,MOBILE?1.5:2));")
rep("moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);","moon.castShadow=true;moon.shadow.mapSize.set(MOBILE?1024:2048,MOBILE?1024:2048);")
rep("  const asp=innerWidth/innerHeight;cam.left=-halfH*asp;","  const asp=innerWidth/innerHeight;if(asp<1&&game.state!=='menu'){const need=halfH*Math.min(1.7,1/(asp*1.25));cam.left=-need*asp;cam.right=need*asp;cam.top=need;cam.bottom=-need;cam.updateProjectionMatrix()}else{cam.left=-halfH*asp;")
rep("cam.top=halfH;cam.bottom=-halfH;cam.updateProjectionMatrix();","cam.top=halfH;cam.bottom=-halfH;cam.updateProjectionMatrix();}")

s=s.replace("addEventListener('keydown',e=>{if(['Space'","addEventListener('keydown',e=>{if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;if(['Space'",1)
s=s.replace('</head>','<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#140e1c"><link rel="apple-touch-icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><script>if(location.protocol==="https:"&&/cybercadtm\\.com$/.test(location.hostname)&&"serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))</script></head>',1)
for a_,b_ in [('<h1>LA CRIPTA FLOTANTE</h1>','<h1>SOLO PVP</h1>'),('<title>Arena Isométrica — La Cripta Flotante</title>','<title>Solo PVP · Duelos 1 vs 1</title><meta name="description" content="Solo PVP: duelos 1 vs 1 en 3D: arma tu peleador, combina profesiones, armas, elementos e invocaciones, y pelea contra la CPU o en línea.">'),
  ('<p>Arenas de fantasía · crea tu peleador · <span id="ptsBadge"></span></p>','<p>Solo PVP · duelos 1 vs 1 · arma tu peleador · <span id="ptsBadge"></span></p>'),
  ('<div id="view">VISTA ISOMÉTRICA</div>','<div id="view" style="display:none"></div>'),
  ("mode==='side'?'Vista isométrica ':'Vista lateral 2D '","mode==='side'?'Vista 3D ':'Vista lateral 2D '"),
  ("mode==='side'?'VISTA LATERAL 2D':'VISTA ISOMÉTRICA · '+deg+'°'","mode==='side'?'VISTA LATERAL 2D':'VISTA 3D · '+deg+'°'")]:
    assert a_ in s,a_[:40];s=s.replace(a_,b_)
open('index.html','w').write(s)
import re;js=max(re.findall(r'<script>(.*?)</script>',s,re.S),key=len);open('/tmp/a.js','w').write(js)
print(len(s))
