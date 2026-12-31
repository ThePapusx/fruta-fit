// Datos ficticios y arranque común de las pruebas de interfaz.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { abrirNavegador, programa, servir } from './navegador.mjs';
export { assert, test };
const f = new Date(), dos = n => String(n).padStart(2, '0'); export const HOY = `${f.getFullYear()}-${dos(f.getMonth() + 1)}-${dos(f.getDate())}`;
export const adulto = (mas = {}, extra = {}) => ({ version: 4, perfil: { nombre: 'Prueba', nacimiento: '1996-05-04', peso: 70, altura: 175, genero: 'hombre', movimiento: 'medio', objetivo: 'mantener', salud: { estado: 'ninguna', marcas: [] }, dieta: { alergias: [], intolerancias: [], patron: '', culturales: [], preferencias: [] }, habitos: {}, noche: 'ambas', presupuesto: 2, ejercicio: true, lugar: 'casa', equipo: ['mancuernas'], cuidados: [], experiencia: 'nada', dias: [0, 2, 4, f.getDay()], minutos: 40, vetados: [], cambios: {}, semilla: 'prueba', rutinaDesde: HOY, ...mas }, registros: {}, pesos: [], ...extra });
export const con = (...marcas) => ({ salud: { estado: 'si', marcas } });
// Abre un navegador por archivo. Cada prueba usa una página con datos limpios y no puede dejar errores en la consola.
export function preparar(cambios) {
  const x = {}; before(async () => { if (!programa) throw new Error('No encontré Edge ni Chrome. Indica la ruta en la variable NAVEGADOR.'); x.s = await servir(cambios); x.n = await abrirNavegador(); }); after(async () => { await x.n?.cerrar(); x.s?.cerrar(); });
  return (nombre, datos, f) => test(nombre, { timeout: 45000 }, async () => { const p = await x.n.pagina(); p.url = x.s.url; try { await p.conDatos(x.s.url, datos); await f(p); assert.deepEqual(p.errores, [], 'errores en la consola'); const fuera = p.pedidos.filter(u => !u.startsWith(x.s.url) && !/^(data|blob|about):/.test(u) && !p.permitidos?.some(z => u.startsWith(z))); assert.deepEqual(fuera, [], 'conexiones que nadie pidió'); } finally { await p.cerrar(); } });
}
export const tab = t => `css:[data-tab=${t}]`;
// Cifras de energía, peso o nutrientes a la vista. Nombrar la proteína en un consejo no cuenta.
export const NUMEROS = /\bkcal\b|calor[ií]as|\d\s*kg\b|\d g de (prote|carbo|gras)/i;
