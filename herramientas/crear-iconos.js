// Dibuja el ícono (manzana a medio llenar) y lo guarda como PNG, sin programas externos.
import { deflateSync, crc32 } from 'node:zlib';
import { writeFileSync } from 'node:fs';
const el = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
const cuerpo = (x, y, m = 0) => el(x, y, 40, 56, 21 - m, 25 - m) || el(x, y, 60, 56, 21 - m, 25 - m);
function color(x, y) {
  const a = x - 59, b = y - 23, u = (a * .8 - b * .6), v = (a * .6 + b * .8);
  if (el(u, v, 0, 0, 11, 5)) return [62, 155, 79];
  if (x > 48 && x < 52 && y > 21 && y < 38) return [23, 55, 43];
  if (cuerpo(x, y, 3)) return y > 53 + Math.sin(x / 6) * 2 ? [217, 43, 58] : [255, 255, 255];
  return cuerpo(x, y) ? [23, 55, 43] : [251, 227, 223];
}
function png(n) {
  const filas = Buffer.alloc(n * (n * 3 + 1)), S = 4;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const s = [0, 0, 0];
    for (let i = 0; i < S * S; i++) color((x + (i % S + .5) / S) / n * 100, (y + (Math.floor(i / S) + .5) / S) / n * 100).forEach((c, k) => s[k] += c);
    s.forEach((c, k) => filas[y * (n * 3 + 1) + 1 + x * 3 + k] = Math.round(c / (S * S)));
  }
  const trozo = (t, d) => { const c = Buffer.concat([Buffer.from(t), d]), l = Buffer.alloc(4), r = Buffer.alloc(4); l.writeUInt32BE(d.length); r.writeUInt32BE(crc32(c)); return Buffer.concat([l, c, r]); };
  const h = Buffer.alloc(13); h.writeUInt32BE(n, 0); h.writeUInt32BE(n, 4); h[8] = 8; h[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), trozo('IHDR', h), trozo('IDAT', deflateSync(filas)), trozo('IEND', Buffer.alloc(0))]);
}
for (const n of [180, 512]) writeFileSync(new URL(`../iconos/icono-${n}.png`, import.meta.url), png(n));
