import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../js/calculos.js';
import * as K from '../js/comidas.js';
import * as X from '../js/ejercicios.js';
import { CATALOGO, CATEGORIAS, buscarEn, buscarPartes } from '../js/alimentos.js';
import { readFileSync } from 'node:fs';
import { leerProductos, marcasDe, porCodigo } from '../js/productos.js';
import { codigoValido, leerImagen, ganador } from '../js/barras.js';
import { dibujar as dibujarCodigo, rng } from './dibujar-codigo.mjs';
import { leerProducto } from '../js/enlinea.js';
import { ESCENAS, VISTA } from '../js/cocina.js';
import { guiaDe } from '../js/guias.js';
import { VIDEOS, ERRORES, ZONAS, cuerpoEn, avanceEn, duracion } from '../js/figura.js';

const base = { peso: 50, altura: 170, edad: 20, genero: 'hombre', movimiento: 'sentado', dias: [1, 3, 5], objetivo: 'musculo', presupuesto: 1, evita: [] };

test('Mifflin-St Jeor y adolescentes dan el valor de la fórmula', () => {
  assert.equal(C.gastoReposo(base), 1467.5);
  const j = { ...base, edad: 16, dias: [] };
  assert.ok(Math.abs(C.energiaMantenimiento(j) - (88.5 - 990.4 + 1335 + 1535.1 + 25)) < .01);
});
test('edad respeta el cumpleaños', () => {
  assert.equal(C.calcularEdad('2008-12-29', new Date(2026, 11, 28)), 17);
  assert.equal(C.calcularEdad('2008-12-28', new Date(2026, 11, 28)), 18);
});
test('nadie con peso bajo, menor de 18 o con condición recibe "bajar"', () => {
  assert.ok(!C.evaluar(base).opciones.includes('bajar'));
  assert.ok(!C.evaluar({ ...base, peso: 100, edad: 16 }).opciones.includes('bajar'));
  assert.ok(!C.evaluar({ ...base, peso: 100, condicion: true }).opciones.includes('bajar'));
  assert.ok(C.evaluar({ ...base, peso: 100 }).opciones.includes('bajar'));
});
test('macros suman las calorías y nunca bajan del mínimo', () => {
  for (const objetivo of Object.keys(C.OBJETIVOS)) for (const edad of [15, 20, 60]) for (const peso of [45, 70, 130]) for (const genero of ['hombre', 'mujer', 'otro']) {
    const p = { ...base, objetivo, edad, peso, genero, ajuste: -500 }, m = C.calcularMetas(p);
    assert.ok(Math.abs(m.p * 4 + m.c * 4 + m.g * 9 - m.kcal) < 8);
    assert.ok(m.c > 0 && m.kcal >= (edad < 18 ? m.mantenimiento : C.gastoReposo(p) - 5));
  }
});
test('el ajuste espera dos semanas y corrige hacia el objetivo', () => {
  const w = (...k) => k.map((kg, i) => ({ fecha: `2026-01-0${1 + i * 7}`.replace(/0(\d\d)$/, '$1'), kg }));
  assert.equal(C.sugerirAjuste(w(50, 50), 'musculo'), null);
  assert.equal(C.sugerirAjuste(w(50, 50, 50), 'musculo').cambio, 150);
  assert.equal(C.sugerirAjuste(w(50, 50.15, 50.3), 'musculo').cambio, 0);
  assert.equal(C.sugerirAjuste(w(50, 51, 52), 'musculo').cambio, -150);
});
test('las calorías de cada alimento calzan con sus macros', () => {
  for (const a of Object.values(K.ALIMENTOS)) {
    const k = a.p * 4 + a.c * 4 + a.g * 9;
    assert.ok(Math.abs(k - a.kcal) <= Math.max(12, a.kcal * .15), `${a.id}: ${a.kcal} vs ${k}`);
  }
});
test('el menú se acerca a la meta y respeta lo que no come', () => {
  for (const noche of ['ambas', 'once', 'cena']) for (const presupuesto of [1, 2, 3]) for (const evita of [[], ['lacteo'], ['gluten'], ['huevo', 'nuez'], ['carne', 'pescado'], K.RESTRICCIONES.map(r => r[0])]) {
    const p = { ...base, noche, presupuesto, evita, semilla: 'a' }, m = C.calcularMetas(p); let prot = 0;
    for (let d = 0; d < 28; d++) {
      const menu = K.menuDelDia(p, m, 20816 + d), t = C.sumar(menu);
      assert.equal(menu.length, noche === 'ambas' ? 5 : 4);
      assert.ok(Math.abs(t.kcal - m.kcal) < m.kcal * .08, `kcal ${t.kcal}/${m.kcal}`);
      for (const c of menu) for (const i of c.items) assert.ok(!K.ALIMENTOS[i.id].tags.some(x => evita.includes(x)));
      prot += t.p / 28;
    }
    assert.ok(prot > m.p * .85, `proteína ${prot} de ${m.p}, evita ${evita}`);
  }
});
test('el menú cambia todos los días', () => {
  for (const presupuesto of [1, 2, 3]) for (const semilla of ['a', 'b', 'c']) {
    const p = { ...base, presupuesto, semilla }, m = C.calcularMetas(p), dias = [...Array(60)].map((_, d) => K.menuDelDia(p, m, 20816 + d));
    for (const [n, b] of Object.keys(K.BLOQUES).entries()) { const x = dias.map(d => d.find(c => c.bloque === b).nombre); for (let i = 1; i < 60; i++) for (let k = 1; k <= 4; k++) if (i >= k) assert.notEqual(x[i], x[i - k], `${b} día ${i}`); assert.ok(n >= 0); }
    // "Otra idea" no adelanta el plato de mañana.
    assert.notEqual(K.menuDelDia(p, m, 20816, { almuerzo: 1 })[1].nombre, dias[1][1].nombre);
  }
});
test('cada idea se puede cocinar paso a paso', () => {
  const p = { ...base, presupuesto: 3, semilla: 'a' }, m = C.calcularMetas(p);
  for (const [b, l] of Object.entries(K.IDEAS)) for (const [nombre, , al, tecnicas, servir] of l) {
    const pasos = K.recetaDe({ tecnicas, servir, items: Object.entries(al).map(([id, gramos]) => ({ id, gramos })) });
    assert.ok(pasos.length >= 2 && servir, nombre); for (const x of pasos) assert.ok(ESCENAS.includes(x.escena) && x.titulo && x.texto && !/undefined/.test(x.titulo + x.texto) && x.ing.every(i => K.ALIMENTOS[i] && VISTA[i]), `${b}: ${nombre}: ${x.titulo}`);
  }
  assert.ok(m.kcal > 0);
});
test('rutinas: todos los casos tienen ejercicios que se pueden hacer', () => {
  for (const casa of [{ lugar: 'gym' }, { lugar: 'casa' }, { lugar: 'casa', mancuernas: true }, { lugar: 'casa', otroEquipo: 'bandas elásticas, barra de dominadas y banco' }, { lugar: 'casa', equipo: ['multi', 'barra'] }])
    for (const experiencia of ['nada', 'algo', 'mucho']) for (const minutos of X.MINUTOS) for (let n = 1; n <= 7; n++) {
      const p = { ...base, ...casa, experiencia, minutos, dias: [...Array(n).keys()] }, r = X.armarRutina(p), eq = X.equipoDe(p);
      assert.equal(r.length, n);
      for (const s of r.filter(s => !s.suave)) {
        assert.ok(s.ejercicios.length >= 3 && new Set(s.ejercicios.map(e => e.id)).size === s.ejercicios.length);
        for (const e of s.ejercicios) assert.ok(e.id && e.series > 0 && e.equipo.every(x => eq.includes(x)), e.nombre);
        const q = X.presupuesto(minutos, experiencia), total = s.ejercicios.reduce((a, e) => a + e.series, 0); assert.ok(q.calentar + total * q.porSerie / 60 <= minutos + .01, `${minutos} min`);
      }
    }
});
test('con máquina, barra, mancuernas y bandas usa de todo', () => {
  const p = { ...base, lugar: 'casa', mancuernas: true, otroEquipo: 'una maquina multifuncional, una barra semi olimpica y bandas', experiencia: 'nada', minutos: 40, dias: [1, 3, 5] };
  const usa = new Set(X.armarRutina(p).flatMap(s => s.ejercicios.map(e => e.equipo[0])));
  for (const x of ['mancuernas', 'barra', 'banda', 'poleaalta']) assert.ok(usa.has(x), `falta ${x}: ${[...usa]}`);
  assert.ok(!X.armarRutina(p).some(s => s.ejercicios.some(e => e.equipo.includes('rack'))));
});
test('la semana mantiene los ejercicios del bloque y cambia el orden', () => {
  const p = { ...base, lugar: 'gym', experiencia: 'algo', minutos: 60, dias: [1, 2, 4, 5] }, sem = n => X.armarRutina(p, X.semanaPlan(20816 + n * 7, 20816)), ids = r => r.flatMap(s => s.ejercicios.map(e => e.id)).sort().join();
  assert.equal(X.semanaPlan(20816, 20816).semana, 1); assert.equal(X.semanaPlan(20816 + 28, 20816).bloque, 1);
  assert.notDeepEqual(sem(0).map(s => s.ejercicios[0].id), sem(1).map(s => s.ejercicios[0].id)); assert.notEqual(ids(sem(0)), ids(sem(4)));
  const v = new Set(sem(0).flatMap(s => s.ejercicios.map(e => e.patron))); assert.deepEqual(v, new Set(sem(1).flatMap(s => s.ejercicios.map(e => e.patron))));
});
test('los consejos de días y minutos van según la experiencia', () => {
  assert.equal(X.consejoDias([1, 3, 5], 'nada').nota, 3); assert.equal(X.consejoDias([0, 1, 2, 3, 4, 5, 6], 'nada').nota, 0); assert.equal(X.consejoDias([1, 2, 4, 5, 6], 'mucho').nota, 3);
  assert.equal(X.consejoDias([1, 2], 'nada').propuesta.length, 3); assert.deepEqual(X.consejoDias([1, 2, 3], 'nada').propuesta, [1, 3, 5]);
  assert.equal(X.consejoMinutos(180, 'nada').nota, 0); assert.equal(X.consejoMinutos(40, 'nada').nota, 3); assert.equal(X.consejoMinutos(60, 'mucho').nota, 3);
});
test('entiende el equipo escrito y guarda lo desconocido', () => {
  const r = X.leerEquipo('Bandas elásticas, pesa rusa y pelota');
  assert.deepEqual([...r.ids].sort(), ['banda', 'kettlebell']);
  assert.deepEqual(r.desconocidos, ['pelota']);
});
test('catálogo: sin repetidos, completo y con calorías coherentes', () => {
  assert.ok(CATALOGO.length > 600); assert.equal(new Set(CATALOGO.map(a => a.id)).size, CATALOGO.length);
  for (const a of CATALOGO) {
    assert.ok([a.kcal, a.p, a.c, a.g].every(x => Number.isFinite(x) && x >= 0) && a.porcion > 0 && a.medida && a.icono && CATEGORIAS[a.cat], a.nombre);
    // El alcohol aporta calorías propias y la fibra de las frutas aporta menos.
    if (a.cat !== 'alcohol') assert.ok(Math.abs(a.p * 4 + a.c * 4 + a.g * 9 - a.kcal) <= Math.max(16, a.kcal * .15), a.nombre);
  }
});
test('la búsqueda encuentra lo que se come en Chile', () => {
  const primero = q => buscarEn(CATALOGO, q)[0]?.nombre || '';
  for (const [q, r] of [['yogur con milo', /Yogur con Milo/], ['yoghurt con milo', /Yogur con Milo/], ['chocapic', /^Chocapic/], ['zucosos', /^Zucosos/], ['marraqueta', /^Marraqueta/], ['cocacola', /^Coca-Cola/], ['super 8', /^Super 8/], ['charquican', /Charquicán/], ['triton', /Tritón/]]) assert.match(primero(q), r, q);
  assert.ok(buscarPartes(CATALOGO, 'yogur con milo').some(a => /Milo en polvo/.test(a.nombre)));
});
test('productos de internet: descarta datos incompletos o imposibles', () => {
  const n = (k, p, c, g) => ({ 'energy-kcal_100g': k, proteins_100g: p, carbohydrates_100g: c, fat_100g: g });
  assert.equal(leerProducto({ code: '780', product_name: 'X', nutriments: n(403, 9, 72, 9), brands: ['xx:milo'] }).nombre, 'X, Milo');
  assert.equal(leerProducto({ code: '1', product_name: 'X', nutriments: { 'energy-kcal_100g': 10 } }), null);
  assert.equal(leerProducto({ code: '1', product_name: 'X', nutriments: n(65, 33, 11.4, .8) }), null);
  assert.equal(leerProducto({ code: '1', product_name: '', nutriments: n(403, 9, 72, 9) }), null);
});
test('cada ejercicio tiene su video y el cuerpo no se deforma ni atraviesa el suelo', () => {
  const d = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
  for (const e of X.EJERCICIOS) assert.ok(VIDEOS[e.id], e.id);
  for (const id of Object.keys(VIDEOS)) { const g = guiaDe(id); assert.ok(g && ERRORES.includes(g.mal) && [g.posicion, g.activa, g.tituloActiva, g.ida, g.vuelta, g.siente, g.error].every(x => x?.length > 8), id); }
  for (const [id, m] of Object.entries(VIDEOS)) {
    assert.ok(m.foco.every(z => ZONAS[z]) && duracion(m) > 0, id);
    for (let t = 0; t < duracion(m); t += duracion(m) / 24) { const [s] = avanceEn(m, t); for (const l of cuerpoEn(id, s).lado) {
      assert.ok(Math.abs(d(l.cad, l.rodilla) - 43) < .1 && Math.abs(d(l.hom, l.codo) - 29) < .1, id);
      assert.ok(Math.min(...[l.mano, l.codo, l.rodilla, l.tobillo, l.dedos].map(p => p[1])) > -.5, id);
    } }
  }
});
test('productos chilenos: muchas marcas, valores posibles y códigos únicos', () => {
  const l = leerProductos(readFileSync(new URL('../datos/productos-cl.txt', import.meta.url), 'utf8'));
  assert.ok(l.length > 8000); assert.equal(new Set(l.map(a => a.id)).size, l.length);
  for (const a of l) assert.ok([a.kcal, a.p, a.c, a.g].every(x => Number.isFinite(x) && x >= 0) && a.kcal <= 905 && a.porcion >= 3 && a.nombre && a.icono && !/[<>]/.test(a.nombre), JSON.stringify(a));
  const m = marcasDe(buscarEn(l, 'paté', 400)).map(x => x[0]); for (const x of ['PF', 'San Jorge', 'La Preferida', 'Receta del Abuelo', 'La Crianza']) assert.ok(m.includes(x), x);
});
test('lector de códigos: lee girado, con ruido y algo borroso, y no inventa', () => {
  const r = rng(3), angulos = [0, 90, 45, 135, 22, 112, 67, 157];
  for (const c of ['7802215505140', '7613034638243', '5011013100132', '0012345678905', '96385074']) for (const giro of [0, 13, 90, 180, 250]) {
    const { d, w, h } = dibujarCodigo(c, { mod: 3, blur: 1.2, ruido: 6, giro, r, w: 480, h: 420 }); assert.equal(ganador(leerImagen(d, w, h, angulos), 2), c, `${c} girado ${giro}`);
  }
  const n = Uint8Array.from({ length: 300 * 300 }, () => r() * 255); assert.equal(ganador(leerImagen(n, 300, 300, angulos), 1), null);
  assert.ok(codigoValido('7802215505140')); assert.ok(!codigoValido('7802215505141')); assert.ok(!codigoValido('78022'));
  assert.equal(porCodigo('012345678905', [{ id: 'p-1', codigo: '0012345678905' }]).id, 'p-1'); assert.equal(porCodigo('7802215505140', []), undefined);
});
test('la app sin conexión guarda todos sus archivos', async () => {
  const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), { readdirSync } = await import('node:fs');
  for (const f of readdirSync(new URL('../js/', import.meta.url))) assert.ok(sw.includes(`'${f.replace('.js', '')}'`), f);
});
