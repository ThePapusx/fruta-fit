import { HOY, NUMEROS, adulto, assert, con, preparar, tab } from '../ayuda/casos.mjs';
const caso = preparar();
caso('inicio: adulto completo, con coma decimal, y todo sigue al recargar', null, async p => {
  await p.escribe('[name=nacimiento]', '2090-01-01'); await p.toca('Seguir'); assert.match(await p.texto(), /Revisa tu fecha/);
  await p.escribe('[name=nacimiento]', '2020-01-01'); await p.toca('Seguir'); assert.match(await p.texto(), /desde los 14 años/);
  await p.escribe('[name=nombre]', 'Ana'); await p.escribe('[name=nacimiento]', '1996-05-04'); await p.toca('Seguir'); await p.toca('Seguir'); assert.match(await p.texto(), /Elige una opción/);
  await p.toca('Ninguna de estas'); await p.toca('Seguir'); await p.escribe('[name=peso]', '900'); await p.escribe('[name=altura]', '165'); await p.toca('Seguir'); assert.match(await p.texto(), /peso en kilos/); await p.escribe('[name=peso]', '62,5');
  await p.toca('Mujer'); await p.toca('Camino o estoy'); await p.toca('Seguir'); await p.toca('Mantenerme'); await p.toca('Seguir'); await p.toca('css:[data-dieta=alergias][data-valor=huevo]'); await p.toca('Seguir');
  await p.toca('Solo once'); await p.toca('Bajo'); await p.toca('Seguir'); await p.toca('Por ahora no'); await p.toca('Ver mi plan'); await p.hasta(() => /Ideas para hoy/.test(document.body.innerText));
  const d = await p.datos(); assert.equal(d.perfil.peso, 62.5); assert.deepEqual(d.perfil.dieta.alergias, ['huevo']); assert.equal(d.pesos[0].kg, 62.5);
  await p.ir(p.url); assert.match(await p.texto(), /Hola, Ana/); assert.match(await p.texto(), /Es una estimación/); assert.deepEqual((await p.datos()).perfil, d.perfil);
});
caso('menor de edad: no se pide peso, no hay números y la fruta se llena con hábitos', null, async p => {
  await p.escribe('[name=nacimiento]', `${+HOY.slice(0, 4) - 16}-01-01`); await p.toca('Seguir'); await p.toca('Ninguna de estas'); await p.toca('Seguir'); assert.match(await p.texto(), /algo que no comas/); await p.toca('Seguir'); await p.toca('Solo cena'); await p.toca('Medio'); await p.toca('Seguir'); await p.toca('Por ahora no'); await p.toca('Ver mi plan');
  for (const t of ['hoy', 'plan', 'rutina']) { await p.toca(tab(t)); assert.doesNotMatch(await p.texto(), NUMEROS, t); }
  await p.toca(tab('hoy')); const antes = await p.js(() => document.querySelector('.heroe .fruta').getAttribute('aria-label')); await p.toca('css:[data-accion=habito][data-id=fruta]'); const d = await p.js(() => document.querySelector('.heroe .fruta').getAttribute('aria-label')); assert.match(antes, / 0 por/); assert.match(d, / 20 por/); assert.deepEqual((await p.datos()).habitosDia[HOY], ['fruta']); assert.equal((await p.datos()).perfil.peso, undefined);
});
caso('prefiere no responder: modo de hábitos, y puede cambiarlo después', adulto({ salud: { estado: 'reservado', marcas: [] } }), async p => {
  assert.match(await p.texto(), /Preferiste no responder/); await p.toca(tab('perfil')); await p.toca('css:[data-accion=rehacer][data-tramo=salud]'); await p.toca('Ninguna de estas'); await p.toca('Seguir'); await p.toca('Seguir'); await p.toca('Mantenerme'); await p.toca('Guardar'); await p.hasta(() => /kcal anotadas/.test(document.body.innerText));
});
for (const [m, espera] of [['embarazo', /se ven en tu control/], ['enfermedad', /indicaciones hechas para ti/], ['restriccionmedica', /alimentación que te indicaron/]]) caso(`${m}: sin meta ni menú`, adulto(con(m)), async p => {
  assert.match(await p.texto(), espera); assert.doesNotMatch(await p.texto(), /kcal anotadas|Tu referencia/); await p.toca(tab('plan')); assert.match(await p.texto(), espera); assert.equal(await p.js(() => document.querySelectorAll('.idea').length), 0); await p.toca(tab('rutina')); if (m !== 'restriccionmedica') assert.equal(await p.js(() => document.querySelectorAll('.ejercicio').length), 0);
});
caso('lactancia: sin meta, con ideas y rutina suave', adulto(con('lactancia')), async p => { assert.match(await p.texto(), /lactancia/); await p.toca(tab('plan')); assert.ok(await p.js(() => document.querySelectorAll('.idea.sirve').length) >= 4); await p.toca(tab('rutina')); assert.match(await p.texto(), /rutina suave/); });
caso('trastorno alimentario: ningún número en ninguna pantalla', adulto({ ...con('alimentacion'), sinNumeros: false }, { registros: { [HOY]: [{ id: '1', bloque: 'once', nombre: 'Pan', icono: '🥖', gramos: 50, kcal: 135, p: 4, c: 27, g: 1 }] }, pesos: [{ fecha: HOY, kg: 70 }], favoritos: [{ nombre: 'Mi once', items: [{ nombre: 'Pan', kcal: 135, bloque: 'once', icono: '🥖' }] }] }), async p => {
  for (const t of ['hoy', 'plan', 'rutina']) { await p.toca(tab(t)); assert.doesNotMatch(await p.texto(), NUMEROS, t); } await p.toca(tab('hoy')); await p.toca('Ver mi progreso'); assert.doesNotMatch(await p.texto(), NUMEROS);
  await p.toca(tab('perfil')); assert.equal(await p.js(() => !!document.querySelector('#sinnumeros')), false); await p.toca('css:#tabs .mas'); assert.doesNotMatch(await p.texto(), NUMEROS); await p.escribe('#buscar', 'manzana'); assert.doesNotMatch(await p.texto(), NUMEROS); await p.toca('css:.elegir'); assert.doesNotMatch(await p.texto(), NUMEROS); await p.toca('Sumar a mi plato'); await p.toca('Ver plato'); assert.doesNotMatch(await p.texto(), NUMEROS);
});
caso('ocultar y mostrar los números desde Perfil', adulto(), async p => { assert.match(await p.texto(), /kcal anotadas/); await p.toca(tab('perfil')); await p.escribe('#sinnumeros', true); await p.toca(tab('hoy')); assert.doesNotMatch(await p.texto(), NUMEROS); await p.toca(tab('plan')); assert.doesNotMatch(await p.texto(), /kcal|proteína de/); await p.ir(p.url); assert.doesNotMatch(await p.texto(), NUMEROS); });
caso('indicación de limitar el ejercicio: no hay rutina', adulto({ cuidados: ['medico'] }), async p => { await p.toca(tab('rutina')); assert.match(await p.texto(), /consulta antes de entrenar/); assert.equal(await p.js(() => document.querySelectorAll('.ejercicio').length), 0); });
