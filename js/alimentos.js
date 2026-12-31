import { normal } from './texto.js';
// Catálogo chileno para anotar comida. Valores por 100 g (o 100 ml).
// nombre | kcal | proteína | carbohidratos | grasa | porción | medida | dibujo | otras palabras para buscarlo
// Un * al inicio: valores leídos en la etiqueta del producto (Open Food Facts, licencia ODbL).
// Sin *: valor aproximado habitual para ese alimento. Las recetas y marcas pueden variar.
export const CATEGORIAS = {
  desayuno: ['Cereales y desayuno', '🥣'], lacteos: ['Yogur, leche y quesos', '🥛'], pan: ['Pan y masas', '🥖'],
  platos: ['Platos chilenos', '🍲'], rapida: ['Comida rápida', '🌭'], carnes: ['Carnes y huevos', '🍗'], mar: ['Pescados y mariscos', '🐟'],
  fruta: ['Frutas', '🍓'], verdura: ['Verduras', '🥬'], base: ['Arroz, pastas y legumbres', '🍚'], salsas: ['Salsas y untables', '🥑'],
  dulces: ['Galletas y chocolates', '🍪'], postres: ['Tortas, helados y postres', '🍰'], salado: ['Papas y snacks', '🍿'],
  bebidas: ['Bebidas y jugos', '🥤'], alcohol: ['Alcohol', '🍺'], fit: ['Proteínas y suplementos', '💪'],
};
const DATOS = {
desayuno: `
*Milo en polvo|403|9|72|9|27|3 cucharaditas|🍫|milo chocolate polvo leche nestle
*Milo cereal|362|10.8|72.3|3.3|30|1 taza chica|🥣|cereal milo bolitas nestle
Yogur con Milo (Nestlé)|81|3.1|13.3|1.7|142|1 pote|🥣|yoghurt milo cereal
*Yogur con Zucosos (Nestlé)|85|3|16|1|142|1 pote|🥣|yoghurt zucosos cereal
Yogur con Chocapic (Nestlé)|92|3.2|15.5|1.8|142|1 pote|🥣|yoghurt chocapic cereal
*Chocapic|373|8.4|74.6|4.6|30|1 taza chica|🥣|cereal chocolate nestle
*Zucosos|369|5.3|80.9|2.7|30|1 taza chica|🥣|cereal zucaritas azucarado nestle
Trix|383|4.8|79.2|3.5|30|1 taza chica|🌈|cereal frutas nestle
Estrellitas sabor miel|369|7|80|1.8|30|1 taza chica|⭐|cereal miel
Cheerios de miel|383|8|78|4|30|1 taza chica|🥣|cereal aros nestle
*Fitness original|368|9.4|74.9|1.8|30|1 taza chica|🥣|cereal nestle integral
*Fitness chocolate|397|8.6|71.3|7|30|1 taza chica|🥣|cereal nestle
Corn Flakes|375|7.5|84|0.9|30|1 taza chica|🌽|cereal hojuelas maiz kellogg
Froot Loops|385|5.5|85|3|30|1 taza chica|🌈|cereal aros kellogg
Choco Krispis|385|5|85|2.8|30|1 taza chica|🥣|cereal arroz chocolate kellogg
Cereal Mono Balls|385|6|83|3|30|1 taza chica|🥣|cereal bolitas chocolate costa
Cereal Quadritos|410|6|76|9|30|1 taza chica|🥣|cereal quaker relleno
Cereal bolitas de chocolate|380|6|82|3|30|1 taza chica|🥣|cereal marca propia lider jumbo
Cereal integral tipo All-Bran|335|13|62|4|40|media taza|🥣|fibra salvado
Granola casera o de bolsa|450|10|64|17|40|un tercio de taza|🥣|granola cereal
Muesli|365|10|66|6.5|45|media taza|🥣|cereal frutos
Avena instantánea|378|13|66|7|40|media taza|🥣|avena quaker hojuelas
Avena cocida con leche|95|4|14|2.5|300|1 plato|🥣|porridge
Avena multisemilla|390|14|61|10|40|media taza|🥣|chia linaza
Quaker sabor manzana canela, sobre|375|8|75|4.5|35|1 sobre|🥣|avena sabor
Cocoa en polvo endulzada|385|4|87|2.5|15|1 cucharada|🍫|chocolate polvo cola cao
*Nesquik en polvo|386|5.1|79.2|3.8|14|2 cucharaditas|🐰|chocolate polvo leche nestle
Cacao amargo en polvo|330|22|33|13|10|1 cucharada|🍫|cocoa sin azucar
Harina tostada|385|12|75|4|40|3 cucharadas|🌾|ulpo trigo
Ulpo con leche|110|4.5|17|2.7|250|1 vaso|🥛|harina tostada
Chuchoca cocida|90|2|18|1|200|1 plato|🌽|maiz
Semillas de chía|480|17|40|31|12|1 cucharada|🌱|chia
Linaza|520|18|29|40|10|1 cucharada|🌱|semilla
Azúcar|400|0|100|0|5|1 cucharadita|🍬|azucar blanca
Miel|310|0.3|80|0|20|1 cucharada|🍯|abeja
Stevia o sucralosa en gotas|0|0|0|0|1|unas gotas|💧|endulzante iansa daily`,
lacteos: `
Leche entera Soprole|61|3.1|4.8|3.3|200|1 vaso|🥛|leche natural soprole colun surlat
Leche semidescremada|47|3.3|4.8|1.6|200|1 vaso|🥛|leche soprole colun loncoleche
*Leche descremada sin lactosa|33|3.3|4.9|0.1|200|1 vaso|🥛|leche colun surlat soprole
Leche Zero Lacto entera Soprole|64|3.2|4.8|3.6|200|1 vaso|🥛|sin lactosa
Leche en polvo entera Nido|500|25|39|27|26|3 cucharadas|🥛|purita svelty
Leche cultivada|70|2.8|11.5|1.4|200|1 vaso|🥛|yogu soprole colun
*Leche sabor chocolate Milo|49|2.5|6.5|1.4|200|1 cajita|🍫|leche chocolatada milo
*Leche sabor chocolate Trencito|49|2.5|6.4|1.5|200|1 cajita|🍫|leche chocolatada nestle
*Leche sabor frutilla Soprole|48|3|5.9|1.4|200|1 cajita|🍓|leche saborizada
Leche sabor chocolate Colun|62|3.1|8.8|1.6|200|1 cajita|🍫|leche chocolatada
Leche sabor manjar|62|3.1|8.8|1.6|200|1 cajita|🥛|leche saborizada
*Leche Protein+ Soprole|56|6|4.9|1.4|200|1 vaso|💪|leche proteina soprole
Leche Protein+ pistacho Soprole|50|6|6|0.1|200|1 cajita|💪|leche proteina
*Surlat Protein caramelo salado|55|7.5|5.1|0.5|200|1 vaso|💪|leche proteina whey
*Milo Protein Up|61|6.1|6|0.1|330|1 botella|💪|leche proteina milo
Yogur batido frutilla|84|3.5|12.6|2.2|125|1 pote|🍓|yoghurt soprole colun batido
*Yogur Colun|84|3.7|12.4|2.2|125|1 pote|🥣|yoghurt batido vainilla frutilla
Yogur batido vainilla|84|3.5|12.6|2.2|125|1 pote|🥣|yoghurt soprole colun
Yogur batido damasco|84|3.5|12.6|2.2|125|1 pote|🍑|yoghurt soprole colun
Yogur batido chirimoya|84|3.5|12.6|2.2|125|1 pote|🥣|yoghurt soprole colun
*Yogur Colun Light|55|4.5|8.5|0.3|120|1 pote|🥣|yoghurt light sin azucar descremado
*Yogur natural Soprole|69|4.2|6.4|3|155|1 pote|🥣|yoghurt natural
*Yogur natural sin azúcar Colun|49|6.5|4.9|0.3|120|1 pote|🥣|yoghurt natural
*Yogur Calán batido|65|3|11.4|0.8|110|1 pote|🥣|yoghurt calan vainilla frutilla
*Yogur Protein+ Soprole batido|68|6.6|6.3|1.8|155|1 pote|💪|yoghurt proteina vainilla chirimoya natural
*Yogur Protein+ con trozos de fruta Soprole|75|6.6|8.5|1.6|155|1 pote|💪|yoghurt proteina frutilla mango
*Yogur Protein Power Soprole|84|10.4|7.5|1.5|155|1 pote|💪|yoghurt proteina
*Yogur Protein Plus Colun|100|9.3|14.9|0.4|150|1 pote|💪|yoghurt proteina frutilla
*Yogur griego Quillayes Triple 0|74|3.8|10.5|1.9|110|1 pote|🥣|yoghurt griego
*Yogur griego con berries Quillayes|75.5|8|5.6|2.3|110|1 pote|🍇|yoghurt griego proteina
Yogur griego Danone o Oikos|95|5.5|11.5|3|110|1 pote|🥣|yoghurt griego danone oikos
Yogur con trozos de fruta|92|3.3|15.5|1.9|125|1 pote|🍑|yoghurt trozos frutilla durazno
Yogur bebible|72|2.6|12.3|1.4|190|1 botella|🥤|yoghurt beber soprole colun
*Chamyto|30|1.2|5.8|0.2|80|1 botellita|🥤|leche fermentada nestle
*Uno al Día o leche probiótica Surlat|42|2.8|7.1|0.8|80|1 botellita|🥤|leche fermentada soprole
Queso gauda laminado|355|25|1|28|25|1 lámina|🧀|queso soprole colun laminado
*Queso mantecoso Quillayes|362|22.1|0.5|30.4|30|1 lámina|🧀|queso chanco sur
Queso Chanco|350|22|1|28.5|30|1 lámina|🧀|queso mantecoso
*Queso mozzarella fresca|270|18.5|2.5|20.7|30|2 rodajas|🧀|queso quillayes
Queso rallado parmesano|400|32|8|27|10|1 cucharada|🧀|queso parmesano
*Queso cottage Quillayes|83|11|0.3|4|60|3 cucharadas|🧀|cottage proteina
Queso crema Philadelphia|245|6|5|22.5|30|2 cucharadas|🧀|queso crema untar
Queso crema light|150|8|6|10.5|30|2 cucharadas|🧀|queso crema untar
*Quesillo Soprole|144|13|5|8|30|1 tajada|🧀|quesillo colun light
Queso de cabra|330|20|2|27|30|1 trozo|🧀|queso cabra
Crema de leche|314|3.3|3.4|32|15|1 cucharada|🥛|crema nestle soprole
*Crema light Colun|149|2.8|5.1|13|15|1 cucharada|🥛|crema leche
Mantequilla|740|0.7|0.6|82|10|1 cucharadita|🧈|mantequilla colun soprole
Margarina|540|0|0.5|60|10|1 cucharadita|🧈|margarina sureña dorina
*Bebida de avena NotMilk|40|0.3|6.8|1.7|200|1 vaso|🌾|notmilk vegetal leche avena
*Bebida de soya NotMilk Low Fat|27|1.4|2.7|1.3|200|1 vaso|🌱|notmilk vegetal leche soya
Bebida de almendras sin azúcar|15|0.5|0.4|1.2|200|1 vaso|🌰|vilay ades leche almendra vegetal
Bebida de soya sabor frutas Ades|42|0.7|9|0.4|200|1 vaso|🧃|ades soya jugo
Leche condensada|325|7.5|55|8.5|20|1 cucharada|🥛|nestle
Leche evaporada|138|6.8|10|7.8|30|2 cucharadas|🥛|ideal nestle`,
pan: `
Marraqueta|270|9|55|1.5|100|1 unidad|🥖|pan batido frances
Hallulla|300|8.5|54|5.5|90|1 unidad|🍞|pan
Pan amasado|305|8|52|7|90|1 unidad|🍞|pan casero
Dobladita|330|8|52|10|70|1 unidad|🍞|pan
Pan de molde blanco|250|9|47|2.5|54|2 rebanadas|🍞|ideal castaño pan
Pan de molde integral|245|11|41|4|60|2 rebanadas|🍞|ideal castaño pan
*Pan Ideal Protein10|239|13.9|38.9|2.9|72|2 rebanadas|🍞|pan proteina ideal
*Pan brioche Ideal|233|8.7|43|2.9|60|1 unidad|🍔|pan hamburguesa
Pan de completo|275|8.5|50|4.5|60|1 unidad|🌭|pan hot dog
Pan de hamburguesa frica|280|8.5|50|5|80|1 unidad|🍔|frica churrasco
Pan pita|265|9|54|1.2|60|1 unidad|🍞|pita arabe
Pan pita integral|250|10|49|1.7|60|1 unidad|🍞|pita arabe
Pan ciabatta|270|9|52|2.8|90|1 unidad|🥖|pan italiano
Pan baguette|275|9.5|56|1.5|60|1 trozo|🥖|pan frances
Pan pizza o focaccia|290|8|46|8|80|1 trozo|🍞|pan
Pan sin gluten|255|4|47|5.5|60|2 rebanadas|🍞|celiaco
Pan con palta (marraqueta)|230|6|35|7.5|170|1 unidad entera|🥑|marraqueta palta desayuno
Pan con queso (marraqueta)|292|13|42|8|130|1 unidad entera|🧀|marraqueta queso
Pan con huevo (marraqueta)|225|11|29|7|190|1 unidad entera|🍳|marraqueta huevo
Pan con jamón y queso|270|15|37|7|155|1 unidad entera|🥪|ave jamon queso aliado
Pan con mantequilla|320|8|49|10|110|1 unidad entera|🧈|marraqueta tostada
Pan con mermelada|265|7|55|1.5|140|1 unidad entera|🍓|marraqueta
Pan con manjar|280|8.3|54|3|140|1 unidad entera|🍯|marraqueta dulce de leche
Tostada integral|380|12|69|5.5|16|2 unidades|🍞|tostadas
Tortilla de trigo para wrap|305|8|50|7.5|45|1 unidad|🌯|fajita pancho villa tortilla
Tortilla de rescoldo|280|8|50|5|100|1 trozo|🍞|pan ceniza
Sopaipilla|360|6|47|16|60|1 unidad|🍞|sopaipa zapallo
Sopaipilla pasada|290|3.5|46|10.5|100|1 unidad|🍞|chancaca
Arepa|210|4.5|42|2.5|100|1 unidad|🍞|harina pan maiz
Pan de pascua|360|6|58|12|70|1 tajada|🍞|navidad
Croissant o medialuna|405|8|46|21|60|1 unidad|🥐|medialuna
Galleta de arroz|370|8|79|2.4|18|2 unidades|🍘|galletas arroz
*Galletas de agua|421|9.6|77.1|8.6|28|4 unidades|🍘|galleta costa mckay
*Galletas de soda Costa|418|8.4|74|9.8|27|4 unidades|🍘|galleta soda
*Galletas Criollitas|408|8.4|72.6|8.8|24|4 unidades|🍘|galleta salada`,
platos: `
Cazuela de vacuno|80|6|8|2.8|500|1 plato|🍲|cazuela carne
Cazuela de ave|72|6|7.5|2|500|1 plato|🍲|cazuela pollo
Pastel de choclo|165|8|18|7|400|1 paila|🌽|pastel choclo pino
Pastel de papas|140|7.5|13|6.5|350|1 plato|🥔|pastel pino pure
Humita|155|4|24|5|230|1 unidad|🌽|choclo
Porotos con riendas|130|6.5|19|3.2|400|1 plato|🥘|porotos fideos longaniza
Porotos granados|105|4.8|17|2.3|400|1 plato|🥘|choclo zapallo mazamorra
Lentejas guisadas|115|6.8|16|2.7|400|1 plato|🍲|lentejas longaniza arroz
Garbanzos guisados|130|6.5|18|3.6|400|1 plato|🍲|garbanzos
Charquicán|95|5.5|12|3|400|1 plato|🥘|charquican carne papas zapallo
Carbonada|70|5|8|2|450|1 plato|🍲|sopa carne
Tomaticán|85|5|7.5|4|350|1 plato|🍅|tomatican carne choclo
Ajiaco chileno|75|5|8.5|2.4|450|1 plato|🍲|carne papas
Valdiviano|75|6|7|2.6|450|1 plato|🍲|charqui
Chupe de guatitas|115|10|7|5|350|1 plato|🥘|guatitas
Guatitas a la jardinera|95|9.5|6|3.7|350|1 plato|🥘|guatitas
Chairo|75|5|9|2.2|450|1 plato|🍲|norte
Curanto en olla (pulmay)|140|12|9|6|600|1 plato|🦪|curanto chiloe
Milcao|250|4|34|11|150|1 unidad|🥔|chiloe papa
Chapalele|180|4|36|2.5|120|1 unidad|🥔|chiloe papa
Empanada de pino al horno|260|9|31|11|230|1 unidad|🥟|empanada carne
Empanada de queso frita|330|10|32|18|100|1 unidad|🥟|empanada queso
Empanada de queso al horno|305|11|34|14|150|1 unidad|🥟|empanada queso
Empanada de mariscos frita|280|9|29|14|120|1 unidad|🥟|empanada mariscos camaron
Lomo a lo pobre|215|12|16|11.5|600|1 plato|🍳|bistec pobre papas fritas huevo
Bistec a lo pobre|210|13|15|11|550|1 plato|🍳|lomo papas fritas huevo
Pollo con arroz|150|12|17|3.7|400|1 plato|🍗|arroz pollo casero
Pollo asado con papas fritas|230|16|17|11|400|1 plato|🍗|pollo papas fritas
Arroz con huevo|165|6|22|5.8|300|1 plato|🍳|arroz huevo frito
Arroz a la valenciana o paella|145|9|19|3.7|400|1 plato|🥘|paella
Tallarines con salsa boloñesa|140|7|18|4.2|400|1 plato|🍝|fideos salsa carne tallarines
Tallarines con salsa de tomate|125|4|22|2.2|350|1 plato|🍝|fideos salsa
Tallarines Alfredo|180|6|21|8|350|1 plato|🍝|fideos crema
Lasaña boloñesa|155|9|13|7.3|350|1 trozo|🍝|lasagna carne
Ravioles o canelones con salsa|145|7|18|5|350|1 plato|🍝|raviol ñoqui
Puré con carne|125|8|11|5.4|400|1 plato|🥔|pure papas bistec
Carne mechada con arroz|155|11|16|5|400|1 plato|🥩|mechada
Carne al jugo con papas|125|9.5|10|5|400|1 plato|🥩|estofado
Estofado de pollo|105|9.5|8|3.8|400|1 plato|🍗|estofado
Chapsui de pollo|85|8|6|3.3|350|1 plato|🥢|comida china chop suey
Carne mongoliana|135|11|7|7|350|1 plato|🥢|comida china
Arroz chaufa|165|6.5|23|5.3|350|1 plato|🍚|comida china peruana arroz primavera
Wantán frito|330|9|34|17.5|60|3 unidades|🥟|comida china
Arrollado primavera|220|5.5|26|10.5|100|1 unidad|🌯|comida china
Lomo saltado|145|9.5|13|6|450|1 plato|🥩|comida peruana
Ají de gallina con arroz|155|9|14|7|400|1 plato|🍛|comida peruana
Ceviche de reineta|85|14|5|1|200|1 plato|🐟|cebiche pescado limon
Tortilla de verduras|130|7.5|8|7.5|180|1 trozo|🍳|tortilla acelga coliflor
Budín de zapallitos o acelga|115|6.5|9|6|250|1 trozo|🥬|budin
Croquetas de atún o pescado|210|11|18|10.5|120|3 unidades|🍘|croquetas
Zapallitos rellenos|95|6.5|7|4.5|300|2 mitades|🥒|zapallo italiano
Papas rellenas|170|6|21|7|200|1 unidad|🥔|papa rellena
Papas con chuchoca|85|3|14|1.8|400|1 plato|🍲|guiso
Pantrucas|80|4|12|1.8|450|1 plato|🍲|pancutras sopa
Sopa de verduras|38|1.5|6.5|0.7|350|1 plato|🥣|sopa crema
Crema de zapallo|50|1.4|8|1.4|350|1 plato|🎃|sopa crema
Consomé con huevo|35|3|2|1.7|300|1 taza|🥣|caldo
Sopa instantánea en sobre|35|0.8|7|0.4|250|1 taza|🥣|maggi sopa para uno
Fideos instantáneos preparados|125|2.8|17|5|350|1 vaso|🍜|maruchan ramen maggi cup sopa
Mote con huesillo|95|0.8|22.5|0.2|400|1 vaso|🍑|huesillo mote`,
rapida: `
Completo italiano|240|7|24|13|220|1 unidad|🌭|completo vienesa palta tomate mayo hot dog
Completo completo|225|7.5|24|11|220|1 unidad|🌭|chucrut americana dinamico hot dog
Vienesa en pan sola|270|10|31|12|110|1 unidad|🌭|hot dog
As italiano|225|11|20|11.5|260|1 unidad|🥪|as carne
Churrasco italiano|230|12|18|12.5|300|1 unidad|🥪|churrasco palta tomate mayo
Barros Luco|275|16|23|13.5|250|1 unidad|🥪|churrasco queso
Barros Jarpa|280|15|30|11|180|1 unidad|🥪|jamon queso caliente
Chacarero|195|13|18|8|300|1 unidad|🥪|porotos verdes aji verde churrasco
Lomito italiano|235|12.5|18|12.5|320|1 unidad|🥪|cerdo sandwich
Mechada italiana|230|13|18|12|320|1 unidad|🥪|sandwich mechada
Ave palta|215|11|22|9.5|220|1 unidad|🥪|sandwich pollo
Ave mayo|250|11|24|12.5|200|1 unidad|🥪|sandwich pollo mayonesa
Sándwich de pollo en pan pita|180|13|20|5.2|250|1 unidad|🥙|sandwich wrap
Hamburguesa casera|245|13|21|12|250|1 unidad|🍔|hamburguesa
Hamburguesa con queso|265|14|24|12.5|200|1 unidad|🍔|cheeseburger mcdonalds burger king
Big Mac|250|12|20|13.5|215|1 unidad|🍔|mcdonalds hamburguesa
Whopper|235|10|18|13.5|290|1 unidad|🍔|burger king hamburguesa
Hamburguesa de pollo|245|13|24|11|200|1 unidad|🍔|mcpollo mcdonalds
Papas fritas|312|3.4|41|15|120|1 porción mediana|🍟|papas mcdonalds
Papas supremas o loaded|250|7|24|14|250|1 porción|🍟|papas queso cheddar tocino
Chorrillana|215|9.5|17|12|450|1 porción|🍟|papas carne cebolla huevo
Salchipapas|275|7|27|15.5|300|1 porción|🍟|papas vienesa
Nuggets de pollo|280|15|17|17|100|6 unidades|🍗|mcnuggets pollo
Pollo frito tipo KFC|260|19|9.5|16|130|1 presa|🍗|broaster kentucky
Alitas de pollo|255|20|5|17.5|150|5 unidades|🍗|alitas bbq
Pollo asado de supermercado|215|25|0|12.5|150|1 presa|🍗|pollo asado
Pizza napolitana|255|11|31|9.5|200|2 trozos|🍕|pizza queso tomate jamon
Pizza pepperoni|280|12|31|12|200|2 trozos|🍕|pizza
Pizza de queso congelada|260|11|32|9.5|200|media pizza|🍕|pizza pf
Tacos de carne|215|11|19|10.5|200|2 unidades|🌮|taco mexicano
Burrito|205|9.5|24|7.8|300|1 unidad|🌯|mexicano wrap
Quesadilla|290|13|26|15|150|1 unidad|🍞|mexicano queso
Nachos con queso|320|7|34|17.5|150|1 porción|🧀|mexicano cheddar
Shawarma o döner|200|12|18|8.8|300|1 unidad|🥙|arabe kebab
Falafel|300|11|30|15.5|100|4 unidades|🧆|garbanzo
Handroll de pollo|210|7|27|8|180|1 unidad|🍙|sushi hand roll
Sushi roll california|165|5.5|26|4.2|220|1 roll, 10 piezas|🍣|sushi
Sushi envuelto en palta|180|5.5|24|6.6|240|1 roll, 10 piezas|🍣|sushi
Sushi frito tempura|230|7|28|10|250|1 roll, 10 piezas|🍤|sushi panko
Gohan|155|7.5|20|5|400|1 pote|🍚|sushi bowl poke
Gyozas|205|8|24|8.5|120|5 unidades|🥟|sushi
Ramen japonés|95|5.5|11|3.2|600|1 bowl|🍜|sopa
Subway de pollo, 15 cm|160|11|20|3.8|240|1 unidad|🥪|sandwich
Wrap de pollo|195|11|19|8.3|230|1 unidad|🌯|sandwich fajita
Anticucho|215|18|4|14|180|1 unidad|🍢|brocheta asado
Choripán|320|12|27|18|130|1 unidad|🌭|longaniza chorizo asado`,
carnes: `
Pechuga de pollo cocida|165|31|0|3.6|130|1 filete|🍗|pollo plancha
Truto corto de pollo|185|26|0|8.5|90|1 presa|🍗|pollo tutro
Truto de ala|240|23|0|16|90|2 unidades|🍗|pollo ala
Pavo molido o pechuga de pavo|150|28|0|4|120|1 filete|🦃|pavo sopraval
Carne molida 5% grasa|175|27|0|7|120|media taza|🥩|vacuno
Carne molida corriente|250|25|0|16.5|120|media taza|🥩|vacuno
Posta negra o rosada|190|29|0|8|130|1 bistec|🥩|vacuno bistec
Lomo liso|220|27|0|12|180|1 trozo|🥩|vacuno asado
Lomo vetado|275|24|0|19.5|200|1 trozo|🥩|vacuno asado
Filete de vacuno|200|28|0|9.5|150|1 trozo|🥩|vacuno
Punta de ganso|225|26|0|13|180|1 trozo|🥩|picaña vacuno asado
Sobrecostilla|230|26|0|14|150|1 trozo|🥩|vacuno
Plateada|260|25|0|17.5|150|1 trozo|🥩|vacuno
Asado de tira|290|23|0|22|180|1 trozo|🥩|vacuno costillar
Huachalomo|215|27|0|11.5|150|1 trozo|🥩|vacuno
Guatitas cocidas|95|16|0|3.3|150|1 porción|🥘|mondongo
Hígado de vacuno|175|27|5|5|120|1 bistec|🥩|higado
Pana de pollo|165|25|1|6.5|100|1 porción|🍗|higado
Chuleta de cerdo|230|27|0|13.5|130|1 unidad|🥓|cerdo chancho
Costillar de cerdo|300|24|0|22.5|200|1 porción|🍖|cerdo chancho
Pulpa de cerdo|200|28|0|9.5|150|1 trozo|🥩|cerdo pernil
Pernil de cerdo|230|24|0|15|250|1 porción|🍖|cerdo
Cordero asado|270|25|0|19|180|1 trozo|🍖|cordero
Longaniza|320|16|2|28|100|1 unidad|🌭|chillan chorizo asado
Chorizo parrillero|300|16|2|25.5|80|1 unidad|🌭|asado
Prietas|290|13|6|24|100|1 unidad|🌭|morcilla
Vienesa tradicional|250|11|5|21|50|1 unidad|🌭|salchicha pf san jorge
Vienesa de pavo o pollo|165|12|5|11|50|1 unidad|🌭|salchicha pf sopraval
*Vienesa sin piel|193|13.1|0.7|15.3|54|1 unidad|🌭|salchicha
Jamón sándwich|125|14|4|6|40|2 láminas|🥓|jamon pf san jorge
Jamón acaramelado|110|17|5|2.6|40|2 láminas|🥓|jamon pierna
Jamón de pavo|105|17|3|3|40|2 láminas|🥓|jamon pechuga
*Pechuga de pavo ahumada|100|19.7|0.5|2.1|40|2 láminas|🥓|jamon
Jamón serrano|240|30|0.5|13|30|2 láminas|🥓|jamon crudo
Mortadela|270|12|6|22|40|2 láminas|🥓|cecina
Salame|400|22|2|34|30|4 láminas|🥓|cecina pepperoni
Paté|300|12|6|25.5|20|1 cucharada|🥫|pate ternera la preferida
Arrollado huaso|250|19|1|19|80|2 láminas|🥓|cerdo
Queso de cabeza|240|17|1|18.5|50|1 lámina|🥓|cerdo cecina
Tocino|480|32|1|39|20|2 láminas|🥓|bacon panceta
Hamburguesa de vacuno congelada|225|16|4|16|100|1 unidad|🍔|hamburguesa pf
Hamburguesa de pollo o pavo congelada|175|16|6|9.7|100|1 unidad|🍔|hamburguesa sopraval
Carne vegetal|160|22|10|3.5|100|1 porción|🌱|soya vegana
*NotBurger|221|16.8|3.1|15.8|95|1 unidad|🌱|hamburguesa vegetal vegana notco
Charqui|300|50|6|8|30|1 porción|🥩|beef jerky
Huevo cocido|150|12.6|1|10.5|55|1 unidad|🥚|huevo duro
Huevo frito|200|13|1|16|60|1 unidad|🍳|huevo
Huevos revueltos|175|12|1.5|13.3|120|2 huevos|🍳|huevo paila
Clara de huevo|50|11|0.7|0.2|100|3 claras|🥚|huevo
Omelette de queso|215|14|1.5|17|150|1 unidad|🍳|huevo tortilla`,
mar: `
Atún al agua|116|26|0|0.8|120|1 lata|🐟|atun lata san jose
*Atún en aceite escurrido|150|30|0|3|80|1 lata chica|🐟|atun lata
Atún con mayonesa|230|18|1.5|17|100|media taza|🐟|atun mayo
Jurel en conserva|156|23|0|6.3|120|media lata|🐟|jurel tipo salmon san jose lata
Sardinas en aceite|208|25|0|11.5|90|1 lata|🐟|sardina lata
Merluza al horno|105|22|0|1.5|150|1 filete|🐟|pescada pescado
Merluza frita|215|17|11|11.5|180|1 presa|🐟|pescada pescado frito
Reineta a la plancha|125|24|0|3|170|1 filete|🐟|pescado
Congrio frito|210|18|9|11|200|1 presa|🐟|pescado
Caldillo de congrio|75|7.5|5|2.7|450|1 plato|🍲|pescado sopa
Salmón a la plancha|206|22|0|12|150|1 filete|🐟|pescado
Salmón ahumado|140|21|0|6|50|3 láminas|🐟|pescado
Tilapia o basa|110|22|0|2.3|150|1 filete|🐟|pescado
Corvina|115|23|0|2.5|170|1 filete|🐟|pescado
Trucha|165|23|0|7.8|150|1 filete|🐟|pescado
Palitos de pescado|225|11|21|10.5|100|4 unidades|🐟|congelado nuggets
Camarones cocidos|95|21|0.5|0.8|100|1 porción|🦐|camaron
Camarones al pil pil|200|16|2|14|150|1 porción|🦐|camaron ajo
Choritos al vapor|115|17|5|3|120|1 taza|🦪|mejillones cholgas
Choritos en conserva|110|17|4|2.7|90|1 lata|🦪|mejillones lata
Machas a la parmesana|180|15|5|11|150|8 unidades|🐚|machas queso
Almejas cocidas|110|19|4|1.5|120|1 taza|🐚|marisco
Locos con mayonesa|210|18|3|14|120|2 unidades|🐚|loco marisco
Ostiones|105|20|4|0.8|100|6 unidades|🐚|marisco
Pulpo cocido|140|26|4|2|120|1 porción|🐙|marisco
Calamares fritos|210|15|13|11|120|1 porción|🦑|calamar rabas
Paila marina|70|9.5|4|1.8|450|1 plato|🍲|mariscos sopa
Chupe de mariscos|150|12|8|7.8|300|1 paila|🥘|chupe jaiba loco
Pastel de jaiba|165|11|9|9.5|250|1 paila|🦀|chupe
Kanikama|95|8|14|0.7|50|3 unidades|🦀|palitos cangrejo
Cochayuyo cocido|45|2|9|0.3|100|1 taza|🌿|alga`,
fruta: `
Plátano|89|1.1|23|0.3|120|1 unidad|🍌|banana
Manzana|52|0.3|14|0.2|170|1 unidad|🍎|
Pera|57|0.4|15|0.1|170|1 unidad|🍐|
Naranja|47|0.9|12|0.1|160|1 unidad|🍊|
Mandarina o clementina|53|0.8|13|0.3|90|1 unidad|🍊|
Uva|69|0.7|18|0.2|120|1 racimo chico|🍇|uvas
Frutilla|32|0.7|7.7|0.3|150|1 taza|🍓|fresa
Arándanos|57|0.7|14|0.3|80|media taza|🍇|berries
Frambuesas|52|1.2|12|0.7|100|1 taza|🍓|berries
Moras|43|1.4|10|0.5|100|1 taza|🍇|berries
Cerezas|63|1.1|16|0.2|120|1 taza|🍒|
Guindas|50|1|12|0.3|100|1 taza|🍒|
Durazno|39|0.9|10|0.3|150|1 unidad|🍑|melocoton
Nectarín|44|1.1|10.5|0.3|150|1 unidad|🍑|nectarina pelado
Damasco|48|1.4|11|0.4|100|3 unidades|🍑|albaricoque
Ciruela|46|0.7|11|0.3|130|2 unidades|🍑|
Kiwi|61|1.1|15|0.5|80|1 unidad|🥝|
Sandía|30|0.6|7.6|0.2|300|1 tajada|🍉|
Melón|34|0.8|8.2|0.2|250|1 tajada|🍈|tuna calameño
Piña|50|0.5|13|0.1|150|2 rodajas|🍍|
Mango|60|0.8|15|0.4|165|1 taza|🥭|
Papaya|43|0.5|11|0.3|150|1 taza|🥭|
Papayas al jugo|75|0.3|18|0.1|120|2 unidades|🥭|conserva serena
Chirimoya|75|1.6|18|0.7|200|media unidad|🍈|
Lúcuma|99|1.5|25|0.5|80|1 unidad|🥭|lucuma
Tuna|41|0.7|9.6|0.5|120|1 unidad|🍐|
Caqui|70|0.6|18.5|0.2|150|1 unidad|🍅|
Membrillo|57|0.4|15|0.1|120|1 unidad|🍐|
Níspero|47|0.4|12|0.2|100|4 unidades|🍑|
Higos|74|0.8|19|0.3|100|2 unidades|🍈|
Granada|83|1.7|19|1.2|100|media taza|🍎|
Pomelo|42|0.8|10.5|0.1|180|media unidad|🍊|
Limón|29|1.1|9.3|0.3|40|1 unidad|🍋|
Maracuyá|97|2.2|23|0.7|50|1 unidad|🥭|
Huesillos|240|3.6|61|0.8|30|3 unidades|🍑|durazno seco
Pasas|299|3.1|79|0.5|30|1 puñado|🍇|uva seca
Ciruelas secas|240|2.2|64|0.4|40|5 unidades|🍑|
Dátiles|282|2.5|75|0.4|24|3 unidades|🌴|
Duraznos en conserva|75|0.4|18.5|0.1|150|2 mitades|🍑|tarro almibar
Macedonia o ensalada de frutas|60|0.7|14.5|0.2|200|1 pote|🍓|fruta picada
Compota de fruta|65|0.3|16|0.1|90|1 pouch|🍎|pure fruta colado`,
verdura: `
Palta|160|2|8.5|14.7|70|media unidad|🥑|aguacate hass
Palta molida|165|2|8.5|15.3|40|2 cucharadas|🥑|guacamole
Tomate|18|0.9|3.9|0.2|120|1 unidad|🍅|
Ensalada chilena|45|1|6|2.2|150|1 plato|🍅|tomate cebolla
Lechuga|15|1.4|2.9|0.2|60|1 taza|🥬|
Repollo|25|1.3|5.8|0.1|80|1 taza|🥬|
Espinaca|23|2.9|3.6|0.4|60|2 tazas|🥬|
Acelga cocida|20|1.9|4.1|0.1|120|1 taza|🥬|
Apio|16|0.7|3|0.2|80|1 taza|🥬|
Ensalada de apio con palta|85|1.3|6|6.8|150|1 plato|🥗|
Ensalada César con pollo|135|10|6|8|300|1 plato|🥗|cesar
Ensalada rusa|140|2.5|13|8.7|150|1 taza|🥗|papas mayo
Ensalada con aceite y limón|65|1.2|4|5|120|1 plato|🥗|verde mixta
Betarraga cocida|44|1.7|10|0.2|100|1 taza|🍠|
Zanahoria|41|0.9|9.6|0.2|80|1 unidad|🥕|
Pepino|15|0.7|3.6|0.1|120|media unidad|🥒|
Brócoli cocido|35|2.4|7|0.4|120|1 taza|🥦|brocoli
Coliflor cocida|24|1.8|4.4|0.4|120|1 taza|🥦|
Porotos verdes|32|1.9|7|0.2|120|1 taza|🌱|
Arvejas|84|5.4|15.5|0.4|80|media taza|🌱|
Choclo cocido|96|3.4|21|1.5|120|1 unidad|🌽|maiz
Choclo en grano congelado|88|3|20|1|80|media taza|🌽|maiz
Zapallo camote cocido|40|1|9.5|0.1|150|1 trozo|🎃|
Zapallo italiano|17|1.2|3.1|0.3|150|1 unidad|🥒|zucchini
Berenjena|28|0.9|7|0.2|120|1 taza|🍆|
Pimentón|28|1|6|0.3|100|1 unidad|🌶️|pimiento morron
Champiñones|24|3|3.5|0.3|100|1 taza|🍄|hongos
Cebolla|40|1.1|9.3|0.1|60|media unidad|🧅|
Alcachofa|50|3|11|0.3|120|1 unidad|🌿|
Espárragos|21|2.3|3.9|0.2|100|6 unidades|🌿|
Papa cocida|87|1.9|20|0.1|200|2 medianas|🥔|papas
Papas mayo|150|1.7|16|9|180|1 taza|🥔|papa mayonesa
Papas al horno|110|2.3|20|2.6|200|1 porción|🥔|papa
Papas en freidora de aire|140|2.8|25|3.4|180|1 porción|🍟|papas airfryer
Papas duquesas|119|2.1|18.6|4.1|85|6 unidades|🥔|papas congeladas
Puré de papas|105|2|15.5|4|200|1 taza|🥔|papa pure casero caja
Camote cocido|86|1.6|20|0.1|150|1 unidad|🍠|batata
Aceitunas|145|1|4|14|30|6 unidades|🥗|azapa
Pickles|20|0.8|4|0.2|30|2 cucharadas|🥒|encurtido`,
base: `
Arroz blanco graneado|145|2.7|28|2|180|1 taza|🍚|arroz cocido aceite
Arroz integral cocido|123|2.7|25.6|1|180|1 taza|🍚|
Fideos o tallarines cocidos|157|5.8|31|0.9|200|1 plato|🍝|pasta spaghetti carozzi lucchetti
Pasta integral cocida|145|6|28.5|1.3|200|1 plato|🍝|fideos
Ñoquis cocidos|150|4|32|0.6|200|1 plato|🥟|gnocchi
Quínoa cocida|120|4.4|21|1.9|180|1 taza|🌾|quinoa
Cuscús cocido|112|3.8|23|0.2|160|1 taza|🌾|couscous
Mote de trigo cocido|125|4|26.5|0.6|150|1 taza|🌾|
Polenta o sémola|75|2|15.5|0.4|250|1 plato|🥣|maiz
Lentejas cocidas|116|9|20|0.4|250|1 plato|🥘|
Porotos cocidos|127|8.7|23|0.5|250|1 plato|🥘|frejoles
Porotos negros|132|8.9|23.7|0.5|200|1 taza|🥘|frejoles
Garbanzos cocidos|164|8.9|27|2.6|200|1 plato|🥘|
Arvejas partidas guisadas|110|7|17|1.6|350|1 plato|🍲|
Lupino o mote de lupino|119|15.6|9.9|2.9|100|1 taza|🥘|
*Hummus|192|6.9|16|9.7|40|2 cucharadas|🧆|garbanzo
Soya texturizada hidratada|110|17|9|0.6|100|1 taza|🌱|carne soya
Tofu firme|144|15|3|9|150|medio bloque|⬜|soya
Seitán|140|25|6|2|100|1 porción|🌱|gluten`,
salsas: `
Mayonesa|640|1|3|70|15|1 cucharada|🥚|hellmanns kraft mayo
*Mayonesa light|306|0.6|7.2|30.5|15|1 cucharada|🥚|hellmanns mayo
*NotMayo Original|582|1|9.3|58|12|1 cucharada|🌱|mayonesa vegana notco
*Kétchup|100|1.4|23.6|0.5|15|1 cucharada|🍅|ketchup catsup hellmanns
*Mostaza|76|4.2|6.6|3.6|10|1 cucharadita|🟡|mostaza
Salsa americana|140|1|10|10.5|20|1 cucharada|🥒|completo
Chucrut|20|1|4|0.1|30|2 cucharadas|🥬|repollo
Pebre|50|1|5|3|30|2 cucharadas|🌶️|cilantro tomate
Ají en pasta o crema|60|1|9|2|10|1 cucharadita|🌶️|aji jb don juan
Salsa barbecue|160|1|38|0.3|20|1 cucharada|🍖|bbq
Salsa de soya|60|8|6|0.1|10|1 cucharada|🥢|
Salsa de tomate|45|1.5|8|0.8|100|media taza|🍅|pomarola carozzi lucchetti
Salsa boloñesa|90|5|7|4.6|120|media taza|🍝|carne
Salsa blanca o bechamel|130|3.8|10|8.2|80|4 cucharadas|🥛|
Pesto|450|5|7|45|20|1 cucharada|🌿|
Aceite de oliva|884|0|0|100|10|1 cucharada|🥗|
Aceite vegetal|884|0|0|100|10|1 cucharada|🌻|maravilla canola
Mermelada|250|0.4|62|0.1|20|1 cucharada|🍓|watts frutilla damasco mora
Mermelada sin azúcar Watts|60|0.7|13|0.5|20|1 cucharada|🍓|light diet
*Manjar|315|6.7|54.1|8|20|1 cucharada|🍯|dulce de leche colun nestle soprole
*Manjar en barra|382|7.6|73.6|6.4|15|1 trozo|🍯|dulce de leche
Nutella|540|6.3|57.5|31|15|1 cucharada|🍫|crema avellanas
Mantequilla de maní|590|24|22|49|20|1 cucharada|🥜|peanut butter
Crema de almendras|615|21|19|55|20|1 cucharada|🌰|mantequilla almendra
Dulce de membrillo|270|0.4|67|0.1|25|1 tajada|🍬|membrillo
Chancaca|380|0|95|0|20|1 trozo|🍯|`,
dulces: `
*Super 8|527|4.5|66.7|26.9|29|1 unidad|🍫|super ocho chocolate oblea nestle
*Super 8 maní|560|6.7|60.7|32.1|42|1 unidad|🍫|super ocho chocolate
Chocolate Trencito|545|6.5|58|32|25|1 fila|🍫|nestle leche tableta
Sahne-Nuss|545|8.5|50|34.5|31|1 fila|🍫|chocolate almendras nestle sahne nuss
*Chocolate Costa Rama|544|7|58|29.9|25|5 trozos|🍫|chocolate leche
Costa Milk|520|8.5|55|29.5|26|1 fila|🍫|chocolate leche
Costa Nuss|540|9|49|34|30|1 fila|🍫|chocolate almendras
*Vizzio|551|7.9|55|32.4|28|8 unidades|🍫|almendras chocolate costa
*Costa Nik|533|3.1|68.7|27.4|28|1 paquete chico|🍪|oblea nik
Chocolate bitter 70%|580|8|43|42|20|2 cuadros|🍫|cacao amargo
Chocolate blanco|545|6|59|32|25|1 fila|🍫|
Kit Kat|515|7|63|26|42|1 unidad|🍫|kitkat nestle
Snickers|490|8.5|60|24|50|1 unidad|🍫|
M&M's|490|5|69|21|45|1 bolsa|🍬|mm chocolate
Kinder Bueno|570|8.6|49.5|37.3|43|1 paquete|🍫|
Kinder Sorpresa|550|8|53|34|20|1 unidad|🥚|huevo chocolate
Ferrero Rocher|600|8.2|44.4|42.7|25|2 unidades|🌰|bombon
Bon o Bon|530|6|58|30.5|15|1 unidad|🍫|bombon arcor
Prestigio|460|3.5|61|22.5|33|1 unidad|🥥|coco nestle
*Chocman|428|3.4|66.4|16.6|33|1 unidad|🍫|queque chocolate costa
*Mankeke|348|4.8|64|8|30|1 unidad|🧁|queque manjar
Gansito o Pingüinos|400|4|61|15.5|50|1 unidad|🧁|marinela ideal
*Privilegio|499|4.8|62|26|30|media bolsa|🍫|
Alfajor de manjar|407|5.3|62|15.3|50|1 unidad|🍪|alfajor
Alfajor de maicena|430|5|65|17|45|1 unidad|🍪|manjar coco
Chilenito|400|6|70|10.5|40|1 unidad|🍪|manjar merengue
Cuchuflí con manjar|440|7|65|17|20|1 unidad|🍪|cuchufli barquillo
Calzones rotos|400|6.5|56|16.5|50|2 unidades|🍩|frito
*Galletas Tritón vainilla|499|5|69.7|22.2|34|3 unidades|🍪|triton mckay nestle
Galletas Oreo|475|5|70|20|36|3 unidades|🍪|chocolate
*Galletas Frac|496|4.7|69.1|22.3|34|3 unidades|🍪|frac costa vainilla chocolate
Morochas|488|5.9|67|21.8|40|3 unidades|🍪|morocha chocolate mckay
*Galletas Alteza|514|3.8|71|23.5|30|3 unidades|🍪|oblea bocado mckay
Galletas Niza|465|6.2|78|14.3|30|5 unidades|🍪|mckay
*Galletas de limón|463|6.7|67|19|27|4 unidades|🍋|mckay costa
Galletas Museo|443|5.9|79|11.3|35|5 unidades|🍪|mckay
*Galletas Kuky|511|6.7|69.1|23|40|4 unidades|🍪|chips chocolate mckay
*Galletas Costa Choco Chips|494|5|67.4|22.7|30|3 unidades|🍪|chips chocolate
*Galletas Gretel|525|5|67.2|26.3|30|3 unidades|🍪|chocolate costa
*Galletas Tuareg|512|1|70|24.1|38|3 unidades|🍪|coco costa
*Obleas Serranita|479|4.7|70.8|19.7|30|1 paquete|🍪|oblea serranitas
*Galletas de mantequilla McKay|478|5.9|74.7|17.3|40|1 paquete chico|🍪|mini
Galletas de coco|493|5.4|69.9|21.5|40|1 paquete chico|🥥|mckay costa
Galletas de champaña|385|8|78|4.5|30|3 unidades|🍪|
Galletas Vino o Maravilla|440|6.5|74|13|30|5 unidades|🍪|mckay costa
Galletas de avena|450|7|66|17.5|30|2 unidades|🍪|quaker
Galletón de avena o chips|460|6.5|63|20|70|1 unidad|🍪|galleton cookie
Barra de cereal|383|5|73|8.4|18|1 unidad|🍫|cereal bar costa quaker vivo
Barra de cereal Quaker frutilla|365|5|65|9|20|1 unidad|🍓|cereal bar colacion
*Gomitas Flipy|340|4.3|81|0.2|25|10 unidades|🍬|gomita ambrosoli
Gomitas Ambrosito o gomitas ácidas|345|3|82|0.3|30|1 puñado|🍬|ambrosoli
Marshmallows o malvas|330|2|80|0.2|25|4 unidades|🍡|guatones
Calugas|410|3|77|10|16|2 unidades|🍬|caluga sunny
Caramelos|390|0|97|0|6|1 unidad|🍬|dulce ambrosoli
Chupete Koyak|390|0|97|0|15|1 unidad|🍭|dulce koyak
Chicle|280|0|70|0|3|1 unidad|🍬|bigtime
Turrón de maní|480|12|55|23.5|25|1 trozo|🥜|
Cabritas dulces|430|4|84|8.7|30|1 taza grande|🍿|popcorn palomitas`,
postres: `
Torta de mil hojas|400|5|56|17.5|120|1 trozo|🍰|manjar milhojas
Torta tres leches|275|6|38|11|150|1 trozo|🍰|
*Torta lúcuma o chocolate San Jorge|319|4.7|41.1|15|105|1 trozo|🍰|torta
Torta selva negra|310|4.5|38|15.5|130|1 trozo|🍰|chocolate crema guinda
Torta de cumpleaños|330|4.5|45|15|120|1 trozo|🎂|torta bizcocho
Brazo de reina|315|6.5|59|6|80|1 trozo|🍰|manjar
Kuchen de manzana|260|3.5|40|10|130|1 trozo|🥧|tarta
Kuchen de nuez|400|6|45|22|110|1 trozo|🥧|tarta
Pie de limón|310|5|47|11.5|130|1 trozo|🥧|tarta
Cheesecake|320|6|28|21|130|1 trozo|🍰|frambuesa maracuya
Queque casero|375|6|54|15|80|1 trozo|🍰|bizcocho
Muffin|390|5.5|50|19|90|1 unidad|🧁|cupcake
Brownie|430|5|55|21.5|60|1 unidad|🍫|chocolate
Donut o dona|420|5|50|22.5|60|1 unidad|🍩|dunkin
Berlín con manjar|330|6.9|45.5|12.7|85|1 unidad|🍩|berlin pastelera
Churro con manjar|385|4.5|48|19.5|70|1 unidad|🥖|churros
Empolvado|380|5|68|10|50|1 unidad|🍪|manjar
Panqueque con manjar|270|7|42|8.3|100|1 unidad|🥞|celestino
Panqueques americanos|230|6.5|29|9.7|120|3 unidades|🥞|hotcakes pancakes
Waffle|300|7.5|35|14.5|90|1 unidad|🧇|
Leche asada|140|5.5|20|4.3|150|1 pote|🍮|postre
Leche nevada|125|4.5|18|4|180|1 pote|🍮|postre
Sémola con leche|125|3.5|22|2.6|150|1 pote|🍮|postre caramelo
Arroz con leche|135|3.5|24|2.8|150|1 pote|🍚|postre
Flan de vainilla|105|2.8|17.5|2.7|120|1 pote|🍮|postre soprole colun
Jalea|65|1.2|15|0|120|1 pote|🍮|gelatina ambrosoli
Jalea sin azúcar|10|1.6|0.4|0|120|1 pote|🍮|gelatina light diet
Mousse de chocolate|225|4.5|26|11.5|80|1 pote|🍫|postre
*Mousse chocolate Protein+ Soprole|119|11|11.6|3.2|80|1 pote|💪|proteina postre
Postre Manjarate|195|3.7|28|7.5|80|1 pote|🍮|soprole manjar chocolate
Suspiro limeño|290|5|48|8.5|100|1 copa|🍮|peruano
Tiramisú|290|5.5|29|16.5|120|1 trozo|🍰|cafe
Helado de crema|205|3.5|24|10.5|100|2 bolas|🍨|savory chocolate vainilla
Helado de agua|90|0|22.5|0|70|1 unidad|🍧|paleta chupete centella
Chomp|290|3.2|30|17.5|75|1 unidad|🍦|helado savory
Mega helado|320|3.8|32|19.5|75|1 unidad|🍦|helado magnum savory
Trululú o Centella|85|0|21|0|70|1 unidad|🍧|helado savory agua
Cono Crazy o Danky|280|3.8|35|13.8|85|1 unidad|🍦|helado savory bresler
*Helado Morochas|193|2.2|30.5|6.9|65|1 unidad|🍦|helado savory
*Helado Savory sin azúcar|94|1|13.6|4|100|2 bolas|🍨|vainilla light
McFlurry|185|4.5|28|6.3|250|1 unidad|🍦|mcdonalds helado
Cono de helado soft|165|4.5|25|5|120|1 unidad|🍦|mcdonalds`,
salado: `
Papas fritas Lay's clásicas|535|6.5|53|33|40|1 bolsa chica|🥔|lays papas bolsa evercrisp
*Papas Lay's jamón serrano|547|6.5|56|33|25|1 taza|🥔|lays papas
Papas Lay's artesanas|520|7.2|58|28.8|25|1 taza|🥔|lays papas
Papas fritas Marco Polo|535|6|53|33|40|1 bolsa chica|🥔|papas bolsa
Papas fritas Pringles|525|4.5|54|32|30|15 unidades|🥔|papas tubo
Papas fritas Kryzpo|530|5|56|32|30|15 unidades|🥔|papas tubo
*Doritos|510|6.1|68|25|43|1 bolsa chica|🔺|nachos queso
Cheetos|500|6.4|62|25|40|1 bolsa chica|🧀|palitos queso
*Ramitas saladas|515|8.3|62|26|42|1 bolsa chica|🥨|evercrisp
Ramitas de queso|519|8|57|28.5|42|1 bolsa chica|🥨|evercrisp
*Chis Pop|498|3.9|71|22|40|1 bolsa chica|🧀|chispop
Suflés de queso|530|6|58|30.5|30|1 bolsa chica|🧀|gatolate evercrisp
Tortillas chips o nachos|495|7|63|24|30|1 taza|🔺|pancho villa
Cabritas saladas|480|9|58|23.5|30|3 tazas|🍿|popcorn palomitas microondas
Cabritas sin aceite|385|13|74|4.5|25|3 tazas|🍿|popcorn palomitas
Ramitas de garbanzo Puri|440|9.9|53|19.1|22|1 bolsa|🥨|snack
Maní salado|605|24|14|50|30|1 puñado|🥜|marco polo mani
Maní confitado|480|12|58|22.5|30|1 puñado|🥜|mani dulce
Maní japonés|500|14|50|27|30|1 puñado|🥜|mani crujiente
Almendras|590|21|18|50|25|1 puñado|🌰|frutos secos
Nueces|654|15|14|65|25|1 puñado|🌰|nuez frutos secos
Castañas de cajú|580|17|30|44|25|1 puñado|🌰|frutos secos caju
Pistachos|570|20|25|45|25|1 puñado|🌰|frutos secos
Avellanas chilenas|640|14|14|61|25|1 puñado|🌰|frutos secos
Mix de frutos secos|540|16|34|39|30|1 puñado|🌰|pasas almendras
Semillas de zapallo o maravilla|580|25|15|49|20|2 cucharadas|🌻|pepas`,
bebidas: `
Agua|0|0|0|0|250|1 vaso|💧|mineral vital cachantun benedictino
*Coca-Cola|44|0|11|0|350|1 lata|🥤|cocacola coca cola bebida
Coca-Cola Zero o light|0|0|0|0|350|1 lata|🥤|cocacola coca cola sin azucar bebida
*Bilz|39|0|9.7|0|350|1 lata|🥤|bebida ccu
*Pap|36|0|9.1|0|350|1 lata|🥤|bebida papaya ccu
*Bilz o Pap Zero|0|0|0|0|350|1 lata|🥤|bebida sin azucar
*Kem|40|0|10|0|350|1 lata|🥤|bebida piña
Fanta|38|0|9.5|0|350|1 lata|🥤|bebida naranja
Sprite|38|0|9.5|0|350|1 lata|🥤|bebida limon
Pepsi|42|0|10.6|0|350|1 lata|🥤|bebida cola
Canada Dry Ginger Ale|36|0|9|0|350|1 lata|🥤|bebida
Inca Kola|42|0|10.5|0|350|1 lata|🥤|bebida
Bebida con azúcar|42|0|10.6|0|350|1 lata|🥤|gaseosa
Bebida zero|0|0|0|0|350|1 lata|🥤|gaseosa sin azucar light
*Néctar Watt's|24|0.1|5.7|0.1|200|1 vaso|🧃|watts jugo caja durazno naranja
*Jugo Watt's 100% fruta|60|0.3|14.4|0.1|200|1 cajita|🧃|watts manzana selección
Néctar Andina del Valle|42|0.2|10.2|0|200|1 vaso|🧃|jugo caja
Jugo en polvo con azúcar|25|0|6.2|0|200|1 vaso|🧃|zuko sobre
Jugo en polvo sin azúcar|2|0|0.4|0|200|1 vaso|🧃|livean zuko sobre
Jugo de naranja natural|45|0.7|10.4|0.2|200|1 vaso|🍊|exprimido
Jugo natural de fruta con azúcar|50|0.3|12|0.1|300|1 vaso|🧃|frutilla mango
Leche con plátano|78|2.8|12.5|1.9|300|1 vaso|🍌|batido licuado
Limonada|38|0.1|9.5|0|300|1 vaso|🍋|menta jengibre
Té sin azúcar|1|0|0.2|0|200|1 taza|🍵|te supremo lipton club
Té con azúcar|20|0|5|0|200|1 taza|🍵|te
Agüita de hierbas|1|0|0.2|0|200|1 taza|🍵|manzanilla menta
Té helado|30|0|7.4|0|300|1 vaso|🥤|lipton ice tea
Mate|2|0.1|0.3|0|250|1 mate|🧉|yerba
Café sin azúcar|2|0.2|0.2|0|200|1 taza|☕|nescafe
Café con azúcar|20|0.2|5|0|200|1 taza|☕|nescafe
Café con leche|38|2|4|1.6|250|1 taza|☕|nescafe cortado
Capuchino|45|2.3|4.5|1.9|240|1 taza|☕|cappuccino starbucks
Capuchino de sobre|62|1.2|10.5|1.8|200|1 taza|☕|nescafe dolca
Latte vainilla|75|2.8|11|2.2|350|1 vaso|☕|starbucks
Mocaccino|80|2.8|11.5|2.6|350|1 vaso|☕|starbucks moka
Frappé de café con crema|110|2|17|4|350|1 vaso|🥤|starbucks frappuccino
Chocolate caliente|85|3.3|12|2.7|250|1 taza|☕|cocoa
Leche con Milo|75|3.9|10.3|2.1|230|1 vaso|🥛|milo vaso leche
Leche con Nesquik|74|3.5|10|2.2|215|1 vaso|🥛|nesquik vaso leche
*Gatorade|24|0|6|0|500|1 botella|🥤|isotonica
*Powerade|21|0|4.9|0|500|1 botella|🥤|isotonica
*Gatorade o Powerade Zero|1|0|0|0|500|1 botella|🥤|isotonica
Red Bull|45|0|11|0|250|1 lata|⚡|energetica
Monster Energy|47|0|12|0|473|1 lata|⚡|energetica
Score o Mr. Big|45|0|11.3|0|500|1 lata|⚡|energetica
Energética sin azúcar|3|0|0.8|0|473|1 lata|⚡|monster ultra zero
Bubble tea|70|0.8|14.5|1|450|1 vaso|🥤|boba
Agua de coco|19|0.3|4.3|0.1|330|1 cajita|🥥|
Kombucha|18|0|4.4|0|350|1 botella|🍵|
Mix de fruta con agua saborizada|18|0|4.4|0|500|1 botella|💧|cachantun mas woman`,
alcohol: `
Cerveza lager|43|0.4|3.5|0|350|1 lata|🍺|cristal escudo corona heineken schop
Cerveza sin alcohol|22|0.3|4.8|0|350|1 lata|🍺|cristal cero
Schop|43|0.4|3.5|0|500|1 vaso|🍺|cerveza
Vino tinto|85|0.1|2.6|0|150|1 copa|🍷|
Vino blanco|82|0.1|2.6|0|150|1 copa|🥂|
Espumante|76|0.2|2.5|0|150|1 copa|🥂|champaña
Piscola|80|0|7.5|0|300|1 vaso|🥃|pisco coca cola
Piscola zero|50|0|0|0|300|1 vaso|🥃|pisco light
Pisco sour|175|0.3|19|0|120|1 copa|🍸|
Terremoto|135|0.4|18|0.6|400|1 vaso|🍹|pipeño helado piña
Mojito|75|0.1|9|0|300|1 vaso|🍹|ron
Ron cola|80|0|7.5|0|300|1 vaso|🥃|roncola
Whisky, vodka o ron solo|235|0|0|0|50|1 medida|🥃|
Michelada|45|0.5|4|0|400|1 vaso|🍺|cerveza limon
Fanschop|42|0.2|6.5|0|500|1 vaso|🍺|cerveza fanta
Borgoña|90|0.2|7|0|200|1 vaso|🍷|vino frutilla
Cola de mono|180|2.5|22|2.6|120|1 vaso|🥛|navidad`,
fit: `
Whey protein en polvo|395|78|8|5.5|32|1 medida|💪|proteina suero scoop
Whey isolate en polvo|370|87|3|1.2|30|1 medida|💪|proteina suero isolada
Proteína vegetal en polvo|380|72|10|5.8|32|1 medida|💪|vegana arveja
*Wild Protein barra chocolate|385|31.2|38.6|11.8|45|1 unidad|🍫|barra proteina
Wild Protein barra berries|320|33.4|25|9.6|45|1 unidad|🍓|barra proteina
*Wild Protein Pro barra|387|35|36|11.3|60|1 unidad|🍫|barra proteina
Wild Protein mini|348|33.4|30|10.5|30|1 unidad|🍫|barra proteina
*Wild Protein Shake en polvo|336|51.5|27.2|2.3|35|1 medida|💪|batido proteina
*Wild Protein Whey en polvo|387|69.3|13.1|6.4|36|1 medida|💪|batido proteina
*Wild Protein Shake & Go|59|4.3|4.7|2.5|310|1 botella|💪|batido
Barra de proteína Livean|273|35.6|22|4.3|45|1 unidad|🍫|barra proteina
Chef Protein Bar|325|27.1|37|7.8|60|1 unidad|🍫|barra proteina
Barra de proteína genérica|370|30|38|10.5|50|1 unidad|🍫|protein bar your goal
Wild Soul barra de maní|426|13.6|50|19|35|1 unidad|🥜|barra cereal
Batido ganador de peso|385|20|70|2.8|100|2 medidas|💪|gainer mass
Creatina|0|0|0|0|5|1 medida|⚪|monohidrato
Gel energético|250|0|62|0|40|1 unidad|⚡|running
Bebida proteica lista|58|8|4.5|0.8|330|1 botella|💪|shake proteina`,
};
export { normal };

