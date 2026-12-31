import { sumar } from './calculos.js';
import { IDEAS, pasosReceta } from './recetas.js';
import { revisar, recetaPermitida, explicar, dietaDesde, nombreDe, reglas } from './restricciones.js';
export { IDEAS };

// Valores aproximados por 100 g de lo que se come (cocido cuando corresponde).
// [id, nombre, kcal, proteína, carbohidratos, grasa, porción g, medida, contiene, pasillo, nombre de compra, factor comprado/comido]
const F = [
  ['marraqueta', 'Marraqueta', 270, 9, 55, 1.5, 100, '1 unidad', 'gluten', 'Pan y cereales'],
  ['integral', 'Pan integral', 250, 12, 43, 3.5, 60, '2 rebanadas', 'gluten', 'Pan y cereales'],
  ['tortillamaiz', 'Tortilla de maíz', 218, 5.7, 45, 2.9, 60, '2 unidades', '', 'Pan y cereales'],
  ['avena', 'Avena', 380, 13, 67, 7, 50, 'media taza', 'gluten', 'Pan y cereales'],
  ['granola', 'Granola', 460, 11, 64, 18, 40, 'un tercio de taza', 'gluten nuez', 'Pan y cereales'],
  ['arroz', 'Arroz cocido', 130, 2.7, 28, 0.3, 180, '1 taza', '', 'Despensa', 'Arroz', .36],
  ['fideos', 'Fideos cocidos', 157, 5.8, 31, 0.9, 200, '1 plato', 'gluten', 'Despensa', 'Fideos', .42],
  ['quinoa', 'Quínoa cocida', 120, 4.4, 21, 1.9, 180, '1 taza', '', 'Despensa', 'Quínoa', .36],
  ['lentejas', 'Lentejas cocidas', 116, 9, 20, 0.4, 250, '1 plato', '', 'Despensa', 'Lentejas', .42],
  ['porotos', 'Porotos cocidos', 127, 8.7, 23, 0.5, 250, '1 plato', '', 'Despensa', 'Porotos', .42],
  ['garbanzos', 'Garbanzos cocidos', 164, 8.9, 27, 2.6, 200, '1 plato', '', 'Despensa', 'Garbanzos', .42],
  ['mani', 'Mantequilla de maní', 590, 24, 22, 49, 20, '1 cucharada', 'nuez', 'Despensa'],
  ['nueces', 'Nueces', 654, 15, 14, 65, 25, '1 puñado', 'nuez', 'Despensa'],
  ['aceite', 'Aceite de oliva', 884, 0, 0, 100, 10, '1 cucharada', '', 'Despensa'],
  ['atun', 'Atún al agua', 116, 26, 0, 0.8, 120, '1 lata', 'pescado', 'Despensa'],
  ['jurel', 'Jurel en conserva', 156, 23, 0, 6.3, 120, 'media lata', 'pescado', 'Despensa'],
  ['pollo', 'Pechuga de pollo cocida', 165, 31, 0, 3.6, 130, '1 filete', 'carne', 'Carnes y proteínas', 'Pechuga de pollo', 1.35],
  ['truto', 'Truto de pollo cocido', 200, 25, 0, 11, 130, '1 presa', 'carne', 'Carnes y proteínas', 'Truto de pollo', 1.6],
  ['posta', 'Posta cocida', 190, 29, 0, 8, 130, '1 bistec', 'carne', 'Carnes y proteínas', 'Posta', 1.35],
  ['molida', 'Carne molida cocida', 230, 26, 0, 14, 120, 'media taza', 'carne', 'Carnes y proteínas', 'Carne molida baja en grasa', 1.35],
  ['salmon', 'Salmón cocido', 206, 22, 0, 12, 140, '1 filete', 'pescado', 'Carnes y proteínas', 'Salmón', 1.25],
  ['merluza', 'Merluza cocida', 105, 22, 0, 1.5, 150, '1 filete', 'pescado', 'Carnes y proteínas', 'Merluza', 1.25],
  ['tofu', 'Tofu firme', 144, 15, 3, 9, 150, 'medio bloque', '', 'Carnes y proteínas'],
  ['huevo', 'Huevo', 150, 12.6, 1, 10.5, 110, '2 unidades', 'huevo', 'Carnes y proteínas'],
  ['leche', 'Leche semidescremada', 47, 3.3, 4.8, 1.6, 250, '1 vaso', 'lacteo', 'Lácteos'],
  ['yogur', 'Yogur natural', 61, 3.5, 4.7, 3.3, 170, '1 unidad', 'lacteo', 'Lácteos'],
  ['griego', 'Yogur griego sin azúcar', 75, 9, 4, 2.5, 170, '1 unidad', 'lacteo', 'Lácteos'],
  ['quesillo', 'Quesillo', 170, 13, 4, 11, 60, '2 tajadas', 'lacteo', 'Lácteos'],
  ['soya', 'Bebida de soya', 43, 3.3, 3, 1.8, 250, '1 vaso', '', 'Lácteos'],
  ['platano', 'Plátano', 89, 1.1, 23, 0.3, 120, '1 unidad', '', 'Frutas y verduras'],
  ['manzana', 'Manzana', 52, 0.3, 14, 0.2, 170, '1 unidad', '', 'Frutas y verduras'],
  ['naranja', 'Naranja', 47, 0.9, 12, 0.1, 160, '1 unidad', '', 'Frutas y verduras'],
  ['berries', 'Arándanos', 57, 0.7, 14, 0.3, 80, 'media taza', '', 'Frutas y verduras'],
  ['palta', 'Palta', 160, 2, 8.5, 14.7, 70, 'media unidad', '', 'Frutas y verduras'],
  ['tomate', 'Tomate', 18, 0.9, 3.9, 0.2, 120, '1 unidad', '', 'Frutas y verduras'],
  ['ensalada', 'Ensalada verde', 20, 1.3, 3.6, 0.2, 100, '1 plato', '', 'Frutas y verduras', 'Lechuga, repollo o espinaca'],
  ['zanahoria', 'Zanahoria', 41, 0.9, 9.6, 0.2, 80, '1 unidad', '', 'Frutas y verduras'],
  ['brocoli', 'Brócoli cocido', 35, 2.4, 7, 0.4, 120, '1 taza', '', 'Frutas y verduras', 'Brócoli', 1.1],
  ['papa', 'Papa cocida', 87, 1.9, 20, 0.1, 200, '2 medianas', '', 'Frutas y verduras', 'Papas', 1.1],
  ['cebolla', 'Cebolla', 40, 1.1, 9.3, 0.1, 50, 'media unidad', '', 'Frutas y verduras'],
  ['pimenton', 'Pimentón', 31, 1, 6, 0.3, 80, 'media unidad', '', 'Frutas y verduras'],
  ['zapallo', 'Zapallo', 34, 0.9, 8, 0.1, 150, '1 trozo', '', 'Frutas y verduras'],
  ['zapallito', 'Zapallo italiano', 17, 1.2, 3.1, 0.3, 200, '1 unidad', '', 'Frutas y verduras'],
  ['choclo', 'Choclo', 96, 3.4, 19, 1.5, 90, 'media taza', '', 'Frutas y verduras'],
  ['espinaca', 'Espinaca', 23, 2.9, 3.6, 0.4, 80, '2 puñados', '', 'Frutas y verduras'],
  ['champinon', 'Champiñones', 22, 3.1, 3.3, 0.3, 80, '5 unidades', '', 'Frutas y verduras'],
  ['porotosverdes', 'Porotos verdes', 35, 1.9, 7.9, 0.3, 120, '1 taza', '', 'Frutas y verduras'],
  ['betarraga', 'Betarraga cocida', 44, 1.7, 10, 0.2, 100, '1 unidad', '', 'Frutas y verduras', 'Betarraga'],
  ['camote', 'Camote cocido', 90, 2, 20.7, 0.1, 200, '1 unidad', '', 'Frutas y verduras', 'Camote', 1.15],
  ['pepino', 'Pepino', 15, 0.7, 3.6, 0.1, 100, 'media unidad', '', 'Frutas y verduras'],
  ['repollo', 'Repollo', 25, 1.3, 5.8, 0.1, 100, '1 taza', '', 'Frutas y verduras'],
  ['arvejas', 'Arvejas', 84, 5.4, 14.5, 0.4, 80, 'media taza', '', 'Frutas y verduras'],
  ['frutilla', 'Frutillas', 32, 0.7, 7.7, 0.3, 150, '8 unidades', '', 'Frutas y verduras'],
  ['kiwi', 'Kiwi', 61, 1.1, 14.7, 0.5, 150, '2 unidades', '', 'Frutas y verduras'],
  ['pera', 'Pera', 57, 0.4, 15, 0.1, 170, '1 unidad', '', 'Frutas y verduras'],
  ['durazno', 'Durazno', 39, 0.9, 9.5, 0.3, 150, '1 unidad', '', 'Frutas y verduras'],
  ['uva', 'Uvas', 69, 0.7, 18, 0.2, 100, '1 racimo chico', '', 'Frutas y verduras'],
  ['mote', 'Mote de trigo cocido', 120, 3.5, 25, 0.6, 200, '1 taza', 'gluten', 'Despensa', 'Mote de trigo'],
  ['cuscus', 'Cuscús cocido', 115, 3.8, 23, 0.2, 200, '1 taza', 'gluten', 'Despensa', 'Cuscús', .42],
  ['harinatostada', 'Harina tostada', 385, 12, 75, 4, 40, '3 cucharadas', 'gluten', 'Despensa'],
  ['salsatomate', 'Salsa de tomate', 40, 1.5, 8, 0.4, 100, 'media taza', '', 'Despensa'],
  ['miel', 'Miel', 310, 0.3, 80, 0, 10, '1 cucharadita', '', 'Despensa'],
  ['chia', 'Chía', 480, 17, 40, 31, 30, '2 cucharadas', '', 'Despensa'],
  ['almendras', 'Almendras', 590, 21, 21, 50, 20, '1 puñado', 'nuez', 'Despensa'],
  ['cacao', 'Cacao amargo', 330, 22, 33, 13, 10, '1 cucharada', '', 'Despensa'],
  ['hummus', 'Hummus', 192, 6.9, 16, 9.7, 80, '4 cucharadas', '', 'Despensa'],
  ['pita', 'Pan pita', 275, 9, 55, 1.2, 75, '1 unidad', 'gluten', 'Pan y cereales'],
  ['tortillatrigo', 'Tortilla de trigo', 300, 8, 50, 7.5, 70, '2 unidades', 'gluten', 'Pan y cereales'],
  ['pavo', 'Pechuga de pavo cocida', 150, 29, 0, 3.5, 140, '1 filete', 'carne', 'Carnes y proteínas', 'Pechuga de pavo', 1.35],
  ['cerdo', 'Lomo de cerdo cocido', 190, 28, 0, 8, 140, '1 filete', 'carne', 'Carnes y proteínas', 'Lomo de cerdo', 1.35],
  ['reineta', 'Reineta cocida', 130, 23, 0, 4, 160, '1 filete', 'pescado', 'Carnes y proteínas', 'Reineta', 1.25],
  ['camaron', 'Camarones', 99, 24, 0.2, 0.3, 150, '1 taza', 'pescado', 'Carnes y proteínas'],
  ['quesofresco', 'Queso fresco', 200, 14, 3.5, 14.5, 50, '2 tajadas', 'lacteo', 'Lácteos'],
  ['mantecoso', 'Queso mantecoso', 340, 24, 2, 26.5, 30, '1 lámina', 'lacteo', 'Lácteos'],
  ['ricotta', 'Ricotta', 140, 11, 4, 9, 100, 'media taza', 'lacteo', 'Lácteos'],
  // Solo para registrar: no aparecen en el plan sugerido.
  ['completo', 'Completo italiano', 240, 7, 24, 13, 220, '1 unidad', 'gluten carne', ''],
  ['empanada', 'Empanada de pino', 260, 9, 31, 11, 230, '1 unidad', 'gluten carne', ''],
  ['pizza', 'Pizza', 266, 11, 33, 10, 200, '2 trozos', 'gluten lacteo', ''],
  ['hamburguesa', 'Hamburguesa', 255, 13, 24, 12, 220, '1 unidad', 'gluten carne', ''],
  ['papasfritas', 'Papas fritas', 312, 3.4, 41, 15, 120, '1 porción', '', ''],
  ['cazuela', 'Cazuela de pollo', 75, 6, 8, 2, 450, '1 plato', 'carne', ''],
  ['bebida', 'Bebida con azúcar', 42, 0, 10.6, 0, 350, '1 lata', '', ''],
  ['galletas', 'Galletas dulces', 480, 6, 67, 21, 40, '4 unidades', 'gluten', ''],
  ['jamon', 'Jamón de pavo', 105, 17, 3, 3, 40, '2 láminas', 'carne', 'Carnes y proteínas'],
  ['queso', 'Queso gauda', 356, 25, 2, 27, 30, '1 lámina', 'lacteo', ''],
];
// Composición de cada ingrediente. contiene = siempre. puede = según la marca o por contaminación cruzada.
const CONTIENE = {
  marraqueta: 'gluten', integral: 'gluten', avena: 'gluten', granola: 'gluten nuez', fideos: 'gluten', mote: 'gluten', cuscus: 'gluten', harinatostada: 'gluten', pita: 'gluten', tortillatrigo: 'gluten',
  mani: 'mani', nueces: 'nuez', almendras: 'nuez', tofu: 'soya legumbre', soya: 'soya', hummus: 'sesamo legumbre', lentejas: 'legumbre', porotos: 'legumbre', garbanzos: 'legumbre',
  atun: 'pescado', jurel: 'pescado', salmon: 'pescado', merluza: 'pescado', reineta: 'pescado', camaron: 'marisco', huevo: 'huevo animal', miel: 'miel animal',
  pollo: 'carne', truto: 'carne', pavo: 'carne', posta: 'carne vacuno', molida: 'carne vacuno', cerdo: 'carne cerdo', jamon: 'carne',
  leche: 'lacteo animal', yogur: 'lacteo animal', griego: 'lacteo animal', quesillo: 'lacteo animal', quesofresco: 'lacteo animal', mantecoso: 'lacteo animal', ricotta: 'lacteo animal', queso: 'lacteo animal',
  completo: 'gluten carne cerdo huevo', empanada: 'gluten carne vacuno huevo', pizza: 'gluten lacteo', hamburguesa: 'gluten carne vacuno', cazuela: 'carne', galletas: 'gluten',
};
const PUEDE = {
  marraqueta: 'lacteo soya sesamo huevo', integral: 'lacteo soya sesamo huevo nuez mani', pita: 'lacteo soya sesamo', tortillatrigo: 'lacteo soya', tortillamaiz: 'gluten soya', avena: 'soya nuez mani lacteo', granola: 'mani soya sesamo lacteo miel', quinoa: 'gluten', harinatostada: 'soya nuez mani',
  fideos: 'huevo soya', cuscus: 'soya', mote: 'soya', arroz: '', mani: 'nuez soya sesamo', nueces: 'mani sesamo', almendras: 'mani sesamo', chia: 'gluten sesamo nuez mani', cacao: 'lacteo soya nuez mani gluten', hummus: 'gluten soya lacteo', tofu: 'gluten', soya: 'gluten nuez',
  lentejas: 'gluten soya', porotos: 'gluten soya', garbanzos: 'gluten soya', atun: 'soya', jurel: 'soya', salsatomate: 'gluten soya lacteo', jamon: 'gluten soya lacteo huevo cerdo', camaron: 'pescado', salmon: 'marisco', merluza: 'marisco', reineta: 'marisco',
  completo: 'lacteo soya sesamo', empanada: 'lacteo soya', pizza: 'carne cerdo soya', hamburguesa: 'lacteo huevo soya sesamo', papasfritas: 'gluten lacteo huevo', cazuela: 'gluten lacteo huevo', galletas: 'lacteo huevo soya nuez mani sesamo',
};
// Vienen con etiqueta: la app siempre recuerda leerla.
const CON_ETIQUETA = new Set('marraqueta integral tortillamaiz avena granola arroz fideos quinoa lentejas porotos garbanzos mani nueces aceite atun jurel tofu leche yogur griego quesillo soya mote cuscus harinatostada salsatomate miel chia almendras cacao hummus pita tortillatrigo camaron quesofresco mantecoso ricotta molida jamon queso completo empanada pizza hamburguesa papasfritas cazuela bebida galletas'.split(' '));
// Cuánto hay que comprar para obtener la parte que se come (cáscaras, cuescos). Aproximado (*).
const COMPRAR = { platano: 1.5, naranja: 1.4, palta: 1.35, manzana: 1.1, pera: 1.1, kiwi: 1.2, durazno: 1.15, zapallo: 1.25, choclo: 1.6, cebolla: 1.1, zanahoria: 1.1, pimenton: 1.2, betarraga: 1.2, pepino: 1.1, repollo: 1.2, ensalada: 1.2, brocoli: 1.4, papa: 1.2, camote: 1.25, frutilla: 1.05, uva: 1.05, huevo: 1 };
const palabras = t => (t || '').split(' ').filter(Boolean);
export const ALIMENTOS = Object.fromEntries(F.map(([id, nombre, kcal, p, c, g, porcion, medida, , pasillo, compra, factor]) =>
  [id, { id, nombre, kcal, p, c, g, porcion, medida, contiene: palabras(CONTIENE[id]), puede: palabras(PUEDE[id]), envasado: CON_ETIQUETA.has(id), completo: true, pasillo, compra: compra || nombre, factor: COMPRAR[id] || factor || 1 }]));

