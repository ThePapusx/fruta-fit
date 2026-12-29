// [id, nombre, patrón, equipo, rango, músculos, técnica]. El video animado de cada uno está en figura.js
// Equipo vacío = solo el cuerpo. El orden dentro de cada patrón es la prioridad: primero lo que permite subir peso mejor.
const E = [
  ['sentadilla-barra', 'Sentadilla con barra', 'rodilla', 'barra rack', '6-10', 'Piernas y glúteos', 'Pies al ancho de hombros. Baja con la espalda firme y empuja el suelo para subir. Usa los seguros del rack.'],
  ['prensa', 'Prensa de piernas', 'rodilla', 'prensa', '8-12', 'Piernas y glúteos', 'Apoya toda la espalda baja. Baja hasta donde no se despegue la cadera y sube sin bloquear las rodillas.'],
  ['goblet', 'Sentadilla copa con mancuerna', 'rodilla', 'mancuernas', '8-15', 'Piernas y glúteos', 'Sujeta la mancuerna pegada al pecho. Baja entre las rodillas con el torso erguido.'],
  ['goblet-kb', 'Sentadilla copa con kettlebell', 'rodilla', 'kettlebell', '8-15', 'Piernas y glúteos', 'Sujeta la kettlebell pegada al pecho y baja con el torso erguido.'],
  ['sentadilla-banda', 'Sentadilla con banda', 'rodilla', 'banda', '12-20', 'Piernas y glúteos', 'Pisa la banda y sujétala a la altura de los hombros. Baja con el torso erguido y sube empujando el suelo.'],
  ['sentadilla', 'Sentadilla sin peso, bajada lenta', 'rodilla', '', '12-25', 'Piernas y glúteos', 'Baja en tres segundos, pausa uno y sube. Lleva la cadera atrás y las rodillas hacia los pies.'],
  ['bulgara-man', 'Sentadilla búlgara con mancuernas', 'pierna', 'mancuernas', '8-12', 'Piernas y glúteos', 'Pie de atrás sobre una silla firme. Baja recto y empuja con el pie de adelante. Repeticiones por pierna.'],
  ['extension', 'Extensión de rodillas en máquina', 'pierna', 'extmaq', '10-15', 'Cuádriceps', 'Alinea la rodilla con el eje de la máquina. Sube controlado y baja en dos segundos.'],
  ['zancada-man', 'Zancada hacia atrás con mancuernas', 'pierna', 'mancuernas', '8-12', 'Piernas y glúteos', 'Brazos largos a los lados. Paso atrás, baja recto y vuelve empujando con el pie de adelante. Por pierna.'],
  ['zancada', 'Zancada hacia atrás', 'pierna', '', '10-20', 'Piernas y glúteos', 'Da un paso atrás, baja la rodilla cerca del suelo y vuelve empujando con el pie de adelante. Por pierna.'],
  ['rumano-barra', 'Peso muerto rumano con barra', 'cadera', 'barra', '6-10', 'Isquiotibiales y glúteos', 'Lleva la cadera atrás con la barra pegada a las piernas y la espalda recta. Sube apretando glúteos.'],
  ['peso-muerto', 'Peso muerto con barra', 'cadera', 'barra', '5-8', 'Glúteos, isquiotibiales y espalda', 'Barra pegada a las piernas y espalda recta. Empuja el suelo y termina de pie, sin echarte atrás.'],
  ['curl-femoral', 'Curl femoral en máquina', 'cadera', 'femoralmaq', '10-15', 'Isquiotibiales', 'Mantén la cadera apoyada. Flexiona con fuerza y vuelve lento.'],
  ['rumano-man', 'Peso muerto rumano con mancuernas', 'cadera', 'mancuernas', '8-12', 'Isquiotibiales y glúteos', 'Rodillas algo flexionadas. Lleva la cadera atrás con la espalda recta y las mancuernas cerca.'],
  ['puente-barra', 'Puente de glúteos con barra', 'cadera', 'barra', '8-15', 'Glúteos', 'Barra sobre la cadera con una toalla doblada. Empuja con los talones y aprieta arriba un segundo.'],
  ['swing', 'Swing con kettlebell', 'cadera', 'kettlebell', '12-20', 'Glúteos e isquiotibiales', 'Empuja con la cadera, no con los brazos. Espalda recta durante todo el movimiento.'],
  ['rumano-banda', 'Peso muerto rumano con banda', 'cadera', 'banda', '12-20', 'Isquiotibiales y glúteos', 'Pisa la banda, lleva la cadera atrás con la espalda recta y sube apretando los glúteos.'],
  ['puente', 'Puente de glúteos a una pierna', 'cadera', '', '10-20', 'Glúteos', 'Acostado boca arriba, empuja con el talón y aprieta el glúteo un segundo arriba. Por pierna.'],
  ['press-banca', 'Press de banca', 'empuje', 'barra rack banco', '6-10', 'Pecho, hombros y tríceps', 'Escápulas atrás y pies firmes. Baja al pecho con control. Usa seguros o pide ayuda.'],
  ['press-inclinado', 'Press inclinado con mancuernas', 'empuje', 'mancuernas inclinable', '8-12', 'Pecho y hombros', 'Banco a unos 30 grados. Baja hasta sentir estiramiento cómodo y sube sin chocar las mancuernas.'],
  ['press-man-banco', 'Press de pecho en banco con mancuernas', 'empuje', 'mancuernas banco', '8-12', 'Pecho, hombros y tríceps', 'Codos a unos 45 grados del cuerpo. Baja lento y empuja parejo.'],
  ['press-maq', 'Press de pecho en máquina', 'empuje', 'pressmaq', '8-12', 'Pecho, hombros y tríceps', 'Agarre a la altura del pecho y espalda apoyada. Empuja sin despegar los hombros del respaldo.'],
  ['press-suelo', 'Press en el suelo con mancuernas', 'empuje', 'mancuernas', '8-15', 'Pecho y tríceps', 'Acostado, baja hasta que los brazos toquen suave el suelo y empuja.'],
  ['press-banda', 'Press de pecho con banda', 'empuje', 'banda', '12-20', 'Pecho, hombros y tríceps', 'Pasa la banda por la espalda y empuja al frente sin adelantar los hombros.'],
  ['flexiones', 'Flexiones de brazos', 'empuje', '', '6-20', 'Pecho, hombros y tríceps', 'Cuerpo recto como tabla. Si cuesta, apoya las manos en una superficie alta y firme; si es fácil, eleva los pies.'],
  ['press-militar', 'Press militar con barra', 'hombro', 'barra', '6-10', 'Hombros y tríceps', 'De pie, abdomen y glúteos firmes. Sube la barra cerca de la cara y termina con los brazos sobre la cabeza.'],
  ['press-hombro-maq', 'Press de hombros con mancuernas sentado', 'hombro', 'mancuernas inclinable', '8-12', 'Hombros y tríceps', 'Espalda apoyada. Empuja hacia arriba sin arquear la zona lumbar.'],
  ['press-hombro', 'Press de hombros con mancuernas', 'hombro', 'mancuernas', '8-12', 'Hombros y tríceps', 'Aprieta abdomen y glúteos. Empuja hacia arriba sin inclinarte atrás.'],
  ['press-kb', 'Press de hombros con kettlebell', 'hombro', 'kettlebell', '8-12', 'Hombros y tríceps', 'Muñeca recta y abdomen firme. Por brazo.'],
  ['press-hombro-banda', 'Press de hombros con banda', 'hombro', 'banda', '12-20', 'Hombros y tríceps', 'Pisa la banda y empuja hacia arriba sin arquear la espalda baja.'],
  ['pica', 'Flexiones en pica', 'hombro', '', '6-15', 'Hombros y tríceps', 'Cadera arriba formando una V invertida. Baja la cabeza hacia adelante de las manos con control.'],
  ['remo-barra', 'Remo con barra', 'remo', 'barra', '6-10', 'Espalda y bíceps', 'Torso inclinado y espalda recta. Lleva la barra hacia el ombligo con los codos atrás.'],
  ['remo-polea', 'Remo sentado en polea', 'remo', 'poleabaja', '8-12', 'Espalda y bíceps', 'Lleva los codos atrás sin balancearte y aprieta las escápulas.'],
  ['remo-pecho', 'Remo con pecho apoyado', 'remo', 'mancuernas inclinable', '8-12', 'Espalda', 'Pecho pegado al apoyo. Tira con los codos y baja lento.'],
  ['remo-man', 'Remo con mancuerna a un brazo', 'remo', 'mancuernas', '8-15', 'Espalda y bíceps', 'Apoya la otra mano en algo firme. Lleva el codo hacia la cadera. Por brazo.'],
  ['remo-kb', 'Remo con kettlebell a un brazo', 'remo', 'kettlebell', '8-15', 'Espalda y bíceps', 'Espalda recta y mano libre apoyada. Lleva el codo hacia la cadera. Por brazo.'],
  ['remo-banda', 'Remo con banda elástica', 'remo', 'banda', '12-20', 'Espalda y bíceps', 'Sentado, pasa la banda por los pies y tira hacia el ombligo. Revisa que la banda no esté gastada.'],
  ['remo-mochila', 'Remo con mochila cargada', 'remo', '', '10-20', 'Espalda y bíceps', 'Llena una mochila con libros. Inclina el torso con la espalda recta y tira hacia el ombligo.'],
  ['jalon', 'Jalón al pecho en polea', 'jalon', 'poleaalta', '8-12', 'Espalda y bíceps', 'Tira hacia la parte alta del pecho, llevando los codos abajo. Sube con control.'],
  ['dominadas', 'Dominadas', 'jalon', 'barradominadas', '4-10', 'Espalda y bíceps', 'Sube llevando el pecho a la barra. Si aún no salen, salta arriba y baja en cuatro segundos.'],
  ['jalon-banda', 'Jalón con banda elástica', 'jalon', 'banda', '12-20', 'Espalda', 'Fija la banda en alto, en un punto muy firme. Tira llevando los codos hacia las costillas.'],
  ['pullover', 'Pullover con mancuerna en el suelo', 'jalon', 'mancuernas', '10-15', 'Espalda y pecho', 'Acostado, lleva la mancuerna atrás con los codos algo flexionados y vuelve lento.'],
  ['superman', 'Superman con tirón de brazos', 'jalon', '', '12-20', 'Espalda', 'Boca abajo, eleva suave el pecho y lleva los codos hacia las costillas. Sin tirones en el cuello.'],
  ['laterales', 'Elevaciones laterales', 'lateral', 'mancuernas', '12-20', 'Hombros', 'Sube los brazos hasta la altura del hombro sin impulso.'],
  ['laterales-banda', 'Elevaciones laterales con banda', 'lateral', 'banda', '12-20', 'Hombros', 'Pisa la banda y sube hasta la altura del hombro sin impulso.'],
  ['laterales-botella', 'Elevaciones laterales con botellas de agua', 'lateral', '', '15-25', 'Hombros', 'Usa dos botellas llenas e iguales. Sube hasta la altura del hombro sin impulso.'],
  ['curl-barra', 'Curl de bíceps con barra', 'biceps', 'barra', '8-12', 'Bíceps', 'Codos quietos junto al cuerpo. Sube sin balancearte y baja en dos segundos.'],
  ['curl-polea', 'Curl de bíceps en polea baja', 'biceps', 'poleabaja', '10-15', 'Bíceps', 'Codos quietos. La polea mantiene la tensión: baja lento hasta estirar.'],
  ['curl', 'Curl de bíceps con mancuernas', 'biceps', 'mancuernas', '8-15', 'Bíceps', 'Codos quietos junto al cuerpo. Baja en dos segundos.'],
  ['curl-banda', 'Curl de bíceps con banda', 'biceps', 'banda', '12-20', 'Bíceps', 'Pisa la banda y flexiona con los codos quietos.'],
  ['curl-mochila', 'Curl de bíceps con mochila', 'biceps', '', '10-20', 'Bíceps', 'Toma la mochila del asa superior con ambas manos y flexiona sin balancearte.'],
  ['triceps-polea', 'Extensión de tríceps en polea', 'triceps', 'poleaalta', '10-15', 'Tríceps', 'Codos pegados al cuerpo. Extiende por completo y vuelve lento.'],
  ['triceps-man', 'Extensión de tríceps sobre la cabeza', 'triceps', 'mancuernas', '10-15', 'Tríceps', 'Sujeta una mancuerna con ambas manos y baja detrás de la cabeza sin abrir mucho los codos.'],
  ['triceps-banda', 'Extensión de tríceps con banda', 'triceps', 'banda', '12-20', 'Tríceps', 'Pisa la banda por detrás y estira los brazos sobre la cabeza con los codos quietos.'],
  ['diamante', 'Flexiones con manos juntas', 'triceps', '', '6-15', 'Tríceps y pecho', 'Manos bajo el pecho y codos cerca del cuerpo. Apoya las rodillas si hace falta.'],
  ['gemelos-man', 'Elevación de talones con mancuernas', 'gemelos', 'mancuernas', '12-20', 'Pantorrillas', 'Sube lo más alto que puedas, pausa un segundo y baja lento.'],
  ['gemelos', 'Elevación de talones a una pierna', 'gemelos', '', '12-25', 'Pantorrillas', 'En un escalón y con apoyo para el equilibrio. Sube alto y baja lento. Por pierna.'],
  ['aperturas-maq', 'Aperturas en máquina (mariposa)', 'pecho2', 'pecdeck', '10-15', 'Pecho', 'Codos apenas flexionados. Junta los brazos como si abrazaras un árbol y vuelve lento.'],
  ['aperturas-man', 'Aperturas en el suelo con mancuernas', 'pecho2', 'mancuernas', '10-15', 'Pecho', 'Acostado, abre los brazos con los codos algo flexionados y júntalos sobre el pecho.'],
  ['face-pull', 'Tirón a la cara en polea', 'posterior', 'poleaalta', '12-20', 'Hombro trasero y espalda alta', 'Tira hacia la cara abriendo los codos y termina con las manos junto a las orejas.'],
  ['pajaros', 'Elevaciones posteriores con mancuernas', 'posterior', 'mancuernas', '12-20', 'Hombro trasero', 'Torso inclinado y espalda recta. Abre los brazos hacia los lados sin impulso.'],
  ['face-pull-banda', 'Tirón a la cara con banda', 'posterior', 'banda', '15-20', 'Hombro trasero y espalda alta', 'Fija la banda a la altura de la cara. Tira abriendo los codos.'],
  ['plancha', 'Plancha', 'core', '', '20-60 s', 'Abdomen', 'Antebrazos en el suelo y cuerpo recto. Aprieta abdomen y glúteos sin hundir la cadera.'],
  ['crunch', 'Encogimiento abdominal', 'core', '', '12-20', 'Abdomen', 'Despega solo los hombros del suelo, acercando las costillas a la cadera.'],
  ['elevacion-piernas', 'Descenso de piernas acostado', 'core', '', '8-15', 'Abdomen', 'Boca arriba, baja las piernas lento sin despegar la espalda baja del suelo.'],
  ['bicho', 'Dead bug (bicho muerto)', 'core', '', '8-15', 'Abdomen', 'Boca arriba, extiende brazo y pierna contrarios sin despegar la espalda baja. Por lado.'],
];
export const EJERCICIOS = E.map(([id, nombre, patron, equipo, reps, musculos, tecnica]) =>
  ({ id, nombre, patron, equipo: equipo.split(' ').filter(Boolean), reps, musculos, tecnica }));

