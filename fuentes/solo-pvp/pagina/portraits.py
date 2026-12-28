import asyncio,json,base64,sys
from playwright.async_api import async_playwright
POSE={'novato':'guard','asesino':'dgX','caballero':'s1Lunge','mago':'castUp','monje':'hado','arquero':'','sabio':'castHold','pistolero':'gunF','paladin':'spThr','mercante':'axChopW','ninja':'dgThr'}
JS=r"""async ([id,pose,W,H,yaw])=>{const D=__dbg,C=D.CAT;const ch={...D.preset('x','fel',id,{})};if(id==='ninja')ch.disc='sombra';
const def=D.defFrom(ch),Mo=D.DOJO.r3Build(def);D.dressModel(Mo,def);const w=new THREE.Group();w.add(Mo.root);Mo.root.visible=true;w.scale.setScalar(D.MSCALE);
const G={...D.DOJO.guardOf({def})};let P=pose&&D.DOJO.PZ[pose]?{...G,...D.DOJO.PZ[pose]}:G;P.hw=0;P.by=0;D.DOJO.r3Apply(Mo,P);
const sc=new THREE.Scene();sc.add(w);w.rotation.y=yaw;
sc.add(new THREE.HemisphereLight(0xffffff,0x40384a,.85));const k=new THREE.DirectionalLight(0xfff4e8,1.25);k.position.set(3,5,4);sc.add(k);
const col=new THREE.Color(C.cls[id].color||'#88aaff');const rim=new THREE.DirectionalLight(col.clone().lerp(new THREE.Color(0xffffff),.35),1.4);rim.position.set(-4,3,-3);sc.add(rim);
const box=new THREE.Box3().setFromObject(w),c=box.getCenter(new THREE.Vector3()),s=box.getSize(new THREE.Vector3());
const cam=new THREE.PerspectiveCamera(28,W/H,.1,100);const dist=Math.max(s.y,s.x*1.3,s.z*1.3)*2.15;cam.position.set(c.x+dist*.92,c.y+s.y*.05,c.z+dist*.38);cam.lookAt(c.x,c.y-s.y*.02,c.z);
const r=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.setClearColor(0x000000,0);r.outputEncoding=THREE.sRGBEncoding;r.render(sc,cam);
const u=r.domElement.toDataURL('image/png');r.dispose();return u}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader'])
        pg=await b.new_page(viewport={'width':900,'height':600});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
        await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2000)
        ids=sys.argv[1].split(',') if len(sys.argv)>1 else list(POSE)
        for id in ids:
            u=await pg.evaluate(JS,[id,POSE[id],640,820,float(sys.argv[2]) if len(sys.argv)>2 else -0.85])
            open(f'/tmp/art/{id}.png','wb').write(base64.b64decode(u.split(',')[1]))
        print(errs[:3]);await b.close()
asyncio.run(main())
