import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader'])
        pg=await b.new_page(viewport={'width':1100,'height':650});errs=[];pg.on('pageerror',lambda e:errs.append((e.stack or str(e))[:400]))
        await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
        await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2500)
        await pg.evaluate("()=>{__dbg.openMenu('main');document.querySelector('[data-go=practice]').click()}");await pg.wait_for_timeout(400)
        print('screen',await pg.evaluate("()=>document.querySelectorAll('.pr-who').length+' '+document.querySelector('#scr-practice').classList.contains('show')"))
        await pg.evaluate("()=>{document.querySelectorAll('.pr-who')[2].click();document.querySelector('.pr-d[data-k=guardia]').click();document.querySelector('#prGo').click()}");await pg.wait_for_timeout(2500)
        for i in range(3):
            await pg.evaluate("()=>{const a=__dbg.players[0],o=__dbg.players[1];o.inv=-1;for(let k=0;k<5;k++)__dbg.hit(a,o,1,0,{dmg:40,kb:.2,normal:1})}");await pg.wait_for_timeout(600)
        print(await pg.evaluate("()=>{const a=__dbg.players[0],d=__dbg.players[1];return [a.C.name,d.dummy,d.stocks,d.pct.toFixed(0),__dbg.game.state,document.querySelector('#hp0 .wvline').innerText.replace(/\\n/g,' ')]}"))
        await pg.screenshot(path='/tmp/sh/prac.png')
        await pg.keyboard.press('Escape');await pg.wait_for_timeout(500);await pg.evaluate("()=>{const b=document.getElementById('mSur');if(b)b.click()}");await pg.wait_for_timeout(500)
        print('back',await pg.evaluate("()=>[__dbg.game.state,__dbg.game.practice]"))
        print('errs',errs[:4]);await b.close()
asyncio.run(main())
