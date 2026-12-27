import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':1100,'height':640});errs=[];pg.on('pageerror',lambda e:errs.append((e.stack or str(e))[:400]))
        await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
        await pg.route('**/fonts.googleapis.com/**',lambda r: r.abort())
        await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2500)
        await pg.evaluate("()=>{__dbg.save.char.weapon='punos';__dbg.save.map='plaza';__dbg.save.vsCpu=false;__dbg.startGame()}");await pg.wait_for_timeout(1500)
        # overlap
        await pg.evaluate("()=>{const p=__dbg.players[0],o=__dbg.players[1];p.x=10;p.z=13;o.x=10.1;o.z=13;p.inv=o.inv=-1}");await pg.wait_for_timeout(1200)
        print('sep',await pg.evaluate("()=>{const p=__dbg.players[0],o=__dbg.players[1];return Math.hypot(p.x-o.x,p.z-o.z).toFixed(2)}"))
        # throw
        await pg.evaluate("()=>{const p=__dbg.players[0],o=__dbg.players[1];p.x=10;p.z=13;o.x=10.6;o.z=13;p.dir={x:1,z:0};p.cd=0;p.throwCd=0;o.inv=-1;o.ground=true;o.y=p.y;window.__tw=[];const f=()=>{__tw.push(o.x.toFixed(2));if(__tw.length<400)requestAnimationFrame(f)};f();__dbg.keys.KeyF=true}");await pg.wait_for_timeout(300);await pg.evaluate("()=>__dbg.keys.KeyF=false")
        await pg.wait_for_timeout(3500)
        print('throw',await pg.evaluate("()=>{const p=__dbg.players[0],o=__dbg.players[1];return [p.throwCd.toFixed(2),o.ground,p.x.toFixed(2),o.x.toFixed(2),o.pct.toFixed(1),(o.sta||0).toFixed(1)]}"))
        # guard break
        r=await pg.evaluate("()=>{const p=__dbg.players[0],o=__dbg.players[1];o.inv=-1;o.def=true;o.grd=20;o.dir={x:-1,z:0};const s0=o.pct;__dbg.hit(p,o,1,0,{dmg:30,kb:.5,normal:1});return [o.grd,o.grdBroken.toFixed(1),(o.pct-s0).toFixed(1),o.sta.toFixed(1)]}")
        print('guardbreak',r,await pg.evaluate('()=>__tw.filter((v,i)=>i%3==0).join(" ")'))
        # stamina KO
        r=await pg.evaluate("()=>{const p=__dbg.players[0],o=__dbg.players[1];const st=o.stocks;o.inv=-1;o.def=false;o.sta=5;__dbg.hit(p,o,1,0,{dmg:9,kb:.5,normal:1,blunt:1});return st}")
        await pg.wait_for_timeout(1500)
        print('staKO',r,await pg.evaluate("()=>[__dbg.players[1].stocks,document.getElementById('flash').textContent]"))
        await pg.screenshot(path='/tmp/sh/duel.png')
        await pg.keyboard.press('Escape');await pg.wait_for_timeout(600)
        print('modal',await pg.evaluate("()=>document.getElementById('modal').classList.contains('show')&&document.querySelector('#modal h3').textContent"))
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
