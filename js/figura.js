// Mini videos: un entrenador en 3D dibujado por la app. No se descarga nada y funciona sin internet.
// Medidas en centímetros. x = hacia adelante, y = arriba, z = hacia un lado.
const { sin, cos, PI, hypot, atan2, max, min, abs, sqrt } = Math, G = PI / 180;
const mas = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const mez = (a, b, s) => Array.isArray(a) ? a.map((v, i) => mez(v, b[i], s)) : a + (b - a) * s;
const dist = (a, b) => hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const uni = v => { const l = hypot(...v) || 1; return v.map(x => x / l); };
const MUSLO = 43, CANILLA = 42, BRAZO = 29, ANTE = 27, TORSO = 50;

// Dobla rodilla o codo: dadas las puntas, encuentra la articulación hacia el lado "polo".
function doblar(a, b, l1, l2, polo) {
  let d = dist(a, b); const u = uni(mas(b, a, -1));
  if (d > l1 + l2 - .4) { b = mas(a, u, l1 + l2 - .4); d = l1 + l2 - .4; }
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = sqrt(max(0, l1 * l1 - x * x));
  const k = polo[0] * u[0] + polo[1] * u[1] + polo[2] * u[2], n = uni(mas(polo, u, -k));
  return [mas(mas(a, u, x), n, h), b];
}
const espejo = v => [v[0], v[1], -v[2]];
const lados = v => Array.isArray(v[0]) ? v : [v, espejo(v)];

// Pose corta -> todos los puntos del cuerpo.
function armar(p) {
  const i = p.inc * G, u = [sin(i), cos(i), 0], f = [cos(i), -sin(i), 0], pel = [p.pel[0], p.pel[1], 0], hom = mas(pel, u, TORSO);
  const pies = lados(p.pies), manos = lados(p.manos), rod = lados(p.rod || [1, .1, .15]), cod = lados(p.cod || [-1, -.4, .3]), ded = p.ded && lados(p.ded);
  const q = { u, f, pel, hom, pecho: mas(pel, u, 34), cuello: mas(hom, u, 7), cabeza: mas(mas(hom, u, 21), f, 2 + (p.mira || 0)), lado: [] };
  for (const s of [0, 1]) {
    const z = s ? -1 : 1, cad = mas(pel, [0, 0, 9 * z]), hm = mas(mas(mas(hom, u, -2 + (p.hombro || 0)), f, -(p.ret || 0)), [0, 0, 18 * z]);
    const [rodilla, tobillo] = doblar(cad, pies[s], MUSLO, CANILLA, rod[s]), [codo, mano] = doblar(hm, manos[s], BRAZO, ANTE, cod[s]);
    q.lado.push({ cad, rodilla, tobillo, dedos: ded ? ded[s] : mas(tobillo, [16, -5, 2 * z]), hom: hm, codo, mano });
  }
  return q;
}

/* ---------- Movimientos: s va de 0 (inicio) a 1 (final) ---------- */
const PARADO = [0, 91], PIE = [-3, 8, 13];
const hombroDe = (pel, inc) => [pel[0] + TORSO * sin(inc * G), pel[1] + TORSO * cos(inc * G)];
const caja = (c, t, col, rot = 0) => ({ tipo: 'caja', c, t, col, rot });
const MAQ = '#4A4458', TAPIZ = '#2E2839', MADERA = '#C98B4F';
const colchoneta = x => caja([x, -1, 0], [190, 2, 66], '#8F7BE8');
const barra = (y, disco = 21) => m => [{ tipo: 'barra', c: [(m[0][0] + m[1][0]) / 2, (m[0][1] + m[1][1]) / 2 + y, 0], disco }];
const mancuernas = (eje = 'z') => m => m.map(c => ({ tipo: 'mancuerna', c, eje }));
const pesaRusa = m => [{ tipo: 'pesa', c: mez(m[0], m[1], .5) }];

const sentadilla = (s, manos, extra = {}) => { const pel = mez([0, 91], [-27, 50], s), inc = mez(4, 36, s); return { pel, inc, pies: [-3, 8, 17], ded: [13, 3, 23], rod: [1, .1, .4], manos: manos(hombroDe(pel, inc), s, inc), ...extra }; };
const bisagra = (s, manos, prof = 74) => { const pel = mez([0, 91], [-22, 85], s), inc = mez(4, prof, s); return { pel, inc, pies: PIE, manos: manos(hombroDe(pel, inc), s) }; };
const tabla = (alto, mano, cod) => { // cuerpo recto apoyado en la punta de los pies
  const L = TORSO + MUSLO + CANILLA - 1, tx = -126, ty = 11, a = Math.asin((alto - ty) / L), pel = [tx + (MUSLO + CANILLA - 1) * cos(a), ty + (MUSLO + CANILLA - 1) * sin(a)];
  return { pel, inc: 90 - a / G, pies: [tx, ty, 8], ded: [tx + 3, 1, 8], rod: [0, -1, 0], manos: mano, cod, mira: 3 };
};
const remoUno = (s, soporte) => { const pel = [-12, 88], inc = 68, h = hombroDe(pel, inc); return { pel, inc, pies: [[-26, 8, 13], [12, 8, -13]], rod: [1, 0, .1], manos: [mez([h[0] + 3, h[1] - 53, 20], [h[0] - 26, h[1] - 14, 22], s), [48, soporte + 4, -16]], cod: [[-1, .9, .2], [-.4, -.3, -.8]] }; };
const acostado = (manos, y, pies, cod = [.5, -1, 1.1]) => ({ pel: [0, y], inc: -90, pies, rod: [0, 1, .2], manos, cod });
const lateral = s => { const a = mez(8, 86, s) * G; return { pel: PARADO, inc: 3, pies: PIE, manos: [9, 139 - 53 * cos(a), 18 + 53 * sin(a)], cod: [-.8, -.4, .1] }; };
const curl = (s, z = 20) => { const a = mez(8, 138, s) * G; return { pel: PARADO, inc: 1, pies: PIE, manos: [2 + 27 * sin(a), 110 - 27 * cos(a), z], cod: [-1, -.35, .15] }; };
const pressArriba = (pel, pies, s) => { const y = pel[1] + TORSO; return { pel, inc: 0, pies, manos: mez([9, y + 5, 36], [3, y + 53, 16], s), cod: [.25, -1, .7] }; };
const banco = [caja([-30, 42, 0], [118, 10, 30], TAPIZ), caja([-70, 18, 0], [8, 38, 26], MAQ), caja([12, 18, 0], [8, 38, 26], MAQ)];

