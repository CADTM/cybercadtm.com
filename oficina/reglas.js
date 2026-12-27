/* Oficina de seguridad · reglas de los agentes (@cybercadtm)
   Cada subagente recibe un archivo {repo, ruta, texto} y devuelve hallazgos {g, t, i, f}:
   g = gravedad (3 grave, 2 media, 1 aviso), t = qué encontró, i = posición en el texto, f = cómo se arregla. */
(function (raiz) {
  'use strict';
  const LIB = /(^|\/)(vendor|node_modules)\/|\.min\.js$|lame/i;
  const todas = (re, s, fn) => { const o = []; for (const m of s.matchAll(re)) { const r = fn(m); if (r) o.push(r); if (o.length > 20) break; } return o; };
  const cerca = (s, i, a, b) => s.slice(Math.max(0, i - a), i + b);
  const RED = /mqtt\.connect|new Peer\(|new EventSource|firebase\.(database|firestore)\(/;
  const PINTA = /\.innerHTML\s*\+?=|insertAdjacentHTML/;
  const LIMPIA = /limpiaRed|DOMPurify|\b(const|let|var|function)\s+(esc|escHtml|escapeHtml)\b/;
  const GITHUB = /https:\/\/api\.github\.com/;
  const ESTA = /^oficina\//;

  const AGENTES = [
    { id: 'cerrajero', n: 'Cerrajero', de: 'Claves y tokens a la vista', c: '#ffb020', subs: [
      { n: 'Busca tokens', r: f => todas(/gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{24,}|\bAKIA[0-9A-Z]{16}\b|-----BEGIN [A-Z ]*PRIVATE KEY|\bxox[bp]-[A-Za-z0-9-]{20,}/g, f.texto, m => ({ g: 3, t: 'Hay una clave privada publicada', i: m.index, f: 'Bórrala en el servicio que la creó, haz una nueva y no la pongas en el código.' })) },
      { n: 'Bases de datos', r: f => [
        ...todas(/https:\/\/(?!x{3,})[a-z0-9-]+\.(?:firebaseio\.com|firebasedatabase\.app)/g, f.texto, m => ({ g: 2, t: 'La dirección de una base de datos está publicada', i: m.index, f: 'Revisa en Firebase que las reglas pidan sesión o clave, o escribe la dirección solo en cada equipo.' })),
        ...todas(/\bAIza[0-9A-Za-z_-]{35}\b/g, f.texto, m => ({ g: 1, t: 'Clave web de Google o Firebase', i: m.index, f: 'Es normal en apps web, pero límitala a tu dominio y revisa las reglas de la base.' }))] },
      { n: 'Contraseñas escritas', r: f => todas(/\b(?:password|passwd|contrase(?:n|ñ)a|clave|secret|key)["']?\s*[:=]\s*["']([A-Za-z0-9@#$%!_.-]{10,60})["']/gi, f.texto, m => !/\.xml$|^\.idea\//.test(f.ruta) && /[0-9]/.test(m[1]) && /[a-z]/i.test(m[1]) && !/v\d+$|^[a-z]+([-_.][a-z0-9]+)+$/i.test(m[1]) ? { g: 3, t: 'Parece una contraseña escrita en el código', i: m.index, f: 'Cámbiala y pídela en pantalla en lugar de dejarla en el archivo.' } : null) }
    ] },
    { id: 'inspector', n: 'Inspector', de: 'Código que se puede atacar', c: '#00f0ff', subs: [
      { n: 'Datos de otros equipos', r: f => RED.test(f.texto) && PINTA.test(f.texto) && !LIMPIA.test(f.texto) ? [{ g: 3, t: 'Muestra datos de otras personas sin limpiarlos', i: f.texto.search(PINTA), f: 'Pasa lo que llega de la red por limpiaRed() antes de usarlo.' }] : [] },
      { n: 'Texto que se vuelve código', r: f => todas(/\beval\s*\(|document\.write\s*\(|new Function\s*\(/g, f.texto, m => ({ g: 1, t: 'Convierte texto en código', i: m.index, f: 'Está bien si el texto es tuyo. Nunca con texto de otra persona.' })) },
      { n: 'Mensajes sin cifrar', r: f => { const i = f.texto.search(/wss:\/\/(?:broker\.|test\.mosquitto)/); return i >= 0 && !/AES-GCM/.test(f.texto) ? [{ g: 1, t: 'Usa un servidor público de mensajes sin cifrar', i, f: 'Que viajen solo apodos y jugadas. Para voz, fotos o datos personales hay que cifrar.' }] : []; } }
    ] },
    { id: 'almacenista', n: 'Almacenista', de: 'Librerías de otros sitios', c: '#c6ff3d', subs: [
      { n: 'Sello de integridad', r: f => /\.py$/.test(f.ruta) || /^fuentes\//.test(f.ruta) ? [] : todas(/(?:src\s*=\s*|loadScript\(\s*|importScripts\(\s*|_LIB\s*=\s*)["'`]https:\/\/(?!fonts\.)[^"'`\s]+?\.js["'`]/g, f.texto, m => /integrity|crossOrigin|_SRI/i.test(cerca(f.texto, m.index, 260, 420)) ? null : { g: 2, t: 'Librería externa sin sello de integridad', i: m.index, f: 'Agrega integrity y crossorigin, o guarda la librería en tu propio sitio.' }) },
      { n: 'Versión fija', r: f => todas(/https:\/\/(?:cdn\.jsdelivr\.net\/npm|unpkg\.com)\/((?:@[\w.-]+\/)?[\w.-]+)(@[^/"'`\s]+)?/g, f.texto, m => m[2] && /@(\d+\.\d+\.\d+|\$\{)/.test(m[2]) ? null : { g: 2, t: 'Librería sin versión exacta', i: m.index, f: 'Escribe la versión completa para que no cambie sola.' }) },
      { n: 'Conexión segura', r: f => todas(/(?:src|href|action)\s*=\s*["']http:\/\/(?!localhost|127\.|www\.w3\.org)[^"']+/g, f.texto, m => ({ g: 1, t: 'Enlace sin https', i: m.index, f: 'Cámbialo a https://.' })) }
    ] },
    { id: 'archivista', n: 'Archivista', de: 'Datos personales publicados', c: '#ff2bd6', subs: [
      { n: 'Correos', r: f => todas(/[A-Za-z0-9._%+-]+@(?:gmail|hotmail|outlook|yahoo|icloud|live)\.[a-z.]{2,6}/g, f.texto, m => /ejemplo|example|correo|nombre|usuario|tu@/i.test(m[0]) ? null : { g: 2, t: 'Hay un correo personal publicado', i: m.index, f: 'Quítalo o usa un formulario.' }) },
      { n: 'Teléfonos', r: f => todas(/(?:wa\.me\/|tel:|phone=)\+?(\d{10,13})\b/g, f.texto, m => /(\d)\1{5}|1234567/.test(m[1]) ? null : { g: 1, t: 'Hay un teléfono publicado', i: m.index, f: 'Déjalo solo si es el del negocio.' }) },
      { n: 'Archivos delicados', arbol: true, r: a => a.filter(x => /(^|\/)\.env(?!.*(example|ejemplo|sample))|\.(pem|key|p12|jks|keystore|sql|sqlite|db|bak)$|google-services\.json$|adminsdk|respaldo.*\.(json|zip)$/i.test(x)).map(x => ({ g: 3, t: 'Archivo que no debería estar publicado', ruta: x, f: 'Bórralo del repositorio y cambia las claves que tenga.' })) }
    ] },
    { id: 'cadenero', n: 'Cadenero', de: 'Paneles, PIN y accesos', c: '#a66bff', subs: [
      { n: 'Token cifrado', r: f => GITHUB.test(f.texto) && /Authorization/.test(f.texto) && /localStorage/.test(f.texto) && !/AES-GCM/.test(f.texto) && !ESTA.test(f.ruta) ? [{ g: 3, t: 'Guarda un token de GitHub sin cifrar', i: f.texto.search(GITHUB), f: 'Cífralo con PIN, como en el panel.' }] : [] },
      { n: 'Muro de contenido', r: f => /\.html$/.test(f.ruta) && GITHUB.test(f.texto) && /Authorization/.test(f.texto) && !/Content-Security-Policy/.test(f.texto) ? [{ g: 2, t: 'Un panel con permisos no tiene muro (CSP)', i: 0, f: 'Agrega la etiqueta Content-Security-Policy que usan tus otros paneles.' }] : [] },
      { n: 'Fuerza del PIN', r: f => { const i = f.texto.search(/\bpin\b[^\n]{0,400}digest\(\s*['"]SHA-/i); return i >= 0 && !/PBKDF2/.test(f.texto) ? [{ g: 2, t: 'El PIN se guarda con una huella fácil de adivinar', i, f: 'Usa PBKDF2 con sal.' }] : []; } }
    ] },
    { id: 'vigia', n: 'Vigía', de: 'Cambios y sitio en línea', c: '#3cffb4', red: true, subs: [
      { n: 'Quién cambió el código' }, { n: 'Páginas en línea' }, { n: 'Repositorios nuevos' }
    ] }
  ];

  const revisable = r => /\.(html?|js|mjs|json|md|ya?ml|py|txt|css|kt|java|xml|gradle|properties)$/i.test(r) && !LIB.test(r) && !/^oficina\/reglas\.js$/.test(r);
  const aligerar = t => t.replace(/[A-Za-z0-9+/=]{400,}/g, '…');
  const tapar = s => s.replace(/[A-Za-z0-9_-]{20,}/g, x => x.slice(0, 5) + '•••' + x.slice(-3));

  function revisarArchivo(repo, ruta, texto) {
    const f = { repo, ruta, texto: aligerar(texto) }, out = [];
    for (const a of AGENTES) { if (a.red) continue; a.subs.forEach((s, k) => { if (s.arbol) return; for (const h of s.r(f)) out.push({ a: a.id, s: k, g: h.g, t: h.t, f: h.f, repo, ruta, l: f.texto.slice(0, h.i).split('\n').length, x: tapar(cerca(f.texto, h.i, 20, 90).replace(/\s+/g, ' ').trim()).slice(0, 110) }); }); }
    return out;
  }
  function revisarArbol(repo, rutas) {
    const out = [];
    for (const a of AGENTES) { if (a.red) continue; a.subs.forEach((s, k) => { if (s.arbol) for (const h of s.r(rutas)) out.push({ a: a.id, s: k, g: h.g, t: h.t, f: h.f, repo, ruta: h.ruta, l: 0, x: '' }); }); }
    return out;
  }
  const api = { VERSION: 2, AGENTES, revisable, revisarArchivo, revisarArbol };
  if (typeof module !== 'undefined') module.exports = api; else raiz.REGLAS = api;
})(this);
