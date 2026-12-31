// Fuentes en que se basa la app. Se revisaron una por una el 31-12-2026: existencia, autores, año y qué dicen de verdad.
// El detalle (tipo de estudio, población, qué parte del código la usa) está en EVIDENCIA_CIENTIFICA.md.
const pm = id => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const f = (tema, dice, limite, url) => ({ tema, dice, limite, url });
export const FUENTES = [
  f('Energía del día', 'National Academies, 2023. Ecuaciones para estimar la energía que usa un adulto según edad, sexo, altura, peso y actividad.', 'Son promedios de grupos. El propio informe dice que no hay una forma confiable de clasificar la actividad de una persona.', 'https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/equations-estimate-energy-requirement.html'),
  f('Energía en reposo', 'Mifflin y otros, 1990. Fórmula hecha con 498 personas sanas de 19 a 78 años.', 'Aquí solo se usa para detectar resultados raros, no para fijar metas.', pm(2305711)),
  f('Errores de las fórmulas', 'Frankenfield y otros, 2005. Compara fórmulas de energía en reposo: la de Mifflin fue la más confiable.', 'Aun así, puede fallar bastante en una persona. Hay pocos datos de mayores y de varios grupos étnicos.', pm(15883556)),
  f('Cuánta proteína', 'Morton y otros, 2018. Cerca de 1,6 g por kilo al día, más proteína no dio más músculo en promedio.', 'Adultos sanos que entrenan fuerza. No aplica a personas con enfermedad renal.', pm(28698222)),
  f('Proteína y ejercicio', 'Jäger y otros, 2017. Entre 1,4 y 2 g por kilo alcanza para la mayoría de quienes entrenan.', 'Es la postura de una sociedad científica, y varios autores trabajan con la industria.', pm(28642676)),
  f('Subir de peso entrenando', 'Iraki y otros, 2019. Propone un aumento moderado de energía para ganar músculo.', 'Es una revisión de opinión sobre fisicoculturistas. La app usa un aumento menor.', pm(31247944)),
  f('Cuánto rebajar', 'AHA, ACC y The Obesity Society, 2013. Propone restar 500 o 750 kcal al día a adultos con sobrepeso u obesidad que quieren bajar.', 'Es una guía para atención de salud. La app resta 500 como máximo.', pm(24222017)),
  f('Bajar sin perder músculo', 'Murphy y Koehler, 2022. Con rebajas de unas 500 kcal al día deja de aumentar la masa magra; sobre eso, cuesta más conservarla.', 'Es un promedio. Quien recién parte o tiene más grasa puede responder distinto.', pm(34623696)),
  f('Recomposición corporal', 'Longland y otros, 2016. Con mucha proteína y entrenamiento intenso, hombres jóvenes bajaron grasa y ganaron masa magra a la vez.', 'Fueron 40 personas durante 4 semanas, con todo controlado. No se puede esperar lo mismo en casa.', pm(26817506)),
  f('Comida chilena', 'Guías Alimentarias para Chile, Ministerio de Salud, 2022. Agua, legumbres, lácteos, pescados, verduras y comida casera.', 'Son consejos generales para la población.', 'https://www.minsal.cl/ministerio-de-salud-presenta-actualizacion-de-las-guias-alimentarias-para-chile/'),
  f('Apps que cuentan calorías', 'Simpson y Mazzeo, 2017. En 493 estudiantes, usarlas se asoció con más preocupación por la comida.', 'Muestra una relación, no una causa. Por eso puedes ocultar los números.', pm(28214452)),
  f('Guía de fuerza', 'ACSM, 2026. Reúne 137 revisiones: entrenar fuerza ayuda, y unas 10 series semanales por músculo favorecen su crecimiento.', 'Adultos sanos. No considera lesiones ni enfermedades.', pm(41843416)),
  f('Cuántos días entrenar', 'Schoenfeld y otros, 2019. Con el mismo trabajo semanal, la cantidad de días importa poco para el músculo.', 'Los estudios incluidos son cortos.', pm(30558493)),
  f('Días según experiencia', 'ACSM, 2009. De 2 a 3 días al partir, 3 a 4 con experiencia y 4 a 5 en nivel avanzado.', 'La guía de 2026 la actualizó. Se usa solo como orientación.', pm(19204579)),
  f('Cuántas series', 'Pelland y otros, 2026. Más series dan más músculo, pero cada una suma menos.', 'La mayoría de los participantes eran hombres jóvenes.', pm(41343037)),
  f('Series en un mismo día', 'Remmert y otros, 2026. Pasadas unas 11 series por músculo en una sesión se gana cada vez menos.', 'Los autores aclaran que no es un límite y que hay pocos datos con muchas series.', pm(43155272)),
  f('Poco tiempo', 'Iversen y otros, 2021. Mínimo 4 series por músculo a la semana. Alternar ejercicios ahorra cerca de la mitad del tiempo.', 'Es una revisión narrativa.', pm(34125411)),
  f('Cambiar ejercicios', 'Kassiano y otros, 2022. Algo de variación ordenada ayuda; cambiar todo el tiempo puede perjudicar.', 'Ocho estudios, solo con hombres jóvenes.', pm(35438660)),
  f('Qué va primero', 'Nunes y otros, 2021. Se gana más fuerza en lo que se hace al inicio de la sesión.', 'Para el tamaño del músculo el orden casi no cambió nada.', pm(32077380)),
  f('Recorrido completo', 'Pallarés y otros, 2021. El recorrido completo dio más fuerza que el parcial.', 'En tamaño, la ventaja se vio en las piernas.', pm(34170576)),
  f('Poco peso también sirve', 'Schoenfeld y otros, 2017. Cargas bajas y altas dieron un crecimiento parecido.', 'Las series llegaban al fallo. Para fuerza máxima, las cargas altas fueron mejores.', pm(28834797)),
  f('Flexiones en casa', 'Kotarsky y otros, 2018. Flexiones progresivas y press de banca mejoraron la fuerza.', 'Solo 23 hombres durante 4 semanas, sin cambios claros en el tamaño del músculo.', pm(29466268)),
  f('Actividad y salud', 'Organización Mundial de la Salud, 2020. Moverse algo es mejor que nada, y conviene sumar fuerza.', 'Es una guía general.', pm(33239350)),
  f('Alérgenos', 'Ministerio de Salud de Chile, Resolución 427 de 2010. Lista de alérgenos que se deben declarar en las etiquetas.', 'La app agrega sésamo y moluscos. No puede revisar sulfitos.', 'https://www.bcn.cl/leychile/navegar?idNorma=1014985'),
  f('Cocción segura', 'FoodSafety.gov, Estados Unidos. Temperaturas mínimas para carnes, aves y pescados.', 'Se necesita un termómetro de cocina. El color no basta.', 'https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures'),
];
