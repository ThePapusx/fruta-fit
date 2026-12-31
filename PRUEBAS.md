# Pruebas de Fruta Fit

Ejecutadas el 31-12-2026 en Windows 10, Node 26 y Microsoft Edge sin ventana, con tamaño de iPhone (390 × 844).
Todos los perfiles son ficticios. Ninguna prueba se conecta a Google.

**Que las pruebas pasen no significa que la app sea clínicamente segura.** Solo muestra que hace lo que dice el código.

| Grupo | Comando | Resultado |
|---|---|---|
| Lógica, datos, IA y servidor | `npm test` | **74 de 74** |
| Interfaz en navegador | `npm run test:interfaz` | **36 de 36** |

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
| Respuesta de Gemini incompleta, absurda, o foto sin comida | `ia`, `ia-y-acceso` |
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

## Errores que encontraron las pruebas

- El menú podía congelar la app con pocas recetas posibles (A15).
- Durante esta actualización, un menor de edad no podía terminar el cuestionario. Se corrigió antes de publicar.

## Lo que NO se probó

- Un iPhone real con esta versión: instalación, cámara, voz y compartir el respaldo.
- La API verdadera de Gemini y el servidor en internet.
- Un lector de pantalla real. Solo se revisaron nombres, etiquetas, tamaño de botones, contraste y desborde a 320 y 390 píxeles.
- La técnica de cada ejercicio: las pruebas revisan la geometría del dibujo, no si la técnica es correcta.
- Los valores nutricionales contra un laboratorio o una tabla oficial.
