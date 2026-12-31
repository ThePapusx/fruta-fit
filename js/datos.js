// Datos guardados en el teléfono: cargarlos, pasarlos de versiones anteriores, respaldarlos y borrarlos.
import { fechaValida, OBJETIVOS } from './calculos.js';
import { SITUACIONES, LIMITES_EJERCICIO } from './seguridad.js';
import { dietaDesde } from './restricciones.js';
import { EJERCICIOS, EQUIPOS, ESTACIONES, MINUTOS, DESCANSOS } from './ejercicios.js';
import { BLOQUES } from './comidas.js';

export const LLAVE = 'frutafit', VERSION = 4, MAX_RESPALDO = 5_000_000;
export const nuevo = () => ({ version: VERSION, perfil: null, borrador: { habitos: {} }, paso: 0, registros: {}, pesos: [], medidas: [], habitosDia: {}, hechos: {}, series: {}, entrenos: {}, propios: [], recientes: [], favoritos: [], otras: {}, voz: true, nombreVoz: '' });

/* ---------- Piezas para revisar datos ---------- */
const objeto = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, arreglo = x => Array.isArray(x) ? x : [];
const texto = (x, max) => typeof x === 'string' ? x.slice(0, max) : '', entre = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b;
const uno = (x, lista, si) => lista.includes(x) ? x : si, varios = (x, lista) => [...new Set(arreglo(x).filter(y => lista.includes(y)))];
const icono = x => { const t = texto(x, 12); return t && !/[<>&"'\w]/.test(t) ? t : '🍽️'; };
const IDS = EJERCICIOS.map(e => e.id), MEDIDAS = ['cintura', 'cadera', 'pecho', 'brazo', 'muslo'];
export const NOMBRES_MEDIDAS = { cintura: 'Cintura', cadera: 'Cadera', pecho: 'Pecho', brazo: 'Brazo', muslo: 'Muslo' };

function perfilLimpio(p, completo = true) {
  p = objeto(p); if (completo && !fechaValida(p.nacimiento)) return null;
  const r = { nombre: texto(p.nombre, 30), nacimiento: fechaValida(p.nacimiento) ? p.nacimiento : '', habitos: {} };
  if (entre(p.peso, 30, 250)) r.peso = p.peso; if (entre(p.altura, 120, 220)) r.altura = p.altura;
  for (const [k, l] of [['genero', ['hombre', 'mujer', 'otro']], ['movimiento', ['sentado', 'medio', 'activo']], ['objetivo', Object.keys(OBJETIVOS)], ['noche', ['ambas', 'once', 'cena']], ['presupuesto', [1, 2, 3]], ['lugar', ['gym', 'casa']], ['experiencia', ['nada', 'algo', 'mucho']], ['minutos', MINUTOS], ['descanso', DESCANSOS]]) if (l.includes(p[k])) r[k] = p[k];
  if (entre(p.metaPropia?.kcal, 1200, 4500) && entre(p.metaPropia?.p, 20, 400)) r.metaPropia = { kcal: p.metaPropia.kcal, p: p.metaPropia.p };
  if (typeof p.ejercicio === 'boolean') r.ejercicio = p.ejercicio; r.sinNumeros = p.sinNumeros === true;
  // Salud. La pregunta antigua juntaba todo en un sí o no: no alcanza, así que queda pendiente de responder.
  const s = objeto(p.salud), ids = SITUACIONES.map(x => x[0]);
  if (['ninguna', 'si', 'reservado'].includes(s.estado)) r.salud = { estado: s.estado, marcas: s.estado === 'si' ? [...new Set(arreglo(s.marcas).map(x => ids.includes(x) ? x : 'enfermedad'))] : [] };
  r.dieta = dietaDesde(p); if (p.revisarDieta === true || (!p.dieta && arreglo(p.evita).length)) r.revisarDieta = true;
  for (const b of Object.keys(BLOQUES)) if (arreglo(p.habitos?.[b]).length) r.habitos[b] = [...new Set(p.habitos[b].filter(x => Number.isInteger(x) && x >= 0 && x < 40))];
  r.dias = varios(p.dias, [0, 1, 2, 3, 4, 5, 6]); r.cuidados = varios(p.cuidados, LIMITES_EJERCICIO.map(x => x[0])); r.vetados = varios(p.vetados, IDS);
  r.cambios = Object.fromEntries(Object.entries(objeto(p.cambios)).filter(([a, b]) => IDS.includes(a) && IDS.includes(b)));
  if (Array.isArray(p.equipo)) r.equipo = varios(p.equipo, EQUIPOS.map(x => x[0])); if (Array.isArray(p.estaciones)) r.estaciones = varios(p.estaciones, ESTACIONES.map(x => x[0]));
  if (p.mancuernas === true) r.mancuernas = true; if (texto(p.otroEquipo, 200)) r.otroEquipo = texto(p.otroEquipo, 200);
  if (texto(p.semilla, 12)) r.semilla = texto(p.semilla, 12).replace(/[^\w-]/g, ''); for (const k of ['rutinaDesde', 'desde']) if (fechaValida(p[k])) r[k] = p[k];
  // El ajuste automático está apagado. El valor anterior se conserva, pero ya no se usa.
  if (entre(p.ajuste, -500, 500)) r.ajuste = p.ajuste; return r;
}
// Un dato que falta queda como null. Nunca se convierte en cero.
function comida(x, i) {
  x = objeto(x); if (!texto(x.nombre, 80)) return null; const n = (v, max) => entre(v, 0, max) ? v : null;
  const r = { id: texto(x.id, 40).replace(/[^\w-]/g, '') || `r-${i}`, bloque: uno(x.bloque, Object.keys(BLOQUES), 'extra'), nombre: texto(x.nombre, 80), icono: icono(x.icono), kcal: n(x.kcal, 20000), p: n(x.p, 3000), c: n(x.c, 3000), g: n(x.g, 3000) };
  if (entre(x.gramos, 0, 10000)) r.gramos = x.gramos; if (x.ml === true) r.ml = true; if (texto(x.origen, 12)) r.origen = texto(x.origen, 12); return r;
}
function propio(a) {
  a = objeto(a); if (!texto(a.nombre, 90) || !/^[\w-]{1,60}$/.test(a.id || '') || !entre(a.kcal, 0, 905) || !['p', 'c', 'g'].every(k => entre(a[k], 0, 105)) || !entre(a.porcion, 1, 3000)) return null;
  const r = { id: a.id, nombre: texto(a.nombre, 90), kcal: a.kcal, p: a.p, c: a.c, g: a.g, porcion: a.porcion, medida: texto(a.medida, 40) || '1 porción', icono: icono(a.icono), cat: uno(a.cat, ['propio', 'linea'], 'propio') };
  for (const k of ['marca', 'envase', 'codigo']) if (texto(a[k], 60)) r[k] = texto(a[k], 60); for (const k of ['propio', 'ml', 'aprox', 'chile']) if (a[k] === true) r[k] = true;
  for (const k of ['alergenos', 'trazas']) if (arreglo(a[k]).length) r[k] = a[k].filter(x => /^[a-z]{2,12}$/.test(x)).slice(0, 15); return r;
}
const porFecha = (x, f) => Object.fromEntries(Object.entries(objeto(x)).filter(([k]) => fechaValida(k)).map(([k, v]) => [k, f(v)]));

// Devuelve los datos limpios y cuántos registros no se pudieron usar.
export function sanear(d) {
  d = objeto(d); const r = nuevo(); let perdidos = 0; const filtra = (l, f) => { const x = arreglo(l), y = x.map(f).filter(Boolean); perdidos += x.length - y.length; return y; };
  r.perfil = d.perfil ? perfilLimpio(d.perfil) : null; if (d.perfil && !r.perfil) perdidos++;
  r.borrador = perfilLimpio(d.borrador, false); r.paso = entre(d.paso, 0, 30) ? Math.floor(d.paso) : 0;
  r.registros = porFecha(d.registros, l => filtra(l, comida)); perdidos += Object.keys(objeto(d.registros)).length - Object.keys(r.registros).length;
  r.pesos = filtra(d.pesos, x => fechaValida(x?.fecha) && entre(x.kg, 20, 400) ? { fecha: x.fecha, kg: x.kg } : null);
  r.medidas = filtra(d.medidas, x => { const m = { fecha: x?.fecha }; for (const k of MEDIDAS) if (entre(x?.[k], 10, 300)) m[k] = x[k]; return fechaValida(m.fecha) && Object.keys(m).length > 1 ? m : null; });
  r.habitosDia = porFecha(d.habitosDia, l => [...new Set(arreglo(l).filter(x => /^[a-z]{2,12}$/.test(x)))]);
  r.hechos = porFecha(d.hechos, l => varios(l, IDS)); const ejs = f => v => Object.fromEntries(Object.entries(objeto(v)).filter(([k]) => IDS.includes(k)).map(([k, s]) => [k, arreglo(s).slice(0, 12).map(f)]));
  r.series = porFecha(d.series, ejs(Boolean));
  r.entrenos = porFecha(d.entrenos, ejs(s => ({ ok: s?.ok === true, ...(entre(s?.kg, 0, 1000) ? { kg: s.kg } : {}), ...(entre(s?.reps, 0, 1000) ? { reps: s.reps } : {}) })));
  // Las series marcadas en versiones anteriores pasan al historial, sin peso ni repeticiones porque no se conocen.
  for (const [f, v] of Object.entries(r.series)) for (const [id, s] of Object.entries(v)) if (s.some(Boolean)) ((r.entrenos[f] ||= {})[id]) ||= s.map(ok => ({ ok }));
  for (const [f, l] of Object.entries(r.hechos)) for (const id of l) ((r.entrenos[f] ||= {})[id]) ||= [{ ok: true }];
  r.propios = filtra(arreglo(d.propios).slice(0, 500), propio); r.recientes = arreglo(d.recientes).filter(x => /^[\w-]{1,80}$/.test(x)).slice(0, 20);
  r.favoritos = filtra(arreglo(d.favoritos).slice(0, 100), (x, i) => { const items = arreglo(x?.items).map(comida).filter(Boolean); return items.length ? { id: `f-${i}-${items.length}`, nombre: texto(x.nombre, 60) || items[0].nombre, items } : null; });
  r.otras = porFecha(d.otras, v => Object.fromEntries(Object.entries(objeto(v)).filter(([k, n]) => k in BLOQUES && entre(n, 0, 1000)))); r.voz = d.voz !== false; r.nombreVoz = texto(d.nombreVoz, 80);
  return { datos: r, perdidos };
}

/* ---------- Cargar y borrar ---------- */
// Si lo guardado está dañado, se deja una copia intacta antes de partir de nuevo: así nunca se borra en silencio.
export function cargar(almacen) {
  let crudo = null; try { crudo = almacen.getItem(LLAVE); } catch { return { datos: nuevo(), aviso: 'sinalmacen' }; }
  if (!crudo) return { datos: nuevo() };
  const copiar = () => { try { if (!almacen.getItem(`${LLAVE}-copia`)) almacen.setItem(`${LLAVE}-copia`, sinClave(crudo)); } catch { /* sin espacio */ } };
  let d; try { d = JSON.parse(crudo); if (!d || typeof d !== 'object' || Array.isArray(d)) throw 0; } catch { copiar(); return { datos: nuevo(), aviso: 'danado' }; }
  const { datos, perdidos } = sanear(d), vieja = d.version !== VERSION; if (vieja || perdidos) copiar();
  return { datos, aviso: perdidos ? 'incompleto' : vieja && datos.perfil ? 'migrado' : undefined, teniaClave: !!d.clave };
}
// Las claves de Google ya no se guardan en el teléfono, tampoco en las copias.
const sinClave = crudo => crudo.replace(/"clave"\s*:\s*"(?:[^"\\]|\\.)*"/g, '"clave":""');
export function borrarTodo(almacen) { for (const k of Object.keys(almacen).filter(k => k === LLAVE || k.startsWith(`${LLAVE}-`))) almacen.removeItem(k); }

/* ---------- Respaldos ---------- */
export const crearRespaldo = (S, fecha) => JSON.stringify({ app: 'fruta-fit', creado: fecha, ...S, borrador: undefined, paso: undefined });
export function leerRespaldo(t) {
  if (typeof t !== 'string' || t.length > MAX_RESPALDO) throw new Error('Ese archivo es demasiado grande para ser un respaldo de Fruta Fit.');
  let d; try { d = JSON.parse(t); } catch { throw new Error('Ese archivo está dañado o no es un respaldo de Fruta Fit. Tus datos actuales siguen igual.'); }
  if (!d || typeof d !== 'object' || !d.perfil || !d.registros || !Array.isArray(d.pesos)) throw new Error('Ese archivo no es un respaldo de Fruta Fit. Tus datos actuales siguen igual.');
  if (d.version > VERSION) throw new Error('Ese respaldo es de una versión más nueva de la app. Actualízala e intenta otra vez.');
  const r = sanear(d); if (!r.datos.perfil) throw new Error('Al respaldo le faltan datos del perfil. Tus datos actuales siguen igual.'); r.datos.borrador = structuredClone(r.datos.perfil); return r;
}
