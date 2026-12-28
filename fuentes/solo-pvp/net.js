// ===================== EN LÍNEA: salas con código, conexión directa entre navegadores (PeerJS / WebRTC) =====================
/* Seguridad: limpia todo lo que llega de otros equipos (red, nube o archivos) para que un texto nunca se convierta en código */
const limpiaTxt=s=>s.replace(/[<>"'`]/g,c=>({'<':'‹','>':'›','"':'”',"'":'’','`':'´'}[c])).replace(/&(?=#|\w+;)/g,'＆');
function limpiaRed(v,d=0){if(typeof v==='string')return limpiaTxt(v.length>3e6?v.slice(0,3e6):v);if(typeof v==='number')return isFinite(v)?v:0;if(typeof v==='boolean')return v;if(!v||typeof v!=='object'||d>14)return null;
  if(Array.isArray(v))return v.slice(0,20000).map(x=>limpiaRed(x,d+1));const o={};for(const k of Object.keys(v)){if(k==='__proto__'||k==='constructor'||k==='prototype')continue;o[limpiaTxt(k)]=limpiaRed(v[k],d+1);}return o;}
const codigoSala=(ab,n)=>Array.from(crypto.getRandomValues(new Uint32Array(n)),x=>ab[x%ab.length]).join('');
const NET={on:false,peer:null,conn:null,host:false,me:0,code:'',rchar:null,rname:'',acc:0,lastBits:'',status:''};
const ROOM_PRE='cybercadtm-cripta-',ROOM_AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function netStatus(t){NET.status=t;const e=document.getElementById('netSt');if(e)e.textContent=t}
function loadPeer(cb0){const cb=()=>loadTurn(cb0);if(window.Peer)return cb();netStatus('Cargando el modo en línea…');const s=document.createElement('script');s.src='vendor/peerjs-1.5.4.min.js';
  s.integrity='sha384-nlUQ8ZqCbvStErob+biJNzSgltf6urV3VGqhfIfzhmg9RXmpeRm76ELw0pYnKlTR';s.crossOrigin='anonymous';s.onload=cb;s.onerror=()=>netStatus('No se pudo cargar el modo en línea. Revisa tu internet (en la vista previa de Claude puede estar bloqueado; en cybercadtm.com sí funciona).');document.head.appendChild(s)}
function netReset(){try{NET.conn&&NET.conn.close()}catch(e){}try{NET.peer&&NET.peer.destroy()}catch(e){}Object.assign(NET,{on:false,peer:null,conn:null,host:false,code:'',rchar:null,rname:''});game.online=false}
// servidores para atravesar redes de datos móviles y wifi cerrados (STUN + TURN por UDP, TCP y 443)
const ICE_SERVERS=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun.relay.metered.ca:80']},
  {urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'},
  {urls:['turn:openrelay.metered.ca:80','turn:openrelay.metered.ca:443','turn:openrelay.metered.ca:443?transport=tcp','turns:openrelay.metered.ca:443?transport=tcp'],username:'openrelayproject',credential:'openrelayproject'}];
// servidor TURN propio de Metered (gratis 20 GB/mes): nombre de la app y clave de la credencial
const METERED_APP='cybercadtm',METERED_KEY='7801fce51a295ead5b8a10ad541d8f09e8b';let ICE_EXTRA=null;
function loadTurn(cb){if(ICE_EXTRA||!METERED_APP||!METERED_KEY||window.PEER_OPTS)return cb();let done=false;const fin=()=>{if(!done){done=true;cb()}};setTimeout(fin,4500);
  fetch('https://'+METERED_APP+'.metered.live/api/v1/turn/credentials?apiKey='+METERED_KEY).then(r=>r.ok?r.json():null).then(j=>{if(Array.isArray(j)&&j.length)ICE_EXTRA=j;fin()}).catch(fin)}
const peerOpts=relay=>{const o={...(window.PEER_OPTS||{})};if(!o.config)o.config={iceServers:[...(ICE_EXTRA||[]),...ICE_SERVERS],...(relay?{iceTransportPolicy:'relay'}:{})};return o};
function connFail(c,why){if(NET.conn===c&&!NET.on){NET.conn=null;try{c.close()}catch(e){}}
  if(!NET.host&&!NET.retried&&NET.peer&&!NET.peer.destroyed){NET.retried=true;netStatus('No se pudo de forma directa; reintentando por servidor de respaldo…');setTimeout(()=>{if(!NET.on&&NET.peer)bindConn(NET.peer.connect(ROOM_PRE+NET.code,{reliable:true}))},1200);return}
  netStatus(why||'No se pudo conectar con tu rival. Suele pasar con datos móviles o wifi de empresas: prueben los dos en el mismo wifi, o uno con wifi y el otro con datos, y vuelvan a crear la sala.');renderOnline()}
function peerErr(e){const t=e&&e.type;if(t==='negotiation-failed'||t==='webrtc'){if(NET.conn&&!NET.on)connFail(NET.conn);else connFail(null);return}netStatus(t==='peer-unavailable'?'No existe una sala con ese código (o ya se cerró).':t==='unavailable-id'?'Ese código ya está en uso, intenta de nuevo.':t==='network'||t==='server-error'?'No hay conexión con el servidor de salas. Revisa tu internet.':'Error de conexión: '+(t||e));renderOnline()}
function netHost(){netReset();loadPeer(()=>{const code=codigoSala(ROOM_AB,6);
  NET.retried=false;const pr=NET.peer=new Peer(ROOM_PRE+code,peerOpts());pr.on('open',()=>{NET.code=code;NET.host=true;NET.me=0;netStatus('Sala lista. Pásale el código a tu rival.');renderOnline()});
  pr.on('connection',c=>{if(NET.conn){c.on('open',()=>{c.send({t:'full'});setTimeout(()=>c.close(),300)});return}bindConn(c)});pr.on('error',peerErr)})}
function netJoin(code){code=(code||'').trim().toUpperCase();if(!/^[A-Z0-9]{4,8}$/.test(code)){netStatus('Escribe el código de la sala.');return}netReset();
  loadPeer(()=>{NET.retried=false;const pr=NET.peer=new Peer(peerOpts());pr.on('open',()=>{NET.host=false;NET.me=1;NET.code=code;netStatus('Conectando a la sala '+code+'…');bindConn(pr.connect(ROOM_PRE+code,{reliable:true}))});pr.on('error',peerErr)})}
function bindConn(c){NET.conn=c;const to=setTimeout(()=>{if(!NET.on&&NET.conn===c)connFail(c)},16000);
  c.on('open',()=>{clearTimeout(to);NET.on=true;netSend({t:'hello',char:save.char});netStatus(NET.host?'¡Rival conectado!':'¡Conectado! Espera a que el anfitrión empiece la pelea.');renderOnline()});
  c.on('data',onNet);
  c.on('close',()=>{const was=NET.on;NET.on=false;NET.conn=null;NET.rchar=null;if(was){toast('Tu rival se desconectó');if(game.online&&game.state!=='menu'){game.online=false;openMenu('online')}netStatus(NET.host?'El rival salió. La sala sigue abierta.':'Se cerró la conexión.');renderOnline()}});
  c.on('error',e=>{clearTimeout(to);if(!NET.on)connFail(c);else netStatus('Error de conexión: '+((e&&e.type)||e))});
  if(c.peerConnection===undefined){}
}
function netSend(o){if(NET.conn&&NET.on)try{NET.conn.send(o)}catch(e){}}
const remoteP=()=>players.find(p=>p.remote),localP=()=>players.find(p=>!p.remote&&!p.cpu);
function cleanChar(c){if(!c||typeof c!=='object'||Array.isArray(c))return null;c.name=String(c.name||'Rival').slice(0,14);return c}
function onNet(d){d=limpiaRed(d);if(!d||typeof d.t!=='string')return;if('char' in d&&!(d.char=cleanChar(d.char)))return;
  if(d.t==='full'){netStatus('Esa sala ya está llena.');return}
  if(d.t==='hello'){NET.rchar=d.char;NET.rname=(d.char&&d.char.name)||'Rival';renderOnline();return}
  if(d.t==='char'&&d.char){NET.rchar=d.char;NET.rname=d.char.name;renderOnline();return}
  if(d.t==='start'){if(!cleanChar(d.host)||!cleanChar(d.guest)||NET.host)return;startOnline(d.map,d.host,d.guest);return}
  if(d.t==='left'){if(game.online&&game.state!=='menu'){toast(NET.rname+' volvió al menú');game.online=false;openMenu('online')}return}
  if(!game.online)return;const r=remoteP(),me=localP();if(!r||!me)return;
  if(d.t==='cage'){makeCage(d.x,d.z,d.r,d.d,me);return}
  if(d.t==='wpn'){swapWeapon(r,d.id,true);return}
  if(d.t==='surrender'){if(game.state==='play'){toast(NET.rname+' se rindió');endGame(me)}return}
  if(d.t==='s'){r.snap=d;r.rin=d.in;r.pct=d.pct;r.stocks=d.st;r.inv=d.inv;if(d.dead&&!r.dead){r.dead=true}else if(!d.dead&&r.dead)r.dead=false;r.buff=d.bf;r.buffT=d.bt;if(d.sa!=null)r.sta=d.sa;if(d.gd!=null)r.grd=d.gd;return}
  if(d.t==='hit'){hit(r,me,d.dx,d.dz,d.A,true);return}
  if(d.t==='end'){if(game.state==='play')endGame(me);return}
  if(d.t==='chat'&&CHAT[d.k]){floatTxt(r,CHAT[d.k],0xffffff,2.4);return}}
// cada lado manda su propio peleador ~30 veces por segundo; los botones salen al instante
const CHAT=['¡Bien jugado!','¡Vamos!','Jajaja','¡Otra!','Uff…','¡Cuidado!'];
function qchatSync(){let q=document.getElementById('qchat');const on=game.online&&(game.state==='play'||game.state==='over');
  if(!q){q=document.createElement('div');q.id='qchat';q.innerHTML='💬'+CHAT.map((t,k)=>'<button data-k="'+k+'">'+t+'</button>').join('');document.body.appendChild(q);
    q.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,me=localP();if(me)floatTxt(me,CHAT[k],0xffffff,2.4);netSend({t:'chat',k})})}
  q.style.display=on?'flex':'none'}
