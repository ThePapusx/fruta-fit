// Guardar, migrar, respaldar, borrar y resumir.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../js/datos.js';
import * as G from '../js/progreso.js';
import { evaluarPerfil } from '../js/seguridad.js';
const memoria = d => { const m = { ...d }; Object.defineProperties(m, { getItem: { value: k => m[k] ?? null }, setItem: { value: (k, v) => { m[k] = v; } }, removeItem: { value: k => { delete m[k]; } } }); return m; };
const v3 = { perfil: { nombre: 'Ana', nacimiento: '1996-01-02', peso: 60, altura: 165, genero: 'mujer', movimiento: 'medio', condicion: false, objetivo: 'relleno', evita: ['huevo', 'nuez', 'pescado', 'carne'], habitos: { desayuno: [2, 4] }, dias: [1, 3], ejercicio: true, lugar: 'casa', mancuernas: true, minutos: 40, ajuste: 150, vetados: ['flexiones'] }, registros: { '2026-12-30': [{ id: '1-0', bloque: 'once', nombre: 'Pan', icono: '🥖', gramos: 100, kcal: 270, p: 9, c: 55, g: 2 }] }, pesos: [{ fecha: '2026-12-01', kg: 60 }], hechos: { '2026-11-02': ['curl'] }, series: { '2026-12-30': { plancha: [true, false] } }, propios: [{ id: 'p-1', nombre: 'Queque', kcal: 300, p: 5, c: 50, g: 9, porcion: 60, medida: '1 porción', icono: '⭐', cat: 'propio', propio: true }], recientes: ['x-platano'], clave: 'CLAVE-DE-PRUEBA', modelo: 'x' };

