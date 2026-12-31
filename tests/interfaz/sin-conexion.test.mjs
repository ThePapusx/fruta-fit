import test from 'node:test';
import assert from 'node:assert/strict';
import { abrirNavegador, servir } from '../ayuda/navegador.mjs';
test('la app abre sin internet después de la primera visita', { timeout: 45000 }, async () => {
  const s = await servir(), n = await abrirNavegador(); try {
    const p = await n.pagina(); await p.ir(s.url); await p.hasta(async () => (await caches.keys()).includes('fruta-fit-5') && !!navigator.serviceWorker.controller);
    s.cerrar(); await assert.rejects(fetch(s.url)); await p.ir(s.url); assert.match(await p.texto(), /Partamos por ti/);
    await p.escribe('[name=nacimiento]', '1990-01-01'); await p.toca('Seguir'); await p.toca('Prefiero no responder'); assert.equal((await p.datos()).borrador.salud.estado, 'reservado');
  } finally { await n.cerrar(); }
});
