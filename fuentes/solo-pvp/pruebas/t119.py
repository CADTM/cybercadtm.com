import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader'])
        pg=await b.new_page(viewport={'width':1100,'height':650});errs=[];pg.on('pageerror',lambda e:errs.append((e.stack or str(e))[:300]))
        await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
        await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2500)
        await pg.evaluate("()=>{const s=__dbg.save;s.char.back='capaLarga';s.owned['back:capaLarga']=1;__dbg.openMenu('main');document.querySelector('[data-go=practice]').click();document.querySelector('#prGo').click()}");await pg.wait_for_timeout(2500)
        await pg.screenshot(path='/tmp/sh/rm_idle.png')
        await pg.keyboard.down('KeyW');await pg.wait_for_timeout(2500)
        r=await pg.evaluate("()=>{const M=__dbg.players[0].M,P=__dbg.players;return [P.map(q=>[q.M.root.visible,q.wrap.visible,q.x.toFixed(1),q.y.toFixed(1),q.wrap.position.y.toFixed(1),Object.entries(q.M.cur).filter(([k,v])=>!isFinite(v)).map(x=>x[0]).join()]),M.capes&&M.capes.length,M.capes&&M.capes[0].rotation.z.toFixed(2),__dbg.players[0].spdNow.toFixed(2)]}")
        await pg.evaluate('()=>__dbg.players.forEach(q=>q.inv=0)');await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/sh/rm_run.png');await pg.keyboard.up('KeyW')
        print(r,errs[:3]);await b.close()
asyncio.run(main())