// Equipo que se puede marcar en el cuestionario: [id, nombre, detalle, palabras con que se reconoce si se escribe].
export const EQUIPOS = [
  ['mancuernas', 'Mancuernas', '', /mancuerna/],
  ['barra', 'Barra con discos', 'Olímpica, semi olímpica o corta.', /semi ?olimpica|olimpica|barra (con|y) discos|barra (larga|recta|corta|z|de pesas?)|^(una |la )?barra$/],
  ['multi', 'Máquina multifuncional', 'Varias estaciones en una sola torre.', /multi ?funci|multi ?gim|multi ?estaci|multi ?fuerza|home ?gym|torre de poleas/],
  ['banda', 'Bandas elásticas', '', /banda|elastic|liga/],
  ['banco', 'Banco plano', '', /banc[oa]/],
  ['inclinable', 'Banco inclinable', '', /inclinable/],
  ['rack', 'Rack o soportes con seguros', 'Necesario para sentadilla y press de banca con barra.', /rack|soporte|jaula|smith/],
  ['barradominadas', 'Barra de dominadas', '', /dominada|pull.?up|barra (fija|de puerta)/],
  ['kettlebell', 'Kettlebell', '', /kettle|pesas? rusas?/],
  ['bici', 'Bicicleta', '', /bici|spinning/],
  ['trotadora', 'Trotadora', '', /trotadora|caminadora|cinta de correr/],
];
export const ESTACIONES = [['poleaalta', 'Polea alta (jalón)'], ['poleabaja', 'Polea baja (remo)'], ['pressmaq', 'Press de pecho'], ['pecdeck', 'Mariposa'], ['extmaq', 'Extensión de piernas'], ['femoralmaq', 'Curl de piernas']];
const normal = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function leerEquipo(texto = '') {
  const ids = new Set(), nombres = [], desconocidos = [];
  for (const parte of texto.split(/[,;\n]| y /).map(s => s.trim()).filter(Boolean)) {
    const halladas = EQUIPOS.filter(([, , , re]) => re.test(normal(parte)));
    if (!halladas.length) desconocidos.push(parte);
    for (const [id, nombre] of halladas) if (!ids.has(id)) { ids.add(id); nombres.push(nombre); }
  }
  return { ids: [...ids], nombres, desconocidos };
}
// Lo marcado, más lo escrito a mano. También entiende perfiles guardados por versiones anteriores.
export const equipoMarcado = p => p.equipo || [...new Set([...(p.mancuernas ? ['mancuernas'] : []), ...leerEquipo(p.otroEquipo).ids])];
export function equipoDe(p) {
  const torre = ESTACIONES.map(x => x[0]);
  if (p.lugar === 'gym') return ['mancuernas', 'barra', 'rack', 'banco', 'inclinable', 'barradominadas', 'prensa', 'bici', 'trotadora', ...torre];
  const e = new Set([...equipoMarcado(p), ...leerEquipo(p.otroEquipo).ids]);
  if (e.has('multi')) for (const x of p.estaciones || torre) e.add(x);
  if (e.has('inclinable')) e.add('banco');
  return [...e];
}

