// Reconocer comida en una foto con una IA que funciona dentro del teléfono: sin clave, sin servidor y sin enviar la foto.
// La IA solo propone QUÉ alimento parece. No mide cantidades, no calcula calorías, no da consejos y no anota nada.
// Los números salen de la base de la app, y cada alimento lo elige la persona.
import { LADO } from './ojo.js';
export const MODELO = { archivo: 'datos/ojo-1.bin', bytes: 40402480, sha: '76fdc45747d0b617be7119a9b8d9ed1d8d9e6b54c1c73ca388619a742a35aaa5', megas: 40 };
const ALMACEN = 'ojo-de-fruta'; // aparte de los archivos de la app: así una actualización no obliga a bajarlo otra vez

/* ---------- Bajar y guardar el modelo ---------- */
export const puedeUsarse = () => typeof Worker !== 'undefined' && typeof caches !== 'undefined' && !!globalThis.crypto?.subtle;
const guardado = async () => { try { return !await caches.has(ALMACEN) ? undefined : await (await caches.open(ALMACEN)).match(MODELO.archivo); } catch { return undefined; } };
export const estaBajada = async () => puedeUsarse() && !!await guardado();
export async function borrarModelo() { apagar(); try { await caches.delete(ALMACEN); } catch { /* no había */ } }
const huella = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');

// Lo baja mostrando el avance. Si llega incompleto o cambiado, se rechaza y no se guarda.
export async function bajarModelo(avance = () => {}, { pedir = fetch } = {}) {
  let r; try { r = await pedir(MODELO.archivo, { cache: 'no-store' }); } catch { throw new Error('No se pudo bajar. Revisa tu conexión y prueba otra vez.'); }
  if (!r.ok || !r.body) throw new Error('No se pudo bajar la IA. Prueba más tarde o busca el alimento por su nombre.');
  const todo = new Uint8Array(MODELO.bytes), lee = r.body.getReader(); let van = 0;
  try { for (;;) { const { done, value } = await lee.read(); if (done) break; if (van + value.length > todo.length) throw 0; todo.set(value, van); van += value.length; avance(van / todo.length); } } catch { throw new Error('La descarga se cortó. Prueba otra vez, ojalá con wifi.'); }
  if (van !== todo.length || await huella(todo) !== MODELO.sha) throw new Error('El archivo llegó dañado. Prueba otra vez.');
  // Si no hay espacio para guardarla, igual se usa esta vez.
  try { await (await caches.open(ALMACEN)).put(MODELO.archivo, new Response(todo)); } catch { /* se bajará de nuevo la próxima vez */ }
  return todo.buffer;
}

/* ---------- Mirar la foto ---------- */
let hilo = null, datos = null, reloj = 0;
const preguntar = (mensaje, pasar) => new Promise((ok, mal) => { hilo.onmessage = ({ data }) => data.error ? mal(new Error('hilo')) : ok(data); hilo.onerror = e => { e.preventDefault?.(); mal(new Error('hilo')); }; hilo.postMessage(mensaje, pasar); });
export function apagar() { clearTimeout(reloj); hilo?.terminate(); hilo = null; datos = null; }
async function encender(buffer) { if (hilo) return; hilo = new Worker(new URL('./ojo-hilo.js', import.meta.url), { type: 'module' }); datos = await preguntar({ modelo: buffer }, [buffer]); }

// Recortes de la foto que mira la IA: la foto entera y el centro más cerca.
export const recortes = (ancho, alto) => { const m = Math.min(ancho, alto), c = m * .72; return [[0, 0, ancho, alto], [(ancho - m) / 2, (alto - m) / 2, m, m], [(ancho - c) / 2, (alto - c) / 2, c, c]]; };
export async function leerFotoComida(archivo) {
  const url = URL.createObjectURL(archivo);
  try {
    const img = new Image(); img.src = url; await img.decode(); if (!img.width || !img.height) throw 0;
    const lienzo = document.createElement('canvas'), c = lienzo.getContext('2d', { willReadFrequently: true }); lienzo.width = lienzo.height = LADO; c.imageSmoothingQuality = 'high';
    const vistas = recortes(img.width, img.height).map(r => { c.fillStyle = '#fff'; c.fillRect(0, 0, LADO, LADO); c.drawImage(img, ...r, 0, 0, LADO, LADO); return c.getImageData(0, 0, LADO, LADO).data; });
    const k = Math.min(1, 640 / Math.max(img.width, img.height)); lienzo.width = Math.round(img.width * k); lienzo.height = Math.round(img.height * k); c.drawImage(img, 0, 0, lienzo.width, lienzo.height);
    return { vistas, muestra: lienzo.toDataURL('image/jpeg', .8) }; // la muestra solo se ve en pantalla: no se guarda
  } finally { URL.revokeObjectURL(url); }
}

// Compara la foto con cada alimento. Devuelve los más parecidos, o avisa que no parece comida.
export function comparar(vistas, { nombres, vectores, escala }, max = 6) {
  const media = new Float32Array(vectores[0].length); for (const v of vistas) for (let i = 0; i < media.length; i++) media[i] += v[i]; const largo = Math.hypot(...media) || 1;
  const notas = vectores.map(t => { let s = 0; for (let i = 0; i < media.length; i++) s += media[i] * t[i]; return s / largo * escala; }), tope = Math.max(...notas), fuerza = notas.map(n => Math.exp(n - tope)), total = fuerza.reduce((a, b) => a + b, 0), suma = {};
  if (!Number.isFinite(total)) throw new Error('cuentas');
  nombres.forEach((n, i) => { const k = n[0] === '!' ? '!' : n; suma[k] = (suma[k] || 0) + fuerza[i] / total; });
  const no = suma['!'] || 0; delete suma['!']; const orden = Object.entries(suma).sort((a, b) => b[1] - a[1]);
  return { esComida: no < .5, segura: no < .5 && orden[0][1] > .5, opciones: orden.slice(0, max).filter(([, p], i) => i < 3 || p > .01).map(([nombre, parecido]) => ({ nombre, parecido })) };
}
export async function reconocer(vistas, buffer) {
  try {
    if (!hilo) { buffer ||= await (await guardado())?.arrayBuffer(); if (!buffer) throw new Error('falta'); await encender(buffer); }
    const r = comparar((await preguntar({ vistas })).vistas, datos); clearTimeout(reloj); reloj = setTimeout(apagar, 120000); return r; // libera la memoria a los dos minutos
  } catch { apagar(); throw new Error('No se pudo mirar la foto en este teléfono. Busca el alimento por su nombre.'); }
}
