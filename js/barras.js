// Lee códigos de barras de productos (EAN-13, EAN-8 y UPC-A) con la cámara o desde una foto.
// Safari en iPhone no trae un lector propio, así que este trabaja dentro de la app: las imágenes no salen del teléfono.

// Ancho de las 4 franjas de cada número. Los de "G" son los mismos, al revés.
const ANCHOS = ['3211', '2221', '2122', '1411', '1132', '1231', '1114', '1312', '1213', '3112'].map(x => [...x].map(Number));
const PATRONES = [...ANCHOS.map((w, n) => ({ n, g: 0, w })), ...ANCHOS.map((w, n) => ({ n, g: 1, w: [...w].reverse() }))];
// El primer número de un EAN-13 no tiene barras: se deduce de cuáles de los 6 siguientes son "G".
const PRIMERO = ['000000', '001011', '001101', '001110', '010011', '011001', '011100', '010101', '010110', '011010'];

// El último número es de control: sirve para descartar lecturas malas.
export function codigoValido(c) {
  if (!/^(\d{8}|\d{12,14})$/.test(c)) return false;
  const n = [...c].map(Number).reverse();
  return n.reduce((s, x, i) => s + x * (i % 2 ? 3 : 1), 0) % 10 === 0;
}

// Compara 4 franjas con cada patrón. Pesa más la suma de franjas vecinas, que no cambia si la tinta o el desenfoque engordan las barras.
function numeroEn(f, i, modulo, conG) {
  const s = f[i] + f[i + 1] + f[i + 2] + f[i + 3]; if (Math.abs(s / modulo - 7) > 2.6) return null;
  const [a, b, c, d] = [0, 1, 2, 3].map(k => f[i + k] * 7 / s); let mejor = null, costo = 9, segundo = 9;
  for (const p of conG ? PATRONES : PATRONES.slice(0, 10)) {
    const w = p.w, x = (a + b - w[0] - w[1]) ** 2 + (b + c - w[1] - w[2]) ** 2 + .15 * ((a - w[0]) ** 2 + (b - w[1]) ** 2 + (c - w[2]) ** 2 + (d - w[3]) ** 2);
    if (x < costo) { segundo = costo; costo = x; mejor = p; } else if (x < segundo) segundo = x;
  }
  // Si dos números calzan casi igual, prefiere no leer antes que anotar otro producto.
  return costo < .75 && segundo - costo > .2 ? { ...mejor, costo } : null;
}
// f: anchos de las franjas, partiendo por una barra. mitad: 6 números por lado (EAN-13) o 4 (EAN-8).
function leerFranjas(f, mitad) {
  const modulo = f.reduce((a, b) => a + b, 0) / (mitad * 14 + 11), guia = (i, n) => { let s = 0; for (let k = 0; k < n; k++) { if (f[i + k] < modulo * .2 || f[i + k] > modulo * 2.4) return false; s += f[i + k]; } return Math.abs(s / modulo - n) < n * .5; };
  const centro = 3 + mitad * 4; if (!guia(0, 3) || !guia(centro, 5) || !guia(f.length - 3, 3)) return null;
  let c = '', g = '', costo = 0;
  for (let k = 0; k < mitad * 2; k++) {
    const x = numeroEn(f, (k < mitad ? 3 : 8) + k * 4, modulo, k < mitad && mitad === 6); if (!x) return null;
    c += x.n; costo += x.costo; if (k < mitad) g += x.g;
  }
  if (costo / (mitad * 2) > .2) return null;
  if (mitad === 6) { const p = PRIMERO.indexOf(g); if (p < 0) return null; c = p + c; }
  return codigoValido(c) ? c : null;
}