/* ---------- Armado de la semana ---------- */
// Cada sesión lista sus movimientos por importancia: si hay poco tiempo, se hacen los primeros.
const SESIONES = {
  completoA: ['Cuerpo completo A', ['rodilla', 'empuje', 'remo', 'cadera', 'hombro', 'core', 'biceps', 'triceps', 'gemelos']],
  completoB: ['Cuerpo completo B', ['cadera', 'jalon', 'hombro', 'pierna', 'empuje', 'biceps', 'core', 'posterior', 'gemelos']],
  completoC: ['Cuerpo completo C', ['rodilla', 'jalon', 'empuje', 'cadera', 'lateral', 'triceps', 'core', 'remo', 'gemelos']],
  superior: ['Parte superior', ['empuje', 'remo', 'hombro', 'jalon', 'biceps', 'triceps', 'lateral', 'posterior', 'pecho2']],
  inferior: ['Piernas y abdomen', ['rodilla', 'cadera', 'pierna', 'core', 'gemelos', 'cadera', 'core']],
  empujes: ['Pecho, hombros y tríceps', ['empuje', 'hombro', 'pecho2', 'triceps', 'lateral', 'empuje', 'core']],
  tirones: ['Espalda y bíceps', ['jalon', 'remo', 'posterior', 'biceps', 'remo', 'jalon', 'biceps']],
};
const suave = 'suave', S = 'superior', I = 'inferior', P = 'empujes', T = 'tirones';
const CUERPO = { 1: ['completoA'], 2: ['completoA', 'completoB'], 3: ['completoA', 'completoB', 'completoC'], 4: [S, I, S, I] };
const SEMANAS = {
  nada: { ...CUERPO, 5: [S, I, suave, S, I], 6: [S, I, suave, S, I, suave], 7: [S, I, suave, S, I, suave, suave] },
  algo: { ...CUERPO, 5: [P, T, I, S, I], 6: [S, I, suave, S, I, suave], 7: [S, I, suave, S, I, suave, suave] },
  mucho: { ...CUERPO, 5: [P, T, I, S, I], 6: [P, T, I, P, T, I], 7: [P, T, I, suave, P, T, I] },
};
export const MINUTOS = [15, 25, 30, 40, 50, 60, 90, 120, 180];
const TOPE = { nada: 16, algo: 22, mucho: 28 }; // series por sesión; más allá se gana cada vez menos
export const nivelDe = p => p.experiencia in TOPE ? p.experiencia : 'nada';

