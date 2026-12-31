// Cálculos de energía y macros. Sin pantallas: solo matemáticas, fáciles de probar.
// Todo es una estimación para adultos sanos. Qué respalda cada número: EVIDENCIA_CIENTIFICA.md
// (*) = decisión de la app, pendiente de revisión profesional.
import { evaluarPerfil, LIMITE_BAJAR, LIMITE_CAMBIO } from './seguridad.js';

export const redondear = (n, a = 10) => Math.round(n / a) * a;

// Lee un número escrito a mano, con coma o punto. Si hay algo raro devuelve NaN en vez de adivinar.
export function leerNumero(v) {
  let t = String(v ?? '').trim(); if (!/^\d{1,3}(\.\d{3})+,\d+$|^\d+([.,]\d+)?$/.test(t)) return NaN;
  if (t.includes('.') && t.includes(',')) t = t.replace(/\./g, '');
  return Number(t.replace(',', '.'));
}

// Para calorías: en Chile "2.100" es dos mil cien.
export const leerCalorias = v => leerNumero(/^\s*\d{1,3}(\.\d{3})+\s*$/.test(v) ? v.replace(/\./g, '') : v);

// Lee AAAA-MM-DD. Rechaza fechas que no existen, como el 31 de febrero.
export function fechaValida(f) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(f || ''); if (!m) return false;
  const [a, b, c] = m.slice(1).map(Number), d = new Date(Date.UTC(a, b - 1, c));
  return a >= 1900 && d.getUTCMonth() === b - 1 && d.getUTCDate() === c;
}
export function calcularEdad(nacimiento, hoy = new Date()) {
  if (!fechaValida(nacimiento)) return NaN;
  const [a, m, d] = nacimiento.split('-').map(Number);
  let edad = hoy.getFullYear() - a;
  if (hoy.getMonth() + 1 < m || (hoy.getMonth() + 1 === m && hoy.getDate() < d)) edad--;
  return edad;
}

export const calcularIMC = (peso, altura) => peso / (altura / 100) ** 2;

// Gasto en reposo en adultos: Mifflin-St Jeor (1990). Aquí solo sirve como control de coherencia.
export function gastoReposo({ peso, altura, edad, genero }) {
  const ajuste = { hombre: 5, mujer: -161, otro: -78 }[genero];
  return 10 * peso + 6.25 * altura - 5 * edad + ajuste;
}

// Requerimiento estimado de energía (EER) en adultos: National Academies, 2023.
// Orden: constante, edad, altura (cm), peso (kg). Niveles: inactivo, poco activo, activo.
const EER = {
  hombre: [[753.07, 10.83, 6.5, 14.1], [581.47, 10.83, 8.3, 14.94], [1004.82, 10.83, 6.52, 15.91]],
  mujer: [[584.9, 7.01, 5.72, 11.71], [575.77, 7.01, 6.6, 12.14], [710.25, 7.01, 6.54, 12.34]],
};
// Pasar de "cómo es tu día" a un nivel es una aproximación de la app (*): el propio informe dice que no existe
// una herramienta confiable para clasificar a una persona. El nivel "muy activo" nunca se asigna solo.
// Entrenar fuerza unos días NO sube de nivel: "poco activo" equivale a caminar además 60 a 80 minutos todos los días.
export const nivelActividad = movimiento => ({ sentado: 0, medio: 1, activo: 2 })[movimiento];
export function energiaMantenimiento(p) {
  const n = nivelActividad(p.movimiento);
  const f = ([k, e, a, w]) => k - e * p.edad + a * p.altura + w * p.peso;
  return p.genero === 'otro' ? (f(EER.hombre[n]) + f(EER.mujer[n])) / 2 : f(EER[p.genero][n]);
}

// factor: cuánto cambia la energía (*), siempre dentro de los límites de seguridad.js. prot: gramos por kg cuando se entrena fuerza.
export const OBJETIVOS = {
  recomposicion: { nombre: 'Recomposición: bajar grasa y ganar músculo', desc: 'Menos comida, más proteína y entrenamiento de fuerza.', factor: .8, prot: 1.7, corto: 'bajar grasa y ganar músculo' },
  mantener: { nombre: 'Mantenerme y comer mejor', desc: 'La energía que se estima para tu día.', factor: 1, prot: 1.2 },
  musculo: { nombre: 'Ganar músculo', desc: 'Algo más de comida y proteína. Necesita entrenamiento de fuerza.', factor: 1.08, prot: 1.6 },
  definir: { nombre: 'Ganar músculo sin cambiar mi peso', desc: 'La misma energía, con más proteína y entrenamiento.', factor: 1, prot: 1.6 },
  subir: { nombre: 'Subir un poco de peso', desc: 'Un aumento suave, sin comer a la fuerza.', factor: 1.05, prot: 1.4 },
  relleno: { nombre: 'Subir de peso de a poco', desc: 'Un poco más de comida, de forma pareja.', factor: 1.1, prot: 1.6 },
  bajar: { nombre: 'Bajar de peso', desc: 'Una reducción moderada, sin apuro.', factor: .8, prot: 1.6 },
};

