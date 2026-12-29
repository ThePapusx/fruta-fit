import * as C from './calculos.js';
import * as K from './comidas.js';
import * as X from './ejercicios.js';
import { CATALOGO, CATEGORIAS, LIQUIDOS, buscarEn, buscarPartes } from './alimentos.js';
import { buscarEnLinea, buscarCodigo } from './enlinea.js';
import { frutaDe, dibujarFruta, alturaNivel, numeroDia } from './frutas.js';
import { Reproductor, VIDEOS, ZONAS } from './figura.js';
import { analizarFoto, prepararFoto, MODELO } from './ia.js';
import { FUENTES } from './fuentes.js';
import { VISTA } from './cocina.js';
import { Clase, pasosEjercicio, pasosCocina, voces, decir, callar } from './clase.js';
import { cargarProductos, productos, producto, porCodigo, marcasDe } from './productos.js';
import { Lector, hayCamara, leerFoto, codigoValido } from './barras.js';

/* ---------- Datos guardados en el teléfono ---------- */
const LLAVE = 'frutafit';
const nuevo = () => ({ perfil: null, borrador: { habitos: {} }, paso: 0, registros: {}, pesos: [], hechos: {}, series: {}, propios: [], recientes: [], otras: {}, voz: true, nombreVoz: '', clave: '', modelo: MODELO });
let S = nuevo();
try { S = { ...S, ...JSON.parse(localStorage.getItem(LLAVE) || '{}') }; } catch { /* datos dañados: se parte de cero */ }
const guardar = () => { try { localStorage.setItem(LLAVE, JSON.stringify(S)); } catch { avisar('No se pudo guardar. Revisa el espacio del teléfono.'); } };

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const hoja = $('#hoja');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const mil = n => Math.round(n).toLocaleString('es-CL');
const dec = n => n.toFixed(1).replace('.', ',');
const fechaDe = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const numero = v => parseFloat(String(v).replace(',', '.'));
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const SEMANA = [1, 2, 3, 4, 5, 6, 0];
const EMOJI = { desayuno: '🍳', almuerzo: '🍽️', once: '☕', cena: '🍲', extra: '🍎' };
const calma = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Dibujo de cada ingrediente de los menús y de cada opción del cuestionario.
const ICONO = Object.fromEntries(Object.entries(VISTA).map(([id, v]) => [id, v[0]]));
const DIBUJOS = [[/integral/i, '🍞'], [/marraqueta|pan blanco/i, '🥖'], [/huevo/i, '🥚'], [/palta/i, '🥑'], [/queso/i, '🧀'], [/jamón|cecina/i, '🥓'], [/avena/i, '🥣'], [/leche|yogur|lácteo/i, '🥛'], [/fruta$/i, '🍎'], [/cereales/i, '🥣'], [/jugo|bebida/i, '🥤'], [/arroz/i, '🍚'], [/porotos/i, '🥘'], [/pollo o pavo/i, '🍗'], [/pescado/i, '🐟'], [/carne/i, '🥩'], [/ensalada/i, '🥗'], [/cazuela|cena|ceno/i, '🍲'], [/fritura/i, '🍟'], [/completos/i, '🌭'], [/atún/i, '🐟'], [/té o café/i, '☕'], [/mermelada/i, '🍯'], [/galletas/i, '🍪'], [/gluten/i, '🌾'], [/maní/i, '🥜'], [/casi nunca|salto|no como/i, '🤷'],
  [/^hombre/i, '👨'], [/^mujer/i, '👩'], [/^otro o/i, '🙂'], [/sentado/i, '💺'], [/camino o/i, '🚶'], [/físico/i, '📦'], [/subir/i, '📈'], [/dejar de/i, '🌱'], [/músculo/i, '💪'], [/mantenerme/i, '⚖️'], [/firme/i, '🏋️'], [/bajar/i, '🍃'], [/^bajo/i, '💰'], [/^medio/i, '💵'], [/^alto/i, '💳'], [/sí, dale/i, '🔥'], [/por ahora/i, '🛋️'], [/gym/i, '🏋️'], [/casa/i, '🏠'], [/poco o nada/i, '🐣'], [/seis meses/i, '🏅'], [/^sí/i, '👍'], [/^no$/i, '✋']];
const dibujoDe = t => DIBUJOS.find(([re]) => re.test(t))?.[1] || '🍽️';

