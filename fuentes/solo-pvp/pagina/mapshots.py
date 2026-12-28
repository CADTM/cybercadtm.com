import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader'])
        pg=await b.new_page(viewport={'width':960,'height':540});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
        await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2000)
        ids=["plaza","mercado","aldea","patio","obra","galeria","templo","bosque","coliseo","cripta","infierno","ring","bodega","tren","foso"]
        for id in ids:
            await pg.evaluate("(id)=>{const D=__dbg;D.save.map=id;D.save.vsCpu=true;D.startGame()}",id)
            await pg.wait_for_timeout(2200)
            await pg.evaluate("()=>{__dbg.players.forEach(q=>{q.inv=0;q.y=__dbg.MAP.ground?q.y:q.y})}")
            await pg.evaluate("()=>document.querySelectorAll('body *').forEach(e=>{if(e.tagName!=='CANVAS'&&!e.querySelector('canvas'))e.style.visibility='hidden'})")
            await pg.wait_for_timeout(1200)
            await pg.screenshot(path=f'/tmp/art/mapas/{id}.jpg',type='jpeg',quality=82)
        print(ids,errs[:3]);await b.close()
asyncio.run(main())
