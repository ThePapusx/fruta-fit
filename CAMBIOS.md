# Cambios de Fruta Fit

## Versión 4.1

- Nueva opción: **Recomposición, bajar grasa y ganar músculo**.
- El gasto ya no sube por entrenar unos días, y para bajar se restan hasta 500 kcal (antes, 300).
- Más proteína: 1,6 g por kilo de tu peso, y 1,7 en recomposición, si entrenas.
- Puedes poner tu propia meta de calorías y proteína en Perfil.
- Las ideas de comida se acercan más a tu proteína.
- "2.100" se entiende como dos mil cien.

# Versión 4

Reemplaza a la versión 3 desde el 31-12-2026.

## Lo que vas a notar

- **Tus metas van a cambiar.** La fórmula anterior calculaba de menos. La nueva usa las ecuaciones de 2023.
- Al abrirla pide responder de nuevo la pregunta de salud y confirmar lo que no comes. Hasta entonces usas el modo de hábitos.
- **Fotos con IA nuevas.** Funcionan dentro del teléfono, sin clave ni cuenta. La primera vez se bajan 40 MB; después sirven sin internet. La app propone qué comida es y tú la marcas. La cantidad la pones tú.
- Cuestionario más corto. Contar qué comes seguido ahora es opcional.
- Puedes repetir comidas, guardar platos favoritos, anotar una receta completa y ver tu semana.
- La rutina guarda kilos y repeticiones, muestra la vez anterior y permite cambiar ejercicios y descansos.
- Puedes ocultar calorías y peso. La fruta se llena con comidas y hábitos.

## Funciones desactivadas por ahora

| Función | Motivo |
|---|---|
| Ajuste automático de calorías según el peso | Sin respaldo suficiente |
| Metas para menores, embarazo, lactancia y otras situaciones | Necesitan evaluación profesional |
| Menú con embarazo, enfermedades, dietas médicas o trastornos alimentarios | La app no conoce esas indicaciones |
| Rutina con embarazo, enfermedades, trastornos alimentarios o ejercicio limitado | Igual que arriba |

## Archivos nuevos

- `js/seguridad.js`: qué puede usar cada perfil.
- `js/restricciones.js`: única revisión de alergias y restricciones.
- `js/datos.js`: guardar, migrar, respaldar y borrar.
- `js/progreso.js`: semana e historial. `js/texto.js`: comparar palabras.
- `js/ojo.js`, `js/ojo-hilo.js`, `datos/ojo-1.bin` y `herramientas/ia/`: la IA de fotos.
- `tests/`: pruebas de seguridad, datos, IA e interfaz.

## Archivos modificados

`app`, `alimentos`, `calculos`, `comidas`, `ejercicios`, `enlinea`, `fuentes`, `guias`, `ia` y `recetas` en `js/`; además `css/app.css`, `index.html`, `sw.js`, `servidor.js`, `package.json`, `README.md` y `tests/logica.test.js`.

## Volver atrás

La versión 3 es el commit `cee91af`. También está en `../respaldos/fruta-fit-v3-cee91af/`.