let tramo = '', verMenu = 0; // tramo: parte del cuestionario que se está editando
let pestana = 'hoy', verDia = null, hoy = fechaDe();
// Perfiles guardados por versiones anteriores: se completan sin borrar nada.
function completarPerfil() { if (S.perfil && !S.perfil.semilla) { S.perfil.semilla = Math.random().toString(36).slice(2, 8); S.perfil.rutinaDesde ||= hoy; guardar(); } }
completarPerfil();
const planHoy = (mas = 0) => X.semanaPlan(numeroDia(hoy) + mas, numeroDia(S.perfil.rutinaDesde || hoy));
const persona = () => {
  const p = S.perfil, ultimo = [...S.pesos].sort((a, b) => a.fecha.localeCompare(b.fecha)).at(-1);
  return { ...p, edad: C.calcularEdad(p.nacimiento), peso: ultimo?.kg ?? p.peso };
};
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
const conEdad = b => ({ ...b, edad: C.calcularEdad(b.nacimiento), dias: b.dias || [] });
const bloque = (id, titulo) => ({
  t: 'comida', titulo, ayuda: 'Marca todo lo que comes seguido. No hay respuestas malas.',
  html: b => `<div class="opciones">${K.CUESTIONARIO[id].map(([t], i) => `<button type="button" class="opcion" data-habito="${id}" data-i="${i}" aria-pressed="${(b.habitos[id] || []).includes(i)}"><i aria-hidden="true">${dibujoDe(t)}</i><b>${t}</b></button>`).join('')}</div>`,
  valida: b => b.habitos[id]?.length ? '' : 'Marca al menos una opción.',
});
const PASOS = [
  { titulo: 'Partamos por ti', ayuda: 'Con esto se calcula cuánta energía usa tu cuerpo. Todo queda guardado en este teléfono.',
    html: b => `<label>¿Cómo te llamas?<input name="nombre" value="${esc(b.nombre)}" autocomplete="given-name" maxlength="30"></label>
      <label>Fecha de nacimiento<input type="date" name="nacimiento" value="${esc(b.nacimiento)}" max="${hoy}"></label>
      <div class="dos"><label>Peso (kg)<input name="peso" inputmode="decimal" value="${esc(b.peso)}"></label>
      <label>Altura (cm)<input name="altura" inputmode="numeric" value="${esc(b.altura)}"></label></div>
      <p class="pregunta">Género</p>${lista('genero', [['hombre', 'Hombre'], ['mujer', 'Mujer'], ['otro', 'Otro o prefiero no decir', 'Se usa el punto medio entre las dos fórmulas.']])}`,
    valida: b => {
      const e = b.nacimiento ? C.calcularEdad(b.nacimiento) : NaN;
      if (!b.nombre?.trim()) return 'Escribe tu nombre.';
      if (!(e >= 0 && e < 100)) return 'Revisa tu fecha de nacimiento.';
      if (e < 14) return 'Estos cálculos sirven desde los 14 años. Antes de esa edad, pide una guía en tu control de salud.';
      if (!(b.peso >= 30 && b.peso <= 250)) return 'Escribe tu peso en kilos, por ejemplo 62,5.';
      if (!(b.altura >= 120 && b.altura <= 220)) return 'Escribe tu altura en centímetros, por ejemplo 170.';
      return b.genero ? '' : 'Elige una opción de género.';
    } },
  { titulo: '¿Cómo es un día normal?', ayuda: 'Sin contar el ejercicio. Eso viene después.',
    html: () => `${lista('movimiento', [['sentado', 'Casi todo el día sentado', 'Estudio, oficina o computador.'], ['medio', 'Camino o estoy de pie bastante', 'Me muevo varias horas al día.'], ['activo', 'Trabajo físico', 'Cargo cosas o no paro en todo el día.']])}
      <p class="pregunta">¿Tienes una enfermedad, un embarazo o has tenido problemas con la alimentación?</p>${lista('condicion', [[false, 'No'], [true, 'Sí']])}`,
    valida: b => !b.movimiento ? 'Elige cómo es tu día.' : typeof b.condicion !== 'boolean' ? 'Responde la pregunta de salud.' : '' },
  { titulo: '¿Qué te gustaría lograr?',
    html: b => { const r = C.evaluar(conEdad(b));
      return `<p class="nota">${r.texto}</p>${b.condicion ? '<p class="nota">Por lo que marcaste, revisa este plan con tu médico o nutricionista antes de seguirlo.</p>' : ''}${lista('objetivo', r.opciones.map(o => [o, C.OBJETIVOS[o].nombre, C.OBJETIVOS[o].desc]))}`; },
    valida: b => C.evaluar(conEdad(b)).opciones.includes(b.objetivo) ? '' : 'Elige un objetivo.' },
  bloque('desayuno', '¿Qué desayunas?'), bloque('almuerzo', '¿Qué almuerzas?'),
  { t: 'comida', titulo: '¿Qué comes en la tarde y la noche?', ayuda: 'Así tus ideas calzan con tu día.', html: () => lista('noche', K.NOCHES.map(([v, t, d], i) => [v, t, d, ['🍲', '☕', '🍽️'][i]])), valida: b => b.noche ? '' : 'Elige una opción.' },
  bloque('once', '¿Y qué cosas comes a esa hora?'),
  { t: 'comida', titulo: '¿Hay algo que no comas?', ayuda: 'Por alergia, gusto o decisión. Si nada aplica, sigue.',
    html: () => lista('evita', K.RESTRICCIONES, true) + '<p class="nota">Si tienes una alergia, revisa siempre las etiquetas: la app no conoce las trazas.</p>', valida: () => '' },
  { t: 'comida', titulo: '¿Cuánto puedes gastar en comida?', html: () => lista('presupuesto', K.PRESUPUESTOS), valida: b => b.presupuesto ? '' : 'Elige un presupuesto.' },
  { t: 'ejercicio', titulo: '¿Le sumamos ejercicio?', html: b => `${['musculo', 'definir'].includes(b.objetivo) ? '<p class="nota">Para tu objetivo, el entrenamiento de fuerza hace la mayor diferencia.</p>' : ''}${lista('ejercicio', [[true, 'Sí, dale'], [false, 'Por ahora no', 'Puedes agregarlo después en Perfil.']])}`,
    valida: b => typeof b.ejercicio === 'boolean' ? '' : 'Elige una opción.' },
  { t: 'ejercicio', titulo: '¿Dónde vas a entrenar?', si: b => b.ejercicio, html: () => lista('lugar', [['gym', 'En el gym'], ['casa', 'En la casa']]), valida: b => b.lugar ? '' : 'Elige un lugar.' },
  { t: 'ejercicio', titulo: '¿Qué tienes en la casa?', si: b => b.ejercicio && b.lugar === 'casa', ayuda: 'Marca todo. Mientras más cosas uses, más variada queda la rutina.',
    prepara(b) { if (!b.equipo) { const r = X.leerEquipo(b.otroEquipo); b.equipo = X.equipoMarcado(b); b.otroEquipo = r.desconocidos.join(', '); } b.estaciones ||= X.ESTACIONES.map(x => x[0]); },
    html: b => `${lista('equipo', X.EQUIPOS.map(([v, t, d]) => [v, t, d, { mancuernas: '💪', barra: '🏋️', multi: '🏗️', banda: '➰', banco: '🛋️', inclinable: '📐', rack: '🔒', barradominadas: '🤸', kettlebell: '🔔', bici: '🚲', trotadora: '🏃' }[v]]), true)}
      <div id="estaciones" ${b.equipo.includes('multi') ? '' : 'hidden'}><p class="pregunta">¿Qué trae tu máquina?</p><p class="nota">Desmarca lo que no tenga.</p>${lista('estaciones', X.ESTACIONES.map(([v, t], i) => [v, t, '', ['⬇️', '↔️', '🫸', '🦋', '🦵', '🦿'][i]]), true)}</div>
      <label>¿Algo más?<textarea name="otroEquipo" rows="2" placeholder="Escríbelo aquí">${esc(b.otroEquipo)}</textarea></label><p class="nota" id="equipo"></p>`,
    valida: () => '' },
  { t: 'ejercicio', titulo: '¿Has entrenado fuerza antes?', si: b => b.ejercicio, ayuda: 'De esto depende cuánto te conviene hacer.',
    html: () => lista('experiencia', [['nada', 'Poco o nada', 'O dejé hace mucho tiempo.', '🐣'], ['algo', 'Más de seis meses seguidos', 'Ya conozco los ejercicios básicos.', '🏅'], ['mucho', 'Más de dos años', 'Entreno en serio y me recupero bien.', '🏆']]), valida: b => b.experiencia ? '' : 'Elige tu experiencia.' },
  { t: 'ejercicio', titulo: '¿Qué días quieres entrenar?', si: b => b.ejercicio, ayuda: 'Marca los que prefieras y te digo cómo se ve.',
    html: () => `<div class="semana">${SEMANA.map(d => `<button type="button" data-campo="dias" data-valor="${d}" data-multi aria-pressed="${(S.borrador.dias || []).includes(d)}">${DIAS[d].slice(0, 3)}</button>`).join('')}</div><div id="consejo" aria-live="polite">${verDias()}</div>`,
    valida: b => (b.dias || []).length ? '' : 'Elige al menos un día.' },
  { t: 'ejercicio', titulo: '¿Cuánto tiempo tienes cada día?', si: b => b.ejercicio, ayuda: 'Cuenta desde que partes a calentar hasta que terminas.',
    html: b => `<div class="tiempos">${X.MINUTOS.map(m => `<button type="button" data-campo="minutos" data-valor="${m}" aria-pressed="${b.minutos === m}" data-nota="${X.notaMinutos(m, b.experiencia)}"><b>${enHoras(m)}</b><span>${X.nombreMinutos(m, b.experiencia)}</span></button>`).join('')}</div><div id="consejo" aria-live="polite">${verMinutos()}</div>`,
    valida: b => b.minutos ? '' : 'Elige cuánto tiempo tienes.' },
];
const enHoras = m => ({ 60: '1 hora', 90: '1 hora y media', 120: '2 horas', 180: '3 horas' })[m] || `${m} min`;
const nombrarDias = d => { const n = d.map(x => DIAS[x].toLowerCase()); return n.length > 1 ? `${n.slice(0, -1).join(', ')} y ${n.at(-1)}` : n[0]; };
const veredicto = (r, extra = '') => r ? `<div class="veredicto" data-nota="${r.nota}"><span class="medidor" aria-hidden="true"><i></i><i></i><i></i><i></i></span><h2>${r.titulo}</h2><p>${r.texto}</p>${extra}</div>` : '';
const verDias = () => { const b = S.borrador, r = X.consejoDias(b.dias || [], b.experiencia || 'nada'); return veredicto(r, r?.propuesta ? `<button type="button" class="principal" data-accion="usardias" data-dias="${r.propuesta}">Usar ${nombrarDias(r.propuesta)}</button>` : ''); };
const verMinutos = () => { const b = S.borrador, r = X.consejoMinutos(b.minutos, b.experiencia || 'nada'), s = X.consejoSemana({ ...b, vetados: [] }); return veredicto(r, s ? `<p>${s.texto}</p>` : ''); };
const pasosActivos = () => PASOS.filter(p => (!tramo || p.t === tramo) && (!p.si || p.si(S.borrador)));

function vistaCuestionario(error = '', entrar = '') {
  const pasos = pasosActivos(); S.paso = Math.min(S.paso, pasos.length - 1);
  const p = pasos[S.paso]; p.prepara?.(S.borrador); pararVideos(); pintarCielo(); document.body.classList.add('con-cielo');
  $('#app').className = '';
  $('#app').innerHTML = `<form class="cuestionario" novalidate>
    <progress max="${pasos.length}" value="${S.paso + 1}" aria-label="Avance del cuestionario"></progress>
    <div class="${entrar}"><h1 tabindex="-1">${p.titulo}</h1>${p.ayuda ? `<p class="ayuda">${p.ayuda}</p>` : ''}${p.html(S.borrador)}
    <p class="error" role="alert">${error}</p></div>
    <div class="pie">${S.paso || S.perfil ? `<button type="button" class="secundario" data-accion="atras">${S.paso ? 'Atrás' : 'Cancelar'}</button>` : ''}<button class="principal">${S.paso === pasos.length - 1 ? tramo ? 'Guardar' : 'Ver mi plan' : 'Seguir'}</button></div></form>`;
  $('#tabs').hidden = true; mostrarEquipo();
}
function pintarCielo() { const f = frutaDe(hoy), e = document.documentElement.style; e.setProperty('--cielo', f.cielo); e.setProperty('--fruta', f.color); $('meta[name=theme-color]').content = f.cielo; }
function mostrarEquipo() {
  const n = $('#equipo'); if (!n) return;
  const r = X.leerEquipo(S.borrador.otroEquipo);
  n.textContent = [r.nombres.length ? `Reconocido: ${r.nombres.join(', ')}.` : '', r.desconocidos.length ? `Aún no hay ejercicios para: ${r.desconocidos.join(', ')}.` : ''].join(' ').trim();
}
function terminarCuestionario() {
  const b = S.borrador, cambioObjetivo = S.perfil?.objetivo !== b.objetivo, pesoNuevo = !S.pesos.length || persona().peso !== b.peso;
  S.perfil = { ...structuredClone(b), nombre: b.nombre.trim(), dias: b.ejercicio ? b.dias : [], evita: b.evita || [], ajuste: cambioObjetivo ? 0 : S.perfil.ajuste || 0, desde: cambioObjetivo ? hoy : S.perfil.desde };
  S.perfil.semilla ||= Math.random().toString(36).slice(2, 8); if (!S.perfil.rutinaDesde || tramo !== 'comida') S.perfil.rutinaDesde = hoy; verDia = null; verMenu = 0;
  if (pesoNuevo) anotarPeso(b.peso);
  S.paso = 0; guardar(); pestana = tramo === 'ejercicio' ? 'rutina' : 'plan'; tramo = ''; dibujar('entra-der'); window.scrollTo(0, 0); papelitos();
}
function anotarPeso(kg) { S.pesos = S.pesos.filter(x => x.fecha !== hoy); S.pesos.push({ fecha: hoy, kg }); }

