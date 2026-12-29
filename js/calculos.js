// Cálculos de energía y macros. Sin pantallas: solo matemáticas, fáciles de probar.

export const redondear = (n, a = 10) => Math.round(n / a) * a;

export function calcularEdad(nacimiento, hoy = new Date()) {
  const [a, m, d] = nacimiento.split('-').map(Number);
  let edad = hoy.getFullYear() - a;
  if (hoy.getMonth() + 1 < m || (hoy.getMonth() + 1 === m && hoy.getDate() < d)) edad--;
  return edad;
}

export const calcularIMC = (peso, altura) => peso / (altura / 100) ** 2;

// Gasto en reposo en adultos: Mifflin-St Jeor (1990).
// Si la persona prefiere no indicar hombre o mujer, se usa el punto medio.
export function gastoReposo({ peso, altura, edad, genero }) {
  const ajuste = { hombre: 5, mujer: -161, otro: -78 }[genero];
  return 10 * peso + 6.25 * altura - 5 * edad + ajuste;
}

// Factor de actividad aproximado: movimiento diario + días de entrenamiento.
export function factorActividad(movimiento, dias = 0) {
  const base = { sentado: 1.2, medio: 1.375, activo: 1.55 }[movimiento];
  return Math.min(1.9, base + dias * 0.04);
}

// De 14 a 18 años se usan las ecuaciones del Institute of Medicine (EER),
// que ya incluyen la energía para crecer.
function energiaAdolescente({ peso, altura, edad, genero }, factor) {
  const nivel = factor < 1.4 ? 0 : factor < 1.6 ? 1 : factor < 1.9 ? 2 : 3;
  const m = altura / 100;
  const hombre = 88.5 - 61.9 * edad + [1, 1.13, 1.26, 1.42][nivel] * (26.7 * peso + 903 * m) + 25;
  const mujer = 135.3 - 30.8 * edad + [1, 1.16, 1.31, 1.56][nivel] * (10 * peso + 934 * m) + 25;
  return genero === 'hombre' ? hombre : genero === 'mujer' ? mujer : (hombre + mujer) / 2;
}

export function energiaMantenimiento(p) {
  const factor = factorActividad(p.movimiento, p.dias?.length || 0);
  return p.edad < 18 ? energiaAdolescente(p, factor) : gastoReposo(p) * factor;
}

// factor: cuánto cambia la energía. prot: gramos por kg. ritmo: % del peso por semana.
export const OBJETIVOS = {
  subir: { nombre: 'Subir un poco de peso', desc: 'Un aumento suave, sin comer a la fuerza.', factor: 1.08, prot: 1.4, ritmo: [0.1, 0.35] },
  relleno: { nombre: 'Dejar de verme tan flaco', desc: 'Ganar peso de forma pareja y notar más cuerpo.', factor: 1.15, prot: 1.6, ritmo: [0.25, 0.5] },
  musculo: { nombre: 'Ganar músculo', desc: 'Más proteína y algo más de comida. Necesita entrenamiento de fuerza.', factor: 1.12, prot: 1.8, ritmo: [0.15, 0.5] },
  mantener: { nombre: 'Mantenerme y comer mejor', desc: 'La energía justa para sentirte bien.', factor: 1, prot: 1.2, ritmo: [-0.2, 0.2] },
  definir: { nombre: 'Verme más firme', desc: 'Mismo peso, más fuerza y más proteína. Funciona con entrenamiento.', factor: 1, prot: 1.8, ritmo: [-0.25, 0.2] },
  bajar: { nombre: 'Bajar grasa de a poco', desc: 'Una reducción moderada, sin pasar hambre.', factor: 0.85, prot: 1.8, ritmo: [-1, -0.25] },
};

export function evaluar(p) {
  const imc = calcularIMC(p.peso, p.altura);
  const dato = `Tu IMC es ${imc.toFixed(1).replace('.', ',')}.`;
  if (p.edad < 18) return {
    imc, opciones: imc < 20 ? ['subir', 'musculo', 'mantener'] : ['mantener', 'musculo'],
    texto: 'Todavía estás creciendo, así que la app no te propone comer menos. La tabla de IMC de adultos tampoco se aplica a tu edad: si te preocupa tu peso, coméntalo con tu familia y en un control de salud.',
  };
  if (imc < 18.5) return {
    imc, opciones: ['relleno', 'musculo', 'subir'],
    texto: `${dato} Para un adulto eso es bajo peso, así que las opciones son para subir. Conviene un control médico, sobre todo si bajaste sin querer o siempre te ha costado subir.`,
  };
  if (imc < 25) return {
    imc, opciones: imc < 22 ? ['musculo', 'subir', 'definir', 'mantener'] : ['musculo', 'definir', 'mantener'],
    texto: `${dato} Está en el rango saludable para adultos. Bajar de peso no te daría un beneficio claro; ganar fuerza sí.`,
  };
  return {
    imc, opciones: p.condicion ? ['definir', 'mantener'] : ['bajar', 'definir', 'mantener'],
    texto: `${dato} Está sobre el rango de referencia para adultos. El IMC no distingue músculo de grasa, así que tómalo como una orientación.`,
  };
}

export function calcularMetas(p) {
  const obj = OBJETIVOS[p.objetivo];
  const mantenimiento = energiaMantenimiento(p);
  let kcal = mantenimiento * obj.factor + (p.ajuste || 0);
  // Nunca por debajo del gasto en reposo ni, si es menor de edad, de lo que necesita para crecer.
  kcal = Math.max(kcal, p.edad < 18 ? mantenimiento : gastoReposo(p));
  kcal = redondear(kcal);
  // Con IMC alto, la proteína se calcula sobre un peso de referencia (IMC 25).
  const pesoRef = Math.min(p.peso, 25 * (p.altura / 100) ** 2);
  const p_ = Math.round(pesoRef * obj.prot);
  const g = Math.round(kcal * 0.28 / 9);
  const c = Math.round((kcal - p_ * 4 - g * 9) / 4);
  return { kcal, p: p_, c, g, mantenimiento: redondear(mantenimiento) };
}

const DIA = 864e5;
const enDias = f => Date.parse(f + 'T12:00:00Z') / DIA;

// Mira cómo cambia el peso y propone corregir las calorías.
export function sugerirAjuste(pesos, objetivo, desde = '0000-00-00') {
  const datos = pesos.filter(x => x.fecha >= desde).sort((a, b) => a.fecha.localeCompare(b.fecha));
  if (datos.length < 3 || enDias(datos.at(-1).fecha) - enDias(datos[0].fecha) < 14) return null;
  const xs = datos.map(d => enDias(d.fecha)), ys = datos.map(d => d.kg);
  const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length;
  const pendiente = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0);
  const ritmo = pendiente * 7 / my * 100;
  const [min, max] = OBJETIVOS[objetivo].ritmo;
  return { ritmo, cambio: ritmo < min ? 150 : ritmo > max ? -150 : 0 };
}

export const sumar = lista => lista.reduce((t, x) => {
  for (const k of ['kcal', 'p', 'c', 'g']) t[k] += +x[k] || 0;
  return t;
}, { kcal: 0, p: 0, c: 0, g: 0 });
