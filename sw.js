// Permite abrir la app sin internet: usa la red si hay, y si no, la última copia guardada.
const CACHE = 'fruta-fit-6';
const ARCHIVOS = ['./', 'index.html', 'css/app.css', 'manifest.webmanifest', 'iconos/icono-180.png', 'iconos/icono-512.png', 'datos/productos-cl.txt', ...['alimentos', 'app', 'barras', 'calculos', 'clase', 'cocina', 'comidas', 'datos', 'ejercicios', 'enlinea', 'figura', 'frutas', 'fuentes', 'guias', 'ia', 'ojo', 'ojo-hilo', 'productos', 'progreso', 'recetas', 'restricciones', 'seguridad', 'texto'].map(n => `js/${n}.js`)];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('fruta-fit-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  // La IA (40 MB) la guarda js/ia.js aparte: aquí no se toca, para no tenerla dos veces.
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.includes('/datos/ojo-')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia))); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
