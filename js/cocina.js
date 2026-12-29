// Videos de cocina dibujados por la app: cada escena usa los ingredientes del plato. Lienzo de 400 x 300.
const { sin, cos, PI, max, min, abs, floor } = Math;
// id: [dibujo, forma al cortarlo o cocinarlo, color, segundo color]
export const VISTA = {
  marraqueta: ['🥖', 'pan', '#E2A85A', '#F7E3BE'], integral: ['🍞', 'pan', '#B9793F', '#DDB07C'], tortillamaiz: ['🌮', 'masa', '#F2CE6B', '#E0A93E'], pita: ['🥙', 'masa', '#F0D9AE', '#D9A95F'], tortillatrigo: ['🌮', 'masa', '#F4E3C1', '#D9B070'],
  avena: ['🥣', 'grano', '#E6CFA4', '#C9A36B'], granola: ['🥣', 'grano', '#C98B4F', '#8A5A2E'], arroz: ['🍚', 'grano', '#FFFFFF', '#E9E4DA'], fideos: ['🍝', 'tira', '#F7D774', '#E3B847'], quinoa: ['🌾', 'grano', '#F0E2C0', '#CDB07A'], mote: ['🌾', 'grano', '#EBCB8B', '#C99F55'], cuscus: ['🌾', 'grano', '#F5DDA0', '#D9B45F'], harinatostada: ['🌾', 'polvo', '#C99A62', '#A5763F'],
  lentejas: ['🥘', 'grano', '#8B5E34', '#A9774A'], porotos: ['🥘', 'grano', '#B4553A', '#8E3B27'], garbanzos: ['🧆', 'bola', '#E9C486', '#C99A4F'], hummus: ['🧆', 'crema', '#E8CC95', '#C9A35C'], mani: ['🥜', 'crema', '#C98A46', '#A66A2C'], nueces: ['🌰', 'bola', '#A8713F', '#7E4E26'], almendras: ['🌰', 'bola', '#B9733C', '#8C4F22'], chia: ['🌱', 'grano', '#5B5560', '#8A8390'], cacao: ['🍫', 'polvo', '#6B3F24', '#8A5634'], miel: ['🍯', 'liquido', '#F0A21C', '#FFC857'],
  aceite: ['🍶', 'liquido', '#D6C13A', '#EFE07A'], salsatomate: ['🥫', 'liquido', '#D93A2B', '#F0674F'], atun: ['🐟', 'hebra', '#E3B7A0', '#C98F75'], jurel: ['🐟', 'hebra', '#C9A08A', '#9C7560'],
  pollo: ['🍗', 'filete', '#F6C9B4', '#D28F45'], truto: ['🍗', 'filete', '#F0B79C', '#C47A32'], pavo: ['🍗', 'filete', '#F3C3B0', '#CC8A48'], posta: ['🥩', 'filete', '#C6414B', '#7B3F2B'], molida: ['🥩', 'hebra', '#CF5560', '#83482F'], cerdo: ['🥩', 'filete', '#EFA7A2', '#C08048'], salmon: ['🍣', 'filete', '#FF8E62', '#F0A878'], merluza: ['🐟', 'filete', '#F4EEE9', '#E8D3AE'], reineta: ['🐟', 'filete', '#F2E6DF', '#E3C08D'], camaron: ['🍤', 'camaron', '#C9C4CC', '#FF8A66'], jamon: ['🥓', 'lamina', '#F2A7A7', '#E08585'],
  tofu: ['🧊', 'cubo', '#FBF4E4', '#E0B25E'], huevo: ['🥚', 'huevo', '#FFFFFF', '#FFB703'],
  leche: ['🥛', 'liquido', '#FFFFFF', '#E9EEF5'], soya: ['🥛', 'liquido', '#FBF1DC', '#EADBB8'], yogur: ['🥣', 'crema', '#FFFFFF', '#EDE8F2'], griego: ['🥣', 'crema', '#FFFFFF', '#E8E2EF'], quesillo: ['🧀', 'lamina', '#FFFDF5', '#EDE6D2'], quesofresco: ['🧀', 'cubo', '#FFFCEF', '#EFE4C4'], mantecoso: ['🧀', 'lamina', '#FFD866', '#F2B632'], ricotta: ['🧀', 'crema', '#FFFFFF', '#F0EBDD'],
  platano: ['🍌', 'rodaja', '#FFF1B8', '#FFD93B'], manzana: ['🍎', 'cubo', '#FFF3D6', '#E5383B'], naranja: ['🍊', 'rodaja', '#FFB03A', '#F28A12'], berries: ['🍇', 'bola', '#4A5BB5', '#2F3A85'], frutilla: ['🍓', 'rodaja', '#FF9AA8', '#E5264B'], kiwi: ['🥝', 'rodaja', '#A8D54B', '#7A5A34'], pera: ['🍐', 'cubo', '#FBF6D8', '#B7CF4B'], durazno: ['🍑', 'cubo', '#FFC46B', '#F5835B'], uva: ['🍇', 'bola', '#8E5BD0', '#6A3AA8'],
  palta: ['🥑', 'crema', '#B5D45A', '#7FAE3A'], tomate: ['🍅', 'rodaja', '#FF7A66', '#E0332B'], ensalada: ['🥬', 'hoja', '#7CC34B', '#4F9A2C'], espinaca: ['🥬', 'hoja', '#3F9A46', '#2B7433'], repollo: ['🥬', 'tira', '#CDE8A5', '#9CCB6A'], zanahoria: ['🥕', 'rodaja', '#FFA043', '#F07A1A'], brocoli: ['🥦', 'arbol', '#4FA63F', '#A9D46B'], papa: ['🥔', 'cubo', '#FBE7A8', '#E0BC5E'], camote: ['🍠', 'cubo', '#FF9E57', '#C25A7A'], cebolla: ['🧅', 'cubo', '#FBF3FA', '#D9A7D3'], pimenton: ['🌶️', 'tira', '#F0402F', '#C62A1E'], zapallo: ['🎃', 'cubo', '#FFA02E', '#D87A12'], zapallito: ['🥒', 'rodaja', '#E6F2B5', '#5FA03A'], choclo: ['🌽', 'bola', '#FFD640', '#F0B81E'], champinon: ['🍄', 'rodaja', '#F4E9DC', '#B8977A'], porotosverdes: ['🌱', 'tira', '#5DB04A', '#3F8A32'], betarraga: ['🍠', 'cubo', '#A8285C', '#7A1741'], pepino: ['🥒', 'rodaja', '#DDF0B8', '#3F8F3A'], arvejas: ['🌱', 'bola', '#7CC653', '#58A034'],
};
const TINTA = '#2A1533', ACERO = '#C9CFDA', ACERO2 = '#9AA2B4', MADERA = '#D79A5B', MADERA2 = '#B97A3E';
const azar = n => { const x = sin(n * 127.1 + 11.7) * 43758.5453; return x - floor(x); };
const mez = (a, b, k) => a + (b - a) * k, lim = (x, a = 0, b = 1) => max(a, min(b, x)), suave = x => { x = lim(x); return x * x * (3 - 2 * x); };
const rebote = x => { x = lim(x); return x < .7 ? (x / .7) ** 2 : 1 - .18 * sin((x - .7) / .3 * PI) * (1 - x) * 3; };
const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const mezcla = (a, b, k) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((v, i) => Math.round(mez(v, y[i], lim(k)))).join()})`; };

let c; // lienzo en uso
const caja = (x, y, w, h, r, col) => { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const elip = (x, y, a, b, col, rot = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, max(0, a), max(0, b), rot, 0, 7); c.fill(); };
const linea = (pts, g, col) => { c.strokeStyle = col; c.lineWidth = g; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y)); c.stroke(); };
const camino = (d, col) => { c.fillStyle = col; c.fill(new Path2D(d)); };
const con = (x, y, rot, k, f) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); f(); c.restore(); };
const emoji = (id, x, y, t, rot = 0) => con(x, y, rot, 1, () => { c.font = `${t}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000'; c.fillText(VISTA[id][0], 0, t * .06); });

