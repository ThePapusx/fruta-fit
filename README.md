# Fruta Fit

App personal de comida y ejercicio para iPhone. Es una app web instalable (PWA), sin librerías.

- Probar: `npm start` y abrir http://127.0.0.1:4173
- Tests: `npm test` (lógica) y `npm run test:interfaz` (en Edge o Chrome, sin instalar nada)
- Documentos: `AUDITORIA.md`, `EVIDENCIA_CIENTIFICA.md`, `PRUEBAS.md`, `PRIVACIDAD.md`, `PENDIENTES_PROFESIONALES.md`, `CAMBIOS.md`

| Archivo | Qué hace |
|---|---|
| `js/seguridad.js` | Qué puede usar cada perfil. Único lugar donde se decide |
| `js/restricciones.js` | Alergias, intolerancias y dietas. Única revisión de alimentos y recetas |
| `js/datos.js` | Guardar, migrar, respaldar y borrar |
| `js/progreso.js` | Resumen semanal e historial |
| `js/calculos.js` | Energía, macros y objetivos (estimaciones) |
| `js/alimentos.js` | Catálogo chileno para anotar (más de 600) y buscador |
| `js/productos.js`, `datos/productos-cl.txt` | Más de 8.000 productos chilenos con marca, sin internet |
| `js/enlinea.js` | Búsqueda de productos en Open Food Facts |
| `js/comidas.js` | Cuestionario, menú que cambia cada día y compras |
| `js/recetas.js` | Ideas de comida y sus pasos |
| `js/cocina.js` | Videos de cocina |
| `js/ejercicios.js` | Ejercicios, equipo, rutinas y consejos de días y minutos |
| `js/guias.js` | Texto de la clase de cada ejercicio |
| `js/clase.js` | Reproductor de clases con la voz del teléfono |
| `js/figura.js` | Mini videos: entrenador animado en 3D |
| `js/frutas.js` | Dibujo de la fruta que se llena |
| `js/ia.js`, `js/ojo.js`, `js/ojo-hilo.js` | IA de fotos dentro del teléfono: bajarla, mirar la foto y proponer |
| `datos/ojo-1.bin` | El modelo (40 MB). Lo crea `herramientas/ia/crear-modelo.py` |
| `js/app.js` | Pantallas y botones |
| `js/barras.js` | Lector de códigos de barras con la cámara |
| `js/fuentes.js` | Estudios usados |

## Decisiones
- Los datos quedan solo en el teléfono. Ninguna clave va en el navegador.
- Metas solo para adultos de 18 a 78 años sin situaciones de salud marcadas. El resto usa el modo de hábitos.
- Lo que la app no conoce nunca se da por apto para alguien con alergias.
- La IA de fotos es TinyCLIP (Microsoft, MIT), sin servidor ni clave. Solo propone nombres de `herramientas/ia/alimentos-ia.txt`: para enseñarle un plato, agrega una línea, vuelve a crear el modelo con otro número (`ojo-2.bin`) y actualiza `MODELO` en `js/ia.js`.
- `(*)` en el código marca decisiones sin respaldo suficiente, pendientes de revisión profesional.
- La fruta se llena con las calorías; al pasarse de la meta no hay rojo ni regaños.
- Los valores de alimentos son aproximados. El ajuste automático según el peso está desactivado.
- Los mini videos los dibuja la app: no pesan, funcionan sin internet y no gastan créditos. Para revisarlos: `herramientas/ver-videos.html` y `herramientas/ver-cocina.html`.
- En `alimentos.js`, un `*` indica valores leídos de una etiqueta. El resto es aproximado.
- `datos/productos-cl.txt` sale del archivo oficial de descarga de Open Food Facts, no de recorrer su web. Es una base derivada con licencia ODbL: hay que mantener el crédito y la licencia. La `a` al final de una fila significa valores aproximados.
- Para actualizarla: bajar `en.openfoodfacts.org.products.csv.gz` (1,6 GB, https://world.openfoodfacts.org/data), dejar las columnas que usa `herramientas/crear-productos.mjs` y las filas con país `en:chile` o código 780, y ejecutar ese programa.
- La rutina mantiene los ejercicios 4 semanas y cambia el orden cada semana. La duración cuenta calentamiento, preparación, ejercicios por lado y descansos.
- El lector de códigos es propio porque Safari en iPhone no trae uno. Lee EAN-13, EAN-8 y UPC-A. Si duda entre dos números prefiere no leer, para no anotar otro producto.
- Nadie ha certificado los ejercicios ni las comidas: los estudios respaldan las reglas generales, y los textos de cada ejercicio los escribió la IA.
- Las versiones anteriores están en `../respaldos/`.
- Probar siempre en http://127.0.0.1:4173, no en localhost: ahí están los datos reales.
