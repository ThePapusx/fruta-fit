// Clase guiada: un video por partes, con voz del teléfono y texto. Se usa para ejercicios y para cocinar.
import { pintar, VIDEOS, avanceEn } from './figura.js';
import { guiaDe } from './guias.js';
import { dibujarCocina } from './cocina.js';

/* ---------- Voz ---------- */
// Usa las voces instaladas en el teléfono: gratis y sin enviar nada.
const habla = globalThis.speechSynthesis;
const ZONA = ['es-cl', 'es-419', 'es-mx', 'es-us', 'es-ar', 'es-co', 'es-pe', 'es-es'];
export function voces() {
  const puntos = v => { const i = ZONA.indexOf(v.lang.toLowerCase().replace('_', '-')); return (i < 0 ? 20 : i) - (/premium|enhanced|mejorada|natural|neural|siri/i.test(v.name + v.voiceURI) ? 12 : 0) + (/eloquence|compact|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|abuel/i.test(v.name + v.voiceURI) ? 30 : 0); };
  return (habla?.getVoices() || []).filter(v => /^es/i.test(v.lang)).sort((a, b) => puntos(a) - puntos(b));
}
habla?.getVoices();
let turno = 0, frases = [];
export function callar() { turno++; frases = []; habla?.cancel(); }
// Dice el texto frase por frase, con una pausa natural entre ellas. Avisa cuando parte y cuando termina.
export function decir(texto, nombreVoz, { alPartir, alTerminar } = {}) {
  const ocupada = habla?.speaking || habla?.pending; if (ocupada) callar(); else turno++; if (!habla || !globalThis.SpeechSynthesisUtterance) return false;
  const mio = turno, lista = voces(), voz = lista.find(v => v.name === nombreVoz) || lista[0], partes = texto.match(/[^.!?:]+[.!?:]*/g).map(x => x.trim()).filter(Boolean);
  frases = partes.map((p, i) => { const u = new SpeechSynthesisUtterance(p); if (voz) u.voice = voz; u.lang = voz?.lang || 'es-MX'; u.rate = 1; u.pitch = 1; if (!i) u.onstart = () => mio === turno && alPartir?.(); if (i === partes.length - 1) u.onend = () => mio === turno && alTerminar?.(); return u; });
  // El iPhone exige que la primera frase salga en el mismo toque; las demás esperan a que se corte la anterior.
  const hablar = () => { if (mio === turno) for (const u of frases) habla.speak(u); }; if (ocupada) setTimeout(hablar, 60); else hablar(); return true;
}

