// Crea datos/productos-cl.txt a partir del archivo oficial de Open Food Facts ya filtrado por Chile.
// Uso: node herramientas/crear-productos.mjs chile.tsv     (el filtro está descrito en README.md)
import { readFileSync, writeFileSync } from 'node:fs';
import { normal } from '../js/alimentos.js';
const [cab, ...filas] = readFileSync(process.argv[2], 'utf8').trim().split('\n').map(l => l.replace(/\r$/, '').split('\t'));
const X = filas.map(f => Object.fromEntries(cab.map((k, i) => [k, f[i] || ''])));
const num = v => v === '' ? NaN : Number(v), r1 = x => Math.round(x * 10) / 10;
const limpiar = s => s.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#0?39;|&apos;/g, '’').replace(/&[a-z]+;/g, ' ').replace(/[\t|<>]/g, ' ').replace(/[®™©]/g, '').replace(/\s+/g, ' ').replace(/^[\s,.\-–*]+|[\s,\-–*]+$/g, '').trim();
const titulo = s => { if (s.replace(/[^A-ZÁÉÍÓÚÑ]/g, '').length > s.replace(/[^a-záéíóúñA-ZÁÉÍÓÚÑ]/g, '').length * .6 && s.length > 4) s = s.toLowerCase(); return s[0].toUpperCase() + s.slice(1); };

// Una marca, una sola forma de escribirla: la más usada que no esté toda en mayúsculas.
const formas = {}, llaveMarca = m => normal(m).replace(/ /g, '').replace(/^cuisineco$/, 'cuisine&co').replace(/^loncoleche$/, 'loncoleche');
const primera = x => limpiar(x.brands.split(',')[0].replace(/^xx:/, '')); for (const x of X) { const m = primera(x); if (m) { const f = formas[llaveMarca(m)] ||= {}; f[m] = (f[m] || 0) + 1; } }
const FIJAS = { 'cuisine&co': 'Cuisine & Co', loncoleche: 'Loncoleche', watts: "Watt's", lider: 'Líder', nestle: 'Nestlé', pf: 'PF', colun: 'Colun', recetadelabuelo: 'Receta del Abuelo', lapreferida: 'La Preferida', mckay: 'McKay' };
const marcaDe = x => { const m = primera(x), k = llaveMarca(m); if (!m || m.length > 34) return ''; if (FIJAS[k]) return FIJAS[k]; const op = Object.entries(formas[k]).sort((a, b) => b[1] - a[1]), buena = op.find(([f]) => f !== f.toUpperCase() && f !== f.toLowerCase()); return (buena || [titulo(op[0][0])])[0]; };

