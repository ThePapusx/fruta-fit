// Perfiles, metas, alergias y rutinas. Los códigos entre corchetes son los de AUDITORIA.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import * as C from '../js/calculos.js';
import * as K from '../js/comidas.js';
import * as X from '../js/ejercicios.js';
import * as R from '../js/restricciones.js';
import * as Z from '../js/seguridad.js';
import { CATALOGO, coherente, procedencia } from '../js/alimentos.js';
import { leerProductos } from '../js/productos.js';
import { rng } from './dibujar-codigo.mjs';

const sano = { nacimiento: '1996-05-04', edad: 30, peso: 70, altura: 175, genero: 'hombre', movimiento: 'sentado', dias: [1, 3, 5], ejercicio: true, objetivo: 'mantener', salud: { estado: 'ninguna', marcas: [] }, lugar: 'casa', experiencia: 'nada', minutos: 40 };
const con = (...marcas) => ({ ...sano, salud: { estado: 'si', marcas } });
const DESAYUNO = K.CUESTIONARIO.desayuno.map(x => x[0]), ONCE = K.CUESTIONARIO.once.map(x => x[0]);

/* ---------- Metas ---------- */
test('adulto con datos válidos recibe una meta orientativa', () => {
  const m = C.calcularMetas(sano); assert.equal(m.propia, false); assert.equal(m.kcal, m.estimada); assert.ok(Math.abs(m.p * 4 + m.c * 4 + m.g * 9 - m.kcal) < 8);
});
test('[A1] la energía sigue las ecuaciones de 2023, calculadas aparte', () => {
  const p = { ...sano, dias: [] };
  assert.ok(Math.abs(C.energiaMantenimiento(p) - (753.07 - 10.83 * 30 + 6.5 * 175 + 14.1 * 70)) < .01);
  assert.ok(Math.abs(C.energiaMantenimiento({ ...p, genero: 'mujer', movimiento: 'medio' }) - (575.77 - 7.01 * 30 + 6.6 * 175 + 12.14 * 70)) < .01);
  assert.ok(Math.abs(C.energiaMantenimiento({ ...p, movimiento: 'activo' }) - (1004.82 - 10.83 * 30 + 6.52 * 175 + 15.91 * 70)) < .01);
  assert.equal(C.nivelActividad('activo'), 2, 'nunca asigna muy activo');
});
test('[A2] ninguna meta calculada pasa los límites ni queda cerca del reposo', () => {
  for (const objetivo of Object.keys(C.OBJETIVOS)) for (const genero of ['hombre', 'mujer', 'otro']) for (const movimiento of ['sentado', 'medio', 'activo']) for (const edad of [18, 45, 78]) for (const altura of [150, 170, 195]) for (const peso of [45, 60, 80, 110]) {
    const p = { ...sano, objetivo, genero, movimiento, edad, altura, peso }, m = C.calcularMetas(p); if (!m) continue; const e = C.energiaMantenimiento(p), baja = m.kcal < e && C.calcularIMC(peso, altura) >= 25;
    assert.ok(Math.abs(m.kcal - e) <= (baja ? Math.min(500, e * .2) : Math.min(300, e * .1)) + 5.01, `${objetivo} ${m.kcal} ${e}`); assert.ok(m.kcal >= Math.min(e, C.gastoReposo(p) * 1.1) - 5.01); assert.ok(m.c > 0 && m.p * 4 <= m.kcal * .36);
  }
});
test('entrenar fuerza no sube el nivel de actividad por sí solo', () => { for (const movimiento of ['sentado', 'medio', 'activo']) assert.equal(C.energiaMantenimiento({ ...sano, movimiento, dias: [] }), C.energiaMantenimiento({ ...sano, movimiento, dias: [1, 2, 3, 4, 5] })); });
const caso = { ...sano, edad: 21, peso: 93, altura: 175, objetivo: 'recomposicion' };
test('recomposición: 93 kg, 175 cm y 21 años', () => {
  assert.equal(C.opcionesObjetivo(caso)[0], 'recomposicion'); const m = C.calcularMetas(caso); assert.equal(m.cambio, -500); assert.ok(Math.abs(m.kcal - (753.07 - 10.83 * 21 + 6.5 * 175 + 14.1 * 93 - 500)) < 6, m.kcal); assert.ok(m.p >= 150 && m.p <= 160, m.p);
  assert.ok(!C.opcionesObjetivo({ ...caso, peso: 60 }).includes('recomposicion')); assert.ok(C.opcionesObjetivo({ ...caso, peso: 73 }).includes('recomposicion'));
});
test('meta propia: se respeta dentro de límites y nunca en perfiles sin metas', () => {
  const con21 = { ...caso, metaPropia: { kcal: 2100, p: 160 } }, m = C.calcularMetas(con21); assert.deepEqual([m.kcal, m.p, m.propia], [2100, 160, true]); assert.equal(m.estimada, C.calcularMetas(caso).kcal); assert.ok(Math.abs(m.p * 4 + m.c * 4 + m.g * 9 - 2100) < 8);
  for (const x of [{ kcal: 1000, p: 100 }, { kcal: 1800, p: 150 }, { kcal: 9000, p: 160 }, { kcal: 2100, p: 20 }, { kcal: 2100, p: 260 }, { kcal: NaN, p: 160 }, { kcal: '2100', p: 160 }, {}]) assert.equal(C.calcularMetas({ ...caso, metaPropia: x }).propia, false, JSON.stringify(x));
  assert.equal(C.calcularMetas({ ...sano, metaPropia: { kcal: 1900, p: 100 } }).propia, false, 'con IMC menor de 25 no se acepta una rebaja grande');
  for (const x of [{ edad: 17 }, { salud: { estado: 'si', marcas: ['alimentacion'] } }, { salud: undefined }]) assert.equal(C.calcularMetas({ ...con21, ...x }), null);
});
test('las ideas de comida se acercan a la proteína de la meta, con porciones razonables', () => {
  for (const x of [{}, { metaPropia: { kcal: 2100, p: 160 } }, { genero: 'mujer' }, { presupuesto: 1 }]) { const p = { ...caso, presupuesto: 2, noche: 'ambas', semilla: 'a', dieta: {}, ...x }, m = C.calcularMetas(p); let pr = 0; for (let d = 0; d < 28; d++) { const menu = K.menuDelDia(p, m, 20820 + d), t = C.sumar(menu); pr += t.p / 28; assert.ok(Math.abs(t.kcal - m.kcal) < m.kcal * .06); for (const c of menu) for (const i of c.items) if (['pollo', 'posta', 'merluza', 'pavo', 'cerdo', 'atun'].includes(i.id)) assert.ok(i.gramos <= 260, `${i.id} ${i.gramos}`); } assert.ok(pr > m.p * .87 && pr < m.p * 1.15, `${JSON.stringify(x)} ${pr} de ${m.p}`); }
});
test('[M1] la proteína no pasa de 1,7 g por kilo, ni de 1,2 si no entrena', () => {
  for (const objetivo of Object.keys(C.OBJETIVOS)) for (const peso of [70, 93]) { assert.ok(C.calcularMetas({ ...sano, peso, objetivo }).p <= peso * 1.7 + 1); assert.ok(C.calcularMetas({ ...sano, peso, objetivo, ejercicio: false, dias: [] }).p <= peso * 1.2 + 1); }
});
test('[A4] el ajuste automático está apagado y un ajuste antiguo no cambia la meta', () => {
  assert.equal(Z.AJUSTE_AUTOMATICO, false); assert.equal(C.sugerirAjuste, undefined); assert.deepEqual(C.calcularMetas({ ...sano, ajuste: -500 }), C.calcularMetas(sano));
});

