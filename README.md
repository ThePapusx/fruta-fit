# Fruta Fit

App personal de comida y ejercicio para iPhone. Es una app web instalable (PWA), sin librerías.

- Probar: `npm start` y abrir http://localhost:4173
- Tests: `npm test`

| Archivo | Qué hace |
|---|---|
| `js/calculos.js` | Calorías, macros, objetivos y ajuste por peso |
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
| `js/ia.js` | Análisis de fotos con Gemini |
| `js/app.js` | Pantallas y botones |
| `js/barras.js` | Lector de códigos de barras con la cámara |
| `js/fuentes.js` | Estudios usados |

## Decisiones
- Los datos y la clave de Gemini quedan solo en el teléfono. La clave no va en el código ni en el respaldo.
- Menores de 18: sin opción de comer menos y sin fotos con IA (Google exige 18 años).
- La fruta se llena con las calorías; al pasarse de la meta no hay rojo ni regaños.
- Los valores de alimentos son aproximados. Los factores de actividad y porcentajes por objetivo son puntos de partida que se corrigen con el peso semanal.
- Los mini videos los dibuja la app: no pesan, funcionan sin internet y no gastan créditos. Para revisarlos: `herramientas/ver-videos.html` y `herramientas/ver-cocina.html`.
- En `alimentos.js`, un `*` indica valores leídos de una etiqueta. El resto es aproximado.
- `datos/productos-cl.txt` sale del archivo oficial de descarga de Open Food Facts, no de recorrer su web. Es una base derivada con licencia ODbL: hay que mantener el crédito y la licencia. La `a` al final de una fila significa valores aproximados.
- Para actualizarla: bajar `en.openfoodfacts.org.products.csv.gz` (1,6 GB, https://world.openfoodfacts.org/data), dejar las columnas que usa `herramientas/crear-productos.mjs` y las filas con país `en:chile` o código 780, y ejecutar ese programa.
- La rutina mantiene los ejercicios 4 semanas y cambia el orden cada semana. Los minutos por serie son una estimación de la app; los límites vienen de los estudios de `js/fuentes.js`.
- El lector de códigos es propio porque Safari en iPhone no trae uno. Lee EAN-13, EAN-8 y UPC-A. Si duda entre dos números prefiere no leer, para no anotar otro producto.
- Nadie ha certificado los ejercicios ni las comidas: los estudios respaldan las reglas generales, y los textos de cada ejercicio los escribió la IA.
- Las versiones anteriores están en `../respaldos/`.
- Probar siempre en http://127.0.0.1:4173, no en localhost: ahí están los datos reales.