export function nutrientes(id, gramos) {
  const a = ALIMENTOS[id], k = gramos / 100;
  return { kcal: Math.round(a.kcal * k), p: Math.round(a.p * k), c: Math.round(a.c * k), g: Math.round(a.g * k) };
}

export const PRESUPUESTOS = [
  [1, 'Bajo', 'Legumbres, huevos, avena, jurel, fruta de temporada'],
  [2, 'Medio', 'Suma pollo, atún, palta y yogur griego'],
  [3, 'Alto', 'Suma salmón, posta, quínoa y arándanos'],
];
export const BLOQUES = { desayuno: 'Desayuno', almuerzo: 'Almuerzo', once: 'Once', cena: 'Cena', extra: 'Colación' };

// Hábitos: [texto, grupo, consejo, contiene, puede contener, otras ideas]
// mas = va bien seguido · modera = cuida cantidad o frecuencia · vez = mejor de vez en cuando
// El consejo no nombra otros alimentos. Los que propone van en "otras ideas", como ids de ALIMENTOS, y se filtran igual que las recetas.
// No cambies el orden: las respuestas se guardan por posición. Agrega las nuevas al final.
const pan = [
  ['Pan blanco o marraqueta', 'modera', 'Acompáñalo con algo que tenga proteína para que te llene más.', 'gluten', 'lacteo soya sesamo huevo', ['integral', 'huevo', 'palta']],
  ['Pan integral', 'mas', 'Aporta más fibra que el blanco.', 'gluten', 'lacteo soya sesamo huevo nuez mani', []],
  ['Huevos', 'mas', 'Aportan proteína y son rápidos de preparar.', 'huevo animal', '', []],
  ['Palta', 'mas', 'Aporta grasas insaturadas. Media unidad es una porción.', '', '', []],
  ['Queso', 'modera', 'Tiene proteína y calcio, y también sal.', 'lacteo animal', '', ['quesillo']],
  ['Jamón, vienesas o cecinas', 'vez', 'Son carnes procesadas y suelen tener sellos de advertencia.', 'carne cerdo', 'gluten soya lacteo huevo', ['huevo', 'pollo', 'atun', 'hummus']],
];
export const CUESTIONARIO = {
  desayuno: [...pan,
    ['Avena', 'mas', 'Es un cereal integral y aporta fibra.', 'gluten', 'soya nuez mani lacteo', []],
    ['Leche o yogur sin azúcar', 'mas', 'Las guías chilenas los recomiendan en todas las etapas de la vida.', 'lacteo animal', '', []],
    ['Fruta', 'mas', 'Entera aporta más fibra que en jugo.', '', '', []],
    ['Cereales azucarados', 'vez', 'Suelen tener mucha azúcar.', 'gluten', 'lacteo soya nuez mani miel', ['avena', 'platano']],
    ['Jugo, bebida o té con azúcar', 'modera', 'Puedes bajar el azúcar de a poco. Las guías chilenas proponen agua para el día a día.', '', '', []],
    ['Casi nunca desayuno', 'modera', 'No es obligatorio. Si te da hambre a media mañana, deja algo simple a mano.', '', '', []]],
  almuerzo: [
    ['Arroz, fideos o papas', 'modera', 'Son buena energía. Acompáñalos con verduras.', '', 'gluten huevo soya', []],
    ['Porotos, lentejas o garbanzos', 'mas', 'Las guías chilenas invitan a comerlos todas las veces que puedas.', 'legumbre', 'gluten soya', []],
    ['Pollo o pavo', 'mas', 'Aportan proteína con poca grasa.', 'carne', '', []],
    ['Pescado', 'mas', 'Las guías chilenas invitan a comer más, de lugares autorizados. En lata también cuenta.', 'pescado', 'marisco', []],
    ['Carne roja', 'modera', 'Aporta hierro y proteína. Prefiere cortes con poca grasa.', 'carne vacuno', '', []],
    ['Ensaladas o verduras', 'mas', 'Mientras más colores, mejor.', '', '', []],
    ['Cazuela o comida casera', 'mas', 'Cocinar en casa te deja elegir los ingredientes.', 'carne', 'gluten lacteo huevo soya cerdo vacuno', []],
    ['Frituras', 'vez', 'Al horno o en freidora de aire usan menos aceite.', '', 'gluten huevo lacteo soya pescado marisco', []],
    ['Completos, pizza o comida rápida', 'vez', 'Se disfrutan igual si no son lo de todos los días.', 'gluten carne cerdo', 'lacteo huevo soya sesamo', []],
    ['Bebidas azucaradas', 'vez', 'Para el día a día, las guías chilenas proponen agua.', '', '', []],
    ['A veces me salto el almuerzo', 'modera', 'Deja algo listo la noche anterior para los días apurados.', '', '', []]],
  once: [...pan,
    ['Atún, jurel o pollo', 'mas', 'Convierten la once en una comida más completa.', 'pescado carne', 'soya', []],
    ['Té o café', 'modera', 'Si te cuesta dormir, evita el café en la tarde.', '', '', []],
    ['Mermelada, manjar o miel', 'modera', 'Una cucharada es una porción.', '', 'lacteo miel animal', ['palta', 'mani']],
    ['Galletas, queque o pasteles', 'vez', 'Se disfrutan más cuando son algo especial.', 'gluten huevo lacteo animal', 'soya nuez mani sesamo miel', ['frutilla', 'yogur']],
    ['Ceno una comida caliente', 'mas', 'Buena opción para repartir la comida en el día.', '', '', []],
    ['A veces no como nada en la noche', 'modera', 'Si te da hambre más tarde, algo simple ayuda.', '', '', []]],
};
const opcion = ([texto, grupo, consejo, contiene, puede, ideas]) => ({ texto, grupo, consejo, ideas, nombre: texto, contiene: palabras(contiene), puede: palabras(puede), completo: true });

