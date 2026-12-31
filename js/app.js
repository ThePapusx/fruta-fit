import * as C from './calculos.js';
import * as K from './comidas.js';
import * as X from './ejercicios.js';
import * as R from './restricciones.js';
import * as D from './datos.js';
import * as G from './progreso.js';
import * as Z from './seguridad.js';
import { CATALOGO, CATEGORIAS, buscarEn, buscarPartes, esLiquido, procedencia } from './alimentos.js';
import { buscarEnLinea, buscarCodigo } from './enlinea.js';
import { frutaDe, dibujarFruta, alturaNivel, numeroDia } from './frutas.js';
import { Reproductor, VIDEOS, ZONAS } from './figura.js';
import * as IA from './ia.js';
import { FUENTES } from './fuentes.js';
import { VISTA } from './cocina.js';
import { Clase, pasosEjercicio, pasosCocina, voces, decir, callar } from './clase.js';
import { cargarProductos, productos, producto, porCodigo, marcasDe } from './productos.js';
import { Lector, hayCamara, leerFoto, codigoValido } from './barras.js';

/* ---------- Datos guardados en el teléfono ---------- */
const almacen = (() => { try { return localStorage; } catch { return { getItem: () => null, setItem() { throw 0; }, removeItem() {} }; } })();
const carga = D.cargar(almacen);
let S = carga.datos;
const guardar = () => { try { almacen.setItem(D.LLAVE, JSON.stringify(S)); } catch { avisar('No se pudo guardar. Revisa el espacio del teléfono.'); } };

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const hoja = $('#hoja');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mil = n => Math.round(n).toLocaleString('es-CL');
const dec = n => n.toFixed(1).replace('.', ',');
const fechaDe = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const numero = C.leerNumero;
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const SEMANA = [1, 2, 3, 4, 5, 6, 0];
const EMOJI = { desayuno: '🍳', almuerzo: '🍽️', once: '☕', cena: '🍲', extra: '🍎' };
const calma = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Dibujo de cada ingrediente de los menús y de cada opción del cuestionario.
const ICONO = Object.fromEntries(Object.entries(VISTA).map(([id, v]) => [id, v[0]]));
const DIBUJOS = [[/integral/i, '🍞'], [/marraqueta|pan blanco/i, '🥖'], [/huevo/i, '🥚'], [/palta/i, '🥑'], [/queso/i, '🧀'], [/jamón|cecina/i, '🥓'], [/avena/i, '🥣'], [/leche|yogur|lácteo/i, '🥛'], [/fruta$/i, '🍎'], [/cereales/i, '🥣'], [/jugo|bebida/i, '🥤'], [/arroz/i, '🍚'], [/porotos/i, '🥘'], [/pollo o pavo/i, '🍗'], [/pescado/i, '🐟'], [/carne/i, '🥩'], [/ensalada/i, '🥗'], [/cazuela|cena|ceno/i, '🍲'], [/fritura/i, '🍟'], [/completos/i, '🌭'], [/sésamo/i, '🌱'], [/soya/i, '🫘'], [/trigo|gluten/i, '🌾'], [/marisco/i, '🦐'], [/nueces/i, '🌰'], [/embarazo/i, '🤰'], [/lactancia/i, '🤱'], [/trastorno/i, '🧡'], [/enfermedad/i, '🩺'], [/peso cambió/i, '⚖️'], [/profesional me/i, '📋'], [/ninguna de/i, '👍'], [/prefiero no/i, '🤐'], [/atún/i, '🐟'], [/té o café/i, '☕'], [/mermelada/i, '🍯'], [/galletas/i, '🍪'], [/gluten/i, '🌾'], [/maní/i, '🥜'], [/casi nunca|salto|no como/i, '🤷'],
  [/^hombre/i, '👨'], [/^mujer/i, '👩'], [/^otro o/i, '🙂'], [/sentado/i, '💺'], [/camino o/i, '🚶'], [/físico/i, '📦'], [/subir/i, '📈'], [/dejar de/i, '🌱'], [/músculo/i, '💪'], [/mantenerme/i, '⚖️'], [/firme/i, '🏋️'], [/bajar/i, '🍃'], [/^bajo/i, '💰'], [/^medio/i, '💵'], [/^alto/i, '💳'], [/sí, dale/i, '🔥'], [/por ahora/i, '🛋️'], [/gym/i, '🏋️'], [/casa/i, '🏠'], [/poco o nada/i, '🐣'], [/seis meses/i, '🏅'], [/recomposición/i, '🔄'], [/^sí/i, '👍'], [/^no$/i, '✋']];
const dibujoDe = t => DIBUJOS.find(([re]) => re.test(t))?.[1] || '🍽️';

let tramo = '', verMenu = 0, avisoCarga = carga.aviso; // tramo: parte del cuestionario que se está editando
let pestana = 'hoy', verDia = null, hoy = fechaDe();
// Perfiles guardados por versiones anteriores: se completan sin borrar nada.
function completarPerfil() { if (S.perfil && !S.perfil.semilla) { S.perfil.semilla = Math.random().toString(36).slice(2, 8); S.perfil.rutinaDesde ||= hoy; guardar(); } }
completarPerfil();
const planHoy = (mas = 0) => X.semanaPlan(numeroDia(hoy) + mas, numeroDia(S.perfil.rutinaDesde || hoy));
const persona = () => {
  const p = S.perfil, ultimo = [...S.pesos].sort((a, b) => a.fecha.localeCompare(b.fecha)).at(-1);
  return { ...p, edad: C.calcularEdad(p.nacimiento), peso: ultimo?.kg ?? p.peso };
};
const permisos = () => Z.evaluarPerfil(persona());
const metas = () => C.calcularMetas(persona());
const dieta = () => R.dietaDesde(S.perfil);
const conNumeros = () => Z.veNumeros(S.perfil, permisos());
// Cuánto se llenó la fruta de un día: con la meta estimada, o con comidas anotadas y hábitos si no hay meta o se ocultan los números.
const avanceDe = (f, m = metas()) => m && conNumeros() ? C.sumar(S.registros[f] || []).kcal / m.kcal : Z.avanceHabitos(S.registros[f], S.habitosDia[f]);
function avisar(texto) { const a = $('#aviso'); (hoja.open ? hoja : document.body).append(a); a.textContent = texto; void a.offsetWidth; a.classList.add('ver'); clearTimeout(avisar.t); avisar.t = setTimeout(() => a.classList.remove('ver'), 3200); }

/* ---------- Animaciones ---------- */
function volar(icono, desde, hasta) {
  if (calma() || !desde || !hasta) return Promise.resolve();
  const e = document.createElement('div'); e.className = 'vuela'; e.textContent = icono; (hoja.open ? hoja : document.body).append(e);
  const x0 = desde.left + desde.width / 2 - 22, y0 = desde.top + desde.height / 2 - 22, x1 = hasta.left + hasta.width / 2 - 22, y1 = hasta.top + hasta.height / 2 - 22;
  e.animate([{ transform: `translate(${x0}px,${y0}px) scale(1)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 90}px) scale(1.35) rotate(140deg)`, offset: .5 }, { transform: `translate(${x1}px,${y1}px) scale(.5) rotate(320deg)`, opacity: .7 }], { duration: 620, easing: 'cubic-bezier(.4,.1,.5,1)' }); return new Promise(ok => setTimeout(ok, 640)).then(() => e.remove()); // reloj propio: si el teléfono pausa la animación, la pantalla igual avanza
}
function contar(el, de, a) {
  if (!el || de === a || calma()) return; const t0 = performance.now();
  const paso = t => { const k = Math.min(1, (t - t0) / 1100); if (!el.isConnected) return; el.textContent = mil(de + (a - de) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(paso); };
  el.textContent = mil(de); requestAnimationFrame(paso);
}
function papelitos() {
  if (calma()) return;
  for (let i = 0; i < 46; i++) {
    const e = document.createElement('i'); e.className = 'papelito'; e.style.background = ['#F0386B', '#FFA100', '#7A55F2', '#14B8C4', '#FFF04A'][i % 5]; document.body.append(e);
    const a = Math.random() * Math.PI * 2, r = 90 + Math.random() * 210, x = innerWidth / 2, y = innerHeight * .4;
    e.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: `translate(${x + Math.cos(a) * r}px,${y + Math.sin(a) * r - 90}px) rotate(300deg)`, offset: .4 }, { transform: `translate(${x + Math.cos(a) * r * 1.2}px,${innerHeight + 30}px) rotate(900deg)` }], { duration: 1500 + Math.random() * 900, easing: 'cubic-bezier(.2,.7,.5,1)' }).finished.catch(() => {}).then(() => e.remove());
  }
}
const anillo = (parte, radio = 40) => { const l = 2 * Math.PI * radio; return `<circle cx="50" cy="50" r="${radio}"/><circle class="va" cx="50" cy="50" r="${radio}" stroke-dasharray="${l}" stroke-dashoffset="${l * (1 - Math.min(1, Math.max(0, parte)))}" ${parte > 0 ? '' : 'opacity="0"'}/>`; };

