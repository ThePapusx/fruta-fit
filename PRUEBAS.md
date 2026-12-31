# Pruebas de Fruta Fit

Ejecutadas el 31-12-2026 en Windows 10, Node 26 y Microsoft Edge sin ventana, con tamaño de iPhone (390 × 844).
Todos los perfiles son ficticios. Ninguna prueba envía datos a internet.

**Que las pruebas pasen no significa que la app sea clínicamente segura.** Solo muestra que hace lo que dice el código.

| Grupo | Comando | Resultado |
|---|---|---|
| Lógica, datos e IA de fotos | `npm test` | **72 de 72** |
| Interfaz en navegador | `npm run test:interfaz` | **32 de 32** |

Las de interfaz usan el Edge o Chrome del computador con un perfil temporal, sin instalar nada. Fallan también si aparece un error en la consola o una conexión que nadie pidió.

## Escenarios pedidos

| Escenario | Dónde |
|---|---|
| Adulto con datos válidos | `seguridad`, `perfiles` |
| Menor de edad | `seguridad`, `perfiles` |
| Fecha de nacimiento futura | `seguridad`, `perfiles` |
| Peso o altura inválidos | `seguridad`, `perfiles` |
| Decimales con coma y punto | `seguridad`, `perfiles`, `datos` |
| Condición médica, embarazo, lactancia, trastornos alimentarios | `seguridad`, `perfiles` |
| Alergia al huevo con huevo habitual | `seguridad`, `comida` |
| Alergia a lácteos con queso habitual | `seguridad` |
| Varias alergias a la vez | `seguridad`, `comida` |
| Ingredientes desconocidos | `seguridad`, `comida` |
| Sin recetas compatibles | `seguridad`, `comida` |
| Producto sin información nutricional | `ia`, `comida` |
| Respuesta de Gemini incompleta o absurda | Ya no existe: se quitó Gemini. Ahora se prueba un modelo dañado, cortado o cambiado (`ia`) |
| Foto sin comida, foto rota | `ia`, `ia-y-acceso` |
| Fallo de conexión | `ia`, `comida`, `ia-y-acceso`, `sin-conexion` |
| Respaldo corrupto | `datos` |
| Sin equipamiento y rutina de 15 minutos | `seguridad`, `datos` |
| Cambio de fecha y de año | `seguridad`, `datos` |
| Persistencia al recargar | `perfiles`, `datos` |
| Eliminación de datos | `datos` |
| Migración desde versiones anteriores | `datos` |

Los nombres corresponden a `tests/*.test.js` y `tests/interfaz/*.test.mjs`.

## Combinaciones adicionales

- 800 perfiles al azar: menú, sustituciones y consejos en todos; compras en 100.
- 128 combinaciones de alergias y gustos sobre todos los consejos.
- 128 combinaciones de zonas de cuidado, en gimnasio y en casa.
- 2.835 configuraciones de rutina: ninguna dura más de lo prometido ni usa equipo que no hay.

## Cuánto acierta la IA de fotos

Medida el 31-12-2026 con fotos libres de Wikimedia Commons, recortadas igual que en la app. Se descartaron a mano las repetidas y las que no mostraban el plato buscado.

| Resultado | Fotos |
|---|---|
| La primera propuesta es correcta | 38 de 61 (62 %) |
| La correcta está entre las 6 propuestas | 58 de 61 (95 %) |
| Avisa que no es comida | 11 de 11 |

Son **pocas fotos** y de unos 30 alimentos, así que es una idea general, no una garantía. Falló en yogur con fruta y en unos calzones rotos vistos de lejos. Confunde platos parecidos, como lomo a lo pobre y chorrillana, o los tipos de cazuela. Por eso siempre elige la persona.

En este computador demora cerca de 5 segundos con tres recortes. En un iPhone no se midió. La versión del teléfono da el mismo resultado que la original (99,9 % de parecido).

## Errores que encontraron las pruebas

- El menú podía congelar la app con pocas recetas posibles (A15).
- Durante esta actualización, un menor de edad no podía terminar el cuestionario. Se corrigió antes de publicar.

## Lo que NO se probó

- Un iPhone real con esta versión: instalación, cámara, voz y compartir el respaldo.
- La IA de fotos en un iPhone real: tiempo, memoria y luz de tu cocina.
- Un lector de pantalla real. Solo se revisaron nombres, etiquetas, tamaño de botones, contraste y desborde a 320 y 390 píxeles.
- La técnica de cada ejercicio: las pruebas revisan la geometría del dibujo, no si la técnica es correcta.
- Los valores nutricionales contra un laboratorio o una tabla oficial.

## Nota sobre una prueba

La de anotar series se quedó esperando una vez, con el computador muy cargado. Repetida sola tres veces, pasó las tres.