/* ---------- Quién puede usar qué ---------- */
test('[A3] menores de edad: sin metas, sin números y solo rutina suave', () => {
  for (const edad of [14, 16, 17]) { const p = { ...sano, edad }, z = Z.evaluarPerfil(p); assert.equal(C.calcularMetas(p), null); assert.equal(z.modo, 'general'); assert.equal(z.puedeVerNumeros, false); assert.equal(z.rutina, 'suave'); assert.deepEqual(C.opcionesObjetivo(p), []); }
  assert.ok(C.calcularMetas({ ...sano, edad: 18 }));
});
test('[C6] cada situación de salud apaga las metas y lo que corresponde', () => {
  for (const [m] of Z.SITUACIONES) { const p = con(m); assert.equal(C.calcularMetas(p), null, m); assert.equal(Z.evaluarPerfil(p).metas, false); assert.ok(Z.avisosDe(Z.evaluarPerfil(p)).every(x => x?.length > 10)); }
  assert.deepEqual([Z.evaluarPerfil(con('embarazo')).menu, Z.evaluarPerfil(con('embarazo')).rutina], [false, 'no']);
  assert.deepEqual([Z.evaluarPerfil(con('lactancia')).menu, Z.evaluarPerfil(con('lactancia')).rutina], [true, 'suave']);
  assert.equal(Z.evaluarPerfil(con('enfermedad')).consejos, false); assert.equal(Z.evaluarPerfil(con('restriccionmedica')).menu, false);
});
test('trastorno alimentario: nunca se ven calorías ni peso, aunque se pida', () => {
  const p = { ...con('alimentacion'), sinNumeros: false }, z = Z.evaluarPerfil(p); assert.equal(Z.veNumeros(p, z), false); assert.equal(Z.vePeso(p, z), false); assert.equal(z.menu, false);
});
test('no responder, no haber respondido o una marca desconocida nunca dan metas', () => {
  for (const salud of [undefined, null, { estado: 'reservado' }, { estado: 'si', marcas: [] }, { estado: 'si', marcas: ['algo-nuevo'] }, { estado: 'x' }]) assert.equal(C.calcularMetas({ ...sano, salud }), null);
});
test('datos corporales inválidos o extremos no dan metas', () => {
  for (const x of [{ peso: NaN }, { peso: undefined }, { peso: '70' }, { altura: 0 }, { altura: Infinity }, { peso: 40, altura: 180 }, { peso: 180, altura: 170 }, { edad: 85 }, { edad: NaN }, { edad: -3 }, { genero: 'x' }, { movimiento: '' }]) assert.equal(C.calcularMetas({ ...sano, ...x }), null, JSON.stringify(x));
});
test('hábitos: con indicación médica no dicen qué comer ni beber', () => {
  const h = Z.habitosPara(Z.evaluarPerfil(con('enfermedad'))).map(x => x[0]); for (const x of ['agua', 'fruta', 'verdura', 'legumbre', 'mover']) assert.ok(!h.includes(x)); assert.ok(h.length >= 3);
  assert.equal(Z.avanceHabitos([], []), 0); assert.equal(Z.avanceHabitos([{ bloque: 'once' }, { bloque: 'once' }], ['calma']), .4); assert.equal(Z.avanceHabitos([], ['a', 'b', 'c', 'd', 'e', 'f']), 1);
});

