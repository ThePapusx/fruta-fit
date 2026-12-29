// Productos envasados que se venden en Chile, con su marca. Vienen dentro de la app: se buscan sin internet.
// Fuente: Open Food Facts, licencia ODbL. El archivo lo crea herramientas/crear-productos.mjs.
import { normal } from './alimentos.js';
let lista = [], mapa = new Map(), carga = null;
export const productos = () => lista;
export const producto = id => mapa.get(id);
// Un mismo código puede venir con o sin ceros adelante (los de Estados Unidos tienen 12 números).
export const variantes = c => { const corto = c.replace(/^0+/, ''); return [...new Set([c, corto, corto.padStart(8, '0'), corto.padStart(12, '0'), corto.padStart(13, '0')])]; };
export const porCodigo = (c, propios = []) => { const v = variantes(c); return propios.find(a => v.includes(a.codigo) || v.includes(String(a.id).replace(/^w-/, ''))) || v.map(x => mapa.get('w-' + x)).find(Boolean); };
export function leerProductos(texto) {
  return texto.split('\n').filter(l => l && l[0] !== '#').map(l => {
    const [codigo, nombre, marca, kcal, p, c, g, por, envase, icono, x = ''] = l.split('|'), sinMarca = !marca || normal(nombre).includes(normal(marca)), porcion = +por || 100;
    return { id: 'w-' + codigo, nombre: sinMarca ? nombre : `${nombre}, ${marca}`, marca, kcal: +kcal, p: +p, c: +c, g: +g, porcion, medida: por ? '1 porción' : x.includes('m') ? '100 ml' : '100 g', envase, icono, cat: 'linea', ml: x.includes('m'), aprox: x.includes('a'), chile: true, titulo: normal(nombre), clave: ' ' + normal(`${nombre} ${marca} ${envase}`) };
  });
}
export function cargarProductos() {
  return carga ||= fetch('datos/productos-cl.txt').then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => { lista = leerProductos(t); mapa = new Map(lista.map(a => [a.id, a])); }).catch(() => { carga = null; });
}
// Marcas que aparecen en un resultado, de la más repetida a la menos.
export function marcasDe(items) {
  const n = {}; for (const a of items) if (a.marca) n[a.marca] = (n[a.marca] || 0) + 1;
  return Object.entries(n).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'es'));
}
