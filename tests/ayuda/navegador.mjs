// Maneja Edge o Chrome sin librerías, con su protocolo de depuración. Usa un perfil temporal: nunca toca tus datos.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize, sep } from 'node:path';
const RUTAS = [process.env.NAVEGADOR, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
export const programa = RUTAS.find(r => r && existsSync(r));
const espera = ms => new Promise(ok => setTimeout(ok, ms)), raiz = normalize(join(import.meta.dirname, '../..'));

// Servidor propio en un puerto libre. "cambios" permite reemplazar un archivo solo para una prueba.
export function servir(cambios = {}) {
  const tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json' };
  const s = createServer((q, r) => {
    let ruta = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (ruta === '/') ruta = '/index.html'; const a = normalize(join(raiz, ruta));
    try { if (!a.startsWith(raiz + (raiz.endsWith(sep) ? '' : sep))) throw 0; let d = readFileSync(a); if (cambios[ruta]) d = cambios[ruta](d.toString('utf8')); r.writeHead(200, { 'Content-Type': tipos[extname(a)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); r.end(d); } catch { r.writeHead(404); r.end(); }
  });
  return new Promise(ok => s.listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${s.address().port}/`, cerrar: () => { s.closeAllConnections(); s.close(); } })));
}
export async function abrirNavegador() {
  const carpeta = mkdtempSync(join(tmpdir(), 'fruta-fit-prueba-'));
  const p = spawn(programa, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${carpeta}`, '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-sync', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
  let puerto; for (let i = 0; i < 100 && !puerto; i++) { await espera(100); try { puerto = readFileSync(join(carpeta, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { /* aún no parte */ } }
  if (!puerto) { p.kill(); throw new Error('El navegador no partió'); }
  const cerrar = async () => { try { const v = await (await fetch(`http://127.0.0.1:${puerto}/json/version`)).json(), w = new WebSocket(v.webSocketDebuggerUrl); await new Promise(ok => { w.onopen = () => { w.send('{"id":1,"method":"Browser.close"}'); setTimeout(ok, 300); }; }); } catch { p.kill(); } await espera(400); try { rmSync(carpeta, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* Windows lo suelta después */ } };
  return { cerrar, pagina: () => abrirPagina(puerto) };
}
async function abrirPagina(puerto) {
  const t = await (await fetch(`http://127.0.0.1:${puerto}/json/new?about:blank`, { method: 'PUT' })).json(), w = new WebSocket(t.webSocketDebuggerUrl); await new Promise(ok => { w.onopen = ok; });
  let n = 0; const esperan = new Map(), errores = [], pedidos = [], oyentes = [];
  w.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { esperan.get(d.id)?.(d); esperan.delete(d.id); return; }
    if (d.method === 'Runtime.exceptionThrown') errores.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text);
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errores.push(d.params.args.map(a => a.value || a.description).join(' '));
    if (d.method === 'Network.requestWillBeSent') pedidos.push(d.params.request.url); if (d.method === 'Page.javascriptDialogOpening') cdp('Page.handleJavaScriptDialog', { accept: true }); oyentes.forEach(f => f(d)); };
  const cdp = (method, params = {}) => new Promise((ok, mal) => { const id = ++n, corte = setTimeout(() => { esperan.delete(id); mal(new Error(`Sin respuesta en 12 s: ${method} ${JSON.stringify(params).slice(0, 200)}`)); }, 12000); esperan.set(id, r => { clearTimeout(corte); return r.error ? mal(new Error(`${method}: ${r.error.message}`)) : ok(r.result); }); w.send(JSON.stringify({ id, method, params })); });
  for (const d of ['Page', 'Runtime', 'Network']) await cdp(`${d}.enable`);
  await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }); await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  const js = async (f, ...a) => { const r = await cdp('Runtime.evaluate', { expression: `(${f})(...${JSON.stringify(a)})`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const pg = {
    cdp, js, errores, pedidos, espera, cerrar: async () => { await cdp('Page.close').catch(() => {}); w.close(); },
    async ir(url) { const lista = new Promise(ok => oyentes.push(d => d.method === 'Page.loadEventFired' && ok())); await cdp('Page.navigate', { url }); await Promise.race([lista, espera(4000)]); await pg.hasta(() => document.querySelector('#app')?.children.length); },
    async hasta(f, ...a) { for (let i = 0; i < 240; i++) { if (await js(f, ...a).catch(() => false)) return; await espera(50); } throw new Error(`No pasó: ${f} ${JSON.stringify(a)}\nPantalla: ${(await pg.texto()).slice(0, 400)}`); },
    texto: () => js(() => (document.querySelector('#hoja[open]') || document.querySelector('#app')).innerText),
    // Toca un botón por su texto o por un selector.
    async toca(que) {
      await pg.hasta(q => { const z = document.querySelector('#hoja[open]') || document; return q.startsWith('css:') ? !!z.querySelector(q.slice(4)) : [...z.querySelectorAll('button, summary')].some(b => b.offsetParent && b.innerText.replace(/\s+/g, ' ').includes(q)); }, que);
      await js(q => { const z = document.querySelector('#hoja[open]') || document, v = [...z.querySelectorAll('button, summary')].filter(b => b.offsetParent), t = b => b.innerText.replace(/\s+/g, ' ').trim(); (q.startsWith('css:') ? z.querySelector(q.slice(4)) : v.find(b => t(b) === q) || v.find(b => t(b).startsWith(q)) || v.find(b => t(b).includes(q))).click(); }, que); await espera(30);
    },
    escribe: (sel, v) => js((s, x) => { const e = document.querySelector(s); if (!e) throw new Error('No está ' + s); if (e.type === 'checkbox') e.checked = x; else e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, sel, v),
    datos: () => js(() => JSON.parse(localStorage.getItem('frutafit') || 'null')),
    async conDatos(url, d) { await pg.ir(url); await js(x => { localStorage.clear(); if (x !== null) localStorage.setItem('frutafit', typeof x === 'string' ? x : JSON.stringify(x)); }, d); await pg.ir(url); },
    async captura(archivo, entera = false) { const { data } = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: entera, ...(entera ? { clip: { x: 0, y: 0, width: 390, height: Math.min(6000, await js(() => document.documentElement.scrollHeight)), scale: 1 } } : {}) }); (await import('node:fs')).writeFileSync(archivo, Buffer.from(data, 'base64')); },
    desborda: () => js(() => { const w = document.documentElement.clientWidth; return document.documentElement.scrollWidth > w + 1 || [...document.querySelectorAll('#hoja[open] .cuerpo')].some(e => e.scrollWidth > e.clientWidth + 1); }),
  };
  return pg;
}
