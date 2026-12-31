# Auditoría de Fruta Fit

Fecha: 31-12-2026. Versión revisada: `cee91af` (la publicada). Rama de trabajo: `auditoria-seguridad`.
Respaldo previo: `../respaldos/fruta-fit-v3-cee91af/` y `../respaldos/fruta-fit-v3-cee91af.bundle` (historial completo de Git).

Esta auditoría la hizo una IA revisando código y fuentes públicas. **No es una validación clínica, profesional ni legal.**

Cada problema se reprodujo o se leyó en el código **antes** de corregirlo. La columna "Estado" se actualizó después.

## Dependencias entre módulos (versión revisada)

- `app.js` usa todos los demás. Guarda los datos, dibuja las pantallas y maneja los botones.
- `comidas.js` → `calculos.js`, `recetas.js`. `productos.js` → `alimentos.js`.
- `clase.js` → `figura.js`, `guias.js`, `cocina.js`.
- `ia.js` y `enlinea.js` son los únicos con conexiones externas (Google y Open Food Facts).
- `ejercicios.js`, `barras.js`, `frutas.js` y `fuentes.js` no dependen de otros.

## Problemas encontrados

### Críticos

| Id | Problema | Cómo se comprobó | Estado |
|---|---|---|---|
| C1 | `analizarHabitos()` recomienda alimentos restringidos. Con alergia al huevo y huevo marcado como habitual decía "Sigue así: Huevos". | Ejecutado: `mas = ['Huevos']` con `evita = ['huevo','lacteo']` | Corregido |
| C2 | Los consejos nombran otros alimentos restringidos. Con alergia a lácteos, el consejo del queso proponía quesillo. | Ejecutado | Corregido |
| C3 | Cuatro recetas indican "salsa de soya" en el texto sin declararla como ingrediente: contiene soya y normalmente trigo. Aparecían con "gluten" evitado. | Búsqueda en las 117 recetas | Corregido: se quitó de las 4 recetas |
| C4 | No existían alergias a soya, sésamo ni mariscos. El tofu y la bebida de soya no tenían marca, el hummus no declaraba sésamo, y los camarones figuraban como pescado. | Lectura de `ALIMENTOS` | Corregido |
| C5 | Los alimentos con ingredientes desconocidos (649 del catálogo, 8.552 productos, IA y propios) se mostraban sin ninguna advertencia a personas alérgicas. | Lectura | Corregido: advierte "Sin confirmar" |
| C6 | Embarazo, trastornos alimentarios y enfermedades iban en una sola pregunta, y responder "Sí" igual entregaba meta de calorías, peso y objetivos. | Lectura de `evaluar()` | Corregido: 6 preguntas separadas y modo de hábitos |

### Altos

| Id | Problema | Cómo se comprobó | Estado |
|---|---|---|---|
| A1 | El gasto diario salía muy bajo. Multiplicador 1,2 sin fuente. Hombre de 70 kg, 175 cm, 30 años, sentado: la app daba 1.980 kcal y la ecuación de 2023, 2.553. Con "bajar" quedaba en 1.680, casi igual al reposo (1.649). | Ejecutado | Corregido: ecuaciones de 2023 |
| A2 | La única protección de la meta era no bajar del gasto en reposo. | Lectura de `calcularMetas()` | Corregido: topes según el caso, y nunca cerca del reposo |
| A3 | Menores de 14 a 17 años recibían metas de calorías, objetivos de peso y ajustes. | Lectura | Corregido: sin metas ni números |
| A4 | Ajuste automático de ±150 kcal según el peso, sin fuente para esa cifra. | Lectura de `sugerirAjuste()` | Desactivado |
| A5 | La IA recibía "Eres nutricionista en Chile" y calculaba ella misma calorías y nutrientes. | Lectura de `ia.js` | Corregido: la IA nueva funciona en el teléfono y solo propone nombres |
| A6 | Una respuesta incompleta de la IA se convertía en ceros, y aceptaba 1.000.000.000 kcal. | Ejecutado | Corregido: la IA ya no entrega números |
| A7 | La clave de Gemini se guardaba y usaba en el navegador. Además, los términos actuales de Google prohíben apps que puedan usar menores de 18, el uso como consumidor final y el consejo médico. | Lectura del código y de los términos | Corregido: sin clave, sin servidor y sin Google |
| A8 | Recuperar un respaldo reemplazaba los datos y después fallaba con `Assignment to constant variable`, así que decía "no es un respaldo" cuando ya lo había aplicado. | Ejecutado | Corregido |
| A9 | Si los datos guardados se dañaban, la app partía de cero y al guardar los borraba para siempre. | Lectura | Corregido: queda una copia |
| A10 | Los respaldos importados no se validaban: textos en campos numéricos llegaban a la pantalla sin escapar. | Lectura de `vistaPerfil()` | Corregido |
| A11 | La duración prometida no contaba transiciones, ni el doble de trabajo de los ejercicios por pierna o brazo. Una rutina de 15 minutos duraba cerca de 24. | Ejecutado (peor caso: 1,58 veces) | Corregido |
| A12 | No se preguntaba por lesiones ni limitaciones al armar la rutina. | Lectura | Corregido |
| A13 | Si se quitaban todos los ejercicios posibles, la pestaña Rutina dejaba de funcionar. | Ejecutado: `Cannot read properties of undefined` | Corregido |
| A14 | La ecuación de adolescentes se citaba como "Institute of Medicine", pero el enlace llevaba a un estudio sobre sobrevivientes de leucemia infantil que solo la copia en una tabla. | Leído en PubMed Central | Corregido: ecuación y enlace retirados |
| A15 | Con pocas recetas compatibles, el menú recalculaba lo mismo una y otra vez y la app podía congelarse. **Se encontró después, al probar 800 perfiles.** | Ejecutado: más de 2 minutos sin terminar | Corregido: menos de 1,5 s en cada caso probado |
| A16 | Entrenar 3 días subía el gasto unas 220 kcal sin corresponder, la rebaja era de solo 300 kcal y no existía la recomposición corporal. **Lo encontró Benjamín al usar la versión 4.** | Reproducido con 93 kg, 175 cm y 21 años | Corregido |