/* ---------- Reproductor por partes ---------- */
const FLECHA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l9 8-9 8"/></svg>', PAUSA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="lleno" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>', PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="lleno" d="M7 4v16l13-8z"/></svg>', VOZ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>', MUDO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>';
export class Clase {
  // pasos: [{ titulo, texto, minutos?, dibujar(ctx, ancho, alto, segundos, avance), sello?(avance) }]
  constructor(raiz, pasos, { voz = true, nombreVoz = '', solo = true, alCambiarVoz, alTerminar } = {}) {
    Object.assign(this, { raiz, pasos, voz, nombreVoz, solo, alCambiarVoz, alTerminar, i: 0, t: 0, andando: false });
    raiz.innerHTML = `<div class="pantalla"><canvas role="img"></canvas><div class="tramos" aria-hidden="true">${pasos.map(() => '<i><b></b></i>').join('')}</div><span class="sello" hidden></span></div>
      <div class="dice" aria-live="polite"><h3></h3><p></p></div>
      <div class="mandos"><button type="button" data-m="voz"></button><button type="button" data-m="antes" class="giro" aria-label="Parte anterior">${FLECHA}</button><button type="button" data-m="play" class="grande"></button><button type="button" data-m="sigue" aria-label="Parte siguiente">${FLECHA}</button><button type="button" data-m="repite" aria-label="Repetir esta parte"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.300-5.200M7 3v4.200h4.200"/></svg></button></div>`;
    this.lienzo = raiz.querySelector('canvas'); this.ctx = this.lienzo.getContext('2d'); this.giro = 0;
    raiz.querySelector('.mandos').addEventListener('click', e => { const m = e.target.closest('[data-m]')?.dataset.m; if (m) this[{ voz: 'cambiarVoz', antes: 'antes', play: 'alternar', sigue: 'sigue', repite: 'repetir' }[m]](); });
    let x0 = null; this.lienzo.addEventListener('pointerdown', e => { x0 = [e.clientX, this.giro]; this.movio = 0; this.lienzo.setPointerCapture?.(e.pointerId); });
    this.lienzo.addEventListener('pointermove', e => { if (!x0) return; const d = e.clientX - x0[0]; this.movio = Math.max(this.movio, Math.abs(d)); this.giro = x0[1] + d * .6; if (!this.andando) this.dibujar(); });
    for (const n of ['pointerup', 'pointercancel']) this.lienzo.addEventListener(n, () => { x0 = null; });
    this.lienzo.addEventListener('click', () => { if (!(this.movio > 8)) this.alternar(); });
    this.oculto = () => { if (document.hidden) this.pausar(); }; document.addEventListener('visibilitychange', this.oculto);
    this.talla = new ResizeObserver(() => this.dibujar()); this.talla.observe(this.lienzo); this.ir(0, false);
  }
  get paso() { return this.pasos[this.i]; }
  get largo() { return Math.max(5, this.paso.texto.length / 14.5 + 1.2); } // segundos para leerlo con calma
  ir(i, seguir = true) {
    this.i = Math.max(0, Math.min(this.pasos.length - 1, i)); this.t = 0; this.fin = false; this.dicho = null; const p = this.paso;
    this.raiz.querySelector('.dice h3').textContent = p.titulo; this.raiz.querySelector('.dice p').textContent = p.texto; this.lienzo.setAttribute('aria-label', `Video: ${p.titulo}`);
    const d = this.raiz.querySelector('.dice'); d.classList.remove('nuevo'); void d.offsetWidth; d.classList.add('nuevo');
    if (seguir) this.reproducir(); else { callar(); this.andando = false; } this.pintarMandos(); this.dibujar();
  }
  hablar() {
    this.dicho = null; if (!this.voz) return callar();
    this.pedido = performance.now(); const i = this.i;
    this.dicho = decir(`${this.paso.titulo}. ${this.paso.texto}`, this.nombreVoz, { alPartir: () => { if (this.i === i) this.dicho = 'suena'; }, alTerminar: () => { if (this.i === i) this.dicho = 'listo'; } }) ? 'pedido' : null;
  }
  reproducir() { if (this.fin) { this.t = 0; this.fin = false; } this.andando = true; this.hablar(); this.pintarMandos(); this.seguir(); }
  pausar() { if (!this.andando) return; this.andando = false; callar(); this.pintarMandos(); }
  alternar() { if (this.andando) this.pausar(); else { if (this.fin && this.i === this.pasos.length - 1) this.ir(0); else { this.t = 0; this.reproducir(); } } }
  repetir() { this.ir(this.i); } antes() { this.ir(this.i - 1); }
  sigue() { if (this.i < this.pasos.length - 1) this.ir(this.i + 1); else { this.pausar(); this.alTerminar?.(); } }
  cambiarVoz() { this.voz = !this.voz; this.alCambiarVoz?.(this.voz); if (this.andando) { this.t = 0; this.hablar(); } else callar(); this.pintarMandos(); }
  seguir() {
    if (this.cuadro) return; let antes = performance.now();
    const paso = ahora => { this.cuadro = 0; if (!this.andando || !this.lienzo.isConnected) return; this.t += Math.min(.1, (ahora - antes) / 1000); antes = ahora; this.dibujar(); if (this.lista()) { this.fin = true; if (this.solo && this.i < this.pasos.length - 1) return this.ir(this.i + 1); /* la parte nueva inicia su propio ciclo */ else { this.andando = false; this.pintarMandos(); } } if (this.andando) this.cuadro = requestAnimationFrame(paso); };
    this.cuadro = requestAnimationFrame(paso);
  }
  // Avanza cuando la voz terminó. Si el teléfono no logra hablar, usa el tiempo de lectura.
  lista() {
    if (this.dicho === 'pedido' && performance.now() - this.pedido > 3000) this.dicho = null;
    if (this.dicho === 'suena' || this.dicho === 'pedido') return this.t > this.largo * 2.2 + 6;
    return this.t >= (this.dicho === 'listo' ? 4 : this.largo);
  }
  get avance() { return this.fin ? 1 : Math.min(1, this.t / (this.largo + (this.voz ? 1 : 0))); }
  dibujar() {
    const d = Math.min(3, devicePixelRatio || 1), w = Math.round(this.lienzo.clientWidth * d), h = Math.round(this.lienzo.clientHeight * d); if (!w || !h) return;
    if (this.lienzo.width !== w || this.lienzo.height !== h) { this.lienzo.width = w; this.lienzo.height = h; }
    this.paso.dibujar(this.ctx, w, h, this.t, this.avance, this.giro);
    const s = this.raiz.querySelector('.sello'), x = this.paso.sello?.(this.avance); s.hidden = !x; if (x) { s.textContent = x === 'mal' ? 'Así no' : 'Así sí'; s.className = `sello ${x}`; } this.raiz.querySelector('.pantalla').dataset.sello = x || '';
    this.raiz.querySelectorAll('.tramos b').forEach((b, i) => { b.style.transform = `scaleX(${i < this.i ? 1 : i > this.i ? 0 : this.avance})`; });
  }
  pintarMandos() {
    const m = n => this.raiz.querySelector(`[data-m=${n}]`), v = m('voz'), p = m('play');
    p.innerHTML = this.andando ? PAUSA : PLAY; p.setAttribute('aria-label', this.andando ? 'Pausar' : 'Reproducir'); v.innerHTML = this.voz ? VOZ : MUDO; v.setAttribute('aria-label', this.voz ? 'Quitar la voz' : 'Activar la voz'); v.setAttribute('aria-pressed', this.voz); m('antes').disabled = !this.i;
  }
  soltar() { this.andando = false; callar(); this.talla.disconnect(); document.removeEventListener('visibilitychange', this.oculto); }
}

