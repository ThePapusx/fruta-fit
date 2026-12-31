// Alergias, intolerancias y otras restricciones. Es el único lugar donde se decide si algo se puede sugerir.
// Regla de oro: lo que la app no conoce NUNCA se da por apto. La app no puede garantizar que algo esté libre de alérgenos.
import { normal } from './texto.js';

// Alérgenos de rotulación obligatoria en Chile (Res. Ex. 427/2010 del MINSAL), más moluscos y sésamo.
// Los sulfitos y cualquier otro van en "otra": la app no tiene datos para revisarlos.
export const ALERGIAS = [
  ['huevo', 'Huevo'], ['lacteo', 'Leche y lácteos'], ['gluten', 'Trigo, avena, cebada o centeno'], ['mani', 'Maní'], ['nuez', 'Nueces, almendras y otros frutos secos'],
  ['soya', 'Soya'], ['pescado', 'Pescado'], ['marisco', 'Mariscos'], ['sesamo', 'Sésamo'], ['otra', 'Otra que no está aquí'],
];
export const INTOLERANCIAS = [['lacteo', 'Lactosa'], ['gluten', 'Gluten, incluida la celiaquía']];
export const PATRONES = [['', 'Como de todo'], ['vegetariano', 'Vegetariana', 'Sin carnes, pescados ni mariscos.'], ['vegano', 'Vegana', 'Sin ningún producto animal.']];
export const CULTURALES = [['cerdo', 'Sin cerdo'], ['vacuno', 'Sin vacuno'], ['alcohol', 'Sin alcohol'], ['halal', 'Halal'], ['kosher', 'Kosher']];
export const PREFERENCIAS = [['carne', 'Carnes'], ['pescado', 'Pescado'], ['marisco', 'Mariscos'], ['lacteo', 'Lácteos'], ['huevo', 'Huevo'], ['legumbre', 'Legumbres']];
const NOMBRE = { ...Object.fromEntries(PREFERENCIAS), ...Object.fromEntries(CULTURALES), ...Object.fromEntries(ALERGIAS), cerdo: 'cerdo', vacuno: 'vacuno', alcohol: 'alcohol', miel: 'miel', gelatina: 'gelatina', animal: 'un ingrediente animal' };
export const nombreDe = x => (NOMBRE[x] || x).toLowerCase();

export const DIETA_VACIA = Object.freeze({ alergias: [], intolerancias: [], patron: '', culturales: [], preferencias: [] });
const PERMITIDOS = { alergias: ALERGIAS, intolerancias: INTOLERANCIAS, culturales: CULTURALES, preferencias: PREFERENCIAS };
// Deja solo valores conocidos. Una alergia desconocida se convierte en "otra": nunca se pierde en silencio.
export function limpiarDieta(d) {
  const r = {};
  for (const [k, lista] of Object.entries(PERMITIDOS)) {
    const ids = lista.map(x => x[0]), dados = Array.isArray(d?.[k]) ? d[k] : [];
    r[k] = [...new Set(dados.map(x => ids.includes(x) ? x : k === 'alergias' ? 'otra' : null).filter(Boolean))];
  }
  r.patron = PATRONES.some(x => x[0] === d?.patron) ? d.patron : ''; return r;
}
// Versiones anteriores tenían una sola lista sin decir el motivo. Se toma el más estricto: alergia.
export function dietaDesde(p = {}) {
  if (p.dieta) return limpiarDieta(p.dieta);
  const e = Array.isArray(p.evita) ? p.evita : [], a = { lacteo: ['lacteo'], gluten: ['gluten'], huevo: ['huevo'], nuez: ['mani', 'nuez'], pescado: ['pescado', 'marisco'] };
  return limpiarDieta({ alergias: e.flatMap(x => x === 'carne' ? [] : a[x] || ['otra']), preferencias: e.includes('carne') ? ['carne'] : [] });
}

// Qué hay que evitar. duro = importa también lo que "puede contener" y lo que no se sabe.
export function reglas(dieta) {
  const d = limpiarDieta(dieta), r = new Map(), pon = (ids, duro, motivo) => { for (const id of ids) if (!r.get(id)?.duro) r.set(id, { duro, motivo }); };
  pon(d.alergias.filter(x => x !== 'otra'), true, 'alergia'); pon(d.intolerancias, true, 'intolerancia');
  if (d.patron) pon(['carne', 'cerdo', 'vacuno', 'pescado', 'marisco', 'gelatina'], false, 'vegetariano');
  if (d.patron === 'vegano') pon(['lacteo', 'huevo', 'miel', 'animal'], false, 'vegano');
  pon(d.culturales.filter(x => !['halal', 'kosher'].includes(x)), false, 'cultural');
  // La app no puede saber si una carne tiene certificación, así que no la sugiere.
  if (d.culturales.includes('halal')) pon(['cerdo', 'alcohol', 'carne', 'vacuno', 'gelatina'], false, 'cultural');
  if (d.culturales.includes('kosher')) pon(['cerdo', 'marisco', 'carne', 'vacuno', 'gelatina'], false, 'cultural');
  pon(d.preferencias, false, 'preferencia');
  return { evitar: r, otra: d.alergias.includes('otra'), hay: r.size > 0 || d.alergias.includes('otra'),
    // Con una simple preferencia no se advierte por lo desconocido; con todo lo demás, sí.
    importa: d.alergias.includes('otra') || [...r.values()].some(x => x.motivo !== 'preferencia') };
}