// cam = giro de la cámara. foco = zonas que trabajan. t = segundos [ida, pausa, vuelta, pausa].
const M = {
  'sentadilla-barra': { cam: 52, foco: ['muslo', 'gluteo'], t: [1.8, .3, 1.2, .4], pose: s => sentadilla(s, (h, _, i) => [h[0] - 8 * cos(i * G), h[1] + 8 * sin(i * G) + 1, 34], { cod: [-.6, -1, .3] }), cosas: barra(0, 22) },
  prensa: { cam: 68, foco: ['muslo', 'gluteo'], t: [1.8, .3, 1.2, .3], pose: s => { const d = mez(82, 47, s), k = [.72 * d, 38 + .7 * d]; return { pel: [0, 40], inc: -48, pies: [k[0], k[1], 13], ded: [k[0] - 11, k[1] + 14, 15], rod: [-.6, 1, .35], manos: [6, 40, 25] }; },
    cosas: (m, s) => { const d = mez(82, 47, s) + 9; return [caja([-26, 56, 0], [70, 9, 40], TAPIZ, -42), caja([4, 30, 0], [34, 9, 40], TAPIZ), caja([-6, 13, 0], [70, 24, 34], MAQ), caja([.72 * d, 43 + .7 * d, 0], [8, 48, 54], MAQ, 45)]; } },
  goblet: { cam: 52, foco: ['muslo', 'gluteo'], t: [1.8, .3, 1.2, .3], pose: s => sentadilla(s, h => [h[0] + 19, h[1] - 14, 5], { cod: [.2, -1, .4] }), cosas: m => [{ tipo: 'mancuerna', c: mas(mez(m[0], m[1], .5), [2, -4, 0]), eje: 'y', g: 1.25 }] },
  'goblet-kb': { cam: 52, foco: ['muslo', 'gluteo'], t: [1.8, .3, 1.2, .3], pose: s => sentadilla(s, h => [h[0] + 19, h[1] - 12, 6], { cod: [.2, -1, .4] }), cosas: pesaRusa },
  sentadilla: { cam: 52, foco: ['muslo', 'gluteo'], t: [3, 1, 1.2, .3], pose: s => sentadilla(s, (h, k) => mez([h[0] + 6, h[1] - 53, 22], [h[0] + 48, h[1] - 12, 12], k)) },
  'bulgara-man': { inv: 1, cam: 66, foco: ['muslo', 'gluteo'], t: [1.8, .2, 1.2, .3], pose: s => { const pel = mez([-2, 88], [-14, 57], s), inc = mez(6, 18, s), h = hombroDe(pel, inc); return { pel, inc, pies: [[16, 8, 10], [-62, 52, -10]], ded: [[32, 3, 11], [-76, 50, -10]], rod: [[1, 0, .1], [.5, -1, 0]], manos: [h[0] + 2, h[1] - 53, 25] }; }, cosas: m => [...mancuernas('x')(m), caja([-72, 42, 0], [38, 6, 42], MADERA), caja([-86, 20, 0], [5, 40, 38], MADERA), caja([-58, 20, 0], [5, 40, 38], MADERA)] },
  extension: { cam: 60, foco: ['muslo'], t: [1.1, .5, 1.9, .3], pose: s => { const a = mez(4, 80, s) * G; return { pel: [0, 58], inc: -8, pies: [42 + 41 * sin(a), 59 - 41 * cos(a), 11], rod: [.1, 1, 0], manos: [2, 54, 26] }; }, cosas: (m, s) => { const a = mez(4, 80, s) * G; return [caja([12, 47, 0], [56, 9, 42], TAPIZ), caja([-19, 82, 0], [9, 62, 40], TAPIZ, 8), caja([4, 21, 0], [16, 42, 30], MAQ), { tipo: 'rodillo', c: [47 + 36 * sin(a), 60 - 36 * cos(a), 0] }]; } },
  zancada: { inv: 1, cam: 66, foco: ['muslo', 'gluteo'], t: [1.6, .2, 1.3, .4], alterna: 1, pose: s => { const pel = mez([0, 91], [-28, 55], s), h = hombroDe(pel, 6), y = 8 + 10 * sin(PI * min(1, s * 1.3)) * (s < .77 ? 1 : 0) + 6 * s; return { pel, inc: 6, pies: [[0, 8, 10], [mez(-3, -70, s), y, -10]], ded: [[16, 3, 11], [mez(13, -58, s), 2 + (y - 8) * .3, -11]], rod: [[1, 0, .1], [1, -.6, 0]], manos: [pel[0] + 9, pel[1] + 6, 24], cod: [-1, 0, 1] }; } },
  'rumano-barra': { cam: 62, foco: ['isquio', 'gluteo'], t: [2, .3, 1.2, .4], pose: s => bisagra(s, h => mez([13, 88, 21], [13, 50, 21], s)), cosas: barra(0, 21) },
  'rumano-man': { cam: 62, foco: ['isquio', 'gluteo'], t: [2, .3, 1.2, .4], pose: s => bisagra(s, h => mez([13, 88, 19], [13, 50, 19], s)), cosas: mancuernas('z') },
  'curl-femoral': { cam: 66, foco: ['isquio'], t: [1.1, .4, 1.8, .3], pose: s => { const a = mez(3, 112, s) * G; return { pel: [0, 66], inc: 90, pies: [-42 - 41 * cos(a), 64 + 41 * sin(a), 10], ded: [-42 - 41 * cos(a) - 12 * sin(a) - 6 * cos(a), 64 + 41 * sin(a) - 12 * cos(a), 10], rod: [0, -1, 0], manos: [62, 38, 20], cod: [0, -.3, 1], mira: 4 }; }, cosas: (m, s) => { const a = mez(3, 112, s) * G; return [caja([12, 50, 0], [118, 10, 42], TAPIZ), caja([-24, 22, 0], [9, 46, 30], MAQ), caja([46, 22, 0], [9, 46, 30], MAQ), { tipo: 'rodillo', c: [-42 - 36 * cos(a) - 8 * sin(a), 64 + 36 * sin(a) + 8 * cos(a), 0] }]; } },
  swing: { cam: 64, foco: ['gluteo', 'isquio'], t: [.65, .1, .75, .1], pose: s => { const pel = mez([-20, 82], [0, 91], s), inc = mez(58, 2, s), h = hombroDe(pel, inc), a = mez(-38, 82, s) * G; return { pel, inc, pies: [-3, 8, 19], manos: [h[0] + 53 * sin(a), h[1] - 53 * cos(a), 4], cod: [0, -1, .6] }; }, cosas: (m, s) => { const a = mez(-38, 82, s) * G; return [{ tipo: 'pesa', c: mez(m[0], m[1], .5), dir: [sin(a), -cos(a), 0] }]; } },
  puente: { inv: 1, cam: 62, foco: ['gluteo', 'isquio'], t: [1.1, 1, 1.4, .2], pose: s => { const y = mez(12, 40, s), a = Math.asin((y - 12) / TORSO) / G; return { pel: [0, y], inc: -90 - a, pies: [[36, 8, 10], [74, y + mez(26, 32, s), -10]], ded: [[52, 3, 10], [78, y + mez(42, 48, s), -10]], rod: [0, 1, .05], manos: [2, 4, 30], cod: [0, -.2, 1] }; }, cosas: () => [colchoneta(0)] },
  'press-banca': { cam: 38, foco: ['pecho', 'triceps', 'hombro'], t: [1.6, .2, 1.1, .4], pose: s => acostado(mez([-49, 108, 32], [-36, 73, 34], s), 58, [44, 8, 24]), cosas: m => [...banco, ...barra(0, 21)(m)] },
  'press-inclinado': { cam: 48, foco: ['pecho', 'hombro'], t: [1.6, .2, 1.1, .4], pose: s => ({ pel: [0, 54], inc: -52, pies: [42, 8, 22], rod: [0, 1, .2], manos: mez([-33, 134, 14], [-19, 98, 36], s), cod: [.4, -1, 1] }), cosas: m => [caja([-24, 66, 0], [78, 9, 32], TAPIZ, -38), caja([6, 43, 0], [32, 9, 32], TAPIZ), caja([-22, 20, 0], [8, 42, 26], MAQ), caja([8, 20, 0], [8, 38, 26], MAQ), ...mancuernas('z')(m)] },
  'press-man-banco': { cam: 42, foco: ['pecho', 'triceps', 'hombro'], t: [1.6, .2, 1.1, .4], pose: s => acostado(mez([-46, 108, 15], [-38, 74, 38], s), 58, [44, 8, 24]), cosas: m => [...banco, ...mancuernas('z')(m)] },
  'press-suelo': { cam: 44, foco: ['pecho', 'triceps'], t: [1.6, .3, 1.1, .4], pose: s => acostado(mez([-46, 65, 15], [-36, 36, 38], s), 13, [40, 8, 13]), cosas: m => [colchoneta(-14), ...mancuernas('z')(m)] },
  flexiones: { cam: 58, foco: ['pecho', 'triceps', 'hombro'], t: [1.6, .2, 1.1, .3], pose: s => tabla(mez(55, 17, s), [4, 4, 28], [-.9, .4, .9]) },
  'press-hombro-maq': { cam: 36, foco: ['hombro', 'triceps'], t: [1.2, .3, 1.7, .3], pose: s => pressArriba([0, 58], [42, 8, 17], s), cosas: m => [caja([4, 46, 0], [44, 9, 34], TAPIZ), caja([-17, 82, 0], [9, 64, 34], TAPIZ, 4), caja([2, 21, 0], [12, 42, 26], MAQ), ...mancuernas('z')(m)] },
  'press-hombro': { cam: 36, foco: ['hombro', 'triceps'], t: [1.2, .3, 1.7, .3], pose: s => pressArriba(PARADO, PIE, s), cosas: mancuernas('z') },
  'press-kb': { inv: 1, cam: 40, foco: ['hombro', 'triceps'], t: [1.2, .3, 1.7, .3], pose: s => { const p = pressArriba(PARADO, PIE, s); return { ...p, manos: [p.manos, [4, 88, -26]], cod: [[.25, -1, .7], [-1, 0, -.4]] }; }, cosas: m => [{ tipo: 'pesa', c: m[0], dir: [-.5, -.6, .3] }] },
  pica: { cam: 62, foco: ['hombro', 'triceps'], t: [1.6, .2, 1.1, .3], pose: s => { const pel = mez([-42, 89], [-33, 76], s), inc = mez(134, 142, s); return { pel, inc, pies: [-82, 13, 9], ded: [-74, 2, 9], rod: [1, .3, 0], manos: [6, 4, 25], cod: [-.6, .5, .8] }; } },
  'remo-polea': { cam: 56, foco: ['espalda', 'biceps'], t: [1.1, .5, 1.8, .2], pose: s => ({ pel: [0, 44], inc: mez(8, -4, s), pies: [66, 44, 14], ded: [68, 60, 14], rod: [0, 1, .15], manos: mez([57, 76, 8], [15, 68, 9], s), cod: [-1, -.35, .35] }), cosas: m => [caja([4, 32, 0], [62, 9, 32], TAPIZ), caja([4, 14, 0], [50, 27, 20], MAQ), caja([78, 48, 0], [6, 44, 48], MAQ), caja([128, 68, 0], [14, 138, 34], MAQ), { tipo: 'cable', a: [121, 62, 0], b: mez(m[0], m[1], .5) }, { tipo: 'palo', a: m[0], b: m[1] }] },
  'remo-pecho': { cam: 50, foco: ['espalda', 'biceps'], t: [1.1, .5, 1.8, .2], pose: s => { const pel = [0, 74], h = hombroDe(pel, 52); return { pel, inc: 52, pies: [-44, 9, 15], ded: [-32, 2, 17], manos: mez([h[0] + 6, h[1] - 52, 22], [h[0] - 20, h[1] - 20, 28], s), cod: [-.8, .5, .7], mira: 3 }; }, cosas: m => [caja([28, 78, 0], [70, 9, 26], TAPIZ, 38), caja([42, 42, 0], [8, 82, 18], MAQ), caja([20, 3, 0], [70, 6, 34], MAQ), ...mancuernas('x')(m)] },
  'remo-man': { inv: 1, cam: 62, foco: ['espalda', 'biceps'], t: [1.1, .5, 1.8, .2], pose: s => remoUno(s, 52), cosas: m => [caja([60, 47, -10], [64, 10, 30], TAPIZ), caja([40, 21, -10], [8, 42, 24], MAQ), caja([82, 21, -10], [8, 42, 24], MAQ), { tipo: 'mancuerna', c: m[0], eje: 'x' }] },
  'remo-kb': { inv: 1, cam: 62, foco: ['espalda', 'biceps'], t: [1.1, .5, 1.8, .2], pose: s => remoUno(s, 48), cosas: m => [caja([62, 46, -10], [40, 6, 42], MADERA), caja([47, 22, -10], [5, 44, 38], MADERA), caja([77, 22, -10], [5, 44, 38], MADERA), { tipo: 'pesa', c: m[0] }] },
  'remo-banda': { cam: 56, foco: ['espalda', 'biceps'], t: [1.1, .6, 1.8, .2], pose: s => ({ pel: [0, 13], inc: mez(4, -5, s), pies: [80, 11, 10], ded: [84, 27, 11], rod: [0, 1, 0], manos: mez([52, 36, 11], [12, 34, 20], s), cod: [-1, 0, .4] }), cosas: m => [colchoneta(36), ...m.map(b => ({ tipo: 'banda', a: [87, 18, b[2] > 0 ? 10 : -10], b })), { tipo: 'banda', a: [87, 18, 10], b: [87, 18, -10] }] },
  'remo-mochila': { cam: 60, foco: ['espalda', 'biceps'], t: [1.1, .5, 1.8, .2], pose: s => { const pel = [-16, 86], h = hombroDe(pel, 58); return { pel, inc: 58, pies: PIE, manos: mez([h[0] + 4, h[1] - 52, 9], [h[0] - 14, h[1] - 25, 12], s), cod: [-1, .5, .6] }; }, cosas: m => [{ tipo: 'mochila', c: mas(mez(m[0], m[1], .5), [0, -20, 0]) }] },
  jalon: { cam: 142, foco: ['espalda', 'biceps'], t: [1.1, .4, 1.9, .2], pose: s => ({ pel: [0, 54], inc: mez(-4, -14, s), pies: [40, 8, 16], manos: mez([11, 150, 38], [9, 103, 36], s), cod: [-.3, -1, .6] }), cosas: m => [caja([4, 42, 0], [40, 9, 36], TAPIZ), caja([2, 19, 0], [12, 38, 24], MAQ), caja([28, 66, 0], [12, 10, 46], TAPIZ), caja([62, 104, 0], [10, 208, 22], MAQ), caja([36, 207, 0], [62, 8, 14], MAQ), { tipo: 'cable', a: [10, 204, 0], b: mez(m[0], m[1], .5) }, { tipo: 'palo', a: mas(m[0], [0, 0, 12]), b: mas(m[1], [0, 0, -12]) }] },
  dominadas: { cam: 146, foco: ['espalda', 'biceps'], t: [1.3, .3, 2, .3], pose: s => { const y = mez(104, 141, s), x = mez(-2, -10, s); return { pel: [x, y], inc: mez(0, -6, s), pies: [x - 26, y - 74, 9], ded: [x - 38, y - 86, 9], rod: [1, .2, .1], manos: [6, 207, 32], cod: [-.2, -1, .5] }; }, cosas: () => [{ tipo: 'palo', a: [6, 208, 62], b: [6, 208, -62], g: 4 }, caja([6, 104, 64], [8, 212, 7], MAQ), caja([6, 104, -64], [8, 212, 7], MAQ)] },
  'jalon-banda': { cam: 138, foco: ['espalda', 'biceps'], t: [1.1, .5, 1.8, .2], pose: s => ({ pel: PARADO, inc: 5, pies: PIE, manos: mez([30, 182, 14], [16, 120, 32], s), cod: [-.4, -1, .5] }), cosas: m => m.map(b => ({ tipo: 'banda', a: [44, 218, b[2] > 0 ? 4 : -4], b })) },
  pullover: { cam: 60, foco: ['espalda', 'pecho'], t: [1.8, .3, 1.3, .2], pose: s => { const a = mez(-4, 76, s) * G; return acostado([-48 - 50 * sin(a), 14 + 50 * cos(a), 5], 13, [40, 8, 13], [.6, .2, .8]); }, cosas: (m, s) => { const a = mez(-4, 76, s) * G; return [colchoneta(-24), { tipo: 'mancuerna', c: mas(mez(m[0], m[1], .5), [-7 * sin(a), 7 * cos(a), 0]), eje: 'y', g: 1.2 }]; } },
  superman: { cam: 58, foco: ['espalda', 'gluteo'], t: [1.2, .7, 1.5, .3], pose: s => { const e = min(1, s * 2.2), k = max(0, (s - .3) / .7), inc = 90 - 17 * e, h = hombroDe([0, 12], inc); return { pel: [0, 12], inc, pies: [-83, 11 + 8 * e, 10], ded: [-98, 6 + 10 * e, 10], rod: [0, -1, 0], manos: mez([h[0] + 52, h[1] + 1, 17], [h[0] - 6, h[1] - 1, 42], k), cod: [-1, 0, .9], mira: 2 }; }, cosas: () => [colchoneta(-10)] },
  laterales: { cam: 14, foco: ['hombro'], t: [1.2, .3, 1.8, .3], pose: lateral, cosas: mancuernas('x') },
  'laterales-banda': { cam: 14, foco: ['hombro'], t: [1.2, .3, 1.8, .3], pose: lateral, cosas: m => m.map(b => ({ tipo: 'banda', a: [2, 2, b[2] > 0 ? 14 : -14], b })) },
  'laterales-botella': { cam: 14, foco: ['hombro'], t: [1.2, .3, 1.8, .3], pose: lateral, cosas: m => m.map(c => ({ tipo: 'botella', c })) },
  curl: { cam: 40, foco: ['biceps'], t: [1.1, .3, 2, .2], pose: s => curl(s), cosas: mancuernas('z') },
  'curl-banda': { cam: 40, foco: ['biceps'], t: [1.1, .3, 2, .2], pose: s => curl(s), cosas: m => m.map(b => ({ tipo: 'banda', a: [2, 2, b[2] > 0 ? 14 : -14], b })) },
  'curl-mochila': { cam: 50, foco: ['biceps'], t: [1.1, .3, 2, .2], pose: s => curl(s, 7), cosas: m => [{ tipo: 'mochila', c: mas(mez(m[0], m[1], .5), [4, -20, 0]) }] },
  'triceps-polea': { cam: 54, foco: ['triceps'], t: [1.1, .4, 1.8, .2], pose: s => { const a = mez(112, 14, s) * G; return { pel: PARADO, inc: 8, pies: PIE, manos: [9 + 27 * sin(a), 110 - 27 * cos(a), 11], cod: [-1, -.2, .3] }; }, cosas: m => [caja([66, 104, 0], [10, 208, 26], MAQ), caja([48, 207, 0], [40, 8, 14], MAQ), { tipo: 'cable', a: [36, 203, 0], b: mez(m[0], m[1], .5) }, { tipo: 'palo', a: mas(m[0], [0, 0, 6]), b: mas(m[1], [0, 0, -6]) }] },
  'triceps-man': { cam: 56, foco: ['triceps'], t: [1.8, .3, 1.2, .3], pose: s => { const a = mez(4, 128, s) * G; return { pel: PARADO, inc: 0, pies: PIE, manos: [6 - 27 * sin(a), 167 + 27 * cos(a), 5], cod: [1, .75, .35] }; }, cosas: (m, s) => { const a = mez(4, 128, s) * G; return [{ tipo: 'mancuerna', c: mas(mez(m[0], m[1], .5), [-7 * sin(a), 7 * cos(a), 0]), eje: 'y', g: 1.15 }]; } },
  diamante: { cam: 58, foco: ['triceps', 'pecho'], t: [1.6, .2, 1.1, .3], pose: s => tabla(mez(55, 19, s), [2, 4, 6], [-1, .3, .6]) },
  'gemelos-man': { cam: 62, foco: ['gemelo'], t: [1, 1, 1.6, .2], pose: s => { const y = 14 * s; return { pel: [4 * s, 91 + y], inc: 1, pies: [-3 + 4 * s, 8 + y, 11], ded: [13, 3, 13], manos: [4 * s + 2, 87 + y, 25] }; }, cosas: mancuernas('x') },
  gemelos: { inv: 1, cam: 62, foco: ['gemelo'], t: [1, 1, 1.8, .2], pose: s => { const y = mez(14, 36, s); return { pel: [2, 85 + y], inc: 4, pies: [[-2, 2 + y, 6], [-28, 34 + y, -10]], ded: [[14, 18, 7], [-36, 20 + y, -10]], rod: [1, 0, .1], manos: [[44, 118 + y, 16], [2, 80 + y, -26]], cod: [[0, -1, .3], [-1, 0, -.3]] }; }, cosas: () => [caja([24, 7.5, 0], [44, 15, 62], MADERA), caja([54, 80, 0], [6, 160, 78], '#D9D2EC')] },
  plancha: { cam: 60, foco: ['abdomen', 'gluteo'], t: [2, 0, 2, 0], fija: true, pose: s => tabla(33 + s * 1.2, [34, 4, 13], [-.3, -1, .1]), cosas: () => [colchoneta(-46)] },
  bicho: { inv: 1, cam: 50, foco: ['abdomen'], t: [1.6, .4, 1.4, .3], alterna: 1, pose: s => ({ pel: [0, 13], inc: -90, pies: [mez([42, 56, 10], [80, 20, 10], s), [42, 56, -10]], ded: [mez([46, 71, 10], [86, 35, 10], s), [46, 71, -10]], rod: [0, 1, 0], manos: [[-46, 66, 17], mez([-46, 66, -17], [-98, 26, -18], s)], cod: [.3, 0, 1], mira: 1 }), cosas: () => [colchoneta(-14)] },
  caminar: { cam: 62, foco: ['muslo', 'gemelo'], ciclo: 1.15, pose: s => { const pie = f => { const a = f * 2 * PI, l = max(0, sin(a)); return [[-30 * cos(a), 8 + 15 * l, 0], a]; }, h = 141; const P = [pie(s), pie(s + .5)].map(([p], i) => [p[0], p[1], i ? -9 : 9]); const br = f => [27 * sin(f * 2 * PI - PI / 2) + 8, 96 + 8 * abs(sin(f * 2 * PI)), 0]; const [b1, b2] = [br(s + .5), br(s)]; return { pel: [0, 88 + 1.5 * cos(s * 4 * PI)], inc: 6, pies: P, rod: [1, 0, .05], manos: [[-b1[0] + 14, b1[1], 23], [-b2[0] + 14, b2[1], -23]], cod: [-1, -.3, .2] }; } },
  'sentadilla-banda': { cam: 52, foco: ['muslo', 'gluteo'], t: [1.8, .3, 1.2, .3], pose: s => sentadilla(s, h => [h[0] + 12, h[1] - 2, 21], { cod: [-.1, -1, .4] }), cosas: m => m.map(b => ({ tipo: 'banda', a: [2, 2, b[2] > 0 ? 18 : -18], b })) },
  'zancada-man': { inv: 1, cam: 66, foco: ['muslo', 'gluteo'], t: [1.6, .2, 1.3, .4], alterna: 1, pose: s => { const p = M.zancada.pose(s), h = hombroDe(p.pel, 6); return { ...p, manos: [h[0] + 2, h[1] - 54, 25], cod: [-1, -.4, .3] }; }, cosas: mancuernas('x') },
  'peso-muerto': { cam: 62, foco: ['gluteo', 'isquio', 'espalda'], t: [2, .3, 1.4, .5], pose: s => ({ pel: mez([0, 91], [-31, 56], s), inc: mez(3, 63, s), pies: [-3, 8, 12], rod: [1, .1, .1], manos: mez([10, 84, 22], [13, 24.5, 22], s) }), cosas: barra(0, 22) },
  'puente-barra': { cam: 62, foco: ['gluteo', 'isquio'], t: [1.1, 1, 1.4, .2], pose: s => { const y = mez(13, 41, s), a = Math.asin((y - 13) / TORSO) / G; return { pel: [0, y], inc: -90 - a, pies: [38, 8, 13], ded: [54, 3, 14], rod: [0, 1, .1], manos: [-1, y + 12, 27], cod: [-.3, -.4, 1] }; }, cosas: m => [colchoneta(-10), { tipo: 'barra', c: [1, m[0][1] + 1, 0], disco: 20 }] },
  'rumano-banda': { cam: 62, foco: ['isquio', 'gluteo'], t: [2, .3, 1.2, .4], pose: s => bisagra(s, () => mez([12, 88, 17], [12, 50, 17], s)), cosas: m => m.map(b => ({ tipo: 'banda', a: [3, 2, b[2] > 0 ? 13 : -13], b })) },
  'press-maq': { ret: 3, cam: 56, foco: ['pecho', 'triceps', 'hombro'], t: [1.1, .3, 1.8, .3], pose: s => ({ pel: [0, 54], inc: -6, pies: [42, 8, 18], rod: [0, 1, .2], manos: mez([20, 88, 31], [47, 92, 21], s), cod: [-.6, -.7, .9] }), cosas: m => [caja([5, 45, 0], [42, 9, 36], TAPIZ), caja([-20, 82, 0], [9, 66, 34], TAPIZ, -6), caja([2, 21, 0], [12, 42, 26], MAQ), caja([-40, 90, 0], [10, 180, 30], MAQ), ...m.flatMap(b => [{ tipo: 'palo', a: mas(b, [0, 9, 0]), b: mas(b, [0, -9, 0]), g: 4 }, { tipo: 'palo', a: mas(b, [0, 9, 0]), b: [-34, 168, b[2] > 0 ? 24 : -24], g: 3 }])] },
  'press-banda': { ret: 3, cam: 56, foco: ['pecho', 'triceps', 'hombro'], t: [1.1, .3, 1.8, .3], pose: s => ({ pel: PARADO, inc: 5, pies: [[12, 8, 11], [-22, 8, -12]], manos: mez([26, 124, 29], [57, 130, 13], s), cod: [-.5, -.5, 1] }), cosas: m => [...m.map(b => ({ tipo: 'banda', a: [-9, 126, b[2] > 0 ? 20 : -20], b })), { tipo: 'banda', a: [-9, 126, 20], b: [-9, 126, -20] }] },
  'press-militar': { cam: 40, foco: ['hombro', 'triceps'], t: [1.2, .3, 1.7, .3], pose: s => ({ pel: PARADO, inc: mez(-3, 0, s), pies: PIE, manos: mez([15, 143, 25], [3, 194, 25], s).map((v, i) => i ? v : v + 5 * sin(PI * s)), cod: [.35, -1, .35] }), cosas: barra(0, 17) },
  'press-hombro-banda': { cam: 36, foco: ['hombro', 'triceps'], t: [1.2, .3, 1.7, .3], pose: s => pressArriba(PARADO, PIE, s), cosas: m => m.map(b => ({ tipo: 'banda', a: [0, 2, b[2] > 0 ? 14 : -14], b })) },
  'remo-barra': { esc: 'junta', cam: 60, foco: ['espalda', 'biceps'], t: [1.1, .5, 1.8, .2], pose: s => { const pel = [-20, 85], h = hombroDe(pel, 60); return { pel, inc: 60, pies: PIE, manos: mez([h[0] + 2, h[1] - 52, 25], [h[0] - 20, h[1] - 24, 25], s), cod: [-1, .5, .5] }; }, cosas: barra(0, 18) },
  'curl-barra': { cam: 42, foco: ['biceps'], t: [1.1, .3, 2, .2], pose: s => curl(s, 21), cosas: barra(0, 13) },
  'curl-polea': { cam: 56, foco: ['biceps'], t: [1.1, .3, 2, .2], pose: s => curl(s, 14), cosas: m => [caja([82, 104, 0], [10, 208, 26], MAQ), caja([76, 8, 0], [14, 10, 18], MAQ), { tipo: 'cable', a: [69, 9, 0], b: mez(m[0], m[1], .5) }, { tipo: 'palo', a: mas(m[0], [0, 0, 6]), b: mas(m[1], [0, 0, -6]) }] },
  'triceps-banda': { cam: 60, foco: ['triceps'], t: [1.2, .3, 1.9, .3], pose: s => { const a = mez(124, 6, s) * G; return { pel: PARADO, inc: 0, pies: [[8, 8, 11], [-20, 8, -11]], manos: [6 - 27 * sin(a), 167 + 27 * cos(a), 5], cod: [1, .75, .35] }; }, cosas: m => m.map(b => ({ tipo: 'banda', a: [-22, 2, b[2] > 0 ? 4 : -9], b })) },
  'aperturas-maq': { ret: 3, cam: 34, foco: ['pecho'], t: [1.1, .5, 1.9, .3], pose: s => { const a = mez(4, 78, s) * G; return { pel: [0, 54], inc: -4, pies: [42, 8, 18], rod: [0, 1, .2], manos: [-2 + 50 * sin(a), 100, 18 + 50 * cos(a) - 12 * s], cod: [-.6, -.7, .5] }; }, cosas: m => [caja([4, 45, 0], [42, 9, 34], TAPIZ), caja([-18, 82, 0], [9, 66, 32], TAPIZ, -4), caja([2, 21, 0], [12, 42, 26], MAQ), caja([-36, 92, 0], [10, 184, 34], MAQ), ...m.flatMap(b => [{ tipo: 'palo', a: mas(b, [0, 12, 0]), b: mas(b, [0, -14, 0]), g: 5 }, { tipo: 'palo', a: mas(b, [0, 12, 0]), b: [-30, 172, b[2] > 0 ? 14 : -14], g: 3 }])] },
  'aperturas-man': { cam: 40, foco: ['pecho'], t: [1.8, .3, 1.3, .3], pose: s => { const a = mez(4, 76, s) * G; return acostado([-46, 13 + 52 * cos(a), 18 + 48 * sin(a) - 10 * (1 - s)], 13, [40, 8, 13], [.5, -1, .8]); }, cosas: m => [colchoneta(-14), ...mancuernas('x')(m)] },
  'face-pull': { esc: 'junta', cam: 52, foco: ['hombro', 'espalda'], t: [1.1, .5, 1.8, .2], pose: s => ({ pel: PARADO, inc: -3, pies: [[12, 8, 11], [-20, 8, -12]], manos: mez([51, 146, 6], [13, 158, 27], s), cod: [-.6, .15, 1] }), cosas: m => [caja([112, 104, 0], [10, 208, 26], MAQ), { tipo: 'cable', a: [106, 158, 0], b: mas(mez(m[0], m[1], .5), [12, 0, 0]) }, ...m.map(b => ({ tipo: 'cable', a: mas(mez(m[0], m[1], .5), [12, 0, 0]), b }))] },
  'face-pull-banda': { esc: 'junta', cam: 52, foco: ['hombro', 'espalda'], t: [1.1, .5, 1.8, .2], pose: s => M['face-pull'].pose(s), cosas: m => [caja([104, 104, 0], [10, 208, 44], '#D9D2EC'), ...m.map(b => ({ tipo: 'banda', a: [98, 156, b[2] > 0 ? 2 : -2], b }))] },
  pajaros: { cam: 26, foco: ['hombro', 'espalda'], t: [1.2, .4, 1.8, .3], pose: s => { const pel = [-20, 85], h = hombroDe(pel, 68), a = mez(6, 82, s) * G; return { pel, inc: 68, pies: PIE, manos: [h[0] + 3, h[1] - 53 * cos(a), 18 + 53 * sin(a)], cod: [-.6, .5, .1], mira: 2 }; }, cosas: mancuernas('x') },
  crunch: { cam: 60, foco: ['abdomen'], t: [1.2, .5, 1.6, .2], pose: s => { const inc = -90 + 30 * s, h = hombroDe([0, 12], inc); return { pel: [0, 12], inc, pies: [40, 8, 12], rod: [0, 1, .1], manos: [h[0] + 19, h[1] + 13, 4], cod: [.2, -.2, 1], mira: 1 }; }, cosas: () => [colchoneta(-14)] },
  'elevacion-piernas': { cam: 62, foco: ['abdomen'], t: [2.2, .3, 1.4, .3], pose: s => { const a = mez(84, 14, s) * G; return { pel: [0, 12], inc: -90, pies: [82 * cos(a), 13 + 82 * sin(a), 7], ded: [82 * cos(a) + 13 * cos(a + .6), 13 + 82 * sin(a) + 13 * sin(a + .6), 8], rod: [-.4, 1, 0], manos: [2, 4, 26], cod: [0, -.2, 1] }; }, cosas: () => [colchoneta(-10)] },
};
// Cómo se mueven los omóplatos: primero bajan o se juntan, y recién ahí trabajan los brazos.
for (const id of ['jalon', 'jalon-banda', 'dominadas']) M[id].esc = 'baja';
for (const id of ['remo-polea', 'remo-pecho', 'remo-man', 'remo-kb', 'remo-banda', 'remo-mochila']) M[id].esc = 'junta';
for (const id of ['press-banca', 'press-inclinado', 'press-man-banco']) M[id].ret = 3;