/* ---------- Cuestionario inicial ---------- */
const opcion = (campo, valor, titulo, desc = '', multi = false, icono = '') => {
  const b = S.borrador, activo = multi ? (b[campo] || []).includes(valor) : b[campo] === valor;
  return `<button type="button" class="opcion" data-campo="${campo}" data-valor='${JSON.stringify(valor)}' ${multi ? 'data-multi' : ''} aria-pressed="${activo}"><i aria-hidden="true">${icono || dibujoDe(titulo)}</i><div><b>${esc(titulo)}</b>${desc ? `<span>${esc(desc)}</span>` : ''}</div></button>`;
};
const lista = (campo, ops, multi) => `<div class="opciones">${ops.map(([v, t, d, i]) => opcion(campo, v, t, d, multi, i)).join('')}</div>`;
const conEdad = b => ({ ...b, edad: C.calcularEdad(b.nacimiento), dias: b.ejercicio === false ? [] : b.dias || [] });
const permisosDe = b => Z.evaluarPerfil(conEdad(b));
// Solo se piden peso y altura a quien va a recibir una meta: los demás no los necesitan.
const puedeMeta = b => { const e = C.calcularEdad(b.nacimiento); return b.salud?.estado === 'ninguna' && e >= Z.EDAD_ADULTA && e <= Z.EDAD_MAXIMA; };
const ficha = (grupo, [v, t, d = ''], activo) => `<button type="button" class="ficha-op" data-dieta="${grupo}" data-valor="${v}" aria-pressed="${activo}">${esc(t)}${d ? `<small>${esc(d)}</small>` : ''}</button>`;
const fichas = (titulo, grupo, ops, ayuda = '') => { const x = S.borrador.dieta?.[grupo] ?? (grupo === 'patron' ? '' : []); return `<fieldset class="grupo"><legend>${titulo}</legend>${ayuda ? `<p class="nota">${ayuda}</p>` : ''}<div class="fichas">${ops.map(o => ficha(grupo, o, grupo === 'patron' ? x === o[0] : x.includes(o[0]))).join('')}</div></fieldset>`; };
const saludActiva = (b, id) => b.salud?.estado === id || (b.salud?.estado === 'si' && b.salud.marcas.includes(id));
const opSalud = ([id, t, d = '']) => `<button type="button" class="opcion" data-salud="${id}" aria-pressed="${saludActiva(S.borrador, id)}"><i aria-hidden="true">${dibujoDe(t)}</i><div><b>${esc(t)}</b>${d ? `<span>${esc(d)}</span>` : ''}</div></button>`;
const bloque = (id, titulo) => ({
  t: ['habitos'], titulo, ayuda: 'Marca lo que comes seguido, o sigue sin marcar nada. No hay respuestas malas.',
  html: b => `<div class="opciones">${K.CUESTIONARIO[id].map(([t], i) => `<button type="button" class="opcion" data-habito="${id}" data-i="${i}" aria-pressed="${(b.habitos[id] || []).includes(i)}"><i aria-hidden="true">${dibujoDe(t)}</i><b>${t}</b></button>`).join('')}</div>`,
  valida: () => '',
});
const entrena = b => b.ejercicio === true && permisosDe({ ...b, cuidados: [] }).rutina !== 'no', conRutina = b => entrena(b) && permisosDe(b).rutina !== 'no';
const X_LIMITES = () => Z.LIMITES_EJERCICIO.map(([v, t, d]) => [v, t, d, { rodilla: '🦵', cadera: '🦴', espalda: '🔙', hombro: '🤷', brazo: '💪', cuello: '🧣', tobillo: '🦶', medico: '🩺' }[v]]);
// t = partes a las que pertenece el paso. Los pasos de "habitos" son opcionales: solo salen al pedirlos en Comer.
const PASOS = [
  { titulo: 'Partamos por ti', ayuda: 'Todo queda guardado en este teléfono.',
    html: b => `<label>¿Cómo te llamas? <small>Opcional</small><input name="nombre" value="${esc(b.nombre)}" autocomplete="given-name" maxlength="30"></label>
      <label>Fecha de nacimiento<input type="date" name="nacimiento" value="${esc(b.nacimiento)}" min="1900-01-01" max="${hoy}"></label><p class="nota">La app orienta y no reemplaza a un profesional de salud.</p>`,
    valida: b => {
      if (!C.fechaValida(b.nacimiento) || b.nacimiento > hoy) return 'Revisa tu fecha de nacimiento.';
      const e = C.calcularEdad(b.nacimiento); if (e > 110) return 'Revisa tu fecha de nacimiento.';
      return e < Z.EDAD_MINIMA ? `Fruta Fit se puede usar desde los ${Z.EDAD_MINIMA} años.` : '';
    } },
  { t: ['salud'], titulo: '¿Algo de esto va contigo?', ayuda: 'Sirve para saber qué puede calcular la app y qué es mejor verlo con un profesional. Marca todo lo que aplique.',
    html: () => `<div class="opciones">${opSalud(['ninguna', 'Ninguna de estas'])}${Z.SITUACIONES.map(opSalud).join('')}${opSalud(['reservado', 'Prefiero no responder', 'Usas la app sin metas calculadas.'])}</div>`,
    valida: b => ['ninguna', 'reservado'].includes(b.salud?.estado) || b.salud?.marcas?.length ? '' : 'Elige una opción. También puedes no responder.' },
  { t: ['salud', 'cuerpo'], titulo: 'Tu cuerpo y tu día', ayuda: 'Con esto se estima cuánta energía usas.', si: puedeMeta,
    html: b => `<div class="dos"><label>Peso (kg)<input name="peso" inputmode="decimal" value="${esc(String(b.peso ?? '').replace('.', ','))}"></label><label>Altura (cm)<input name="altura" inputmode="decimal" value="${esc(b.altura)}"></label></div>
      <p class="pregunta">¿Qué fórmula usamos?</p>${lista('genero', [['hombre', 'Hombre'], ['mujer', 'Mujer'], ['otro', 'Otro o prefiero no decir', 'Se usa el promedio de las dos fórmulas.']])}
      <p class="pregunta">Un día normal, sin contar el ejercicio</p>${lista('movimiento', [['sentado', 'Casi todo el día sentado', 'Estudio, oficina o computador.'], ['medio', 'Camino o estoy de pie bastante', 'Me muevo varias horas al día.'], ['activo', 'Trabajo físico', 'Cargo cosas o no paro en todo el día.']])}`,
    valida: b => !(b.peso >= 30 && b.peso <= 250) ? 'Escribe tu peso en kilos, por ejemplo 62,5.' : !(b.altura >= 120 && b.altura <= 220) ? 'Escribe tu altura en centímetros, por ejemplo 170.' : !b.genero ? 'Elige una fórmula.' : b.movimiento ? '' : 'Elige cómo es tu día.' },
  { t: ['salud', 'cuerpo', 'objetivo'], titulo: '¿Qué te gustaría?', si: b => puedeMeta(b) && C.opcionesObjetivo(conEdad(b)).length, ayuda: 'Puedes cambiarlo cuando quieras. Las metas son estimaciones para orientarte.',
    html: b => lista('objetivo', C.opcionesObjetivo(conEdad(b)).map(o => [o, C.OBJETIVOS[o].nombre, C.OBJETIVOS[o].desc])),
    valida: b => C.opcionesObjetivo(conEdad(b)).includes(b.objetivo) ? '' : 'Elige una opción.' },
  { t: ['dieta'], titulo: '¿Hay algo que no comas?', ayuda: 'Si nada aplica, sigue.',
    html: () => `${fichas('Alergias', 'alergias', R.ALERGIAS)}${fichas('Intolerancias', 'intolerancias', R.INTOLERANCIAS)}${fichas('Mi alimentación es', 'patron', R.PATRONES)}${fichas('Por religión o cultura', 'culturales', R.CULTURALES, 'La app no puede saber si una carne tiene certificación, así que con Halal o Kosher no propone carnes.')}${fichas('Simplemente no me gusta', 'preferencias', R.PREFERENCIAS)}
      <p class="nota">La app no puede garantizar que un alimento esté libre de alérgenos. Lee siempre la etiqueta.</p>`, valida: () => '' },
  { t: ['comida'], titulo: 'Tus comidas', si: b => permisosDe(b).menu, html: () => `<p class="pregunta">¿Qué comes en la tarde y la noche?</p>${lista('noche', K.NOCHES.map(([v, t, d], i) => [v, t, d, ['🍲', '☕', '🍽️'][i]]))}<p class="pregunta">¿Cuánto puedes gastar en comida?</p>${lista('presupuesto', K.PRESUPUESTOS.map(([v, t], i) => [v, t, ['Recetas con lo más económico.', 'Más variedad.', 'Todas las recetas.'][i]]))}`, valida: b => !b.noche ? 'Elige qué comes en la noche.' : b.presupuesto ? '' : 'Elige un presupuesto.' },
  bloque('desayuno', '¿Qué desayunas?'), bloque('almuerzo', '¿Qué almuerzas?'), bloque('once', '¿Y en la tarde o la noche?'),
  { t: ['ejercicio'], titulo: '¿Le sumamos ejercicio?', si: b => permisosDe({ ...b, cuidados: [] }).rutina !== 'no', html: b => (['recomposicion', 'musculo', 'definir'].includes(b.objetivo) ? '<p class="nota">Para lo que elegiste, entrenar fuerza es clave.</p>' : '') + lista('ejercicio', [[true, 'Sí, dale'], [false, 'Por ahora no', 'Puedes agregarlo después en Perfil.']]),
    valida: b => typeof b.ejercicio === 'boolean' ? '' : 'Elige una opción.' },
  { t: ['ejercicio'], titulo: '¿Hay algo que cuidar al moverte?', si: entrena, ayuda: 'La app deja fuera los ejercicios que más cargan esa zona. No es un tratamiento ni una rehabilitación.',
    html: () => `${lista('cuidados', X_LIMITES(), true)}<p class="nota">Si no marcas nada, se usan todos los ejercicios.</p>`, valida: () => '' },
  { t: ['ejercicio'], titulo: '¿Dónde vas a entrenar?', si: conRutina, html: () => lista('lugar', [['gym', 'En el gym'], ['casa', 'En la casa']]), valida: b => b.lugar ? '' : 'Elige un lugar.' },
  { t: ['ejercicio'], titulo: '¿Qué tienes en la casa?', si: b => conRutina(b) && b.lugar === 'casa', ayuda: 'Marca todo. Mientras más cosas uses, más variada queda la rutina.',
    prepara(b) { if (!b.equipo) { const r = X.leerEquipo(b.otroEquipo); b.equipo = X.equipoMarcado(b); b.otroEquipo = r.desconocidos.join(', '); } b.estaciones ||= X.ESTACIONES.map(x => x[0]); },
    html: b => `${lista('equipo', X.EQUIPOS.map(([v, t, d]) => [v, t, d, { mancuernas: '💪', barra: '🏋️', multi: '🏗️', banda: '➰', banco: '🛋️', inclinable: '📐', rack: '🔒', barradominadas: '🤸', kettlebell: '🔔', bici: '🚲', trotadora: '🏃' }[v]]), true)}
      <div id="estaciones" ${b.equipo.includes('multi') ? '' : 'hidden'}><p class="pregunta">¿Qué trae tu máquina?</p><p class="nota">Desmarca lo que no tenga.</p>${lista('estaciones', X.ESTACIONES.map(([v, t], i) => [v, t, '', ['⬇️', '↔️', '🫸', '🦋', '🦵', '🦿'][i]]), true)}</div>
      <label>¿Algo más?<textarea name="otroEquipo" rows="2" placeholder="Escríbelo aquí">${esc(b.otroEquipo)}</textarea></label><p class="nota" id="equipo"></p>`,
    valida: () => '' },
  { t: ['ejercicio'], titulo: '¿Has entrenado fuerza antes?', si: conRutina, ayuda: 'De esto depende cuánto te conviene hacer.',
    html: () => lista('experiencia', [['nada', 'Poco o nada', 'O dejé hace mucho tiempo.', '🐣'], ['algo', 'Más de seis meses seguidos', 'Ya conozco los ejercicios básicos.', '🏅'], ['mucho', 'Más de dos años', 'Entreno en serio y me recupero bien.', '🏆']]), valida: b => b.experiencia ? '' : 'Elige tu experiencia.' },
  { t: ['ejercicio'], titulo: '¿Qué días quieres entrenar?', si: conRutina, ayuda: 'Marca los que prefieras y te digo cómo se ve.',
    html: () => `<div class="semana">${SEMANA.map(d => `<button type="button" data-campo="dias" data-valor="${d}" data-multi aria-pressed="${(S.borrador.dias || []).includes(d)}">${DIAS[d].slice(0, 3)}</button>`).join('')}</div><div id="consejo" aria-live="polite">${verDias()}</div>`,
    valida: b => (b.dias || []).length ? '' : 'Elige al menos un día.' },
  { t: ['ejercicio'], titulo: '¿Cuánto tiempo tienes cada día?', si: conRutina, ayuda: 'Cuenta desde que partes a calentar hasta que terminas.',
    html: b => `<div class="tiempos">${X.MINUTOS.map(m => `<button type="button" data-campo="minutos" data-valor="${m}" aria-pressed="${b.minutos === m}" data-nota="${X.notaMinutos(m, b.experiencia)}"><b>${enHoras(m)}</b><span>${X.nombreMinutos(m, b.experiencia)}</span></button>`).join('')}</div><div id="consejo" aria-live="polite">${verMinutos()}</div>`,
    valida: b => b.minutos ? '' : 'Elige cuánto tiempo tienes.' },
];
const enHoras = m => ({ 60: '1 hora', 90: '1 hora y media', 120: '2 horas', 180: '3 horas' })[m] || `${m} min`;
const mayuscula = s => s.charAt(0).toUpperCase() + s.slice(1);
const nombrarDias = d => { const n = d.map(x => DIAS[x].toLowerCase()); return n.length > 1 ? `${n.slice(0, -1).join(', ')} y ${n.at(-1)}` : n[0]; };
const veredicto = (r, extra = '') => r ? `<div class="veredicto" data-nota="${r.nota}"><span class="medidor" aria-hidden="true"><i></i><i></i><i></i><i></i></span><h2>${r.titulo}</h2><p>${r.texto}</p>${extra}</div>` : '';
const verDias = () => { const b = S.borrador, r = X.consejoDias(b.dias || [], b.experiencia || 'nada'); return veredicto(r, r?.propuesta ? `<button type="button" class="principal" data-accion="usardias" data-dias="${r.propuesta}">Usar ${nombrarDias(r.propuesta)}</button>` : ''); };
const verMinutos = () => { const b = S.borrador, r = X.consejoMinutos(b.minutos, b.experiencia || 'nada'), s = X.consejoSemana({ ...b, vetados: [] }, permisosDe(b)); return veredicto(r, s ? `<p>${s.texto}</p>` : ''); };
const pasosActivos = () => PASOS.filter(p => (tramo ? p.t?.includes(tramo) : !p.t?.includes('habitos')) && (!p.si || p.si(S.borrador)));

function vistaCuestionario(error = '', entrar = '') {
  const pasos = pasosActivos(); S.paso = Math.min(S.paso, pasos.length - 1);
  const p = pasos[S.paso]; p.prepara?.(S.borrador); pararVideos(); pintarCielo(); document.body.classList.add('con-cielo');
  $('#app').className = '';
  $('#app').innerHTML = `<form class="cuestionario" novalidate>
    <progress max="${pasos.length}" value="${S.paso + 1}" aria-label="Avance del cuestionario"></progress>
    <div class="${entrar}"><h1 tabindex="-1">${p.titulo}</h1>${p.ayuda ? `<p class="ayuda">${p.ayuda}</p>` : ''}${p.html(S.borrador)}
    <p class="error" role="alert">${error}</p></div>
    <div class="pie">${S.paso || S.perfil ? `<button type="button" class="secundario" data-accion="atras">${S.paso ? 'Atrás' : 'Cancelar'}</button>` : ''}<button class="principal">${textoSeguir(pasos.length)}</button></div></form>`;
  $('#tabs').hidden = true; mostrarEquipo();
}
function pintarCielo() { const f = frutaDe(hoy), e = document.documentElement.style; e.setProperty('--cielo', f.cielo); e.setProperty('--fruta', f.color); $('meta[name=theme-color]').content = f.cielo; }
function mostrarEquipo() {
  const n = $('#equipo'); if (!n) return;
  const r = X.leerEquipo(S.borrador.otroEquipo);
  n.textContent = [r.nombres.length ? `Reconocido: ${r.nombres.join(', ')}.` : '', r.desconocidos.length ? `Aún no hay ejercicios para: ${r.desconocidos.join(', ')}.` : ''].join(' ').trim();
}
function terminarCuestionario() {
  const b = S.borrador, antes = S.perfil, todo = !antes || !tramo, pesoNuevo = b.peso >= 30 && puedeMeta(b) && (!S.pesos.length || persona().peso !== b.peso), perm = permisosDe(b), parte = tramo;
  S.perfil = { ...structuredClone(b), nombre: (b.nombre || '').trim(), dieta: R.limpiarDieta(b.dieta), dias: b.ejercicio && perm.rutina !== 'no' ? b.dias || [] : [], desde: antes && antes.objetivo === b.objetivo ? antes.desde : hoy };
  if (todo || parte === 'dieta') delete S.perfil.revisarDieta;
  if (antes && (antes.objetivo !== b.objetivo || antes.peso !== b.peso && todo)) delete S.perfil.metaPropia; // otro objetivo: se parte de la estimación
  S.perfil.semilla ||= Math.random().toString(36).slice(2, 8); if (!S.perfil.rutinaDesde || todo || parte === 'ejercicio') S.perfil.rutinaDesde = hoy; verDia = null; verMenu = 0;
  if (pesoNuevo) anotarPeso(b.peso); avisoCarga = '';
  S.paso = 0; guardar(); pestana = parte === 'ejercicio' ? 'rutina' : ['salud', 'cuerpo', 'objetivo'].includes(parte) || !perm.menu ? 'hoy' : 'plan'; tramo = ''; previo = null; dibujar('entra-der'); window.scrollTo(0, 0); papelitos();
}
function anotarPeso(kg) { S.pesos = S.pesos.filter(x => x.fecha !== hoy); S.pesos.push({ fecha: hoy, kg }); }

/* ---------- Pestaña Hoy ---------- */
const MACROS = [['p', 'Proteína', '--prot'], ['c', 'Carbohidratos', '--carb'], ['g', 'Grasas', '--gras']];
let previo = null, nuevos = new Set(); // lo que se veía antes de anotar, para animar el cambio
// Avisos que piden algo a la persona: datos por confirmar, archivo dañado o versión nueva.
function vistaAvisos() {
  const x = [], p = S.perfil;
  if (!p.salud) x.push(['Falta una respuesta', 'Cambiamos las preguntas de salud. Responde para que la app sepa si puede estimar tus metas. Mientras tanto usas el modo de hábitos.', 'Responder', 'salud']);
  if (p.revisarDieta) x.push(['Confirma lo que no comes', 'Ahora la app distingue alergias de gustos. Por precaución tratamos lo que tenías marcado como alergia.', 'Confirmar', 'dieta']);
  const extra = avisoCarga === 'danado' ? 'Tus datos guardados estaban dañados y no se pudieron leer. Dejamos una copia intacta en este teléfono. Si tienes un respaldo, recupéralo en Perfil.' : avisoCarga === 'incompleto' ? 'Algunos registros antiguos estaban incompletos y no se muestran. Dejamos una copia de los datos originales.' : avisoCarga === 'sinalmacen' ? 'Este navegador no deja guardar datos. Lo que anotes se perderá al cerrar.' : '';
  return x.map(([t, d, b, k]) => `<div class="falta"><p><b>${t}.</b> ${d}</p><button class="principal" data-accion="rehacer" data-tramo="${k}">${b}</button></div>`).join('') + (extra ? `<div class="falta" role="status"><p>${extra}</p></div>` : '');
}
const kcalDe = r => r.kcal == null ? 'sin dato' : mil(r.kcal);
function vistaHoy() {
  const p = S.perfil, perm = permisos(), m = metas(), num = conNumeros(), conMeta = m && num, reg = S.registros[hoy] || [], t = C.sumar(reg), f = frutaDe(hoy), avance = avanceDe(hoy, m), hechos = S.habitosDia[hoy] || [];
  const a = previo ?? { avance, ...t }, cambio = conMeta ? a.kcal !== t.kcal : a.avance !== avance, sube = avance > a.avance; previo = { avance, ...t };
  const estado = avance >= 1 ? `¡Tu ${f.nombre} está completa!` : conMeta ? m.propia ? `Tu meta: ${mil(m.kcal)} kcal y ${m.p} g de proteína. La pusiste tú.` : `Tu meta: unas ${mil(m.kcal)} kcal y ${m.p} g de proteína. Es una estimación.` : avance > 0 ? `Tu ${f.nombre} se va llenando.` : `Hoy toca una ${f.nombre}. Se llena con lo que anotes y tus hábitos.`;
  if (cambio) requestAnimationFrame(() => requestAnimationFrame(() => {
    const n = $('.heroe .nivel'); if (n) n.style.transform = `translateY(${alturaNivel(f, avance)}px)`;
    if (sube) $('.heroe .fruta')?.classList.add('traga');
    if (conMeta) { contar($('.kcal strong'), a.kcal, t.kcal); $$('.macros .va').forEach((c, i) => { const k = MACROS[i][0], l = 2 * Math.PI * 40; c.setAttribute('opacity', t[k] ? 1 : 0); c.style.strokeDashoffset = l * (1 - Math.min(1, t[k] / m[k])); }); }
    if (sube && a.avance < 1 && avance >= 1) setTimeout(papelitos, 900);
  }));
  const semana = G.ultimosDias(hoy), res = G.resumenSemana(S, hoy);
  return `<section class="heroe"><h1>Hola${p.nombre ? `, ${esc(p.nombre)}` : ''}</h1>${dibujarFruta(f, a.avance, { final: avance })}${conMeta ? `<p class="kcal"><strong>${mil(t.kcal)}</strong> kcal anotadas</p>` : ''}<p class="estado">${estado}</p>
      <svg class="orilla" viewBox="0 0 800 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 24 Q50 2 100 24 T200 24 T300 24 T400 24 T500 24 T600 24 T700 24 T800 24 V46 H0Z"/></svg></section>
    ${conMeta ? `<section class="macros">${MACROS.map(([k, n, v]) => `<div style="--m:var(${v})"><svg viewBox="0 0 100 100" aria-hidden="true">${anillo(a[k] / m[k])}<text x="50" y="58">${mil(t[k])}</text></svg><b>${n}</b><span>${mil(t[k])} de unos ${m[k]} g</span></div>`).join('')}</section>` : ''}
    ${vistaAvisos()}
    ${conMeta ? '' : `<section><h2>Hábitos de hoy</h2><div class="fichas habitos-dia">${Z.habitosPara(perm).map(([id, n, i]) => `<button class="ficha-op" data-accion="habito" data-id="${id}" aria-pressed="${hechos.includes(id)}"><i aria-hidden="true">${i}</i>${n}</button>`).join('')}</div>${!m && p.salud ? `<p class="nota">${Z.avisosDe(perm).map(esc).join(' ') || 'Con tus datos no podemos estimar una meta confiable.'}</p>` : ''}</section>`}
    <section><h2>Lo que comiste hoy</h2>${Object.entries(K.BLOQUES).map(([id, n]) => { const x = reg.filter(r => r.bloque === id), s = C.sumar(x); return `<div class="bloque" data-b="${id}"><button data-accion="agregar" data-bloque="${id}" aria-label="Anotar en ${n}"><i class="icono" aria-hidden="true">${EMOJI[id]}</i><div><h3>${n}</h3><span>${x.length ? num ? `${mil(s.kcal)} kcal, ${mil(s.p)} g de proteína` : `${x.length} ${x.length === 1 ? 'alimento' : 'alimentos'}` : 'Toca para anotar'}</span></div><i class="signo" aria-hidden="true">+</i></button>
      ${x.length ? `<ul>${x.map(r => `<li class="${nuevos.has(r.id) ? 'nuevo' : ''}"><i class="icono" aria-hidden="true">${esc(r.icono || '🍽️')}</i><div><b>${esc(r.nombre)}</b><span>${[r.gramos ? `${mil(r.gramos)} ${r.ml ? 'ml' : 'g'}` : '', num && r.p != null ? `${mil(r.p)} g de proteína` : ''].filter(Boolean).join(', ')}</span></div>${num ? `<em>${kcalDe(r)}</em>` : ''}<button class="quitar" data-accion="borrar" data-id="${esc(r.id)}" aria-label="Quitar ${esc(r.nombre)}">×</button></li>`).join('')}</ul>` : ''}</div>`; }).join('')}</section>
    <section><h2>Tu semana</h2><div class="dias">${semana.map((x, i) => `<div class="${x === hoy ? 'es-hoy' : ''}">${dibujarFruta(frutaDe(x), avanceDe(x, m), { id: `mini${i}`, mini: true })}${x === hoy ? 'Hoy' : DIAS[new Date(x + 'T12:00:00').getDay()].slice(0, 3)}</div>`).join('')}</div><p>${G.fraseSemana(res)}</p><button class="secundario ancho" data-accion="progreso">Ver mi progreso</button></section>`;
}