// Recorre una línea de brillos y ubica cada cambio entre claro y oscuro, a mitad de camino entre los dos.
function bordes(v, n, minimo) {
  const e = []; let i0 = 0, alto = 0, bajo = 0, sentido = 0;
  const corte = (a, b) => { const m = (v[a] + v[b]) / 2, baja = v[a] > v[b]; for (let i = a; i < b; i++) if (baja ? v[i] >= m && v[i + 1] < m : v[i] <= m && v[i + 1] > m) { e.push({ x: i + (v[i] - m) / (v[i] - v[i + 1]), oscuro: baja }); return; } };
  for (let i = 1; i < n; i++) {
    if (v[i] > v[alto]) alto = i; if (v[i] < v[bajo]) bajo = i;
    if (sentido >= 0 && v[alto] - v[i] > minimo) { if (sentido > 0) corte(i0, alto); i0 = alto; sentido = -1; bajo = i; }
    else if (sentido <= 0 && v[i] - v[bajo] > minimo) { if (sentido < 0) corte(i0, bajo); i0 = bajo; sentido = 1; alto = i; }
  }
  if (sentido) corte(i0, sentido > 0 ? alto : bajo);
  return e;
}
// Marca más las diferencias entre vecinos: recupera barras finas cuando la imagen está desenfocada.
function enfocar(v, n, r) {
  const s = new Float32Array(n);
  for (let i = 0; i < n; i++) s[i] = v[i] + 2.2 * (v[i] - (v[Math.max(0, i - r)] + v[i] + v[Math.min(n - 1, i + r)]) / 3);
  return s;
}
export function leerLinea(v, n = v.length) {
  return buscarEn(v, n) || buscarEn(enfocar(v, n, 2), n) || buscarEn(enfocar(v, n, 4), n);
}
function buscarEn(v, n) {
  let min = 255, max = 0; for (let i = 0; i < n; i++) { if (v[i] < min) min = v[i]; if (v[i] > max) max = v[i]; }
  if (max - min < 24) return null;
  for (const parte of [.22, .1]) {
    const e = bordes(v, n, Math.max(7, (max - min) * parte));
    for (let i = 0; i + 43 < e.length; i++) {
      if (!e[i].oscuro) continue;
      for (const [mitad, cuantas] of [[6, 59], [4, 43]]) {
        const j = i + cuantas; if (j >= e.length) continue;
        const modulo = (e[j].x - e[i].x) / (mitad * 14 + 11); if (modulo < .9) continue;
        // A cada lado del código siempre hay un espacio en blanco.
        if (e[i].x - (i ? e[i - 1].x : 0) < modulo * 4 || (j + 1 < e.length ? e[j + 1].x : n) - e[j].x < modulo * 4) continue;
        const f = []; for (let k = i; k < j; k++) f.push(e[k + 1].x - e[k].x);
        const c = leerFranjas(f, mitad) || leerFranjas(f.reverse(), mitad); if (c) return c;
      }
    }
  }
  return null;
}
// Cruza la imagen con líneas en varias direcciones. Devuelve cuántas líneas leyeron cada código.
export function leerImagen(gris, ancho, alto, angulos = [0, 90, 45, 135], lineas = 17) {
  const votos = new Map(), v = new Float32Array(Math.ceil(Math.hypot(ancho, alto)) + 2);
  for (const a of angulos) {
    const dx = Math.cos(a * Math.PI / 180), dy = Math.sin(a * Math.PI / 180), radio = (Math.abs(dy) * ancho + Math.abs(dx) * alto) / 2;
    for (let l = 0; l < lineas; l++) {
      const r = radio * .92 * (2 * (l + .5) / lineas - 1), cx = ancho / 2 - dy * r, cy = alto / 2 + dx * r;
      let t0 = -1e9, t1 = 1e9;
      for (const [c, d, m] of [[cx, dx, ancho], [cy, dy, alto]]) if (Math.abs(d) > 1e-6) { const p = (2 - c) / d, q = (m - 3 - c) / d; t0 = Math.max(t0, Math.min(p, q)); t1 = Math.min(t1, Math.max(p, q)); }
      const n = Math.floor(t1 - t0); if (n < 90) continue;
      for (let i = 0; i < n; i++) {
        let s = 0;
        for (let k = -1; k < 2; k++) { const x = cx + dx * (t0 + i) - dy * k, y = cy + dy * (t0 + i) + dx * k, xi = Math.max(0, Math.min(ancho - 2, Math.floor(x))), yi = Math.max(0, Math.min(alto - 2, Math.floor(y))), fx = x - xi, fy = y - yi, o = yi * ancho + xi; s += (gris[o] * (1 - fx) + gris[o + 1] * fx) * (1 - fy) + (gris[o + ancho] * (1 - fx) + gris[o + ancho + 1] * fx) * fy; }
        v[i] = s / 3;
      }
      const c = leerLinea(v, n); if (c) votos.set(c, (votos.get(c) || 0) + 1);
    }
  }
  return votos;
}
// Solo acepta un código si varias líneas coinciden y le gana con claridad a cualquier otro.
export function ganador(votos, minimo) {
  const [a, b] = [...votos].sort((x, y) => y[1] - x[1]);
  return a && a[1] >= minimo && a[1] >= 3 * (b?.[1] || 0) ? a[0] : null;
}
const aGris = d => { const g = new Uint8Array(d.length / 4); for (let i = 0; i < g.length; i++) g[i] = (d[i * 4] * 77 + d[i * 4 + 1] * 150 + d[i * 4 + 2] * 29) >> 8; return g; };
const TODOS = [0, 90, 45, 135, 22, 112, 67, 157];