const mover = (v, d) => Array.isArray(v[0]) ? v.map(x => mas(x, d)) : mas(v, d), suavizar = x => x * x * (3 - 2 * x);
// Pose final de un ejercicio. prep: solo los hombros (0 a 1), para enseñar esa parte. mal: error que se quiere mostrar.
export function poseDe(id, s, { prep = null, mal = '' } = {}) {
  const m = M[id]; if (mal === 'corto') s *= .4;
  let k = 1, s2 = s;
  if (m.esc) { k = prep ?? min(1, s / .22); s2 = prep === null ? max(0, (s - .22) / .78) : 0; k = suavizar(k); if (mal === 'hombros') k = 0; }
  const p = { ...m.pose(s2) }, f = [cos(p.inc * G), -sin(p.inc * G), 0]; p.s = s2; if (m.ret) p.ret = m.ret;
  if (m.esc === 'baja') { p.hombro = mez(6, -2, k); if (id === 'dominadas') { const d = [0, -6 * (1 - k), 0]; p.pel = [p.pel[0], p.pel[1] + d[1]]; p.pies = mover(p.pies, d); p.ded = mover(p.ded, d); } else p.manos = mover(p.manos, [0, 6 * (1 - k) * (1 - s2), 0]); }
  if (m.esc === 'junta') { p.ret = mez(-5, 4, k); p.manos = mover(p.manos, f.map(x => x * 5 * (1 - k) * (1 - s2))); }
  if (!m.esc && prep !== null) { const q = suavizar(prep); p.ret = mez(-3, 3, q); p.hombro = mez(4, -1, q); }
  if (mal === 'hombros' && !m.esc) p.hombro = 8 * s;
  if (mal === 'hombros' && m.esc) { p.hombro = 8; }
  if (mal === 'atras') p.inc -= 24 * s; if (mal === 'adelante') p.inc += 24 * s;
  if (mal === 'rodillas') { p.rod = [1, .1, -.75]; }
  if (mal === 'cadera') { const h = hombroDe(p.pel, p.inc), y = p.pel[1] - 11; p.pel = [p.pel[0], y]; p.inc = 90 - Math.asin(max(-1, min(1, (h[1] - y) / TORSO))) / G; }
  if (mal === 'abiertos') p.cod = [.1, .1, 1.6];
  if (mal === 'codos') { p.manos = mover(p.manos, [15 * s, 8 * s, 0]); }
  if (mal === 'cuello') p.mira = 11; if (mal === 'lumbar') p.inc += (p.inc < -45 ? 16 : -16) * s;
  return p;
}
export const ERRORES = ['hombros', 'corto', 'atras', 'adelante', 'rodillas', 'cadera', 'abiertos', 'codos', 'cuello', 'lumbar', 'rapido'];
export const tieneVideo = id => id in M;
export const VIDEOS = M;
export const ZONAS = { muslo: 'Muslos', gluteo: 'Glúteos', isquio: 'Parte trasera del muslo', pecho: 'Pecho', espalda: 'Espalda', hombro: 'Hombros', biceps: 'Bíceps', triceps: 'Tríceps', gemelo: 'Pantorrillas', abdomen: 'Abdomen' };

