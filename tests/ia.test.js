// IA de fotos. Funciona dentro del teléfono, así que aquí se prueban sus cuentas, la descarga y que nada salga hacia afuera.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import * as IA from '../js/ia.js';
import { LADO, abrirModelo, mirar } from '../js/ojo.js';
import { CATALOGO } from '../js/alimentos.js';
import { buscarCodigo } from '../js/enlinea.js';
const lee = f => readFileSync(new URL(f, import.meta.url), 'utf8'), bruto = readFileSync(new URL('../datos/ojo-1.bin', import.meta.url)), modelo = () => abrirModelo(bruto.buffer.slice(bruto.byteOffset, bruto.byteOffset + bruto.length));

test('[A7] no hay claves, servidores ni conexiones de IA en la app', () => {
  const todo = ['../index.html', '../sw.js', ...readdirSync(new URL('../js/', import.meta.url)).map(f => `../js/${f}`)].map(lee).join('\n');
  assert.doesNotMatch(todo, /AIza[\w-]{20}|x-goog-api-key|generativelanguage|Eres nutricionista|api[_-]?key/i); assert.ok(!existsSync(new URL('../servidor-ia', import.meta.url)));
  assert.match(lee('../index.html'), /connect-src 'self' https:\/\/search\.openfoodfacts\.org https:\/\/world\.openfoodfacts\.org;/);
});
test('el modelo publicado es el mismo que espera la app, con su licencia', () => { assert.equal(bruto.length, IA.MODELO.bytes); assert.equal(createHash('sha256').update(bruto).digest('hex'), IA.MODELO.sha); assert.ok(bruto.length < 100e6, 'límite de GitHub'); assert.match(lee('../datos/ojo-licencia.txt'), /MIT License[\s\S]*Microsoft/); });
test('todo lo que la IA puede proponer existe en la base de la app', () => { const M = modelo(), hay = new Set(CATALOGO.map(a => a.nombre)); assert.equal(M.vectores.length, M.nombres.length); for (const n of M.nombres) assert.ok(n[0] === '!' || hay.has(n), n); assert.ok(M.nombres.filter(n => n[0] === '!').length > 10); });
test('las cuentas dan lo mismo que el modelo original', () => {
  // Imagen de prueba fija. Los valores de referencia se calcularon con PyTorch y el modelo sin reducir.
  const M = modelo(), a = new Uint8ClampedArray(LADO * LADO * 4); for (let i = 0; i < LADO * LADO; i++) { a[i * 4] = i * 7 % 256; a[i * 4 + 1] = Math.floor(i / LADO); a[i * 4 + 2] = i % LADO; a[i * 4 + 3] = 255; }
  const v = mirar(M, a), ref = JSON.parse(lee('./ayuda/ojo-referencia.json')); let s = 0; for (let i = 0; i < 512; i++) s += v[i] * ref[i]; assert.ok(s > .998, `parecido ${s}`); assert.ok(Math.abs(Math.hypot(...v) - 1) < 1e-5);
});
test('un modelo dañado no se usa', () => { assert.throws(() => abrirModelo(new ArrayBuffer(100))); assert.throws(() => abrirModelo(new Uint8Array(100).fill(255).buffer)); });

const eje = i => Float32Array.from({ length: 4 }, (_, j) => +(i === j)), M = { nombres: ['Pan', 'Sopa', '!gato', '!gato'], vectores: [eje(0), eje(1), eje(2), eje(3)], escala: 100 };
test('comparar: ordena, junta lo que no es comida y no entrega calorías', () => {
  const r = IA.comparar([[.9, .3, .1, 0]], M); assert.deepEqual([r.esComida, r.segura, r.opciones[0].nombre], [true, true, 'Pan']); assert.deepEqual(Object.keys(r.opciones[0]), ['nombre', 'parecido']);
  const no = IA.comparar([[.1, .1, .9, .2]], M); assert.equal(no.esComida, false); assert.equal(no.segura, false); assert.ok(no.opciones.every(o => o.nombre[0] !== '!'));
  assert.equal(IA.comparar([[.5, .5, 0, 0]], M).segura, false, 'si duda, lo dice'); assert.throws(() => IA.comparar([[NaN, 0, 0, 0]], M));
});
test('recortes: dentro de la foto, sea vertical u horizontal', () => { for (const [w, h] of [[4000, 3000], [3000, 4000], [50, 50], [1, 900]]) for (const [x, y, a, b] of IA.recortes(w, h)) assert.ok(x >= 0 && y >= 0 && a > 0 && b > 0 && x + a <= w + .01 && y + b <= h + .01); });
test('descarga: sin conexión, con error, cortada o cambiada no se guarda', async () => {
  let guardados = 0; globalThis.caches = { has: async () => false, open: async () => ({ put: async () => { guardados++; }, match: async () => undefined }), delete: async () => true };
  try {
    const flujo = (b, corte) => new Response(new ReadableStream({ start(c) { c.enqueue(b); if (corte) c.error(new Error('corte')); else c.close(); } })), malo = new Uint8Array(bruto); malo[5e6] ^= 1;
    await assert.rejects(IA.bajarModelo(undefined, { pedir: async () => { throw new TypeError(); } }), /conexión/); await assert.rejects(IA.bajarModelo(undefined, { pedir: async () => new Response('', { status: 404 }) }), /No se pudo bajar/);
    await assert.rejects(IA.bajarModelo(undefined, { pedir: async () => flujo(new Uint8Array(1000), true) }), /se cortó/); await assert.rejects(IA.bajarModelo(undefined, { pedir: async () => flujo(new Uint8Array(1000)) }), /dañado/); await assert.rejects(IA.bajarModelo(undefined, { pedir: async () => flujo(malo) }), /dañado/); await assert.rejects(IA.bajarModelo(undefined, { pedir: async () => flujo(new Uint8Array(bruto.length + 5)) }), /cortó/); assert.equal(guardados, 0);
    let fin = 0; const b = await IA.bajarModelo(k => { fin = k; }, { pedir: async () => flujo(new Uint8Array(bruto)) }); assert.equal(b.byteLength, bruto.length); assert.equal(fin, 1); assert.equal(guardados, 1);
  } finally { delete globalThis.caches; }
});

/* ---------- Código de barras ---------- */
test('producto sin información nutricional: se avisa y no se inventa', async () => {
  const antes = globalThis.fetch; try {
    globalThis.fetch = async () => new Response(JSON.stringify({ product: { product_name: 'Galletas', nutriments: { 'energy-kcal_100g': 400 } } })); await assert.rejects(buscarCodigo('7801234567890'), /faltan datos/);
    globalThis.fetch = async () => { throw new TypeError('sin red'); }; await assert.rejects(buscarCodigo('7801234567890'), /conexión/);
    globalThis.fetch = async () => new Response(JSON.stringify({ product: { product_name: 'Galletas', nutriments: { 'energy-kcal_100g': 400, proteins_100g: 8, carbohydrates_100g: 70, fat_100g: 10 }, allergens_tags: ['en:soybeans', 'en:gluten'], traces_tags: ['en:nuts'] } })); const a = await buscarCodigo('7801234567890'); assert.deepEqual([a.alergenos, a.trazas], [['soya', 'gluten'], ['nuez']]);
  } finally { globalThis.fetch = antes; }
});