function netTick(dt){qchatSync();if(!game.online||game.state!=='play'||!NET.on)return;const p=localP();if(!p||!p.lastIn)return;
  const I=p.lastIn,{fx,fz,rx,rz}=camAxes(),inn={mx:+(rx*I.sx+fx*I.sy).toFixed(3),mz:+(rz*I.sx+fz*I.sy).toFixed(3),j:I.jump?1:0,a:I.atk?1:0,d:I.def?1:0,sp:I.sp?1:0,pw:I.pw?1:0,dp:I.dp?1:0,cu:I.cu?1:0,em:I.em?1:0,k:I.k1?1:I.k2?2:I.k3?3:I.k4?4:I.k5?5:0,r:I.rot?1:0,kp:p.kpage||0,bt:p.bullet||0};
  const bits=inn.j+''+inn.a+inn.d+inn.sp+inn.pw+inn.dp+inn.cu+inn.em+(inn.mx>0)+(inn.mx<0)+(inn.mz>0)+(inn.mz<0);
  NET.acc+=dt;if(NET.acc<1/30&&bits===NET.lastBits)return;NET.acc=0;NET.lastBits=bits;const r2=v=>Math.round(v*1000)/1000;
  netSend({t:'s',x:r2(p.x),y:r2(p.y),z:r2(p.z),vx:r2(p.vx),vy:r2(p.vy),vz:r2(p.vz),dx:r2(p.dir.x),dz:r2(p.dir.z),pct:r2(p.pct),st:p.stocks,dead:p.dead,inv:r2(p.inv),bf:p.buff,bt:r2(p.buffT),sa:r2(p.sta??100),gd:r2(p.grd??100),in:inn})}
