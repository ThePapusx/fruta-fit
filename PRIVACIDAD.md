# Privacidad y datos de Fruta Fit

Inventario preparado para una revisión legal. **No es una certificación de cumplimiento ni asesoría jurídica.** Fecha: 31-12-2026.

## Inventario

| Dato | ¿Sensible? | Para qué | Dónde queda | ¿Sale del teléfono? |
|---|---|---|---|---|
| Nombre (opcional) | No | Saludo | Teléfono | No |
| Fecha de nacimiento | Personal | Saber si es adulto y estimar energía | Teléfono | No |
| Peso, altura, fórmula (hombre, mujer u otro), actividad | Relacionado con salud | Estimar energía. **Solo se piden a quien recibe una meta** | Teléfono | No |
| Situaciones de salud (6 opciones, "ninguna" o "prefiero no responder") | **Sí** | Limitar funciones | Teléfono | No |
| Alergias, intolerancias, alimentación, religión o cultura | **Sí** (salud y creencias) | Filtrar sugerencias | Teléfono | No |
| Zonas de cuidado al entrenar | **Sí** | Excluir ejercicios | Teléfono | No |
| Comidas, hábitos, favoritos | Pueden revelar salud | Registro | Teléfono | No |
| Peso histórico y medidas (opcionales) | Relacionado con salud | Progreso | Teléfono | No |
| Entrenamientos | Personal | Historial | Teléfono | No |
| Palabra buscada o código de barras | No por sí solos | Buscar un producto | No se guarda la búsqueda | **Sí**, a Open Food Facts, solo al tocar "Buscar en internet" |
| Imagen de la cámara al escanear | Podría mostrar personas | Leer el código | No se guarda | No |
| Foto del plato | Podría mostrar personas | Reconocer alimentos | No se guarda | No: se mira dentro del teléfono |
| Dirección IP | Personal | Entregar la página | GitHub | Sí, a GitHub Pages (y a Open Food Facts si se busca) |

No hay cuentas, publicidad, analítica, cookies propias ni servidor activo.

## Medidas aplicadas

- La clave de Gemini se eliminó del código, de los datos guardados, de las copias y de los respaldos. La página ya no puede conectarse a Google.
- La IA de fotos (TinyCLIP, Microsoft, licencia MIT) funciona dentro del teléfono. No usa clave, cuenta ni servidor. Se baja una vez desde la misma página (40 MB), solo si la persona acepta, y se comprueba que el archivo no venga cambiado.
- El servidor intermediario que se había diseñado se retiró porque ya no hace falta. Quedó en el historial de Git (`40bc3fa`).
- Los respaldos importados se validan campo por campo, con tope de 5 MB.
- "Borrar todos mis datos" elimina los datos y sus copias. No borra respaldos que la persona guardó aparte.
- Al actualizar desde una versión anterior queda una copia de los datos en el mismo teléfono (`frutafit-copia`), sin la clave.

## Riesgos que siguen

1. **Los datos no están cifrados.** Quien use el teléfono desbloqueado puede verlos, y el respaldo es un archivo legible.
2. **Dominio compartido.** Cualquier página publicada en la misma cuenta de `github.io` puede leer estos datos. Para vender la app hace falta un dominio propio.
3. Safari puede borrar los datos de una web que no se usa. Conviene instalarla y hacer respaldos.
4. La app no puede comprobar la edad ni las respuestas.

## Marco legal chileno para revisar

- **Hoy rige la Ley 19.628.**
- **Ley 21.719** (nueva ley de datos): según la [Ley 21.855](https://www.bcn.cl/leychile/navegar?idLey=21855), publicada el 23-11-2026, entra en vigencia el **15 de octubre de 2027**. Se confirmó en resúmenes de la BCN y del Diario Oficial, no leyendo el texto completo.
- Los datos de salud y las creencias son sensibles y tienen reglas más estrictas.
- Falta confirmar en el texto oficial las edades y condiciones para datos de adolescentes. La app admite desde 14 años.
- Falta definir quién es responsable, cómo pedir acceso o eliminación, y si guardar todo en el teléfono cambia las obligaciones.

## Gemini ya no se usa

Sus [términos](https://ai.google.dev/gemini-api/terms) exigen 18 años, prohíben apps que probablemente usen menores e indican que no es para consumo. Con una IA local esas reglas ya no aplican. TinyCLIP tiene licencia MIT, que permite vender conservando el aviso (`datos/ojo-licencia.txt`). Se entrenó con imágenes públicas de internet (LAION-400M): conviene que un abogado lo tenga presente.

## Licencia de Open Food Facts

- La base está bajo ODbL 1.0 y su contenido bajo DbCL. Permite uso comercial con condiciones.
- Hay que citar la fuente, mantener la licencia y **ofrecer la base derivada bajo la misma licencia**. La app muestra el crédito, enlaza la licencia y permite descargar `datos/productos-cl.txt`.
- Los 92 alimentos con valores de etiqueta de `js/alimentos.js` también vienen de ahí. Un abogado debe definir si ese archivo es una base derivada.
- Open Food Facts no garantiza exactitud ni permite el uso médico.
- Las marcas se usan solo para identificar productos: falta revisión legal.
