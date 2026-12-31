# Evidencia científica de Fruta Fit

Revisión del 31-12-2026, hecha por una IA. **No reemplaza la revisión de un nutricionista ni de un profesional del ejercicio.**

Método: se leyó el resumen oficial en PubMed (o la página institucional) de cada fuente y se comparó con lo que hace el código. Salvo donde se indica, **no se leyó el artículo completo**.

Significado de "Representa bien": si el código hace lo que la fuente sostiene, no si es adecuado para una persona concreta.

## Energía y alimentación

| Fuente | Tipo y población | Qué respalda de verdad | Límites | Qué la usa | ¿Representa bien? |
|---|---|---|---|---|---|
| National Academies, 2023. *Dietary Reference Intakes for Energy*. DOI 10.17226/26818. Ecuaciones leídas en [Health Canada](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/equations-estimate-energy-requirement.html) | Referencia institucional. Ecuaciones por sexo y nivel de actividad, desde 19 años | Estimación de la energía diaria de un adulto | Promedios poblacionales. El informe señala que no hay una herramienta válida para clasificar la actividad de una persona | `energiaMantenimiento()` | Las ecuaciones, sí. Pasar "cómo es tu día" a un nivel es una **decisión de la app**. A los 18 años se extrapola |
| Mifflin y otros, 1990. PMID [2305711](https://pubmed.ncbi.nlm.nih.gov/2305711/), DOI 10.1093/ajcn/51.2.241 | Estudio original. 498 personas sanas de 19 a 78 años, Estados Unidos | Energía en reposo (R² 0,71) | Antigua. No mide el gasto total | `gastoReposo()`, solo como control | Sí. Antes se multiplicaba por 1,2 **sin fuente**: retirado |
| Frankenfield y otros, 2005. PMID [15883556](https://pubmed.ncbi.nlm.nih.gov/15883556/), DOI 10.1016/j.jada.2005.02.005 | Revisión sistemática. Adultos con y sin obesidad | Mifflin fue la más confiable de cuatro fórmulas | Errores individuales notables. Pocos datos de mayores y grupos étnicos | Justifica mostrar rangos | Sí. El ±10 % que se muestra es una decisión de la app |
| Morton y otros, 2018. PMID [28698222](https://pubmed.ncbi.nlm.nih.gov/28698222/), DOI 10.1136/bjsports-2017-097608 | Metaanálisis. 49 estudios, 1.863 adultos sanos que entrenan | Sobre 1,62 g/kg/día no hubo más ganancia de masa magra, en promedio | Solo con entrenamiento de fuerza. Un autor declara fondos de la industria láctea. Tiene fe de erratas (2020) | `prot` en `OBJETIVOS` | Sí: 1,6 g por kilo de peso real, y 1,7 en recomposición. Antes se calculaba sobre un peso menor y quedaba corta |
| Jäger y otros, 2017. PMID [28642676](https://pubmed.ncbi.nlm.nih.gov/28642676/), DOI 10.1186/s12970-017-0177-8 | Posición de la ISSN | 1,4 a 2 g/kg/día alcanza para la mayoría de quienes entrenan | Opinión de expertos. Vínculos con la industria | Rango de proteína | Sí |
| Iraki y otros, 2019. PMID [31247944](https://pubmed.ncbi.nlm.nih.gov/31247944/), DOI 10.3390/sports7070154 | Revisión narrativa. Fisicoculturistas | Aumento de 10 a 20 % de energía fuera de temporada | No es población general | Aumentos de 5, 8 y 10 % | Parcial: la app usa **menos**, por prudencia. Esas cifras no salen del estudio |
| AHA/ACC/TOS, 2013 (Jensen y otros). PMID [24222017](https://pubmed.ncbi.nlm.nih.gov/24222017/) | Guía clínica. Adultos con sobrepeso u obesidad | Déficit de 500 o 750 kcal al día, entre otras opciones. Se leyó en reproducciones de la guía, no en el texto completo | Pensada para atención de salud | `LIMITE_BAJAR` (20 %, máximo 500 kcal, desde IMC 25) | Sí. Se usa el valor menor. El 20 % es decisión de la app |
| Murphy y Koehler, 2022. PMID [34623696](https://pubmed.ncbi.nlm.nih.gov/34623696/), DOI 10.1111/sms.14075 | Metaanálisis y metarregresión | Un déficit cercano a 500 kcal al día frenó la ganancia de masa magra. Sugiere no pasarse de eso para conservarla | Promedios | Máximo de 500 kcal | Sí |
| Garthe y otros, 2011. PMID [21558571](https://pubmed.ncbi.nlm.nih.gov/21558571/), DOI 10.1123/ijsnem.21.2.97 | Ensayo, 24 deportistas de élite | Con 19 % menos de energía subió la masa magra; con 30 % menos, no | Muy pocas personas, muy entrenadas | Apoya el 20 % | Parcial: otra población |
| Longland y otros, 2016. PMID [26817506](https://pubmed.ncbi.nlm.nih.gov/26817506/), DOI 10.3945/ajcn.115.119339 | Ensayo, 40 hombres jóvenes, 4 semanas | Con 2,4 g/kg de proteína bajaron grasa y ganaron masa magra a la vez | Déficit de 40 % y 6 días de ejercicio intenso, muy controlado | Muestra que la recomposición es posible | Parcial: la app **no** usa ese déficit ni esa proteína |
| Guías Alimentarias para Chile, MINSAL, 2022 ([anuncio](https://www.minsal.cl/ministerio-de-salud-presenta-actualizacion-de-las-guias-alimentarias-para-chile/)) | Guía oficial | Agua, legumbres, lácteos, pescados, alimentos frescos | Mensajes generales | Hábitos del día y consejos | Sí. Se retiraron frecuencias exactas que no salían de esa guía |
| Simpson y Mazzeo, 2017. PMID [28214452](https://pubmed.ncbi.nlm.nih.gov/28214452/), DOI 10.1016/j.eatbeh.2017.02.002 | Transversal. 493 universitarios | Contar calorías con apps se asoció a más preocupación alimentaria | Asociación, no causa. Preliminar | Modo sin números | Sí |
| McCaig y otros, 2020. PMID [31762064](https://pubmed.ncbi.nlm.nih.gov/31762064/), DOI 10.1002/eat.23205 | Cualitativo. 1.695 comentarios de foros | Cómo personas con síntomas usan estas apps y esquivan sus límites | No representa a todas las personas | Bloqueo de números con trastornos alimentarios | Sí, como motivo de prudencia |

## Entrenamiento

| Fuente | Tipo y población | Qué respalda de verdad | Límites | Qué la usa | ¿Representa bien? |
|---|---|---|---|---|---|
| ACSM, 2026 (Currier y otros). PMID [41843416](https://pubmed.ncbi.nlm.nih.gov/41843416/), DOI 10.1249/MSS.0000000000003897 | Revisión de 137 revisiones, más de 30.000 adultos sanos | Fuerza: 2 sesiones por semana o más. Tamaño: 10 series semanales o más. Llegar al fallo no mejora de forma consistente | Adultos sanos | Volumen y consejos | Sí |
| ACSM, 2009. PMID [19204579](https://pubmed.ncbi.nlm.nih.gov/19204579/), DOI 10.1249/MSS.0b013e3181915670 | Posición institucional | 2–3, 3–4 y 4–5 días según experiencia | **Superada por la de 2026** | `consejoDias()` | Sí, como orientación |
| Schoenfeld y otros, 2019. PMID [30558493](https://pubmed.ncbi.nlm.nih.gov/30558493/) | Metaanálisis, 25 estudios | A igual volumen, la frecuencia casi no cambia el tamaño muscular | Estudios cortos | Reparto semanal | Sí |
| Pelland y otros, 2026. PMID [41343037](https://pubmed.ncbi.nlm.nih.gov/41343037/), DOI 10.1007/s40279-025-02344-w | Metarregresión, 67 estudios, 2.058 personas | Más series suman, cada vez menos. Contar medio punto las series indirectas | 79 % hombres, edad media 25 | `volumen()` | Sí |
| Baz-Valle y otros, 2022. PMID [35291645](https://pubmed.ncbi.nlm.nih.gov/35291645/) | Revisión, 7 estudios | 12 a 20 series semanales en hombres jóvenes entrenados | No aplica a principiantes | Ninguna | **Retirada de la app**: se citaba sin aclarar su población |
| Remmert y otros, 2026. PMID [43155272](https://pubmed.ncbi.nlm.nih.gov/43155272/), DOI 10.1007/s40279-026-02590-6 | Metarregresión | Sobre unas 11 series por músculo en una sesión se gana menos | Los autores dicen que no es un límite | Tope de series por sesión | Parcial: los topes 16, 22 y 28 son decisión de la app |
| Iversen y otros, 2021. PMID [34125411](https://pubmed.ncbi.nlm.nih.gov/34125411/), DOI 10.1007/s40279-021-01490-1 | Revisión narrativa | Mínimo 4 series semanales por músculo. Las superseries ahorran cerca de la mitad del tiempo | Poca evidencia a largo plazo | Parejas, rutinas cortas y calentar con el primer ejercicio | Sí |
| Kassiano y otros, 2022. PMID [35438660](https://pubmed.ncbi.nlm.nih.gov/35438660/) | Revisión, 8 estudios, 241 hombres jóvenes | Variar con orden ayuda; hacerlo en exceso puede perjudicar | Solo hombres jóvenes | Bloques de 4 semanas | Parcial: "4 semanas" es decisión de la app |
| Nunes y otros, 2021. PMID [32077380](https://pubmed.ncbi.nlm.nih.gov/32077380/) | Metaanálisis, 11 estudios | Se gana más fuerza en lo que va primero | Sin diferencia en tamaño | Orden semanal | Sí |
| Pallarés y otros, 2021. PMID [34170576](https://pubmed.ncbi.nlm.nih.gov/34170576/) | Metaanálisis, 16 estudios | Recorrido completo: más fuerza, y más tamaño en piernas | Poca diferencia en arquitectura muscular | Textos técnicos | Sí |
| Schoenfeld y otros, 2017. PMID [28834797](https://pubmed.ncbi.nlm.nih.gov/28834797/) | Metaanálisis, 21 estudios | Tamaño similar con cargas bajas y altas | Series al fallo. La fuerza máxima mejora más con cargas altas | Rangos con banda o sin peso | Parcial: la app pide dejar 1 a 3 repeticiones, no llegar al fallo |
| Kotarsky y otros, 2018. PMID [29466268](https://pubmed.ncbi.nlm.nih.gov/29466268/) | Ensayo, 23 hombres, 4 semanas | Flexiones progresivas y press de banca mejoraron la fuerza | Muy chico. Sin cambio de grosor muscular | Flexiones en casa | Sí, con ese límite |
| Snyder y Leech, 2009. PMID [19826307](https://pubmed.ncbi.nlm.nih.gov/19826307/) | Experimento, 8 mujeres | Una instrucción aumentó la actividad del dorsal en ese momento | Mide señal eléctrica, no crecimiento | Ninguna | **Retirada de la app**: muestra demasiado chica |
| OMS, 2020 (Bull y otros). PMID [33239350](https://pubmed.ncbi.nlm.nih.gov/33239350/), DOI 10.1136/bjsports-2020-102955 | Guía oficial | 150 a 300 minutos de actividad moderada y ejercicios de fuerza | General | Hábito "me moví" y días suaves | Sí |

## Seguridad de alimentos

- **Alérgenos:** Resolución Exenta 427/2010 del MINSAL, leída completa ([BCN](https://www.bcn.cl/leychile/navegar?idNorma=1014985)), y su complemento, la 817/2012. La app agrega sésamo y moluscos.
- **Temperaturas:** 74 °C aves, 71 °C carne molida, 63 °C carnes enteras y pescado. Provienen de [FoodSafety.gov](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures) y FSIS. Su sitio bloqueó la lectura automática, así que se confirmaron en resúmenes de búsqueda de esas mismas instituciones y de universidades. Falta contrastarlas con la norma chilena.

## Error encontrado en las referencias

La ecuación para adolescentes se citaba como "Institute of Medicine", con un enlace a PMC5681795. Ese artículo (England y otros, 2017) trata sobre **sobrevivientes de leucemia infantil** y solo copia la ecuación en una tabla. Además, el informe de 2023 la reemplazó. Se retiraron la ecuación y el enlace.

## Corrección del 31-12-2026: el gasto se inflaba al entrenar

La app subía un nivel de actividad completo (unas 220 kcal) por entrenar 3 días. Según Health Canada, "poco activo" equivale a caminar **además** 60 a 80 minutos al día, así que no correspondía. Ahora el nivel sale solo de cómo es el día. El gasto de unas sesiones de fuerza no se suma: queda dentro del error de la fórmula.

## Reglas sin respaldo suficiente

Son decisiones de la app. En el código llevan `(*)`.

| Regla | Valor | Qué se hizo |
|---|---|---|
| Ajuste automático según el peso | ±150 kcal | **Desactivado** |
| Tope para subir, y para bajar con IMC menor de 25 | 10 % o 300 kcal | Activo, elegido por prudencia |
| Peso usado para la proteína | Real, hasta IMC 30 | Activo |
| Límites de la meta propia | Desde el reposo estimado (mínimo 1.500 en hombres y 1.200 en mujeres) hasta 25 % sobre el gasto; proteína de 0,8 a 2,2 g/kg | Activo |
| Aumentos por objetivo | 5, 8 y 10 % | Activos dentro del tope |
| Límites para mostrar una meta | 1.200 a 4.500 kcal, y 1,1 veces el reposo | Activo: fuera de eso no hay meta |
| Rango de medidas donde se calcula | IMC de 17 a 40 | Activo. No se muestra |
| Nivel de actividad según el día | 3 niveles | Activo. "Muy activo" nunca se asigna |
| Grasa 28 % de la energía | Fijo | Activo |
| Zonas que carga cada ejercicio | Tabla propia | Activo. Solo sirve para excluir |
| Tiempos por repetición y transición | 3,5 s y 45 s | Activo |
