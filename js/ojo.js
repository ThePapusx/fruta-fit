// La IA que mira las fotos, dentro del teléfono y sin librerías. Son las cuentas de un modelo ya entrenado (TinyCLIP, de Microsoft, licencia MIT):
// convierte la imagen en 512 números y los compara con los de cada alimento de la lista. No envía nada ni aprende de tus fotos.
// El archivo datos/ojo-1.bin lo crea herramientas/ia/crear-modelo.py. Pesa 40 MB y se baja una sola vez, si la persona acepta.
export const LADO = 224;
const D = 512, T = 50, CABEZAS = 8, PARTE = D / CABEZAS, CAPAS = 12, DOBLE = 2048;
const MEDIA = [.48145466, .4578275, .40821073], DESV = [.26862954, .26130258, .27577711];

export function abrirModelo(buffer) {
  const n = new DataView(buffer).getUint32(0, true); if (n > 1e6 || n + 4 > buffer.byteLength) throw new Error('modelo dañado');
  const cab = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, n))), base = 4 + n, partes = {};
  for (const [nombre, forma, tipo, pos] of cab.partes) { const largo = forma.reduce((a, b) => a * b, 1); partes[nombre] = tipo === 'i8' ? new Int8Array(buffer, base + pos, largo) : new Float32Array(buffer, base + pos, largo); }
  const { textos } = partes, e = partes['textos:e'], vectores = cab.nombres.map((_, i) => Float32Array.from({ length: D }, (_, j) => textos[i * D + j] * e[i]));
  return { partes, nombres: cab.nombres, vectores, escala: cab.escala, peso: new Float32Array(D * DOBLE) };
}
// y = x · W + b, para todas las filas de x. Los pesos de 8 bits se pasan a decimales capa por capa, para gastar poca memoria.
function lineal({ partes, peso }, nombre, x, filas, entra, sale, y) {
  const w = partes[nombre + '.weight'], e = partes[nombre + '.weight:e'], b = partes[nombre + '.bias'];
  for (let o = 0, k = 0; o < sale; o++) for (const s = e[o], fin = k + entra; k < fin; k++) peso[k] = w[k] * s;
  const cuatro = filas - filas % 4;
  for (let o = 0; o < sale; o++) {
    const k = o * entra, z = b ? b[o] : 0; let t = 0;
    for (; t < cuatro; t += 4) {
      const p = t * entra, q = p + entra, r = q + entra, s = r + entra; let a0 = 0, a1 = 0, a2 = 0, a3 = 0;
      for (let i = 0; i < entra; i += 2) { const u = peso[k + i], v = peso[k + i + 1]; a0 += x[p + i] * u + x[p + i + 1] * v; a1 += x[q + i] * u + x[q + i + 1] * v; a2 += x[r + i] * u + x[r + i + 1] * v; a3 += x[s + i] * u + x[s + i + 1] * v; }
      y[t * sale + o] = a0 + z; y[(t + 1) * sale + o] = a1 + z; y[(t + 2) * sale + o] = a2 + z; y[(t + 3) * sale + o] = a3 + z;
    }
    for (; t < filas; t++) { let a = 0; for (let i = 0, p = t * entra; i < entra; i++) a += x[p + i] * peso[k + i]; y[t * sale + o] = a + z; }
  }
  return y;
}
function norma({ partes }, nombre, x, filas, y) {
  const g = partes[nombre + '.weight'], b = partes[nombre + '.bias'];
  for (let t = 0; t < filas; t++) { const p = t * D; let m = 0, v = 0; for (let i = 0; i < D; i++) m += x[p + i]; m /= D; for (let i = 0; i < D; i++) v += (x[p + i] - m) ** 2; v = 1 / Math.sqrt(v / D + 1e-5); for (let i = 0; i < D; i++) y[p + i] = (x[p + i] - m) * v * g[i] + b[i]; }
  return y;
}
const erf = x => { const s = x < 0 ? -1 : 1, z = Math.abs(x), t = 1 / (1 + .3275911 * z); return s * (1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-z * z)); };
const gelu = x => { for (let i = 0; i < x.length; i++) x[i] *= .5 * (1 + erf(x[i] * Math.SQRT1_2)); return x; };

// rgba: 224 x 224 con 4 bytes por punto, como los entrega un lienzo. Devuelve 512 números de largo total 1.
export function mirar(M, rgba) {
  const { partes } = M, parches = new Float32Array(49 * 3072), x = new Float32Array(T * D), y = new Float32Array(T * D);
  for (let f = 0; f < 49; f++) { const fy = Math.floor(f / 7) * 32, fx = f % 7 * 32; for (let c = 0; c < 3; c++) for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) parches[f * 3072 + c * 1024 + j * 32 + i] = (rgba[((fy + j) * LADO + fx + i) * 4 + c] / 255 - MEDIA[c]) / DESV[c]; }
  const w = partes['embeddings.patch_embedding.weight'], e = partes['embeddings.patch_embedding.weight:e'], clase = partes['embeddings.class_embedding'], lugar = partes['embeddings.position_embedding.weight'];
  for (let i = 0; i < D; i++) x[i] = clase[i];
  for (let f = 0; f < 49; f++) for (let o = 0; o < D; o++) { let a = 0; for (let i = 0, k = o * 3072, p = f * 3072; i < 3072; i++) a += parches[p + i] * w[k + i]; x[(f + 1) * D + o] = a * e[o]; }
  for (let i = 0; i < x.length; i++) x[i] += lugar[i];
  let h = norma(M, 'pre_layrnorm', x, T, new Float32Array(T * D)); const q = new Float32Array(T * D), k = new Float32Array(T * D), v = new Float32Array(T * D), z = new Float32Array(T * D), ancho = new Float32Array(T * DOBLE), fila = new Float32Array(T), raiz = 1 / Math.sqrt(PARTE);
  for (let c = 0; c < CAPAS; c++) {
    norma(M, `c${c}.layer_norm1`, h, T, y); lineal(M, `c${c}.q`, y, T, D, D, q); lineal(M, `c${c}.k`, y, T, D, D, k); lineal(M, `c${c}.v`, y, T, D, D, v); z.fill(0);
    for (let n = 0; n < CABEZAS; n++) { const d = n * PARTE; for (let a = 0; a < T; a++) {
      let max = -Infinity; for (let b = 0; b < T; b++) { let s = 0; for (let i = 0, p = a * D + d, r = b * D + d; i < PARTE; i++) s += q[p + i] * k[r + i]; s *= raiz; fila[b] = s; if (s > max) max = s; }
      let total = 0; for (let b = 0; b < T; b++) total += fila[b] = Math.exp(fila[b] - max);
      for (let b = 0; b < T; b++) { const s = fila[b] / total; for (let i = 0, p = a * D + d, r = b * D + d; i < PARTE; i++) z[p + i] += s * v[r + i]; }
    } }
    lineal(M, `c${c}.out`, z, T, D, D, y); for (let i = 0; i < h.length; i++) h[i] += y[i];
    norma(M, `c${c}.layer_norm2`, h, T, y); lineal(M, `c${c}.mlp.fc1`, y, T, D, DOBLE, ancho); lineal(M, `c${c}.mlp.fc2`, gelu(ancho), T, DOBLE, D, y); for (let i = 0; i < h.length; i++) h[i] += y[i];
  }
  const s = lineal(M, 'visual_projection', norma(M, 'post_layernorm', h, 1, new Float32Array(D)), 1, D, D, new Float32Array(D)), l = Math.hypot(...s); return s.map(a => a / l);
}