// Cuánto cabe en el tiempo que hay. Con poco tiempo los ejercicios van en parejas: mientras un músculo descansa, trabaja el otro.
export function presupuesto(minutos = 50, nivel = 'nada') {
  const calentar = minutos <= 20 ? 3 : minutos <= 30 ? 4 : 5, parejas = minutos <= 30;
  const porSerie = minutos <= 20 ? 70 : parejas ? 85 : minutos <= 40 ? 110 : minutos <= 50 ? 130 : 145;
  const caben = Math.floor((minutos - calentar) * 60 / porSerie), series = Math.min(TOPE[nivel], caben);
  return { calentar, parejas, porSerie, caben, series, descanso: parejas ? 30 : porSerie - 40 >= 100 ? 120 : 90, utiles: Math.ceil(calentar + series * porSerie / 60) };
}

const LUNES = Date.UTC(2026, 0, 5) / 864e5, semanaDe = n => Math.floor((n - LUNES) / 7);
export const BLOQUE = 4; // semanas con los mismos ejercicios
// Semana del plan: dentro de un bloque cambia el orden; al terminarlo, cambian los ejercicios secundarios.
export function semanaPlan(numeroDia, inicio = numeroDia) {
  const n = Math.max(0, semanaDe(numeroDia) - semanaDe(inicio));
  return { n, semana: n % BLOQUE + 1, bloque: Math.floor(n / BLOQUE) };
}
const GRANDES = { completoA: 3, completoB: 3, completoC: 3, superior: 4, inferior: 2, empujes: 2, tirones: 2 };
const PRIMERO = { rodilla: 'piernas', cadera: 'glúteos y parte trasera', pierna: 'piernas', empuje: 'pecho', hombro: 'hombros', remo: 'espalda', jalon: 'espalda', posterior: 'hombro trasero', pecho2: 'pecho' };