/* ---------- Pestaña Hoy ---------- */
const MACROS = [['p', 'Proteína', '--prot'], ['c', 'Carbohidratos', '--carb'], ['g', 'Grasas', '--gras']];
let previo = null, nuevos = new Set(); // lo que se veía antes de anotar, para animar el cambio
function vistaHoy() {
  const m = C.calcularMetas(persona()), reg = S.registros[hoy] || [], t = C.sumar(reg), f = frutaDe(hoy), avance = t.kcal / m.kcal, falta = m.kcal - t.kcal;
  const a = previo ?? { avance, ...t }, cambio = a.kcal !== t.kcal, sube = t.kcal > a.kcal; previo = { avance, ...t };
  const estado = !reg.length ? `Hoy toca llenar una ${f.nombre}.` : falta > 0 ? `Te quedan ${mil(falta)} kcal.` : `¡Tu ${f.nombre} está completa!`;
  if (cambio) requestAnimationFrame(() => requestAnimationFrame(() => {
    const n = $('.heroe .nivel'); if (n) n.style.transform = `translateY(${alturaNivel(f, avance)}px)`;
    if (sube) $('.heroe .fruta')?.classList.add('traga');
    contar($('.kcal strong'), a.kcal, t.kcal);
    $$('.macros .va').forEach((c, i) => { const k = MACROS[i][0], l = 2 * Math.PI * 40; c.setAttribute('opacity', t[k] ? 1 : 0); c.style.strokeDashoffset = l * (1 - Math.min(1, t[k] / m[k])); });
    if (sube && a.avance < 1 && avance >= 1) setTimeout(papelitos, 900);
  }));
  const semana = [...Array(7)].map((_, i) => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - 6 + i); return d; });
  return `<section class="heroe"><h1>Hola, ${esc(S.perfil.nombre)}</h1>${dibujarFruta(f, a.avance, { final: avance })}<p class="kcal"><strong>${mil(t.kcal)}</strong> de ${mil(m.kcal)} kcal</p><p class="estado">${estado}</p>
      <svg class="orilla" viewBox="0 0 800 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 24 Q50 2 100 24 T200 24 T300 24 T400 24 T500 24 T600 24 T700 24 T800 24 V46 H0Z"/></svg></section>
    <section class="macros">${MACROS.map(([k, n, v]) => `<div style="--m:var(${v})"><svg viewBox="0 0 100 100" aria-hidden="true">${anillo(a[k] / m[k])}<text x="50" y="58">${mil(t[k])}</text></svg><b>${n}</b><span>${mil(t[k])} de ${m[k]} g</span></div>`).join('')}</section>
    <section><h2>Lo que comiste hoy</h2>${Object.entries(K.BLOQUES).map(([id, n]) => { const x = reg.filter(r => r.bloque === id), s = C.sumar(x); return `<div class="bloque" data-b="${id}"><button data-accion="agregar" data-bloque="${id}" aria-label="Anotar en ${n}"><i class="icono" aria-hidden="true">${EMOJI[id]}</i><div><h2>${n}</h2><span>${x.length ? `${mil(s.kcal)} kcal, ${mil(s.p)} g de proteína` : 'Toca para anotar'}</span></div><i class="signo" aria-hidden="true">+</i></button>
      ${x.length ? `<ul>${x.map(r => `<li class="${nuevos.has(r.id) ? 'nuevo' : ''}"><i class="icono" aria-hidden="true">${esc(r.icono || '🍽️')}</i><div><b>${esc(r.nombre)}</b><span>${r.gramos ? `${mil(r.gramos)} ${r.ml ? 'ml' : 'g'}, ` : ''}${mil(r.p)} g de proteína</span></div><em>${mil(r.kcal)}</em><button class="quitar" data-accion="borrar" data-id="${esc(r.id)}" aria-label="Quitar ${esc(r.nombre)}">×</button></li>`).join('')}</ul>` : ''}</div>`; }).join('')}</section>
    <section><h2>Tus últimas frutas</h2><div class="dias">${semana.map((d, i) => { const x = fechaDe(d), k = C.sumar(S.registros[x] || []).kcal / m.kcal; return `<div class="${x === hoy ? 'es-hoy' : ''}">${dibujarFruta(frutaDe(x), k, { id: `mini${i}`, mini: true })}${x === hoy ? 'Hoy' : DIAS[d.getDay()].slice(0, 3)}</div>`; }).join('')}</div></section>`;
}

/* ---------- Pestaña Comer ---------- */
const ideas = () => { const p = persona(); return K.menuDelDia(p, C.calcularMetas(p), numeroDia(hoy) + verMenu, verMenu ? {} : S.otras[hoy]); };
const ideaDe = b => ideas().find(c => c.bloque === b);
// Sirve los ingredientes en el plato: los más abundantes, más grandes.
function platoServido(items) {
  const x = [...items].sort((a, b) => b.gramos - a.gramos).slice(0, 5), L = { 1: [[50, 50]], 2: [[35, 45], [66, 58]], 3: [[34, 38], [67, 42], [49, 70]], 4: [[34, 34], [67, 36], [35, 67], [67, 68]], 5: [[32, 34], [66, 30], [50, 52], [32, 71], [69, 69]] }[x.length] || [];
  const max = Math.sqrt(x[0]?.gramos || 1);
  return `<div class="plato">${x.map((i, n) => `<span style="--x:${L[n][0]}%;--y:${L[n][1]}%;--t:${Math.round(34 + 24 * Math.sqrt(i.gramos) / max)}px;--r:${[-10, 12, -4, 14, -14][n]}deg;--i:${n}">${esc(i.icono)}</span>`).join('')}</div>`;
}
const conIcono = c => c.items.map(i => ({ ...i, icono: ICONO[i.id] || '🍽️' }));
const reparto = c => { const t = c.p * 4 + c.c * 4 + c.g * 9 || 1; return `<span class="reparto" aria-hidden="true"><i style="--m:var(--prot);flex:${c.p * 4 / t}"></i><i style="--m:var(--carb);flex:${c.c * 4 / t}"></i><i style="--m:var(--gras);flex:${c.g * 9 / t}"></i></span>`; };
const cartel = k => `<span class="cartel">${mil(k)}<small>kcal</small></span>`;
function vistaPlan() {
  const p = persona(), m = C.calcularMetas(p), n = numeroDia(hoy), h = K.analizarHabitos(p.habitos, p.evita);
  const grupo = (t, d, x, color) => x.length ? `<section class="habitos" style="--f:${color}"><h2>${t}</h2><p>${d}</p><ul>${x.map(i => `<li><i class="icono" aria-hidden="true">${dibujoDe(i.texto)}</i><div><b>${i.texto}</b><span>${i.consejo}</span></div></li>`).join('')}</ul></section>` : '';
  return `<header class="portada"><h1>${verMenu ? verMenu === 1 ? 'Tu comida de mañana' : `Tu comida del ${DIAS[(new Date().getDay() + verMenu) % 7].toLowerCase()}` : 'Tu comida de hoy'}</h1><p>Tu cuerpo usa cerca de ${mil(m.mantenimiento)} kcal al día. Para ${C.OBJETIVOS[p.objetivo].nombre.toLowerCase().replace('verme', 'verte').replace('mantenerme', 'mantenerte')}, tu meta es ${mil(m.kcal)}. Tu peso semanal la va corrigiendo.</p></header>
    <div class="semana fechas">${[...Array(7)].map((_, i) => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() + i); return `<button data-accion="menudia" data-n="${i}" aria-pressed="${i === verMenu}">${i ? DIAS[d.getDay()].slice(0, 3) : 'Hoy'}<b>${d.getDate()}</b></button>`; }).join('')}</div>
    <p class="nota">Cada día cambia. Toca un plato para ver cómo se cocina.</p>
    <div class="menu">${ideas().map(c => `<button class="idea sirve" data-b="${c.bloque}" data-accion="veridea" data-bloque="${c.bloque}"><span class="mantel">${platoServido(conIcono(c))}${cartel(c.kcal)}</span><span class="pie-idea"><span class="momento">${K.BLOQUES[c.bloque]}</span><b>${c.nombre}</b>${reparto(c)}<span class="detalle">${mil(c.p)} g de proteína, ${mil(c.c)} g de carbohidratos, ${mil(c.g)} g de grasas</span><span class="mirar">${JUGAR} Cómo se cocina</span></span></button>`).join('')}</div>
    <section><details class="compras"><summary><h2>Compras para 7 días</h2></summary><div>${Object.entries(K.listaCompras(p, m, n)).map(([z, x]) => `<h3>${z}</h3><ul>${x.map(i => `<li><i class="icono" aria-hidden="true">${ICONO[i.id] || '🛒'}</i>${i.nombre}<span>${i.cant}</span></li>`).join('')}</ul>`).join('')}</div></details></section>
    ${grupo('Sigue así', 'Ya lo comes y te hace bien.', h.mas, '#DDF7E3')}${grupo('Prueba sumar', 'Todavía no lo marcaste como habitual.', h.sumar, '#D8F4FA')}${grupo('Regula', 'Va bien, cuidando la cantidad o la frecuencia.', h.modera, '#FFEBB0')}${grupo('De vez en cuando', 'No está prohibido. Solo que no sea lo de siempre.', h.vez, '#FFDCE6')}`;
}

/* ---------- Pestaña Rutina ---------- */
const VIVOS = new Map(); // reproductores en pantalla
function pararVideos() { VIVOS.forEach(v => v.soltar()); VIVOS.clear(); }
const COLORES = ['#FFD54A', '#8FE0FA', '#FFB8D6', '#C3ABFF', '#FFB08A', '#9BE8C4'], POLERA = ['#E5383B', '#F0386B', '#7A3FE0', '#FF5A36', '#0F8FA8', '#E5383B'];
const TRIANGULO = '<svg viewBox="0 0 24 24"><path d="M5 3.200v17.600c0 1 1.100 1.600 2 1.100l14-8.800c.8-.5.8-1.700 0-2.200L7 2.100c-.9-.5-2 .1-2 1.100Z"/></svg>', PAUSA = '<svg viewBox="0 0 24 24"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>';
const JUGAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';
const seriesDe = e => { const g = S.series[hoy]?.[e.id]; return Array.from({ length: e.series }, (_, i) => g ? !!g[i] : (S.hechos[hoy] || []).includes(e.id)); };
const video = (id, n, nombre) => `<div class="video" data-video="${id}" style="--v:${COLORES[n % 6]}" data-color="${POLERA[n % 6]}"><canvas role="img" aria-label="Video animado: ${nombre}"></canvas><div class="zonas">${VIDEOS[id].foco.map(z => `<span>${ZONAS[z]}</span>`).join('')}</div>
  <button class="play" data-accion="play" aria-label="Reproducir ${nombre}">${TRIANGULO}</button><div class="controles"><button data-accion="play" aria-label="Pausar o reproducir">${TRIANGULO}</button><div class="linea-tiempo"><i></i></div><button data-accion="lento" aria-pressed="false" aria-label="Cámara lenta">1×</button></div></div>`;