const LIQ = /bebida|jugo|n[eé]ctar|leche (?!condens|en polvo|asada|nevada)|cerveza|vino|agua |isot[oó]nic|energ[eé]tic|t[eé] helado|yogur bebible|chamyto|aceite|vinagre|licor|pisco/i;
const DIBUJO = [[/pat[eé]|teewurst/i, '🥫'], [/chocolate|cacao|trencito|sahne|bomb[oó]n/i, '🍫'], [/helado|paleta|cassata/i, '🍦'], [/yog(h)?ur|batido/i, '🥣'], [/leche|crema/i, '🥛'], [/queso|quesillo|ricotta/i, '🧀'], [/mantequilla|margarina/i, '🧈'], [/huevo/i, '🥚'], [/manjar|dulce de leche/i, '🍯'], [/mermelada|miel/i, '🍯'], [/man[ií]|almendra|nuez|nueces|pistacho|caju|castañas|frutos secos|mix/i, '🥜'], [/galleta|oblea|alfajor|cookie|wafer/i, '🍪'], [/queque|torta|kuchen|brownie|muffin|berl[ií]n|donut|panettone|pan de pascua/i, '🍰'], [/barra|protein|whey/i, '💪'], [/cereal|avena|granola|muesli|quaker|hojuelas/i, '🥣'], [/hallulla|marraqueta|frica|molde|pan |tortilla|pita|tostada|baguette|completo/i, '🍞'], [/fideo|spaghetti|espagueti|tallar|pasta|penne|fusilli|corbat|lasa|ravioli|capelli|rigat|espiral/i, '🍝'], [/arroz/i, '🍚'], [/lenteja|poroto|garbanzo|legumbre/i, '🥘'], [/at[uú]n|jurel|salm[oó]n|merluza|sardina|chorit|marisc|camar/i, '🐟'], [/jam[oó]n|tocino|salame|mortadela|cecina|longaniza|chorizo|vienesa|salchich/i, '🥓'], [/hamburguesa/i, '🍔'], [/pollo|pavo|nugget|truto/i, '🍗'], [/vacuno|cerdo|carne|lomo|posta|costill/i, '🥩'], [/papas|chips|snack|ramitas|cheezels|doritos|nacho|suflitos/i, '🍟'], [/pizza/i, '🍕'], [/ketchup|salsa|tomate/i, '🍅'], [/mayo|mostaza|aderezo|aj[ií]/i, '🥫'], [/cerveza/i, '🍺'], [/vino/i, '🍷'], [/caf[eé]/i, '☕'], [/\bt[eé]\b|infusi/i, '🍵'], [/jugo|n[eé]ctar|bebida|agua|cola|energ/i, '🥤'], [/palta|guacamole/i, '🥑'], [/aceite|oliva/i, '🥗'], [/sopa|crema de|caldo/i, '🍲'], [/caramelo|gomita|dulce|chicle|marshmallow|malvavisco/i, '🍬'], [/postre|flan|jalea|s[eé]mola/i, '🍮'], [/choclo|verdura|ensalada|espinaca|brócoli|arveja/i, '🥦'], [/fruta|manzana|frutilla|berrie|ar[aá]ndano|pl[aá]tano/i, '🍓'], [/harina|az[uú]car|sal /i, '🌾']];