function remoteInput(p){const n=p.rin;if(!n)return NOIN;const {fx,fz,rx,rz}=camAxes();
  return {sx:n.mx*rx+n.mz*rz,sy:n.mx*fx+n.mz*fz,jump:!!n.j,atk:!!n.a,def:!!n.d,sp:!!n.sp,pw:!!n.pw,dp:!!n.dp,cu:!!n.cu,em:!!n.em,k1:n.k===1,k2:n.k===2,k3:n.k===3,k4:n.k===4,k5:n.k===5,rot:false,_kp:n.kp,_bt:n.bt}}
// corrige suavemente la copia del rival hacia lo que dice su dueño
function netCorrect(p,dt){const s=p.snap;if(!s)return;const e=Math.hypot(s.x-p.x,s.y-p.y,s.z-p.z);
  if(e>2.2||p.dead){p.x=s.x;p.y=s.y;p.z=s.z}else{const k=Math.min(1,dt*12);p.x+=(s.x-p.x)*k;p.y+=(s.y-p.y)*k;p.z+=(s.z-p.z)*k}
  p.vx=s.vx;p.vz=s.vz;if(Math.abs(s.vy-p.vy)>3)p.vy=s.vy;if(p.poseT<=0)p.dir={x:s.dx,z:s.dz}}
