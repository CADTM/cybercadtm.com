import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader'])
        for name,vw,vh in [('land',844,390),('port',390,844)]:
            ctx=await b.new_context(viewport={'width':vw,'height':vh},has_touch=True,is_mobile=True,device_scale_factor=2)
            pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
            await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2500)
            await pg.screenshot(path=f'/tmp/sh/ph_{name}_main.png')
            for scr in ['create','shop','practice','play']:
                await pg.evaluate(f"()=>{{__dbg.openMenu('{scr}')}}");await pg.wait_for_timeout(600)
                await pg.screenshot(path=f'/tmp/sh/ph_{name}_{scr}.png')
            await pg.evaluate("()=>{__dbg.save.vsCpu=true;__dbg.startGame()}");await pg.wait_for_timeout(2500)
            await pg.screenshot(path=f'/tmp/sh/ph_{name}_game.png')
            print(name,errs[:2]);await ctx.close()
        await b.close()
asyncio.run(main())
