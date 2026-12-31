// Resúmenes para mirar hacia atrás. Solo cuentan lo que hubo: no hay notas, rachas ni comparaciones.
import { sumar } from './calculos.js';
const sumaDias = (f, n) => new Date(Date.parse(f + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
export const ultimosDias = (hoy, n = 7) => Array.from({ length: n }, (_, i) => sumaDias(hoy, i - n + 1));

export function resumenSemana(S, hoy) {
  const dias = ultimosDias(hoy), conComida = dias.filter(f => S.registros[f]?.length), momentos = conComida.reduce((n, f) => n + new Set(S.registros[f].map(x => x.bloque)).size, 0);
  const habitos = {}; for (const f of dias) for (const h of S.habitosDia[f] || []) habitos[h] = (habitos[h] || 0) + 1;
  const entrenos = dias.map(f => Object.values(S.entrenos[f] || {}).flat().filter(s => s.ok).length), kcal = conComida.map(f => sumar(S.registros[f]).kcal), prot = conComida.map(f => sumar(S.registros[f]).p);
  const prom = l => l.length ? Math.round(l.reduce((a, b) => a + b, 0) / l.length) : null;
  return { dias, diasConComida: conComida.length, momentos, habitos, diasEntreno: entrenos.filter(Boolean).length, series: entrenos.reduce((a, b) => a + b, 0), kcal: prom(kcal), proteina: prom(prot) };
}
export function fraseSemana(r) {
  if (!r.diasConComida && !r.diasEntreno && !Object.keys(r.habitos).length) return 'Esta semana está en blanco, y no pasa nada. Puedes partir cuando quieras.';
  const x = []; if (r.momentos) x.push(`${r.momentos} ${r.momentos === 1 ? 'comida anotada' : 'comidas anotadas'}`); if (r.series) x.push(`${r.series} series en ${r.diasEntreno} ${r.diasEntreno === 1 ? 'día' : 'días'}`);
  const h = Object.values(r.habitos).reduce((a, b) => a + b, 0); if (h) x.push(`${h} ${h === 1 ? 'hábito' : 'hábitos'}`); return `En los últimos 7 días: ${x.join(', ')}.`;
}
// Entrenamientos, del más nuevo al más antiguo.
export const historial = (entrenos, max = 30) => Object.keys(entrenos).sort().reverse().map(fecha => ({ fecha, ejercicios: Object.entries(entrenos[fecha]).map(([id, s]) => ({ id, series: s.filter(x => x.ok) })).filter(e => e.series.length) })).filter(x => x.ejercicios.length).slice(0, max);
// Comidas anteriores del mismo momento, sin repetir, para anotarlas otra vez.
export function comidasAnteriores(registros, bloque, hoy, max = 5) {
  const vistas = new Set(), r = [];
  for (const f of Object.keys(registros).filter(f => f < hoy).sort().reverse()) {
    const items = registros[f].filter(x => x.bloque === bloque), k = items.map(x => `${x.nombre}|${x.gramos || ''}`).sort().join(';');
    if (items.length && !vistas.has(k)) { vistas.add(k); r.push({ fecha: f, items }); if (r.length >= max) break; }
  }
  return r;
}