export function armarRutina(p, plan = { n: 0, semana: 1, bloque: 0 }) {
  const dias = [...(p.dias || [])].sort((a, b) => (a || 7) - (b || 7)), nivel = nivelDe(p), equipo = equipoDe(p), veto = new Set(p.vetados || []);
  const base = SEMANAS[nivel][dias.length]; if (!base) return [];
  // Los días fuertes se corren un lugar cada semana. Con descanso solo entre semanas no se repite el mismo músculo dos días seguidos.
  const fuertes = base.filter(x => x !== suave), seguidos = dias.length > 1 && dias.includes(0) && dias.includes(1);
  const giro = seguidos ? 0 : plan.n % fuertes.length; let k = 0;
  const tipos = base.map(x => x === suave ? x : fuertes[(k++ + giro) % fuertes.length]);
  const { series: total, parejas, descanso } = presupuesto(p.minutos, nivel), usados = {}, tipoSemana = {}, vez = {};
  return tipos.map((tipo, i) => {
    if (tipo === suave) {
      const cardio = equipo.includes('trotadora') ? 'Camina rápido en la trotadora' : equipo.includes('bici') ? 'Pedalea' : 'Camina rápido', min = Math.min(40, Math.max(15, p.minutos || 30));
      return { dia: dias[i], nombre: 'Día suave', suave: true, texto: `${cardio} unos ${min} minutos, a un ritmo en que puedas conversar. Termina con 5 minutos de movilidad. Este día ayuda a recuperarte.` };
    }
    const [nombre, todos] = SESIONES[tipo], v = vez[tipo] = (vez[tipo] ?? -1) + 1, tipoHoy = {}, puestos = new Set();
    const elegir = (patron, orden) => {
      const posibles = EJERCICIOS.filter(e => e.patron === patron && !puestos.has(e.id) && !veto.has(e.id) && e.equipo.every(x => equipo.includes(x)));
      const conEquipo = posibles.filter(e => e.equipo.length), lista = conEquipo.length ? conEquipo : posibles; if (!lista.length) return null;
      // Los movimientos principales duran dos bloques; los secundarios, uno.
      const paso = orden < GRANDES[tipo] ? plan.bloque >> 1 : plan.bloque, tope = Math.min(3, lista.length);
      const puntos = (e, n) => (n < tope ? (n - paso % tope + tope) % tope : n) + (usados[e.id] || 0) * 6 + (tipoHoy[e.equipo[0]] || 0) * 1.3 + (tipoSemana[e.equipo[0]] || 0) * .15;
      const e = lista.map((x, n) => [puntos(x, n), x]).sort((a, b) => a[0] - b[0])[0][1], t = e.equipo[0];
      puestos.add(e.id); usados[e.id] = (usados[e.id] || 0) + 1; tipoHoy[t] = (tipoHoy[t] || 0) + 1; tipoSemana[t] = (tipoSemana[t] || 0) + 1;
      return { ...e };
    };
    const cuantos = Math.max(3, Math.min(todos.length, Math.round(total / (nivel === 'nada' || total < 15 ? 2.4 : 3))));
    const ejercicios = []; todos.forEach((patron, n) => { if (ejercicios.length < cuantos) { const e = elegir(patron, n); if (e) ejercicios.push(e); } });
    // Las series se reparten de a una, partiendo por lo más importante, con un máximo de 4 por ejercicio.
    ejercicios.forEach(e => { e.series = 0; }); let quedan = Math.min(total, ejercicios.length * 4);
    while (quedan) for (const e of ejercicios) if (quedan) { e.series++; quedan--; }
    // Cada semana parte otro músculo: lo que va primero es lo que más fuerza gana.
    const g = Math.min(GRANDES[tipo], ejercicios.length), giroOrden = (plan.n + v) % g, orden = [...ejercicios.slice(giroOrden, g), ...ejercicios.slice(0, giroOrden), ...ejercicios.slice(g)];
    return { dia: dias[i], nombre, ejercicios: orden, parejas, descanso, primero: PRIMERO[orden[0].patron] };
  });
}