// Qué objetivos se ofrecen. El IMC solo se usa para no ofrecer "bajar" donde no corresponde: no describe la salud de nadie.
export function opcionesObjetivo(p) {
  if (!evaluarPerfil(p).metas) return [];
  const imc = calcularIMC(p.peso, p.altura);
  if (imc < 18.5) return ['mantener', 'subir', 'relleno', 'musculo'];
  if (imc < 22) return ['mantener', 'musculo', 'definir', 'subir', 'relleno'];
  return imc < 25 ? ['recomposicion', 'definir', 'musculo', 'mantener', 'subir', 'relleno'] : ['recomposicion', 'bajar', 'definir', 'musculo', 'mantener'];
}

// Hasta dónde puede llegar una meta escrita por la persona (por ejemplo, la que le dio su nutricionista).
export function limitesPropios(p) {
  const imc = calcularIMC(p.peso, p.altura), gasto = energiaMantenimiento(p), base = pesoProteina(p), piso = p.genero === 'mujer' ? 1200 : 1500;
  const min = imc >= LIMITE_BAJAR.imc ? Math.max(piso, gastoReposo(p)) : gasto * (1 - LIMITE_CAMBIO.parte);
  return { min: Math.ceil(min / 10) * 10, max: Math.min(4500, redondear(gasto * 1.25)), pMin: Math.ceil(base * .8), pMax: Math.floor(base * 2.2) };
}
export function metaPropiaValida(p, m) {
  if (!m || !Number.isFinite(m.kcal) || !Number.isFinite(m.p)) return false; const l = limitesPropios(p);
  return m.kcal >= l.min && m.kcal <= l.max && m.p >= l.pMin && m.p <= l.pMax && m.p * 4 <= m.kcal * .4;
}
// Los estudios usan el peso real. Con IMC sobre 30 se deja en ese punto, para no exagerar (*).
const pesoProteina = p => Math.min(p.peso, 30 * (p.altura / 100) ** 2);

// Devuelve null cuando la app no debe calcular una meta. Quien la usa tiene que manejar ese caso.
export function calcularMetas(p) {
  if (!evaluarPerfil(p).metas) return null;
  // Un objetivo guardado que ya no corresponde se trata como mantener.
  const id = opcionesObjetivo(p).includes(p.objetivo) ? p.objetivo : 'mantener', obj = OBJETIVOS[id], reposo = gastoReposo(p);
  const mantenimiento = energiaMantenimiento(p), l = obj.factor < 1 && calcularIMC(p.peso, p.altura) >= LIMITE_BAJAR.imc ? LIMITE_BAJAR : LIMITE_CAMBIO, tope = Math.min(mantenimiento * l.parte, l.kcal);
  const cambio = Math.max(-tope, Math.min(tope, mantenimiento * (obj.factor - 1))), entrena = p.ejercicio !== false && p.dias?.length;
  // Nunca queda cerca del reposo: ahí se rebaja menos.
  const estimada = redondear(Math.max(mantenimiento + cambio, Math.min(mantenimiento, reposo * 1.1))), propia = metaPropiaValida(p, p.metaPropia);
  const kcal = propia ? Math.round(p.metaPropia.kcal) : estimada;
  // Control de coherencia (*). Si algo no calza, no se muestra ninguna meta.
  if (!(kcal >= 1200 && kcal <= 4500) || estimada < reposo) return null;
  const protEstimada = Math.round(Math.min(pesoProteina(p) * (entrena ? obj.prot : Math.min(obj.prot, 1.2)), kcal * .35 / 4)), pr = propia ? Math.round(p.metaPropia.p) : protEstimada;
  const g = Math.round(kcal * .28 / 9), c = Math.round((kcal - pr * 4 - g * 9) / 4);
  return { kcal, p: pr, c, g, mantenimiento: redondear(mantenimiento), cambio: kcal - redondear(mantenimiento), objetivo: id, propia, estimada, protEstimada };
}

export const sumar = lista => lista.reduce((t, x) => {
  for (const k of ['kcal', 'p', 'c', 'g']) t[k] += +x[k] || 0;
  return t;
}, { kcal: 0, p: 0, c: 0, g: 0 });