/* ---------- Clase de un ejercicio ---------- */
const suave = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
// Qué parte del cuerpo lleva la flecha: la que debe guiar el movimiento.
function guia(id) {
  const f = VIDEOS[id].foco;
  if (['extension', 'curl-femoral', 'bicho', 'elevacion-piernas'].includes(id)) return 'pie'; if (['flexiones', 'diamante', 'pica', 'crunch'].includes(id)) return 'pecho';
  if (f[0] === 'espalda' || /laterales|pajaros|face/.test(id)) return id === 'dominadas' ? 'pecho' : 'codo'; return ['muslo', 'gluteo', 'isquio', 'gemelo'].includes(f[0]) ? 'cadera' : 'mano';
}
export function pasosEjercicio(e, { color = '#E5383B', descanso = 90 } = {}) {
  const g = guiaDe(e.id), m = VIDEOS[e.id], en = guia(e.id), quieto = m.fija || m.ciclo;
  const pon = (s, op) => (c, w, h, t, av, giro) => { const o = op(t, av), x = s(t, av); pintar(c, w, h, e.id, x, { color, ...o, giro: (o.giro || 0) + giro }); };
  const rep = t => avanceEn(m, t), normal = t => ({ pulso: .5 + .5 * rep(t)[0], invertir: !!m.alterna && rep(t)[1] % 2 === 1 });
  // Media repetición lenta: se mueve, sostiene y vuelve rápido al punto de partida.
  const media = (t, de, a, dur) => { const x = t % (dur + 1.5); return x < dur ? de + (a - de) * suave(x / dur) : x < dur + .9 ? a : a + (de - a) * suave((x - dur - .9) / .6); }, dur = 2.6, yendo = t => t % (dur + 1.5) < dur * .8;
  const prep = t => { const x = t % 3; return x < .5 ? 0 : x < 1.3 ? suave((x - .5) / .8) : x < 2.5 ? 1 : 1 - suave((x - 2.5) / .5); }, late = t => .5 + .5 * Math.sin(t * 4);
  const act = { A: t => ({ mod: { prep: prep(t) }, flecha: { en: 'hombro', dir: [0, -1, 0], k: late(t) } }), R: t => ({ mod: { prep: prep(t) }, flecha: { en: 'hombro', dir: 'atras', k: late(t) } }), B: t => ({ foco: ['abdomen'], pulso: .35 + .65 * late(t) }), G: t => ({ foco: ['gluteo'], pulso: .35 + .65 * late(t) }), C: t => ({ aro: { en: 'codo', k: late(t) } }), P: t => ({ aro: { en: 'pie', k: late(t) } }) }[g.letra];
  const mal = t => { if (g.mal !== 'rapido') return rep(t)[0]; const x = t % 2.2; return x < .35 ? suave(x / .35) : x < 1 ? 1 - .06 * Math.abs(Math.sin((x - .35) * 9)) : 1 - suave((x - 1) / 1.2); };
  return [
    { titulo: 'Ponte en posición', texto: g.posicion, dibujar: pon(() => 0, t => ({ pulso: .25, giro: 26 * Math.sin(t * .7) })) },
    { titulo: g.tituloActiva, texto: g.activa, dibujar: pon(() => 0, t => ({ pulso: .6, ...act(t) })) },
    { titulo: quieto ? 'Ahora sostén' : 'Ahora muévete', texto: g.ida, dibujar: pon(t => quieto ? rep(t)[0] : media(t, 0, 1, dur), t => ({ pulso: .9, flecha: quieto || !yendo(t) ? null : { en, a: 1, k: late(t) } })) },
    { titulo: quieto ? 'Respira' : 'La vuelta también cuenta', texto: g.vuelta, dibujar: pon(t => quieto ? rep(t)[0] : media(t, 1, 0, dur), t => ({ pulso: .8, flecha: quieto || !yendo(t) ? null : { en, a: 0, k: late(t) } })) },
    { titulo: 'Dónde lo tienes que sentir', texto: g.siente, dibujar: pon(t => rep(t * .7)[0], t => ({ ...normal(t * .7), pulso: .55 + .45 * late(t), giro: 30 * Math.sin(t * .6) })) },
    { titulo: 'El error más común', texto: g.error, sello: a => a < .62 ? 'mal' : 'bien', dibujar: pon((t, a) => a < .62 ? mal(t) : rep(t)[0], (t, a) => a < .62 ? { pulso: .2, mod: { mal: g.mal === 'rapido' ? '' : g.mal } } : normal(t)) },
    { titulo: 'Ahora te toca', texto: `${e.series ? `${e.series === 1 ? 'Haz una serie' : `Haz ${e.series} series`} de ${e.reps.replace('-', ' a ').replace(' s', ' segundos')}${/ s$/.test(e.reps) ? '' : ' repeticiones'}. ` : ''}${/ s$/.test(e.reps || '') ? 'Corta la serie cuando pierdas la postura' : 'Termina cada serie cuando sientas que te quedan entre una y tres buenas'}. Descansa ${descanso} segundos y vamos con la siguiente.`, dibujar: pon(t => rep(t)[0], normal) },
  ];
}
/* ---------- Clase de una receta ---------- */
export const pasosCocina = (receta, tono) => receta.map(p => ({ ...p, dibujar: (c, w, h, t) => dibujarCocina(c, w, h, t, p, tono) }));
