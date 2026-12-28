import asyncio,base64,os
from playwright.async_api import async_playwright
JS=r"""async ([N,W,H])=>{const D=__dbg,C=D.CAT,DJ=D.DOJO;
function mk(id,over){const ch={...D.preset('x','fel',id,over||{})};if(id==='ninja')ch.disc='sombra';const def=D.defFrom(ch),Mo=DJ.r3Build(def);D.dressModel(Mo,def);const w=new THREE.Group();w.add(Mo.root);Mo.root.visible=true;w.scale.setScalar(D.MSCALE);return {Mo,w,G:{...DJ.guardOf({def}),hw:0,by:0}}}
const A=mk('asesino'),Nj=mk('ninja'),Mg=mk('mago');const sc=new THREE.Scene();[A,Nj,Mg].forEach(o=>sc.add(o.w));
sc.add(new THREE.HemisphereLight(0xfff0f8,0x302040,.9));const k=new THREE.DirectionalLight(0xfff0e0,1.2);k.position.set(2,5,6);sc.add(k);const rim=new THREE.DirectionalLight(0xff7ad8,1.3);rim.position.set(-3,3,-5);sc.add(rim);const rim2=new THREE.DirectionalLight(0x6ad8ff,1.1);rim2.position.set(4,2,-4);sc.add(rim2);
const cam=new THREE.PerspectiveCamera(30,W/H,.1,100);
const r=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.setClearColor(0,0);r.outputEncoding=THREE.sRGBEncoding;
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');const out=[];
const P=(o,a,b,t)=>{const pa=a?DJ.PZ[a]:{},pb=b?DJ.PZ[b]:{};const m={...o.G,...pa};if(b&&t>0)for(const key in pb){const va=m[key],vb=pb[key];if(typeof vb==='number'&&typeof va==='number')m[key]=va+(vb-va)*t;else if(t>.5)m[key]=vb}DJ.r3Apply(o.Mo,m)};
const sm=t=>t*t*(3-2*t);
for(let f=0;f<N;f++){const u=f/N,T=u*Math.PI*2;
 // golpes: el asesino ataca en dos tiempos, el ninja contesta lanzando
 const ph=(u*2)%1,strike=ph>.35&&ph<.6;
 P(A,'dgXW','dgX',sm(Math.min(1,Math.max(0,(ph-.2)/.25))));A.w.position.set(-1.25+(strike?.25:0),0,.2);A.w.rotation.y=-.35;
 const ph2=(u*2+.5)%1;P(Nj,'dgThrW','dgThr',sm(Math.min(1,Math.max(0,(ph2-.2)/.25))));Nj.w.position.set(1.25-(ph2>.35&&ph2<.6?.22:0),0,.2);Nj.w.rotation.y=Math.PI+.35;
 P(Mg,'castHold','castUp',.5+.5*Math.sin(T));Mg.w.position.set(.15,.55,-2.4);Mg.w.rotation.y=-Math.PI/2;
 const sw=Math.sin(T)*.25;cam.position.set(sw,1.4,7.3);cam.lookAt(0,1.05,-.4);r.render(sc,cam);
 // fondo anime
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a0838');g.addColorStop(.55,'#7a1e6a');g.addColorStop(1,'#ff8a3a');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.save();x.translate(W*.5,H*.45);x.rotate(T*.05);for(let i=0;i<64;i++){const a=i/64*Math.PI*2;x.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(255,200,255,.03)';x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*W,Math.sin(a)*W);x.lineTo(Math.cos(a+.05)*W,Math.sin(a+.05)*W);x.fill()}x.restore();
 // luna y piso
 x.fillStyle='rgba(255,240,220,.9)';x.beginPath();x.arc(W*.82,H*.2,H*.1,0,7);x.fill();x.fillStyle='rgba(20,8,30,.55)';x.fillRect(0,H*.8,W,H*.2);
 // círculo mágico del mago
 const mx=W*.53,my=H*.36;x.save();x.translate(mx,my);x.scale(1,.38);x.rotate(T);x.strokeStyle='rgba(140,220,255,.9)';x.lineWidth=2.5;x.beginPath();x.arc(0,0,H*.22,0,7);x.stroke();x.beginPath();x.arc(0,0,H*.17,0,7);x.stroke();
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;x.beginPath();x.moveTo(Math.cos(a)*H*.22,Math.sin(a)*H*.22);x.lineTo(Math.cos(a+2.1)*H*.22,Math.sin(a+2.1)*H*.22);x.stroke()}x.restore();
 x.drawImage(r.domElement,0,0);
 // líneas de velocidad horizontales
 for(let i=0;i<14;i++){const yy=((i*53+f*29)%H),ll=60+((i*37)%120),xx=(i*97+f*61)%W;x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.5;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+ll,yy);x.stroke()}
 // bola de fuego del mago hacia el ninja
 const fp=(u*1.5)%1;if(fp<.8){const k2=fp/.8,fx=mx+(W*.66-mx)*k2,fy=my+(H*.55-my)*k2;const gr=x.createRadialGradient(fx,fy,1,fx,fy,22);gr.addColorStop(0,'#fff6c8');gr.addColorStop(.4,'#ffa02a');gr.addColorStop(1,'rgba(255,60,0,0)');x.fillStyle=gr;x.beginPath();x.arc(fx,fy,22,0,7);x.fill();
   for(let j=1;j<6;j++){x.fillStyle='rgba(255,'+(120+j*20)+',40,'+(.5-j*.08)+')';x.beginPath();x.arc(fx-(fx-mx)*.06*j,fy-(fy-my)*.06*j,10-j,0,7);x.fill()}}
 // choque de armas
 if(strike||(ph2>.35&&ph2<.6)){const cx=W*.5,cy=H*.52;x.save();x.translate(cx,cy);x.rotate(f*.7);x.fillStyle='#ffffff';x.beginPath();for(let i=0;i<16;i++){const a=i/16*Math.PI*2,rr=i%2?14:46;x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}x.fill();x.fillStyle='#ffe04a';x.beginPath();for(let i=0;i<16;i++){const a=i/16*Math.PI*2,rr=i%2?8:26;x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}x.fill();x.restore();
   for(let i=0;i<10;i++){const a=i*.63+f,d=20+((f*13+i*17)%40);x.fillStyle=i%2?'#fff':'#ffd23a';x.fillRect(cx+Math.cos(a)*d,cy+Math.sin(a)*d,3,3)}}
 // shuriken volando
 const sp=(u*2+.3)%1;if(sp<.5){const sx=W*.62-(W*.3)*sp*2,sy=H*.5-20+Math.sin(sp*6)*6;x.save();x.translate(sx,sy);x.rotate(f*1.3);x.fillStyle='#e8ecf4';for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.beginPath();x.moveTo(0,-11);x.lineTo(3,-2);x.lineTo(-3,-2);x.fill()}x.restore()}
 // título
 x.save();x.font='900 '+Math.round(H*.13)+'px Impact, "Arial Black", sans-serif';x.textAlign='left';x.lineJoin='round';x.lineWidth=7;x.strokeStyle='#14081e';x.strokeText('SOLO PVP',W*.04,H*.93);const tg=x.createLinearGradient(0,H*.8,0,H*.94);tg.addColorStop(0,'#fff3a8');tg.addColorStop(1,'#ff5ad8');x.fillStyle=tg;x.fillText('SOLO PVP',W*.04,H*.93);
 x.font='800 '+Math.round(H*.045)+'px "Arial Black", sans-serif';x.lineWidth=4;x.strokeText('ASESINO · NINJA · MAGO',W*.05,H*.79);x.fillStyle='#ffffff';x.fillText('ASESINO · NINJA · MAGO',W*.05,H*.79);x.restore();
 // viñeta
 const vg=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.65);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=vg;x.fillRect(0,0,W,H);
 out.push(cv.toDataURL('image/png'))}
r.dispose();return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader'])
        pg=await b.new_page(viewport={'width':900,'height':600});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
        await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2000)
        fr=await pg.evaluate(JS,[30,640,360])
        os.makedirs('/tmp/gif',exist_ok=True)
        for i,u in enumerate(fr):open(f'/tmp/gif/f{i:03d}.png','wb').write(base64.b64decode(u.split(',')[1]))
        print(len(fr),errs[:3]);await b.close()
asyncio.run(main())