// Series semanales por músculo. El músculo que ayuda cuenta la mitad.
const TRABAJA = { rodilla: { Muslos: 1, Glúteos: .5 }, pierna: { Muslos: 1, Glúteos: .5 }, cadera: { Glúteos: 1, Isquiotibiales: 1 }, empuje: { Pecho: 1, Tríceps: .5, Hombros: .5 }, pecho2: { Pecho: 1 }, hombro: { Hombros: 1, Tríceps: .5 }, lateral: { Hombros: 1 }, posterior: { Hombros: .5, Espalda: .5 }, remo: { Espalda: 1, Bíceps: .5 }, jalon: { Espalda: 1, Bíceps: .5 }, biceps: { Bíceps: 1 }, triceps: { Tríceps: 1 }, gemelos: { Pantorrillas: 1 }, core: { Abdomen: 1 } };
export function volumen(rutina) {
  const v = {}; for (const s of rutina) for (const e of s.ejercicios || []) for (const [m, x] of Object.entries(TRABAJA[e.patron])) v[m] = (v[m] || 0) + x * e.series;
  return v;
}

/* ---------- Consejos de días y minutos ---------- */
// Nivel del consejo: 0 peor opción, 1 se puede, 2 buena, 3 recomendada.
const DIAS_BIEN = { nada: [0, 1, 2, 3, 2, 1, 0, 0], algo: [0, 1, 1, 3, 3, 2, 1, 0], mucho: [0, 1, 1, 2, 3, 3, 2, 0] };
const MINUTOS_BIEN = { nada: { 15: 1, 25: 2, 30: 2, 40: 3, 50: 3, 60: 2, 90: 1, 120: 0, 180: 0 }, algo: { 15: 1, 25: 1, 30: 1, 40: 2, 50: 3, 60: 3, 90: 2, 120: 1, 180: 0 }, mucho: { 15: 1, 25: 1, 30: 1, 40: 2, 50: 2, 60: 3, 90: 3, 120: 1, 180: 0 } };
const PEOR = 'La peor opción';
export const NOTAS = ['No conviene', 'Se puede', 'Buena opción', 'Recomendada'];
export const IDEAL = { nada: { dias: 3, minutos: 40 }, algo: { dias: 4, minutos: 60 }, mucho: { dias: 5, minutos: 60 } };
const QUIEN = { nada: 'Si estás partiendo', algo: 'Con más de seis meses entrenando', mucho: 'Con más de dos años entrenando' };
export const nombreMinutos = (m, nivel) => m === Math.max(...MINUTOS) ? PEOR : NOTAS[notaMinutos(m, nivel)];
export const notaMinutos = (m, nivel) => MINUTOS_BIEN[nivel]?.[m] ?? 1;