// Revisa cada recomendación con las mismas reglas que las recetas. Lo que choca nunca sale como consejo:
// se muestra aparte, para que la persona vea que lo marcó y que su restricción manda.
export function analizarHabitos(respuestas = {}, dieta = {}) {
  const r = { mas: [], modera: [], vez: [], sumar: [], conflicto: [] }, vistos = new Set();
  const consejo = o => { const ok = o.ideas.map(id => ALIMENTOS[id]).filter(a => recetaPermitida([a], dieta)).map(a => a.nombre.toLowerCase()); return o.consejo + (ok.length ? ` Otras ideas: ${ok.join(', ')}.` : ''); };
  for (const [bloque, elegidas] of Object.entries(respuestas)) for (const i of elegidas || []) {
    const fila = CUESTIONARIO[bloque]?.[i]; if (!fila) continue; const o = opcion(fila); if (vistos.has(o.texto)) continue; vistos.add(o.texto);
    const v = revisar(o, dieta);
    if (v.estado === 'sinconflicto') r[o.grupo].push({ texto: o.texto, consejo: consejo(o) });
    else r.conflicto.push({ texto: o.texto, estado: v.estado, consejo: v.estado === 'evitar' ? explicar(v) : puedeTraer(o, dieta) });
  }
  // Cosas que la persona no marcó y que no chocan con nada.
  for (const ops of Object.values(CUESTIONARIO)) for (const fila of ops) {
    const o = opcion(fila); if (o.grupo !== 'mas' || vistos.has(o.texto) || revisar(o, dieta).estado !== 'sinconflicto') continue;
    vistos.add(o.texto); r.sumar.push({ texto: o.texto, consejo: consejo(o) });
  }
  r.sumar = r.sumar.slice(0, 5); return r;
}
function puedeTraer(o, dieta) {
  const x = [...reglas(dieta).evitar].filter(([id, v]) => v.duro && o.puede.includes(id)).map(([id]) => nombreDe(id));
  return x.length ? `Según la receta o la marca puede traer ${x.join(', ')}. Revisa la etiqueta antes de comerlo.` : explicar({ estado: 'dudoso' });
}

