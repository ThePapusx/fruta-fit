// Servidor simple para probar la app en este computador: node servidor.js
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
const raiz = import.meta.dirname, tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json' };
createServer(async (q, r) => {
  try {
    let ruta = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (ruta.endsWith('/')) ruta += 'index.html';
    const archivo = normalize(join(raiz, ruta)); if (!archivo.startsWith(raiz + sep)) throw 0;
    const datos = await readFile(archivo); r.writeHead(200, { 'Content-Type': tipos[extname(archivo)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); r.end(datos);
  } catch { r.writeHead(404); r.end('No encontrado'); }
}).listen(+process.env.PUERTO || 4173, '127.0.0.1', () => console.log(`Fruta Fit en http://127.0.0.1:${process.env.PUERTO || 4173}`));
