import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader'])
        pg=await b.new_page(viewport={'width':1100,'height':650});errs=[];pg.on('pageerror',lambda e:errs.append((e.stack or str(e))[:400]))
        await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
        await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2500)
        await pg.evaluate("()=>{const s=__dbg.save;for(const c of ['sp','pw','dp'])for(const id in __dbg.CAT[c])s.owned[c+':'+id]=1;s.char.cls='sabio';s.owned['cls:sabio']=1;s.char.weapon='cetro';s.pts=5000;__dbg.openMenu('main');document.querySelector('[data-go=practice]').click();document.querySelector('#prGo').click()}");await pg.wait_for_timeout(2500)
        J="""(sk)=>{const p=__dbg.players[0],o=__dbg.players[1];p.x=10;p.z=13;o.x=13;o.z=13;p.dir={x:1,z:0};p.poseT=0;p.stun=0;p.spv=100;p.silT=0;p.C.kit=[sk,null,null,null,null,null,null,null,null,null];p.kcd=[];o.inv=-1;
          window._h=o.pct;try{__dbg.useKit(p,0,true)}catch(e){return 'ERR '+e.message}return p.cast?('cast '+p.cast.T.toFixed(2)+' int'+p.cast.int):'nocast'}"""
        for sk in ['sp:pirobola','sp:tormentaFuego','sp:luzSanadora','sp:golpeCargado','pw:asura','pw:exorcismo','sp:granCruz']:
            r=await pg.evaluate(J,sk)
            for i in range(30):
                await pg.evaluate("()=>{__dbg.castTick(.1)}")
                if await pg.evaluate("()=>!__dbg.players[0].cast"):break
            await pg.wait_for_timeout(1500)
            d=await pg.evaluate("()=>(__dbg.players[1].pct-window._h).toFixed(1)")
            print(sk,r,'dmg',d)
        # interrupt
        r=await pg.evaluate(J,'sp:pirobola');await pg.evaluate("()=>{const p=__dbg.players[0],o=__dbg.players[1];__dbg.hit(o,p,-1,0,{dmg:3,kb:.2})}")
        print('interrupt',r,await pg.evaluate("()=>!!__dbg.players[0].cast"))
        r=await pg.evaluate(J,'sp:golpeCargado');await pg.evaluate("()=>{const p=__dbg.players[0],o=__dbg.players[1];__dbg.hit(o,p,-1,0,{dmg:3,kb:.2})}")
        print('noint',r,await pg.evaluate("()=>!!__dbg.players[0].cast"))
        await pg.evaluate("()=>{__dbg.players[0].cast&&__dbg.castTick(2)}")
        # silence on the dummy and on self
        await pg.evaluate("()=>{const p=__dbg.players[0],o=__dbg.players[1];__dbg.hit(o,p,-1,0,{dmg:1,kb:0,sil:3})}")
        print('silenced use',await pg.evaluate(J.replace("p.silT=0;",""),'sp:pirobola'))
        # plagio: o used tormentaFuego last
        await pg.evaluate("()=>{__dbg.players[1].lastSk={c:'sp',id:'tajoGiratorio'}}")
        print('plag1',await pg.evaluate(J,'sp:plagio'),await pg.evaluate("()=>JSON.stringify(__dbg.players[0].plag)"))
        await pg.evaluate("()=>{__dbg.players[0].kcd=[]}")
        r=await pg.evaluate("()=>{const p=__dbg.players[0];p.poseT=0;__dbg.useKit(p,0,true);return [JSON.stringify(p.plag),(p.kcd[0]||0).toFixed(1)]}")
        print('plag2',r)
        print('null',await pg.evaluate(J,'dp:anulacion'),await pg.evaluate("()=>!!__dbg.players[0].nullZ"))
        await pg.evaluate("()=>{__dbg.castTick(.6)}");print('dummy sil',await pg.evaluate("()=>__dbg.players[1].silT>0"))
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