// Cómo se reparte la energía según lo que la persona come en la noche.
const REPARTO = {
  ambas: { desayuno: .22, almuerzo: .31, once: .16, cena: .21, extra: .1 },
  once: { desayuno: .25, almuerzo: .35, once: .27, extra: .13 },
  cena: { desayuno: .25, almuerzo: .35, cena: .27, extra: .13 },
};
export const NOCHES = [['ambas', 'Once y también cena', 'Una once más liviana y un plato en la noche.'], ['once', 'Solo once', 'La once queda más contundente.'], ['cena', 'Solo cena', 'Un plato de comida en la noche.']];
export const bloquesDe = p => Object.keys(REPARTO[p.noche] || REPARTO.ambas);

// Recetas que no chocan con ninguna restricción. Si no alcanza el presupuesto se usan otras más caras; si no hay, la lista queda vacía.
export function ideasPosibles(bloque, presupuesto, dieta = {}) {
  const ok = IDEAS[bloque].filter(([, , al]) => recetaPermitida(Object.keys(al).map(id => ALIMENTOS[id]), dieta));
  const alcance = ok.filter(([, nivel]) => nivel <= (presupuesto || 3));
  return alcance.length ? alcance : ok;
}

// Lo que más se nota en un plato: sirve para no comer lo mismo dos veces seguidas.
const FUERTES = ['pollo', 'truto', 'pavo', 'posta', 'molida', 'cerdo', 'salmon', 'merluza', 'reineta', 'jurel', 'atun', 'camaron', 'lentejas', 'porotos', 'garbanzos', 'tofu', 'huevo', 'griego', 'avena', 'ricotta', 'quesillo', 'yogur', 'leche', 'soya'];
const FAMILIA = { truto: 'pollo', pavo: 'pollo', molida: 'posta', reineta: 'merluza', griego: 'yogur' };
const fuerte = idea => { const f = FUERTES.find(x => x in idea[2]); return FAMILIA[f] || f || Object.keys(idea[2])[0]; };
const azar = semilla => { let x = semilla >>> 0; return () => { x = x + 0x6D2B79F5 >>> 0; let t = Math.imul(x ^ x >>> 15, 1 | x); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const semillaDe = t => [...String(t)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) >>> 0;

// Cada vuelta usa todas las ideas una vez, en otro orden. Al empezar otra vuelta, lo recién comido queda para el final.
const memoria = new Map(), claves = new WeakMap();
const claveDieta = p => { const d = dietaDesde(p); return JSON.stringify([d.alergias, d.intolerancias, d.patron, d.culturales, d.preferencias]); };
const llaveDe = (p, bloque, n) => { let k = claves.get(p); if (!k) claves.set(p, k = claveDieta(p)); return [bloque, n, p.presupuesto, p.noche, p.semilla, k].join('|'); };
function vuelta(p, bloque, n) {
  const llave = llaveDe(p, bloque, n); if (memoria.has(llave)) return memoria.get(llave);
  const ideas = ideasPosibles(bloque, p.presupuesto, dietaDesde(p)), L = ideas.length, r = azar(semillaDe(llave)), orden = [];
  const previa = n > 0 ? vueltaSimple(p, bloque, n - 1) : [], recientes = new Set(previa.slice(-Math.floor(L / 2)));
  let quedan = ideas.map(x => [r() + (recientes.has(x) ? 1 : 0), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  // Almuerzo se decide primero; la once y la cena miran lo que ya se comió ese día.
  const antes = { once: ['desayuno', 'almuerzo'], cena: ['almuerzo', 'once'] }[bloque]?.filter(b => bloquesDe(p).includes(b)) || [];
  while (quedan.length) {
    const dia = n * L + orden.length, hoy = antes.map(b => ideaDelDia(p, b, dia)).filter(Boolean).map(fuerte), ayer = fuerte(orden.at(-1) || previa.at(-1) || ideas[0]);
    const i = [x => !hoy.includes(fuerte(x)) && fuerte(x) !== ayer, x => !hoy.includes(fuerte(x)), x => fuerte(x) !== ayer, () => true].map(f => quedan.slice(0, Math.max(6, Math.ceil(L / 2))).findIndex(f)).find(k => k >= 0);
    orden.push(quedan.splice(i, 1)[0]);
  }
  memoria.set(llave, orden); return orden;
}
const vueltaSimple = (p, bloque, n) => memoria.get(llaveDe(p, bloque, n)) || vuelta(p, bloque, n);
const EPOCA = 20800; // punto de partida para contar vueltas
function ideaDelDia(p, bloque, dia, otra = 0) {
  const L = ideasPosibles(bloque, p.presupuesto, dietaDesde(p)).length; if (!L) return null;
  const v = vuelta(p, bloque, Math.floor(dia / L));
  // "Otra idea" salta media vuelta, para no adelantar lo que toca mañana.
  return v[(dia % L + (otra ? Math.floor(L / 2) + otra - 1 : 0)) % L];
}

// Sin metas (modo de hábitos) se muestran las cantidades de la receta, sin ajustarlas a la persona.
// Si no hay ninguna receta compatible, el momento queda como { vacio: true }: nunca se rellena con algo que choque.
export function menuDelDia(p, metas, numeroDia, otras = {}) {
  // La memoria se vacía solo entre menús: hacerlo a mitad de camino obligaba a recalcular todo una y otra vez.
  if (memoria.size > 4000) memoria.clear();
  // La cuenta parte de nuevo cada 84 días: así el cálculo no crece con los años, tampoco con pocas recetas posibles.
  const parte = REPARTO[p.noche] || REPARTO.ambas, dia = Math.max(0, numeroDia - EPOCA) % 84;
  return Object.keys(parte).map(bloque => {
    const idea = ideaDelDia(p, bloque, dia, otras[bloque] || 0); if (!idea) return { bloque, vacio: true, items: [], kcal: 0, p: 0, c: 0, g: 0 };
    const [nombre, , al, tecnicas, servir] = idea, base = sumar(Object.entries(al).map(([id, g]) => nutrientes(id, g)));
    if (!metas) { const items = Object.entries(al).map(([id, gramos]) => ({ id, gramos })); return { bloque, nombre, items, tecnicas, servir, ...base }; }
    const k = Math.min(2.2, Math.max(.45, metas.kcal * parte[bloque] / base.kcal));
    // Si el plato trae mucha más proteína de la que hace falta, se achica la carne y crece el acompañamiento.
    const magro = id => ALIMENTOS[id].p * 4 > ALIMENTOS[id].kcal * .33, kc = f => sumar(Object.entries(al).filter(([id]) => magro(id) === f).map(([id, g]) => nutrientes(id, g))), M = kc(true), R = kc(false);
    // Con metas altas de proteína, el almuerzo y la cena compensan a los momentos que casi no traen.
    const alta = metas.p * 4 > metas.kcal * .2, holgura = alta ? 2 : 1.25; let km = k, kr = k; const sobra = base.p * k / (metas.p * parte[bloque] * holgura);
    if (sobra > 1 && M.kcal && R.kcal) { km = Math.max(k * .6, k / sobra); kr = Math.min(k * 1.7, (metas.kcal * parte[bloque] - M.kcal * km) / R.kcal); km = Math.min(k, Math.max(km, (metas.kcal * parte[bloque] - R.kcal * kr) / M.kcal)); }
    // Si le falta, crece la carne, el pescado o el yogur griego y se achica el acompañamiento, con las mismas calorías.
    // Topes: porciones razonables (250 g de carne o pescado ya cocidos, 350 g de yogur, 3 huevos) y al menos la mitad del acompañamiento.
    if (sobra * holgura < (alta ? 1.4 : 1) && M.kcal && R.kcal) {
      const E = metas.kcal * parte[bloque], P = metas.p * parte[bloque] * (alta ? 1.4 : 1.08), det = M.p * R.kcal - R.p * M.kcal, cabe = Math.min(...Object.entries(al).filter(([id]) => magro(id)).map(([id, g]) => (id === 'huevo' ? 165 : ALIMENTOS[id].pasillo === 'Carnes y proteínas' ? 250 : id === 'griego' ? 350 : 200) / g));
      if (det > 0) { const kmax = Math.max(k, Math.min(cabe, (E - R.kcal * k * .5) / M.kcal)); km = Math.min(kmax, Math.max(k, (P * R.kcal - R.p * E) / det)); kr = (E - M.kcal * km) / R.kcal; }
    }
    const items = Object.entries(al).map(([id, g]) => ({ id, gramos: Math.max(5, Math.round(g * (magro(id) ? km : kr) / 5) * 5) }));
    return { bloque, nombre, items, tecnicas, servir, ...sumar(items.map(i => nutrientes(i.id, i.gramos))) };
  });
}
const CORTO = Object.fromEntries(F.map(([id, nombre, , , , , , , , , compra]) => [id, (compra || nombre).toLowerCase().replace(/ (cocid[oa]s?|en conserva|al agua|natural|sin azúcar|firme|semidescremada|de trigo|baja en grasa)/g, '').replace('lechuga, repollo o espinaca', 'las hojas verdes')]));
for (const id in CORTO) { // con su artículo: "la cebolla", "los porotos"
  const x = CORTO[id], w = x.split(' ')[0]; if (!/^(el|la|los|las) /.test(x)) CORTO[id] = `${/^(nueces)$|as$/.test(w) ? 'las' : /[oe]s$/.test(w) ? 'los' : /a$|^(leche|miel|carne)$/.test(w) ? 'la' : 'el'} ${x}`;
}
// Ingredientes que vienen con etiqueta: hay que leerla si existe una alergia o intolerancia.
export const leerEtiquetas = c => c.items.map(i => ALIMENTOS[i.id]).filter(a => a.envasado).map(a => a.compra.toLowerCase());
export const recetaDe = c => pasosReceta(c.tecnicas, c.servir, c.items, CORTO);

// El aceite va en gramos: sus valores son por 100 g y 10 ml pesan cerca de 9 g.
export const EN_ML = ['leche', 'soya'];
export function listaCompras(p, metas, desde) {
  const total = {};
  for (let d = 0; d < 7; d++) for (const c of menuDelDia(p, metas, desde + d)) for (const { id, gramos } of c.items)
    total[id] = (total[id] || 0) + gramos * ALIMENTOS[id].factor;
  const pasillos = {};
  for (const [id, g] of Object.entries(total)) {
    const a = ALIMENTOS[id];
    const liquido = EN_ML.includes(id), u = liquido ? ['ml', 'L'] : ['g', 'kg'];
    const cant = id === 'huevo' ? `${Math.ceil(g / 55)} unidades` : g >= 1000 ? `${(Math.ceil(g / 100) / 10).toString().replace('.', ',')} ${u[1]}` : `${Math.ceil(g / 10) * 10} ${u[0]}`;
    (pasillos[a.pasillo] ||= []).push({ id, nombre: a.compra, cant });
  }
  return pasillos;
}
