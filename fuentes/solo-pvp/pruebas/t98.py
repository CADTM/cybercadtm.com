import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader'])
        pg=await b.new_page(viewport={'width':1100,'height':650});errs=[];pg.on('pageerror',lambda e:errs.append((e.stack or str(e))[:500]))
        await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
        await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2500)
        await pg.evaluate("()=>{const c=__dbg.save.char;c.weapon='espadaLarga';__dbg.startWaves();__dbg.WAVE.pause=.01}")
        for i in range(6):
            await pg.wait_for_timeout(2500)
            print(await pg.evaluate("()=>{const W=__dbg.WAVE,P=__dbg.players;return [__dbg.game.state,W.n,W.toSpawn,P.length,P.filter(q=>q.mob&&!q.dead).length,W.kills,P[0].pct.toFixed(0),document.getElementById('waveHud').innerText.replace(/\\n/g,' ')].join(' | ')}"))
            # kill mobs quickly via hit to test clearing
            await pg.evaluate("()=>{const P=__dbg.players,me=P[0];__dbg.WAVE.spawnT=0;if(__dbg.WAVE.pause>0)__dbg.WAVE.pause=.01;for(const q of P)if(q.mob&&!q.dead){q.inv=0;__dbg.hit(me,q,1,0,{dmg:999,kb:.2,normal:1})}}")
        await pg.screenshot(path='/tmp/sh/waves.png')
        # player death -> game over
        await pg.evaluate("()=>{const me=__dbg.players[0];me.stocks=1;me.inv=0;me.pct=9999}");await pg.wait_for_timeout(1500)
        print('over',await pg.evaluate("()=>[__dbg.game.state,document.querySelector('#over h2').textContent,document.querySelector('#over p').textContent,__dbg.save.bestWave]"))
        await pg.evaluate("()=>{document.getElementById('bAgain').click()}");await pg.wait_for_timeout(1500)
        print('again',await pg.evaluate("()=>[__dbg.game.state,__dbg.game.waves,__dbg.WAVE.n,__dbg.players.length]"))
        # normal versus still works
        await pg.evaluate("()=>{__dbg.openMenu('main');__dbg.startGame()}");await pg.wait_for_timeout(1500)
        print('versus',await pg.evaluate("()=>[__dbg.game.waves,__dbg.players.length,!!__dbg.oppOf(__dbg.players[0])]"))
        print('errs',errs[:4]);await b.close()
asyncio.run(main())
