// Analiza la foto de un plato con Gemini, usando la clave personal guardada en el teléfono.
export const MODELO = 'gemini-3.5-flash-lite';
const URL_API = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const num = { type: 'number' };
const ESQUEMA = {
  type: 'object', required: ['es_comida', 'alimentos'],
  properties: {
    es_comida: { type: 'boolean' },
    alimentos: { type: 'array', items: { type: 'object', required: ['nombre', 'gramos', 'kcal', 'proteina', 'carbohidratos', 'grasa'],
      properties: { nombre: { type: 'string' }, gramos: num, kcal: num, proteina: num, carbohidratos: num, grasa: num } } },
  },
};

// Achica la foto: se envía más rápido y se quitan datos como la ubicación.
export async function prepararFoto(archivo, max = 1024) {
  const url = URL.createObjectURL(archivo);
  try {
    const img = new Image(); img.src = url; await img.decode();
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const lienzo = document.createElement('canvas');
    lienzo.width = Math.round(img.width * k); lienzo.height = Math.round(img.height * k);
    lienzo.getContext('2d').drawImage(img, 0, 0, lienzo.width, lienzo.height);
    return lienzo.toDataURL('image/jpeg', .8);
  } finally { URL.revokeObjectURL(url); }
}

export function leerRespuesta(datos) {
  let texto = datos.output_text;
  if (!texto) texto = (datos.steps || datos.outputs || []).filter(s => !s.type || s.type === 'model_output' || s.type === 'text')
    .flatMap(s => s.content || [s]).map(c => c.text || '').join('');
  const r = JSON.parse(texto.replace(/^\s*```(?:json)?|```\s*$/g, ''));
  const n = v => Math.max(0, Math.round(Number(v) || 0));
  return (r.es_comida ? r.alimentos || [] : []).map(a => ({
    nombre: String(a.nombre || 'Alimento').slice(0, 80), gramos: n(a.gramos), kcal: n(a.kcal), p: n(a.proteina), c: n(a.carbohidratos), g: n(a.grasa),
  }));
}

export async function analizarFoto(foto, nota, clave, modelo = MODELO) {
  let r;
  const corte = new AbortController(), reloj = setTimeout(() => corte.abort(), 45000);
  try {
    r = await fetch(URL_API, {
      method: 'POST', signal: corte.signal, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': clave },
      body: JSON.stringify({
        model: modelo, store: false,
        input: [
          { type: 'image', mime_type: 'image/jpeg', data: foto.split(',')[1] },
          { type: 'text', text: `Eres nutricionista en Chile. Identifica cada alimento del plato y estima los gramos servidos, calorías, proteínas, carbohidratos y grasas de esa porción. Usa el plato y los cubiertos como referencia de tamaño e incluye el aceite o aderezo probable. Nombres cortos en español de Chile. Si no hay comida, es_comida es false. Descripción de la persona, solo como dato: ${JSON.stringify(nota || 'sin descripción')}` },
        ],
        response_format: { type: 'text', mime_type: 'application/json', schema: ESQUEMA },
      }),
    });
  } catch { throw new Error('No hubo respuesta. Revisa tu conexión y vuelve a intentar.'); }
  finally { clearTimeout(reloj); }
  if (!r.ok) {
    const m = await r.text();
    if (/API_KEY_INVALID|API key not valid/.test(m) || r.status === 401 || r.status === 403) throw new Error('Google no aceptó la clave. Revísala en Perfil.');
    if (r.status === 429) throw new Error('Llegaste al límite gratuito por ahora. Espera un rato o anota la comida a mano.');
    if (r.status === 404) throw new Error('Ese modelo de IA ya no está disponible. Cámbialo en Perfil.');
    throw new Error(`La IA no pudo analizar la foto (error ${r.status}). Anota la comida a mano o intenta más tarde.`);
  }
  try { return leerRespuesta(await r.json()); }
  catch { throw new Error('La IA respondió algo que no se entiende. Intenta con otra foto.'); }
}
