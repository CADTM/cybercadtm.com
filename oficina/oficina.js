/* Oficina de seguridad · @cybercadtm — el director reparte, los agentes y subagentes revisan de verdad tu código público */
'use strict';
const DUENO = 'CADTM', CONOCIDOS = /^(cadtm|cybercadtm|claude)$/i, DIA = 864e5;
const $ = s => document.querySelector(s), AG = REGLAS.AGENTES;
const ls = { get(k, d) { try { return JSON.parse(localStorage.getItem('ofi-' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('ofi-' + k, JSON.stringify(v)); } catch (e) {} } };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
let R = ls.get('ultima', null), sel = null, verOk = false, corriendo = false;
let OK = new Set(ls.get('ok', []));
const huella = h => [h.a, h.s, h.repo, h.ruta, h.t, h.x].join('|');
const GR = { 3: 'Grave', 2: 'Media', 1: 'Aviso' };

/* ---------- dibujos en pixeles ---------- */
const NS = 'http://www.w3.org/2000/svg';
function pixeles(filas, pal, x0, y0, k, clase) {
  const g = document.createElementNS(NS, 'g'); if (clase) g.setAttribute('class', clase);
  filas.forEach((f, y) => { for (let x = 0; x < f.length;) { const c = f[x]; let n = 1; while (f[x + n] === c) n++; if (pal[c]) { const r = document.createElementNS(NS, 'rect'); r.setAttribute('x', x0 + x * k); r.setAttribute('y', y0 + y * k); r.setAttribute('width', n * k + .05); r.setAttribute('height', k + .05); r.setAttribute('fill', pal[c]); g.append(r); } x += n; } });
  return g;
}
const CABEZA = ['..gggggg..', '.gggggggg.', '.gsssssss.', '.ssosssos.', '.ssssssss.', '..ssssss..'], CUERPO = ['.tttttttt.', 'tttttttttt', 'tt.tttt.tt', 'ss.tttt.ss'];
const PANT = ['mmmmmmmmmm', 'mppppppppm', 'mpLLLpLppm', 'mppppppppm', 'mpLpLLLLpm', 'mppppppppm', 'mmmmmmmmmm', '....mm....'];
const MESA = ['dddddddddddddddddddddddddd', 'DDDDDDDDDDDDDDDDDDDDDDDDDD', '.D......................D.', '.D......................D.'];
const ROBOT = ['...c...', '.ccccc.', '.cococ.', '.ccccc.', '..c.c..'];
const PIEL = ['#e8b48c', '#c98d62', '#f0c8a4', '#a86f4a', '#dba57c', '#e8b48c', '#c98d62'];
function oficina(cont, color, i, director) {
  const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 64 40'); s.setAttribute('preserveAspectRatio', 'xMidYMax meet'); s.setAttribute('aria-hidden', 'true');
  if (director) { s.append(pixeles(['wwwwwwwwwwwwww', 'wnnnnnnnnnnnnw', 'wnnynnnnnnynnw', 'wnnnnnnynnnnnw', 'wnbbnnbbbnnbbw', 'wbbbbnbbbbbbbw', 'wwwwwwwwwwwwww'], { w: '#39407a', n: '#0a1030', y: '#ffe9a0', b: '#1d2a66' }, 38, 3, 1.6)); }
  else { s.append(pixeles(['wwwwww', 'waabbw', 'wbbaaw', 'waabaw', 'wwwwww'], { w: '#39407a', a: color, b: '#1a2046' }, 46, 5, 2)); }
  const p = { g: color, s: PIEL[i], o: '#10142c', t: director ? '#e8f1ff' : '#3a4486' };
  s.append(pixeles(CUERPO, p, 14, 23, 1.6), pixeles(CABEZA, p, 14, 13.5, 1.6, 'cab'));
  const pant = pixeles(PANT, { m: '#4a5394', p: '#0a1a2c', L: color }, 33, 20.6, 1.3, 'pan');
  s.append(pant, pixeles(MESA, { d: '#6a4a3a', D: '#4a3228' }, 6, 31, 2));
  cont.replaceChildren(s);
}
function robot(color) { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 7 6'); s.setAttribute('aria-hidden', 'true'); s.append(pixeles(ROBOT, { c: color, o: '#070814' }, 0, .5, 1)); return s; }

oficina($('#dirEsc'), '#00f0ff', 6, true);
AG.forEach((a, i) => {
  const b = el('button', 'cuarto'); b.type = 'button'; b.id = 'c-' + a.id; b.style.setProperty('--c', a.c);
  const esc = el('span', 'esc'), t = el('span', 'txt'); oficina(esc, a.c, i);
  const subs = el('span', 'subs'); a.subs.forEach((s, k) => { const r = el('span', 'sub'); r.id = `s-${a.id}-${k}`; r.append(robot(a.c), el('span', '', s.n), el('em')); subs.append(r); });
  t.append(el('b', '', a.n), el('small', '', a.de), el('span', 'est', 'Sin ronda todavía'), subs); b.append(esc, t);
  b.onclick = () => { sel = sel === a.id ? null : a.id; pintar(); $('#reporte').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
  $('#cuartos').append(b);
});

/* ---------- pantalla ---------- */
const pend = () => R ? R.h.filter(h => !OK.has(huella(h))) : [];
const cuenta = L => [3, 2, 1].map(g => L.filter(h => h.g === g).length);
const frase = L => { const [a, b, c] = cuenta(L), p = []; if (a) p.push(a + (a > 1 ? ' graves' : ' grave')); if (b) p.push(b + (b > 1 ? ' medios' : ' medio')); if (c) p.push(c + (c > 1 ? ' avisos' : ' aviso')); return p.join(', '); };
function pintar() {
  const P = pend();
  AG.forEach(a => {
    const L = P.filter(h => h.a === a.id), c = $('#c-' + a.id), e = c.querySelector('.est'), max = Math.max(0, ...L.map(h => h.g)); c.classList.toggle('sel', sel === a.id);
    if (!corriendo) { e.textContent = !R ? 'Sin ronda todavía' : L.length ? frase(L) : 'Todo en orden'; e.className = 'est g' + (R ? max : 1); a.subs.forEach((s, k) => { const n = L.filter(h => h.s === k).length, m = $(`#s-${a.id}-${k} em`); m.textContent = R ? (n || '✓') : ''; m.className = R && !n ? 'g0' : ''; }); }
  });
  if (!corriendo && R) { const [g, m, v] = cuenta(P), f = new Date(R.t).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' });
    $('#resumen').textContent = (g ? `Hay ${frase(P)}. Atiende primero lo grave.` : m ? `Nada grave. Quedan ${frase(P)}.` : v ? `Nada grave ni medio. Quedan ${frase(P)}.` : 'Sin pendientes.') + ` Última ronda: ${f}`;
    $('#dirMsg').textContent = `${R.n} archivos de ${R.repos} repositorios revisados.` + (R.sin ? ` ${R.sin} no se pudieron leer.` : ''); }
  if (!R) return;
  const box = $('#lista'), A = AG.find(a => a.id === sel), base = (verOk ? R.h.filter(h => OK.has(huella(h))) : P).filter(h => !sel || h.a === sel).sort((x, y) => y.g - x.g);
  $('#repTit').textContent = (verOk ? 'Ya revisados' : 'Reporte') + (A ? ' · ' + A.n : ''); $('#verTodo').hidden = !sel; box.replaceChildren();
  if (!base.length) box.append(el('p', 'vacio', verOk ? 'No has marcado nada como revisado.' : A ? `${A.n} no encontró pendientes.` : 'Los agentes no encontraron pendientes.'));
  base.slice(0, 80).forEach(h => {
    const d = el('div', 'h'), a = AG.find(x => x.id === h.a), t = el('b'); t.append(el('span', 'g' + h.g, GR[h.g] + ': '), h.t); d.append(t);
    d.append(el('span', 'lug', [a.n + ' · ' + a.subs[h.s].n, h.repo + (h.ruta ? '/' + h.ruta : ''), h.l ? 'línea ' + h.l : ''].filter(Boolean).join(' — '))); if (h.x) d.append(el('code', '', h.x)); d.append(el('p', '', h.f));
    const b = el('button', '', verOk ? 'Regresar a pendientes' : 'Ya lo revisé, está bien'); b.type = 'button'; b.onclick = () => { const k = huella(h); verOk ? OK.delete(k) : OK.add(k); ls.set('ok', [...OK]); pintar(); }; d.append(b); box.append(d);
  });
  $('#copiar').hidden = !P.length; const nOk = R.h.filter(h => OK.has(huella(h))).length; $('#okVer').hidden = !nOk && !verOk; $('#okVer').textContent = verOk ? 'Ver pendientes' : `Ver ${nOk} ya revisados`;
  const H = ls.get('hist', []), mx = Math.max(1, ...H.map(x => x.g * 3 + x.m)); if (H.length) $('#hist').replaceChildren(...H.slice(-20).map(x => { const r = el('div', 'r'), i = el('i'), v = x.g + x.m; i.style.height = 6 + 60 * (x.g * 3 + x.m) / mx + 'px'; i.style.background = x.g ? 'var(--rojo)' : x.m ? 'var(--amb)' : 'var(--ok)'; r.title = `${x.g} graves, ${x.m} medios`; r.append(el('span', '', v), i, new Date(x.t).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })); return r; }));
}
$('#verTodo').onclick = () => { sel = null; pintar(); };
$('#okVer').onclick = () => { verOk = !verOk; pintar(); };
$('#copiar').onclick = async () => {
  const t = 'Corrige estos pendientes que encontró mi Oficina de seguridad:\n\n' + pend().sort((a, b) => b.g - a.g).map(h => `- [${GR[h.g]}] ${h.t} — ${h.repo}/${h.ruta || ''}${h.l ? ':' + h.l : ''}\n  Sugerencia: ${h.f}`).join('\n');
  try { await navigator.clipboard.writeText(t); $('#copiar').textContent = 'Copiado: pégalo en Claude'; } catch (e) { $('#copiar').textContent = 'Tu navegador no dejó copiar'; } setTimeout(() => $('#copiar').textContent = 'Copiar reporte para Claude', 3000);
};

/* ---------- la ronda ---------- */
async function gh(ruta) {
  const r = await fetch('https://api.github.com' + ruta, { headers: { Accept: 'application/vnd.github+json' } });
  if (r.status === 403 || r.status === 429) { const t = +r.headers.get('x-ratelimit-reset') * 1000; throw new Error('GitHub limita las consultas por hora. Intenta de nuevo' + (t ? ' a las ' + new Date(t).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }) : ' más tarde') + '.'); }
  if (r.status === 409) return null; if (!r.ok) throw new Error('GitHub respondió ' + r.status + '.'); return r.json();
}
const enlinea = async d => { const c = new AbortController(), t = setTimeout(() => c.abort(), 15000); try { await fetch('https://' + d + '/', { mode: 'no-cors', cache: 'no-store', signal: c.signal }); return true; } catch (e) { return false; } finally { clearTimeout(t); } };
const estado = (id, t, on) => { const c = $('#c-' + id); c.classList.toggle('trab', !!on); const e = c.querySelector('.est'); e.textContent = t; e.className = 'est'; c.querySelectorAll('.sub').forEach(s => s.classList.toggle('on', !!on)); };
const cuentaSub = (id, k, n) => { const e = $(`#s-${id}-${k} em`); e.textContent = n; e.className = ''; };

