#!/usr/bin/env python3
"""Copia el juego publicado (artifact) a /dojo para GitHub Pages.
Uso: python3 dojo/actualizar.py RUTA/dojo-entrenamiento.html   (desde la raíz del repo)
- cambia Three.js del CDN por la copia local vendor/three-0.149.0.min.js
- envuelve en documento completo con manifiesto, íconos, botón INSTALAR y service worker
- sube la versión del caché del service worker para que los celulares bajen la nueva versión"""
import re,sys,pathlib
src=pathlib.Path(sys.argv[1]).read_text()
cdn='<script src="https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js"></script>'
assert cdn in src,'no se encontró el script de Three.js'
src=src.replace(cdn,'<script src="vendor/three-0.149.0.min.js"></script>')
src=re.sub(r'^\s*<!DOCTYPE html>.*?<head>\s*','',src,flags=re.S|re.I)
src=re.sub(r'</body>\s*</html>\s*$','',src.strip(),flags=re.I)
head='''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="theme-color" content="#05060c">
<meta name="description" content="Dojo de Entrenamiento: pelea 1 vs 1 en 3D con Fel, R. Murillo, Emmanuel, Jesús ICT, Benja, Angelito y Garnacho en el almacén; arcade, VS CPU, en línea, práctica y logros — @cybercadtm">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Dojo">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" href="icon-192.png">
'''
i=src.index('</style>')+len('</style>')
src=src[:i]+'\n</head>\n<body>'+src[i:]
tail='''
<button id="instalar" hidden style="position:fixed;top:10px;right:10px;z-index:50;padding:8px 14px;border-radius:10px;border:2px solid #f0a53a;background:rgba(5,6,12,.85);color:#f0a53a;font:16px 'Russo One',sans-serif">INSTALAR</button>
<script>
// instalar como app (Android/Chrome/Edge); en iPhone: Compartir → Agregar a inicio
let _ip=null;const _ib=document.getElementById('instalar');
addEventListener('beforeinstallprompt',e=>{e.preventDefault();_ip=e;_ib.hidden=false;});
_ib.addEventListener('click',async()=>{if(!_ip)return;_ip.prompt();await _ip.userChoice;_ip=null;_ib.hidden=true;});
addEventListener('appinstalled',()=>{_ib.hidden=true;});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
</script>
</body>
</html>
'''
d=pathlib.Path(__file__).parent
(d/'index.html').write_text(head+src+tail)
sw=(d/'sw.js').read_text();m=re.search(r"const CACHE='dojo-v(\d+)'",sw)
(d/'sw.js').write_text(sw.replace(m.group(0),f"const CACHE='dojo-v{int(m.group(1))+1}'"))
print('listo: dojo/index.html, caché dojo-v'+str(int(m.group(1))+1))
