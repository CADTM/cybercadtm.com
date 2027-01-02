// La Cripta Flotante: funciona sin internet una vez abierta (el modo en línea sí necesita red)
const C='cripta-v53',FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./vendor/three-0.149.0.min.js','./vendor/peerjs-1.5.4.min.js','./vendor/gltf-0.149.0.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cripta-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
  if(u.href.includes('three@0.149.0')||u.href.includes('peerjs'))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})))});
