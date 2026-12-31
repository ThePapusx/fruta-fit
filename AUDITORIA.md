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
| C1 | `analizarHabitos()` recomienda alimentos restringidos. Con alergia al huevo y huevo marcado como habitual decía "Sigue así: Huevos". | Ejecutado: `mas = ['Huevos']` con `evita = ['huevo','lacteo']` | @C1 |
| C2 | Los consejos nombran otros alimentos restringidos. Con alergia a lácteos, el consejo del queso proponía quesillo. | Ejecutado | @C2 |
| C3 | Cuatro recetas indican "salsa de soya" en el texto sin declararla como ingrediente: contiene soya y normalmente trigo. Aparecían con "gluten" evitado. | Búsqueda en las 107 recetas | @C3 |
| C4 | No existían alergias a soya, sésamo ni mariscos. El tofu y la bebida de soya no tenían marca, el hummus no declaraba sésamo, y los camarones figuraban como pescado. | Lectura de `ALIMENTOS` | @C4 |
| C5 | Los alimentos con ingredientes desconocidos (649 del catálogo, 8.552 productos, IA y propios) se mostraban sin ninguna advertencia a personas alérgicas. | Lectura | @C5 |
| C6 | Embarazo, trastornos alimentarios y enfermedades iban en una sola pregunta, y responder "Sí" igual entregaba meta de calorías, peso y objetivos. | Lectura de `evaluar()` | @C6 |

### Altos

| Id | Problema | Cómo se comprobó | Estado |
|---|---|---|---|
| A1 | El gasto diario salía muy bajo. Multiplicador 1,2 sin fuente. Hombre de 70 kg, 175 cm, 30 años, sentado: la app daba 1.980 kcal y la ecuación de 2023, 2.553. Con "bajar" quedaba en 1.680, casi igual al reposo (1.649). | Ejecutado | @A1 |
| A2 | La única protección de la meta era no bajar del gasto en reposo. | Lectura de `calcularMetas()` | @A2 |
| A3 | Menores de 14 a 17 años recibían metas de calorías, objetivos de peso y ajustes. | Lectura | @A3 |
| A4 | Ajuste automático de ±150 kcal según el peso, sin fuente para esa cifra. | Lectura de `sugerirAjuste()` | @A4 |
| A5 | La IA recibía "Eres nutricionista en Chile" y calculaba ella misma calorías y nutrientes. | Lectura de `ia.js` | @A5 |
| A6 | Una respuesta incompleta de la IA se convertía en ceros, y aceptaba 1.000.000.000 kcal. | Ejecutado | @A6 |
| A7 | La clave de Gemini se guardaba y usaba en el navegador. Además, los términos actuales de Google prohíben apps que puedan usar menores de 18, el uso como consumidor final y el consejo médico. | Lectura del código y de los términos | @A7 |
| A8 | Recuperar un respaldo reemplazaba los datos y después fallaba con `Assignment to constant variable`, así que decía "no es un respaldo" cuando ya lo había aplicado. | Ejecutado | @A8 |
| A9 | Si los datos guardados se dañaban, la app partía de cero y al guardar los borraba para siempre. | Lectura | @A9 |
| A10 | Los respaldos importados no se validaban: textos en campos numéricos llegaban a la pantalla sin escapar. | Lectura de `vistaPerfil()` | @A10 |
| A11 | La duración prometida no contaba transiciones, ni el doble de trabajo de los ejercicios por pierna o brazo. Una rutina de 15 minutos duraba cerca de 24. | Ejecutado (peor caso: 1,58 veces) | @A11 |
| A12 | No se preguntaba por lesiones ni limitaciones al armar la rutina. | Lectura | @A12 |
| A13 | Si se quitaban todos los ejercicios posibles, la pestaña Rutina dejaba de funcionar. | Ejecutado: `Cannot read properties of undefined` | @A13 |
| A14 | La ecuación de adolescentes se citaba como "Institute of Medicine", pero el enlace llevaba a un estudio sobre sobrevivientes de leucemia infantil que solo la copia en una tabla. | Leído en PubMed Central | @A14 |

### Medios

| Id | Problema | Estado |
|---|---|---|
| M1 | La proteína de 1,8 g/kg supera el punto (1,62) desde el cual Morton 2018 no vio ganancia extra, y se aplicaba aunque la persona no entrenara. | @M1 |
| M2 | Se clasificaba a la persona según su IMC ("eso es bajo peso", "rango saludable"). | @M2 |
| M3 | El aceite se mostraba en ml usando valores por 100 g (cerca de 8 % de error). | @M3 |
| M4 | La lista de compras usaba la parte comestible como peso total: faltaba fruta y verdura con cáscara. | @M4 |
| M5 | 557 alimentos comunes no tienen fuente documentada y la app no lo decía con claridad. | @M5 |
| M6 | Buscar un código de barras enviaba el número a internet automáticamente, sin preguntar. | @M6 |
| M7 | Principiantes recibían peso muerto, swing, sentadilla y press de banca con barra. | @M7 |
| M8 | No se registraban peso ni repeticiones, y los descansos no se podían cambiar. | @M8 |
| M9 | La cocción del pollo se juzgaba por el color del jugo, que no es un método confiable. | @M9 |
| M10 | Si ninguna receta era compatible, la comida desaparecía del menú sin explicación. | @M10 |
| M11 | "Carnes" quitaba solo carne: una persona vegetariana seguía recibiendo pescado, y no existía la opción vegana. | @M11 |
| M12 | En `github.io`, cualquier otra página publicada en la misma cuenta puede leer los datos guardados. | @M12 |
| M13 | La clase de ejercicios afirmaba cosas sin respaldo ("Eso protege tu espalda", "Debe quemar"). | @M13 |

### Bajos

| Id | Problema | Estado |
|---|---|---|
| B1 | Los números se leían a medias: "70abc" valía 70 y "1.234,5" valía 1,234. | @B1 |
| B2 | "Borrar todo" no contemplaba copias de datos dañados. | @B2 |
| B3 | El cuestionario inicial tenía hasta 16 pantallas. | @B3 |
| B4 | No había opción de ocultar calorías y peso. | @B4 |
| B5 | Una fuente figuraba como preimpresión y ya se publicó en una revista. | @B5 |

## Lo que estaba bien

- No hay claves privadas en el código ni en el historial de Git (se buscó en todos los commits).
- Las 18 referencias existen. Autores y años coinciden, salvo el enlace de A14.
- La base de 8.552 productos no tiene códigos repetidos, valores negativos ni sumas imposibles.
- Los textos escritos por la persona se escapan antes de mostrarse.
- Las fotos se redibujan antes de enviarse, lo que elimina la ubicación y otros metadatos.
