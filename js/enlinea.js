// Busca productos envasados en Open Food Facts, una base libre y gratuita (licencia ODbL).
// Solo se envía la palabra buscada o el código de barras, y solo cuando la persona toca Buscar o escanea un producto que no está en la app.
const BUSCADOR = 'https://search.openfoodfacts.org/search', PRODUCTO = 'https://world.openfoodfacts.org/api/v2/product/';
const CAMPOS = 'code,product_name,brands,quantity,serving_quantity,nutriments,allergens_tags,traces_tags';

async function pedir(url) {
  let r;
  try { r = await fetch(url, { signal: AbortSignal.timeout(15000), credentials: 'omit' }); }
  catch { throw new Error('No hubo respuesta. Revisa tu conexión y vuelve a intentar.'); }
  if (r.status === 404) return {};
  if (!r.ok) throw new Error('La base de productos está ocupada. Intenta en un rato o crea el alimento tú.');
  try { return await r.json(); } catch { throw new Error('La base de productos respondió algo que no se entiende.'); }
}

// Alérgenos declarados. Sirven para advertir. Si no aparece ninguno, no significa que no tenga: puede que nadie los haya cargado.
const ALERGENOS = { 'en:milk': 'lacteo', 'en:eggs': 'huevo', 'en:gluten': 'gluten', 'en:peanuts': 'mani', 'en:nuts': 'nuez', 'en:soybeans': 'soya', 'en:fish': 'pescado', 'en:crustaceans': 'marisco', 'en:molluscs': 'marisco', 'en:sesame-seeds': 'sesamo' };
const leerAlergenos = l => [...new Set((Array.isArray(l) ? l : []).map(x => ALERGENOS[x]).filter(Boolean))];

// Los datos los cargan voluntarios: se descarta lo incompleto o imposible.
export function leerProducto(x) {
  const n = x?.nutriments || {}, v = k => n[k] === '' || n[k] == null ? NaN : Number(n[k]);
  const kcal = v('energy-kcal_100g'), p = v('proteins_100g'), c = v('carbohydrates_100g'), g = v('fat_100g'), nombre = String(x?.product_name || '').trim();
  if (!nombre || ![kcal, p, c, g].every(Number.isFinite) || Math.min(kcal, p, c, g) < 0 || kcal > 905 || p + c + g > 105) return null;
  const calculadas = p * 4 + c * 4 + g * 9;
  if (Math.abs(calculadas - kcal) > Math.max(25, kcal * .3)) return null;
  const marca = [].concat(x.brands || []).join(',').split(',')[0].replace(/^xx:/, '').replace(/-/g, ' ').trim();
  const porcion = Number(x.serving_quantity), r = y => Math.round(y * 10) / 10, conMarca = marca && !nombre.toLowerCase().includes(marca.toLowerCase());
  const bien = porcion >= 5 && porcion <= 600;
  return { id: 'w-' + String(x.code).replace(/\D/g, ''), nombre: (conMarca ? `${nombre}, ${marca[0].toUpperCase()}${marca.slice(1)}` : nombre).slice(0, 80), kcal: Math.round(kcal), p: r(p), c: r(c), g: r(g),
    porcion: bien ? Math.round(porcion) : 100, medida: bien ? '1 porción de la etiqueta' : '100 g', icono: '🛒', cat: 'linea', alergenos: leerAlergenos(x.allergens_tags), trazas: leerAlergenos(x.traces_tags), chile: String(x.code).startsWith('780') };
}

export async function buscarEnLinea(texto) {
  const limpio = texto.replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\b(AND|OR|NOT)\b/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (!limpio) return [];
  const url = q => `${BUSCADOR}?${new URLSearchParams({ q, langs: 'es', page_size: '30', fields: CAMPOS })}`;
  const r = await Promise.allSettled([pedir(url(`${limpio} countries:"en:chile"`)), pedir(url(limpio))]);
  if (r.every(x => x.status === 'rejected')) throw r[0].reason;
  const vistos = new Set();
  return r.flatMap((x, i) => (x.value?.hits || []).map(h => { const a = leerProducto(h); if (a && !i) a.chile = true; return a; })).filter(a => {
    if (!a) return false; const k = `${a.nombre.toLowerCase()}|${a.kcal}`; return !vistos.has(k) && !vistos.has(a.id) && vistos.add(k) && vistos.add(a.id);
  }).sort((a, b) => b.chile - a.chile).slice(0, 30);
}

export async function buscarCodigo(codigo) {
  const c = String(codigo).replace(/\D/g, '');
  if (!/^\d{8,14}$/.test(c)) throw new Error('El código tiene entre 8 y 14 números.');
  const d = await pedir(`${PRODUCTO}${c}?fields=${CAMPOS}`), a = leerProducto({ code: c, ...d.product });
  if (!a) throw new Error('Ese producto no está o le faltan datos. Puedes crearlo con su etiqueta.');
  return a;
}
