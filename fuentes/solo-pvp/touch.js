// ===================== CONTROLES TÁCTILES (teléfono / tableta) =====================
const IS_TOUCH=(window.matchMedia&&matchMedia('(pointer:coarse)').matches)||('ontouchstart' in window&&navigator.maxTouchPoints>0);
const TOUCH={sx:0,sy:0,jump:false,atk:false,def:false,sp:false,pw:false,dp:false,cu:false,em:false,k1:false,k2:false,k3:false,k4:false,k5:false,rot:false,blt:false};
if(IS_TOUCH){document.body.classList.add('touch');
  // joystick: dirección analógica con el pulgar izquierdo
  const base=document.getElementById('joy'),knob=base.querySelector('i');let jid=null,cx=0,cy=0;
  const R_=56;
  const setK=(dx,dy)=>{const l=Math.hypot(dx,dy),k=l>R_?R_/l:1;dx*=k;dy*=k;knob.style.transform='translate('+dx+'px,'+dy+'px)';
    const m=Math.hypot(dx,dy)/R_;if(m<.22){TOUCH.sx=TOUCH.sy=0}else{TOUCH.sx=dx/R_;TOUCH.sy=-dy/R_}};
  base.addEventListener('pointerdown',e=>{e.preventDefault();jid=e.pointerId;try{base.setPointerCapture(jid)}catch(_){}const r=base.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;setK(e.clientX-cx,e.clientY-cy);base.classList.add('on')});
  base.addEventListener('pointermove',e=>{if(e.pointerId!==jid)return;e.preventDefault();setK(e.clientX-cx,e.clientY-cy)});
  const end=e=>{if(e.pointerId!==jid)return;jid=null;TOUCH.sx=TOUCH.sy=0;knob.style.transform='';base.classList.remove('on')};
  base.addEventListener('pointerup',end);base.addEventListener('pointercancel',end);
  // botones: se mantienen presionados mientras el dedo esté encima
  // ruleta: desliza el dedo sobre las bolitas de habilidad para girar la barra; un toque la usa
  const roul=document.getElementById('troul'),pulse=k=>{TOUCH[k]=true;let n=0;const f=()=>{if(++n>=3)TOUCH[k]=false;else requestAnimationFrame(f)};requestAnimationFrame(f)};
  const piv=()=>{const r=document.querySelector('#tbtns .ta').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
  roul.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;let a0=0,da=0,drag=false,pid=null,c=[0,0];
    const ang=e=>Math.atan2(e.clientY-c[1],e.clientX-c[0])*180/Math.PI;
    b.addEventListener('pointerdown',e=>{e.preventDefault();pid=e.pointerId;try{b.setPointerCapture(pid)}catch(_){}c=piv();a0=ang(e);da=0;drag=false;b.classList.add('on');if(navigator.vibrate)try{navigator.vibrate(10)}catch(_){}});
    b.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;e.preventDefault();let d=ang(e)-a0;if(d>180)d-=360;if(d<-180)d+=360;da=d;if(!drag&&Math.abs(d)>7){drag=true;roul.classList.add('drag');b.classList.remove('on')}if(drag)roul.style.transform='rotate('+Math.max(-80,Math.min(80,d))+'deg)'});
    const up=e=>{if(e.pointerId!==pid)return;pid=null;b.classList.remove('on');roul.classList.remove('drag');
      if(drag){if(Math.abs(da)>22){pulse('rot');roul.style.transform='rotate('+(da>0?-30:30)+'deg)';setTimeout(()=>{roul.style.transform=''},60);if(navigator.vibrate)try{navigator.vibrate([8,30,8])}catch(_){}}else roul.style.transform=''}
      else pulse(k);drag=false};
    b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)});
  document.querySelectorAll('#tbtns > [data-k]').forEach(b=>{const k=b.dataset.k;
    b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}TOUCH[k]=true;b.classList.add('on');if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}} );
    const up=e=>{TOUCH[k]=false;b.classList.remove('on')};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up)});
  document.getElementById('touch').addEventListener('contextmenu',e=>e.preventDefault());
}
function touchTick(){if(!IS_TOUCH)return;const p=players.find(q=>!q.cpu&&!q.remote&&(game.online||q.i===0));if(!p||game.state!=='play')return;
  const S=p.C.kit?kitSlots(p):[];S.forEach((s,j)=>{const b=document.querySelector('#tbtns [data-k="k'+(j+1)+'"]');if(!b)return;b.classList.toggle('empty',!s.e);if(!s.e){b.querySelector('b').textContent='·';{const sv=b.querySelector('s');if(sv)sv.textContent=''}b.querySelector('small').textContent='';return}
    const it=CAT[s.c][s.id],cd=(p.kcd&&p.kcd[s.i])||0,mx=(p.kcdM&&p.kcdM[s.i])||1,k=Math.max(0,Math.min(1,cd/mx));b.querySelector('i').style.height=(k*100)+'%';b.classList.toggle('rdy',k<=0);b.classList.toggle('nosp',(p.spv??100)<costOf(kitSlotOf(s.c),s.id));{let sv=b.querySelector('s');if(!sv){sv=document.createElement('s');b.appendChild(sv)}sv.textContent=cd>0?Math.ceil(cd):''}
    const g=b.querySelector('b'),em=it.em||it.ico||'✦';if(g.textContent!==em)g.textContent=em;b.querySelector('small').textContent=it.n.split(' ')[0]});
  const rb=document.querySelector('#tbtns [data-k="rot"]');if(rb){const n=p.C.kit?kitPages(p):1;rb.style.display=n>1?'':'none';rb.querySelector('small').textContent=((p.kpage||0)+1)+'/'+n}}