export async function leerFoto(archivo) {
  const url = URL.createObjectURL(archivo), img = new Image();
  try {
    img.src = url; await img.decode(); const lienzo = document.createElement('canvas'), x = lienzo.getContext('2d', { willReadFrequently: true });
    for (const lado of [1400, 800, 2400]) {
      const k = Math.min(1, lado / Math.max(img.naturalWidth, img.naturalHeight)), w = lienzo.width = Math.round(img.naturalWidth * k), h = lienzo.height = Math.round(img.naturalHeight * k);
      x.drawImage(img, 0, 0, w, h); const c = ganador(leerImagen(aGris(x.getImageData(0, 0, w, h).data), w, h, TODOS, 41), 2); if (c) return c;
    }
    return null;
  } finally { URL.revokeObjectURL(url); }
}

export const hayCamara = () => !!navigator.mediaDevices?.getUserMedia;
// Muestra la cámara en el video y avisa cuando lee un código. Hay que llamar a soltar() al salir, para apagarla.
export class Lector {
  constructor(video, { alLeer, alListo, alFallar }) { Object.assign(this, { video, alLeer, alListo, alFallar, votos: new Map(), vuelta: 0, suelto: false }); this.partir(); }
  async partir() {
    try {
      const flujo = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
      if (this.suelto) return flujo.getTracks().forEach(t => t.stop());
      this.flujo = flujo; this.pista = flujo.getVideoTracks()[0]; this.pista.addEventListener('ended', () => this.fallar('La cámara se detuvo.'));
      this.video.srcObject = flujo; await this.video.play(); if (this.suelto) return;
      this.puede = this.pista.getCapabilities?.() || {}; this.lienzo = document.createElement('canvas'); this.x = this.lienzo.getContext('2d', { willReadFrequently: true });
      this.alListo?.(); this.mirar();
    } catch (e) {
      this.fallar(e?.name === 'NotAllowedError' ? 'La app no tiene permiso para usar la cámara. Ciérrala y ábrela para que lo pida otra vez, o revisa el permiso en los ajustes del teléfono.' : e?.name === 'NotFoundError' ? 'Este equipo no tiene cámara.' : 'No se pudo abrir la cámara. Cierra otras apps que la usen y vuelve a intentar.');
    }
  }
  fallar(m) { if (this.suelto) return; this.soltar(); this.alFallar?.(m); }
  mirar() {
    if (this.suelto) return; const { videoWidth: vw, videoHeight: vh, clientWidth: cw, clientHeight: ch } = this.video;
    if (vw && cw) {
      // Solo se revisa la parte que se ve en pantalla.
      const k = Math.min(vw / cw, vh / ch), sw = cw * k, sh = ch * k, e = Math.min(1, 1300 / sw), w = this.lienzo.width = Math.round(sw * e), h = this.lienzo.height = Math.round(sh * e);
      this.x.drawImage(this.video, (vw - sw) / 2, (vh - sh) / 2, sw, sh, 0, 0, w, h);
      const v = leerImagen(aGris(this.x.getImageData(0, 0, w, h).data), w, h, this.vuelta++ % 2 ? TODOS.slice(4) : TODOS.slice(0, 4));
      for (const [c, n] of v) this.votos.set(c, (this.votos.get(c) || 0) + n);
      const c = ganador(this.votos, 4); if (c) { this.soltar(); return this.alLeer(c); }
      if (this.vuelta % 40 === 0) this.votos.clear();
    }
    this.reloj = setTimeout(() => this.mirar(), 70);
  }
  async ajustar(x) { try { await this.pista.applyConstraints({ advanced: [x] }); return true; } catch { return false; } }
  soltar() { this.suelto = true; clearTimeout(this.reloj); this.flujo?.getTracks().forEach(t => t.stop()); this.video.srcObject = null; }
}
