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
// Zonas que más carga cada patrón (*). Si la persona marcó una, esos ejercicios no se proponen. No es un criterio de rehabilitación.
const CARGA = { rodilla: 'rodilla cadera espalda', pierna: 'rodilla cadera', cadera: 'espalda cadera', empuje: 'hombro brazo', hombro: 'hombro brazo cuello', remo: 'espalda brazo hombro', jalon: 'hombro brazo', lateral: 'hombro', biceps: 'brazo', triceps: 'brazo hombro', gemelos: 'tobillo', pecho2: 'hombro', posterior: 'hombro cuello', core: 'espalda' };
const CARGA_PROPIA = {
  prensa: 'rodilla cadera', extension: 'rodilla', 'curl-femoral': 'rodilla', puente: 'cadera', 'puente-barra': 'cadera espalda', 'sentadilla-barra': 'rodilla cadera espalda hombro', goblet: 'rodilla cadera espalda brazo', 'goblet-kb': 'rodilla cadera espalda brazo', sentadilla: 'rodilla cadera',
  'bulgara-man': 'rodilla cadera tobillo brazo', 'zancada-man': 'rodilla cadera tobillo brazo', zancada: 'rodilla cadera tobillo', 'remo-pecho': 'hombro brazo', 'remo-polea': 'hombro brazo', superman: 'espalda cuello hombro', pullover: 'hombro brazo', pajaros: 'hombro espalda cuello', 'gemelos-man': 'tobillo brazo',
  plancha: 'espalda hombro brazo', crunch: 'espalda cuello', 'elevacion-piernas': 'espalda cadera', bicho: 'cadera hombro', flexiones: 'hombro brazo espalda', diamante: 'hombro brazo', pica: 'hombro brazo cuello', 'triceps-man': 'hombro brazo cuello', 'triceps-banda': 'hombro brazo cuello', swing: 'espalda cadera hombro',
  'peso-muerto': 'espalda cadera rodilla brazo', 'rumano-man': 'espalda cadera brazo', 'rumano-barra': 'espalda cadera brazo',
};
// Piden más técnica (*): no se proponen solos a quien recién parte. Se pueden elegir a mano.
const TECNICOS = new Set(['sentadilla-barra', 'peso-muerto', 'rumano-barra', 'press-banca', 'press-militar', 'swing', 'pica', 'dominadas']);
// Cosas de la casa que se necesitan además del equipo marcado.
const NECESITA = { 'remo-mochila': 'una mochila firme', 'curl-mochila': 'una mochila firme', 'laterales-botella': 'dos botellas iguales', gemelos: 'un escalón firme y un apoyo para el equilibrio', 'bulgara-man': 'una silla que no se mueva', 'jalon-banda': 'un punto alto muy firme', 'face-pull-banda': 'un punto muy firme a la altura de la cara', 'remo-man': 'un apoyo firme para la otra mano', 'remo-kb': 'un apoyo firme para la otra mano' };
// Una versión más accesible del mismo ejercicio.
const MAS_FACIL = { flexiones: 'Hazlas con las manos en una pared o en una mesa firme.', diamante: 'Apoya las rodillas o las manos en una superficie alta.', pica: 'Acerca los pies y baja menos.', sentadilla: 'Siéntate y levántate de una silla firme.', zancada: 'Sujétate de una pared y baja menos.', puente: 'Hazlo con los dos pies apoyados.', plancha: 'Apoya las rodillas o hazla con los antebrazos en una mesa.', 'elevacion-piernas': 'Dobla las rodillas o baja una pierna a la vez.', bicho: 'Mueve solo los brazos o solo las piernas.', crunch: 'Sube menos y exhala al subir.', dominadas: 'Usa una banda de apoyo o haz un jalón.', gemelos: 'Hazlo con los dos pies en el suelo.', superman: 'Levanta solo los brazos.' };
export const EJERCICIOS = E.map(([id, nombre, patron, equipo, reps, musculos, tecnica]) => ({
  id, nombre, patron, equipo: equipo.split(' ').filter(Boolean), reps, musculos, tecnica,
  carga: (CARGA_PROPIA[id] || CARGA[patron]).split(' '), tecnico: TECNICOS.has(id), necesita: NECESITA[id] || '', facil: MAS_FACIL[id] || '',
  unilateral: /por (pierna|brazo|lado)\b/i.test(tecnica), revisado: false, // ningún profesional ha revisado aún la demostración
}));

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