export const CATALOGO = Object.entries(DATOS).flatMap(([cat, texto]) => texto.trim().split('\n').map(linea => {
  const etiqueta = linea.startsWith('*'), [nombre, kcal, p, c, g, porcion, medida, icono, alias = ''] = linea.replace(/^\*/, '').split('|');
  const id = 'x-' + normal(nombre).replace(/ /g, '-');
  return { id, nombre, kcal: +kcal, p: +p, c: +c, g: +g, porcion: +porcion, medida, icono, cat, etiqueta, clave: ' ' + normal(`${nombre} ${alias}`), titulo: normal(nombre) };
}));
const POR_ID = new Map(CATALOGO.map(a => [a.id, a]));
export const alimento = id => POR_ID.get(id);
// Bebidas y líquidos: sus valores son por 100 ml. El resto, por 100 g.
export const esLiquido = a => a.ml ?? (['bebidas', 'alcohol'].includes(a.cat) || /^(leche|bebida de|crema de leche|yogur bebible|chamyto)/i.test(a.nombre) && !/polvo|condensada|asada|nevada/i.test(a.nombre));
export const REVISION = '2026-12-31'; // última revisión automática de coherencia
const PREPARACION = [[/en polvo|sobre$/i, 'en polvo'], [/crud[oa]/i, 'crudo'], [/cocid[oa]s?|al vapor/i, 'cocido'], [/frit[oa]s?/i, 'frito'], [/plancha|asad[oa]|horno/i, 'a la plancha o al horno'], [/conserva|al agua|en aceite/i, 'en conserva']];
// De dónde sale cada dato. "sinverificar" significa que no hay una fuente anotada: es una aproximación.
export function procedencia(a) {
  const estado = a.propio ? 'persona' : a.aprox ? 'promedio' : a.cat === 'linea' ? 'voluntarios' : a.etiqueta ? 'etiqueta' : 'sinverificar';
  const calza = a.propio || coherente(a);
  return {
    estado, calza, revisado: a.propio ? null : REVISION, unidad: esLiquido(a) ? '100 ml' : '100 g', preparacion: PREPARACION.find(([re]) => re.test(a.nombre))?.[1] || (a.cat === 'platos' ? 'preparación casera' : 'sin especificar'),
    fuente: { persona: 'Persona usuaria', promedio: 'Promedio de productos similares en Open Food Facts', voluntarios: 'Open Food Facts', etiqueta: 'Etiqueta del producto, vía Open Food Facts', sinverificar: 'Sin fuente documentada' }[estado],
    texto: { persona: 'Lo creaste tú.', promedio: 'Este producto no tenía su tabla cargada: es el promedio de los de su tipo. Si tienes el envase, corrígelo con “Crear alimento”.', voluntarios: 'Datos de la etiqueta, cargados por voluntarios de Open Food Facts. Pueden tener errores.', etiqueta: 'Valores leídos de una etiqueta.', sinverificar: 'Valor aproximado y sin verificar. Puede variar bastante según la receta.' }[estado] + (calza ? '' : ' Su energía no calza bien con sus nutrientes: puede haber un error. Compáralo con el envase.'),
  };
}
// ¿La energía calza con los nutrientes? La fibra aporta menos (2 kcal por gramo) y el alcohol aporta 7: por eso es un rango.
export function coherente(a, margen = .15) {
  const max = a.p * 4 + a.c * 4 + a.g * 9, min = a.p * 4 + a.c * 2 + a.g * 9, tol = Math.max(16, a.kcal * margen);
  return a.cat === 'alcohol' ? a.kcal >= max - tol : a.kcal <= max + tol && a.kcal >= min - tol;
}

