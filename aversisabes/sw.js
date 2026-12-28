// A Ver Si Sabes — service worker (@cybercadtm): funciona sin internet una vez instalado
const CACHE='aversisabes-v8';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png',
  './vendor/three-0.128.0.min.js','./vendor/OrbitControls-0.128.0.js','./vendor/mqtt-5.16.1.min.js','./vendor/qrcode-generator-1.4.4.js',
  './preguntas.json','./musica.json','./peliculas.json','./ingles.json','./italiano.json','./mitologia.json','./matematicas.json','./libros.json','./programacion.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('aversisabes-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// Red primero (para recibir tandas nuevas de preguntas); si no hay internet, usa la copia guardada
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c));}return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));});
