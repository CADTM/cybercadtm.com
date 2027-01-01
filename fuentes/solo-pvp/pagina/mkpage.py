import json,sys
sys.path.insert(0,'/tmp')
from flavor import FL,HIST
d=json.load(open('/tmp/gamedata.json'))
ORDER=['novato','asesino','caballero','mago','monje','arquero','sabio','pistolero','paladin','mercante','ninja']
RAR={'comun':'Común','raro':'Raro','epico':'Épico','legend':'Legendario','mitico':'Mítico'}
def tier(s):
    t=s['tier']
    if t: return t
    p=s.get('price',0)
    return 1 if s.get('free') or p<=100 else 2 if p<=190 else 3
cls=[]
for id in ORDER:
    c=d['cls'][id];f=FL[id];home=c['home'];hm=d['maps'].get(home,{})
    sk={1:[],2:[],3:[]}
    for s in c['skills']:
        sk[tier(s)].append({'n':s['n'],'d':s['d'],'em':s['em'],'k':{'sp':'Especial','pw':'Poder','dp':'Apoyo'}[s['cat']],'cast':s['cast']})
    cls.append({'id':id,**f,'color':c['color'] or '#8899aa','em':c['em'] or {'paladin':'🛡','mercante':'💰'}.get(id,'⚔'),'r':RAR.get(c['r'],c['r']),'price':c['price'],'home':home,'homeN':hm.get('n',''),
      'spec':c['spec'],'base':c['base'],'weapons':c['weapons'],'skills':sk,'desc':c['d']})
names={k:FL[k]['nm'] for k in FL}
maps=[]
for k in ['plaza','mercado','aldea','bodega','coliseo','cripta','templo','bosque','galeria','patio','tren','obra','ring','torneo','infierno','foso']:
    m=d['maps'][k];maps.append({'id':k,'n':m['n'],'d':m['d'],'home':[names.get(h,h) for h in m['home']]})
gen=[{'n':g['n'],'d':g['d'],'em':g['em'],'k':{'sp':'Especial','pw':'Poder','dp':'Apoyo'}[g['cat']]} for g in d['general']]
DATA={'cls':cls,'maps':maps,'gen':gen,'stats':d['stats'],'sets':d['sets'],'hist':HIST,'nskills':sum(len(c['skills']) for c in d['cls'].values())+len(d['general'])}
html=open('/tmp/page_tpl.html').read().replace('/*DATA*/',json.dumps(DATA,ensure_ascii=False))
open('/home/claude/site/solopvp/index.html','w').write(html)
print('ok',len(html))