// Todas las palabras deben aparecer, en cualquier orden. Primero lo que empieza igual.
export function buscarEn(lista, consulta, max = 40) {
  const q = normal(consulta), palabras = q.split(' ').filter(x => x && !['con', 'de', 'y', 'la', 'el'].includes(x));
  if (!palabras.length) return [];
  // El plural también encuentra el singular: "vienesas" y "vienesa".
  palabras.forEach((w, i) => { if (w.length > 4 && w.endsWith('s')) palabras[i] = w.slice(0, -1); });
  return lista.map(a => {
    const clave = a.clave || ' ' + normal(a.nombre), titulo = a.titulo || normal(a.nombre);
    if (!palabras.every(w => clave.includes(' ' + w) || (w.length > 3 && clave.includes(w)))) return null;
    const puntos = (titulo === q ? 100 : 0) + (titulo.startsWith(q) ? 40 : 0) + palabras.filter(w => (' ' + titulo).includes(' ' + w)).length * 10 - titulo.length / 20 - (a.aprox ? 3 : 0);
    return [puntos, a];
  }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, max).map(x => x[1]);
}
// Si se escribe "yogur con milo" y no hay nada exacto, se ofrecen las partes por separado.
export function buscarPartes(lista, consulta) {
  const partes = normal(consulta).split(/ con | y | mas /).filter(x => x.length > 2);
  if (partes.length < 2) return [];
  const vistos = new Set();
  return partes.flatMap(x => buscarEn(lista, x, 4)).filter(a => !vistos.has(a.id) && vistos.add(a.id));
}