/* ---------- Fechas y números ---------- */
test('fechas: futuras, imposibles y cambio de año', () => {
  assert.ok(C.calcularEdad('2030-01-01', new Date(2026, 11, 31)) < 0); for (const f of ['', '2008-02-31', '2008-13-01', '08-01-2008', '1800-01-01', null]) { assert.equal(C.fechaValida(f), false); assert.ok(Number.isNaN(C.calcularEdad(f))); }
  assert.equal(C.calcularEdad('2008-12-31', new Date(2026, 11, 30)), 17); assert.equal(C.calcularEdad('2008-12-31', new Date(2026, 11, 31)), 18); assert.equal(C.calcularEdad('2009-01-01', new Date(2026, 11, 31)), 17); assert.equal(C.calcularEdad('2009-01-01', new Date(2027, 0, 1)), 18);
  const p = { ...sano, presupuesto: 2, noche: 'ambas', semilla: 'a', dieta: {} }; const dia = f => Math.floor(Date.parse(f + 'T12:00:00Z') / 864e5);
  assert.equal(dia('2027-01-01') - dia('2026-12-31'), 1); assert.notEqual(K.menuDelDia(p, null, dia('2026-12-31'))[1].nombre, K.menuDelDia(p, null, dia('2027-01-01'))[1].nombre);
});
test('[B1] números con coma y punto; lo raro se rechaza', () => {
  assert.deepEqual(['2.100', '2100', ' 1.250 ', '350,5'].map(C.leerCalorias), [2100, 2100, 1250, 350.5]); assert.equal(C.leerNumero('62,5'), 62.5); assert.equal(C.leerNumero(' 62.5 '), 62.5); assert.equal(C.leerNumero('1.234,5'), 1234.5); for (const x of ['', '70abc', '-3', '1e3', 'Infinity', '1,2,3', null, undefined]) assert.ok(Number.isNaN(C.leerNumero(x)), String(x));
});