/* ---------- Qué contiene cada cosa ---------- */
// Palabras que delatan un ingrediente en un nombre. Sirven para advertir, nunca para dar algo por apto.
const PISTAS = [
  ['lacteo', /\b(leche(?! de (almendra|soya|coco|avena|arroz))|lacte[oa]|yogur|yoghurt|queso|quesillo|ricotta|crema(?! de (almendra|mani|zapallo|verdura|cacahuate))|mantequilla(?! de (mani|almendra))|manjar|dulce de leche|helado(?! de agua)|milo|nesquik|chocolate|cappuccino|capuchino|latte|mocaccino|flan|cheesecake|tres leches|whey|suero|protein\+?|milk ?shake|kefir|chamyto|pizza|lasana|alfredo|bechamel|salsa blanca|parmesan[oa]?|cheddar|mozzarella|gouda|gauda|brie|barros|cheetos|nutella|trencito|sahne|super 8|triton|oreo|alfajor|cuchufli|chilenito|chocman|mankeke|kinder|ferrero|snickers|kit ?kat|m m s|bon o bon|prestigio|vizzio|mcflurry|cono|chomp|mega|danky|crazy|torta|kuchen|pie de|queque|muffin|brownie|donut|berlin|churro|waffle|panqueque|tiramisu|mousse|manjarate|suspiro|galletas?|galleton|bizcocho|obleas?|wafer|pan de pascua|croissant|cola de mono|frappe|quesadilla|nachos|pure|omelette de queso|pesto|toddy|privilegio|panqueques?|arroz con leche|barra de cereal|calugas?)\b/],
  ['gluten', /\b(trigo|avena|cebada|centeno|malta|pan|marraqueta|hallulla|dobladita|amasado|tostadas?|molde|brioche|ciabatta|baguette|focaccia|pita|fajita|tortilla(?! de (maiz|verdura|papa|huevo))|sopaipilla|croissant|medialuna|galletas?|galletitas?|galleton|oblea|wafer|cereal|cereales|chocapic|zucosos|trix|cheerios|fitness|estrellitas|mono balls|quadritos|granola|muesli|all bran|quaker|corn flakes|froot loops|choco krispis|milo|fideos?|tallarines|pasta|spaghetti|espagueti|noodles?|ramen|lasana|ravioles|canelones|noquis|cuscus|couscous|mote de trigo|mote con huesillo|mote|semola|seitan|harina|ulpo|empanada|pizza|completo|vienesa en pan|hamburguesa|burger|big mac|whopper|sandwich|churrasco|barros|chacarero|lomito|mechada italiana|as italiano|ave (palta|mayo)|subway|wrap|burrito|shawarma|choripan|nuggets|frit[oa] tipo kfc|apanad[oa]|empanizad[oa]|palitos de pescado|croquetas|wantan|arrollado primavera|gyozas|tempura|chaufa|chapsui|mongoliana|saltado|salsa de soya|cerveza|schop|michelada|fanschop|torta|kuchen|pie|queque|muffin|brownie|donut|berlin|churros?|alfajor|empolvado|calzones rotos|chilenito|cuchufli|panqueques?|waffle|pantrucas|bizcocho|brazo de reina|super 8|kit ?kat|triton|oreo|frac|morochas|alteza|niza|museo|kuky|gretel|tuareg|serranita|chocman|mankeke|gansito|privilegio|nik|barra de cereal|ramitas|humita|porotos con riendas|salsa blanca|bechamel|kanikama|cesar|sushi|caldillo|notburger|carne vegetal)\b/],
  ['huevo', /\b(huevos?|clara|yema|omelette|tortilla (de (verdura|papa)|espanola)|mayo|mayonesa|merengue|torta|kuchen|pie|queque|muffin|brownie|donut|berlin|churros?|panqueques?|waffle|flan|leche (asada|nevada)|suspiro|tiramisu|cheesecake|brazo de reina|bizcocho|pan de pascua|brioche|chilenito|alfajor|empolvado|calzones|galleta de champana|galletas?|helado|completo|churrasco italiano|lomito|as italiano|cesar|rusa|a lo pobre|chorrillana|empanada de pino|pastel de choclo|budin|croquetas|zapallitos rellenos|tempura|apanad[oa]|nuggets|chaufa|ramen|fideos al huevo|noquis|lasana|ravioles|marshmallows|tartaro|salsa tartara|big mac|whopper|mcpollo|pastel)\b/],
  ['mani', /\b(mani|cacahuates?|peanut|snickers|m m s|prestigio|mix de frutos|turron|granola|bon o bon|super 8|barra)\b/],
  ['nuez', /\b(nuez|nueces|almendras?|avellanas?|pistachos?|caju|castanas?|pecanas?|macadamia|frutos secos|nuss|nutella|ferrero|kinder|praline|mazapan|granola|muesli|pan de pascua|pesto|vizzio|turron|barra|cola de mono)\b/],
  ['soya', /\b(soya|soja|tofu|notmilk|notburger|notmayo|ades|edamame|miso|vegan[ao]|vegetal|carne vegetal|chapsui|mongoliana|chaufa|sushi|roll|ramen|gyozas|gohan|wantan|saltado|vienesa|salchicha|hamburguesa|nuggets|cecina|jamon|mortadela|mayo|mayonesa|chocolate|galletas?|oblea|margarina|barra de proteina|protein)\b/],
  ['pescado', /\b(pescados?|atun|jurel|salmon|merluza|pescada|reineta|congrio|corvina|trucha|tilapia|basa|sardinas?|anchoas?|anchoveta|bacalao|ceviche|caldillo|kanikama|surimi|sushi|roll|gohan|paila marina|cesar|pulmay|curanto|lenguado|albacora)\b/],
  ['marisco', /\b(mariscos?|camaron(es)?|choritos?|cholgas?|mejillones|machas?|almejas?|locos?|ostion(es)?|ostras?|pulpo|calamar(es)?|jaiba|cangrejo|centolla|piure|erizo|paila marina|paella|valenciana|curanto|pulmay|chupe de mariscos|kanikama|sushi|roll)\b/],
  ['sesamo', /\b(sesamo|ajonjoli|tahini|tahine|hummus|falafel|sushi|roll|gohan|poke|hamburguesa|pan de hamburguesa|big mac|whopper|shawarma|multisemilla|10 semillas?|multigrano|granola|halva)\b/],
  ['cerdo', /\b(cerdo|chancho|jamon|tocino|bacon|panceta|longaniza|chorizo|choripan|prietas?|morcilla|salame|salami|pepperoni|mortadela|pernil|costillar|chuleta|arrollado huaso|queso de cabeza|lomito|vienesa|salchicha|completo|barros jarpa|porotos con riendas|porotos granados|chorrillana|salchipapas|as italiano|pizza napolitana|gelatina|chicharron|manteca|pate|supremas|cazuela de cerdo|curanto|lentejas guisadas|garbanzos guisados)\b/],
  ['vacuno', /\b(vacuno|carne|posta|lomo|filete de vacuno|punta de ganso|sobrecostilla|plateada|asado|huachalomo|guatitas?|higado|churrasco|barros luco|chacarero|mechada|bistec|bolonesa|charqui|charquican|carbonada|tomatican|ajiaco|valdiviano|chairo|pino|pastel de papas|hamburguesa|big mac|whopper|cheeseburger|tacos?|burrito|anticucho|beef|pastel de choclo|zapallitos rellenos|papas rellenas|chapsui|mongoliana|saltado|cazuela)\b/],
  ['carne', /\b(pollo|pavo|ave|truto|pechuga|alitas|nuggets|cordero|pana|pate|gallina|kfc|mcpollo|shawarma|kebab|cazuela|conejo|pato|consome|caldo|sopa|croquetas|empanada|wantan|gyozas|arrollado|lasana|ravioles|handroll|subway|wrap)\b/],
  ['alcohol', /\b(cerveza|vino|pisco|piscola|ron|whisky|vodka|tequila|licor|espumante|champana$|terremoto|mojito|michelada|fanschop|borgona|schop|cola de mono|sour|roncola|irish cream|gin|aperitivo)\b/],
  ['miel', /\b(miel|honey)\b/],
  ['gelatina', /\b(gelatina|jalea|gomitas?|marshmallows?|malvas|calugas?|masticables?)\b/],
  ['legumbre', /\b(porotos?(?! verdes)|lentejas?|garbanzos?|hummus|falafel|arvejas? partidas?|lupino|soya|tofu)\b/],
];
const CARNES = ['cerdo', 'vacuno'];
export function pistasDe(texto) {
  const t = normal(texto), r = new Set(PISTAS.filter(([, re]) => re.test(t)).map(x => x[0]));
  if (CARNES.some(x => r.has(x))) r.add('carne');
  if (/sin gluten|gluten free/.test(t)) r.delete('gluten');
  if (/vegan|not ?(milk|burger|mayo|co)|vegetal/.test(t)) for (const x of ['lacteo', 'huevo', 'carne', 'cerdo', 'vacuno', 'pescado', 'marisco']) r.delete(x);
  // "Sin lactosa" sigue siendo leche: importa para quien tiene alergia.
  if (r.has('lacteo') || r.has('huevo') || r.has('miel')) r.add('animal');
  return r;
}
// Alimentos de un solo ingrediente y sin elaborar. Son los únicos cuya composición la app conoce por su nombre.
const SIMPLES = new Set(['platano', 'manzana', 'pera', 'naranja', 'mandarina o clementina', 'uva', 'frutilla', 'arandanos', 'frambuesas', 'moras', 'cerezas', 'guindas', 'durazno', 'nectarin', 'damasco', 'ciruela', 'kiwi', 'sandia', 'melon', 'pina', 'mango', 'papaya', 'chirimoya', 'lucuma', 'tuna', 'caqui', 'membrillo', 'nispero', 'higos', 'granada', 'pomelo', 'limon', 'maracuya', 'palta', 'tomate', 'lechuga', 'repollo', 'espinaca', 'acelga cocida', 'apio', 'betarraga cocida', 'zanahoria', 'pepino', 'brocoli cocido', 'coliflor cocida', 'porotos verdes', 'arvejas', 'choclo cocido', 'zapallo camote cocido', 'zapallo italiano', 'berenjena', 'pimenton', 'champinones', 'cebolla', 'alcachofa', 'esparragos', 'papa cocida', 'camote cocido', 'agua',
  'huevo cocido', 'pechuga de pollo cocida', 'truto corto de pollo', 'truto de ala', 'posta negra o rosada', 'lomo liso', 'lomo vetado', 'filete de vacuno', 'punta de ganso', 'sobrecostilla', 'plateada', 'asado de tira', 'huachalomo', 'chuleta de cerdo', 'costillar de cerdo', 'pulpa de cerdo', 'cordero asado', 'merluza al horno', 'reineta a la plancha', 'salmon a la plancha', 'corvina', 'trucha']);

