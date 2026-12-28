import asyncio,json,base64,sys
from playwright.async_api import async_playwright
JS=r"""async (L)=>{const D=__dbg,out=[];for(const [cls,over,pose,yaw] of L){const ch={...D.preset('x','fel',cls,{}),...over};if(cls==='ninja')ch.disc='sombra';if(cls==='monje')ch.disc='fajador';
const def=D.defFrom(ch),Mo=D.DOJO.r3Build(def);D.dressModel(Mo,def);const w=new THREE.Group();w.add(Mo.root);Mo.root.visible=true;w.scale.setScalar(D.MSCALE);
const G={...D.DOJO.guardOf({def})};let P={...G,...(D.GRIP_GUARD[D.WGRIP[ch.weapon]]||{})};P.hw=0;P.by=0;D.DOJO.r3Apply(Mo,P);
const sc=new THREE.Scene();sc.add(w);w.rotation.y=yaw;sc.add(new THREE.HemisphereLight(0xffffff,0x40384a,.9));const k=new THREE.DirectionalLight(0xfff4e8,1.25);k.position.set(3,5,4);sc.add(k);
const box=new THREE.Box3().setFromObject(w),c=box.getCenter(new THREE.Vector3()),s=box.getSize(new THREE.Vector3());const W=320,H=410;
const cam=new THREE.PerspectiveCamera(30,W/H,.1,100);const dist=Math.max(s.y,s.x*1.2,s.z*1.2)*2.1;cam.position.set(c.x+dist*.92,c.y,c.z+dist*.38);cam.lookAt(c);
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.setClearColor(0x3a3050,1);r.outputEncoding=THREE.sRGBEncoding;r.render(sc,cam);out.push(r.domElement.toDataURL('image/png'));r.dispose()}return out}"""
L=json.loads(sys.argv[1])
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader'])
        pg=await b.new_page(viewport={'width':900,'height':600});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
        await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2000)
        us=await pg.evaluate(JS,L)
        from PIL import Image;import io
        ims=[Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))) for u in us]
        n=len(ims);cols=min(4,n);rows=(n+cols-1)//cols;c=Image.new('RGB',(cols*320,rows*410))
        for i,im in enumerate(ims):c.paste(im,((i%cols)*320,(i//cols)*410))
        c.save(sys.argv[2]);print(errs[:3])
        await b.close()
asyncio.run(main())
