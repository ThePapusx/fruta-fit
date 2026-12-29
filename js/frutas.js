// Una fruta por día. "zona" indica entre qué alturas del dibujo se llena.
const hojita = 'M102 48 C108 24 132 14 152 20 C146 40 126 52 102 48Z';
const tallo = 'M96 62 C96 46 98 36 104 24 L110 28 C105 40 104 50 104 62Z';
const semillas = (pts, c) => pts.map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="5" fill="${c}"/>`).join('');
export const FRUTAS = [
  { nombre: 'manzana', color: '#D92B3A', cielo: '#FFD54A', cara: [100, 122], fondo: '#FBE3DF', zona: [48, 195], hoja: hojita, tallo,
    cuerpo: 'M100 62 C80 42 28 46 27 102 C26 152 62 196 84 194 C92 193 95 189 100 189 C105 189 108 193 116 194 C138 196 174 152 173 102 C172 46 120 42 100 62Z' },
  { nombre: 'naranja', color: '#F28A12', cielo: '#7ADDE8', cara: [100, 124], fondo: '#FFEBCB', zona: [48, 196], hoja: hojita, tallo: 'M96 54 L98 40 L106 40 L105 54Z',
    cuerpo: 'M100 48 C142 48 174 80 174 122 C174 164 142 196 100 196 C58 196 26 164 26 122 C26 80 58 48 100 48Z',
    detalle: semillas([[52, 104], [78, 172], [108, 76], [150, 112], [118, 176], [146, 154], [48, 150], [74, 78]], 'rgba(0,0,0,.1)') },
  { nombre: 'pera', color: '#9CC62F', cielo: '#C3ABFF', cara: [100, 146], fondo: '#EDF4D3', zona: [44, 198], hoja: 'M103 38 C110 16 134 8 152 14 C146 32 126 44 103 38Z', tallo: 'M95 50 C95 34 97 26 102 14 L109 17 C105 28 104 38 104 50Z',
    cuerpo: 'M100 44 C78 44 74 66 70 88 C66 106 38 120 38 152 C38 182 66 198 100 198 C134 198 162 182 162 152 C162 120 134 106 130 88 C126 66 122 44 100 44Z' },
  { nombre: 'frutilla', color: '#E5264B', cielo: '#FFB8D6', cara: [100, 112], fondo: '#FDE0E4', zona: [52, 198], hoja: 'M100 66 C84 78 62 74 50 60 C66 58 74 54 82 48 C90 50 96 44 100 34 C104 44 110 50 118 48 C126 54 134 58 150 60 C138 74 116 78 100 66Z', tallo: '',
    cuerpo: 'M100 60 C70 42 28 58 31 96 C35 140 76 188 100 198 C124 188 165 140 169 96 C172 58 130 42 100 60Z',
    detalle: semillas([[56, 92], [82, 82], [118, 82], [144, 92], [56, 122], [146, 122], [78, 152], [122, 152], [100, 172]], 'rgba(255,255,255,.75)') },
  { nombre: 'palta', color: '#7FAE3A', cielo: '#FF9F7A', cara: [100, 140], fondo: '#EAF1D6', zona: [30, 198], hoja: '', tallo: 'M94 34 L96 20 L105 20 L106 34Z',
    cuerpo: 'M100 30 C74 30 68 62 58 88 C48 110 36 122 36 144 C36 178 66 198 100 198 C134 198 164 178 164 144 C164 122 152 110 142 88 C132 62 126 30 100 30Z',
    detalle: '<circle cx="100" cy="142" r="30" fill="#7A4A2A"/><circle cx="90" cy="132" r="8" fill="rgba(255,255,255,.25)"/>' },
  { nombre: 'sandía', color: '#EF4458', cielo: '#8FE0FA', cara: [100, 112], fondo: '#FDE2E1', zona: [72, 180], hoja: 'M12 72 C12 142 48 194 100 194 C152 194 188 142 188 72 L174 72 C174 134 142 180 100 180 C58 180 26 134 26 72Z', tallo: '',
    cuerpo: 'M26 72 H174 C174 134 142 180 100 180 C58 180 26 134 26 72Z',
    detalle: semillas([[48, 90], [76, 84], [100, 82], [124, 84], [152, 90], [52, 120], [148, 120], [78, 154], [122, 154], [100, 164]], '#33201F') },
  { nombre: 'ciruela', color: '#8240B0', cielo: '#FFCB3D', cara: [100, 126], fondo: '#F0E3F5', zona: [52, 196], hoja: hojita, tallo,
    cuerpo: 'M100 58 C60 40 30 74 30 118 C30 164 62 196 100 196 C138 196 170 164 170 118 C170 74 140 40 100 58Z',
    detalle: '<path d="M100 60 C84 96 84 150 98 190" fill="none" stroke="rgba(0,0,0,.16)" stroke-width="4" stroke-linecap="round"/>' },
];

export const numeroDia = fecha => Math.floor(Date.parse(fecha + 'T12:00:00Z') / 864e5);
export const frutaDe = fecha => FRUTAS[numeroDia(fecha) % FRUTAS.length];

export function alturaNivel(f, avance) {
  const [arriba, abajo] = f.zona, a = Math.min(1, Math.max(0, avance));
  return a === 0 ? abajo + 14 : a === 1 ? arriba - 14 : abajo - (abajo - arriba) * a;
}
// La cara cambia según cuánto falta: dormida, despierta, contenta y feliz.
function cara([x, y], avance) {
  const t = '#2A1533', a = avance <= 0 ? 0 : avance < .5 ? 1 : avance < 1 ? 2 : 3, oj = 17;
  const ojos = a === 0 ? [-1, 1].map(s => `<path d="M${x + s * oj - 6} ${y} q6 5 12 0" fill="none" stroke="${t}" stroke-width="3.6" stroke-linecap="round"/>`).join('')
    : a === 3 ? [-1, 1].map(s => `<path d="M${x + s * oj - 6} ${y + 2} q6 -9 12 0" fill="none" stroke="${t}" stroke-width="3.8" stroke-linecap="round"/>`).join('')
    : [-1, 1].map(s => `<g><circle cx="${x + s * oj}" cy="${y}" r="5.4" fill="${t}"/><circle cx="${x + s * oj + 1.8}" cy="${y - 2}" r="1.8" fill="#fff"/></g>`).join('');
  const boca = [`<ellipse cx="${x}" cy="${y + 13}" rx="3" ry="3.4" fill="${t}"/>`, `<path d="M${x - 5} ${y + 11} q5 5 10 0" fill="none" stroke="${t}" stroke-width="3.4" stroke-linecap="round"/>`,
    `<path d="M${x - 8} ${y + 9} q8 10 16 0" fill="none" stroke="${t}" stroke-width="3.6" stroke-linecap="round"/>`, `<path d="M${x - 9} ${y + 8} h18 q-1 13 -9 13 q-8 0 -9 -13Z" fill="${t}"/><path d="M${x - 5} ${y + 17} q5 -4 10 0 q-2 4 -5 4 q-3 0 -5 -4Z" fill="#FF7A8A"/>`][a];
  return `<g class="cara"><g class="ojos">${ojos}</g>${boca}<g fill="#FF5C7A" opacity="${a ? .5 : .22}"><ellipse cx="${x - 29}" cy="${y + 9}" rx="7" ry="4.4"/><ellipse cx="${x + 29}" cy="${y + 9}" rx="7" ry="4.4"/></g></g>`;
}
// final = avance que muestra la cara mientras el líquido todavía sube. mini = versión para la semana.
export function dibujarFruta(f, avance, { id = 'silueta', mini = false, final = avance } = {}) {
  const lista = final >= 1, borde = '#2A1533';
  return `<svg class="fruta ${lista && !mini ? 'lista' : ''} ${mini ? 'mini' : ''}" viewBox="0 0 200 210" role="img" aria-label="${f.nombre}, llena al ${Math.round(Math.min(1, final) * 100)} por ciento">
    <defs><clipPath id="${id}"><path d="${f.cuerpo}"/></clipPath></defs>
    <path d="${f.cuerpo}" fill="#fff"/>
    <g clip-path="url(#${id})">
      <g class="nivel" style="transform:translateY(${alturaNivel(f, avance)}px)">
        ${mini ? '' : `<path class="ola atras" fill="${f.color}" opacity=".45" d="M-200 -3 Q-175 7 -150 -3 T-100 -3 T-50 -3 T0 -3 T50 -3 T100 -3 T150 -3 T200 -3 T250 -3 T300 -3 V230 H-200Z"/>`}
        <path class="${mini ? '' : 'ola'}" fill="${f.color}" d="M-200 0 Q-175 -9 -150 0 T-100 0 T-50 0 T0 0 T50 0 T100 0 T150 0 T200 0 T250 0 V230 H-200Z"/>
        ${mini ? '' : [[58, 0], [92, 1.6], [128, .8], [148, 2.6], [74, 3.1]].map(([x, d], i) => `<circle class="burbuja" cx="${x}" cy="150" r="${3 + i % 3}" fill="#fff" opacity=".4" style="animation-delay:-${d}s"/>`).join('')}
      </g>
      ${mini ? '' : '<ellipse cx="62" cy="96" rx="9" ry="24" fill="#fff" opacity=".38" transform="rotate(18 62 96)"/>'}
    </g>
    <g opacity="${final > 0 ? 1 : .35}">${f.detalle || ''}</g>
    <path d="${f.cuerpo}" fill="none" stroke="${borde}" stroke-width="${mini ? 9 : 5.5}" stroke-linejoin="round"/>
    ${f.tallo ? `<path d="${f.tallo}" fill="${borde}"/>` : ''}
    ${f.hoja ? `<path class="hoja" d="${f.hoja}" fill="${final > 0 ? '#3FAE55' : '#fff'}" stroke="${borde}" stroke-width="${mini ? 9 : 5.5}" stroke-linejoin="round"/>` : ''}
    ${mini ? '' : cara(f.cara, final)}
  </svg>`;
}