const suave = x => x * x * (3 - 2 * x);
export function avanceEn(m, t) { // segundos -> posición del movimiento
  if (m.ciclo) return [t / m.ciclo % 1, Math.floor(t / m.ciclo)];
  const [a, b, c, d] = m.t, total = a + b + c + d, r = Math.floor(t / total), x = t - r * total;
  return [x < a ? suave(x / a) : x < a + b ? 1 : x < a + b + c ? 1 - suave((x - a - b) / c) : 0, r];
}
export const duracion = m => m.ciclo || m.t.reduce((a, b) => a + b);
export const cuerpoEn = (id, s, mod) => armar(poseDe(id, s, mod));

/* ---------- Dibujo ---------- */
const aclarar = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => max(0, min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
const PIEL = '#D99A6C', PELO = '#2B1B18', SHORT = '#2A2140', ZAPA = '#FFFFFF';

export function pintar(ctx, w, h, id, s, { giro = 0, color = '#E5383B', invertir = false, pulso = 1, mod, flecha, aro, foco: soloFoco } = {}) {
  const m = M[id], pose = poseDe(id, s, mod), q = armar(pose), manos = q.lado.map(l => l.mano), cosas = m.cosas ? m.cosas(manos, pose.s) : [];
  const cam = (m.cam + giro) * G, inclin = 11 * G, foco = new Set(soloFoco || m.foco), enc = marco(id);
  // Se mira de frente cuando cam = 0 y de costado cuando cam = 90.
  const ca = cos(cam), sa = sin(cam), ci = cos(inclin), si = sin(inclin);
  const esc = min(w / enc.ancho, h / enc.alto) * .9;
  const P = ([x, y, z]) => {
    if (invertir !== !!m.inv) z = -z; x -= enc.cx; y -= enc.cy;
    const lado = x * sa + z * ca, fondo = -x * ca + z * sa, prof = 1 + (fondo * ci - y * si) / 1100;
    return [w / 2 + lado * esc / prof, h / 2 - (y * ci + fondo * si) * esc / prof, fondo * ci - y * si, esc / prof];
  };
  ctx.clearRect(0, 0, w, h); ctx.lineCap = ctx.lineJoin = 'round';
  // Sombra en el suelo
  const suelo = P([enc.cx, 0, 0]); ctx.fillStyle = 'rgba(30,14,45,.13)'; ctx.beginPath(); ctx.ellipse(suelo[0], suelo[1], enc.ancho * .43 * esc, 17 * esc, 0, 0, 7); ctx.fill();
  const lista = [], pon = (z, f) => lista.push([z, f]);
  const cap = (a, b, ra, rb, col, extra = 0) => { // miembro con volumen
    const A = P(a), B = P(b), RA = ra * A[3], RB = rb * B[3];
    pon((A[2] + B[2]) / 2 + extra, () => {
      const an = atan2(B[1] - A[1], B[0] - A[0]), trazo = (k, dx, dy) => { ctx.beginPath(); ctx.arc(A[0] + dx, A[1] + dy, RA * k, an + PI / 2, an + PI * 1.5); ctx.arc(B[0] + dx, B[1] + dy, RB * k, an - PI / 2, an + PI / 2); ctx.closePath(); ctx.fill(); };
      ctx.fillStyle = aclarar(col, -.24); trazo(1, 0, 0); ctx.save(); ctx.beginPath(); ctx.arc(A[0], A[1], RA, an + PI / 2, an + PI * 1.5); ctx.arc(B[0], B[1], RB, an - PI / 2, an + PI / 2); ctx.closePath(); ctx.clip();
      ctx.fillStyle = col; trazo(.93, -RA * .16, -RA * .16); ctx.fillStyle = aclarar(col, .2); trazo(.42, -RA * .36, -RA * .36); ctx.restore();
    });
  };
  const brillo = (c, r, z = -30) => { const A = P(c), R = r * A[3]; pon(A[2] + z, () => { const g = ctx.createRadialGradient(A[0], A[1], 0, A[0], A[1], R); g.addColorStop(0, `rgba(255,205,40,${.8 * pulso})`); g.addColorStop(.5, `rgba(255,160,0,${.42 * pulso})`); g.addColorStop(1, 'rgba(255,120,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(A[0], A[1], R, 0, 7); ctx.fill(); }); };
  const { u, f } = q, enTorso = (a, b, z) => mas(mas(mas(q.pel, u, a), f, b), [0, 0, z]);
  // Torso: contorno que envuelve pecho, cintura y cadera
  const puntos = [[46, 5, 13], [46, -5, 13], [34, 8, 13], [34, -7, 13], [17, 5, 9], [17, -5, 9], [2, 5, 9], [2, -7, 9]].flatMap(([a, b, z]) => [enTorso(a, b, z), enTorso(a, b, -z)]);
  const T = puntos.map(P), zT = T.reduce((x, p) => x + p[2], 0) / T.length;
  const contorno = pts => { const o = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), mitad = l => { const r = []; for (const p of l) { while (r.length > 1 && (r.at(-1)[0] - r.at(-2)[0]) * (p[1] - r.at(-2)[1]) - (r.at(-1)[1] - r.at(-2)[1]) * (p[0] - r.at(-2)[0]) <= 0) r.pop(); r.push(p); } r.pop(); return r; }; return [...mitad(o), ...mitad(o.reverse())]; };
  pon(zT, () => {
    const c = contorno(T), R = 6 * T[0][3], camino = (dx = 0) => { ctx.beginPath(); c.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0] + dx, p[1] + dx)); ctx.closePath(); };
    ctx.lineWidth = R * 2; ctx.fillStyle = ctx.strokeStyle = aclarar(color, -.22); camino(); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.lineWidth = R * 1.1; ctx.fillStyle = ctx.strokeStyle = color; camino(-R * .22); ctx.fill(); ctx.stroke(); ctx.restore();
  });
  // Short
  const sh = [[8, 5, 9], [8, -6, 9], [-4, 4, 9], [-4, -6, 9]].flatMap(([a, b, z]) => [enTorso(a, b, z), enTorso(a, b, -z)]).map(P);
  pon(zT - .5, () => { const c = contorno(sh); ctx.lineWidth = 13 * sh[0][3]; ctx.fillStyle = ctx.strokeStyle = SHORT; ctx.beginPath(); c.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.stroke(); });
  cap(mas(q.hom, u, -1), mas(q.cuello, u, 3), 6, 5.5, PIEL, -1);
  // Cabeza con pelo, oreja y cara
  const C = P(q.cabeza), R = 11.5 * C[3]; pon(C[2] - 2, () => {
    const cara = P(mas(q.cabeza, f, 9)), pelo = P(mas(mas(q.cabeza, u, 4.5), f, -4)), nariz = P(mas(mas(q.cabeza, f, 12.5), u, -1));
    const alFrente = cara[2] < C[2] + 4;
    if (alFrente || abs(cara[0] - C[0]) > R * .3) { ctx.fillStyle = PIEL; ctx.beginPath(); ctx.arc(nariz[0], nariz[1], R * .17, 0, 7); ctx.fill(); }
    ctx.fillStyle = aclarar(PIEL, -.12); ctx.beginPath(); ctx.arc(C[0], C[1], R, 0, 7); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.arc(C[0], C[1], R, 0, 7); ctx.clip();
    ctx.fillStyle = PIEL; ctx.beginPath(); ctx.arc(C[0] - R * .14, C[1] - R * .14, R * .95, 0, 7); ctx.fill(); ctx.restore();
    ctx.fillStyle = PELO; ctx.beginPath(); ctx.save(); ctx.arc(C[0], C[1], R * 1.07, 0, 7); ctx.clip(); ctx.beginPath(); ctx.arc(pelo[0] + (pelo[0] - C[0]) * .7, pelo[1] + (pelo[1] - C[1]) * .7, R * .98, 0, 7); ctx.fill(); ctx.restore();
    for (const z of [4.2, -4.2]) { const o = P(mas(mas(q.cabeza, f, 10.2), [0, 0, z])); if (o[2] < C[2] - 1) { ctx.fillStyle = '#2B1B18'; ctx.beginPath(); ctx.arc(o[0], o[1], R * .1, 0, 7); ctx.fill(); } }
  });
  q.lado.forEach((l, i) => {
    const z = i ? -1 : 1, mitad = mez(l.cad, l.rodilla, .52);
    cap(l.rodilla, l.tobillo, 6.6, 4.3, PIEL); cap(l.cad, l.rodilla, 9.6, 6.7, PIEL); cap(l.cad, mitad, 10.6, 9.4, SHORT, -1);
    cap(mas(l.tobillo, [0, -2, 0]), l.dedos, 5.2, 4.2, ZAPA, -1);
    cap(l.hom, l.codo, 6.6, 5, PIEL, -1); cap(l.hom, mez(l.hom, l.codo, .45), 7.8, 6.6, color, -2); cap(l.codo, l.mano, 5, 3.6, PIEL, -2); cap(l.mano, mas(l.mano, uni(mas(l.mano, l.codo, -1)), 3), 4.6, 4.2, PIEL, -3);
    const pMus = mez(l.cad, l.rodilla, .5), dir = uni(mas(l.rodilla, l.cad, -1)), frente = [dir[1] < 0 ? -dir[1] : dir[1], dir[0] * (dir[1] < 0 ? 1 : -1), 0];
    if (foco.has('muslo')) brillo(mas(pMus, frente, 4), 15); if (foco.has('isquio')) brillo(mas(pMus, frente, -5), 14);
    if (foco.has('gemelo')) brillo(mas(mez(l.rodilla, l.tobillo, .35), [-4, 0, 0]), 11); if (foco.has('hombro')) brillo(l.hom, 12);
    const pB = mez(l.hom, l.codo, .55), dB = uni(mas(l.mano, l.codo, -1));
    if (foco.has('biceps')) brillo(mas(pB, dB, 3), 10); if (foco.has('triceps')) brillo(mas(pB, dB, -3), 10);
    if (foco.has('pecho')) brillo(enTorso(36, 10, 8 * z), 12, P(enTorso(36, 14, 0))[2] < zT + 6 ? -8 : 60);
    if (foco.has('espalda')) brillo(enTorso(33, -10, 8 * z), 14, P(enTorso(33, -14, 0))[2] < zT + 9 ? -8 : 60);
    if (foco.has('gluteo')) brillo(enTorso(-1, -11, 7 * z), 13, P(enTorso(0, -14, 0))[2] < zT + 9 ? -8 : 60);
  });
  if (foco.has('abdomen')) brillo(enTorso(17, 9, 0), 16, -8);
  // Implementos
  const linea = (a, b, g, col, extra = 0) => { const A = P(a), B = P(b); pon((A[2] + B[2]) / 2 + extra, () => { ctx.strokeStyle = col; ctx.lineWidth = g * A[3]; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); }); };
  const disco = (c, r, eje, grosor, col) => { // cilindro corto
    const n = 22, aro = k => Array.from({ length: n }, (_, i) => { const a = i / n * 2 * PI, x = r * cos(a), y = r * sin(a); return P(mas(c, eje === 'z' ? [x, y, k] : eje === 'x' ? [k, x, y] : [x, k, y])); });
    const A = aro(-grosor / 2), B = aro(grosor / 2), prom = l => l.reduce((x, p) => x + p[2], 0) / n, [cerca] = prom(A) < prom(B) ? [A] : [B];
    pon((prom(A) + prom(B)) / 2 - 1, () => { const pol = l => { ctx.beginPath(); l.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1])); ctx.closePath(); ctx.fill(); }; ctx.fillStyle = aclarar(col, -.35); pol(contorno([...A, ...B])); ctx.fillStyle = col; pol(cerca); });
  };
  const EJE = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
  for (const o of cosas) {
    if (o.tipo === 'caja') {
      const [a, b, c] = o.t.map(x => x / 2), cr = cos(-o.rot * G), sr = sin(-o.rot * G), v = (x, y, z) => mas(o.c, [x * cr - y * sr, x * sr + y * cr, z]);
      const V = [v(-a, -b, -c), v(a, -b, -c), v(a, b, -c), v(-a, b, -c), v(-a, -b, c), v(a, -b, c), v(a, b, c), v(-a, b, c)].map(P), caras = [[3, 2, 6, 7, .12], [0, 1, 5, 4, -.4], [1, 2, 6, 5, -.12], [0, 3, 7, 4, -.12], [0, 1, 2, 3, -.22], [4, 5, 6, 7, -.22]];
      const zc = V.reduce((x, p) => x + p[2], 0) / 8, atras = o.t[1] <= 2 ? 400 : o.fondo || 0;
      pon(zc + atras + (o.col === TAPIZ ? 12 : 0), () => { for (const [i, j, k, l, t] of caras.map(x => [...x, [0, 1, 2, 3].reduce((y, n) => y + V[x[n]][2], 0)]).sort((x, y) => y[5] - x[5])) { ctx.fillStyle = ctx.strokeStyle = aclarar(o.col, t); ctx.lineWidth = 1.6 * esc; ctx.beginPath(); [i, j, k, l].forEach((n, e) => ctx[e ? 'lineTo' : 'moveTo'](V[n][0], V[n][1])); ctx.closePath(); ctx.fill(); ctx.stroke(); } });
    }
    if (o.tipo === 'barra') { linea(mas(o.c, [0, 0, -88]), mas(o.c, [0, 0, 0]), 3, '#A9A3BA', -4); linea(o.c, mas(o.c, [0, 0, 88]), 3, '#A9A3BA', -4); for (const z of [-74, 74]) { disco(mas(o.c, [0, 0, z]), o.disco, 'z', 6, '#3B3350'); disco(mas(o.c, [0, 0, z + (z > 0 ? 6 : -6)]), o.disco * .7, 'z', 5, color); } }
    if (o.tipo === 'mancuerna') { const g = o.g || 1, e = EJE[o.eje]; linea(mas(o.c, e, -9 * g), mas(o.c, e, 9 * g), 3.2, '#A9A3BA', -5); for (const k of [-1, 1]) disco(mas(o.c, e, 10.5 * g * k), 7.2 * g, o.eje, 7 * g, '#3B3350'); }
    if (o.tipo === 'pesa') { const d = uni(o.dir || [0, -1, 0]), c = mas(o.c, d, 15), A = P(c), B = P(mas(o.c, d, 4)), r = 10.5 * A[3]; pon(A[2] - 4, () => { ctx.strokeStyle = '#3B3350'; ctx.lineWidth = 3.4 * A[3]; ctx.beginPath(); ctx.arc(B[0], B[1], 6.5 * A[3], 0, 7); ctx.stroke(); ctx.fillStyle = '#3B3350'; ctx.beginPath(); ctx.arc(A[0], A[1], r, 0, 7); ctx.fill(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(A[0], A[1], r * .5, 0, 7); ctx.fill(); }); }
    if (o.tipo === 'botella') { cap(mas(o.c, [0, -11, 0]), mas(o.c, [0, 6, 0]), 4.8, 4.6, '#52B6E8', -5); cap(mas(o.c, [0, 11, 0]), mas(o.c, [0, 14, 0]), 2.2, 2.2, '#1D6FA5', -5); }
    if (o.tipo === 'mochila') { cap(mas(o.c, [0, -10, 0]), mas(o.c, [0, 7, 0]), 15, 13, '#2F8FD8', -4); cap(mas(o.c, [9, -11, 0]), mas(o.c, [9, -4, 0]), 8, 8, '#1F6FB0', -6); linea(mas(o.c, [0, 18, -5]), mas(o.c, [0, 18, 5]), 3, '#1D4E7A', -6); }
    if (o.tipo === 'cable') linea(o.a, o.b, 1.4, '#6E667F', 2); if (o.tipo === 'banda') linea(o.a, o.b, 3.4, '#FF4F9A', -3); if (o.tipo === 'palo') linea(o.a, o.b, o.g || 3.2, '#8C859C', -4);
    if (o.tipo === 'rodillo') cap(mas(o.c, [0, 0, -20]), mas(o.c, [0, 0, 20]), 5.5, 5.5, '#3B3350', -3);
  }
  lista.sort((a, b) => b[0] - a[0]).forEach(x => x[1]());
  // Guías encima del dibujo: flechas de dirección y aros sobre lo que no se debe mover.
  const punto = (c, l) => c === 'cadera' ? c && q.pel : c === 'pecho' ? q.pecho : l[{ hombro: 'hom', codo: 'codo', mano: 'mano', rodilla: 'rodilla', pie: 'tobillo' }[c]], uno = c => ['cadera', 'pecho'].includes(c) || (m.inv && m.foco[0] !== 'gemelo') ? q.lado.slice(0, 1) : q.lado;
  if (aro) for (const l of uno(aro.en)) { const A = P(punto(aro.en, l)), r = (13 + 3 * aro.k) * A[3]; ctx.lineWidth = 7 * esc * .5; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(A[0], A[1], r, 0, 7); ctx.stroke(); ctx.lineWidth = 4.5 * esc * .5; ctx.strokeStyle = '#2A1533'; ctx.beginPath(); ctx.arc(A[0], A[1], r, 0, 7); ctx.stroke(); }
  if (flecha) uno(flecha.en).forEach((l, i) => {
    const o = punto(flecha.en, l), fin = flecha.dir ? mas(o, flecha.dir === 'atras' ? mas([0, 0, 0], f, -1) : flecha.dir, 30) : (() => { const q2 = armar(poseDe(id, flecha.a, mod)), b = flecha.en === 'cadera' ? q2.pel : flecha.en === 'pecho' ? q2.pecho : q2.lado[i][{ hombro: 'hom', codo: 'codo', mano: 'mano', rodilla: 'rodilla', pie: 'tobillo' }[flecha.en]], v = mas(b, o, -1); return hypot(...v) < 7 ? null : mas(o, uni(v), 30); })(); if (!fin) return;
    const A = P(o), B = P(fin), L = hypot(B[0] - A[0], B[1] - A[1]); if (L < 9 * esc) return;
    const an = atan2(B[1] - A[1], B[0] - A[0]), g = 4.2 * esc, sal = 9 * esc + 5 * esc * (flecha.k ?? 0), largo = max(L, 22 * esc);
    ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(sal, -g); ctx.lineTo(sal + largo - 11 * esc, -g); ctx.lineTo(sal + largo - 11 * esc, -g * 2.3); ctx.lineTo(sal + largo, 0); ctx.lineTo(sal + largo - 11 * esc, g * 2.3); ctx.lineTo(sal + largo - 11 * esc, g); ctx.lineTo(sal, g); ctx.closePath();
    ctx.lineWidth = 3.4 * esc; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.fillStyle = '#2A1533'; ctx.fill(); ctx.restore();
  });
}

