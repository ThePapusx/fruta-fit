// Decide qué partes de la app puede usar cada perfil. Es el único lugar donde se toma esa decisión.
// No diagnostica: solo limita lo que la app calcula sola. Los límites marcados (*) son prudenciales
// y están pendientes de revisión profesional: ver PENDIENTES_PROFESIONALES.md.

export const EDAD_MINIMA = 14;
export const EDAD_ADULTA = 18;
export const EDAD_MAXIMA = 78; // hasta esta edad llegó el estudio de Mifflin (1990)
const IMC_CONFIABLE = [17, 40]; // (*) fuera de aquí las ecuaciones son menos confiables. No se muestra ni se interpreta.

// Interruptores generales. Apagados hasta que un profesional los revise.
export const AJUSTE_AUTOMATICO = false; // cambiar las calorías según el peso
// Cuánto puede alejarse una meta calculada del gasto estimado.
export const LIMITE_CAMBIO = { parte: .1, kcal: 300 }; // (*) para subir, y para bajar con IMC menor de 25
// Con IMC de 25 o más: 500 kcal es la rebaja habitual en las guías (AHA/ACC/TOS, 2013), y pasarse perjudica el músculo (Murphy y Koehler, 2022).
export const LIMITE_BAJAR = { parte: .2, kcal: 500, imc: 25 };

// [id, texto, detalle]. Se preguntan por separado porque cada una limita cosas distintas.
export const SITUACIONES = [
  ['embarazo', 'Embarazo', ''],
  ['lactancia', 'Lactancia', ''],
  ['alimentacion', 'Tengo o tuve un trastorno alimentario', 'La app se usa sin números.'],
  ['enfermedad', 'Una enfermedad que requiere cuidar la alimentación', 'Por ejemplo diabetes, enfermedad renal o celiaquía.'],
  ['cambiopeso', 'Mi peso cambió sin que yo lo buscara', ''],
  ['restriccionmedica', 'Un profesional me indicó una alimentación especial', ''],
];
export const ZONAS_CUIDADO = [
  ['rodilla', 'Rodilla'], ['cadera', 'Cadera'], ['espalda', 'Espalda baja'], ['hombro', 'Hombro'], ['brazo', 'Codo o muñeca'], ['cuello', 'Cuello'], ['tobillo', 'Tobillo o pie'],
];
export const LIMITES_EJERCICIO = [
  ...ZONAS_CUIDADO.map(([id, t]) => [id, t, 'Lesión o molestia']),
  ['medico', 'Me indicaron limitar el ejercicio', 'O siento dolor en el pecho, mareos o desmayos al moverme.'],
];

const AVISOS = {
  menor: 'Mientras creces, la energía que necesitas la evalúa un profesional en tu control de salud. Aquí puedes registrar tus comidas y cuidar tus hábitos.',
  edad: 'Las fórmulas de la app se hicieron con personas de hasta 78 años, así que no calculamos una meta.',
  medidas: 'Con estas medidas las fórmulas son menos confiables, así que no calculamos una meta. Un nutricionista puede hacerlo bien.',
  pendiente: 'Falta una respuesta sobre tu salud. Mientras tanto usas el modo de hábitos.',
  reservado: 'Preferiste no responder y está bien. Usas el modo de hábitos, sin metas calculadas.',
  embarazo: 'En el embarazo la alimentación y el ejercicio se ven en tu control. La app no calcula metas ni propone menús o rutinas.',
  lactancia: 'En la lactancia las necesidades cambian. La app no calcula metas.',
  alimentacion: 'La app se usa sin números ni metas. Si estás pasando un mal momento con la comida, habla con alguien de confianza o con tu equipo de salud.',
  enfermedad: 'Tu alimentación necesita indicaciones hechas para ti. La app no calcula metas ni propone menús o rutinas.',
  cambiopeso: 'Un cambio de peso que no buscaste conviene conversarlo en un control de salud. La app no calcula metas.',
  restriccionmedica: 'Sigue la alimentación que te indicaron. La app no calcula metas ni propone menús.',
  datos: 'Faltan datos para estimar tu energía.',
};

