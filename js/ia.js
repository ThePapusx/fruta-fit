// Reconocimiento de alimentos en una foto. La IA solo dice QUÉ parece haber y con cuánta seguridad.
// No calcula calorías, no da consejos y no anota nada: los números salen de la base de la app y cada alimento lo confirma la persona.
//
// APAGADO en la versión pública. Necesita un servidor propio que guarde la clave (ver servidor-ia/LEEME.md).
// Aquí nunca va una clave: todo lo que está en este archivo lo puede leer cualquiera.
export const SERVIDOR_IA = '';
export const iaActiva = (servidor = SERVIDOR_IA) => /^https:\/\//.test(servidor);

// Achica la foto y la vuelve a dibujar: así se pierden la ubicación y los demás datos ocultos.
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

const NOMBRE = /^[\p{L}\p{N}][\p{L}\p{N} ,()/%'-]{1,59}$/u, CONFIANZA = ['alta', 'media', 'baja'];
const soloClaves = (o, claves) => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).length === claves.length && claves.every(k => Object.hasOwn(o, k));
const falla = m => { throw new Error(`Respuesta no válida: ${m}`); };

// Revisa la respuesta entera. Si algo falta, sobra o no tiene sentido, se rechaza completa: nada se rellena con ceros.
export function validarRespuesta(r) {
  if (!soloClaves(r, ['es_comida', 'ambigua', 'alimentos'])) falla('forma');
  if (typeof r.es_comida !== 'boolean' || typeof r.ambigua !== 'boolean' || !Array.isArray(r.alimentos) || r.alimentos.length > 12) falla('tipos');
  if (!r.es_comida && r.alimentos.length) falla('dice que no hay comida, pero la lista');
  if (r.es_comida && !r.alimentos.length && !r.ambigua) falla('sin alimentos');
  return {
    esComida: r.es_comida, ambigua: r.ambigua,
    alimentos: r.alimentos.map(a => {
      if (!soloClaves(a, ['nombre', 'gramos_min', 'gramos_max', 'confianza', 'no_se_ve'])) falla('alimento');
      if (typeof a.nombre !== 'string' || !NOMBRE.test(a.nombre)) falla('nombre');
      for (const g of [a.gramos_min, a.gramos_max]) if (typeof g !== 'number' || !Number.isFinite(g) || g < 1 || g > 2000) falla('gramos');
      if (a.gramos_max < a.gramos_min) falla('rango de gramos');
      if (!CONFIANZA.includes(a.confianza)) falla('confianza');
      if (!Array.isArray(a.no_se_ve) || a.no_se_ve.length > 8 || a.no_se_ve.some(x => typeof x !== 'string' || !NOMBRE.test(x))) falla('no_se_ve');
      return { nombre: a.nombre, desde: Math.round(a.gramos_min), hasta: Math.round(a.gramos_max), confianza: a.confianza, noSeVe: [...a.no_se_ve] };
    }),
  };
}

// Busca cada nombre en la base de la app. Si no hay parecidos, queda sin elegir para que la persona lo busque a mano.
export const proponer = (respuesta, buscar) => respuesta.alimentos.map(a => ({ ...a, opciones: buscar(a.nombre).slice(0, 5), elegido: null, gramos: Math.round((a.desde + a.hasta) / 2 / 5) * 5 || a.desde, confirmado: false }));

// Envía la foto al servidor propio. Solo se llama después de que la persona lo autorizó para esa foto.
export async function reconocer(foto, nota, { autorizado = false, mayorDeEdad = false, servidor = SERVIDOR_IA, pedir = fetch } = {}) {
  if (!iaActiva(servidor)) throw new Error('El reconocimiento de fotos no está disponible. Busca el alimento por su nombre.');
  if (!autorizado) throw new Error('Falta tu autorización para enviar la foto.');
  if (!mayorDeEdad) throw new Error('Esta función es solo para mayores de 18 años.');
  let r;
  try { r = await pedir(`${servidor}/reconocer`, { method: 'POST', credentials: 'omit', signal: AbortSignal.timeout(45000), headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ foto: foto.split(',')[1], nota: String(nota || '').slice(0, 200), autorizado: true, mayor_de_edad: true }) }); }
  catch { throw new Error('No hubo respuesta. Revisa tu conexión o busca el alimento por su nombre.'); }
  if (r.status === 429) throw new Error('Se usó mucho por ahora. Prueba más tarde o busca el alimento por su nombre.');
  if (!r.ok) throw new Error('No se pudo revisar la foto. Busca el alimento por su nombre.');
  try { return validarRespuesta(await r.json()); }
  catch { throw new Error('La respuesta no se entiende bien, así que no la usamos. Busca el alimento por su nombre.'); }
}
