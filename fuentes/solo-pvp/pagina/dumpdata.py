import asyncio,json
from playwright.async_api import async_playwright
JS=r"""()=>{const D=__dbg,C=D.CAT,out={cls:{},maps:{},elem:{},stats:{},sets:{}};
for(const id of Object.keys(C.cls)){const c=C.cls[id];const ch={...D.preset('x','fel',id,{}),stats:{vit:0,fue:0,def:0,agi:0,esp:0,des:0}};if(id==='ninja')ch.disc='sombra';const S=D.specFrom(ch);
 const sk=[];for(const cat of ['sp','pw','dp'])for(const [k,s] of Object.entries(C[cat]))if(s.cls===id)sk.push({id:k,cat,n:s.n,d:s.d,tier:s.tier||0,em:s.em||s.ico||'',r:s.r,price:s.price||0,free:!!s.free,cast:!!s.cast});
 const wp=(D.CLS_WPN[id]||[]).filter(w=>C.weapon[w]).map(w=>({id:w,n:C.weapon[w].n,d:C.weapon[w].d,r:C.weapon[w].r}));
 out.cls[id]={n:c.n,d:c.d,r:c.r,price:c.price||0,em:c.em,color:c.color,home:D.CLS_HOME[id],base:D.CLS_BASE[id]||{},kit:c.kit,weapons:wp,skills:sk,
  spec:{hp:Math.round(S.maxHP),spd:+S.speed.toFixed(2),aspd:D.aspdOf(S),dmg:+S.atk.dmg.toFixed(1),range:+S.atk.range.toFixed(2),flee:S.flee,hit:S.hit,def:S.def,matk:S.matk,ranged:S.atk.ranged||''}}}
out.general=[];for(const cat of ['sp','pw','dp'])for(const [k,s] of Object.entries(C[cat]))if(!s.cls)out.general.push({id:k,cat,n:s.n,d:s.d,tier:s.tier||0,em:s.em||s.ico||''});
for(const [k,m] of Object.entries(D.MAPS))if(!m.room)out.maps[k]={n:m.name,d:m.desc,home:m.homeOf||[]};
for(const [k,e] of Object.entries(D.ELEM))out.elem[k]={n:e.n,em:e.em};
for(const [k,s] of Object.entries(D.STATS))out.stats[k]={n:s.n,em:s.em,d:s.d};
for(const [k,s] of Object.entries(D.SETS))out.sets[k]={n:s.n,em:s.em,b:s.b.map(x=>[x[0],x[1]])};
out.order=D.MAP_ORDER||null;return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader'])
        pg=await b.new_page(viewport={'width':900,'height':600})
        await pg.route('**/three.min.js',lambda r: r.fulfill(path='/tmp/t2/node_modules/three/build/three.min.js'))
        await pg.goto('file:///home/claude/arena3d/index.html');await pg.wait_for_timeout(2000)
        r=await pg.evaluate(JS);json.dump(r,open('/tmp/gamedata.json','w'),ensure_ascii=False,indent=0)
        await b.close()
asyncio.run(main())