function vistaRutina() {
  const p = persona(), plan = planHoy(), r = X.armarRutina(p, plan), q = X.presupuesto(p.minutos, X.nivelDe(p)), sigue = X.armarRutina(p, planHoy(7))[0];
  if (!r.length) return `<header class="portada"><h1>Tu rutina</h1><p>Todavía no sumas ejercicio a tu plan.</p></header><button class="principal ancho" data-accion="rehacer">Agregar ejercicio</button>`;
  const d = new Date().getDay(); verDia ??= (r.find(x => x.dia === d) || r.find(x => x.dia > d) || r[0]).dia;
  const s = r.find(x => x.dia === verDia) || r[0], esHoy = s.dia === d;
  const total = s.suave ? 0 : s.ejercicios.reduce((a, e) => a + e.series, 0), van = !esHoy || s.suave ? 0 : s.ejercicios.reduce((a, e) => a + seriesDe(e).filter(Boolean).length, 0);
  return `<header class="portada"><h1>${s.nombre}</h1><p>${DIAS[s.dia]}${esHoy ? ', hoy' : ''}. ${s.suave ? 'Un día para recuperarte.' : `Unos ${q.utiles} minutos, con ${q.calentar} para calentar. Esta semana parte por ${s.primero}.`}</p>
      ${esHoy && !s.suave ? `<div class="avance"><svg viewBox="0 0 100 100" aria-hidden="true">${anillo(van / total)}</svg><span id="van">${textoVan(van, total)}</span></div>` : ''}</header>
    <div class="semana">${SEMANA.map(x => { const hay = r.some(y => y.dia === x); return `<button data-accion="dia" data-dia="${x}" ${hay ? '' : 'disabled'} aria-pressed="${x === s.dia}">${DIAS[x].slice(0, 3)}</button>`; }).join('')}</div>
    ${p.minutos ? '' : '<div class="falta"><p><b>Falta un dato.</b> Dime cuánto tiempo tienes y qué equipo usas para ajustar tu rutina.</p><button class="principal" data-accion="rehacer" data-tramo="ejercicio">Ajustar mi rutina</button></div>'}
    ${s.suave ? `<article class="ejercicio">${video('caminar', 1, 'Caminar')}<div class="info"><h3>Muévete suave</h3><p>${s.texto}</p></div></article>` : `${esHoy ? '' : '<p class="nota">Podrás marcar las series el día que te toca.</p>'}${s.parejas ? '<p class="nota">Tienes poco tiempo, así que van en parejas: haz una serie de cada uno, alternando, y descansa poco.</p>' : ''}
    ${s.ejercicios.map((e, n) => { const g = seriesDe(e); return `${s.parejas && n % 2 === 0 ? `<h2 class="pareja">${n + 1 < s.ejercicios.length ? `Pareja ${n / 2 + 1}` : 'Para cerrar'}</h2>` : ''}<article class="ejercicio ${esHoy && g.every(Boolean) ? 'hecho' : ''}" data-ej="${e.id}" data-descanso="${s.descanso}">${video(e.id, n, e.nombre)}<div class="info"><h3>${e.nombre}</h3><p>${e.tecnica}</p><button class="aprender" data-accion="clase" data-id="${e.id}" data-n="${n}">${JUGAR}<span><b>Aprende a hacerlo</b>Clase con voz, paso a paso</span></button>
      <div class="series">${g.map((x, i) => `<label><input type="checkbox" data-serie="${i}" ${esHoy && x ? 'checked' : ''} ${esHoy ? '' : 'disabled'} aria-label="Serie ${i + 1} de ${e.nombre}"><span>Serie ${i + 1}<b>${e.reps.replace(' s', '″')}</b></span></label>`).join('')}</div><button class="texto" data-accion="vetar" data-id="${e.id}">No puedo hacer este, cámbialo</button></div></article>`; }).join('')}
    <section class="consejo semana-plan"><h2>Semana ${plan.semana} de ${X.BLOQUE}</h2><p>Los ejercicios se mantienen durante ${X.BLOQUE} semanas, para que aprendas la técnica y puedas subir el peso. Lo que cambia cada semana es el orden: el músculo que va primero es el que más fuerza gana.</p><p>${plan.semana === X.BLOQUE ? 'La próxima semana cambian varios ejercicios.' : `La próxima semana, ${DIAS[sigue.dia].toLowerCase()} parte por ${sigue.primero || 'un día suave'}.`}</p></section>
    <section class="consejo"><h2>Cómo avanzar</h2><p>Termina cada serie sintiendo que podrías hacer 1 a 3 repeticiones más. Cuando llegues al máximo del rango en todas las series, sube un poco el peso, o baja más lento si entrenas sin peso.</p><p>Si aparece dolor en el pecho, mareo o un dolor punzante, detente y consulta.</p></section>`}`;
}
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
function marcarSerie(t) {
  const art = t.closest('[data-ej]'); if (revisarFecha()) return dibujar();
  const g = [...art.querySelectorAll('[data-serie]')].map(x => x.checked); (S.series[hoy] ||= {})[art.dataset.ej] = g; guardar();
  const todas = $$('[data-serie]'), van = todas.filter(x => x.checked).length; art.classList.toggle('hecho', g.every(Boolean));
  $('#van').textContent = textoVan(van, todas.length); const c = $('.portada .va'); c.setAttribute('opacity', van ? 1 : 0); c.style.strokeDashoffset = 2 * Math.PI * 40 * (1 - van / todas.length);
  if (!t.checked) return; if (van === todas.length) { clearInterval(reloj); $('#descanso').hidden = true; papelitos(); avisar('¡Rutina completa! Buen trabajo.'); } else descansar(+t.closest('[data-ej]').dataset.descanso || 90);
}