/* ---------- Alergias ---------- */
test('[C1] alergia al huevo con huevo habitual: manda la alergia', () => {
  const h = K.analizarHabitos({ desayuno: [DESAYUNO.indexOf('Huevos')], once: [ONCE.indexOf('Huevos')] }, { alergias: ['huevo'] });
  for (const g of ['mas', 'modera', 'vez', 'sumar']) assert.ok(!h[g].some(x => x.texto === 'Huevos'), g); assert.equal(h.conflicto.length, 1); assert.match(h.conflicto[0].consejo, /alergia/);
});
test('[C2] alergia a lácteos con queso habitual: ni queso ni consejos con lácteos', () => {
  const h = K.analizarHabitos({ desayuno: DESAYUNO.map((_, i) => i), once: ONCE.map((_, i) => i) }, { alergias: ['lacteo'] });
  assert.ok(h.conflicto.some(x => x.texto === 'Queso')); for (const g of ['mas', 'modera', 'vez', 'sumar']) for (const x of h[g]) assert.doesNotMatch(x.texto + x.consejo, /queso|quesillo|yogur|leche|ricotta/i);
});
test('[C1][C2] ningún consejo nombra algo restringido, con cualquier combinación', () => {
  const palabras = { huevo: /huevo/i, lacteo: /\bqueso|quesillo|yogur|\bleche|ricotta/i, pescado: /pescado|atún|jurel|salmón/i, mani: /maní/i, gluten: /\bpan\b|avena|marraqueta/i, carne: /pollo|pavo|carne|jamón|cecina/i, legumbre: /porotos|lentejas|garbanzos|hummus/i };
  const todo = Object.fromEntries(Object.entries(K.CUESTIONARIO).map(([b, l]) => [b, l.map((_, i) => i)])), ids = Object.keys(palabras);
  for (let n = 0; n < 2 ** ids.length; n++) { const x = ids.filter((_, i) => n >> i & 1), d = { alergias: x.filter(y => !['carne', 'legumbre'].includes(y)), preferencias: x.filter(y => ['carne', 'legumbre'].includes(y)) };
    for (const resp of [todo, {}]) { const h = K.analizarHabitos(resp, d); for (const g of ['mas', 'modera', 'vez', 'sumar']) for (const f of h[g]) for (const y of x) assert.doesNotMatch(f.texto + ' ' + f.consejo, palabras[y], `${x} → ${f.texto}: ${f.consejo}`); } }
});
test('[C3] los pasos de las recetas no nombran alérgenos que no estén en los ingredientes', () => {
  const re = { soya: /salsa de soya|soya|tofu/i, mani: /maní/i, nuez: /nuez|nueces|almendra/i, lacteo: /queso|yogur|\bleche\b|mantequilla(?! de maní)|crema de leche/i, gluten: /\bpan\b(?! pita)|avena|fideos|harina/i, pescado: /atún|jurel|salmón|merluza|reineta/i, marisco: /camar/i, sesamo: /sésamo|tahini/i, huevo: /huevo|yema/i };
  for (const [b, l] of Object.entries(K.IDEAS)) for (const [nombre, , al, tecnicas, servir] of l) {
    const items = Object.entries(al).map(([id, gramos]) => ({ id, gramos })), tiene = new Set(items.flatMap(i => K.ALIMENTOS[i.id].contiene)), texto = `${nombre} ${K.recetaDe({ tecnicas, servir, items }).map(x => `${x.titulo}. ${x.texto}`).join(' ')}`;
    for (const [id, r] of Object.entries(re)) if (!tiene.has(id)) assert.doesNotMatch(texto, r, `${b}: ${nombre} nombra ${id}`);
  }
});
test('[C4] cada ingrediente declara lo que contiene', () => {
  const debe = { tofu: 'soya', soya: 'soya', hummus: 'sesamo', camaron: 'marisco', mani: 'mani', almendras: 'nuez', nueces: 'nuez', avena: 'gluten', marraqueta: 'gluten', huevo: 'huevo', griego: 'lacteo', ricotta: 'lacteo', atun: 'pescado', posta: 'vacuno', cerdo: 'cerdo' };
  for (const [id, a] of Object.entries(debe)) { assert.ok(K.ALIMENTOS[id].contiene.includes(a), id); assert.equal(R.sugerible(K.ALIMENTOS[id], R.ALERGIAS.some(x => x[0] === a) ? { alergias: [a] } : { culturales: [a] }), false, id); }
  const validos = new Set([...R.ALERGIAS, ...R.CULTURALES, ...R.PREFERENCIAS].map(x => x[0]).concat('animal', 'miel')); for (const a of Object.values(K.ALIMENTOS)) for (const x of [...a.contiene, ...a.puede]) assert.ok(validos.has(x), `${a.id}: ${x}`);
});
test('[C5] un alimento con ingredientes desconocidos nunca se da por apto', () => {
  const l = leerProductos(readFileSync(new URL('../datos/productos-cl.txt', import.meta.url), 'utf8'));
  for (const [a] of R.ALERGIAS) for (const x of [...l.filter((_, i) => i % 40 === 0), { nombre: 'Guiso de la tía', propio: true }, { nombre: 'Algo raro' }, { nombre: 'Plátano', marca: 'X', cat: 'linea' }]) assert.notEqual(R.revisar(x, { alergias: [a] }).estado, 'sinconflicto', `${a}: ${x.nombre}`);
  for (const a of CATALOGO) assert.notEqual(R.revisar(a, { alergias: ['otra'] }).estado, 'sinconflicto');
  assert.doesNotMatch(readdirSync(new URL('../js/', import.meta.url)).map(f => readFileSync(new URL(`../js/${f}`, import.meta.url), 'utf8')).join(''), /es seguro para ti|apto para alérgicos|(?<!esté )libre de alérgenos\./i);
});
test('productos y platos conocidos con alérgenos evidentes se marcan', () => {
  for (const [q, a] of [['Omelette de queso', 'huevo'], ['Mayonesa', 'huevo'], ['Queso Chanco', 'lacteo'], ['Marraqueta', 'gluten'], ['Maní salado', 'mani'], ['Almendras', 'nuez'], ['Salsa de soya', 'soya'], ['Salsa de soya', 'gluten'], ['Camarones cocidos', 'marisco'], ['Atún al agua', 'pescado'], ['Hummus', 'sesamo'], ['Lomo a lo pobre', 'huevo'], ['Sahne-Nuss', 'nuez'], ['Cerveza lager', 'gluten']]) { const x = CATALOGO.find(y => y.nombre === q); assert.ok(x, q); assert.equal(R.revisar(x, { alergias: [a] }).estado, 'evitar', `${q} ${a}`); }
  assert.equal(R.revisar({ nombre: 'Galleta', cat: 'linea', alergenos: ['soya'] }, { alergias: ['soya'] }).estado, 'evitar'); assert.equal(R.revisar({ nombre: 'Leche sin lactosa' }, { alergias: ['lacteo'] }).estado, 'evitar');
  assert.equal(R.revisar(CATALOGO.find(a => a.nombre === 'Plátano'), { alergias: ['huevo'] }).estado, 'sinconflicto');
});
test('[M11] vegetariano, vegano y restricciones culturales', () => {
  for (const [d, no] of [[{ patron: 'vegetariano' }, ['carne', 'pescado', 'marisco']], [{ patron: 'vegano' }, ['carne', 'pescado', 'marisco', 'lacteo', 'huevo', 'miel']], [{ culturales: ['cerdo'] }, ['cerdo']], [{ culturales: ['halal'] }, ['cerdo', 'carne', 'alcohol']], [{ culturales: ['kosher'] }, ['cerdo', 'marisco', 'carne']]])
    for (const b of Object.keys(K.BLOQUES)) for (const x of K.ideasPosibles(b, 3, d)) for (const id of Object.keys(x[2])) for (const n of no) assert.ok(!K.ALIMENTOS[id].contiene.includes(n), `${JSON.stringify(d)} ${x[0]}`);
});
test('[M10] sin recetas compatibles se informa y no se rellena', () => {
  const p = { ...sano, presupuesto: 3, noche: 'ambas', semilla: 'a', dieta: { alergias: R.ALERGIAS.map(x => x[0]) } }, m = K.menuDelDia(p, C.calcularMetas(p), 20820);
  assert.equal(m.length, 5); assert.ok(m.every(c => c.vacio && !c.items.length)); assert.deepEqual(K.listaCompras(p, null, 20820), {});
});
test('800 perfiles al azar: las restricciones mandan en menú, compras, consejos y sustituciones', () => {
  const r = rng(11), al = R.ALERGIAS.map(x => x[0]), azar = (l, k) => l.filter(() => r() < k), elige = l => l[Math.floor(r() * l.length)];
  for (let n = 0; n < 800; n++) {
    const dieta = { alergias: azar(al, .12), intolerancias: azar(['lacteo', 'gluten'], .15), patron: elige(['', '', 'vegetariano', 'vegano']), culturales: azar(R.CULTURALES.map(x => x[0]), .1), preferencias: azar(R.PREFERENCIAS.map(x => x[0]), .1) };
    const p = { ...sano, edad: 14 + Math.floor(r() * 75), peso: 40 + r() * 90, altura: 145 + r() * 55, genero: elige(['hombre', 'mujer', 'otro']), objetivo: elige(Object.keys(C.OBJETIVOS)), salud: r() < .3 ? { estado: 'si', marcas: [elige(Z.SITUACIONES)[0]] } : sano.salud, presupuesto: elige([1, 2, 3]), noche: elige(['ambas', 'once', 'cena']), semilla: `s${n}`, dieta, habitos: Object.fromEntries(Object.entries(K.CUESTIONARIO).map(([b, l]) => [b, l.map((_, i) => i).filter(() => r() < .4)])) };
    const z = Z.evaluarPerfil(p), m = C.calcularMetas(p); if (z.modo === 'general') assert.equal(m, null);
    for (let d = 0; d < 3; d++) for (const c of K.menuDelDia(p, m, 20816 + n + d, { almuerzo: n % 3, once: n % 2 })) for (const i of c.items) assert.ok(R.sugerible(K.ALIMENTOS[i.id], dieta), `${JSON.stringify(dieta)} ${c.nombre}`);
    if (n % 8 === 0) for (const l of Object.values(K.listaCompras(p, m, 20816 + n))) for (const i of l) assert.ok(R.sugerible(K.ALIMENTOS[i.id], dieta));
    const h = K.analizarHabitos(p.habitos, dieta); for (const g of ['mas', 'modera', 'vez', 'sumar']) for (const x of h[g]) { const f = Object.values(K.CUESTIONARIO).flat().find(y => y[0] === x.texto); assert.equal(R.revisar({ contiene: f[3].split(' ').filter(Boolean), puede: f[4].split(' ').filter(Boolean) }, dieta).estado, 'sinconflicto', x.texto); }
  }
});