// Encuadre fijo por ejercicio: mira todo el recorrido para que la figura no se corte ni salte.
const MARCOS = {};
function marco(id) {
  if (MARCOS[id]) return MARCOS[id];
  const m = M[id], b = [1e9, -1e9, 0, -1e9]; let z = 0;
  for (let k = 0; k <= 8; k++) { const q = armar(poseDe(id, k / 8)); for (const p of [mas(q.cabeza, [0, 12, 0]), mas(q.cabeza, [-12, 0, 0]), mas(q.cabeza, [12, 0, 0]), ...q.lado.flatMap(l => [l.mano, l.codo, l.rodilla, l.dedos, l.tobillo])]) { b[0] = min(b[0], p[0]); b[1] = max(b[1], p[0]); b[3] = max(b[3], p[1]); z = max(z, abs(p[2])); } }
  const cam = m.cam * G, radio = m.cosas?.([[0, 0, 0], [0, 0, 0]], 0).some(o => o.tipo === 'barra') ? 96 : z + 14, medio = (b[1] - b[0]) / 2 + 14;
  return MARCOS[id] = { cx: (b[0] + b[1]) / 2, cy: b[3] / 2, alto: max(118, b[3] + 34), ancho: max(150, 2 * (medio * abs(sin(cam)) + radio * abs(cos(cam)))) };
}