function netStart(){if(!NET.on||!NET.host||!NET.rchar){toast('Falta que se conecte tu rival');return}const msg={t:'start',map:save.map==='auto'?homeMap(save.char.cls):save.map,host:save.char,guest:NET.rchar};netSend(msg);startOnline(msg.map,msg.host,msg.guest)}
function startOnline(map,hc,gc){clearMatch();const mp=Object.hasOwn(MAPS,map)?map:'cripta';selectMap(mp);game.online=true;
  players=[makePlayer(0,hc,false),makePlayer(1,gc,false)];players[1-NET.me].remote=true;
  game.winner=null;game.state='play';game.matchSec=0;showScreen(null);document.getElementById('over').classList.remove('show');document.body.classList.remove('inmenu');buildHud();
  flash(NET.me===0?'¡A PELEAR! (tú eres P1)':'¡A PELEAR! (tú eres P2)')}
function renderOnline(){const el_=document.getElementById('onlineBody');if(!el_)return;let h='';
  if(!NET.peer){h='<p class="mut">Pelea contra un amigo en otra computadora o teléfono. Uno crea la sala y le pasa el código al otro. Cada quien juega con su propio personaje.</p>'+
    '<div class="row2"><button id="nHost" class="pt on">Crear sala</button></div><h4>Unirme a una sala</h4><div class="row2"><input id="nCode" maxlength="8" placeholder="CÓDIGO" style="text-transform:uppercase;width:150px;font:700 18px Inter;letter-spacing:4px;text-align:center"><button id="nJoin" class="pt">Unirme</button></div>'}
  else{if(NET.host&&NET.code)h+='<div class="code">'+NET.code+'</div><p class="mut">Código de tu sala · tu rival entra en <b>Jugar en línea → Unirme</b>.</p>';
    if(NET.on&&NET.rchar)h+='<p>Rival: <b>'+NET.rname+'</b> · '+(CAT.cls[NET.rchar.cls]?CAT.cls[NET.rchar.cls].n:'')+' · '+((DISC[NET.rchar.disc]||{}).n||'')+'</p>';
    if(NET.host)h+='<h4>Arena</h4><div class="grid"><button class="it'+(save.map==='auto'?' sel':'')+'" data-map="auto" style="--rc:#7dffb0"><b>🏠 Tu casa</b></button>'+MAP_ORDER.map(id=>'<button class="it'+(save.map===id?' sel':'')+'" data-map="'+id+'" style="--rc:#e8b45a"><b>'+MAPS[id].name+'</b></button>').join('')+'</div>'+
      '<div class="row2"><button id="nStart" class="pt on"'+(NET.on&&NET.rchar?'':' disabled')+'>¡Empezar pelea!</button></div>';
    h+='<div class="row2"><button id="nLeave" class="pt">Salir de la sala</button></div>'}
  h+='<p id="netSt" class="mut">'+(NET.status||'')+'</p><p class="mut tip">Controles: los mismos de P1 (WASD, F, G, espacio, 1–4) o los botones táctiles. Funciona mejor con buena señal; la pelea la calcula cada quien desde su lado.</p>';
  el_.innerHTML=h;const q=s=>el_.querySelector(s);
  if(q('#nHost'))q('#nHost').onclick=netHost;if(q('#nJoin'))q('#nJoin').onclick=()=>netJoin(q('#nCode').value);
  if(q('#nCode'))q('#nCode').onkeydown=e=>{if(e.key==='Enter')netJoin(e.target.value)};
  if(q('#nStart'))q('#nStart').onclick=netStart;if(q('#nLeave'))q('#nLeave').onclick=()=>{netReset();netStatus('');renderOnline()};
  el_.querySelectorAll('[data-map]').forEach(b=>b.onclick=()=>{save.map=b.dataset.map;persist();selectMap(pickMap('own'));renderOnline()})}
window.NET=NET;
