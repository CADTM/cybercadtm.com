import asyncio,base64,io,sys,json
from playwright.async_api import async_playwright
from PIL import Image,ImageDraw
W=sys.argv[1];out=sys.argv[2];yaws=[float(x) for x in sys.argv[3].split(',')];poses=json.load(open(sys.argv[4]))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader'])
        pg=await b.new_page(viewport={'width':900,'height':600});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
        await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2500)
        ims=[]
        for name,P in poses.items():
          for y in yaws:
            u=await pg.evaluate("([w,P,y])=>{const c={...__dbg.save.char,weapon:w,bld:1};const B=typeof P==='string'?__dbg.PZ[P]:{...__dbg.PZ.guard,wrF:0,wrN:0,...P};return __dbg.poseShot(c,B,y)}",[W,P,y])
            im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA');bg=Image.new('RGBA',im.size,(60,64,80,255));bg.alpha_composite(im)
            ImageDraw.Draw(bg).text((4,4),name+' y'+str(y),fill=(255,255,0,255));ims.append(bg)
        Wd,H=ims[0].size;cols=min(6,len(ims));o=Image.new('RGB',(Wd*cols,H*((len(ims)+cols-1)//cols)))
        for i,im in enumerate(ims):o.paste(im,((i%cols)*Wd,(i//cols)*H))
        o.save(out);print(errs[:3]);await b.close()
asyncio.run(main())