/* ---------- Pestaña Comer ---------- */
const ideas = () => { const p = persona(); return K.menuDelDia(p, C.calcularMetas(p), numeroDia(hoy) + verMenu, verMenu ? {} : S.otras[hoy]); };
const detalleMacros = c => `${mil(c.p)} g de proteína, ${mil(c.c)} g de carbohidratos, ${mil(c.g)} g de grasas`;
const ideaDe = b => ideas().find(c => c.bloque === b);
// Sirve los ingredientes en el plato: los más abundantes, más grandes.
function platoServido(items) {
  const x = [...items].sort((a, b) => b.gramos - a.gramos).slice(0, 5), L = { 1: [[50, 50]], 2: [[35, 45], [66, 58]], 3: [[34, 38], [67, 42], [49, 70]], 4: [[34, 34], [67, 36], [35, 67], [67, 68]], 5: [[32, 34], [66, 30], [50, 52], [32, 71], [69, 69]] }[x.length] || [];
  const max = Math.sqrt(x[0]?.gramos || 1);
  return `<div class="plato">${x.map((i, n) => `<span style="--x:${L[n][0]}%;--y:${L[n][1]}%;--t:${Math.round(34 + 24 * Math.sqrt(i.gramos) / max)}px;--r:${[-10, 12, -4, 14, -14][n]}deg;--i:${n}">${esc(i.icono)}</span>`).join('')}</div>`;
}
const conIcono = c => c.items.map(i => ({ ...i, icono: ICONO[i.id] || '🍽️' }));
const reparto = c => { const t = c.p * 4 + c.c * 4 + c.g * 9 || 1; return `<span class="reparto" aria-hidden="true"><i style="--m:var(--prot);flex:${c.p * 4 / t}"></i><i style="--m:var(--carb);flex:${c.c * 4 / t}"></i><i style="--m:var(--gras);flex:${c.g * 9 / t}"></i></span>`; };
const cartel = k => conNumeros() ? `<span class="cartel">${mil(k)}<small>kcal</small></span>` : '';
function vistaPlan() {
  const p = persona(), perm = permisos(), m = C.calcularMetas(p), num = conNumeros(), n = numeroDia(hoy), d = dieta(), marco = Object.values(p.habitos || {}).some(x => x?.length);
  if (!perm.menu) return `<header class="portada"><h1>Tu comida</h1><p>${Z.avisosDe(perm).map(esc).join(' ')}</p></header>${vistaAvisos()}<section><h2>Lo que sí puedes hacer aquí</h2><p>Anota lo que comes, guarda tus platos favoritos y marca tus hábitos del día.</p><button class="principal ancho" data-accion="agregar">Anotar comida</button></section>`;
  const h = K.analizarHabitos(p.habitos, d), menu = ideas(), vacios = menu.filter(c => c.vacio);
  const grupo = (t, d, x, color) => x.length ? `<section class="habitos" style="--f:${color}"><h2>${t}</h2><p>${d}</p><ul>${x.map(i => `<li><i class="icono" aria-hidden="true">${dibujoDe(i.texto)}</i><div><b>${i.texto}</b><span>${i.consejo}</span></div></li>`).join('')}</ul></section>` : '';
  return `<header class="portada"><h1>${verMenu ? verMenu === 1 ? 'Ideas para mañana' : `Ideas para el ${DIAS[(new Date().getDay() + verMenu) % 7].toLowerCase()}` : 'Ideas para hoy'}</h1><p>${m && num ? `Estas ideas suman unas ${mil(C.sumar(menu).kcal)} kcal y ${mil(C.sumar(menu).p)} g de proteína, cerca de tu meta de ${mil(m.kcal)} kcal y ${m.p} g. Es una orientación: cambia lo que quieras.` : 'Recetas simples, con cantidades para una persona. Sirve lo que te acomode.'}</p></header>
    <div class="semana fechas">${[...Array(7)].map((_, i) => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() + i); return `<button data-accion="menudia" data-n="${i}" aria-pressed="${i === verMenu}">${i ? DIAS[d.getDay()].slice(0, 3) : 'Hoy'}<b>${d.getDate()}</b></button>`; }).join('')}</div>
    ${p.revisarDieta || !p.salud ? vistaAvisos() : ''}
    <div class="menu">${menu.map(c => c.vacio ? `<div class="idea sin-receta" data-b="${c.bloque}"><span class="pie-idea"><span class="momento">${K.BLOQUES[c.bloque]}</span><b>No tenemos una receta que calce</b><span class="detalle">Ninguna cumple con todo lo que marcaste, y preferimos no proponerte algo que evitas.</span></span></div>` : `<button class="idea sirve" data-b="${c.bloque}" data-accion="veridea" data-bloque="${c.bloque}"><span class="mantel">${platoServido(conIcono(c))}${cartel(c.kcal)}</span><span class="pie-idea"><span class="momento">${K.BLOQUES[c.bloque]}</span><b>${c.nombre}</b>${num ? `${reparto(c)}<span class="detalle">${detalleMacros(c)}</span>` : ''}<span class="mirar">${JUGAR} Cómo se cocina</span></span></button>`).join('')}</div>
    ${vacios.length ? '<p class="nota">Con varias restricciones a la vez, un nutricionista puede armar un menú completo para ti.</p>' : ''}
    ${menu.length > vacios.length ? `<section><details class="compras"><summary><h2>Compras para 7 días</h2></summary><div>${R.reglas(d).importa ? '<p class="nota">Lee la etiqueta de cada producto: la app no conoce las marcas que compras.</p>' : ''}${Object.entries(K.listaCompras(p, m, n)).map(([z, x]) => `<h3>${z}</h3><ul>${x.map(i => `<li><i class="icono" aria-hidden="true">${ICONO[i.id] || '🛒'}</i>${i.nombre}<span>${i.cant}</span></li>`).join('')}</ul>`).join('')}</div></details></section>` : ''}
    ${marco ? '' : '<section class="consejo"><h2>¿Quieres consejos para ti?</h2><p>Cuéntanos qué comes seguido. Es opcional y toma un minuto.</p><button class="principal" data-accion="rehacer" data-tramo="habitos">Contar qué como</button></section>'}
    ${grupo('No calza con lo que evitas', 'Lo marcaste como habitual, pero manda tu restricción. Si te equivocaste, corrígelo en Perfil.', h.conflicto, '#FFE0D1')}${grupo('Va bien', 'Ya es parte de tus días.', h.mas, '#DDF7E3')}${grupo('Ideas para sumar', 'Por si quieres probar.', h.sumar, '#D8F4FA')}${grupo('Con equilibrio', 'Va bien, mirando la cantidad o la frecuencia.', h.modera, '#FFEBB0')}${grupo('De vez en cuando', 'Nada está prohibido.', h.vez, '#FFDCE6')}${marco ? '<button class="secundario ancho" data-accion="rehacer" data-tramo="habitos">Cambiar lo que como</button>' : ''}`;
}

/* ---------- Pestaña Rutina ---------- */
const VIVOS = new Map(); // reproductores en pantalla
function pararVideos() { VIVOS.forEach(v => v.soltar()); VIVOS.clear(); }
const COLORES = ['#FFD54A', '#8FE0FA', '#FFB8D6', '#C3ABFF', '#FFB08A', '#9BE8C4'], POLERA = ['#E5383B', '#F0386B', '#7A3FE0', '#FF5A36', '#0F8FA8', '#E5383B'];
const TRIANGULO = '<svg viewBox="0 0 24 24"><path d="M5 3.200v17.600c0 1 1.100 1.600 2 1.100l14-8.800c.8-.5.8-1.700 0-2.200L7 2.100c-.9-.5-2 .1-2 1.100Z"/></svg>', PAUSA = '<svg viewBox="0 0 24 24"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>';
const JUGAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';
const seriesDe = (e, fecha = hoy) => { const g = S.entrenos[fecha]?.[e.id] || []; return Array.from({ length: Math.max(e.series, g.length) }, (_, i) => g[i] || { ok: false }); };
const rutinaDe = (mas = 0) => X.armarRutina(persona(), planHoy(mas), permisos());
const video = (id, n, nombre) => `<div class="video" data-video="${id}" style="--v:${COLORES[n % 6]}" data-color="${POLERA[n % 6]}"><canvas role="img" aria-label="Video animado: ${nombre}"></canvas><div class="zonas">${VIDEOS[id].foco.map(z => `<span>${ZONAS[z]}</span>`).join('')}</div>
  <button class="play" data-accion="play" aria-label="Reproducir ${nombre}">${TRIANGULO}</button><div class="controles"><button data-accion="play" aria-label="Pausar o reproducir">${TRIANGULO}</button><div class="linea-tiempo"><i></i></div><button data-accion="lento" aria-pressed="false" aria-label="Cámara lenta">1×</button></div></div>`;
