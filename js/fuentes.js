// Estudios en los que se basan los cálculos. Revisados en PubMed el 28-12-2026.
const pm = id => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
export const FUENTES = [
  ['Calorías en reposo', 'Mifflin y otros, 1990. Fórmula usada en adultos.', pm(2305711)],
  ['Calorías de 14 a 17 años', 'Institute of Medicine. Ecuaciones de energía para adolescentes.', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5681795/table/Tab1'],
  ['Cuánta proteína', 'Morton y otros, 2018. Sobre 1,6 g por kilo al día casi no hay ganancia extra de músculo en promedio.', pm(28698222)],
  ['Proteína y ejercicio', 'Jäger y otros, 2017. Posición de la International Society of Sports Nutrition.', pm(28642676)],
  ['Subir de peso con músculo', 'Iraki y otros, 2019. Recomienda un aumento moderado de energía y de peso.', pm(31247944)],
  ['Cuántos días entrenar', 'Schoenfeld y otros, 2019. Si el trabajo semanal es igual, la cantidad de días importa poco.', pm(30558493)],
  ['Cuántas series', 'Baz-Valle y otros, 2022. Revisión sobre series semanales por músculo.', pm(35291645)],
  ['Días según tu experiencia', 'ACSM, 2009. De 2 a 3 días al partir, 3 a 4 con experiencia y 4 a 5 en nivel avanzado.', pm(19204579)],
  ['Guía de fuerza 2026', 'ACSM, 2026. Lo que más importa: trabajar cada músculo dos veces por semana y ser constante; cerca de 10 series semanales para ganar músculo.', 'https://acsm.org/resistance-training-guidelines-update-2026/'],
  ['Poco tiempo para entrenar', 'Iversen y otros, 2021. Mínimo 4 series por músculo a la semana; alternar ejercicios en parejas ahorra casi la mitad del tiempo.', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8449772'],
  ['Demasiado en un solo día', 'Remmert y otros, 2025 (preimpresión). Después de unas 11 series por músculo en una sesión se gana cada vez menos.', 'https://sportrxiv.org/index.php/server/preprint/view/537'],
  ['Cambiar ejercicios', 'Kassiano y otros, 2022. Algo de variación ordenada ayuda; cambiar todo el tiempo puede perjudicar.', pm(35438660)],
  ['Qué va primero', 'Nunes y otros, 2021. Se gana más fuerza en lo que se hace al inicio; para el tamaño del músculo el orden casi no influye.', pm(32077380)],
  ['Pensar en el músculo', 'Snyder y Leech, 2009. Con una buena explicación, la espalda trabajó más en el jalón. Fue un estudio chico, de 8 mujeres.', pm(19826307)],
  ['Recorrido completo', 'Pallarés y otros, 2021. En general, el recorrido completo da mejores resultados que el parcial.', pm(34170576)],
  ['Poco peso también sirve', 'Schoenfeld y otros, 2017. Cargas bajas y altas dan un crecimiento parecido si el esfuerzo es alto.', pm(28834797)],
  ['Flexiones en casa', 'Kotarsky y otros, 2018. Flexiones progresivas comparadas con press de banca.', pm(29466268)],
  ['Actividad y salud', 'Organización Mundial de la Salud, 2020. Guía de actividad física.', pm(33239350)],
];