async function ronda() {
  if (corriendo) return; corriendo = true; const b = $('#ronda'), decir = t => $('#dirMsg').textContent = t, barra = x => $('#barra').style.width = x + '%';
  b.disabled = true; b.textContent = 'En ronda…'; $('#director').classList.add('trab'); barra(2); AG.forEach(a => estado(a.id, 'Esperando órdenes'));
  const revisores = AG.filter(a => !a.red), H = [], cache = ls.get('cache', {}), usado = {}; let n = 0, sin = 0, bajados = 0;
  try {
    decir('El director está viendo qué repositorios tienes publicados.');
    const repos = (await gh(`/users/${DUENO}/repos?per_page=100`)).filter(r => !r.fork && r.size > 0), cola = [], dominios = [];
    estado('vigia', 'Revisando cambios', true);
    const antes = ls.get('repos', null); if (antes) repos.filter(r => !antes.includes(r.name)).forEach(r => H.push({ a: 'vigia', s: 2, g: 2, t: 'Hay un repositorio público nuevo', f: 'Confirma que lo publicaste tú y que no tenga datos privados.', repo: r.name, ruta: '', l: 0, x: '' }));
    cuentaSub('vigia', 2, repos.length); let nc = 0;
    for (const r of repos) {
      decir(`El director abre ${r.name}.`);
      const arbol = await gh(`/repos/${DUENO}/${r.name}/git/trees/${encodeURIComponent(r.default_branch)}?recursive=1`); if (!arbol) continue;
      const blobs = arbol.tree.filter(t => t.type === 'blob'); H.push(...REGLAS.revisarArbol(r.name, blobs.map(t => t.path)));
      blobs.filter(t => REGLAS.revisable(t.path)).forEach(t => cola.push({ repo: r.name, rama: r.default_branch, ruta: t.path, sha: t.sha, kb: t.size / 1024 }));
      if (blobs.some(t => t.path === 'CNAME')) dominios.push(r);
      if (Date.now() - new Date(r.pushed_at) < 7 * DIA) { const cs = await gh(`/repos/${DUENO}/${r.name}/commits?per_page=100&since=${new Date(Date.now() - 7 * DIA).toISOString()}`) || []; nc += cs.length; cuentaSub('vigia', 0, nc);
        const raros = new Map(); cs.forEach(c => { const q = (c.author && c.author.login) || c.commit.author.name; if (!CONOCIDOS.test(q) && !CONOCIDOS.test(c.commit.author.name)) raros.set(q, c); });
        raros.forEach((c, q) => H.push({ a: 'vigia', s: 0, g: 3, t: `«${q}» cambió tu código y no está en la lista de conocidos`, f: 'Si no lo reconoces, cambia tu contraseña de GitHub y revisa tus tokens.', repo: r.name, ruta: '', l: 0, x: c.commit.message.split('\n')[0].slice(0, 100) })); }
    }
    ls.set('repos', repos.map(r => r.name));
    const vig = (async () => { let on = 0; for (const r of dominios) { let d = ''; try { d = (await (await fetch(`https://raw.githubusercontent.com/${DUENO}/${r.name}/${r.default_branch}/CNAME`)).text()).trim(); } catch (e) {} if (!/^[a-z0-9.-]+$/i.test(d)) continue;
      if (await enlinea(d)) cuentaSub('vigia', 1, ++on); else H.push({ a: 'vigia', s: 1, g: 2, t: `${d} no respondió`, f: 'Ábrelo para confirmar. Si falla, revisa GitHub Pages y el DNS en Hostinger.', repo: r.name, ruta: '', l: 0, x: '' }); } estado('vigia', 'Terminó', false); })();
    revisores.forEach(a => estado(a.id, 'Revisando', true)); decir(`${cola.length} archivos repartidos entre ${revisores.length} agentes.`);
    const total = cola.reduce((s, f) => s + f.kb + 5, 0); let hecho = 0;
    const trabajador = async () => { for (let f; (f = cola.shift());) {
      const k = REGLAS.VERSION + ':' + f.repo + ':' + f.sha + ':' + f.ruta; let L = cache[k];
      if (!L) { try { const r = await fetch(`https://raw.githubusercontent.com/${DUENO}/${f.repo}/${encodeURIComponent(f.rama)}/${f.ruta.split('/').map(encodeURIComponent).join('/')}`, { cache: 'no-store' }); if (!r.ok) throw 0; L = REGLAS.revisarArchivo(f.repo, f.ruta, await r.text()); bajados++; } catch (e) { sin++; hecho += f.kb + 5; continue; } await new Promise(r => setTimeout(r)); }
      usado[k] = L; H.push(...L); n++; hecho += f.kb + 5; barra(5 + 90 * hecho / total); decir(`Revisando ${f.repo}/${f.ruta}`);
      revisores.forEach(a => a.subs.forEach((s, i) => cuentaSub(a.id, i, n)));
    } };
    await Promise.all([trabajador(), trabajador(), trabajador()]); revisores.forEach(a => estado(a.id, 'Terminó', false)); decir('El director espera al Vigía.'); await vig; barra(100);
    if (n) ls.set('cache', usado); R = { t: Date.now(), h: H, n, repos: repos.length, sin }; ls.set('ultima', R);
    const [g, m] = cuenta(pend()), hs = ls.get('hist', []); hs.push({ t: R.t, g, m }); ls.set('hist', hs.slice(-60));
    corriendo = false; pintar();
  } catch (e) { corriendo = false; AG.forEach(a => estado(a.id, '', false)); pintar(); decir('La ronda se detuvo. ' + (e instanceof TypeError ? 'No hay conexión con GitHub.' : e.message)); barra(0); }
  $('#director').classList.remove('trab'); b.disabled = false; b.textContent = 'Iniciar ronda';
}
$('#ronda').onclick = ronda;
pintar();
if (R && Date.now() - R.t > DIA) ronda();