const numero = x => typeof x === 'number' && Number.isFinite(x);

// Respuesta de salud: { estado: 'ninguna' | 'si' | 'reservado', marcas: [] }. Si no existe, está pendiente.
export function evaluarPerfil(p = {}) {
  const motivos = [], s = p.salud, marcas = s?.estado === 'si' ? s.marcas || [] : [];
  if (!numero(p.edad) || p.edad < EDAD_ADULTA) motivos.push('menor');
  else if (p.edad > EDAD_MAXIMA) motivos.push('edad');
  if (!s || !['ninguna', 'si', 'reservado'].includes(s.estado) || (s.estado === 'si' && !marcas.length)) motivos.push('pendiente');
  else if (s.estado === 'reservado') motivos.push('reservado');
  // Una marca que la app no conoce cuenta como enfermedad: ante la duda, se limita.
  for (const m of marcas) motivos.push(m in AVISOS ? m : 'enfermedad');
  if (!motivos.length) {
    if (!numero(p.peso) || !numero(p.altura) || !['hombre', 'mujer', 'otro'].includes(p.genero) || !p.movimiento) motivos.push('datos');
    else { const imc = p.peso / (p.altura / 100) ** 2; if (imc < IMC_CONFIABLE[0] || imc >= IMC_CONFIABLE[1]) motivos.push('medidas'); }
  }
  const hay = (...x) => x.some(m => motivos.includes(m)), personal = !motivos.length;
  const limita = p.cuidados?.includes('medico');
  return {
    modo: personal ? 'personal' : 'general', motivos: [...new Set(motivos)],
    metas: personal,
    // Sin menú cuando la comida necesita indicaciones personales que la app no puede conocer.
    menu: !hay('embarazo', 'alimentacion', 'enfermedad', 'restriccionmedica'),
    // Consejos sobre qué comer: tampoco si existe una indicación médica.
    consejos: !hay('embarazo', 'alimentacion', 'enfermedad', 'restriccionmedica'),
    // Números a la vista: nunca con trastornos alimentarios ni en menores.
    puedeVerNumeros: !hay('alimentacion', 'menor'),
    peso: !hay('alimentacion', 'menor', 'embarazo'),
    rutina: limita || hay('embarazo', 'alimentacion', 'enfermedad') ? 'no' : hay('menor', 'edad', 'lactancia', 'cambiopeso', 'medidas') ? 'suave' : 'normal',
    limita: !!limita,
  };
}
export const avisosDe = permisos => permisos.motivos.map(m => AVISOS[m]);
export const vePeso = (p, permisos) => permisos.peso && !p.sinNumeros;
export const veNumeros = (p, permisos) => permisos.puedeVerNumeros && !p.sinNumeros;

// Hábitos del día. Vienen de las Guías Alimentarias para Chile (MINSAL, 2022) y de la guía de actividad física de la OMS (2020).
// [id, texto, dibujo, si es sobre qué comer]
const HABITOS = [
  ['agua', 'Tomé agua durante el día', '💧', true], ['fruta', 'Comí fruta', '🍎', true], ['verdura', 'Comí verduras', '🥬', true], ['legumbre', 'Comí legumbres', '🥘', true],
  ['calma', 'Comí con calma', '🍽️', false], ['cocina', 'Cociné o ayudé en la cocina', '🍳', false], ['mesa', 'Compartí la mesa con alguien', '🧡', false],
  ['mover', 'Me moví de una forma que me gusta', '🚶', false], ['descanso', 'Descansé bien', '🌙', false],
];
// Con indicación médica se dejan solo los que no dicen qué comer o beber.
export const habitosPara = permisos => HABITOS.filter(h => (permisos.consejos || !h[3]) && (h[0] !== 'mover' || permisos.rutina !== 'no'));
export const PARA_LLENAR = 5;
// Sin metas, la fruta se llena con cada momento de comida anotado y cada hábito. Cualquiera sirve igual.
export function avanceHabitos(registros = [], habitos = []) {
  return Math.min(1, (new Set(registros.map(r => r.bloque)).size + new Set(habitos).size) / PARA_LLENAR);
}