/* ---------- Pestaña Perfil ---------- */
function grafico(pesos) {
  if (pesos.length < 2) return '';
  const v = pesos.map(x => x.kg), min = Math.min(...v) - .5, max = Math.max(...v) + .5, a = numeroDia(pesos[0].fecha), z = numeroDia(pesos.at(-1).fecha);
  const pt = pesos.map(x => [10 + (numeroDia(x.fecha) - a) / (z - a) * 280, 80 - (x.kg - min) / (max - min) * 70]);
  return `<svg class="grafico" viewBox="0 0 300 90" role="img" aria-label="Tu peso pasó de ${dec(v[0])} a ${dec(v.at(-1))} kilos"><polyline points="${pt.map(q => q.join()).join(' ')}"/>${pt.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</svg>`;
}
function vistaPerfil() {
  const p = persona(), pesos = [...S.pesos].sort((a, b) => a.fecha.localeCompare(b.fecha)), aj = C.sugerirAjuste(pesos, p.objetivo, p.desde);
  // En menores de 18 no se propone bajar de lo que necesitan para crecer.
  const topeBajo = p.edad < 18 ? 0 : -500;
  const cambio = aj ? Math.max(topeBajo, Math.min(500, (p.ajuste || 0) + aj.cambio)) - (p.ajuste || 0) : 0;
  return `<header class="portada"><h1>${esc(p.nombre)}</h1><p>${p.edad} años, ${p.altura} cm, ${dec(p.peso)} kg. Objetivo: ${C.OBJETIVOS[p.objetivo].nombre.toLowerCase()}.</p></header>
    <section><h2>Tu peso</h2>${grafico(pesos)}<form id="peso" class="linea"><label>Peso de hoy (kg)<input name="kg" inputmode="decimal" autocomplete="off"></label><button class="principal">Guardar</button></form>
    <p class="nota">${!aj ? 'Pésate una vez por semana, en la mañana. Con tres registros en dos semanas, la app revisa tu meta.' : `Vas cambiando ${aj.ritmo >= 0 ? '+' : '−'}${dec(Math.abs(aj.ritmo))}% por semana. ${cambio ? `Conviene ${cambio > 0 ? 'subir' : 'bajar'} tu meta en ${Math.abs(cambio)} kcal.` : 'Vas bien, no cambies nada.'}`}</p>
    ${cambio ? `<button class="secundario" data-accion="ajustar" data-cambio="${cambio}">Aplicar cambio</button>` : ''}</section>
    ${p.edad >= 18 ? `<section><h2>Fotos con IA</h2><p>Necesitas una clave gratuita de Google Gemini. Créala en <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a> y pégala aquí. Se guarda solo en este teléfono.</p>
    <form id="clave"><label>Clave<input type="password" name="clave" value="${esc(S.clave)}" autocomplete="off" autocapitalize="off" spellcheck="false"></label><label>Modelo<input name="modelo" value="${esc(S.modelo)}" autocapitalize="off" spellcheck="false"></label><button class="secundario">Guardar clave</button></form>
    <p class="nota">En el plan gratuito, Google puede usar las fotos para mejorar sus productos y personas pueden revisarlas. Fotografía solo la comida.</p></section>` : ''}
    <section><h2>Voz de las clases</h2>${voces().length ? `<label>Voz<select id="voz">${voces().slice(0, 30).map((v, i) => `<option value="${esc(v.name)}" ${v.name === S.nombreVoz || !S.nombreVoz && !i ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label><button class="secundario" data-accion="probarvoz">Escuchar</button>` : '<p>Este teléfono no mostró voces en español. Las clases igual tienen todo el texto en pantalla.</p>'}<p class="nota">Son las voces de tu teléfono. En iPhone puedes bajar una más natural en Ajustes, Accesibilidad, en la parte de contenido leído. Busca Voces y luego Español.</p></section>
    <section><h2>Tus datos</h2><div class="apilado"><button class="secundario" data-accion="rehacer" data-tramo="ejercicio">Cambiar mi rutina</button><button class="secundario" data-accion="rehacer" data-tramo="comida">Cambiar mi comida</button><button class="secundario" data-accion="rehacer">Cambiar todas mis respuestas</button>${p.vetados?.length ? `<button class="secundario" data-accion="recuperar">Recuperar ${p.vetados.length === 1 ? 'el ejercicio que quité' : `los ${p.vetados.length} ejercicios que quité`}</button>` : ''}<button class="secundario" data-accion="exportar">Guardar un respaldo</button><label class="secundario archivo">Recuperar un respaldo<input type="file" id="importar" accept="application/json,.json"></label><button class="peligro" data-accion="borrartodo">Borrar todo</button></div><p class="nota">El respaldo no incluye tu clave de Google.</p></section>
    <section><details class="estudios"><summary><h2>Estudios que usa la app</h2></summary><ul class="fuentes">${FUENTES.map(([t, d, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a><span>${d}</span></li>`).join('')}</ul><p class="nota">Los estudios muestran promedios: tu resultado puede variar. Ningún profesional ha revisado ni certificado los ejercicios o las comidas: la app orienta y no reemplaza a un profesional de salud.</p><p class="nota">Productos envasados: © colaboradores de <a href="https://cl.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a>, licencia ODbL. Al buscar en internet solo se envía lo que escribiste o el número del código de barras.</p></details></section>`;
}

/* ---------- Anotar comida ---------- */
// H es el estado de la hoja. "plato" junta todo lo que se va a anotar junto, por ejemplo yogur + Milo.
let H = null;
const bloquePorHora = () => { const h = new Date().getHours(); return h < 11 ? 'desayuno' : h < 16 ? 'almuerzo' : h < 20 ? 'once' : 'cena'; };
const ALIAS_MENU = Object.fromEntries(Object.values(K.ALIMENTOS).map(a => [a.id, { ...a, icono: ICONO[a.id] || '🍽️' }]));
const todos = () => [...S.propios, ...CATALOGO];
const buscarId = id => H?.linea?.find(a => a.id === id) || producto(id) || todos().find(a => a.id === id) || ALIAS_MENU[id];
const esLiquido = a => a.ml ?? (LIQUIDOS.includes(a.cat) || /^(leche|bebida de|crema de leche|yogur bebible|chamyto)/i.test(a.nombre) && !/polvo|condensada|asada|nevada/i.test(a.nombre));
const servir = (a, gramos = a.porcion) => { const k = gramos / 100, r = x => Math.round(x * k * 10) / 10; return { ref: a.id, nombre: a.nombre, icono: a.icono, gramos: Math.round(gramos), porcion: a.porcion, ml: esLiquido(a), base: [a.kcal, a.p, a.c, a.g], kcal: Math.round(a.kcal * k), p: r(a.p), c: r(a.c), g: r(a.g) }; };
const conGramos = (x, gr) => { const k = gr / 100, r = v => Math.round(v * k * 10) / 10, [a, b, c, d] = x.base; return { ...x, gramos: Math.round(gr), kcal: Math.round(a * k), p: r(b), c: r(c), g: r(d) }; };
const cuadros = t => `<div class="tres">${[['kcal', 'Calorías', '--desayuno', ''], ['p', 'Proteína', '--prot', ' g'], ['c', 'Carbos', '--carb', ' g'], ['g', 'Grasas', '--gras', ' g']].map(([k, n, v, u]) => `<div style="--m:var(${v})"><b>${mil(t[k])}${u}</b><span>${n}</span></div>`).join('')}</div>`;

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
  const puedeFoto = persona().edad >= 18; let c = '', titulo = 'Anotar comida', bloques = true;
  if (H.modo === 'inicio') c = `<div class="buscador"><label><input id="buscar" type="search" enterkeyhint="search" value="${esc(H.q)}" autocomplete="off" aria-label="Buscar alimento" placeholder="Milo, Chocapic, marraqueta…"></label></div>
    <div class="chips"><button data-accion="cat" data-cat="" aria-pressed="${!H.cat}">⭐ Lo tuyo</button>${Object.entries(CATEGORIAS).map(([k, [n, i]]) => `<button data-accion="cat" data-cat="${k}" aria-pressed="${H.cat === k}">${i} ${n}</button>`).join('')}</div><div class="resultados"></div>`;
  if (H.modo === 'ficha') { const a = buscarId(H.id), x = servir(a, H.gramos); titulo = CATEGORIAS[a.cat]?.[0] || 'Alimento'; const veces = H.gramos / a.porcion;
    c = `<div class="ficha"><div class="grande" aria-hidden="true">${esc(a.icono)}</div><h3>${esc(a.nombre)}</h3><p class="nota">${esc(a.medida)}: ${a.porcion} ${x.ml ? 'ml' : 'g'}. ${a.etiqueta ? 'Valores leídos de una etiqueta.' : a.aprox ? 'Este producto no tenía su tabla cargada: es el promedio de los de su tipo. Si tienes el envase, corrígelo con “Crear alimento”.' : a.cat === 'linea' ? 'Datos de la etiqueta, cargados por usuarios de Open Food Facts.' : a.propio ? 'Lo creaste tú.' : 'Valores aproximados.'}</p>
      <div class="contador"><button data-accion="menos" aria-label="Menos">−</button><strong><span id="veces">${dec(veces).replace(',0', '')}</span><small>${veces === 1 ? 'porción' : 'porciones'}</small></strong><button data-accion="masporcion" aria-label="Más">+</button></div>
      <label class="gramos"><input id="gr" inputmode="decimal" value="${H.gramos}" aria-label="Cantidad"> ${x.ml ? 'ml' : 'gramos'}</label><div id="cuadros">${cuadros(x)}</div>
      <button class="principal ancho" data-accion="alplato">Sumar a mi plato</button>${a.propio || S.propios.some(y => y.id === a.id) ? '<button class="texto" data-accion="olvidar">Quitar de mis alimentos</button>' : ''}</div>`; }
  if (H.modo === 'plato') { titulo = 'Tu plato'; const t = C.sumar(H.plato); c = `<div class="sirve" data-b="${H.bloque}"><div class="mantel">${platoServido(H.plato)}${cartel(t.kcal)}</div></div>${cuadros(t)}${H.deFoto ? '<p class="nota">Es una estimación de la IA. Corrige los gramos si ves algo raro.</p>' : ''}
    <ul class="editar">${H.plato.map((x, i) => `<li><i class="icono" aria-hidden="true">${esc(x.icono)}</i><div><b>${esc(x.nombre)}</b><small>${mil(x.kcal)} kcal</small></div>${x.base ? `<div class="pasos"><button data-accion="ajusta" data-i="${i}" data-d="-1" aria-label="Menos ${esc(x.nombre)}">−</button><input inputmode="numeric" data-gramos="${i}" value="${x.gramos}" aria-label="Cantidad de ${esc(x.nombre)}"><button data-accion="ajusta" data-i="${i}" data-d="1" aria-label="Más ${esc(x.nombre)}">+</button></div>` : `<button class="quitar" data-accion="ajusta" data-i="${i}" data-d="0" aria-label="Quitar ${esc(x.nombre)}">×</button>`}</li>`).join('')}</ul><button class="secundario ancho" data-accion="volver">Agregar otra cosa</button>`; }
  if (H.modo === 'idea') { const x = H.idea; titulo = K.BLOQUES[H.bloque]; bloques = false; c = `<div class="sirve" data-b="${H.bloque}"><div class="mantel">${platoServido(conIcono(x))}${cartel(x.kcal)}</div></div><h2 style="margin-top:16px">${x.nombre}</h2>${cuadros(x)}<ul class="ingredientes">${conIcono(x).map(i => `<li><i class="icono" aria-hidden="true">${i.icono}</i>${K.ALIMENTOS[i.id].nombre}<span>${i.gramos} ${['leche', 'soya', 'aceite'].includes(i.id) ? 'ml' : 'g'}</span></li>`).join('')}</ul>
    <button class="aprender" data-accion="cocinar">${JUGAR}<span><b>Cómo se cocina</b>Video con voz, ${K.recetaDe(x).length} pasos</span></button>${verMenu ? '' : '<div class="apilado" style="margin-top:14px"><button class="principal" data-accion="comi">Comí esto</button><div class="dos"><button class="secundario" data-accion="cambiar">Cambiar algo</button><button class="secundario" data-accion="otraidea">Otra idea</button></div></div>'}`; }
  if (H.modo === 'clase') { titulo = H.receta ? H.idea.nombre : H.ej.nombre; bloques = false; const pasos = H.receta || H.pasos; c = `<div class="clase" style="--v:${H.color}"></div><ol class="pasos-lista">${pasos.map((x, i) => `<li><button data-accion="irpaso" data-i="${i}"><b>${esc(x.titulo)}${x.minutos > 1 ? ` <em>${x.minutos} min</em>` : ''}</b><span>${esc(x.texto)}</span></button></li>`).join('')}</ol>${H.receta ? '<button class="secundario ancho" data-accion="volveridea">Volver al plato</button>' : ''}`; }
  if (H.modo === 'manual') { titulo = 'Calorías a mano'; c = `<form id="manual"><label>¿Qué comiste?<input name="nombre" maxlength="80"></label><div class="dos">${[['kcal', 'Calorías'], ['p', 'Proteína (g)'], ['c', 'Carbohidratos (g)'], ['g', 'Grasas (g)']].map(([k, t]) => `<label>${t}<input name="${k}" inputmode="decimal"></label>`).join('')}</div><p class="error" role="alert"></p><button class="principal ancho">Sumar a mi plato</button></form>`; }
  if (H.modo === 'crear') { titulo = 'Crear alimento'; c = `<form id="crear"><p class="nota">Copia la columna de 100 g o 100 ml de la etiqueta. ${H.codigo ? 'La próxima vez bastará con escanear su código.' : 'Queda guardado para la próxima vez.'}</p><label>Nombre<input name="nombre" maxlength="60" value="${esc(H.q)}"></label><div class="dos">${[['kcal', 'Calorías'], ['p', 'Proteína (g)'], ['c', 'Carbohidratos (g)'], ['g', 'Grasas (g)'], ['porcion', 'Una porción (g o ml)']].map(([k, t]) => `<label>${t}<input name="${k}" inputmode="decimal"></label>`).join('')}</div><p class="error" role="alert"></p><button class="principal ancho">Guardar alimento</button></form>`; }
  if (H.modo === 'codigo') { titulo = 'Código de barras'; const mirando = hayCamara() && !H.cargando && !H.error;
    c = `${mirando ? `<div class="lector"><video playsinline muted aria-label="Cámara"></video><i aria-hidden="true"></i><div class="ayudas"><button data-accion="acercar" aria-pressed="false" hidden>🔍 Acercar</button><button data-accion="linterna" aria-pressed="false" hidden>🔦 Luz</button></div></div><p class="nota guia-camara" role="status">Abriendo la cámara…</p>` : ''}
      ${H.cargando ? `<p class="nota" role="status">Buscando el producto ${esc(H.codigo)}…</p>` : ''}${H.error ? `<p class="error" role="alert">${esc(H.error)}</p><div class="apilado">${H.codigo ? '<button class="principal" data-accion="crearcodigo">Crearlo con su etiqueta</button>' : ''}${hayCamara() ? `<button class="secundario" data-accion="codigo">${H.codigo ? 'Escanear otra vez' : 'Abrir la cámara'}</button>` : ''}</div>` : ''}
      <label class="secundario ancho archivo">🖼️ Usar una foto del código<input type="file" accept="image/*" data-fotocodigo ${H.cargando ? 'disabled' : ''}></label>
      <form id="codigo"><label>O escribe los números bajo las barras<input name="codigo" inputmode="numeric" maxlength="20" autocomplete="off" value="${esc(H.codigo || '')}" placeholder="780…"></label><button class="secundario ancho" ${H.cargando ? 'disabled' : ''}>${H.cargando ? 'Buscando…' : 'Buscar producto'}</button></form>`; }
  if (H.modo === 'foto') { titulo = 'Foto de tu plato'; c = `<img class="foto ${H.cargando ? 'mira' : ''}" src="${H.foto}" alt="Foto de tu comida"><label>¿Qué es? Ayuda a que calcule mejor<input id="nota" value="${esc(H.nota)}" maxlength="200" placeholder="Arroz con pollo, una cucharada de aceite"></label><p class="error" role="alert">${esc(H.error || '')}</p><button class="principal ancho" data-accion="analizar" ${H.cargando ? 'disabled' : ''}>${H.cargando ? 'Mirando tu plato…' : 'Calcular'}</button>`; }
  const aviso = $('#aviso'); if (hoja.contains(aviso)) document.body.append(aviso);
  hoja.innerHTML = `<header><h2>${titulo}</h2><button class="quitar" data-accion="cerrar" aria-label="Cerrar">×</button></header>
    ${bloques ? `<div class="bloques">${Object.entries(K.BLOQUES).map(([id, n]) => `<button data-b="${id}" data-accion="bloque" data-bloque="${id}" aria-pressed="${id === H.bloque}"><i aria-hidden="true">${EMOJI[id]}</i>${n}</button>`).join('')}</div>` : ''}
    <div class="cuerpo ${paso ? 'paso' : ''}">${c}${!['inicio', 'plato', 'idea', 'clase'].includes(H.modo) ? '<button class="texto ancho" data-accion="volver">Volver</button>' : ''}</div><div id="pie-hoja"></div>`;
  if (H.modo === 'inicio') resultados(puedeFoto); if (H.modo === 'clase') montarClase(); if (H.modo === 'codigo') montarLector(); bandeja();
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
async function buscarBarras(texto) {
  const este = H, c = este.codigo = String(texto).replace(/\D/g, ''), sigue = () => H === este && hoja.open && este.modo === 'codigo';
  este.error = ''; este.cargando = true; dibujarHoja(false);
  try {
    await cargarProductos(); let a = porCodigo(c, S.propios);
    if (!a) {
      if (!/^\d{8,14}$/.test(c)) { este.codigo = ''; throw new Error('El código tiene entre 8 y 14 números.'); }
      if (c.length > 8 && !codigoValido(c)) { este.codigo = ''; throw new Error('Hay un número equivocado en ese código. Revísalo y prueba otra vez.'); }
      if (c.length === 13 && c[0] === '2') { este.codigo = ''; throw new Error('Ese código lo pone el supermercado, por ejemplo al pesar fiambre o queso. Busca el alimento por su nombre.'); }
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
  const p = $('#pie-hoja'); if (!p) return; if (!H.plato.length || ['idea', 'clase', 'ficha', 'manual', 'crear', 'codigo', 'foto'].includes(H.modo)) { p.innerHTML = ''; return; }
  const t = C.sumar(H.plato); p.innerHTML = `<div class="bandeja"><div><span class="pila" aria-hidden="true">${H.plato.slice(-6).map(x => esc(x.icono)).join('')}</span><br><b>${mil(t.kcal)} kcal</b></div><button class="principal" data-accion="${H.modo === 'plato' ? 'anotar' : 'verplato'}">${H.modo === 'plato' ? `Anotar en ${K.BLOQUES[H.bloque]}` : `Ver plato (${H.plato.length})`}</button></div>`;
}
const fila = (a, i) => `<li class="entra" style="--i:${Math.min(i, 12)}"><button class="elegir" data-accion="elegir" data-id="${esc(a.id)}"><i class="icono" aria-hidden="true">${esc(a.icono)}</i><span><b>${esc(a.nombre)}</b><small>${a.envase ? `${esc(a.envase)}. ` : ''}${esc(a.medida)}${a.cat === 'linea' && a.porcion !== 100 ? ` de ${a.porcion} ${a.ml ? 'ml' : 'g'}` : ''}, ${a.aprox ? 'cerca de ' : ''}${mil(a.kcal * a.porcion / 100)} kcal</small></span></button><button class="sumar" data-accion="sumar" data-id="${esc(a.id)}" aria-label="Sumar ${esc(a.nombre)}">+</button></li>`;
const grupoLista = (t, x) => x.length ? `<h3>${t}</h3><ul>${x.map(fila).join('')}</ul>` : '';
function resultados() {
  const r = $('.resultados'); if (!r) return; const puedeFoto = persona().edad >= 18, q = H.q.trim(); let c = '';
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
    const rec = S.recientes.map(id => todos().find(a => a.id === id)).filter(Boolean).slice(0, 8), comunes = { desayuno: ['x-marraqueta', 'x-palta', 'x-huevos-revueltos', 'x-yogur-batido-frutilla', 'x-milo-en-polvo', 'x-chocapic', 'x-cafe-con-leche', 'x-platano'], almuerzo: ['x-pollo-con-arroz', 'x-cazuela-de-vacuno', 'x-lentejas-guisadas', 'x-tallarines-con-salsa-bolonesa', 'x-ensalada-chilena', 'x-pure-con-carne', 'x-pastel-de-choclo', 'x-coca-cola'], once: ['x-marraqueta', 'x-palta-molida', 'x-queso-gauda-laminado', 'x-jamon-de-pavo', 'x-te-con-azucar', 'x-pan-con-huevo-marraqueta', 'x-manjar', 'x-completo-italiano'], cena: ['x-pollo-con-arroz', 'x-ensalada-chilena', 'x-lentejas-guisadas', 'x-huevos-revueltos', 'x-cazuela-de-vacuno', 'x-pure-con-carne', 'x-platano'], extra: ['x-platano', 'x-manzana', 'x-barra-de-cereal', 'x-yogur-protein-soprole-batido', 'x-super-8', 'x-almendras', 'x-leche-con-milo', 'x-galletas-triton-vainilla'] }[H.bloque];
    c = `<div class="accesos">${puedeFoto ? (S.clave ? '<label class="archivo"><i>📷</i>Tomar foto<input type="file" accept="image/*" capture="environment" data-foto></label><label class="archivo"><i>🖼️</i>Elegir foto<input type="file" accept="image/*" data-foto></label>' : '<button data-accion="sinclave"><i>📷</i>Foto con IA</button>') : ''}<button data-accion="codigo"><i>🏷️</i>Código de barras</button><button data-accion="crear"><i>✏️</i>Crear alimento</button><button data-accion="manual"><i>🔢</i>Calorías a mano</button></div>
      ${grupoLista('Lo que más anotas', rec)}${grupoLista('Tus alimentos', S.propios.filter(a => !rec.includes(a)).slice(0, 8))}${grupoLista('Para partir', comunes.map(id => CATALOGO.find(a => a.id === id)).filter(a => a && !rec.includes(a)))}`;
  }
  r.innerHTML = c;
}
function alPlato(x, desde) {
  const i = H.plato.findIndex(y => y.ref && y.ref === x.ref); if (i >= 0) H.plato[i] = conGramos(H.plato[i], H.plato[i].gramos + x.gramos); else H.plato.push(x);
  bandeja(); if (desde) volar(x.icono, desde, $('.bandeja')?.getBoundingClientRect());
}
async function agregar(items, bloque = H?.bloque) {
  revisarFecha(); const lote = items.map((x, i) => ({ id: `${Date.now()}-${i}`, bloque, nombre: x.nombre, icono: x.icono, gramos: x.gramos, ml: x.ml, kcal: Math.round(x.kcal), p: Math.round(x.p), c: Math.round(x.c), g: Math.round(x.g) }));
  const refs = items.map(x => x.ref).filter(r => r && !ALIAS_MENU[r]);
  // Lo encontrado en internet queda guardado para usarlo después sin conexión.
  for (const r of refs) { const a = H?.linea?.find(y => y.id === r) || producto(r); if (a && !S.propios.some(y => y.id === r)) S.propios = [{ ...a, clave: undefined, titulo: undefined }, ...S.propios].slice(0, 300); }
  S.recientes = [...new Set([...refs, ...S.recientes])].slice(0, 20);
  if (previo === null) { const t = C.sumar(S.registros[hoy] || []); previo = { avance: t.kcal / C.calcularMetas(persona()).kcal, ...t }; }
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
const ACCIONES = {
  atras() { if (S.paso) S.paso--; else { S.borrador = structuredClone(S.perfil); editando = false; tramo = ''; return dibujar('entra-izq'); } guardarBorrador(); vistaCuestionario('', 'entra-izq'); },
  agregar(b) { abrirHoja(b.dataset.bloque); }, cerrar: cerrarHoja,
  bloque(b) { H.bloque = b.dataset.bloque; if (['inicio', 'plato'].includes(H.modo)) dibujarHoja(false); else hoja.querySelectorAll('[data-accion=bloque]').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  cat(b) { H.cat = b.dataset.cat; $$('.chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); b.scrollIntoView({ behavior: calma() ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }); resultados(); $('#hoja .cuerpo').scrollTop = 0; },
  elegir(b) { H.id = b.dataset.id; H.gramos = buscarId(H.id).porcion; H.modo = 'ficha'; dibujarHoja(); },
  sumar(b) { alPlato(servir(buscarId(b.dataset.id)), b.getBoundingClientRect()); b.classList.add('listo'); b.textContent = '✓'; setTimeout(() => { b.classList.remove('listo'); b.textContent = '+'; }, 900); },
  menos() { cambiarPorcion(-1); }, masporcion() { cambiarPorcion(1); },
  alplato() { const desde = $('.ficha .grande').getBoundingClientRect(), x = servir(buscarId(H.id), H.gramos); H.modo = 'inicio'; H.q = ''; dibujarHoja(); alPlato(x, desde); },
  olvidar() { S.propios = S.propios.filter(a => a.id !== H.id); S.recientes = S.recientes.filter(i => i !== H.id); guardar(); H.modo = 'inicio'; dibujarHoja(); },
  verplato() { H.modo = 'plato'; dibujarHoja(); }, anotar() { if (H.plato.length) agregar(H.plato); },
  ajusta(b) { const i = +b.dataset.i, d = +b.dataset.d, x = H.plato[i]; if (!d) H.plato.splice(i, 1); else { const g = x.gramos + d * Math.max(5, Math.round((x.porcion || 50) / 2)); if (g <= 0) H.plato.splice(i, 1); else H.plato[i] = conGramos(x, g); } if (!H.plato.length) H.modo = 'inicio'; const y = $('#hoja .cuerpo').scrollTop; dibujarHoja(false); $('#hoja .cuerpo').scrollTop = y; },
  manual() { H.modo = 'manual'; dibujarHoja(); }, crear() { H.modo = 'crear'; H.codigo = ''; dibujarHoja(); }, codigo() { H.modo = 'codigo'; H.error = ''; H.codigo = ''; dibujarHoja(); },
  crearcodigo() { H.modo = 'crear'; H.q = ''; H.error = ''; dibujarHoja(); },
  async linterna(b) { const l = b.getAttribute('aria-pressed') !== 'true'; if (await lector?.ajustar({ torch: l })) b.setAttribute('aria-pressed', l); },
  async acercar(b) { const l = b.getAttribute('aria-pressed') !== 'true'; if (await lector?.ajustar({ zoom: l ? 2 : Math.max(1, lector.puede.zoom.min) })) b.setAttribute('aria-pressed', l); },
  volver() { H.modo = 'inicio'; H.error = ''; hoja.className = ''; dibujarHoja(); },
  sinclave() { avisar('Para usar fotos, agrega tu clave gratuita de Google en Perfil.'); },
  async enlinea() {
    const este = H, q = H.q.trim(); este.cargando = true; este.error = ''; resultados();
    try { este.linea = await buscarEnLinea(q); este.lineaDe = q; } catch (e) { este.error = e.message; }
    este.cargando = false; if (H === este && hoja.open && H.modo === 'inicio') resultados();
  },
  async analizar() {
    const este = H; este.nota = $('#nota').value; este.cargando = true; este.error = ''; dibujarHoja(false);
    try {
      const items = await analizarFoto(este.foto, este.nota, S.clave, S.modelo);
      if (items.length) { este.plato.push(...items.map(x => ({ ...x, icono: buscarEn(CATALOGO, x.nombre, 1)[0]?.icono || '🍽️', porcion: x.gramos || 100, base: x.gramos ? [x.kcal, x.p, x.c, x.g].map(v => v / x.gramos * 100) : null }))); este.deFoto = true; if (este.modo === 'foto') este.modo = 'plato'; }
      else este.error = 'No se ve comida en la foto. Prueba con otra.';
    } catch (e) { este.error = e.message; }
    este.cargando = false; if (H === este && hoja.open) dibujarHoja();
  },
  borrar(b) { const li = b.closest('li'); li.classList.add('sale'); setTimeout(() => { S.registros[hoy] = (S.registros[hoy] || []).filter(x => x.id !== b.dataset.id); guardar(); if (pestana === 'hoy') dibujar(); }, calma() ? 0 : 260); },
  veridea(b) { abrirHoja(b.dataset.bloque, 'idea', { idea: ideaDe(b.dataset.bloque) }); },
  comi() { const c = H.idea; agregar([{ nombre: c.nombre, icono: conIcono(c)[0].icono, kcal: c.kcal, p: c.p, c: c.c, g: c.g }]); },
  cambiar() { H.plato = H.idea.items.map(i => servir(ALIAS_MENU[i.id], i.gramos)); H.modo = 'plato'; hoja.className = ''; dibujarHoja(); },
  otraidea() { const o = S.otras[hoy] ||= {}; o[H.bloque] = (o[H.bloque] || 0) + 1; S.otras = { [hoy]: o }; guardar(); H.idea = ideaDe(H.bloque); dibujarHoja(); if (pestana === 'plan') dibujar(); },
  usardias(b) { S.borrador.dias = b.dataset.dias.split(',').map(Number); guardarBorrador(); $$('[data-campo=dias]').forEach(x => x.setAttribute('aria-pressed', S.borrador.dias.includes(+x.dataset.valor))); $('#consejo').innerHTML = verDias(); },
  menudia(b) { const n = +b.dataset.n, d = n - verMenu; verMenu = n; dibujar(d > 0 ? 'entra-der' : 'entra-izq'); },
  marca(b) { H.marca = b.dataset.marca; H.tope = 0; const x = b.parentElement.scrollLeft; resultados(); const m = $('.marcas'); if (m) m.scrollLeft = x; }, vermas() { H.tope = (H.tope || 30) + 60; resultados(); },
  clase(b) { const e = X.armarRutina(persona(), planHoy()).flatMap(s => s.ejercicios || []).find(x => x.id === b.dataset.id) || X.EJERCICIOS.find(x => x.id === b.dataset.id), n = +b.dataset.n || 0; VIVOS.forEach((v, m) => { if (v.andando) alternar(m); }); abrirClase({ ej: e, receta: null, color: COLORES[n % 6], pasos: pasosEjercicio(e, { color: POLERA[n % 6], descanso: +b.closest('[data-ej]')?.dataset.descanso || 90 }) }); },
  cocinar() { abrirClase({ receta: K.recetaDe(H.idea), color: 'var(--c)' }, H.bloque); },
  volveridea() { H.modo = 'idea'; H.receta = null; hoja.className = 'baja'; dibujarHoja(); },
  irpaso(b) { claseViva?.ir(+b.dataset.i); $('#hoja .cuerpo').scrollTo({ top: 0, behavior: calma() ? 'auto' : 'smooth' }); },
  vetar(b) { S.perfil.vetados = [...(S.perfil.vetados || []), b.dataset.id]; guardar(); const y = scrollY; dibujar(); scrollTo(0, y); avisar('Cambiado. Puedes recuperarlo en Perfil.'); },
  recuperar() { S.perfil.vetados = []; guardar(); dibujar(); avisar('Ejercicios recuperados.'); },
  probarvoz() { decir('Hola. Baja los hombros, lejos de las orejas, y recién ahí tira con los codos.', S.nombreVoz); },
  dia(b) { verDia = +b.dataset.dia; dibujar('entra-der'); },
  play(b) { alternar(b.closest('[data-video]')); },
  lento(b) { const v = VIVOS.get(b.closest('[data-video]')), l = v.vel === 1; v.vel = l ? .4 : 1; b.textContent = l ? '0,4×' : '1×'; b.setAttribute('aria-pressed', l); },
  saltar() { clearInterval(reloj); $('#descanso').hidden = true; },
  rehacer(b) { tramo = b?.dataset.tramo || ''; S.borrador = { ...structuredClone(S.perfil), peso: persona().peso }; S.paso = 0; editando = true; vistaCuestionario('', 'entra-der'); window.scrollTo(0, 0); },
  ajustar(b) { S.perfil.ajuste = (S.perfil.ajuste || 0) + +b.dataset.cambio; S.perfil.desde = hoy; guardar(); dibujar(); avisar('Meta actualizada.'); },
  async exportar() {
    const { clave, ...datos } = S, nombre = `respaldo-fruta-fit-${hoy}.json`, archivo = new File([JSON.stringify(datos)], nombre, { type: 'application/json' });
    if (navigator.canShare?.({ files: [archivo] })) { try { await navigator.share({ files: [archivo] }); } catch { /* canceló */ } return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(archivo); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  borrartodo() { if (confirm('¿Borrar todos tus datos de este teléfono? No se puede deshacer.')) { localStorage.removeItem(LLAVE); location.reload(); } },
};
let editando = false;
document.addEventListener('click', e => {
  if (e.target === hoja) return void cerrarHoja();
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.tab) { const o = ['hoy', 'plan', 'rutina', 'perfil'], d = o.indexOf(b.dataset.tab) - o.indexOf(pestana); pestana = b.dataset.tab; verDia = null; verMenu = 0; revisarFecha(); dibujar(d > 0 ? 'entra-der' : d < 0 ? 'entra-izq' : ''); window.scrollTo(0, 0); return; }
  if (b.dataset.accion) return void ACCIONES[b.dataset.accion](b);
  if (b.dataset.campo) {
    const { campo } = b.dataset, v = JSON.parse(b.dataset.valor);
    if ('multi' in b.dataset) { const x = S.borrador[campo] || []; S.borrador[campo] = x.includes(v) ? x.filter(y => y !== v) : [...x, v]; b.setAttribute('aria-pressed', S.borrador[campo].includes(v)); }
    else { S.borrador[campo] = v; document.querySelectorAll(`[data-campo="${campo}"]`).forEach(o => o.setAttribute('aria-pressed', o === b)); }
    guardarBorrador(); if (campo === 'equipo') $('#estaciones').hidden = !S.borrador.equipo.includes('multi');
    const k = $('#consejo'); if (k) k.innerHTML = campo === 'dias' ? verDias() : verMinutos();
  }
  if (b.dataset.habito) { const { habito } = b.dataset, i = +b.dataset.i, x = S.borrador.habitos[habito] || []; S.borrador.habitos[habito] = x.includes(i) ? x.filter(y => y !== i) : [...x, i]; b.setAttribute('aria-pressed', S.borrador.habitos[habito].includes(i)); guardarBorrador(); }
});
const guardarBorrador = () => { if (!editando) guardar(); };
document.addEventListener('input', e => {
  const t = e.target;
  if (t.closest('.cuestionario') && t.name) { S.borrador[t.name] = ['peso', 'altura'].includes(t.name) ? numero(t.value) || '' : t.value; guardarBorrador(); mostrarEquipo(); }
  if (t.id === 'buscar') { H.q = t.value; H.marca = ''; H.tope = 0; H.error = ''; resultados(); }
  if (t.id === 'gr') { const n = numero(t.value); if (n > 0 && n <= 3000) { const a = buscarId(H.id); H.gramos = n; $('#cuadros').innerHTML = cuadros(servir(a, n)); $('#veces').textContent = dec(n / a.porcion).replace(',0', ''); } }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if ('foto' in t.dataset && t.files[0]) { try { H.foto = await prepararFoto(t.files[0]); H.modo = 'foto'; H.nota = ''; H.error = ''; dibujarHoja(); } catch { avisar('No se pudo abrir esa foto. Prueba con otra.'); } }
  if ('fotocodigo' in t.dataset && t.files[0]) {
    const este = H, foto = t.files[0]; este.error = ''; este.codigo = ''; este.cargando = true; dibujarHoja(false);
    const c = await leerFoto(foto).catch(() => null); este.cargando = false; if (H !== este || !hoja.open || este.modo !== 'codigo') return;
    if (c) buscarBarras(c); else { este.error = 'No se distinguen las barras en esa foto. Prueba con más luz y el código derecho, o escribe los números.'; dibujarHoja(false); }
  }
  if (t.dataset.gramos) { const i = +t.dataset.gramos, g = numero(t.value); if (g > 0 && g <= 3000) H.plato[i] = conGramos(H.plato[i], g); dibujarHoja(false); }
  if (t.dataset.serie) marcarSerie(t);
  if (t.id === 'voz') { S.nombreVoz = t.value; guardar(); ACCIONES.probarvoz(); }
  if (t.id === 'importar' && t.files[0]) {
    try {
      const d = JSON.parse(await t.files[0].text()); if (!d.perfil?.nacimiento || !Array.isArray(d.pesos) || !d.registros) throw 0;
      if (!confirm('El respaldo reemplazará los datos actuales. ¿Seguir?')) return;
      const previo = S; S = { ...nuevo(), ...d, clave: previo.clave };
      completarPerfil();
      try { vistaPlan(); vistaRutina(); vistaPerfil(); } catch (err) { S = previo; throw err; }
      guardar(); previo = null; dibujar(); avisar('Respaldo recuperado.');
    } catch { avisar('Ese archivo no es un respaldo de Fruta Fit.'); }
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
  if (f.id === 'peso') { const kg = numero(v.kg); if (!(kg >= 30 && kg <= 250)) return avisar('Escribe tu peso en kilos, por ejemplo 62,5.'); anotarPeso(kg); guardar(); dibujar(); avisar('Peso guardado.'); }
  if (f.id === 'clave') { S.clave = v.clave.trim(); S.modelo = v.modelo.trim() || MODELO; guardar(); avisar(S.clave ? 'Clave guardada.' : 'Clave borrada.'); }
  const n1 = x => Math.max(0, Math.round((numero(x) || 0) * 10) / 10);
  if (f.id === 'crear') {
    const k = numero(v.kcal), por = numero(v.porcion) || 100, p = n1(v.p), c = n1(v.c), g = n1(v.g), error = !v.nombre.trim() ? 'Escribe el nombre.' : !(k >= 0 && k <= 905) ? 'Escribe las calorías por 100 g: entre 0 y 905.' : p + c + g > 105 ? 'Los gramos suman más de 100. Revisa que sea la columna de 100 g.' : !(por > 0 && por <= 3000) ? 'Revisa los gramos de la porción.' : '';
    if (error) return void (f.querySelector('.error').textContent = error);
    const a = { id: `p-${Date.now()}`, nombre: v.nombre.trim(), kcal: k, p, c, g, porcion: Math.round(por), medida: '1 porción', icono: buscarEn(CATALOGO, v.nombre, 1)[0]?.icono || '⭐', cat: 'propio', propio: true, ...(H.codigo ? { codigo: H.codigo } : {}) };
    S.propios.unshift(a); guardar(); H.id = a.id; H.gramos = a.porcion; H.modo = 'ficha'; dibujarHoja();
  }
  if (f.id === 'codigo') buscarBarras(v.codigo);
  if (f.id === 'manual') { const k = numero(v.kcal); if (!v.nombre.trim() || !(k > 0 && k <= 5000)) return void (f.querySelector('.error').textContent = 'Escribe el nombre y las calorías.'); H.plato.push({ nombre: v.nombre.trim(), icono: buscarEn(CATALOGO, v.nombre, 1)[0]?.icono || '🍽️', kcal: Math.round(k), p: n1(v.p), c: n1(v.c), g: n1(v.g) }); H.modo = 'plato'; dibujarHoja(); }
});

/* ---------- Dibujo general ---------- */
hoja.addEventListener('cancel', e => { e.preventDefault(); cerrarHoja(); });
const VISTAS = { hoy: vistaHoy, plan: vistaPlan, rutina: vistaRutina, perfil: vistaPerfil };
function dibujar(entrar = '') {
  if (!S.perfil) return vistaCuestionario();
  pintarCielo(); pararVideos(); if (!hoja.open) callar(); document.body.classList.remove('con-cielo');
  const app = $('#app'); app.className = ''; app.innerHTML = VISTAS[pestana](); void app.offsetWidth; app.className = entrar; $('#tabs').hidden = false;
  if (pestana === 'rutina') montarVideos(); else if (!$('#descanso').hidden) { clearInterval(reloj); $('#descanso').hidden = true; }
  $('#tabs').style.setProperty('--n', { hoy: 0, plan: 1, rutina: 3, perfil: 4 }[pestana]);
  $$('#tabs [data-tab]').forEach(b => b.dataset.tab === pestana ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
}
// Si la app quedó abierta desde ayer, empieza una fruta nueva.
function revisarFecha() { const f = fechaDe(); if (f === hoy) return false; hoy = f; previo = null; verDia = null; return true; }
// La cámara se apaga al salir de la app y se abre otra vez al volver.
document.addEventListener('visibilitychange', () => { if (document.hidden) soltarLector(); else if (hoja.open && H?.modo === 'codigo' && !lector && !H.cargando && !H.error) dibujarHoja(false); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && revisarFecha() && !hoja.open && !editando) dibujar(); });
dibujar();
setTimeout(cargarProductos, 1500);
navigator.storage?.persist?.();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