// Mejor forma de repartir n días en la semana, cambiando lo menos posible lo que ya se marcó.
export function repartir(marcados, n) {
  let mejor = null;
  for (let b = 0; b < 128; b++) {
    const d = [...Array(7).keys()].filter(i => b >> i & 1); if (d.length !== n) continue;
    const saltos = d.map((x, i) => (d[(i + 1) % n] - x + 7) % 7 || 7), juntos = saltos.filter(x => x === 1).length, iguales = d.filter(x => marcados.includes(x)).length;
    const ideal = [1, 3, 5, 2, 4, 6, 0], costo = juntos * 10 + (Math.max(...saltos) - Math.min(...saltos)) - iguales * 6 + d.reduce((s, x) => s + ideal.indexOf(x), 0) * .1;
    if (!mejor || costo < mejor[0]) mejor = [costo, d];
  }
  return mejor[1].sort((a, b) => (a || 7) - (b || 7));
}
export function consejoDias(dias, nivel) {
  const n = dias.length; if (!n) return null;
  const nota = DIAS_BIEN[nivel][n], ideal = IDEAL[nivel].dias, juntos = dias.filter(d => dias.includes((d + 1) % 7)).length;
  const r = nivel === 'nada' ? '3 días' : nivel === 'algo' ? '3 o 4 días' : '4 o 5 días'; let texto, propuesta = null;
  if (n === 1) texto = `Un día es mejor que nada, pero cuesta avanzar. Lo mínimo recomendado son 2 días. ${QUIEN[nivel]}, lo que mejor funciona son ${r}.`;
  else if (nota === 3) texto = juntos && n <= 3 ? 'La cantidad está perfecta. Si puedes, deja un día de descanso entre medio para llegar con fuerza.' : 'Trabajas cada músculo cerca de dos veces por semana y alcanzas a recuperarte.';
  else if (n < ideal) texto = `Está bien y vas a progresar. ${QUIEN[nivel]}, con ${r} avanzas mejor: puedes sumar ${ideal - n === 1 ? 'un día' : `hasta ${ideal - n} días`}.`;
  else if (nota === 2) texto = `Funciona si duermes y comes bien. No es obligatorio: ${r} dan resultados muy parecidos.`;
  else if (nota === 1) texto = `Es bastante. ${QUIEN[nivel]}, conviene bajar a ${r}. Por eso algunos días van a ser suaves.`;
  else texto = `Es demasiado: el músculo crece cuando descansa, y entrenar todos los días cansa más de lo que suma. Baja a ${r}. Si igual quieres moverte a diario, la app deja días suaves.`;
  if (nota < 3 && n !== ideal) propuesta = repartir(dias, ideal); else if (juntos && n <= 3) propuesta = repartir(dias, n);
  if (propuesta && propuesta.join() === [...dias].sort((a, b) => (a || 7) - (b || 7)).join()) propuesta = null;
  return { nota, titulo: n === 7 ? PEOR : NOTAS[nota], texto, propuesta };
}
export function consejoMinutos(minutos, nivel) {
  if (!minutos) return null;
  const nota = notaMinutos(minutos, nivel), p = presupuesto(minutos, nivel), ideal = IDEAL[nivel].minutos; let texto;
  if (nota === 3) texto = `Caben unas ${p.series} series con buen descanso. Es lo que más rinde para ti.`;
  else if (minutos < ideal) texto = p.parejas ? `Sirve, sobre todo si es lo que puedes cumplir. Caben unas ${p.series} series, haciendo los ejercicios en parejas para no perder tiempo. Con ${ideal} minutos avanzas mejor.` : `Vas bien: caben unas ${p.series} series. Con ${ideal} minutos descansas mejor entre ellas.`;
  else if (nota === 2) texto = `Va bien si te gusta entrenar con calma. Las series útiles caben en unos ${p.utiles} minutos.`;
  else texto = `En ese tiempo cabrían ${p.caben} series, y después de unas ${p.series} por día casi no se gana más: solo llegas más cansado al siguiente. Tu rutina va a durar unos ${p.utiles} minutos. Con el resto puedes caminar o estirar.`;
  return { nota, titulo: nombreMinutos(minutos, nivel), texto, series: p.series };
}
// Suma días y minutos: lo que importa es el trabajo de la semana completa.
export function consejoSemana(p) {
  if (!p.dias?.length || !p.minutos || !p.experiencia) return null;
  const v = volumen(armarRutina(p)), grandes = ['Muslos', 'Isquiotibiales', 'Pecho', 'Espalda'].map(m => v[m] || 0), prom = Math.round(grandes.reduce((a, b) => a + b, 0) / 4);
  return { series: prom, texto: prom < 4 ? `Quedan cerca de ${prom} series por músculo grande a la semana. El mínimo que recomiendan los estudios es 4: suma un día o unos minutos.` : prom < 9 ? `Quedan cerca de ${prom} series por músculo grande a la semana. Pasa el mínimo de 4 y sirve para progresar.` : `Quedan cerca de ${prom} series por músculo grande a la semana, alrededor de las 10 que se recomiendan para ganar músculo.` };
}