const porTiempo = e => / s$/.test(e.reps), usaPeso = e => e.equipo.length && !e.equipo.every(x => ['banda', 'barradominadas'].includes(x)) || /mochila|botella/.test(e.id);
const coma = n => String(n).replace('.', ',');
const serieTexto = (s, e) => [s.kg ? `${coma(s.kg)} kg` : '', s.reps != null ? `${s.reps} ${e && porTiempo(e) ? 'seg' : 'rep'}` : ''].filter(Boolean).join(' × ') || 'hecha';
function tarjetaEjercicio(e, n, s, esHoy) {
  const g = seriesDe(e), u = X.ultimaVez(S.entrenos, e.id, hoy);
  return `${s.parejas && n % 2 === 0 ? `<h2 class="pareja">${n + 1 < s.ejercicios.length ? `Pareja ${n / 2 + 1}` : 'Para cerrar'}</h2>` : ''}<article class="ejercicio ${esHoy && g.every(x => x.ok) ? 'hecho' : ''}" data-ej="${e.id}" data-descanso="${s.descanso}">${video(e.id, n, e.nombre)}<div class="info"><h3>${e.nombre}</h3><p>${e.tecnica}</p>
      ${e.necesita ? `<p class="nota">Necesitas ${e.necesita}.</p>` : ''}${e.facil ? `<p class="nota">Más fácil: ${e.facil}</p>` : ''}
      <button class="aprender" data-accion="clase" data-id="${e.id}" data-n="${n}">${JUGAR}<span><b>Aprende a hacerlo</b>Clase con voz, paso a paso</span></button>
      <div class="registro">${g.map((x, i) => `<div class="serie"><label class="hecha"><input type="checkbox" data-serie="${i}" ${esHoy && x.ok ? 'checked' : ''} ${esHoy ? '' : 'disabled'} aria-label="Serie ${i + 1} de ${e.nombre}"><span>Serie ${i + 1}<b>${e.reps.replace(' s', '″')}</b></span></label>
        ${esHoy ? `${usaPeso(e) ? `<label class="dato"><input inputmode="decimal" data-anota="kg" data-i="${i}" value="${x.kg != null ? coma(x.kg) : ''}" placeholder="${u?.series[i]?.kg != null ? coma(u.series[i].kg) : ''}" aria-label="Kilos, serie ${i + 1} de ${e.nombre}">kg</label>` : ''}<label class="dato"><input inputmode="numeric" data-anota="reps" data-i="${i}" value="${x.reps ?? ''}" placeholder="${u?.series[i]?.reps ?? ''}" aria-label="${porTiempo(e) ? 'Segundos' : 'Repeticiones'}, serie ${i + 1} de ${e.nombre}">${porTiempo(e) ? 'seg' : 'rep'}</label>` : ''}</div>`).join('')}</div>
      ${u ? `<p class="nota">La última vez: ${u.series.map(x => serieTexto(x, e)).join(', ')}.${X.llegoAlTope(e, u) ? ' Llegaste al máximo del rango. Si te sentiste con control, puedes probar un poco más difícil. Tú decides.' : ''}</p>` : ''}
      <button class="texto" data-accion="cambiarejercicio" data-id="${e.id}">Cambiar este ejercicio</button></div></article>`;
}
function vistaRutina() {
  const p = persona(), perm = permisos(), plan = planHoy(), portada = (t, d) => `<header class="portada"><h1>${t}</h1><p>${d}</p></header>`;
  if (perm.rutina === 'no') return `${portada('Tu rutina', perm.limita ? 'Marcaste que un profesional te indicó limitar el ejercicio, o que sientes dolor en el pecho, mareos o desmayos. La app no te propone una rutina: consulta antes de entrenar.' : Z.avisosDe(perm).map(esc).join(' '))}${perm.limita ? '<button class="secundario ancho" data-accion="rehacer" data-tramo="ejercicio">Cambiar mis respuestas</button>' : ''}${historia()}`;
  const r = rutinaDe(), sigue = rutinaDe(7)[0];
  if (!r.length) return `${portada('Tu rutina', 'Todavía no sumas ejercicio a tu plan.')}<button class="principal ancho" data-accion="rehacer" data-tramo="ejercicio">Agregar ejercicio</button>${historia()}`;
  const d = new Date().getDay(); verDia ??= (r.find(x => x.dia === d) || r.find(x => x.dia > d) || r[0]).dia;
  const s = r.find(x => x.dia === verDia) || r[0], esHoy = s.dia === d;
  const total = s.suave ? 0 : s.ejercicios.reduce((a, e) => a + seriesDe(e).length, 0), van = !esHoy || s.suave ? 0 : s.ejercicios.reduce((a, e) => a + seriesDe(e).filter(x => x.ok).length, 0);
  return `<header class="portada"><h1>${s.nombre}</h1><p>${DIAS[s.dia]}${esHoy ? ', hoy' : ''}. ${s.suave ? 'Un día para moverte sin exigirte.' : `Unos ${s.minutos} minutos, con ${s.calentar} para calentar y los descansos incluidos.`}</p>
      ${esHoy && !s.suave ? `<div class="avance"><svg viewBox="0 0 100 100" aria-hidden="true">${anillo(van / total)}</svg><span id="van">${textoVan(van, total)}</span></div>` : ''}</header>
    <div class="semana">${SEMANA.map(x => { const hay = r.some(y => y.dia === x); return `<button data-accion="dia" data-dia="${x}" ${hay ? '' : 'disabled'} aria-pressed="${x === s.dia}">${DIAS[x].slice(0, 3)}</button>`; }).join('')}</div>
    ${p.minutos ? '' : '<div class="falta"><p><b>Falta un dato.</b> Dime cuánto tiempo tienes y qué equipo usas para ajustar tu rutina.</p><button class="principal" data-accion="rehacer" data-tramo="ejercicio">Ajustar mi rutina</button></div>'}
    ${perm.rutina === 'suave' ? '<p class="nota">Por lo que respondiste, es una rutina suave: con tu cuerpo o bandas y pocas series.</p>' : ''}
    ${s.suave ? `${s.vacio ? '<p class="nota">Con lo que marcaste para cuidar, o los ejercicios que quitaste, no queda ninguno para hoy. Preferimos no proponerte algo que evitas.</p>' : ''}<article class="ejercicio">${video('caminar', 1, 'Caminar')}<div class="info"><h3>Muévete suave</h3><p>${s.texto}</p></div></article>` : `${esHoy ? '' : '<p class="nota">Podrás anotar las series el día que te toca.</p>'}${s.parejas ? '<p class="nota">Tienes poco tiempo, así que van en parejas: haz una serie de cada uno, alternando.</p>' : ''}
    <label class="fila-descanso">Descanso entre series<select id="tiempo-descanso"><option value="">Automático (${s.descanso} s)</option>${X.DESCANSOS.map(x => `<option value="${x}" ${p.descanso === x ? 'selected' : ''}>${x} segundos</option>`).join('')}</select></label>
    <section class="consejo semana-plan"><h2>Primero, calienta ${s.calentar} minutos</h2><p>Muévete suave hasta entrar en calor. Después haz una o dos series fáciles del primer ejercicio, sin peso o con muy poco.</p></section>
    ${s.ejercicios.map((e, n) => tarjetaEjercicio(e, n, s, esHoy)).join('')}
    <section class="consejo semana-plan"><h2>Semana ${plan.semana} de ${X.BLOQUE}</h2><p>Los ejercicios se mantienen ${X.BLOQUE} semanas para que aprendas la técnica. Cada semana cambia el orden.</p><p>${plan.semana === X.BLOQUE ? 'La próxima semana cambian varios ejercicios.' : `La próxima semana, ${DIAS[sigue.dia].toLowerCase()} parte por ${sigue.primero || 'un día suave'}.`}</p></section>
    <section class="consejo"><h2>Cómo avanzar</h2><p>Termina cada serie con la sensación de poder hacer 1 a 3 repeticiones más, con buena técnica. La app no sube el peso por ti: tú decides cuándo.</p><p>Si aparece dolor en el pecho, mareo o un dolor punzante, detente y consulta.</p></section>`}
    <p class="nota">Las demostraciones están hechas por la app y pendientes de revisión por un profesional del ejercicio.</p>${historia()}`;
}
const fechaLarga = f => { const d = new Date(f + 'T12:00:00'); return `${DIAS[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`; };
const historia = (max = 5) => { const l = G.historial(S.entrenos, max); return l.length ? `<section><h2>Entrenamientos anteriores</h2><ul class="historial">${l.map(x => `<li><b>${fechaLarga(x.fecha)}</b>${x.ejercicios.map(e => { const y = X.EJERCICIOS.find(z => z.id === e.id); return `<span>${y.nombre}: ${e.series.map(s => serieTexto(s, y)).join(', ')}</span>`; }).join('')}</li>`).join('')}</ul></section>` : ''; };
const textoVan = (v, t) => v >= t ? '¡Rutina completa!' : v ? `Llevas ${v} de ${t} series` : `${t} series por hacer`;
function montarVideos() {
  $$('[data-video]').forEach(n => {
    const v = new Reproductor(n.querySelector('canvas'), n.dataset.video, { color: n.dataset.color }), barra = n.querySelector('.linea-tiempo i');
    // La portada muestra el movimiento a medio camino.
    if (!v.m.ciclo) v.t = v.m.t[0] * .55; v.alAvanzar = k => { barra.style.transform = `scaleX(${k})`; };
    n.querySelector('canvas').addEventListener('click', () => { if (!(v.arrastre > 8)) alternar(n); }); VIVOS.set(n, v); v.dibujar();
  });
}
function alternar(n) {
  const v = VIVOS.get(n), anda = !v.andando;
  VIVOS.forEach((x, m) => { if (x.andando) { x.pausar(); m.classList.remove('anda'); m.querySelector('.controles button').innerHTML = TRIANGULO; } });
  if (anda) { v.reproducir(); n.classList.add('anda'); n.querySelector('.controles button').innerHTML = PAUSA; }
}
let reloj = 0;
function descansar(seg) {
  const d = $('#descanso'), fin = Date.now() + seg * 1000; clearInterval(reloj); d.hidden = false; d.innerHTML = '<span>Descansa</span><b></b><button data-accion="saltar">Saltar</button>';
  const paso = () => { const q = Math.ceil((fin - Date.now()) / 1000); if (q <= 0) { clearInterval(reloj); d.hidden = true; avisar('¡Vamos con la siguiente serie!'); return; } d.querySelector('b').textContent = `${Math.floor(q / 60)}:${String(q % 60).padStart(2, '0')}`; };
  paso(); reloj = setInterval(paso, 250);
}
// Guarda una serie: hecha o no, kilos y repeticiones. Solo lo que la persona anota.
function guardarSerie(id, i, cambio) {
  const e = X.EJERCICIOS.find(x => x.id === id), total = $$(`[data-ej="${id}"] [data-serie]`).length, l = (S.entrenos[hoy] ||= {})[id] ||= [];
  while (l.length < Math.max(total, i + 1)) l.push({ ok: false }); Object.assign(l[i], cambio); for (const k of ['kg', 'reps']) if (l[i][k] === null) delete l[i][k];
  if (l.every(s => !s.ok && s.kg == null && s.reps == null)) delete S.entrenos[hoy][id]; guardar(); return e;
}
function marcarSerie(t) {
  const art = t.closest('[data-ej]'); if (revisarFecha()) return dibujar();
  guardarSerie(art.dataset.ej, +t.dataset.serie, { ok: t.checked });
  const todas = $$('[data-serie]'), van = todas.filter(x => x.checked).length; art.classList.toggle('hecho', [...art.querySelectorAll('[data-serie]')].every(x => x.checked));
  $('#van').textContent = textoVan(van, todas.length); const c = $('.portada .va'); c.setAttribute('opacity', van ? 1 : 0); c.style.strokeDashoffset = 2 * Math.PI * 40 * (1 - van / todas.length);
  if (!t.checked) return; if (van === todas.length) { clearInterval(reloj); $('#descanso').hidden = true; papelitos(); avisar('¡Rutina completa! Buen trabajo.'); } else descansar(+art.dataset.descanso || 90);
}
function anotarSerie(t) {
  if (revisarFecha()) return dibujar(); const id = t.closest('[data-ej]').dataset.ej, k = t.dataset.anota, n = numero(t.value), max = k === 'kg' ? 500 : 600;
  if (t.value.trim() && !(n >= 0 && n <= max && (k === 'kg' || Number.isInteger(n)))) { avisar(k === 'kg' ? 'Escribe los kilos con números, por ejemplo 12,5.' : 'Escribe un número entero.'); t.value = ''; return; }
  guardarSerie(id, +t.dataset.i, { [k]: t.value.trim() ? n : null });
}