/* ---------- Reproductor ---------- */
export class Reproductor {
  constructor(lienzo, id, opciones = {}) {
    Object.assign(this, { lienzo, id, m: M[id], t: 0, vel: 1, giro: 0, andando: false, color: '#E5383B', ...opciones });
    this.ctx = lienzo.getContext('2d'); this.visible = true;
    this.ojo = new IntersectionObserver(e => { this.visible = e[0].isIntersecting; if (this.visible && this.andando) this.seguir(); }); this.ojo.observe(lienzo);
    this.talla = new ResizeObserver(() => this.dibujar()); this.talla.observe(lienzo);
    let x0 = null;
    lienzo.addEventListener('pointerdown', e => { x0 = [e.clientX, this.giro]; this.arrastre = 0; lienzo.setPointerCapture?.(e.pointerId); });
    lienzo.addEventListener('pointermove', e => { if (!x0) return; const d = e.clientX - x0[0]; this.arrastre = max(this.arrastre, abs(d)); this.giro = x0[1] + d * .6; if (!this.andando) this.dibujar(); });
    for (const n of ['pointerup', 'pointercancel']) lienzo.addEventListener(n, () => { x0 = null; });
  }
  dibujar() {
    const r = this.lienzo.getBoundingClientRect(), d = min(3, devicePixelRatio || 1), w = Math.round(this.lienzo.clientWidth * d), h = Math.round(this.lienzo.clientHeight * d); if (!w || !h || !r) return;
    if (this.lienzo.width !== w || this.lienzo.height !== h) { this.lienzo.width = w; this.lienzo.height = h; }
    const [s, n] = avanceEn(this.m, this.t); pintar(this.ctx, w, h, this.id, s, { giro: this.giro, color: this.color, invertir: !!this.m.alterna && n % 2 === 1, pulso: this.m.ciclo ? .8 : .45 + .55 * s });
    this.alAvanzar?.(this.t % duracion(this.m) / duracion(this.m), s, n);
  }
  seguir() {
    if (this.cuadro) return; let previo = performance.now();
    const paso = ahora => { this.cuadro = 0; if (!this.andando || !this.visible || !this.lienzo.isConnected) return; this.t += min(.1, (ahora - previo) / 1000) * this.vel; previo = ahora; this.dibujar(); this.cuadro = requestAnimationFrame(paso); };
    this.cuadro = requestAnimationFrame(paso);
  }
  reproducir() { this.andando = true; this.seguir(); }
  pausar() { this.andando = false; }
  soltar() { this.pausar(); this.ojo.disconnect(); this.talla.disconnect(); }
}