### Medios

| Id | Problema | Estado |
|---|---|---|
| M1 | La proteína de 1,8 g/kg supera el punto (1,62) desde el cual Morton 2018 no vio ganancia extra, y se aplicaba aunque la persona no entrenara. | Corregido |
| M2 | Se clasificaba a la persona según su IMC ("eso es bajo peso", "rango saludable"). | Corregido: ya no se muestra |
| M3 | El aceite se mostraba en ml usando valores por 100 g (cerca de 8 % de error). | Corregido |
| M4 | La lista de compras usaba la parte comestible como peso total: faltaba fruta y verdura con cáscara. | Corregido con factores aproximados (pendiente) |
| M5 | 557 alimentos comunes no tienen fuente documentada y la app no lo decía con claridad. | Parcial: ahora se avisa. Falta conseguir fuentes |
| M6 | Buscar un código de barras enviaba el número a internet automáticamente, sin preguntar. | Corregido: pregunta antes |
| M7 | Principiantes recibían peso muerto, swing, sentadilla y press de banca con barra. | Corregido |
| M8 | No se registraban peso ni repeticiones, y los descansos no se podían cambiar. | Corregido |
| M9 | La cocción del pollo se juzgaba por el color del jugo, que no es un método confiable. | Corregido: temperatura |
| M10 | Si ninguna receta era compatible, la comida desaparecía del menú sin explicación. | Corregido |
| M11 | "Carnes" quitaba solo carne: una persona vegetariana seguía recibiendo pescado, y no existía la opción vegana. | Corregido |
| M12 | En `github.io`, cualquier otra página publicada en la misma cuenta puede leer los datos guardados. | **Pendiente**: necesita un dominio propio |
| M13 | La clase de ejercicios afirmaba cosas sin respaldo ("Eso protege tu espalda", "Debe quemar"). | Corregido |

### Bajos

| Id | Problema | Estado |
|---|---|---|
| B1 | Los números se leían a medias: "70abc" valía 70 y "1.234,5" valía 1,234. | Corregido |
| B2 | "Borrar todo" no contemplaba copias de datos dañados. | Corregido |
| B3 | El cuestionario inicial tenía 10 pantallas, y 15 con ejercicio en casa. | Mejorado: 7 y 13. Con el modo de hábitos, 2 menos |
| B4 | No había opción de ocultar calorías y peso. | Corregido |
| B5 | Una fuente figuraba como preimpresión y ya se publicó en una revista. | Corregido |

## Lo que estaba bien

- No hay claves privadas en el código ni en el historial de Git (se buscó en todos los commits).
- Las 18 referencias existen. Autores y años coinciden, salvo el enlace de A14.
- La base de 8.552 productos no tiene códigos repetidos, valores negativos ni sumas imposibles.
- Los textos escritos por la persona se escapaban antes de mostrarse (salvo lo de A10).
- Las fotos se redibujan antes de enviarse, lo que elimina la ubicación y otros metadatos.

## Qué queda abierto

Los riesgos pendientes y lo que debe revisar cada profesional están en `PENDIENTES_PROFESIONALES.md`. Las pruebas, en `PRUEBAS.md`.