// Ficha de composición: { contiene, puede, completo }. completo = la app conoce todos los ingredientes.
export function composicion(a) {
  if (a.contiene) return { contiene: new Set(a.contiene), puede: new Set(a.puede || []), completo: a.completo !== false && !a.envasado };
  const contiene = pistasDe([a.nombre, a.marca, a.alias, a.clave].filter(Boolean).join(' '));
  for (const x of a.alergenos || []) contiene.add(x);
  return { contiene, puede: new Set(a.trazas || []), completo: !a.propio && a.cat !== 'linea' && !a.marca && SIMPLES.has(normal(a.nombre)) };
}

// Resultado: 'evitar' (choca), 'dudoso' (falta información) o 'sinconflicto'. A propósito no existe un "seguro".
export function revisar(alimento, dieta) {
  const r = reglas(dieta), motivos = [], x = composicion(alimento); if (!r.hay) return { estado: 'sinconflicto', motivos };
  let dudoso = r.otra;
  for (const [id, { duro, motivo }] of r.evitar) {
    if (x.contiene.has(id)) motivos.push({ id, motivo }); else if (duro && x.puede.has(id)) dudoso = true;
  }
  if (motivos.length) return { estado: 'evitar', motivos };
  return { estado: dudoso || (r.importa && !x.completo) ? 'dudoso' : 'sinconflicto', motivos };
}
// Para sugerir un ingrediente de receta. Los envasados se aceptan si nada choca, pero siempre se pide leer la etiqueta.
export function sugerible(ingrediente, dieta) {
  const r = reglas(dieta), x = composicion(ingrediente); if (r.otra) return false;
  for (const [id, { duro }] of r.evitar) if (x.contiene.has(id) || (duro && x.puede.has(id))) return false;
  return true;
}
export const recetaPermitida = (ingredientes, dieta) => ingredientes.length > 0 && ingredientes.every(i => i && sugerible(i, dieta));

const PORQUE = { alergia: 'marcaste alergia', intolerancia: 'marcaste intolerancia', vegetariano: 'comes sin carnes', vegano: 'comes sin productos animales', cultural: 'lo evitas', preferencia: 'prefieres no comerlo' };
export function explicar(rev) {
  if (rev.estado === 'evitar') { const m = rev.motivos[0]; return `Contiene o suele contener ${nombreDe(m.id)}: ${PORQUE[m.motivo]}.`; }
  if (rev.estado === 'dudoso') return 'La app no conoce todos sus ingredientes. Revisa la etiqueta antes de comerlo.';
  return '';
}