test('[A15] con pocas recetas posibles el menú sale al tiro, hoy y en años', () => {
  for (const dieta of [{ alergias: ['gluten'] }, { patron: 'vegano', alergias: ['mani'] }, { alergias: ['soya', 'huevo'] }]) for (const dia of [20818, 20900, 21163, 21164, 24000]) {
    const p = { ...sano, presupuesto: 1, noche: 'ambas', semilla: `v${dia}`, dieta }, t = performance.now(); K.listaCompras(p, null, dia); assert.ok(performance.now() - t < 1500, `${JSON.stringify(dieta)} ${dia}: ${Math.round(performance.now() - t)} ms`);
  }
});

/* ---------- Base de alimentos ---------- */
test('[M3][M5] cada alimento dice su unidad y de dónde sale', () => {
  assert.ok(!K.EN_ML.includes('aceite'));
  for (const a of CATALOGO) { const x = procedencia(a); assert.ok(x.fuente && x.texto && ['100 g', '100 ml'].includes(x.unidad) && C.fechaValida(x.revisado) && x.preparacion, a.nombre); assert.equal(x.estado, a.etiqueta ? 'etiqueta' : 'sinverificar'); assert.ok(coherente(a), a.nombre); }
  assert.equal(procedencia({ nombre: 'x', cat: 'linea', kcal: 1, p: 0, c: 0, g: 0 }).estado, 'voluntarios'); assert.match(procedencia({ nombre: 'x', cat: 'linea', kcal: 400, p: 1, c: 1, g: 1 }).texto, /no calza/);
});
test('[M4] las compras cuentan cáscaras y cuescos', () => { for (const id of ['platano', 'naranja', 'palta', 'choclo']) assert.ok(K.ALIMENTOS[id].factor > 1.2, id); });
test('[M9] las aves se cocinan por temperatura, no por color', () => {
  const t = readFileSync(new URL('../js/recetas.js', import.meta.url), 'utf8'); assert.doesNotMatch(t, /jugo (sale|debe salir) transparente|no (quede|puede quedar) rosado/); assert.match(t, /74 °C/);
});

