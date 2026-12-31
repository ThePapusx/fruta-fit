# Cambios de la versión 4 (sin publicar)

Rama `auditoria-seguridad`. La versión publicada sigue siendo la 3.

## Lo que vas a notar

- **Tus metas van a cambiar.** La fórmula anterior calculaba de menos. La nueva usa las ecuaciones de 2023.
- Al abrirla pide responder de nuevo la pregunta de salud y confirmar lo que no comes. Hasta entonces usas el modo de hábitos.
- **Ya no están las fotos con IA** ni la clave de Google.
- Cuestionario más corto. Contar qué comes seguido ahora es opcional.
- Puedes repetir comidas, guardar platos favoritos, anotar una receta completa y ver tu semana.
- La rutina guarda kilos y repeticiones, muestra la vez anterior y permite cambiar ejercicios y descansos.
- Puedes ocultar calorías y peso. La fruta se llena con comidas y hábitos.

## Funciones desactivadas por ahora

| Función | Motivo |
|---|---|
| Fotos con IA | Sin servidor seguro, y los términos de Google no calzan con la app |
| Ajuste automático de calorías según el peso | Sin respaldo suficiente |
| Metas para menores, embarazo, lactancia y otras situaciones | Necesitan evaluación profesional |
| Menú con embarazo, enfermedades, dietas médicas o trastornos alimentarios | La app no conoce esas indicaciones |
| Rutina con embarazo, enfermedades, trastornos alimentarios o ejercicio limitado | Igual que arriba |

## Archivos nuevos

- `js/seguridad.js`: qué puede usar cada perfil.
- `js/restricciones.js`: única revisión de alergias y restricciones.
- `js/datos.js`: guardar, migrar, respaldar y borrar.
- `js/progreso.js`: semana e historial. `js/texto.js`: comparar palabras.
- `servidor-ia/`: servidor para la IA, sin publicar.
- `tests/`: pruebas de seguridad, datos, IA e interfaz.

## Archivos modificados

`app`, `alimentos`, `calculos`, `comidas`, `ejercicios`, `enlinea`, `fuentes`, `guias`, `ia` y `recetas` en `js/`; además `css/app.css`, `index.html`, `sw.js`, `servidor.js`, `package.json`, `README.md` y `tests/logica.test.js`.

## Volver atrás

`git switch main` devuelve la versión 3. También está en `../respaldos/fruta-fit-v3-cee91af/`.