// Un trozo de alimento. coc va de 0 (crudo) a 1 (dorado).
function trozo(id, x, y, r, rot = 0, coc = 0) {
  const [, f, a, b] = VISTA[id], dora = ['filete', 'hebra', 'camaron'].includes(f) || id === 'tofu', col = dora ? mezcla(a, b, coc) : mezcla(a, '#C98434', coc * .3), osc = dora ? mezcla(b, '#4A2412', .15 + coc * .3) : b;
  con(x, y, rot, r / 10, () => {
    if (f === 'cubo' || f === 'pan') { caja(-9, -7, 18, 16, 4, osc); caja(-9, -9, 18, 15, 4, col); caja(-6, -7, 7, 3, 1.5, 'rgba(255,255,255,.45)'); }
    else if (f === 'rodaja') { elip(0, 1.5, 11, 9.5, osc); elip(0, 0, 11, 9.5, osc); elip(0, 0, 8.8, 7.4, col); if (['kiwi', 'tomate', 'pepino', 'zapallito', 'naranja'].includes(id)) { elip(0, 0, 2.6, 2.2, 'rgba(255,255,255,.7)'); for (let i = 0; i < 7; i++) elip(cos(i * .9) * 5.4, sin(i * .9) * 4.5, 1, .8, id === 'kiwi' ? '#2B1B18' : 'rgba(255,255,255,.75)'); } else if (id === 'platano') for (let i = 0; i < 3; i++) elip(cos(i * 2.1) * 2.4, sin(i * 2.1) * 2, .9, .9, '#8A6A2C'); else elip(0, 0, 3.4, 2.8, 'rgba(255,255,255,.35)'); }
    else if (f === 'hoja') { camino('M-12 2C-9-9 4-13 13-5C11 6-1 12-12 2Z', col); linea([[-10, 2], [-2, 0], [8, -4]], 1.6, osc); }
    else if (f === 'grano') { elip(0, .8, 5.4, 3.2, osc); elip(0, 0, 5, 2.8, col); }
    else if (f === 'bola') { elip(0, .8, 7, 7, osc); elip(-.6, -.6, 6.2, 6.2, col); elip(-2.4, -2.6, 1.9, 1.6, 'rgba(255,255,255,.5)'); }
    else if (f === 'tira') { c.lineCap = 'round'; c.strokeStyle = osc; c.lineWidth = 5.4; c.beginPath(); c.moveTo(-14, 2); c.quadraticCurveTo(-3, -8, 4, 1); c.quadraticCurveTo(9, 7, 14, 0); c.stroke(); c.strokeStyle = col; c.lineWidth = 3.6; c.stroke(); }
    else if (f === 'hebra') { elip(0, 1, 9, 5.5, osc, .3); elip(-1, -.6, 8, 4.6, col, .3); linea([[-5, -1], [4, 1]], 1, osc); }
    else if (f === 'camaron') { c.strokeStyle = osc; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 8, .6, 4.6); c.stroke(); c.strokeStyle = col; c.lineWidth = 5; c.stroke(); camino('M6 4L14 1L12 9Z', osc); }
    else if (f === 'arbol') { caja(-2.5, 0, 5, 9, 2, b); for (const [q, w, e] of [[-5, -2, 5.5], [5, -2, 5.5], [0, -6, 6.5]]) elip(q, w, e, e, a); elip(-2, -7, 2.4, 2, 'rgba(255,255,255,.3)'); }
    else if (f === 'lamina') { caja(-13, -8, 26, 18, 3, osc); caja(-13, -10, 26, 18, 3, col); if (id === 'mantecoso') { elip(-5, -3, 2.4, 2, osc); elip(5, 2, 2.8, 2.3, osc); } }
    else if (f === 'filete') { camino('M-26 3C-27-12-9-17 7-14C23-12 30-2 26 8C20 18-22 18-26 3Z', osc); camino('M-24 0C-25-12-9-16 7-14C22-12 27-4 24 4C18 13-21 13-24 0Z', col); if (coc > .45 && !['merluza', 'reineta'].includes(id)) for (const q of [-13, -2, 9]) linea([[q, -8], [q + 7, 6]], 2.4, `rgba(70,30,10,${(coc - .45) * .9})`); if (['posta', 'salmon'].includes(id) && coc < .7) linea([[-16, -3], [-4, -8], [10, -6]], 1.8, 'rgba(255,255,255,.5)'); }
    else if (f === 'huevo') { elip(0, 1, 9, 11, '#E9DDCF'); elip(-.6, 0, 8.4, 10.4, '#FFF7EC'); }
    else elip(0, 0, 8, 6, col);
  });
}
const DUREZA = id => ({ liquido: 0, crema: 0, polvo: 0 })[VISTA[id][1]] ?? 1, solidos = ing => ing.filter(DUREZA), chico = id => ({ grano: 1, bola: 1.05, tira: 1.05, filete: 1.1, hoja: 1.15, huevo: 1.5 })[VISTA[id][1]] || 1.05;
// Reparte trozos dentro de un óvalo, siempre en el mismo lugar.
function esparcir(ing, n, cx, cy, a, b, r, { t = 9, coc = 0, mueve = 0, cae = true } = {}) {
  const s = solidos(ing); if (!s.length) return; const l = [];
  for (let i = 0; i < n; i++) { const id = s[i % s.length], an = i * 2.4 + azar(i) * .5, q = Math.sqrt((i + .5) / n), g = mueve * sin(t * 2 + i), k = cae ? rebote((t - i * .035) * 2) : 1; l.push([id, cx + cos(an + g * .12) * a * q, cy + sin(an + g * .12) * b * q - (1 - k) * 150 - abs(mueve * 5 * sin(t * 3 + i * 1.7)), azar(i + 5) * 6 + g * .2]); }
  l.sort((x, y) => x[2] - y[2]).forEach(([id, x, y, g]) => trozo(id, x, y, r * chico(id), g, coc));
}
const vapor = (x, y, t, k = 1) => { for (let i = 0; i < 3; i++) { const v = (t * .35 + i / 3) % 1, x0 = x + (i - 1) * 34; c.globalAlpha = sin(v * PI) * .55 * k; linea([...Array(7)].map((_, j) => [x0 + sin(t * 1.6 + j * .9 + i) * 7, y - v * 60 - j * 6]), 7, '#fff'); } c.globalAlpha = 1; };
const llama = (x, y, w, t) => { for (let i = 0; i < 9; i++) { const u = x + (i / 8 - .5) * w, h = 13 + 5 * sin(t * 11 + i * 2.1); camino(`M${u - 7} ${y}Q${u - 6} ${y - h * .6} ${u} ${y - h}Q${u + 6} ${y - h * .6} ${u + 7} ${y}Z`, '#3FA9F5'); camino(`M${u - 3.500} ${y}Q${u - 3} ${y - h * .4} ${u} ${y - h * .55}Q${u + 3} ${y - h * .4} ${u + 3.500} ${y}Z`, '#CDEBFF'); } };
const colorDe = ing => { const x = ing.filter(id => !DUREZA(id)); return x.length ? x.map(id => rgb(VISTA[id][2])).reduce((a, b) => a.map((v, i) => v + b[i])).map(v => Math.round(v / x.length)) : null; };
const col = (a, k = 1) => `rgba(${a.join()},${k})`;