const bien = (k, p, c, g) => [k, p, c, g].every(Number.isFinite) && Math.min(k, p, c, g) >= 0 && k <= 905 && p + c + g <= 105 && Math.abs(p * 4 + c * 4 + g * 9 - k) <= Math.max(25, k * .3);
const lista = [], sinDatos = []; let malos = 0;
for (const x of X) {
  const nombre = limpiar(x.product_name || ''); if (nombre.length < 3 || !/[a-záéíóúñ]{3}/i.test(nombre) || /[^\x20-\u024F’“”–°½¼]/.test(nombre) || /^\d+$/.test(nombre)) { malos++; continue; }
  const marca = marcaDe(x); let k = num(x['energy-kcal_100g']); if (!Number.isFinite(k)) k = num(x.energy_100g) / 4.184;
  const [p, c, g] = ['proteins_100g', 'carbohydrates_100g', 'fat_100g'].map(n => num(x[n])), por = num(x.serving_quantity), cant = (x.quantity.match(/^\s*(\d+(?:[.,]\d+)?)\s*(kg|gr?|gramos|ml|cc|lt?|litros?)\b/i) || []).slice(1);
  const unidad = cant[1] ? /^k/i.test(cant[1]) ? 'kg' : /^g/i.test(cant[1]) ? 'g' : /^(m|c)/i.test(cant[1]) ? 'ml' : 'L' : '', liquido = ['ml', 'L'].includes(unidad) && !/helado|yogur|cassata/i.test(nombre) || !unidad && LIQ.test(nombre + ' ');
  const y = { codigo: x.code, nombre: titulo(nombre).slice(0, 70), marca, k, p, c, g, por: por >= 3 && por <= 600 ? Math.round(por) : 0, ml: liquido, cant: unidad ? `${cant[0].replace(',', '.').replace(/\.0+$/, '')} ${unidad}` : '', total: +x.completeness || 0, icono: (DIBUJO.find(([re]) => re.test(nombre + ' ')) || DIBUJO.find(([re]) => re.test(x.categories_tags)) || [0, '🛒'])[1], tipo: normal(nombre).split(' ') };
  if (bien(k, p, c, g) && !(k === 0 && !liquido && !/agua|t[eé]|edulcorante|stevia|sal|caf/i.test(nombre))) lista.push(y); else sinDatos.push(y);
}
// Productos que existen pero sin tabla: se usa la mediana de su tipo, solo si los de ese tipo se parecen entre sí.
const med = a => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; }, cuart = (a, q) => [...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * q)];
const grupos = {}; for (const y of lista) for (const n of [1, 2, 3]) if (y.tipo.length >= n) (grupos[y.tipo.slice(0, n).join(' ')] ||= []).push(y);
const GENERICO = /^(sin|producto|mix|snack|barra|bebida|galletas?|crema|salsa|pack|the|de|la|el|los|natural|original|light|protein)$/;
let estimados = 0;
for (const y of sinDatos) {
  const pate = y.tipo[0] === 'pate' || y.tipo.includes('teewurst'); let gr = null;
  if (pate) gr = lista.filter(z => z.tipo[0] === 'pate' && !z.tipo.includes('acelga')); else for (const n of [3, 2, 1]) { const t = y.tipo.slice(0, n).join(' '), z = grupos[t]; if (y.tipo.length >= n && z?.length >= 6 && !(n === 1 && GENERICO.test(t))) { const e = z.map(q => q.k), m = med(e); if (m > 20 && (cuart(e, .75) - cuart(e, .25)) / m < .22) { gr = z; break; } } }
  if (!gr?.length || !y.marca) continue; const [p, c, g] = ['p', 'c', 'g'].map(n => med(gr.map(z => z[n]))); lista.push({ ...y, p, c, g, k: p * 4 + c * 4 + g * 9, por: y.por || med(gr.map(z => z.por).filter(Boolean)) || 0, aprox: 1 }); estimados++;
}
// Patés que se venden en Chile y no estaban con esa variedad. Calorías publicadas por supermercados; el resto, aproximado.
for (const [codigo, nombre, marca, k] of [['1', 'Paté de ave', 'San Jorge', 323], ['2', 'Paté ternera', 'Winter', 303]]) lista.push({ codigo: `c${codigo}`, nombre, marca, k, p: 12, c: 2, g: (k - 56) / 9, por: 15, cant: '125 g', icono: '🥫', aprox: 1, total: 1 });
const sj = lista.find(y => y.codigo === '7801907004305'); if (sj) Object.assign(sj, { k: 254, p: 12, c: 2, g: 22 }); // calorías publicadas por Jumbo
const vistos = new Set(), salida = lista.sort((a, b) => (a.aprox || 0) - (b.aprox || 0) || b.total - a.total).filter(y => { const k = normal(`${y.nombre} ${y.marca} ${y.cant}`), q = `${normal(y.nombre + ' ' + y.marca)}|${Math.round(y.k / 8)}`; return !vistos.has(k) && !vistos.has(q) && vistos.add(k) && vistos.add(q); });
const texto = `# Productos de Chile. Fuente: Open Food Facts (openfoodfacts.org), sus colaboradores, licencia ODbL 1.0. Este archivo es una base derivada y mantiene esa licencia.\n# codigo|nombre|marca|kcal|proteina|carbohidratos|grasa|porcion|envase|dibujo|marcas: m = mililitros, a = valores aproximados\n` + salida.map(y => [y.codigo, y.nombre, y.marca, Math.round(y.k), r1(y.p), r1(y.c), r1(y.g), y.por || '', y.cant, y.icono, (y.ml ? 'm' : '') + (y.aprox ? 'a' : '')].join('|')).join('\n') + '\n';
writeFileSync(new URL('../datos/productos-cl.txt', import.meta.url), texto);
console.log({ leidos: X.length, descartados: malos, conTabla: salida.filter(y => !y.aprox).length, aproximados: salida.filter(y => y.aprox).length, marcas: new Set(salida.map(y => y.marca)).size, kb: Math.round(Buffer.byteLength(texto) / 1024) });