/* ---------- Tiempo ---------- */
const TRANSICION = 45, POR_REP = 3.5, CAMBIO_LADO = 8; // segundos (*)
export const DESCANSOS = [30, 45, 60, 90, 120, 150, 180];
const calentamiento = minutos => minutos <= 20 ? 3 : minutos <= 30 ? 4 : 5;
// Lo que demora una serie, sin el descanso. Los ejercicios por lado cuentan doble.
export function segundosSerie(e) {
  const [a, b = a] = e.reps.match(/\d+/g).map(Number), x = (a + b) / 2, uno = / s$/.test(e.reps) ? x : x * POR_REP;
  return e.unilateral ? uno * 2 + CAMBIO_LADO : uno;
}
// Duración completa: calentar, preparar cada ejercicio, las series y los descansos. Después de la última no se descansa.
export function duracionSesion(ejercicios, descanso, calentar) {
  const series = ejercicios.reduce((s, e) => s + e.series, 0);
  return calentar * 60 + ejercicios.reduce((s, e) => s + TRANSICION + e.series * segundosSerie(e), 0) + Math.max(0, series - 1) * descanso;
}
// Estimación general para los consejos de minutos. Con poco tiempo los ejercicios van en parejas: mientras un músculo descansa, trabaja el otro.
export function presupuesto(minutos = 50, nivel = 'nada', descansoPropio = 0) {
  const calentar = calentamiento(minutos), parejas = minutos <= 30, descanso = DESCANSOS.includes(descansoPropio) ? descansoPropio : parejas ? 30 : minutos <= 45 ? 60 : 90;
  const porSerie = 48 + descanso + 15, caben = Math.max(1, Math.floor((minutos - calentar) * 60 / porSerie)), series = Math.min(TOPE[nivel], caben);
  return { calentar, parejas, porSerie, caben, series, descanso, utiles: Math.min(minutos, Math.ceil(calentar + series * porSerie / 60)) };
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

// Qué ejercicios puede usar esta persona: los que calzan con su equipo, sus zonas de cuidado y lo que quitó.
export function disponibles(p, { suave = false } = {}) {
  const equipo = equipoDe(p), veto = new Set(p.vetados || []), cuida = (p.cuidados || []).filter(x => x !== 'medico');
  return EJERCICIOS.filter(e => !veto.has(e.id) && e.equipo.every(x => equipo.includes(x)) && !e.carga.some(z => cuida.includes(z)) && (!suave || (!e.tecnico && e.equipo.every(x => x === 'banda'))));
}
// Alternativas para cambiar un ejercicio por otro del mismo movimiento. Primero las que no piden equipo.
export const alternativas = (p, id, permisos) => { const e = EJERCICIOS.find(x => x.id === id); return e ? disponibles(p, { suave: permisos?.rutina === 'suave' }).filter(x => x.patron === e.patron && x.id !== id).sort((a, b) => a.equipo.length - b.equipo.length) : []; };

// permisos.rutina: 'no' no arma nada; 'suave' usa solo el cuerpo o bandas, con pocas series.
export function armarRutina(p, plan = { n: 0, semana: 1, bloque: 0 }, permisos = { rutina: 'normal' }) {
  if (permisos.rutina === 'no') return [];
  const liviana = permisos.rutina === 'suave', dias = [...(p.dias || [])].sort((a, b) => (a || 7) - (b || 7)), nivel = liviana ? 'nada' : nivelDe(p), equipo = equipoDe(p), cambios = p.cambios || {};
  const base = SEMANAS[nivel][dias.length]; if (!base) return [];
  const pueden = disponibles(p, { suave: liviana });
  // Los días fuertes se corren un lugar cada semana. Con descanso solo entre semanas no se repite el mismo músculo dos días seguidos.
  const fuertes = base.filter(x => x !== suave), seguidos = dias.length > 1 && dias.includes(0) && dias.includes(1);
  const giro = seguidos ? 0 : plan.n % fuertes.length; let k = 0;
  const tipos = base.map(x => x === suave ? x : fuertes[(k++ + giro) % fuertes.length]), minutos = p.minutos || 50;
  const { series: tope, calentar, parejas, descanso } = presupuesto(minutos, nivel, p.descanso), total = liviana ? Math.min(12, tope) : tope, usados = {}, tipoSemana = {}, vez = {};
  const diaSuave = (i, vacio) => { const cardio = equipo.includes('trotadora') ? 'Camina en la trotadora' : equipo.includes('bici') ? 'Pedalea' : 'Camina', min = Math.min(40, Math.max(15, minutos)); return { dia: dias[i], nombre: 'Día suave', suave: true, vacio, texto: (p.cuidados || []).some(x => ['rodilla', 'cadera', 'tobillo'].includes(x)) ? 'Muévete de una forma que te resulte cómoda, el tiempo que quieras. Si algo te molesta, detente.' : `${cardio} unos ${min} minutos, a un ritmo en que puedas conversar. Termina con 5 minutos de movilidad. Si algo te molesta, detente.` }; };
  return tipos.map((tipo, i) => {
    if (tipo === suave) return diaSuave(i, false);
    const [nombre, todos] = SESIONES[tipo], v = vez[tipo] = (vez[tipo] ?? -1) + 1, tipoHoy = {}, puestos = new Set();
    const elegir = (patron, orden) => {
      const posibles = pueden.filter(e => e.patron === patron && !puestos.has(e.id)), faciles = nivel === 'nada' ? posibles.filter(e => !e.tecnico) : posibles, sirven = faciles.length ? faciles : [];
      const conEquipo = sirven.filter(e => e.equipo.length), lista = conEquipo.length ? conEquipo : sirven; if (!lista.length) return null;
      // Los movimientos principales duran dos bloques; los secundarios, uno.
      const paso = orden < GRANDES[tipo] ? plan.bloque >> 1 : plan.bloque, tope = Math.min(3, lista.length);
      const puntos = (e, n) => (n < tope ? (n - paso % tope + tope) % tope : n) + (usados[e.id] || 0) * 6 + (tipoHoy[e.equipo[0]] || 0) * 1.3 + (tipoSemana[e.equipo[0]] || 0) * .15;
      let e = lista.map((x, n) => [puntos(x, n), x]).sort((a, b) => a[0] - b[0])[0][1]; const t = e.equipo[0];
      usados[e.id] = (usados[e.id] || 0) + 1; tipoHoy[t] = (tipoHoy[t] || 0) + 1; tipoSemana[t] = (tipoSemana[t] || 0) + 1;
      // Un cambio hecho a mano se respeta mientras ese ejercicio siga siendo posible.
      const otro = pueden.find(x => x.id === cambios[e.id] && x.patron === e.patron && !puestos.has(x.id)); if (otro) e = otro;
      puestos.add(e.id); return { ...e };
    };
    const cuantos = Math.max(3, Math.min(todos.length, Math.round(total / (nivel === 'nada' || total < 15 ? 2.4 : 3))));
    let ejercicios = []; todos.forEach((patron, n) => { if (ejercicios.length < cuantos) { const e = elegir(patron, n); if (e) ejercicios.push(e); } });
    // Con lo que marcó o quitó la persona puede no quedar nada: ese día se vuelve suave, y se le explica.
    if (!ejercicios.length) return diaSuave(i, true);
    // Una serie de cada uno; si ni eso cabe, sale el menos importante. Después se suman de a una mientras quepan, con un máximo de 4.
    ejercicios.forEach(e => { e.series = 1; }); const cabe = l => duracionSesion(l, descanso, calentar) <= minutos * 60;
    while (ejercicios.length > 2 && !cabe(ejercicios)) ejercicios.pop();
    for (let puso = true, van = ejercicios.length; puso;) { puso = false; for (const e of ejercicios) if (van < total && e.series < (liviana ? 2 : 4)) { e.series++; if (cabe(ejercicios)) { van++; puso = true; } else e.series--; } }
    // Cada semana parte otro músculo: lo que va primero es lo que más fuerza gana.
    const g = Math.min(GRANDES[tipo], ejercicios.length), giroOrden = (plan.n + v) % g, orden = [...ejercicios.slice(giroOrden, g), ...ejercicios.slice(0, giroOrden), ...ejercicios.slice(g)];
    return { dia: dias[i], nombre, ejercicios: orden, parejas, descanso, calentar, minutos: Math.ceil(duracionSesion(orden, descanso, calentar) / 60), primero: PRIMERO[orden[0].patron] || 'lo más importante' };
  });
}

/* ---------- Registro de lo que se hizo ---------- */
// Última vez que se hizo un ejercicio antes de una fecha: [{ kg, reps }].
export function ultimaVez(entrenos, id, antesDe) {
  const f = Object.keys(entrenos || {}).filter(x => x < antesDe && entrenos[x]?.[id]?.some(s => s.ok)).sort().at(-1);
  return f ? { fecha: f, series: entrenos[f][id].filter(s => s.ok) } : null;
}
// ¿Llegó al máximo del rango en todas las series? Solo informa: la app nunca sube la carga por su cuenta.
export function llegoAlTope(e, ultima) { const max = Number(e.reps.match(/\d+/g).at(-1)); return !!ultima && ultima.series.length >= 2 && ultima.series.every(s => s.reps >= max); }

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
const PEOR = 'Demasiado';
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
  else if (nota === 2) texto = `Funciona si duermes y comes bien. No es obligatorio: ${r} también sirven.`;
  else if (nota === 1) texto = `Es bastante. ${QUIEN[nivel]}, conviene bajar a ${r}. Por eso algunos días van a ser suaves.`;
  else texto = `Es demasiado: el músculo crece cuando descansa, y entrenar fuerza todos los días deja poco tiempo para recuperarse. Prueba con ${r}. Si quieres moverte a diario, la app deja días suaves.`;
  if (nota < 3 && n !== ideal) propuesta = repartir(dias, ideal); else if (juntos && n <= 3) propuesta = repartir(dias, n);
  if (propuesta && propuesta.join() === [...dias].sort((a, b) => (a || 7) - (b || 7)).join()) propuesta = null;
  return { nota, titulo: n === 7 ? PEOR : NOTAS[nota], texto, propuesta };
}
export function consejoMinutos(minutos, nivel) {
  if (!minutos) return null;
  const nota = notaMinutos(minutos, nivel), p = presupuesto(minutos, nivel), ideal = IDEAL[nivel].minutos; let texto;
  if (nota === 3) texto = `Caben unas ${p.series} series con buen descanso.`;
  else if (minutos < ideal) texto = p.parejas ? `Sirve, sobre todo si es lo que puedes cumplir. Caben unas ${p.series} series, haciendo los ejercicios en parejas para no perder tiempo. Con ${ideal} minutos avanzas mejor.` : `Vas bien: caben unas ${p.series} series. Con ${ideal} minutos descansas mejor entre ellas.`;
  else if (nota === 2) texto = `Va bien si te gusta entrenar con calma. Las series útiles caben en unos ${p.utiles} minutos.`;
  else texto = `En ese tiempo cabrían ${p.caben} series, y después de unas ${p.series} por día casi no se gana más: solo llegas más cansado al siguiente. Tu rutina va a durar unos ${p.utiles} minutos. Con el resto puedes caminar o estirar.`;
  return { nota, titulo: nombreMinutos(minutos, nivel), texto, series: p.series };
}
// Suma días y minutos: lo que importa es el trabajo de la semana completa.
export function consejoSemana(p, permisos) {
  if (!p.dias?.length || !p.minutos || !p.experiencia) return null;
  const v = volumen(armarRutina(p, undefined, permisos)), grandes = ['Muslos', 'Isquiotibiales', 'Pecho', 'Espalda'].map(m => v[m] || 0), prom = Math.round(grandes.reduce((a, b) => a + b, 0) / 4);
  return { series: prom, texto: prom < 4 ? `Quedan cerca de ${prom} series por músculo grande a la semana. El mínimo que recomiendan los estudios es 4: suma un día o unos minutos.` : prom < 9 ? `Quedan cerca de ${prom} series por músculo grande a la semana. Pasa el mínimo de 4 y sirve para progresar.` : `Quedan cerca de ${prom} series por músculo grande a la semana, alrededor de las 10 que se recomiendan para ganar músculo.` };
}