function fondo(tono) {
  caja(0, 0, 400, 300, 0, mezcla(tono, '#FFFFFF', .62)); c.globalAlpha = .5; for (let y = 0; y < 5; y++) for (let x = -1; x < 8; x++) caja(x * 58 + (y % 2) * 29 + 2, y * 42 + 2, 54, 38, 7, mezcla(tono, '#FFFFFF', .74)); c.globalAlpha = 1;
  caja(0, 212, 400, 88, 0, MADERA); caja(0, 212, 400, 8, 0, '#E9B57C'); for (const [x, y, w] of [[20, 240, 90], [180, 232, 120], [90, 268, 140], [290, 262, 80]]) caja(x, y, w, 3, 2, 'rgba(120,70,30,.18)');
}
const sombra = (x, y, a, b = 9) => elip(x, y, a, b, 'rgba(60,25,10,.22)');
function bol(x, y, r, contenido, cristal = '#FFFFFF') { // bol abierto visto un poco desde arriba
  sombra(x, y + r * .78, r * .8); camino(`M${x - r} ${y}C${x - r} ${y + r * .75} ${x - r * .5} ${y + r * .8} ${x} ${y + r * .8}C${x + r * .5} ${y + r * .8} ${x + r} ${y + r * .75} ${x + r} ${y}Z`, cristal); camino(`M${x + r * .35} ${y + r * .74}C${x + r * .8} ${y + r * .6} ${x + r} ${y + r * .4} ${x + r} ${y}L${x + r * .7} ${y}C${x + r * .72} ${y + r * .4} ${x + r * .6} ${y + r * .6} ${x + r * .35} ${y + r * .74}Z`, 'rgba(42,21,51,.09)');
  elip(x, y, r, r * .3, '#E4DCEB'); c.save(); c.beginPath(); c.ellipse(x, y, r * .93, r * .26, 0, 0, 7); c.clip(); contenido(); c.restore(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.ellipse(x, y, r * .97, r * .28, 0, 0, 7); c.stroke();
}

const E = {
  mesa(t, { ing }) {
    const n = min(ing.length, 6), x = n > 3 ? 3 : n;
    ing.slice(0, 6).forEach((id, i) => { const fila = floor(i / 3), en = fila ? n - 3 : x, px = 200 + ((i % 3) - (en - 1) / 2) * 116, py = n > 3 ? 112 + fila * 112 : 172, k = rebote((t - i * .22) * 1.8), y = py - (1 - k) * 160; sombra(px, py + 34, 42 * k); elip(px, y + 26, 46, 16, '#E4DCEB'); elip(px, y + 23, 46, 16, '#fff'); emoji(id, px, y + 1 + sin(t * 2 + i) * 1.5, 54, sin(t * 1.4 + i) * .05); });
  },
  picar(t, { ing }) {
    const s = solidos(ing).length ? solidos(ing) : ing, d = 4, k = floor(t / d) % s.length, id = s[k], u = lim((t % d) / (d * .82)), corte = abs(sin(t * 9)) * (u < 1 ? 1 : 0);
    sombra(200, 268, 178, 12); caja(28, 172, 344, 92, 18, MADERA2); caja(28, 164, 344, 92, 18, '#F0C48E'); for (const y of [186, 206, 230]) caja(56, y, 270, 2.5, 1, 'rgba(150,95,45,.25)'); elip(346, 178, 7, 5, MADERA2);
    const x = mez(268, 150, u); c.save(); c.beginPath(); c.rect(0, 60, x, 200); c.clip(); emoji(id, 214, 180, 116); c.restore();
    const n = floor(u * 24); for (let i = 0; i < n; i++) { const e = lim((u * 24 - i) / 2), px = 226 + azar(i + k) * 118, py = 184 + azar(i + 40) * 58; trozo(id, mez(x + 6, px, e), mez(178, py, e) - sin(e * PI) * 20, 10 * chico(id), azar(i) * 5); }
    con(x + 4, 150 - corte * 42, -.05 + corte * .12, 1, () => { camino('M-7 74C-10 30-7-24 2-42L9-42L9 74Z', '#E6EAF1'); camino('M4 74L4-40L9-42L9 74Z', '#B7BECC'); caja(-1, -104, 15, 64, 7, TINTA); elip(6, -88, 2, 2, '#fff'); elip(6, -62, 2, 2, '#fff'); });
  },
  olla(t, { ing, tapa, entero }) {
    llama(200, 252, 150, t); caja(96, 250, 208, 10, 5, TINTA); vapor(200, tapa ? 78 : 92, t);
    const aguada = colorDe(ing) || [150, 208, 240], ox = tapa ? sin(t * 14) * .8 : 0;
    caja(62, 130, 40, 15, 7, TINTA); caja(298, 130, 40, 15, 7, TINTA); caja(88, 98, 224, 142, 26, ACERO2); caja(88, 98, 210, 142, 26, ACERO);
    c.save(); c.beginPath(); c.roundRect(102, 112, 196, 116, 18); c.clip(); caja(102, 112, 196, 116, 0, '#F4F6FA'); const nivel = 134;
    c.fillStyle = col(aguada, .8); c.beginPath(); c.moveTo(102, 230); for (let x = 102; x <= 298; x += 8) c.lineTo(x, nivel + sin(x * .07 + t * 5) * 3); c.lineTo(298, 230); c.fill();
    const s = solidos(ing), n = entero ? 3 : s.some(i => VISTA[i][1] === 'grano') ? 60 : 22; for (let i = 0; i < n && s.length; i++) { const id = s[i % s.length], f = entero ? 0 : 1, a = i * 2.39, bx = 200 + cos(a + sin(t * .6 + i) * .4 * f) * 84 * Math.sqrt((i + .5) / n), by = 188 + sin(a + t * (.5 + azar(i)) * f) * 34 + (entero ? 14 : 0), k = rebote((t - i * .02) * 1.6); trozo(id, bx, mez(60, by, k), (entero ? 13 : VISTA[id][1] === 'filete' ? 7 : 9) * chico(id), a + sin(t + i) * .3 * f, .3); }
    for (let i = 0; i < 16; i++) { const v = (t * (.7 + azar(i) * .6) + azar(i + 9)) % 1; c.globalAlpha = .7 * (1 - v); elip(112 + azar(i + 3) * 176, 226 - v * 92, 3 + 4 * azar(i), 3 + 4 * azar(i), '#fff'); } c.globalAlpha = 1; c.restore();
    c.strokeStyle = 'rgba(42,21,51,.18)'; c.lineWidth = 3; c.beginPath(); c.roundRect(102, 112, 196, 116, 18); c.stroke(); caja(80, 90, 240, 15, 7, '#E4E8EF');
    if (tapa) con(200 + ox, 88 + abs(ox) * -2, ox * .008, 1, () => { camino('M-116 6C-108-26-50-34 0-34C50-34 108-26 116 6Z', '#DDE2EA'); camino('M-96 0C-88-20-40-27-6-28C-50-20-76-12-84 2Z', 'rgba(255,255,255,.7)'); caja(-16, -50, 32, 18, 9, TINTA); });
    else con(200 + sin(t * 1.8) * 46, 96, sin(t * 1.8) * .22 + .2, 1, () => { caja(-6, -104, 12, 150, 6, MADERA2); caja(-6, -104, 6, 150, 3, '#D9A268'); });
  },
  sarten(t, { ing, revuelto, frito, seco }) {
    const coc = seco ? .3 : suave((t - .8) / 8); llama(168, 262, 130, t); caja(70, 258, 196, 9, 5, TINTA); vapor(168, 120, t, .8);
    con(276, 192, -.16, 1, () => { caja(-6, -11, 132, 22, 11, '#4A3557'); caja(-6, -11, 132, 11, 8, '#5F4770'); elip(112, 0, 5, 5, mezcla('#4A3557', '#000000', .4)); });
    elip(168, 208, 134, 54, '#1E0F26'); elip(168, 196, 134, 54, '#3B2947'); elip(168, 198, 118, 44, '#54405F'); elip(150, 190, 80, 26, 'rgba(255,255,255,.05)');
    c.save(); c.beginPath(); c.rect(0, 0, 400, 300); c.clip(); const s = solidos(ing), fil = s.filter(i => ['filete', 'masa', 'pan'].includes(VISTA[i][1]));
    if (frito) for (const [x, i] of [[118, 0], [214, 1]]) { const k = rebote((t - i * .5) * 1.6), y = mez(40, 198, k), f = suave(t - i * .5 - .4); camino(`M${x - 44 * f} ${y}C${x - 48 * f} ${y - 24 * f} ${x - 8} ${y - 30 * f} ${x + 14 * f} ${y - 22 * f}C${x + 48 * f} ${y - 20 * f} ${x + 50 * f} ${y + 10 * f} ${x + 24 * f} ${y + 20 * f}C${x} ${y + 30 * f} ${x - 40 * f} ${y + 22 * f} ${x - 44 * f} ${y}Z`, mezcla('#EDEBE4', '#FFFFFF', coc * 2)); elip(x, y - 3, 14, 11, '#F39A00'); elip(x, y - 5, 13, 10, '#FFB703'); elip(x - 4, y - 8, 4, 2.6, 'rgba(255,255,255,.7)'); }
    else if (revuelto) { const m = suave(t * .8); elip(168, 200, 106 * m, 37 * m, '#F2B01E'); elip(168, 197, 104 * m, 35 * m, '#FFD34F'); for (let i = 0; i < 15; i++) { const a = i * 2.4 + sin(t * .8) * .5, q = Math.sqrt((i + .5) / 15) * 82 * m; elip(168 + cos(a) * q, 196 + sin(a) * q * .32 - 3 * coc, 17 * coc + 4, 10 * coc + 2, i % 2 ? '#FFE07A' : '#FFC93A', a); } esparcir(ing.filter(i => i !== 'huevo'), 8, 168, 194, 76, 22, 9, { t: t - 1.6, coc }); }
    else if (fil.length) { const uno = fil[0], masa = VISTA[uno][1] !== 'filete', g = 5, v = lim(((t % g) - g * .5) / .7), sube = sin(v * PI), lado = floor(t / g + .5) % 2; for (const [i, x] of [[0, 122], [1, 216]]) con(x, mez(30, 196, rebote((t - i * .3) * 1.8)) - sube * 74, 0, 1, () => { c.scale(1, max(.08, abs(cos(v * PI)))); if (masa) { elip(0, 3, 46, 26, VISTA[uno][3]); elip(0, 0, 46, 26, VISTA[uno][2]); for (let j = 0; j < 6; j++) elip(cos(j * 2.2) * 26, sin(j * 2.2) * 13, 6, 3.5, `rgba(150,80,20,${.12 + .4 * coc})`); } else trozo(uno, 0, 0, 17, 0, lado ? max(coc, .8) : coc); }); esparcir(s.filter(i => i !== uno), 8, 168, 200, 86, 26, 9, { t, coc }); }
    else if (s.length) esparcir(s, s.some(i => VISTA[i][1] === 'grano') ? 46 : 26, 168, 196, 92, 30, 11, { t, coc, mueve: 1 }); 
    if (!s.length && ing.length) { const a = colorDe(ing); elip(168, 198, 92 * suave(t), 30 * suave(t), col(a)); }
    if (s.length && s.every(i => VISTA[i][1] === 'lamina')) { elip(168, 198, 90 * suave(t / 3), 28 * suave(t / 3), mezcla(VISTA[s[0]][2], '#FFFFFF', .15)); }
    c.restore(); for (let i = 0; i < 12; i++) { const v = (t * 1.7 + azar(i)) % 1, a = i * .55; c.globalAlpha = 1 - v; elip(168 + cos(a) * 104, 198 + sin(a) * 36 - v * 16, 2.4, 2.4, '#FFE9A8'); } c.globalAlpha = 1;
    if (!fil.length && !frito) con(210 + sin(t * 2.4) * 40, 178 + cos(t * 2.4) * 8, .55, 1, () => { caja(-5, -130, 10, 110, 5, MADERA2); caja(-14, -30, 28, 46, 9, '#D9A268'); });
  },
  batir(t, { ing }) {
    const x = 200 + cos(t * 7) * 44, y = 160 + sin(t * 7) * 11, f = suave(t / 2);
    bol(200, 158, 124, () => { caja(60, 100, 280, 130, 0, mezcla('#FFC21A', '#FFE48A', f)); for (let i = 0; i < 3; i++) { c.globalAlpha = 1 - f; elip(150 + i * 50, 160 + (i % 2) * 8, 17, 9, '#F39A00'); } c.globalAlpha = .8; c.strokeStyle = '#FFF3C4'; c.lineWidth = 5; for (const r of [24, 48, 76]) { c.beginPath(); c.ellipse(200, 160, r, r * .27, 0, t * 7 - 1.7, t * 7); c.stroke(); } c.globalAlpha = 1; esparcir(ing.filter(i => i !== 'huevo'), 10, 200, 160, 84, 20, 9, { t }); });
    c.save(); c.translate(x, y); c.rotate(.18 + cos(t * 7) * .08); for (const w of [-17, -9, 0, 9, 17]) { c.strokeStyle = ACERO2; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -58); c.quadraticCurveTo(w * 1.7, -18, 0, 4); c.stroke(); } caja(-7, -138, 14, 82, 7, TINTA); c.restore();
  },
  mezclar(t, { ing }) {
    const a = colorDe(ing), g = t * 2.6; bol(200, 150, 130, () => { if (a) caja(60, 100, 280, 120, 0, col(a)); else caja(60, 100, 280, 120, 0, '#F4EFF7'); esparcir(ing, solidos(ing).some(i => VISTA[i][1] === 'grano') ? 60 : 30, 200, 152, 108, 27, 11, { t, mueve: 1 }); if (a && !solidos(ing).length) { c.strokeStyle = 'rgba(42,21,51,.12)'; c.lineWidth = 5; for (const r of [30, 58, 88]) { c.beginPath(); c.ellipse(200, 152, r, r * .26, 0, g - 2.2, g); c.stroke(); } } });
    con(200 + cos(g) * 62, 146 + sin(g) * 15, .3 + cos(g) * .12, 1, () => { caja(-6, -128, 12, 118, 6, MADERA2); caja(-6, -128, 6, 118, 3, '#D9A268'); elip(0, -2, 15, 20, MADERA2); });
  },
  moler(t, { ing }) {
    const s = ing[0], [, , a, b] = VISTA[s], k = suave(t / 5), p = abs(sin(t * 3.4)), x = 200 + sin(t * .9) * 48; sombra(200, 262, 150, 13); elip(200, 216, 158, 50, '#E4DCEB'); elip(200, 210, 158, 50, '#fff'); elip(200, 208, 120, 36, '#F4EFF7');
    elip(200, 206, 78 + 24 * k, 24 + 6 * k, b); elip(200, 201, 76 + 24 * k, 22 + 6 * k, a); for (let i = 0; i < 26; i++) { const q = Math.sqrt((i + .5) / 26) * 78, an = i * 2.4, r = mez(12, 3.5, k) * (.7 + azar(i) * .5); if (s === 'papa' || s === 'zapallo') trozo(s, 200 + cos(an) * q, 198 + sin(an) * q * .27, r); else elip(200 + cos(an) * q, 199 + sin(an) * q * .27, r * 1.2, r * .8, i % 2 ? b : mezcla(a, '#FFFFFF', .3)); }
    con(x, 190 - p * 44, .28, 1, () => { caja(-6, -128, 12, 96, 6, ACERO2); caja(-18, -40, 36, 14, 6, ACERO2); for (const w of [-15, -5, 5, 15]) caja(w - 2.5, -34, 5, 44, 2.5, ACERO); });
    if (s === 'palta') { emoji('palta', 58, 168, 56, -.2); }
  },
  horno(t, { ing }) {
    const coc = suave((t - 1) / 9), entra = rebote(t * 1.1); caja(56, 26, 288, 236, 22, '#3B2947'); caja(56, 26, 288, 52, 20, '#54405F'); for (const x of [92, 126]) { elip(x, 52, 11, 11, '#EDE6F1'); linea([[x, 52], [x + cos(-1 + t * .2) * 7, 52 + sin(-1 + t * .2) * 7]], 3, TINTA); } caja(250, 40, 70, 24, 6, '#160A1C'); c.fillStyle = '#FFB703'; c.font = '800 17px ui-rounded, system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(`${floor(180 + 20 * lim(t / 3))}°`, 285, 53);
    caja(76, 88, 248, 158, 16, '#1E0F26'); c.save(); c.beginPath(); c.roundRect(84, 96, 232, 142, 12); c.clip(); const g = c.createRadialGradient(200, 238, 10, 200, 200, 170); g.addColorStop(0, `rgba(255,150,30,${.95 - .1 * sin(t * 3)})`); g.addColorStop(1, '#6B2A14'); c.fillStyle = g; c.fillRect(84, 96, 232, 142); for (const y of [122, 214]) for (let x = 84; x < 320; x += 5) if (y === 214) caja(x, 206, 2, 5, 1, 'rgba(255,220,150,.35)'); linea([[84, 206], [316, 206]], 3, 'rgba(255,220,160,.6)');
    c.save(); c.translate((1 - entra) * 260, 0); elip(200, 196, 100, 24, '#241430'); elip(200, 190, 100, 24, '#4A3557'); const s = solidos(ing), gr = s.filter(i => VISTA[i][1] === 'filete'), ch = s.filter(i => VISTA[i][1] !== 'filete'); esparcir(ch.length ? ch : [], gr.length ? 16 : 26, 200, 186, 86, 17, 11, { coc, cae: false }); if (gr.length) for (const x of [162, 240]) trozo(gr[0], x, 178, 15, 0, coc); if (ing.includes('mantecoso')) for (const x of [150, 200, 250]) elip(x, 180, 22, 7 + 2 * coc, mezcla('#FFD866', '#E08A1E', coc)); c.restore(); vapor(200, 172, t, .5); c.restore();
    caja(100, 76, 200, 9, 5, ACERO); caja(84, 96, 60, 142, 12, 'rgba(255,255,255,.06)');
  },
  tostar(t, { ing }) {
    const id = ing[0], [, , a, b] = VISTA[id], u = t % 5, abajo = suave(u / .5) * (1 - suave((u - 3.6) / .25)), coc = suave(u / 3.4), salto = u > 3.7 ? abs(sin((u - 3.7) * 7)) * max(0, 1 - (u - 3.7)) * 26 : 0;
    sombra(200, 262, 134, 12); for (const x of [146, 236]) con(x, 122 + abajo * 62 - salto, 0, 1, () => { const p = 'M-36 46V-14C-50-20-46-46-24-46H24C46-46 50-20 36-14V46Z'; camino(p, mezcla(b, '#7A4015', .3 + coc * .35)); con(0, 1, 0, .86, () => camino(p, mezcla(id === 'integral' ? '#D3A06B' : '#F9E7C6', '#C07A2C', coc * .75))); });
    caja(82, 138, 236, 120, 34, '#C8203F'); caja(82, 138, 220, 114, 32, '#F0486B'); caja(104, 150, 90, 14, 7, 'rgba(255,255,255,.4)'); caja(100, 134, 200, 13, 6, '#7A1230'); caja(316, 164 + abajo * 44, 24, 13, 6, TINTA); caja(110, 254, 34, 9, 4, TINTA); caja(256, 254, 34, 9, 4, TINTA); elip(200, 212, 15, 15, '#fff'); linea([[200, 212], [200 + cos(u * 1.2 - 1.57) * 10, 212 + sin(u * 1.2 - 1.57) * 10]], 3.5, TINTA); if (u > 3.6) vapor(200, 70, t);
  },
  licuar(t, { ing }) {
    const s = solidos(ing), g = suave((t - 1.8) / 2.4), an = t > 1.8 ? sin(t * 40) * 1.2 : 0, a = colorDe(ing) || [240, 235, 225], b = s.length ? s.map(i => rgb(VISTA[i][2])).reduce((x, y) => x.map((v, i) => v + y[i])).map(v => v / s.length) : a, m = a.map((v, i) => Math.round(mez(v, v * .55 + b[i] * .45, g)));
    sombra(200, 268, 92, 11); c.save(); c.translate(an, 0); caja(134, 212, 132, 54, 18, TINTA); caja(134, 212, 120, 48, 16, '#54405F'); elip(200, 238, 13, 13, '#FFB703');
    const vaso = 'M128 56H272L252 212H148Z'; camino(vaso, 'rgba(255,255,255,.75)'); c.save(); c.clip(new Path2D(vaso)); const y = 104 - 6 * g; c.fillStyle = col(m); c.beginPath(); c.moveTo(120, 214); c.lineTo(120, y); for (let x = 120; x <= 280; x += 8) c.lineTo(x, y + g * ((abs(x - 200) / 80) ** 2 * -18 + 16) + sin(x * .1 + t * 20 * g) * 3); c.lineTo(280, 214); c.fill();
    for (let i = 0; i < 16 && s.length; i++) { const gi = i * 2.4 + t * 9 * g, r = (18 + azar(i) * 44) * (1 - .3 * g), k = rebote((t - i * .06) * 1.6); c.globalAlpha = 1 - g; trozo(s[i % s.length], 200 + cos(gi) * r, mez(20, 156 + sin(i * 7) * 38, k), 11 * chico(s[i % s.length]), gi); } c.globalAlpha = .35 * g; c.strokeStyle = '#fff'; c.lineWidth = 5; for (const [r, h] of [[52, 130], [40, 158], [26, 184]]) { c.beginPath(); c.ellipse(200, h, r, r * .24, 0, t * 14, t * 14 + 3.6); c.stroke(); } c.globalAlpha = 1; c.restore();
    camino('M140 66H156L166 200H154Z', 'rgba(255,255,255,.55)'); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 11; c.beginPath(); c.arc(276, 118, 28, -1.5, 1.6); c.stroke(); caja(120, 42, 160, 18, 8, TINTA); caja(178, 26, 44, 20, 8, TINTA); c.restore();
  },
  lavar(t, { ing }) {
    const agua = t => { for (let i = 0; i < 5; i++) linea([[196 + i * 4, 84], [193 + i * 5.5 + sin(t * 22 + i) * 1.6, 158]], 5, i % 2 ? '#7CCBF5' : '#B8E4FC'); };
    caja(300, 0, 26, 74, 0, ACERO2); caja(196, 34, 130, 24, 12, ACERO); caja(190, 40, 30, 40, 9, ACERO); caja(190, 74, 30, 11, 5, ACERO2); caja(292, 14, 42, 18, 8, '#F0486B');
    sombra(200, 268, 120, 11); camino('M72 152C74 222 126 256 200 256C274 256 326 222 328 152Z', ACERO2); camino('M72 152C74 216 126 250 196 250C262 250 308 214 312 152Z', ACERO); for (let f = 0; f < 4; f++) for (let i = 0; i < 9 - f; i++) elip(200 + (i - (8 - f) / 2) * 25, 178 + f * 18, 3.6, 3.6, '#7A8296'); elip(200, 152, 128, 31, '#EEF1F6'); c.save(); c.beginPath(); c.ellipse(200, 152, 120, 27, 0, 0, 7); c.clip(); caja(70, 110, 260, 80, 0, ACERO2); esparcir(ing, solidos(ing).some(i => ['grano', 'hebra', 'bola'].includes(VISTA[i][1])) ? 90 : 22, 200, 152, 108, 22, 11, { t, mueve: .5 }); c.restore();
    agua(t); for (let i = 0; i < 18; i++) { const v = (t * 1.5 + azar(i)) % 1, d = (azar(i + 4) - .5) * 130; c.globalAlpha = 1 - v; elip(205 + d * v, 156 - sin(v * PI) * 34, 3.4, 3.4, '#8AD3F8'); } for (let i = 0; i < 9; i++) { const v = (t * 1.1 + azar(i + 30)) % 1; c.globalAlpha = 1 - v; elip(120 + i * 20, 236 + v * 44, 3, 6, '#7CCBF5'); } c.globalAlpha = 1;
  },
  untar(t, { ing }) {
    const base = ing.find(i => ['pan', 'masa'].includes(VISTA[i][1])) || 'integral', enc = ing.find(i => i !== base) || 'palta', [, , a, b] = VISTA[enc], u = suave((t % 5) / 4), p = 'M110 236V130C84 118 90 70 136 70H264C310 70 316 118 290 130V236C290 250 110 250 110 236Z';
    sombra(200, 264, 130, 13); camino(p, VISTA[base][2]); con(200, 160, 0, .9, () => { c.translate(-200, -160); camino(p, VISTA[base][3]); c.save(); c.clip(new Path2D(p)); const x = mez(70, 330, u); camino(`M60 60H${x}Q${x + 18} 110 ${x - 6} 160T${x} 260H60Z`, b); camino(`M60 60H${x - 6}Q${x + 10} 110 ${x - 14} 160T${x - 8} 260H60Z`, a); for (let i = 0; i < 6; i++) linea([[96, 92 + i * 27], [max(100, x - 40), 88 + i * 27 + sin(i) * 5]], 4, 'rgba(255,255,255,.28)'); c.restore(); });
    con(mez(82, 318, u), 160 + sin(t * 5) * 42, .5, 1, () => { caja(-10, -44, 20, 92, 9, '#E6EAF1'); caja(2, -44, 8, 92, 4, '#B7BECC'); caja(-9, -122, 18, 82, 8, TINTA); elip(-6, 18, 9, 20, a); });
  },
  verter(t, { ing }) {
    const n = suave(t / 5); bol(200, 176, 118, () => { caja(60, 120, 280, 120, 0, mezcla(VISTA[ing[0]][2], '#C9B27A', .1)); esparcir(ing, 90, 200, 178, 104, 25, 10, { t: 9, mueve: .3 }); c.globalAlpha = .45 * (1 - n * .8); caja(60, 120, 280, 120, 0, '#A8DCF8'); c.globalAlpha = 1; });
    linea([[226, 66], [212, 100], [206, 172]], 10 + sin(t * 18), '#BFE6FB'); con(286, 62, -.75, 1, () => { caja(-46, -34, 92, 72, 18, '#F0486B'); camino('M-46-20L-70-32L-66-14L-46 4Z', '#F0486B'); c.strokeStyle = TINTA; c.lineWidth = 11; c.beginPath(); c.arc(50, 0, 26, -1.3, 1.3); c.stroke(); }); vapor(200, 140, t);
  },
  sazonar(t, { ing }) {
    sombra(200, 266, 160, 12); caja(40, 182, 320, 78, 18, MADERA2); caja(40, 174, 320, 78, 18, '#F0C48E'); const id = ing[0], s = solidos(ing); if (VISTA[id][1] === 'filete') for (const x of [136, 262]) trozo(id, x, 206, 21); else esparcir(s, 24, 200, 206, 120, 24, 13, { t });
    for (let i = 0; i < 40; i++) { const v = (t * .9 + azar(i)) % 1, x = 200 + sin(t * 1.3) * 56; c.globalAlpha = min(1, (1 - v) * 3); elip(x + (azar(i + 8) - .5) * 110 * v, 100 + v * 100, 1.9, 1.9, i % 3 ? '#fff' : i % 2 ? '#3B2947' : '#D9452B'); } c.globalAlpha = 1;
    con(200 + sin(t * 1.3) * 56, 66 + abs(sin(t * 8)) * 8, PI + sin(t * 8) * .12, 1, () => { caja(-21, -34, 42, 66, 11, '#fff'); caja(-21, -8, 42, 24, 0, '#F0486B'); caja(-18, -50, 36, 22, 9, TINTA); });
  },
  reposar(t, { ing }) {
    caja(66, 8, 268, 256, 24, '#DCE8F2'); caja(80, 22, 240, 232, 16, '#F4FAFF'); for (const y of [120, 206]) { caja(80, y, 240, 7, 3, '#BBD3E4'); } emoji('leche', 116, 92, 44); emoji('manzana', 280, 94, 40);
    const a = colorDe(ing) || [240, 230, 210]; caja(158, 134, 84, 74, 16, 'rgba(180,215,235,.6)'); c.save(); c.beginPath(); c.roundRect(163, 146, 74, 58, 12); c.clip(); caja(163, 146, 74, 60, 0, col(a)); esparcir(ing, 26, 200, 182, 34, 20, 8, { cae: false }); c.restore(); caja(154, 126, 92, 15, 6, TINTA); elip(292, 168, 25, 25, TINTA); elip(292, 168, 20, 20, '#fff'); linea([[292, 168], [292 + cos(t * 3) * 14, 168 + sin(t * 3) * 14]], 3.5, TINTA); linea([[292, 168], [292 + cos(t * .3) * 9, 168 + sin(t * .3) * 9]], 4, '#F0486B'); for (let i = 0; i < 10; i++) { const v = (t * .16 + azar(i)) % 1; c.globalAlpha = sin(v * PI) * .8; elip(90 + azar(i + 2) * 220, 30 + v * 200, 2.6, 2.6, '#9CCBE8'); } c.globalAlpha = 1;
  },
  servir(t, { ing }) {
    const x = ing.slice(0, 6), P = [[200, 150], [138, 134], [262, 138], [160, 196], [246, 198], [200, 104]]; sombra(200, 264, 150, 14); elip(200, 176, 172, 100, '#E4DCEB'); elip(200, 168, 172, 100, '#fff'); elip(200, 166, 128, 72, '#F4EFF7'); elip(200, 164, 124, 69, '#fff');
    x.forEach((id, i) => { const k = rebote((t - .3 - i * .35) * 1.7); if (t > .3 + i * .35) emoji(id, P[i][0], P[i][1] + 10 - (1 - k) * 190, 74 - i * 4, azar(i + 3) * .5 - .25); }); if (t > x.length * .35 + .6) { vapor(200, 90, t, .8); for (let i = 0; i < 7; i++) { const v = (t * .5 + i / 7) % 1, a = i * .9 + 3.6; c.globalAlpha = sin(v * PI); con(200 + cos(a) * 178, 140 + sin(a) * 104, t, .5 + v * .6, () => camino('M0-14L4-4L14 0L4 4L0 14L-4 4L-14 0L-4-4Z', '#FFB703')); } c.globalAlpha = 1; }
  },
};
export const ESCENAS = Object.keys(E);
export function dibujarCocina(ctx, w, h, t, paso, tono = '#FFB703') {
  c = ctx; const k = max(w / 400, h / 300); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, w, h); c.translate((w - 400 * k) / 2, (h - 300 * k) / 2); c.scale(k, k);
  fondo(tono); E[paso.escena](t, paso); c.setTransform(1, 0, 0, 1, 0, 0);
}
