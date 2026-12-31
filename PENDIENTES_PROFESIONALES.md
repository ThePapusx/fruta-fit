# Pendientes para profesionales

Fruta Fit no está certificada ni validada. **Recomendación: no venderla hasta resolver lo marcado con ⛔.**

## Nutricionista

- ⛔ Metas de energía: niveles de actividad, tope de 10 % o 300 kcal, aumentos por objetivo, límites de 1.200 a 4.500 kcal y rango de medidas (IMC 17 a 40).
- ⛔ Qué se permite en cada situación de salud (`js/seguridad.js`), sobre todo lactancia, adolescentes y cambio de peso, donde se siguen mostrando ideas de comida.
- ⛔ Tabla de alérgenos y contaminación cruzada (`CONTIENE` y `PUEDE` en `js/comidas.js`) y las palabras que delatan ingredientes (`js/restricciones.js`).
- ⛔ 557 alimentos del catálogo **sin fuente documentada**. La app los marca como "sin verificar".
- 145 productos envasados cuya energía no calza bien con sus nutrientes, y 492 con valores promedio. La app lo avisa.
- El hummus tiene dos valores distintos (170 en recetas y 230 en el catálogo): falta una fuente para decidir.
- Factores de compra por cáscara y cuesco.
- Las 117 recetas: porciones, variedad y aporte de micronutrientes. La app no revisa hierro, B12, calcio ni fibra. Importa más en dietas veganas.
- Proteína para personas mayores.
- Si algún día se reactiva el ajuste de calorías según el peso.

## Profesional de salud mental o trastornos alimentarios

- ⛔ El modo sin números, sus textos y si conviene ofrecer registro de comidas a personas con estos antecedentes.

## Profesional del ejercicio o kinesiólogo

- ⛔ Las 66 demostraciones animadas y sus textos. Todas están marcadas `revisado: false` y la app lo dice.
- ⛔ Zonas que carga cada ejercicio (`CARGA` y `CARGA_PROPIA` en `js/ejercicios.js`).
- ⛔ Rutina suave para adolescentes, mayores de 78, lactancia y otros casos.
- Qué ejercicios se evitan al principio, versiones más fáciles, series por sesión, descansos y calentamiento. La app da tiempo para calentar, pero no enseña cómo.
- Preguntas previas al ejercicio: comparar con un cuestionario validado, como PAR-Q+, y revisar su licencia.

## Asesoría jurídica

- ⛔ Datos sensibles y de adolescentes: ver `PRIVACIDAD.md`.
- ⛔ Edad mínima de 14 años: mantenerla o subirla a 18.
- ⛔ Términos de uso, política de privacidad y límites de responsabilidad.
- Si la autoridad sanitaria podría considerarla un dispositivo médico.
- Licencia ODbL, uso de marcas y reglas para vender (SERNAC, impuestos, tiendas de apps).
- Términos de Gemini o cambio de proveedor.

## Técnico

- ⛔ Dominio propio antes de vender.
- Probar en un iPhone real y con VoiceOver.
- Antes de activar la IA: control de acceso real, límites compartidos y prueba con la API verdadera.