/* ---------- Pestaña Perfil ---------- */
function grafico(pesos) {
  if (pesos.length < 2) return '';
  const v = pesos.map(x => x.kg), min = Math.min(...v) - .5, max = Math.max(...v) + .5, a = numeroDia(pesos[0].fecha), z = numeroDia(pesos.at(-1).fecha);
  const pt = pesos.map(x => [10 + (numeroDia(x.fecha) - a) / (z - a) * 280, 80 - (x.kg - min) / (max - min) * 70]);
  return `<svg class="grafico" viewBox="0 0 300 90" role="img" aria-label="Tu peso pasó de ${dec(v[0])} a ${dec(v.at(-1))} kilos"><polyline points="${pt.map(q => q.join()).join(' ')}"/>${pt.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</svg>`;
}
// Mirar hacia atrás. El peso y las medidas son opcionales y no se muestran si la persona ocultó los números.
function vistaProgreso() {
  const p = S.perfil, perm = permisos(), r = G.resumenSemana(S, hoy), num = conNumeros(), pesos = [...S.pesos].sort((a, b) => a.fecha.localeCompare(b.fecha)), med = [...S.medidas].sort((a, b) => b.fecha.localeCompare(a.fecha)), hab = Object.fromEntries(Z.habitosPara(perm).map(h => [h[0], h]));
  const dato = (n, t) => `<div style="--m:var(--fruta)"><b>${n}</b><span>${t}</span></div>`;
  return `<header class="portada"><h1>Tu progreso</h1><p>${G.fraseSemana(r)}</p></header>
    <section><h2>Últimos 7 días</h2><div class="tres">${dato(r.diasConComida, 'días con comidas')}${dato(r.momentos, 'comidas')}${dato(r.diasEntreno, 'días de ejercicio')}${dato(r.series, 'series')}</div>${num && r.kcal ? `<p class="nota">En los días que anotaste, el promedio fue de ${mil(r.kcal)} kcal y ${mil(r.proteina)} g de proteína. Si faltó anotar algo, el número real es otro.</p>` : ''}
      ${Object.keys(r.habitos).length ? `<ul class="lista-habitos">${Object.entries(r.habitos).filter(([id]) => hab[id]).map(([id, n]) => `<li><i class="icono" aria-hidden="true">${hab[id][2]}</i>${hab[id][1]}<span>${n} ${n === 1 ? 'día' : 'días'}</span></li>`).join('')}</ul>` : ''}</section>
    ${Z.vePeso(p, perm) ? `<section><h2>Tu peso</h2><p>Es opcional. Sube y baja por muchas razones, como el agua o la hora del día.</p>${grafico(pesos)}<form id="peso" class="linea"><label>Peso de hoy (kg)<input name="kg" inputmode="decimal" autocomplete="off"></label><button class="principal">Guardar</button></form><p class="nota">La app ya no cambia tus metas según el peso. Está en pausa hasta que un profesional revise esa función.</p></section>
    <section><details class="compras"><summary><h2>Medidas (opcional)</h2></summary><div><form id="medidas"><div class="dos">${Object.entries(D.NOMBRES_MEDIDAS).map(([k, n]) => `<label>${n} (cm)<input name="${k}" inputmode="decimal" autocomplete="off"></label>`).join('')}</div><p class="error" role="alert"></p><button class="principal ancho">Guardar medidas</button></form>${med.length ? `<ul class="historial">${med.slice(0, 8).map(x => `<li><b>${fechaLarga(x.fecha)}</b><span>${Object.entries(D.NOMBRES_MEDIDAS).filter(([k]) => x[k]).map(([k, n]) => `${n} ${coma(x[k])} cm`).join(', ')}</span></li>`).join('')}</ul>` : ''}</div></details></section>` : ''}
    ${historia(20)}<section><button class="secundario ancho" data-accion="volverhoy">Volver a Hoy</button></section>`;
}
function vistaPerfil() {
  const p = persona(), perm = permisos(), m = metas(), d = dieta(), evita = [...d.alergias.map(x => `alergia a ${R.nombreDe(x)}`), ...d.intolerancias.map(x => `intolerancia a ${R.nombreDe(x)}`), d.patron, ...d.culturales.map(x => R.nombreDe(x)), ...d.preferencias.map(x => `no te gusta: ${R.nombreDe(x)}`)].filter(Boolean);
  const fila = (t, x, k) => `<li><div><b>${t}</b><span>${x}</span></div><button class="secundario" data-accion="rehacer" data-tramo="${k}" aria-label="Cambiar: ${t}">Cambiar</button></li>`;
  return `<header class="portada"><h1>${esc(p.nombre) || 'Tu perfil'}</h1><p>${perm.metas ? `Objetivo: ${C.OBJETIVOS[m?.objetivo || 'mantener'].corto || C.OBJETIVOS[m?.objetivo || 'mantener'].nombre.toLowerCase()}.` : 'Usas el modo de hábitos, sin metas calculadas.'}</p></header>${vistaAvisos()}
    <section><h2>Tus respuestas</h2><ul class="ajustes">${fila('Salud y metas', perm.metas ? m && conNumeros() ? `${C.OBJETIVOS[m.objetivo].nombre}.` : 'Puedes usar metas estimadas.' : Z.avisosDe(perm).map(esc).join(' '), 'salud')}${fila('Lo que no comes', evita.length ? `${esc(mayuscula(evita.join(', ')))}.` : 'Nada marcado.', 'dieta')}${perm.menu ? fila('Tus comidas', K.NOCHES.find(n => n[0] === p.noche)?.[1] || 'Sin elegir.', 'comida') : ''}${fila('Ejercicio', p.dias?.length && perm.rutina !== 'no' ? `${mayuscula(nombrarDias([...p.dias].sort((a, b) => (a || 7) - (b || 7))))}${p.cuidados?.length ? `. Cuidas: ${p.cuidados.map(c => (Z.ZONAS_CUIDADO.find(z => z[0] === c)?.[1] || c).toLowerCase()).join(', ')}` : ''}.` : 'Sin rutina.', 'ejercicio')}</ul>
      ${p.vetados?.length || Object.keys(p.cambios || {}).length ? '<button class="secundario ancho" data-accion="recuperar">Volver a los ejercicios originales</button>' : ''}</section>
    ${m && conNumeros() ? `<section><h2>Tu meta</h2><p><b>${mil(m.kcal)} kcal y ${m.p} g de proteína al día.</b> ${m.propia ? 'La pusiste tú.' : `Estimamos que gastas cerca de ${mil(m.mantenimiento)} kcal${m.cambio < 0 ? `, y le restamos ${mil(-m.cambio)}` : m.cambio > 0 ? `, y le sumamos ${mil(m.cambio)}` : ''}.`}</p>
      <p class="nota">Ninguna fórmula conoce tu gasto exacto, y otra app puede darte un número distinto. Si un nutricionista te dio una meta, o prefieres otra, ponla tú.</p><button class="secundario ancho" data-accion="metapropia">${m.propia ? 'Cambiar mi meta' : 'Poner mi propia meta'}</button></section>` : ''}
    <section><h2>Números</h2>${perm.puedeVerNumeros ? `<label class="interruptor"><input type="checkbox" id="sinnumeros" ${p.sinNumeros ? 'checked' : ''}><span><b>Ocultar calorías y peso</b>La fruta se llena con tus comidas y hábitos.</span></label>` : '<p>Con tus respuestas la app se usa sin calorías ni peso a la vista.</p>'}</section>
    <section><h2>Fotos con IA</h2><p>Saca una foto a tu comida y la app te propone qué es. Funciona dentro del teléfono, sin clave y sin enviar nada.</p><p class="nota" id="estado-ia">La primera foto te pedirá bajar ${IA.MODELO.megas} MB. Está al tocar el botón + de abajo.</p><button class="secundario" data-accion="quitaria" id="quitar-ia" hidden>Borrar la IA de este teléfono</button></section>
    <section><h2>Voz de las clases</h2>${voces().length ? `<label>Voz<select id="voz">${voces().slice(0, 30).map((v, i) => `<option value="${esc(v.name)}" ${v.name === S.nombreVoz || !S.nombreVoz && !i ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label><button class="secundario" data-accion="probarvoz">Escuchar</button>` : '<p>Este teléfono no mostró voces en español. Las clases igual tienen todo el texto en pantalla.</p>'}<p class="nota">Son las voces de tu teléfono. En iPhone puedes bajar una más natural en Ajustes, Accesibilidad, en la parte de contenido leído.</p></section>
    <section><h2>Tus datos</h2><p><b>Se quedan en este teléfono:</b> tu perfil, respuestas de salud, comidas, peso, medidas y entrenamientos. No hay cuenta ni servidor.</p><p><b>Salen del teléfono</b> solo si tú lo pides: la palabra que buscas o el número de un código de barras van a Open Food Facts. La cámara y las fotos se usan dentro del teléfono: no se envían ni se guardan. Además, GitHub entrega la app y ve tu dirección de internet, como cualquier página.</p>
      <div class="apilado"><button class="secundario" data-accion="exportar">Guardar un respaldo</button><label class="secundario archivo">Recuperar un respaldo<input type="file" id="importar" accept="application/json,.json"></label><button class="secundario" data-accion="rehacer">Cambiar todas mis respuestas</button><button class="peligro" data-accion="borrartodo">Borrar todos mis datos</button></div><p class="nota">El respaldo es un archivo sin contraseña e incluye tus respuestas de salud. Guárdalo en un lugar privado.</p></section>
    <section><details class="estudios"><summary><h2>En qué se basa la app</h2></summary><p class="nota">Los estudios muestran promedios: tu resultado puede ser otro. Ningún profesional ha revisado ni certificado esta app. Orienta, y no reemplaza a un profesional de salud.</p><ul class="fuentes">${FUENTES.map(f => `<li><a href="${f.url}" target="_blank" rel="noopener">${f.tema}</a><span>${f.dice}</span><span><b>Límites:</b> ${f.limite}</span></li>`).join('')}</ul><p class="nota">Productos envasados: © colaboradores de <a href="https://cl.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a>, bajo licencia <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL 1.0</a>. Los cargan voluntarios, pueden tener errores y no sirven para fines médicos. <a href="datos/productos-cl.txt" download>Descargar la base que usa la app</a>.</p><p class="nota">IA de fotos: <a href="https://github.com/microsoft/Cream/tree/main/TinyCLIP" target="_blank" rel="noopener">TinyCLIP</a>, © Microsoft, <a href="datos/ojo-licencia.txt" target="_blank">licencia MIT</a>.</p></details></section>`;
}

/* ---------- Anotar comida ---------- */
// H es el estado de la hoja. "plato" junta todo lo que se va a anotar junto, por ejemplo yogur + Milo.
let H = null;
const bloquePorHora = () => { const h = new Date().getHours(); return h < 11 ? 'desayuno' : h < 16 ? 'almuerzo' : h < 20 ? 'once' : 'cena'; };
const ALIAS_MENU = Object.fromEntries(Object.values(K.ALIMENTOS).map(a => [a.id, { ...a, icono: ICONO[a.id] || '🍽️' }]));
const todos = () => [...S.propios, ...CATALOGO];
const buscarId = id => H?.linea?.find(a => a.id === id) || producto(id) || todos().find(a => a.id === id) || ALIAS_MENU[id];
const servir = (a, gramos = a.porcion) => { const k = gramos / 100, r = x => Math.round(x * k * 10) / 10; return { ref: a.id, origen: procedencia(a).estado, nombre: a.nombre, icono: a.icono, gramos: Math.round(gramos), porcion: a.porcion, ml: esLiquido(a), base: [a.kcal, a.p, a.c, a.g], kcal: Math.round(a.kcal * k), p: r(a.p), c: r(a.c), g: r(a.g) }; };
const conGramos = (x, gr) => { const k = gr / 100, r = v => Math.round(v * k * 10) / 10, [a, b, c, d] = x.base; return { ...x, gramos: Math.round(gr), kcal: Math.round(a * k), p: r(b), c: r(c), g: r(d) }; };
// Advertencia sobre un alimento según lo que la persona evita. Nunca dice que algo es seguro.
const advertencia = a => { const v = R.revisar(a, dieta()); return v.estado === 'sinconflicto' ? '' : `<p class="alerta" data-nivel="${v.estado}"><b>${v.estado === 'evitar' ? 'Cuidado.' : 'Sin confirmar.'}</b> ${esc(R.explicar(v))}</p>`; };
const deRegistro = x => (x.ref && buscarId(x.ref)) || { nombre: x.nombre, propio: true };
const cuadros = t => !conNumeros() ? '' : `<div class="tres">${[['kcal', 'Calorías', '--desayuno', ''], ['p', 'Proteína', '--prot', ' g'], ['c', 'Carbos', '--carb', ' g'], ['g', 'Grasas', '--gras', ' g']].map(([k, n, v, u]) => `<div style="--m:var(${v})"><b>${mil(t[k])}${u}</b><span>${n}</span></div>`).join('')}</div>`;

function abrirHoja(bloque, modo = 'inicio', extra = {}) {
  H = { bloque: bloque || bloquePorHora(), modo, q: '', cat: '', plato: [], ...extra }; hoja.className = modo === 'idea' ? 'baja' : ''; cargarProductos().then(() => { if (hoja.open && H?.modo === 'inicio' && H.q) resultados(); }); dibujarHoja(); if (!hoja.open) hoja.showModal();
}
let claseViva = null;
const soltarClase = () => { claseViva?.soltar(); claseViva = null; };
let lector = null;
const soltarLector = () => { lector?.soltar(); lector = null; };
function cerrarHoja() {
  soltarClase(); soltarLector();
  if (!hoja.open) return Promise.resolve();
  $('#aviso').classList.remove('ver'); document.body.append($('#aviso'));
  if (calma()) { hoja.close(); return Promise.resolve(); }
  hoja.classList.add('cierra'); return new Promise(ok => setTimeout(() => { hoja.classList.remove('cierra'); hoja.close(); ok(); }, 230));
}
function dibujarHoja(paso = true) {
  soltarClase(); soltarLector();
  const num = conNumeros(); let c = '', titulo = 'Anotar comida', bloques = true;
  if (H.modo === 'inicio') c = `<div class="buscador"><label><input id="buscar" type="search" enterkeyhint="search" value="${esc(H.q)}" autocomplete="off" aria-label="Buscar alimento" placeholder="Milo, Chocapic, marraqueta…"></label></div>
    <div class="chips"><button data-accion="cat" data-cat="" aria-pressed="${!H.cat}">⭐ Lo tuyo</button>${Object.entries(CATEGORIAS).map(([k, [n, i]]) => `<button data-accion="cat" data-cat="${k}" aria-pressed="${H.cat === k}">${i} ${n}</button>`).join('')}</div><div class="resultados"></div>`;
  if (H.modo === 'ficha') { const a = buscarId(H.id), x = servir(a, H.gramos); titulo = CATEGORIAS[a.cat]?.[0] || 'Alimento'; const veces = H.gramos / a.porcion;
    c = `<div class="ficha"><div class="grande" aria-hidden="true">${esc(a.icono)}</div><h3>${esc(a.nombre)}</h3><p class="nota">${esc(a.medida)}: ${a.porcion} ${x.ml ? 'ml' : 'g'}. ${procedencia(a).texto}</p>${advertencia(a)}
      <div class="contador"><button data-accion="menos" aria-label="Menos">−</button><strong><span id="veces">${dec(veces).replace(',0', '')}</span><small>${veces === 1 ? 'porción' : 'porciones'}</small></strong><button data-accion="masporcion" aria-label="Más">+</button></div>
      <label class="gramos"><input id="gr" inputmode="decimal" value="${H.gramos}" aria-label="Cantidad"> ${x.ml ? 'ml' : 'gramos'}</label><div id="cuadros">${cuadros(x)}</div>
      <button class="principal ancho" data-accion="alplato">Sumar a mi plato</button>${a.propio || S.propios.some(y => y.id === a.id) ? '<button class="texto" data-accion="olvidar">Quitar de mis alimentos</button>' : ''}</div>`; }
  if (H.modo === 'plato') { titulo = 'Tu plato'; const t = C.sumar(H.plato); c = `<div class="sirve" data-b="${H.bloque}"><div class="mantel">${platoServido(H.plato)}${cartel(t.kcal)}</div></div>${cuadros(t)}
    <ul class="editar">${H.plato.map((x, i) => { const v = R.revisar(deRegistro(x), dieta()); return `<li><i class="icono" aria-hidden="true">${esc(x.icono)}</i><div><b>${esc(x.nombre)}</b><small>${num ? `${x.kcal == null ? 'Sin dato de energía' : `${mil(x.kcal)} kcal`}` : ''}${v.estado === 'evitar' ? `<span class="marca-evita">${esc(R.explicar(v))}</span>` : ''}</small></div>${x.base ? `<div class="pasos"><button data-accion="ajusta" data-i="${i}" data-d="-1" aria-label="Menos ${esc(x.nombre)}">−</button><input inputmode="numeric" data-gramos="${i}" value="${x.gramos}" aria-label="Cantidad de ${esc(x.nombre)}"><button data-accion="ajusta" data-i="${i}" data-d="1" aria-label="Más ${esc(x.nombre)}">+</button></div>` : `<button class="quitar" data-accion="ajusta" data-i="${i}" data-d="0" aria-label="Quitar ${esc(x.nombre)}">×</button>`}</li>`; }).join('')}</ul><div class="dos"><button class="secundario" data-accion="volver">Agregar otra cosa</button><button class="secundario" data-accion="favorito">Guardar plato</button></div>`; }
  if (H.modo === 'idea') { const x = H.idea; titulo = K.BLOQUES[H.bloque]; bloques = false; c = `<div class="sirve" data-b="${H.bloque}"><div class="mantel">${platoServido(conIcono(x))}${cartel(x.kcal)}</div></div><h2 style="margin-top:16px">${x.nombre}</h2>${cuadros(x)}<ul class="ingredientes">${conIcono(x).map(i => `<li><i class="icono" aria-hidden="true">${i.icono}</i>${K.ALIMENTOS[i.id].nombre}<span>${i.gramos} ${K.EN_ML.includes(i.id) ? 'ml' : 'g'}</span></li>`).join('')}</ul>${R.reglas(dieta()).importa && K.leerEtiquetas(x).length ? `<p class="alerta" data-nivel="dudoso"><b>Lee las etiquetas</b> de: ${K.leerEtiquetas(x).join(', ')}. La app no conoce la marca que vas a usar.</p>` : ''}
    <button class="aprender" data-accion="cocinar">${JUGAR}<span><b>Cómo se cocina</b>Video con voz, ${K.recetaDe(x).length} pasos</span></button>${verMenu ? '' : '<div class="apilado" style="margin-top:14px"><button class="principal" data-accion="comi">Comí esto</button><button class="secundario" data-accion="favoritoidea">Guardar como favorito</button><div class="dos"><button class="secundario" data-accion="cambiar">Cambiar algo</button><button class="secundario" data-accion="otraidea">Otra idea</button></div></div>'}`; }
  if (H.modo === 'clase') { titulo = H.receta ? H.idea.nombre : H.ej.nombre; bloques = false; const pasos = H.receta || H.pasos; c = `<div class="clase" style="--v:${H.color}"></div><ol class="pasos-lista">${pasos.map((x, i) => `<li><button data-accion="irpaso" data-i="${i}"><b>${esc(x.titulo)}${x.minutos > 1 ? ` <em>${x.minutos} min</em>` : ''}</b><span>${esc(x.texto)}</span></button></li>`).join('')}</ol>${H.receta ? '<button class="secundario ancho" data-accion="volveridea">Volver al plato</button>' : ''}`; }
  if (H.modo === 'manual') { titulo = num ? 'Calorías a mano' : 'Anotar a mano'; c = `<form id="manual"><label>¿Qué comiste?<input name="nombre" maxlength="80"></label>${num ? '<p class="nota">Si no sabes un dato, déjalo vacío.</p>' : ''}<div class="dos" ${num ? '' : 'hidden'}>${[['kcal', 'Calorías'], ['p', 'Proteína (g)'], ['c', 'Carbohidratos (g)'], ['g', 'Grasas (g)']].map(([k, t]) => `<label>${t}<input name="${k}" inputmode="decimal"></label>`).join('')}</div><p class="error" role="alert"></p><button class="principal ancho">Sumar a mi plato</button></form>`; }
  if (H.modo === 'crear') { titulo = 'Crear alimento'; c = `<form id="crear"><p class="nota">Copia la columna de 100 g o 100 ml de la etiqueta. ${H.codigo ? 'La próxima vez bastará con escanear su código.' : 'Queda guardado para la próxima vez.'}</p><label>Nombre<input name="nombre" maxlength="60" value="${esc(H.q)}"></label><div class="dos">${[['kcal', 'Calorías'], ['p', 'Proteína (g)'], ['c', 'Carbohidratos (g)'], ['g', 'Grasas (g)'], ['porcion', 'Una porción (g o ml)']].map(([k, t]) => `<label>${t}<input name="${k}" inputmode="decimal"></label>`).join('')}</div><p class="error" role="alert"></p><button class="principal ancho">Guardar alimento</button></form>`; }
  if (H.modo === 'meta') { titulo = 'Tu propia meta'; bloques = false; const q = persona(), m = metas(), l = C.limitesPropios(q);
    c = `<p>Nuestra estimación es de ${mil(m.estimada)} kcal y ${m.protEstimada} g de proteína.</p><form id="meta"><div class="dos"><label>Calorías al día<input name="kcal" inputmode="numeric" autocomplete="off" value="${m.kcal}"></label><label>Proteína (g)<input name="p" inputmode="numeric" autocomplete="off" value="${m.p}"></label></div><p class="nota">Con tus datos la app acepta entre ${mil(l.min)} y ${mil(l.max)} kcal, y entre ${l.pMin} y ${l.pMax} g de proteína. Menos que eso conviene verlo con un nutricionista.</p><p class="error" role="alert"></p><button class="principal ancho">Usar esta meta</button></form>${m.propia ? '<button class="secundario ancho" data-accion="quitarmeta" style="margin-top:10px">Volver a la estimación</button>' : ''}`; }
  if (H.modo === 'alternativas') { titulo = 'Cambiar ejercicio'; bloques = false; const e = X.EJERCICIOS.find(y => y.id === H.id), l = X.alternativas(persona(), H.id, permisos());
    c = `<p>En vez de <b>${e.nombre.toLowerCase()}</b> puedes hacer:</p>${l.length ? `<ul class="ajustes">${l.map(y => `<li><div><b>${y.nombre}</b><span>${y.equipo.length ? 'Con tu equipo.' : 'Sin equipo.'}${y.tecnico ? ' Pide más técnica.' : ''}${y.facil ? ` Más fácil: ${y.facil}` : ''}</span></div><button class="secundario" data-accion="elegirejercicio" data-id="${y.id}" aria-label="Elegir ${y.nombre}">Elegir</button></li>`).join('')}</ul>` : '<p class="nota">No hay otro del mismo tipo con tu equipo y lo que cuidas.</p>'}<button class="secundario ancho" data-accion="vetar" data-id="${H.id}">Quitarlo de mi rutina</button>`; }
  if (H.modo === 'codigo') { titulo = 'Código de barras'; const mirando = hayCamara() && !H.cargando && !H.error && !H.preguntar;
    c = `${mirando ? `<div class="lector"><video playsinline muted aria-label="Cámara"></video><i aria-hidden="true"></i><div class="ayudas"><button data-accion="acercar" aria-pressed="false" hidden>🔍 Acercar</button><button data-accion="linterna" aria-pressed="false" hidden>🔦 Luz</button></div></div><p class="nota guia-camara" role="status">Abriendo la cámara…</p>` : ''}
      ${H.preguntar ? `<h3>No está en la app</h3><p>¿Buscamos el código ${esc(H.codigo)} en Open Food Facts? Solo se envía ese número.</p><div class="apilado"><button class="principal" data-accion="codigolinea">Buscar en internet</button><button class="secundario" data-accion="crearcodigo">Crearlo con su etiqueta</button><button class="secundario" data-accion="codigo">Escanear otra vez</button></div>` : ''}
      ${H.cargando ? `<p class="nota" role="status">Buscando el producto ${esc(H.codigo)}…</p>` : ''}${H.error ? `<p class="error" role="alert">${esc(H.error)}</p><div class="apilado">${H.codigo ? '<button class="principal" data-accion="crearcodigo">Crearlo con su etiqueta</button>' : ''}${hayCamara() ? `<button class="secundario" data-accion="codigo">${H.codigo ? 'Escanear otra vez' : 'Abrir la cámara'}</button>` : ''}</div>` : ''}
      <label class="secundario ancho archivo">🖼️ Usar una foto del código<input type="file" accept="image/*" data-fotocodigo ${H.cargando ? 'disabled' : ''}></label>
      <form id="codigo"><label>O escribe los números bajo las barras<input name="codigo" inputmode="numeric" maxlength="20" autocomplete="off" value="${esc(H.codigo || '')}" placeholder="780…"></label><button class="secundario ancho" ${H.cargando ? 'disabled' : ''}>${H.cargando ? 'Buscando…' : 'Buscar producto'}</button></form>`; }
  // La foto se mira dentro del teléfono y no se guarda. La IA propone y la persona elige.
  if (H.modo === 'foto') { titulo = 'Foto de tu comida'; c = `<img class="foto ${H.cargando ? 'mira' : ''}" src="${H.foto}" alt="Foto de tu comida">
      ${H.cargando ? `<p role="status">${H.bajando ? 'Bajando la IA. Solo pasa una vez.' : 'Mirando tu foto…'}</p>${H.bajando ? '<progress id="bajada" max="1" value="0" aria-label="Avance de la descarga"></progress>' : ''}` : H.falta ? `<h3>Falta bajar la IA</h3><p>Pesa ${IA.MODELO.megas} MB y se baja una sola vez, ojalá con wifi. Después funciona sin internet y <b>tus fotos no salen del teléfono</b>.</p><button class="principal ancho" data-accion="bajaria">Bajar la IA</button>` : ''}
      <p class="error" role="alert">${esc(H.error || '')}</p>${H.error && !H.falta ? '<button class="principal ancho" data-accion="mirarfoto">Probar otra vez</button>' : ''}${H.cargando ? '' : '<button class="secundario ancho" data-accion="volver">Buscar a mano</button>'}`; }
  if (H.modo === 'propuestas') { titulo = '¿Qué es?'; const r = H.propuestas; c = `<img class="foto chica" src="${H.foto}" alt="Foto de tu comida">
      <p>${r.esComida ? r.segura ? 'Esto es lo que más se parece. Marca lo que haya en tu plato.' : 'No está claro. Estas son las más parecidas: marca solo si alguna es correcta.' : 'No parece comida. Si lo es, elige de la lista o búscala a mano.'}</p>
      <div class="opciones propuestas">${r.opciones.map((x, i) => { const v = R.revisar(x.a, dieta()); return `<button class="opcion" data-accion="marcar" data-i="${i}" aria-pressed="${x.elegido}"><i aria-hidden="true">${esc(x.a.icono)}</i><div><b>${esc(x.a.nombre)}</b>${v.estado === 'evitar' ? `<span class="marca-evita">${esc(R.explicar(v))}</span>` : v.estado === 'dudoso' ? '<span>No conocemos todos sus ingredientes.</span>' : ''}</div></button>`; }).join('')}</div>
      <p class="nota">La IA puede equivocarse. No ve ingredientes escondidos ni alérgenos, y la cantidad la pones tú en el paso siguiente.</p><p class="error" role="alert"></p><button class="principal ancho" data-accion="confirmarfoto">Seguir con lo marcado</button><button class="secundario ancho" data-accion="volver">Ninguna, buscar a mano</button>`; }
  const aviso = $('#aviso'); if (hoja.contains(aviso)) document.body.append(aviso);
  hoja.innerHTML = `<header><h2>${titulo}</h2><button class="quitar" data-accion="cerrar" aria-label="Cerrar">×</button></header>
    ${bloques ? `<div class="bloques">${Object.entries(K.BLOQUES).map(([id, n]) => `<button data-b="${id}" data-accion="bloque" data-bloque="${id}" aria-pressed="${id === H.bloque}"><i aria-hidden="true">${EMOJI[id]}</i>${n}</button>`).join('')}</div>` : ''}
    <div class="cuerpo ${paso ? 'paso' : ''}">${c}${!['inicio', 'plato', 'idea', 'clase', 'alternativas', 'meta', 'foto', 'propuestas'].includes(H.modo) ? '<button class="texto ancho" data-accion="volver">Volver</button>' : ''}</div><div id="pie-hoja"></div>`;
  if (H.modo === 'inicio') resultados(); if (H.modo === 'clase') montarClase(); if (H.modo === 'codigo') montarLector(); bandeja();
}
function montarClase() {
  const pasos = H.receta ? pasosCocina(H.receta, getComputedStyle(document.documentElement).getPropertyValue(`--${H.bloque}`).trim() || '#FFB703') : H.pasos, marcar = () => $$('.pasos-lista button').forEach((b, i) => b.toggleAttribute('aria-current', i === claseViva?.i));
  claseViva = new Clase($('.clase'), pasos, { voz: S.voz, nombreVoz: S.nombreVoz, alCambiarVoz: v => { S.voz = v; guardar(); }, alTerminar: () => H.receta ? ACCIONES.volveridea() : cerrarHoja() });
  const ir = claseViva.ir.bind(claseViva); claseViva.ir = (i, x) => { ir(i, x); marcar(); }; marcar();
}
function montarLector() {
  const v = $('.lector video'), este = H; if (!v) return;
  lector = new Lector(v, {
    alListo() { $('.lector').classList.add('viva'); $('.guia-camara').textContent = 'Pon las barras dentro del marco. Si se ve borroso, aleja un poco el teléfono.'; $('[data-accion=linterna]').hidden = !lector.puede.torch; $('[data-accion=acercar]').hidden = !(lector.puede.zoom?.max >= 2); },
    alFallar(m) { if (H !== este || este.modo !== 'codigo') return; este.error = m; este.codigo = ''; dibujarHoja(false); },
    alLeer(c) { if (H === este && hoja.open) buscarBarras(c); },
  });
}
// Busca primero en tus alimentos y en la lista de la app. Solo usa internet si no está ahí.
async function buscarBarras(texto, enLinea = false) {
  const este = H, c = este.codigo = String(texto).replace(/\D/g, ''), sigue = () => H === este && hoja.open && este.modo === 'codigo';
  este.error = ''; este.preguntar = false; este.cargando = true; dibujarHoja(false);
  try {
    await cargarProductos(); let a = porCodigo(c, S.propios);
    if (!a) {
      if (!/^\d{8,14}$/.test(c)) { este.codigo = ''; throw new Error('El código tiene entre 8 y 14 números.'); }
      if (c.length > 8 && !codigoValido(c)) { este.codigo = ''; throw new Error('Hay un número equivocado en ese código. Revísalo y prueba otra vez.'); }
      if (c.length === 13 && c[0] === '2') { este.codigo = ''; throw new Error('Ese código lo pone el supermercado, por ejemplo al pesar fiambre o queso. Busca el alimento por su nombre.'); }
      if (!enLinea) { este.preguntar = true; este.cargando = false; if (sigue()) dibujarHoja(false); return; }
      a = await buscarCodigo(c);
    }
    if (sigue()) { este.linea = [a]; este.lineaDe = null; este.id = a.id; este.gramos = a.porcion; este.modo = 'ficha'; este.cargando = false; dibujarHoja(); }
  } catch (x) { este.error = x.message; }
  este.cargando = false; if (sigue()) dibujarHoja(false);
}
function abrirClase(extra, bloque) {
  if (hoja.open) { Object.assign(H, extra, { modo: 'clase' }); hoja.className = ''; dibujarHoja(); } else abrirHoja(bloque, 'clase', extra);
  claseViva.reproducir(); // en el mismo toque, para que el iPhone permita la voz
}
function bandeja() {
  const p = $('#pie-hoja'); if (!p) return; if (!H.plato.length || ['idea', 'clase', 'ficha', 'manual', 'crear', 'codigo', 'foto', 'propuestas', 'alternativas', 'meta'].includes(H.modo)) { p.innerHTML = ''; return; }
  const t = C.sumar(H.plato); p.innerHTML = `<div class="bandeja"><div><span class="pila" aria-hidden="true">${H.plato.slice(-6).map(x => esc(x.icono)).join('')}</span><br><b>${conNumeros() ? `${mil(t.kcal)} kcal` : `${H.plato.length} ${H.plato.length === 1 ? 'alimento' : 'alimentos'}`}</b></div><button class="principal" data-accion="${H.modo === 'plato' ? 'anotar' : 'verplato'}">${H.modo === 'plato' ? `Anotar en ${K.BLOQUES[H.bloque]}` : `Ver plato (${H.plato.length})`}</button></div>`;
}
const fila = (a, i) => `<li class="entra" style="--i:${Math.min(i, 12)}"><button class="elegir" data-accion="elegir" data-id="${esc(a.id)}"><i class="icono" aria-hidden="true">${esc(a.icono)}</i><span><b>${esc(a.nombre)}</b><small>${a.envase ? `${esc(a.envase)}. ` : ''}${esc(a.medida)}${a.cat === 'linea' && a.porcion !== 100 ? ` de ${a.porcion} ${a.ml ? 'ml' : 'g'}` : ''}${conNumeros() ? `, ${a.aprox ? 'cerca de ' : ''}${mil(a.kcal * a.porcion / 100)} kcal` : ''}${R.revisar(a, dieta()).estado === 'evitar' ? '<span class="marca-evita">No calza con lo que evitas</span>' : ''}</small></span></button><button class="sumar" data-accion="sumar" data-id="${esc(a.id)}" aria-label="Sumar ${esc(a.nombre)}">+</button></li>`;
// Comidas completas para anotar otra vez con un toque.
const repetir = (t, x, de) => x.length ? `<h3>${t}</h3><ul class="repetir">${x.map((y, i) => { const s = C.sumar(y.items), n = y.nombre || y.items.map(z => z.nombre).join(', '); return `<li><button data-accion="repetir" data-de="${de}" data-i="${i}"><i class="icono" aria-hidden="true">${esc(y.items[0].icono)}</i><span><b>${esc(n)}</b><small>${conNumeros() ? `${mil(s.kcal)} kcal` : `${y.items.length} ${y.items.length === 1 ? 'alimento' : 'alimentos'}`}</small></span></button>${de === 'fav' ? `<button class="quitar" data-accion="quitarfavorito" data-i="${i}" aria-label="Quitar ${esc(n)} de tus platos">×</button>` : ''}</li>`; }).join('')}</ul>` : '';
const grupoLista = (t, x) => x.length ? `<h3>${t}</h3><ul>${x.map(fila).join('')}</ul>` : '';
function resultados() {
  const r = $('.resultados'); if (!r) return; const q = H.q.trim(); let c = '';
  $('.chips').hidden = !!q;
  if (q) {
    const propios = new Set(S.propios.map(a => a.id)), x = buscarEn(todos(), q, 14), conMarca = buscarEn(productos(), q, 400).filter(a => !propios.has(a.id)), marcas = marcasDe(conMarca);
    if (!marcas.some(m => m[0] === H.marca)) H.marca = '';
    const elegidos = H.marca ? conMarca.filter(a => a.marca === H.marca) : conMarca, tope = H.tope || 30, partes = x.length + conMarca.length < 3 ? buscarPartes(todos(), q).filter(a => !x.includes(a)) : [];
    c = (H.marca ? '' : grupoLista('Lo más común', x)) + grupoLista('Súmalos por separado', partes);
    if (conMarca.length) c += `<h3>Por marca, ${conMarca.length === 400 ? 'más de 400' : conMarca.length} ${conMarca.length === 1 ? 'producto' : 'productos'}</h3>${marcas.length > 1 ? `<div class="chips marcas"><button data-accion="marca" data-marca="" aria-pressed="${!H.marca}">Todas</button>${marcas.slice(0, 40).map(([m, n]) => `<button data-accion="marca" data-marca="${esc(m)}" aria-pressed="${H.marca === m}">${esc(m)} <small>${n}</small></button>`).join('')}</div>` : ''}<ul>${elegidos.slice(0, tope).map(fila).join('')}</ul>${elegidos.length > tope ? '<button class="secundario ancho" data-accion="vermas">Ver más</button>' : ''}`;
    if (!x.length && !conMarca.length && !partes.length) c += '<p class="nota">No aparece. Prueba con una sola palabra, búscalo en internet o créalo con su etiqueta.</p>';
    c += H.linea && H.lineaDe === q ? (H.linea.length ? grupoLista('Productos envasados', H.linea) : '<p class="nota">Tampoco está en la base de productos. Créalo con su etiqueta y queda guardado.</p>') : `<p class="error" role="alert">${esc(H.error || '')}</p><button class="secundario ancho" data-accion="enlinea" ${H.cargando ? 'disabled' : ''}>${H.cargando ? 'Buscando…' : 'Buscar más productos en internet'}</button>`;
    c += `<button class="texto ancho" data-accion="crear">Crear “${esc(q)}”</button>`;
  } else if (H.cat) c = grupoLista(CATEGORIAS[H.cat][0], CATALOGO.filter(a => a.cat === H.cat));
  else {
    const antes = H.antes = G.comidasAnteriores(S.registros, H.bloque, hoy, 3), rec = S.recientes.map(id => todos().find(a => a.id === id)).filter(Boolean).slice(0, 8), comunes = { desayuno: ['x-marraqueta', 'x-palta', 'x-huevos-revueltos', 'x-yogur-batido-frutilla', 'x-milo-en-polvo', 'x-chocapic', 'x-cafe-con-leche', 'x-platano'], almuerzo: ['x-pollo-con-arroz', 'x-cazuela-de-vacuno', 'x-lentejas-guisadas', 'x-tallarines-con-salsa-bolonesa', 'x-ensalada-chilena', 'x-pure-con-carne', 'x-pastel-de-choclo', 'x-coca-cola'], once: ['x-marraqueta', 'x-palta-molida', 'x-queso-gauda-laminado', 'x-jamon-de-pavo', 'x-te-con-azucar', 'x-pan-con-huevo-marraqueta', 'x-manjar', 'x-completo-italiano'], cena: ['x-pollo-con-arroz', 'x-ensalada-chilena', 'x-lentejas-guisadas', 'x-huevos-revueltos', 'x-cazuela-de-vacuno', 'x-pure-con-carne', 'x-platano'], extra: ['x-platano', 'x-manzana', 'x-barra-de-cereal', 'x-yogur-protein-soprole-batido', 'x-super-8', 'x-almendras', 'x-leche-con-milo', 'x-galletas-triton-vainilla'] }[H.bloque];
    c = `<div class="accesos">${IA.puedeUsarse() ? '<label class="archivo"><i>📷</i>Tomar foto<input type="file" accept="image/*" capture="environment" data-foto></label><label class="archivo"><i>🖼️</i>Elegir foto<input type="file" accept="image/*" data-foto></label>' : ''}<button data-accion="codigo"><i>🏷️</i>Código de barras</button><button data-accion="crear"><i>✏️</i>Crear alimento</button><button data-accion="manual"><i>🔢</i>${conNumeros() ? 'Calorías a mano' : 'Anotar a mano'}</button></div>
      ${repetir('Lo que comiste antes', antes, 'antes')}${repetir('Tus platos guardados', S.favoritos.slice(0, 8), 'fav')}${grupoLista('Lo que más anotas', rec)}${grupoLista('Tus alimentos', S.propios.filter(a => !rec.includes(a)).slice(0, 8))}${grupoLista('Para partir', comunes.map(id => CATALOGO.find(a => a.id === id)).filter(a => a && !rec.includes(a) && R.revisar(a, dieta()).estado !== 'evitar'))}`;
  }
  r.innerHTML = c;
}
function alPlato(x, desde) {
  const i = H.plato.findIndex(y => y.ref && y.ref === x.ref); if (i >= 0) H.plato[i] = conGramos(H.plato[i], H.plato[i].gramos + x.gramos); else H.plato.push(x);
  bandeja(); if (desde) volar(x.icono, desde, $('.bandeja')?.getBoundingClientRect());
}
const enteroONada = v => v == null || !Number.isFinite(+v) ? null : Math.round(v); // un dato que falta nunca se anota como cero
async function agregar(items, bloque = H?.bloque) {
  revisarFecha(); const lote = items.map((x, i) => ({ id: `${Date.now()}-${i}`, bloque, nombre: x.nombre, icono: x.icono, gramos: x.gramos, ml: x.ml, origen: x.origen || 'persona', kcal: enteroONada(x.kcal), p: enteroONada(x.p), c: enteroONada(x.c), g: enteroONada(x.g) }));
  const refs = items.map(x => x.ref).filter(r => r && !ALIAS_MENU[r]);
  // Lo encontrado en internet queda guardado para usarlo después sin conexión.
  for (const r of refs) { const a = H?.linea?.find(y => y.id === r) || producto(r); if (a && !S.propios.some(y => y.id === r)) S.propios = [{ ...a, clave: undefined, titulo: undefined }, ...S.propios].slice(0, 300); }
  S.recientes = [...new Set([...refs, ...S.recientes])].slice(0, 20);
  if (previo === null) previo = { avance: avanceDe(hoy), ...C.sumar(S.registros[hoy] || []) };
  S.registros[hoy] = [...(S.registros[hoy] || []), ...lote]; guardar(); await cerrarHoja();
  // Primero se ve la fruta como estaba; la comida cae adentro y recién ahí se llena.
  const cambia = pestana !== 'hoy', total = S.registros[hoy], ids = new Set(lote.map(x => x.id)); pestana = 'hoy'; window.scrollTo({ top: 0 });
  if (!calma()) {
    S.registros[hoy] = total.filter(x => !ids.has(x.id)); dibujar(cambia ? 'entra-izq' : ''); S.registros[hoy] = total;
    await new Promise(ok => setTimeout(ok, cambia ? 320 : 60)); const f = $('.heroe .fruta')?.getBoundingClientRect();
    if (f) await Promise.all(lote.slice(0, 5).map((x, i) => new Promise(ok => setTimeout(() => volar(x.icono || '🍽️', { left: innerWidth * (.15 + .17 * i), top: -60, width: 44, height: 44 }, f).then(ok), i * 110))));
    if (pestana !== 'hoy' || hoja.open) return;
  }
  nuevos = ids; dibujar(); nuevos = new Set();
}

/* ---------- Eventos ---------- */
const cambiarPorcion = d => { const a = buscarId(H.id), paso = a.porcion / 2; H.gramos = Math.max(Math.round(paso), Math.round((Math.round(H.gramos / paso) + d) * paso)); dibujarHoja(false); };
const platoIdea = () => { const c = H.idea; return { nombre: c.nombre, icono: conIcono(c)[0].icono, origen: 'receta', kcal: c.kcal, p: c.p, c: c.c, g: c.g }; };
const refrescar = () => { const y = scrollY; dibujar(); scrollTo(0, y); };
const guardarFavorito = (nombre, items) => { S.favoritos = [{ id: `f-${Date.now()}`, nombre: nombre.slice(0, 60), items: items.map((x, i) => ({ id: `i-${i}`, bloque: H.bloque, nombre: x.nombre, icono: x.icono, ...(x.gramos ? { gramos: x.gramos } : {}), ...(x.ml ? { ml: true } : {}), kcal: enteroONada(x.kcal), p: enteroONada(x.p), c: enteroONada(x.c), g: enteroONada(x.g), origen: x.origen || 'persona' })) }, ...S.favoritos].slice(0, 100); guardar(); avisar('Plato guardado. Lo verás al anotar comida.'); };
// Si la IA no está en el teléfono, primero pregunta antes de bajarla.
async function mirarFoto(bajar = false) {
  const este = H, sigue = () => H === este && hoja.open && este.modo === 'foto', pinta = () => { if (sigue()) dibujarHoja(false); }; if (este.cargando) return;
  este.error = ''; este.cargando = true; este.bajando = bajar; este.falta = false; pinta();
  try {
    let modelo; if (bajar) { modelo = await IA.bajarModelo(k => { const b = $('#bajada'); if (b && H === este) b.value = k; }); este.bajando = false; pinta(); }
    else if (!await IA.estaBajada()) { este.falta = true; este.cargando = false; return pinta(); }
    const r = await IA.reconocer(este.vistas, modelo); este.propuestas = { ...r, opciones: r.opciones.map(x => ({ a: CATALOGO.find(a => a.nombre === x.nombre), elegido: false })).filter(x => x.a) };
    if (sigue()) este.modo = 'propuestas';
  } catch (e) { este.error = e.message; este.falta = bajar; }
  este.cargando = false; este.bajando = false; if (H === este && hoja.open && ['foto', 'propuestas'].includes(este.modo)) dibujarHoja();
}
const ACCIONES = {
  habito(b) { revisarFecha(); const l = S.habitosDia[hoy] || [], id = b.dataset.id; S.habitosDia[hoy] = l.includes(id) ? l.filter(x => x !== id) : [...l, id]; guardar(); refrescar(); $(`[data-accion=habito][data-id="${id}"]`)?.focus({ preventScroll: true }); },
  metapropia() { abrirHoja(null, 'meta'); }, quitarmeta() { delete S.perfil.metaPropia; previo = null; guardar(); cerrarHoja().then(refrescar); avisar('Vuelves a la meta estimada.'); },
  progreso() { pestana = 'progreso'; dibujar('entra-der'); scrollTo(0, 0); }, volverhoy() { pestana = 'hoy'; dibujar('entra-izq'); scrollTo(0, 0); },
  repetir(b) { const x = (b.dataset.de === 'fav' ? S.favoritos : H.antes)[+b.dataset.i]; if (!x) return; H.plato.push(...x.items.map(y => ({ ...y, porcion: y.gramos || 100, base: y.gramos && y.kcal != null ? [y.kcal, y.p || 0, y.c || 0, y.g || 0].map(v => v / y.gramos * 100) : null }))); H.modo = 'plato'; dibujarHoja(); },
  quitarfavorito(b) { S.favoritos.splice(+b.dataset.i, 1); guardar(); resultados(); },
  favorito() { if (H.plato.length) guardarFavorito(H.plato.map(x => x.nombre).join(', '), H.plato); }, favoritoidea() { guardarFavorito(H.idea.nombre, [platoIdea()]); },
  cambiarejercicio(b) { abrirHoja(null, 'alternativas', { id: b.dataset.id }); },
  elegirejercicio(b) { const c = S.perfil.cambios ||= {}, de = Object.keys(c).find(k => c[k] === H.id) || H.id; if (de === b.dataset.id) delete c[de]; else c[de] = b.dataset.id; guardar(); cerrarHoja().then(refrescar); avisar('Ejercicio cambiado.'); },
  codigolinea() { buscarBarras(H.codigo, true); },
  marcar(b) { const x = H.propuestas.opciones[+b.dataset.i]; x.elegido = !x.elegido; b.setAttribute('aria-pressed', x.elegido); },
  confirmarfoto() { const x = H.propuestas.opciones.filter(y => y.elegido); if (!x.length) return void ($('#hoja .error').textContent = 'Marca al menos una, o busca a mano.'); H.plato.push(...x.map(y => servir(y.a))); H.vistas = null; H.modo = 'plato'; dibujarHoja(); },
  mirarfoto() { mirarFoto(); }, bajaria() { mirarFoto(true); },
  async quitaria() { await IA.borrarModelo(); avisar('IA borrada de este teléfono.'); if (pestana === 'perfil') refrescar(); },
  atras() { if (S.paso) S.paso--; else { S.borrador = structuredClone(S.perfil); editando = false; tramo = ''; S.paso = 0; return dibujar('entra-izq'); } guardarBorrador(); vistaCuestionario('', 'entra-izq'); },
  agregar(b) { abrirHoja(b.dataset.bloque); }, cerrar: cerrarHoja,
  bloque(b) { H.bloque = b.dataset.bloque; if (['inicio', 'plato'].includes(H.modo)) dibujarHoja(false); else hoja.querySelectorAll('[data-accion=bloque]').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  cat(b) { H.cat = b.dataset.cat; $$('.chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); b.scrollIntoView({ behavior: calma() ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }); resultados(); $('#hoja .cuerpo').scrollTop = 0; },
  elegir(b) { H.id = b.dataset.id; H.gramos = buscarId(H.id).porcion; H.modo = 'ficha'; dibujarHoja(); },
  sumar(b) { const v = R.revisar(buscarId(b.dataset.id), dieta()); if (v.estado === 'evitar') avisar(`${R.explicar(v)} Puedes anotarlo igual si lo comiste.`); alPlato(servir(buscarId(b.dataset.id)), b.getBoundingClientRect()); b.classList.add('listo'); b.textContent = '✓'; setTimeout(() => { b.classList.remove('listo'); b.textContent = '+'; }, 900); },
  menos() { cambiarPorcion(-1); }, masporcion() { cambiarPorcion(1); },
  alplato() { const desde = $('.ficha .grande').getBoundingClientRect(), x = servir(buscarId(H.id), H.gramos); H.modo = 'inicio'; H.q = ''; dibujarHoja(); alPlato(x, desde); },
  olvidar() { S.propios = S.propios.filter(a => a.id !== H.id); S.recientes = S.recientes.filter(i => i !== H.id); guardar(); H.modo = 'inicio'; dibujarHoja(); },
  verplato() { H.modo = 'plato'; dibujarHoja(); }, anotar() { if (H.plato.length) agregar(H.plato); },
  ajusta(b) { const i = +b.dataset.i, d = +b.dataset.d, x = H.plato[i]; if (!d) H.plato.splice(i, 1); else { const g = x.gramos + d * Math.max(5, Math.round((x.porcion || 50) / 2)); if (g <= 0) H.plato.splice(i, 1); else H.plato[i] = conGramos(x, g); } if (!H.plato.length) H.modo = 'inicio'; const y = $('#hoja .cuerpo').scrollTop; dibujarHoja(false); $('#hoja .cuerpo').scrollTop = y; },
  manual() { H.modo = 'manual'; dibujarHoja(); }, crear() { H.modo = 'crear'; H.codigo = ''; dibujarHoja(); }, codigo() { H.modo = 'codigo'; H.error = ''; H.codigo = ''; H.preguntar = false; dibujarHoja(); },
  crearcodigo() { H.modo = 'crear'; H.q = ''; H.error = ''; H.preguntar = false; dibujarHoja(); },
  async linterna(b) { const l = b.getAttribute('aria-pressed') !== 'true'; if (await lector?.ajustar({ torch: l })) b.setAttribute('aria-pressed', l); },
  async acercar(b) { const l = b.getAttribute('aria-pressed') !== 'true'; if (await lector?.ajustar({ zoom: l ? 2 : Math.max(1, lector.puede.zoom.min) })) b.setAttribute('aria-pressed', l); },
  volver() { H.modo = 'inicio'; H.error = ''; hoja.className = ''; dibujarHoja(); },
  async enlinea() {
    const este = H, q = H.q.trim(); este.cargando = true; este.error = ''; resultados();
    try { este.linea = await buscarEnLinea(q); este.lineaDe = q; } catch (e) { este.error = e.message; }
    este.cargando = false; if (H === este && hoja.open && H.modo === 'inicio') resultados();
  },
  borrar(b) { const li = b.closest('li'); li.classList.add('sale'); setTimeout(() => { S.registros[hoy] = (S.registros[hoy] || []).filter(x => x.id !== b.dataset.id); guardar(); if (pestana === 'hoy') dibujar(); }, calma() ? 0 : 260); },
  veridea(b) { abrirHoja(b.dataset.bloque, 'idea', { idea: ideaDe(b.dataset.bloque) }); },
  comi() { agregar([platoIdea()]); },
  cambiar() { H.plato = H.idea.items.map(i => servir(ALIAS_MENU[i.id], i.gramos)); H.modo = 'plato'; hoja.className = ''; dibujarHoja(); },
  otraidea() { const o = S.otras[hoy] ||= {}; o[H.bloque] = (o[H.bloque] || 0) + 1; S.otras = { [hoy]: o }; guardar(); H.idea = ideaDe(H.bloque); dibujarHoja(); if (pestana === 'plan') dibujar(); },
  usardias(b) { S.borrador.dias = b.dataset.dias.split(',').map(Number); guardarBorrador(); $$('[data-campo=dias]').forEach(x => x.setAttribute('aria-pressed', S.borrador.dias.includes(+x.dataset.valor))); $('#consejo').innerHTML = verDias(); },
  menudia(b) { const n = +b.dataset.n, d = n - verMenu; verMenu = n; dibujar(d > 0 ? 'entra-der' : 'entra-izq'); },
  marca(b) { H.marca = b.dataset.marca; H.tope = 0; const x = b.parentElement.scrollLeft; resultados(); const m = $('.marcas'); if (m) m.scrollLeft = x; }, vermas() { H.tope = (H.tope || 30) + 60; resultados(); },
  clase(b) { const e = rutinaDe().flatMap(s => s.ejercicios || []).find(x => x.id === b.dataset.id) || X.EJERCICIOS.find(x => x.id === b.dataset.id), n = +b.dataset.n || 0; VIVOS.forEach((v, m) => { if (v.andando) alternar(m); }); abrirClase({ ej: e, receta: null, color: COLORES[n % 6], pasos: pasosEjercicio(e, { color: POLERA[n % 6], descanso: +b.closest('[data-ej]')?.dataset.descanso || 90 }) }); },
  cocinar() { abrirClase({ receta: K.recetaDe(H.idea), color: 'var(--c)' }, H.bloque); },
  volveridea() { H.modo = 'idea'; H.receta = null; hoja.className = 'baja'; dibujarHoja(); },
  irpaso(b) { claseViva?.ir(+b.dataset.i); $('#hoja .cuerpo').scrollTo({ top: 0, behavior: calma() ? 'auto' : 'smooth' }); },
  vetar(b) { S.perfil.vetados = [...new Set([...(S.perfil.vetados || []), b.dataset.id])]; guardar(); cerrarHoja().then(refrescar); avisar('Quitado. Puedes recuperarlo en Perfil.'); },
  recuperar() { S.perfil.vetados = []; S.perfil.cambios = {}; guardar(); dibujar(); avisar('Ejercicios recuperados.'); },
  probarvoz() { decir('Hola. Baja los hombros, lejos de las orejas, y recién ahí tira con los codos.', S.nombreVoz); },
  dia(b) { verDia = +b.dataset.dia; dibujar('entra-der'); },
  play(b) { alternar(b.closest('[data-video]')); },
  lento(b) { const v = VIVOS.get(b.closest('[data-video]')), l = v.vel === 1; v.vel = l ? .4 : 1; b.textContent = l ? '0,4×' : '1×'; b.setAttribute('aria-pressed', l); },
  saltar() { clearInterval(reloj); $('#descanso').hidden = true; },
  rehacer(b) { tramo = b?.dataset.tramo || ''; S.borrador = { ...structuredClone(S.perfil), peso: persona().peso, dieta: dieta() }; S.paso = 0; editando = true; vistaCuestionario('', 'entra-der'); window.scrollTo(0, 0); },
  async exportar() {
    const nombre = `respaldo-fruta-fit-${hoy}.json`, archivo = new File([D.crearRespaldo(S, hoy)], nombre, { type: 'application/json' });
    if (navigator.canShare?.({ files: [archivo] })) { try { await navigator.share({ files: [archivo] }); } catch { /* canceló */ } return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(archivo); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  borrartodo() { if (confirm('¿Borrar todos tus datos de este teléfono? No se puede deshacer. Los respaldos que guardaste aparte no se borran.')) { D.borrarTodo(almacen); IA.borrarModelo().finally(() => location.reload()); } },
};
let editando = false;
document.addEventListener('click', e => {
  if (e.target === hoja) return void cerrarHoja();
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.tab) { const o = ['hoy', 'plan', 'rutina', 'perfil'], d = o.indexOf(b.dataset.tab) - o.indexOf(pestana); pestana = b.dataset.tab; verDia = null; verMenu = 0; revisarFecha(); dibujar(d > 0 ? 'entra-der' : d < 0 ? 'entra-izq' : ''); window.scrollTo(0, 0); return; }
  if (b.dataset.accion) return void ACCIONES[b.dataset.accion](b);
  if (b.dataset.salud) {
    const id = b.dataset.salud, s = S.borrador.salud, m = s?.estado === 'si' ? s.marcas : [];
    S.borrador.salud = ['ninguna', 'reservado'].includes(id) ? { estado: id, marcas: [] } : { estado: 'si', marcas: m.includes(id) ? m.filter(x => x !== id) : [...m, id] };
    $$('[data-salud]').forEach(x => x.setAttribute('aria-pressed', saludActiva(S.borrador, x.dataset.salud))); guardarBorrador();
  }
  if (b.dataset.dieta) {
    const g = b.dataset.dieta, v = b.dataset.valor, d = S.borrador.dieta = R.limpiarDieta(S.borrador.dieta); d[g] = g === 'patron' ? v : d[g].includes(v) ? d[g].filter(x => x !== v) : [...d[g], v];
    $$(`[data-dieta="${g}"]`).forEach(x => x.setAttribute('aria-pressed', g === 'patron' ? x.dataset.valor === d.patron : d[g].includes(x.dataset.valor))); guardarBorrador();
  }
  if (b.dataset.campo) {
    const { campo } = b.dataset, v = JSON.parse(b.dataset.valor);
    if ('multi' in b.dataset) { const x = S.borrador[campo] || []; S.borrador[campo] = x.includes(v) ? x.filter(y => y !== v) : [...x, v]; b.setAttribute('aria-pressed', S.borrador[campo].includes(v)); }
    else { S.borrador[campo] = v; document.querySelectorAll(`[data-campo="${campo}"]`).forEach(o => o.setAttribute('aria-pressed', o === b)); }
    guardarBorrador(); if (campo === 'equipo') $('#estaciones').hidden = !S.borrador.equipo.includes('multi');
    const k = $('#consejo'); if (k) k.innerHTML = campo === 'dias' ? verDias() : verMinutos();
  }
  if (b.dataset.habito) { const { habito } = b.dataset, i = +b.dataset.i, x = S.borrador.habitos[habito] || []; S.borrador.habitos[habito] = x.includes(i) ? x.filter(y => y !== i) : [...x, i]; b.setAttribute('aria-pressed', S.borrador.habitos[habito].includes(i)); guardarBorrador(); }
});
// Al responder pueden aparecer pasos nuevos: el botón y la barra se ponen al día.
const guardarBorrador = () => { if (!editando) guardar(); const b = $('.cuestionario .pie .principal'); if (b) { const n = pasosActivos().length; b.textContent = textoSeguir(n); $('.cuestionario progress').max = n; } };
const textoSeguir = n => S.paso >= n - 1 ? tramo ? 'Guardar' : 'Ver mi plan' : 'Seguir';
document.addEventListener('input', e => {
  const t = e.target;
  if (t.closest('.cuestionario') && t.name) { S.borrador[t.name] = ['peso', 'altura'].includes(t.name) ? numero(t.value) || '' : t.value; guardarBorrador(); mostrarEquipo(); }
  if (t.id === 'buscar') { H.q = t.value; H.marca = ''; H.tope = 0; H.error = ''; resultados(); }
  if (t.id === 'gr') { const n = numero(t.value); if (n > 0 && n <= 3000) { const a = buscarId(H.id); H.gramos = n; $('#cuadros').innerHTML = cuadros(servir(a, n)); $('#veces').textContent = dec(n / a.porcion).replace(',0', ''); } }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if ('foto' in t.dataset && t.files[0]) { const este = H; try { const f = await IA.leerFotoComida(t.files[0]); if (H !== este || !hoja.open) return; Object.assign(H, { foto: f.muestra, vistas: f.vistas, modo: 'foto', error: '', falta: false }); dibujarHoja(); mirarFoto(); } catch { avisar('No se pudo abrir esa foto. Prueba con otra.'); } }
  if ('fotocodigo' in t.dataset && t.files[0]) {
    const este = H, foto = t.files[0]; este.error = ''; este.codigo = ''; este.cargando = true; dibujarHoja(false);
    const c = await leerFoto(foto).catch(() => null); este.cargando = false; if (H !== este || !hoja.open || este.modo !== 'codigo') return;
    if (c) buscarBarras(c); else { este.error = 'No se distinguen las barras en esa foto. Prueba con más luz y el código derecho, o escribe los números.'; dibujarHoja(false); }
  }
  if (t.dataset.gramos) { const i = +t.dataset.gramos, g = numero(t.value); if (g > 0 && g <= 3000) H.plato[i] = conGramos(H.plato[i], g); dibujarHoja(false); }
  if (t.dataset.serie) marcarSerie(t);
  if (t.dataset.anota) anotarSerie(t);
  if (t.id === 'tiempo-descanso') { if (t.value) S.perfil.descanso = +t.value; else delete S.perfil.descanso; guardar(); refrescar(); }
  if (t.id === 'sinnumeros') { S.perfil.sinNumeros = t.checked; previo = null; guardar(); refrescar(); avisar(t.checked ? 'Calorías y peso ocultos.' : 'Calorías y peso a la vista.'); }
  if (t.id === 'voz') { S.nombreVoz = t.value; guardar(); ACCIONES.probarvoz(); }
  if (t.id === 'importar' && t.files[0]) {
    try {
      const f = t.files[0]; if (f.size > D.MAX_RESPALDO) throw new Error('Ese archivo es demasiado grande para ser un respaldo de Fruta Fit.');
      const { datos, perdidos } = D.leerRespaldo(await f.text());
      if (confirm(`El respaldo reemplazará los datos actuales.${perdidos ? ` ${perdidos} datos incompletos no se pueden recuperar.` : ''} ¿Seguir?`)) { S = datos; previo = null; verDia = null; avisoCarga = ''; completarPerfil(); guardar(); dibujar(); avisar('Respaldo recuperado.'); }
    } catch (x) { avisar(x.message); }
    t.value = '';
  }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, v = Object.fromEntries(new FormData(f));
  if (f.classList.contains('cuestionario')) {
    const pasos = pasosActivos(), error = pasos[S.paso].valida(S.borrador);
    if (error) { $('.cuestionario .error').textContent = error; return; }
    if (S.paso === pasos.length - 1) { editando = false; return terminarCuestionario(); }
    S.paso++; guardarBorrador(); vistaCuestionario('', 'entra-der'); window.scrollTo(0, 0); $('h1').focus({ preventScroll: true });
  }
  if (f.id === 'peso') { const kg = numero(v.kg); if (!(kg >= 30 && kg <= 250)) return avisar('Escribe tu peso en kilos, por ejemplo 62,5.'); anotarPeso(kg); guardar(); refrescar(); avisar('Peso guardado.'); }
  if (f.id === 'meta') {
    const q = persona(), n = { kcal: C.leerCalorias(v.kcal), p: numero(v.p) }, l = C.limitesPropios(q), e = f.querySelector('.error');
    if (!(n.kcal >= l.min && n.kcal <= l.max)) return void (e.textContent = `Escribe las calorías entre ${mil(l.min)} y ${mil(l.max)}.`);
    if (!C.metaPropiaValida(q, n)) return void (e.textContent = n.p >= l.pMin && n.p <= l.pMax ? 'Es demasiada proteína para esas calorías.' : `Escribe la proteína entre ${l.pMin} y ${l.pMax} g.`);
    const grande = C.energiaMantenimiento(q) - n.kcal > 750; S.perfil.metaPropia = { kcal: Math.round(n.kcal), p: Math.round(n.p) }; previo = null; guardar(); cerrarHoja().then(refrescar);
    avisar(grande ? 'Meta guardada. Es una rebaja grande según nuestra estimación: si te sientes mal o muy cansado, súbela y consulta.' : 'Meta guardada.');
  }
  if (f.id === 'medidas') {
    const m = { fecha: hoy }; for (const [k, x] of Object.entries(v)) if (x.trim()) { const n = numero(x); if (!(n >= 10 && n <= 300)) return void (f.querySelector('.error').textContent = 'Escribe las medidas en centímetros, por ejemplo 80,5.'); m[k] = n; }
    if (Object.keys(m).length < 2) return void (f.querySelector('.error').textContent = 'Escribe al menos una medida.'); S.medidas = [...S.medidas.filter(x => x.fecha !== hoy), m]; guardar(); refrescar(); avisar('Medidas guardadas.');
  }
  // Vacío significa "no lo sé", no cero.
  const n1 = x => String(x).trim() ? Math.round(numero(x) * 10) / 10 : null, mal = x => x !== null && !(x >= 0);
  if (f.id === 'crear') {
    const k = numero(v.kcal), por = v.porcion.trim() ? numero(v.porcion) : 100, p = n1(v.p), c = n1(v.c), g = n1(v.g), error = !v.nombre.trim() ? 'Escribe el nombre.' : !(k >= 0 && k <= 905) ? 'Escribe las calorías por 100 g: entre 0 y 905.' : [p, c, g].some(x => x === null || mal(x)) ? 'Escribe proteína, carbohidratos y grasas con números. Si la etiqueta dice 0, pon 0.' : p + c + g > 105 ? 'Los gramos suman más de 100. Revisa que sea la columna de 100 g.' : !(por > 0 && por <= 3000) ? 'Revisa los gramos de la porción.' : '';
    if (error) return void (f.querySelector('.error').textContent = error);
    const a = { id: `p-${Date.now()}`, nombre: v.nombre.trim(), kcal: k, p, c, g, porcion: Math.round(por), medida: '1 porción', icono: buscarEn(CATALOGO, v.nombre, 1)[0]?.icono || '⭐', cat: 'propio', propio: true, ...(H.codigo ? { codigo: H.codigo } : {}) };
    S.propios.unshift(a); guardar(); H.id = a.id; H.gramos = a.porcion; H.modo = 'ficha'; dibujarHoja();
  }
  if (f.id === 'codigo') buscarBarras(v.codigo);
  if (f.id === 'manual') { const k = C.leerCalorias(v.kcal); const num = conNumeros(), x = num ? [n1(v.p), n1(v.c), n1(v.g)] : [null, null, null]; if (!v.nombre.trim()) return void (f.querySelector('.error').textContent = 'Escribe qué comiste.'); if (num && v.kcal.trim() && !(k >= 0 && k <= 5000) || x.some(mal)) return void (f.querySelector('.error').textContent = 'Usa solo números, por ejemplo 350 o 12,5. Si no sabes un dato, déjalo vacío.'); H.plato.push({ nombre: v.nombre.trim(), icono: buscarEn(CATALOGO, v.nombre, 1)[0]?.icono || '🍽️', origen: 'persona', kcal: num && v.kcal.trim() ? Math.round(k) : null, p: x[0], c: x[1], g: x[2] }); H.modo = 'plato'; dibujarHoja(); }
});

/* ---------- Dibujo general ---------- */
hoja.addEventListener('cancel', e => { e.preventDefault(); cerrarHoja(); });
const VISTAS = { hoy: vistaHoy, plan: vistaPlan, rutina: vistaRutina, perfil: vistaPerfil, progreso: vistaProgreso };
function dibujar(entrar = '') {
  if (!S.perfil) return vistaCuestionario();
  pintarCielo(); pararVideos(); if (!hoja.open) callar(); document.body.classList.remove('con-cielo');
  const app = $('#app'); app.className = ''; app.innerHTML = VISTAS[pestana](); void app.offsetWidth; app.className = entrar; $('#tabs').hidden = false;
  if (pestana === 'perfil') IA.estaBajada().then(si => { const b = $('#quitar-ia'); if (si && b) { b.hidden = false; $('#estado-ia').textContent = `Ya está en este teléfono y ocupa ${IA.MODELO.megas} MB.`; } });
  if (pestana === 'rutina') montarVideos(); else if (!$('#descanso').hidden) { clearInterval(reloj); $('#descanso').hidden = true; }
  $('#tabs').style.setProperty('--n', { hoy: 0, progreso: 0, plan: 1, rutina: 3, perfil: 4 }[pestana]);
  $$('#tabs [data-tab]').forEach(b => b.dataset.tab === (pestana === 'progreso' ? 'hoy' : pestana) ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
}
// Si la app quedó abierta desde ayer, empieza una fruta nueva.
function revisarFecha() { const f = fechaDe(); if (f === hoy) return false; hoy = f; previo = null; verDia = null; return true; }
// La cámara se apaga al salir de la app y se abre otra vez al volver.
document.addEventListener('visibilitychange', () => { if (document.hidden) soltarLector(); else if (hoja.open && H?.modo === 'codigo' && !lector && !H.cargando && !H.error && !H.preguntar) dibujarHoja(false); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && revisarFecha() && !hoja.open && !editando) dibujar(); });
// Si venía de una versión anterior, se guarda ya en el formato nuevo. Así la clave de Google sale del teléfono.
if (carga.aviso === 'migrado' || carga.teniaClave || carga.aviso === 'incompleto') guardar();
dibujar();
setTimeout(cargarProductos, 1500);
navigator.storage?.persist?.();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