test('migra desde la versión 3 sin perder registros', () => {
  const m = memoria({ frutafit: JSON.stringify(v3) }), r = D.cargar(m), d = r.datos;
  assert.equal(r.aviso, 'migrado'); assert.deepEqual(d.registros, v3.registros); assert.deepEqual(d.pesos, v3.pesos); assert.equal(d.propios.length, 1); assert.deepEqual(d.perfil.dias, [1, 3]); assert.deepEqual(d.perfil.vetados, ['flexiones']);
  assert.deepEqual(d.perfil.dieta.alergias.sort(), ['huevo', 'mani', 'marisco', 'nuez', 'pescado']); assert.deepEqual(d.perfil.dieta.preferencias, ['carne']); assert.equal(d.perfil.revisarDieta, true);
  assert.equal(d.perfil.salud, undefined); assert.equal(evaluarPerfil({ ...d.perfil, edad: 30 }).metas, false, 'hay que volver a responder la pregunta de salud');
  assert.deepEqual(d.entrenos['2026-12-30'].plancha, [{ ok: true }, { ok: false }]); assert.deepEqual(d.entrenos['2026-11-02'].curl, [{ ok: true }]);
  assert.ok(m['frutafit-copia']); assert.equal(D.cargar(memoria({ frutafit: JSON.stringify(d) })).aviso, undefined);
});
test('[A7] la clave de Google desaparece de los datos, la copia y el respaldo', () => {
  const m = memoria({ frutafit: JSON.stringify(v3) }), r = D.cargar(m); assert.equal(r.teniaClave, true); assert.ok(!JSON.stringify(r.datos).includes('CLAVE-DE-PRUEBA')); assert.ok(!m['frutafit-copia'].includes('CLAVE-DE-PRUEBA')); assert.ok(!D.crearRespaldo(r.datos, '2026-12-31').includes('CLAVE-DE-PRUEBA'));
});
test('migra desde las versiones 1 y 2, con muy pocos datos', () => { const r = D.cargar(memoria({ frutafit: '{"perfil":{"nombre":"A","nacimiento":"2000-01-01","peso":70,"altura":170,"genero":"otro","condicion":true},"registros":{},"pesos":[]}' })); assert.equal(r.datos.perfil.nombre, 'A'); assert.deepEqual(r.datos.perfil.dias, []); assert.equal(r.datos.perfil.salud, undefined); });
test('[A9] datos dañados: no se borran, queda una copia intacta', () => {
  for (const roto of ['{"perfil":{"nom', 'null', '[]', '"hola"']) { const m = memoria({ frutafit: roto }), r = D.cargar(m); assert.equal(r.aviso, 'danado'); assert.equal(r.datos.perfil, null); assert.equal(m['frutafit-copia'], roto); assert.equal(m.frutafit, roto); }
  const r = D.cargar({ getItem() { throw new Error('bloqueado'); } }); assert.equal(r.aviso, 'sinalmacen');
});
test('[A8] un respaldo bueno se recupera igual', () => { const a = D.cargar(memoria({ frutafit: JSON.stringify(v3) })).datos, b = D.leerRespaldo(D.crearRespaldo(a, '2026-12-31')); assert.equal(b.perdidos, 0); for (const k of ['perfil', 'registros', 'pesos', 'entrenos', 'propios', 'favoritos']) assert.deepEqual(b.datos[k], a[k], k); });
test('respaldos corruptos, ajenos, enormes o de otra versión se rechazan', () => {
  for (const t of ['', '{', 'null', '[]', '{}', '{"perfil":{},"registros":{},"pesos":[]}', '{"perfil":{"nacimiento":"2000-02-31"},"registros":{},"pesos":[]}', JSON.stringify({ ...v3, version: 99 }), 'x'.repeat(D.MAX_RESPALDO + 1)]) assert.throws(() => D.leerRespaldo(t), /respaldo/i);
});
test('[A10] un respaldo con trampas queda limpio', () => {
  const malo = { ...v3, perfil: { ...v3.perfil, altura: '<img src=x onerror=alert(1)>', peso: 1e9, dias: ['<b>', 1, 99], objetivo: '__proto__', vetados: ['<x>'], semilla: '"><script>', equipo: ['mancuernas', 'x"y'], salud: { estado: 'si', marcas: ['<i>'] }, dieta: { alergias: ['cosa rara'], patron: 'x' } }, registros: { '2026-12-30': [{ nombre: 'Pan', kcal: 'mucho', p: -4, c: Infinity, icono: '<b>', id: '"onclick' }, null, 7], '__proto__': [{ nombre: 'x' }], 'ayer': [] }, pesos: [{ fecha: '2026-12-01', kg: '60' }, { fecha: 'x', kg: 60 }], otras: { constructor: 1 } };
  const { datos: d, perdidos } = D.leerRespaldo(JSON.stringify(malo)), s = JSON.stringify(d); assert.ok(!/[<>]/.test(s), s.match(/.{20}[<>].{20}/)?.[0]); assert.ok(perdidos >= 5); assert.equal(d.perfil.altura, undefined); assert.equal(d.perfil.peso, undefined); assert.deepEqual(d.perfil.dias, [1]);
  assert.deepEqual(d.perfil.salud, { estado: 'si', marcas: ['enfermedad'] }); assert.deepEqual(d.perfil.dieta.alergias, ['otra']); assert.deepEqual([d.registros['2026-12-30'][0].kcal, d.registros['2026-12-30'][0].p], [null, null], 'lo desconocido no es cero'); assert.equal({}.nombre, undefined);
});
test('[B2] borrar todo quita también las copias, y nada ajeno', () => { const m = memoria({ frutafit: '{}', 'frutafit-copia': 'x', otracosa: '1' }); D.borrarTodo(m); assert.deepEqual(Object.keys(m), ['otracosa']); });
test('semana, historial y comidas anteriores, cruzando el cambio de año', () => {
  const S = D.nuevo(); S.registros = { '2026-12-31': [{ bloque: 'once', nombre: 'Pan', kcal: 270, p: 9 }], '2027-01-01': [{ bloque: 'once', nombre: 'Pan', kcal: 270, p: 9 }, { bloque: 'cena', nombre: 'Sopa', kcal: null, p: null }], '2026-12-20': [{ bloque: 'once', nombre: 'Té', kcal: 1 }] }; S.habitosDia = { '2027-01-01': ['agua'] }; S.entrenos = { '2026-12-31': { curl: [{ ok: true, kg: 8, reps: 10 }, { ok: false }] } };
  const r = G.resumenSemana(S, '2027-01-02'); assert.deepEqual([r.dias[0], r.dias[6], r.diasConComida, r.momentos, r.series, r.diasEntreno], ['2026-12-27', '2027-01-02', 2, 3, 1, 1]);
  assert.deepEqual(G.comidasAnteriores(S.registros, 'once', '2027-01-02').map(x => x.fecha), ['2027-01-01', '2026-12-20'], 'sin repetir'); assert.equal(G.historial(S.entrenos)[0].ejercicios[0].series.length, 1);
  for (const x of [G.fraseSemana(r), G.fraseSemana(G.resumenSemana(D.nuevo(), '2027-01-02'))]) assert.doesNotMatch(x, /fall|perdi|mal|debes|racha|exceso/i);
});