/* ---------- Entrenamiento ---------- */
test('sin equipo: solo ejercicios con el cuerpo, y 15 minutos son 15 minutos', () => {
  for (const experiencia of ['nada', 'algo', 'mucho']) for (const s of X.armarRutina({ ...sano, equipo: [], experiencia, minutos: 15 })) { assert.ok(s.ejercicios.every(e => !e.equipo.length)); assert.ok(X.duracionSesion(s.ejercicios, s.descanso, s.calentar) <= 900); }
});
test('[A11] los ejercicios por lado cuentan doble', () => { const e = id => X.EJERCICIOS.find(x => x.id === id); assert.ok(e('zancada').unilateral && e('remo-man').unilateral && e('bicho').unilateral && !e('sentadilla').unilateral); assert.ok(X.segundosSerie(e('zancada')) > X.segundosSerie({ ...e('zancada'), unilateral: false }) * 1.9); });
test('[A12] nunca aparece un ejercicio que cargue una zona marcada', () => {
  const zonas = Z.ZONAS_CUIDADO.map(x => x[0]);
  for (let n = 0; n < 2 ** zonas.length; n++) { const cuidados = zonas.filter((_, i) => n >> i & 1); for (const casa of [{ lugar: 'gym' }, { lugar: 'casa', equipo: ['mancuernas', 'banda'] }]) { const p = { ...sano, ...casa, cuidados }; for (const s of X.armarRutina(p)) for (const e of s.ejercicios || []) assert.ok(!e.carga.some(z => cuidados.includes(z)), `${cuidados} ${e.id}`); for (const e of X.alternativas(p, 'flexiones', { rutina: 'normal' })) assert.ok(!e.carga.some(z => cuidados.includes(z))); } }
  assert.deepEqual(X.armarRutina(sano, undefined, Z.evaluarPerfil({ ...sano, cuidados: ['medico'] })), []);
});
test('[A13] quitar todos los ejercicios no rompe la app', () => { const r = X.armarRutina({ ...sano, vetados: X.EJERCICIOS.map(e => e.id) }); assert.ok(r.every(s => s.suave && s.vacio)); });
test('rutina suave: sin pesas y con pocas series', () => { for (const s of X.armarRutina({ ...sano, lugar: 'gym', experiencia: 'mucho' }, undefined, { rutina: 'suave' })) for (const e of s.ejercicios || []) assert.ok(e.series <= 2 && !e.tecnico && !e.equipo.includes('barra') && !e.equipo.includes('mancuernas')); });
test('cambiar un ejercicio se respeta mientras se pueda hacer', () => {
  const p = { ...sano, lugar: 'gym' }, e = X.armarRutina(p)[0].ejercicios[0], otro = X.alternativas(p, e.id, { rutina: 'normal' })[0], ids = q => X.armarRutina(q)[0].ejercicios.map(x => x.id);
  assert.ok(ids({ ...p, cambios: { [e.id]: otro.id } }).includes(otro.id)); assert.ok(!ids({ ...p, cambios: { [e.id]: otro.id }, vetados: [otro.id] }).includes(otro.id));
});
test('la carga nunca sube sola: solo se informa', () => {
  const e = { id: 'curl', reps: '8-12' }, h = r => ({ '2026-12-01': { curl: [{ ok: true, kg: 10, reps: r }, { ok: true, kg: 10, reps: 12 }] } });
  assert.equal(X.llegoAlTope(e, X.ultimaVez(h(12), 'curl', '2026-12-31')), true); assert.equal(X.llegoAlTope(e, X.ultimaVez(h(9), 'curl', '2026-12-31')), false); assert.equal(X.ultimaVez(h(12), 'curl', '2026-12-01'), null); assert.ok(X.EJERCICIOS.every(x => x.revisado === false));
});
