// Ideas de comida y cómo cocinarlas.
// nombre | presupuesto (1 bajo, 2 medio, 3 alto) | alimento gramos… | técnicas en orden | cómo servir
const TEXTO = {
desayuno: `
Avena con leche, plátano y maní|1|avena 60 leche 300 platano 120 mani 20|avenaolla:leche fruta:platano|Sirve la avena caliente, pon el plátano encima y termina con la mantequilla de maní.
Marraqueta con huevos revueltos y tomate|1|marraqueta 100 huevo 110 tomate 80 leche 200|tostar:marraqueta picar:tomate revueltos|Rellena la marraqueta con el huevo y el tomate. Acompaña con el vaso de leche.
Tortillas de maíz con huevo y palta|1|tortillamaiz 90 huevo 110 palta 50 naranja 160|calentar:tortillamaiz revueltos palta|Reparte el huevo y la palta en las tortillas. La naranja va al lado.
Tortillas de maíz con porotos y palta|1|tortillamaiz 90 porotos 150 palta 50 soya 250|calentar:tortillamaiz porotosmolidos palta|Unta los porotos en las tortillas y pon la palta encima. Acompaña con la bebida de soya.
Leche con harina tostada y plátano|1|leche 300 harinatostada 45 platano 120|licuar:leche,harinatostada,platano|Sirve de inmediato, bien helado. Si queda espeso, agrega un chorrito de agua.
Panqueques de avena y plátano|1|avena 55 huevo 110 platano 120 leche 60|licuar:avena,huevo,platano,leche panqueque:huevo|Apila los panqueques. Si te guardaste rodajas de plátano, ponlas encima.
Avena remojada con manzana y canela|1|avena 55 leche 200 yogur 100 manzana 120|remojar:avena,leche,yogur fruta:manzana|Revuelve la avena, pon la manzana encima y agrega canela.
Marraqueta con palta y huevo duro|1|marraqueta 90 palta 55 huevo 110|duros tostar:marraqueta palta|Unta la palta y pon encima el huevo en rodajas, con una pizca de sal.
Pan integral con quesillo y tomate|1|integral 90 quesillo 70 tomate 100 leche 200|tostar:integral picar:tomate|Arma los panes con quesillo y tomate. Acompaña con la leche.
Arroz con leche liviano y manzana|1|arroz 150 leche 250 manzana 100|calentarolla:arroz,leche fruta:manzana|Sirve tibio con la manzana y canela. Si usas arroz que sobró, que haya estado refrigerado, y caliéntalo hasta que humee.
Bebida de soya con avena y pera|1|soya 300 avena 55 pera 170|avenaolla:soya fruta:pera|Sirve la avena con la pera encima.
Yogur griego con avena y manzana|2|griego 250 avena 50 manzana 170 nueces 15|fruta:manzana mezclar:griego,avena|Pon la manzana y las nueces encima del yogur.
Pan integral con huevo y palta|2|integral 90 huevo 110 palta 60 platano 120|tostar:integral fritos palta|Unta la palta en el pan y pon el huevo encima. El plátano va de postre.
Omelette de champiñones y queso|2|huevo 165 champinon 80 mantecoso 25 integral 60|picar:champinon saltear:champinon omelette:huevo,mantecoso tostar:integral|Dobla el omelette y sírvelo con el pan tostado.
Pan pita con pavo y quesillo|2|pita 75 jamon 60 quesillo 50 tomate 80|calentar:pita picar:tomate|Abre el pan pita y rellénalo con el pavo, el quesillo y el tomate.
Batido de plátano, avena y maní|2|leche 300 platano 120 avena 40 mani 25|licuar:leche,platano,avena,mani|Sirve de inmediato. Con hielo queda más espeso.
Tostadas con ricotta, frutilla y miel|2|integral 90 ricotta 100 frutilla 120 miel 10|tostar:integral fruta:frutilla untar:integral,ricotta|Pon las frutillas sobre la ricotta y un hilo de miel.
Tortilla con huevo y espinaca|2|tortillatrigo 70 huevo 110 espinaca 60 quesofresco 40|saltear:espinaca revueltos calentar:tortillatrigo|Rellena la tortilla con el huevo, la espinaca y el queso. Enróllala bien apretada.
Yogur griego con granola y arándanos|3|griego 300 granola 50 berries 100|lavar:berries|Sirve el yogur, después la granola y al final los arándanos, para que siga crujiente.
Tortillas de maíz con salmón y palta|3|tortillamaiz 90 salmon 80 palta 60 berries 80|plancha:salmon calentar:tortillamaiz palta|Reparte la palta y el salmón desmenuzado en las tortillas. Los arándanos van aparte.
Pudín de chía con kiwi y almendras|3|soya 300 chia 35 kiwi 150 almendras 20|remojar:chia,soya fruta:kiwi|Pon el kiwi y las almendras encima. Se come frío.
Bowl de quínoa con leche y frutilla|3|quinoa 180 leche 250 frutilla 120 almendras 15|calentarolla:quinoa,leche fruta:frutilla|Sirve tibio con las frutillas y las almendras encima.
Tostadas con salmón y huevo|3|integral 80 salmon 70 huevo 110 ensalada 30|tostar:integral plancha:salmon duros|Pon el salmón y el huevo sobre el pan, con unas hojas verdes.`,
almuerzo: `
Lentejas con arroz y ensalada|1|lentejas 300 arroz 150 ensalada 100 aceite 10 naranja 160|arroz lentejas ensalada:ensalada|Sirve las lentejas con el arroz al lado. La naranja ayuda a absorber el hierro.
Porotos con fideos y ensalada|1|porotos 300 fideos 100 tomate 120 aceite 10|legumbre:porotos calentarolla:porotos,fideos ensalada:tomate|Sirve el guiso bien caliente y la ensalada aparte.
Jurel con papas y ensalada|1|jurel 150 papa 300 ensalada 100 zanahoria 80 aceite 10|papas lata:jurel ensalada:ensalada,zanahoria|Pon el jurel sobre las papas y termina con limón.
Truto de pollo con arroz y zanahoria|1|truto 150 arroz 230 zanahoria 100 ensalada 80 aceite 5|horno:truto,zanahoria arroz ensalada:ensalada|Sirve el truto con el arroz y moja todo con el jugo de la bandeja.
Charquicán de carne|1|molida 100 papa 250 zapallo 150 choclo 60 cebolla 50|sofrito:cebolla dorar:molida guiso:papa,zapallo,choclo|Muele un poco las verduras con la cuchara y sirve caliente.
Garbanzos guisados con espinaca|1|garbanzos 260 espinaca 80 cebolla 60 salsatomate 80 arroz 100 aceite 8|legumbre:garbanzos sofrito:cebolla guiso:garbanzos,salsatomate,espinaca arroz|Sirve los garbanzos sobre el arroz.
Fideos con salsa de lentejas|1|fideos 230 lentejas 180 salsatomate 120 zanahoria 60 aceite 8|fideos sofrito:zanahoria guiso:lentejas,salsatomate|Mezcla los fideos con la salsa y sirve de inmediato.
Tortilla de papas con ensalada|1|papa 250 huevo 165 cebolla 60 ensalada 100 aceite 12|picar:papa,cebolla saltear:papa,cebolla tortilla:huevo ensalada:ensalada|Corta la tortilla en triángulos y sírvela con la ensalada.
Arroz con huevo y porotos verdes|1|arroz 260 huevo 165 porotosverdes 130 tomate 100 aceite 8|arroz vapor:porotosverdes fritos picar:tomate|Pon los huevos sobre el arroz, y las verduras al lado.
Budín de atún con arroz|1|atun 120 arroz 220 huevo 55 zanahoria 80 ensalada 80|arroz lata:atun picar:zanahoria mezclar:atun,arroz,huevo,zanahoria hornear:atun|Deja reposar 5 minutos antes de cortar. Acompaña con ensalada.
Guiso de mote con verduras y pollo|1|mote 250 pollo 120 zapallo 100 cebolla 50 aceite 8|picar:zapallo,cebolla dorar:pollo guiso:mote,zapallo|Sirve en plato hondo, con perejil si tienes.
Porotos con zapallo y choclo|1|porotos 280 zapallo 150 choclo 90 cebolla 50 aceite 10|legumbre:porotos sofrito:cebolla guiso:porotos,zapallo,choclo|El zapallo se deshace y espesa el guiso. Sirve con una pizca de ají de color.
Hamburguesas de lentejas con papas|1|lentejas 220 avena 40 huevo 55 papa 250 ensalada 100 aceite 10|papas moler:lentejas mezclar:lentejas,avena,huevo sarten:lentejas ensalada:ensalada|Sirve las hamburguesas con las papas y la ensalada.
Pechuga de pollo con papas y brócoli|2|pollo 150 papa 330 brocoli 120 aceite 12|papas plancha:pollo vapor:brocoli|Corta el pollo en láminas y sírvelo con las papas y el brócoli.
Fideos con carne molida y tomate|2|fideos 240 molida 120 salsatomate 120 zanahoria 50 ensalada 80|fideos sofrito:zanahoria dorar:molida guiso:molida,salsatomate|Mezcla la salsa con los fideos. La ensalada va aparte.
Merluza con arroz y ensalada|2|merluza 180 arroz 250 ensalada 120 aceite 12|arroz horno:merluza ensalada:ensalada|Termina la merluza con limón.
Garbanzos con tofu y verduras|2|garbanzos 220 tofu 120 brocoli 120 tomate 100 aceite 5|legumbre:garbanzos dorar:tofu saltear:brocoli,tomate|Junta todo en la sartén un minuto y sirve.
Pollo salteado con verduras y arroz|2|pollo 150 arroz 240 pimenton 80 zanahoria 60 cebolla 50 aceite 10|arroz picar:pimenton,zanahoria,cebolla dorar:pollo saltear:pimenton,zanahoria,cebolla|Sirve el salteado sobre el arroz, con limón y cilantro.
Cazuela de pollo|2|truto 150 papa 200 zapallo 120 choclo 90 arroz 60|picar:papa,zapallo olla:truto,papa,zapallo,choclo|Sirve una presa, una papa, zapallo y choclo por plato, con bastante caldo.
Lomo de cerdo con puré de papas|2|cerdo 150 papa 300 leche 50 repollo 100 aceite 8|papas pure:papa,leche plancha:cerdo ensalada:repollo|Deja reposar la carne 3 minutos, córtala y sírvela con el puré.
Fajitas de pollo y pimentón|2|tortillatrigo 100 pollo 140 pimenton 100 cebolla 60 palta 50 aceite 8|picar:pimenton,cebolla dorar:pollo saltear:pimenton,cebolla calentar:tortillatrigo|Reparte el relleno en las tortillas, agrega palta y enrolla.
Pavo a la plancha con mote y tomate|2|pavo 150 mote 260 tomate 120 cebolla 40 aceite 12|picar:tomate,cebolla mezclar:mote,tomate,cebolla plancha:pavo|Sirve el pavo sobre la ensalada de mote.
Pescado al horno con papas y tomate|2|reineta 170 papa 300 tomate 120 cebolla 60 aceite 12|picar:papa,tomate,cebolla horno:reineta,papa,tomate|Sirve directo de la bandeja, con limón.
Fideos con atún y espinaca|2|fideos 250 atun 120 espinaca 80 tomate 100 aceite 10|fideos lata:atun saltear:espinaca,tomate|Mezcla todo en la olla caliente y sirve.
Zapallitos rellenos con carne|2|zapallito 250 molida 120 arroz 150 mantecoso 25 cebolla 50|arroz sofrito:cebolla dorar:molida rellenar:zapallito,molida,mantecoso|Sirve dos mitades por persona, con el arroz.
Cuscús con pollo y verduras|2|cuscus 240 pollo 140 zapallito 100 zanahoria 60 aceite 10|cuscus dorar:pollo saltear:zapallito,zanahoria|Suelta el cuscús con un tenedor y mézclalo con lo demás.
Lentejas con huevo y ensalada|2|lentejas 280 huevo 110 betarraga 100 ensalada 60 arroz 80 aceite 8|lentejas duros ensalada:betarraga,ensalada|Pon el huevo partido sobre las lentejas.
Salmón con quínoa y brócoli|3|salmon 150 quinoa 220 brocoli 130 aceite 5|quinoa plancha:salmon vapor:brocoli|Sirve el salmón sobre la quínoa, con limón.
Posta con papas y ensalada|3|posta 150 papa 320 ensalada 120 aceite 12|papas plancha:posta ensalada:ensalada|Deja reposar la carne 3 minutos y córtala contra la fibra.
Camarones salteados con arroz|3|camaron 180 arroz 260 pimenton 80 arvejas 60 aceite 12|arroz picar:pimenton saltear:pimenton,arvejas dorar:camaron|Mezcla los camarones con el arroz y las verduras. Termina con limón.
Bistec a lo pobre liviano|3|posta 150 papa 280 huevo 55 cebolla 100 aceite 12|picar:papa,cebolla horno:papa saltear:cebolla plancha:posta fritos|Sirve la carne con la cebolla y el huevo encima. Las papas van al horno, no fritas.
Ensalada de quínoa, pollo y palta|3|quinoa 230 pollo 140 palta 60 tomate 100 choclo 60|quinoa plancha:pollo picar:tomate palta mezclar:quinoa,tomate,choclo|Pon el pollo en láminas y la palta sobre la quínoa.
Salmón con camote y porotos verdes|3|salmon 150 camote 280 porotosverdes 130 aceite 6|picar:camote horno:camote,salmon vapor:porotosverdes|Sirve todo junto, con limón y pimienta.`,
once: `
Marraqueta con jurel y palta|1|marraqueta 100 jurel 90 palta 50 tomate 80|lata:jurel tostar:marraqueta palta picar:tomate|Unta la palta, pon el jurel y termina con el tomate.
Tortillas de maíz con porotos y tomate|1|tortillamaiz 90 porotos 180 tomate 100 palta 40|calentar:tortillamaiz porotosmolidos picar:tomate palta|Unta los porotos en las tortillas y termina con tomate y palta.
Leche con avena y manzana|1|leche 350 avena 60 manzana 170|avenaolla:leche fruta:manzana|Sirve la avena caliente con la manzana encima.
Pan con huevo revuelto y té|1|marraqueta 100 huevo 110 tomate 60|revueltos tostar:marraqueta picar:tomate|Rellena el pan con el huevo y el tomate. El té, ojalá con poca azúcar.
Pan con quesillo y palta|1|integral 90 quesillo 70 palta 50|tostar:integral palta|Unta la palta y pon el quesillo encima.
Pan con pasta de garbanzos y zanahoria|1|integral 90 garbanzos 120 zanahoria 80 aceite 8|legumbre:garbanzos licuar:garbanzos,aceite picar:zanahoria tostar:integral|Unta la pasta en el pan. La zanahoria va en palitos, para untar.
Panqueques con plátano|1|avena 50 huevo 110 leche 120 platano 100|licuar:avena,huevo,leche panqueque:huevo fruta:platano|Rellena los panqueques con el plátano.
Churrasco de pollo con tomate|1|marraqueta 100 pollo 90 tomate 80|plancha:pollo tostar:marraqueta picar:tomate|Arma el sándwich con el pollo en láminas y harto tomate.
Pan con lentejas y tomate|1|integral 90 lentejas 140 tomate 80 aceite 6|moler:lentejas tostar:integral picar:tomate|Unta las lentejas molidas con aceite y comino, y pon el tomate encima.
Bebida de soya con plátano y tortillas|1|soya 300 platano 120 tortillamaiz 60 mani 20|licuar:soya,platano calentar:tortillamaiz untar:tortillamaiz,mani|Acompaña el batido con las tortillas con maní.
Pan integral con pollo y palta|2|integral 90 pollo 100 palta 60 tomate 80|plancha:pollo tostar:integral palta picar:tomate|Arma el pan con palta, pollo y tomate.
Pan integral con atún y tomate|2|integral 90 atun 120 tomate 100 aceite 8|lata:atun picar:tomate mezclar:atun,tomate tostar:integral|Pon la mezcla sobre el pan tostado.
Pan pita con hummus y pepino|2|pita 75 hummus 80 pepino 100 huevo 55|duros picar:pepino calentar:pita|Unta el hummus, agrega el pepino y el huevo en rodajas.
Barros Luco liviano|2|marraqueta 90 posta 90 mantecoso 30|plancha:posta fundir:mantecoso tostar:marraqueta|Pon la carne con el queso derretido dentro del pan caliente.
Tostadas con ricotta y tomate|2|integral 90 ricotta 110 tomate 100 aceite 5|tostar:integral picar:tomate untar:integral,ricotta|Pon el tomate sobre la ricotta, con orégano y unas gotas de aceite.
Yogur griego con frutilla y granola|2|griego 230 frutilla 150 granola 40|fruta:frutilla|Sirve el yogur con la fruta, y la granola al final.
Quesadilla de champiñones|2|tortillatrigo 75 mantecoso 45 champinon 80 tomate 60|picar:champinon saltear:champinon fundir:mantecoso|Dobla la tortilla, córtala en triángulos y acompaña con tomate.
Pan con pavo, quesillo y tomate|2|integral 90 jamon 70 quesillo 50 tomate 80|tostar:integral picar:tomate|Arma el pan con el pavo, el quesillo y el tomate.
Tostadas integrales con salmón y palta|3|integral 90 salmon 90 palta 60 ensalada 50|plancha:salmon tostar:integral palta|Unta la palta y pon el salmón con hojas verdes.
Tostadas con ricotta, durazno y almendras|3|integral 90 ricotta 120 durazno 130 almendras 15|tostar:integral fruta:durazno untar:integral,ricotta|Pon el durazno y las almendras sobre la ricotta.
Pan pita con camarones y palta|3|pita 80 camaron 120 palta 50 tomate 80|dorar:camaron calentar:pita palta picar:tomate|Rellena el pan pita con palta, camarones y tomate.`,
cena: `
Tortilla de huevo con papa y tomate|1|huevo 165 papa 200 tomate 100|picar:papa saltear:papa tortilla:huevo picar:tomate|Corta la tortilla y sírvela con el tomate.
Sopa de lentejas con zapallo|1|lentejas 230 zapallo 150 zanahoria 60 cebolla 40 aceite 6|sofrito:cebolla,zanahoria olla:lentejas,zapallo|Sirve bien caliente, con un chorrito de limón.
Arroz con jurel y tomate|1|arroz 190 jurel 120 tomate 100 cebolla 40 aceite 5|arroz lata:jurel saltear:cebolla,tomate|Mezcla el jurel con el salteado y ponlo sobre el arroz.
Crema de zapallo con huevo|1|zapallo 300 papa 120 leche 100 huevo 110|picar:zapallo,papa olla:zapallo,papa licuar:zapallo,papa,leche duros|Sirve la crema con el huevo picado encima.
Ensalada de porotos, choclo y tomate|1|porotos 220 choclo 100 tomate 120 cebolla 30 aceite 10|legumbre:porotos picar:tomate,cebolla mezclar:porotos,choclo,tomate,cebolla|Se come fría. Aliña con limón, aceite y cilantro.
Fideos salteados con huevo y verduras|1|fideos 200 huevo 110 repollo 100 zanahoria 60 aceite 8|fideos picar:repollo,zanahoria saltear:repollo,zanahoria revueltos|Junta todo en la sartén un minuto, con ajo y pimienta.
Papas rellenas con atún|1|papa 300 atun 100 choclo 60 yogur 40|papas lata:atun mezclar:atun,choclo,yogur|Abre las papas al medio y rellénalas con la mezcla.
Guiso de zapallitos con huevo|1|zapallito 250 huevo 110 choclo 80 quesofresco 40 cebolla 40|picar:zapallito,cebolla sofrito:cebolla guiso:zapallito,choclo revolverhuevo:huevo|Agrega el queso al final y sirve cuando se ablande.
Garbanzos salteados con tomate y arroz|1|garbanzos 180 tomate 120 arroz 140 cebolla 40 aceite 8|legumbre:garbanzos arroz saltear:garbanzos,tomate,cebolla|Sirve los garbanzos dorados sobre el arroz.
Arroz salteado con tofu y verduras|2|arroz 200 tofu 150 zanahoria 80 brocoli 80 aceite 6|picar:zanahoria,brocoli dorar:tofu saltear:zanahoria,brocoli,arroz|Agrega jengibre y limón, y sirve.
Pollo a la plancha con ensalada chilena|2|pollo 140 tomate 180 cebolla 50 papa 180 aceite 10|papas picar:tomate,cebolla plancha:pollo|Aliña el tomate con cebolla y sirve con el pollo y las papas.
Omelette de espinaca y queso|2|huevo 165 espinaca 80 mantecoso 30 integral 60 tomate 80|saltear:espinaca omelette:huevo,mantecoso tostar:integral|Sirve con el pan y el tomate en rodajas.
Tacos de carne molida y porotos|2|tortillamaiz 90 molida 90 porotos 100 tomate 80 ensalada 40|dorar:molida guiso:molida,porotos calentar:tortillamaiz picar:tomate|Reparte la carne en las tortillas y termina con tomate y hojas verdes.
Merluza con puré de zapallo|2|merluza 170 zapallo 250 papa 100 leche 40 aceite 8|olla:zapallo,papa pure:zapallo,papa,leche horno:merluza|Sirve la merluza sobre el puré, con limón.
Sopa de pollo con fideos|2|pollo 130 fideos 130 zanahoria 80 zapallito 80 cebolla 40 aceite 4|picar:zanahoria,zapallito,cebolla olla:pollo,zanahoria,zapallito,fideos|Desmenuza el pollo, devuélvelo a la olla y sirve.
Ensalada César de pollo|2|pollo 130 ensalada 150 integral 50 griego 60 mantecoso 20|plancha:pollo tostar:integral mezclar:griego ensalada:ensalada|Corta el pan en cubos. Usa el yogur con limón y ajo como aderezo.
Pavo con camote al horno|2|pavo 140 camote 230 porotosverdes 120 aceite 8|picar:camote horno:camote,pavo vapor:porotosverdes|Sirve todo junto con limón o pimienta.
Tofu con porotos verdes y arroz|2|tofu 170 porotosverdes 150 arroz 170 aceite 6|arroz dorar:tofu saltear:porotosverdes|Agrega jengibre, ajo y limón si tienes.
Reineta con ensalada de papas|2|reineta 160 papa 220 porotosverdes 80 yogur 50|papas vapor:porotosverdes mezclar:papa,porotosverdes,yogur plancha:reineta|Sirve la reineta con la ensalada tibia.
Bowl de quínoa con pollo y palta|3|quinoa 200 pollo 110 palta 60 tomate 80|quinoa plancha:pollo palta picar:tomate|Ordena todo sobre la quínoa y aliña con limón.
Salmón con ensalada y papas|3|salmon 140 papa 200 ensalada 120 aceite 5|papas plancha:salmon ensalada:ensalada|Sirve el salmón con limón.
Wok de camarones con fideos|3|camaron 160 fideos 170 pimenton 80 zapallito 80 aceite 10|fideos picar:pimenton,zapallito saltear:pimenton,zapallito dorar:camaron|Mezcla todo a fuego fuerte un minuto.
Posta con verduras salteadas|3|posta 140 champinon 100 pimenton 80 arroz 160 aceite 10|arroz picar:champinon,pimenton plancha:posta saltear:champinon,pimenton|Corta la carne en tiras y mézclala con las verduras.`,
extra: `
Plátano con mantequilla de maní|1|platano 120 mani 20|fruta:platano|Unta el maní en las rodajas.
Leche con plátano|1|leche 300 platano 120|licuar:leche,platano|Sirve de inmediato, bien helada.
Huevo duro y fruta|1|huevo 110 manzana 170|duros fruta:manzana|Pela los huevos y agrega una pizca de sal.
Bebida de soya y plátano|1|soya 300 platano 120|licuar:soya,platano|Sirve de inmediato.
Yogur con avena y manzana|1|yogur 200 avena 25 manzana 120|fruta:manzana mezclar:yogur,avena|Pon la manzana encima.
Garbanzos crocantes|1|garbanzos 130 aceite 5|legumbre:garbanzos horno:garbanzos|Agrega ají de color o merkén. Quedan crocantes al enfriarse.
Naranja con nueces|1|naranja 200 nueces 20|fruta:naranja|Junta las nueces con la naranja en gajos.
Tortilla de maíz con palta|1|tortillamaiz 50 palta 50 tomate 50|calentar:tortillamaiz palta picar:tomate|Unta la palta y pon el tomate encima.
Quesillo con pera|1|quesillo 80 pera 170|fruta:pera|Alterna láminas de pera y quesillo.
Yogur griego con fruta|2|griego 200 manzana 170|fruta:manzana|Pon la fruta sobre el yogur.
Palitos de zanahoria con hummus|2|zanahoria 120 hummus 80|picar:zanahoria|Corta la zanahoria en palitos para untar.
Ricotta con durazno|2|ricotta 120 durazno 150 miel 10|fruta:durazno|Pon el durazno sobre la ricotta y un hilo de miel.
Batido de frutilla|2|leche 300 frutilla 150 miel 10|licuar:leche,frutilla,miel|Sirve bien helado.
Rollitos de pavo y queso|2|jamon 60 quesofresco 50 uva 100|picar:quesofresco|Envuelve el queso en el pavo. Las uvas van aparte.
Yogur griego con nueces y arándanos|3|griego 200 nueces 15 berries 100|lavar:berries|Pon las nueces y los arándanos sobre el yogur.
Kiwi con almendras y yogur|3|kiwi 160 almendras 15 griego 150|fruta:kiwi|Mezcla el yogur con el kiwi y termina con las almendras.
Leche con cacao y almendras|3|leche 300 cacao 10 almendras 20|calentarolla:leche,cacao|Sirve caliente, con las almendras al lado.`,
};
export const IDEAS = Object.fromEntries(Object.entries(TEXTO).map(([b, t]) => [b, t.trim().split('\n').map(l => {
  const [nombre, nivel, ing, tec, servir] = l.split('|'), x = ing.split(' '), al = {}; for (let i = 0; i < x.length; i += 2) al[x[i]] = +x[i + 1];
  return [nombre, +nivel, al, tec.split(' ').map(y => { const [t, z] = y.split(':'); return [t, z ? z.split(',') : []]; }), servir];
})]));

// Técnicas: cada una devuelve pasos [escena, título, explicación, minutos]. N = nombres de los alimentos.
const CARNE = { pollo: ['pollo', 'Aplana la parte gruesa para que se cocine parejo. Cinco a seis minutos por lado a fuego medio. El color no basta para saber si está listo: con termómetro, el centro debe marcar 74 °C.', 12], pavo: ['pavo', 'Cuatro a cinco minutos por lado a fuego medio. Con termómetro, el centro debe marcar 74 °C.', 10], cerdo: ['cerdo', 'Cuatro a cinco minutos por lado. Con termómetro, el centro debe marcar 63 °C. Después déjalo reposar 3 minutos.', 10], posta: ['carne', 'Sartén bien caliente, tres a cuatro minutos por lado, sin moverla. Con termómetro, el centro debe marcar 63 °C, y después reposa 3 minutos.', 6], salmon: ['salmón', 'Primero por el lado de la piel, cuatro a cinco minutos. Dalo vuelta y deja dos más. Está listo cuando se separa en láminas.', 7], reineta: ['reineta', 'Tres a cuatro minutos por lado, a fuego medio. Está lista cuando se separa en láminas.', 8] };
const DORAR = { pollo: ['Corta el pollo en cubos y dóralo a fuego fuerte, sin revolver al principio. Son unos 8 minutos. Con termómetro, el trozo más grueso debe marcar 74 °C.', 8], molida: ['Extiende la carne en la sartén caliente y déjala dorar antes de separarla con la cuchara. Cocínala entera, sin partes crudas: con termómetro, 71 °C.', 8], tofu: ['Seca bien el tofu con papel y córtalo en cubos. Dóralo unos 3 minutos por lado: seco queda crocante.', 9], camaron: ['Fuego fuerte y rápido: uno a dos minutos por lado. Cuando están rosados y curvados, sácalos.', 4] };
const HORNO = { truto: ['Horno a 200 grados. Pon el truto con sal, pimienta y ajo, y hornea unos 40 minutos. Con termómetro, junto al hueso debe marcar 74 °C.', 40], merluza: ['Horno a 200 grados. Aceite, sal, limón y 12 a 15 minutos. Está lista cuando se separa en láminas.', 15], reineta: ['Horno a 200 grados. Parte con las papas unos 25 minutos y agrega el pescado en los últimos 15.', 40], papa: ['Horno a 210 grados. Las papas van en una sola capa, con poco aceite, 35 minutos. Dalas vuelta a la mitad.', 35], camote: ['Horno a 200 grados. Primero el camote unos 20 minutos, y después agrega la carne o el pescado hasta que esté cocido.', 35], garbanzos: ['Seca muy bien los garbanzos. Horno a 200 grados, 30 minutos, moviendo la bandeja a la mitad.', 30] };
const lista = N => N.length < 2 ? N[0] || '' : `${N.slice(0, -1).join(', ')} y ${N.at(-1)}`;
const T = {
  arroz: () => [['lavar', 'Lava el arroz', 'Enjuágalo hasta que el agua salga casi clara. Así queda suelto.', 1, ['arroz']], ['olla', 'Cuece el arroz', 'Una taza de arroz por dos de agua y una pizca de sal. Cuando hierva, baja el fuego, tapa y espera 15 minutos. Apaga y déjalo reposar 5 más, sin destapar.', 20, ['arroz'], { tapa: 1 }]],
  fideos: () => [['olla', 'Cuece los fideos', 'Harta agua hirviendo con sal. Cuécelos el tiempo que dice el paquete, menos un minuto. Guarda un poco del agua: sirve para unir la salsa.', 10, ['fideos']]],
  papas: () => [['olla', 'Cuece las papas', 'Ponlas en agua fría con sal y prende el fuego. Son unos 20 minutos desde que hierve. Están listas cuando el cuchillo entra sin fuerza.', 22, ['papa']]],
  quinoa: () => [['lavar', 'Lava la quínoa', 'Frótala bajo el agua hasta que no haga espuma. Eso le quita lo amargo.', 2, ['quinoa']], ['olla', 'Cuece la quínoa', 'Una taza de quínoa por dos de agua, 15 minutos a fuego bajo y tapada. Está lista cuando se le ve un hilito blanco.', 15, ['quinoa'], { tapa: 1 }]],
  cuscus: () => [['verter', 'Hidrata el cuscús', 'Una taza de cuscús por una de agua hirviendo. Tapa, espera 5 minutos y suéltalo con un tenedor.', 6, ['cuscus']]],
  lentejas: () => [['olla', 'Cocina las lentejas', 'Si son secas, cuécelas unos 30 minutos en agua, sin sal al principio. Si ya están cocidas, solo caliéntalas con un sofrito y comino.', 30, ['lentejas']]],
  legumbre: a => [['lavar', `Prepara los ${a[0]}`, `Si son de tarro, enjuágalos bien para sacarles sal. Si son secos, déjalos en remojo la noche anterior, bota esa agua, hiérvelos fuerte al menos 10 minutos y sigue hasta que estén blandos. No los comas crudos ni a medio cocer.`, 2, a]],
  picar: (a, N) => [['picar', `Pica ${lista(N)}`, `Lava y corta en trozos parejos, para que todo se cocine al mismo tiempo. Los dedos que sujetan van doblados, como una garra.`, 4, a]],
  fruta: (a, N) => [['picar', `Corta ${lista(N)}`, 'Lava la fruta y córtala justo antes de comer, para que no se ponga oscura.', 2, a]],
  lavar: (a, N) => [['lavar', `Lava ${lista(N)}`, 'Pásalos por agua fría y sécalos con papel.', 1, a]],
  ensalada: (a, N) => [['lavar', `Prepara ${lista(N)}`, 'Lava bien, seca y corta. Aliña con limón, sal y el aceite recién al servir, para que quede crujiente.', 4, a]],
  tostar: (a, N) => [['tostar', `Tuesta ${lista(N)}`, 'Un par de minutos, hasta que esté dorado por fuera y blando por dentro.', 3, a]],
  calentar: (a, N) => [['sarten', `Calienta ${lista(N)}`, 'En una sartén seca, sin aceite, unos 30 segundos por lado. Así no se quiebra.', 2, a, { seco: 1 }]],
  palta: () => [['moler', 'Muele la palta', 'Aplástala con un tenedor, con limón y sal. El limón evita que se ponga negra.', 2, ['palta']]],
  moler: (a, N) => [['moler', `Muele ${lista(N)}`, 'Aplasta con un tenedor hasta que quede una pasta, con algunos trozos.', 3, a]],
  porotosmolidos: () => [['moler', 'Muele los porotos', 'Caliéntalos con una cucharada de su caldo y aplástalos con un tenedor, con comino y sal.', 5, ['porotos']]],
  revueltos: () => [['batir', 'Bate los huevos', 'Con una pizca de sal, solo hasta mezclar la clara y la yema.', 1, ['huevo']], ['sarten', 'Haz los huevos revueltos', 'Fuego bajo. Mueve suave desde los bordes hacia el centro. Cocínalos hasta que no quede nada líquido.', 3, ['huevo'], { revuelto: 1 }]],
  fritos: () => [['sarten', 'Haz los huevos', 'Pocas gotas de aceite y fuego medio. Tapa la sartén un par de minutos: deja que la clara y la yema queden firmes.', 4, ['huevo'], { frito: 1 }]],
  duros: () => [['olla', 'Cuece los huevos', 'Diez minutos desde que hierve el agua. Pásalos a agua fría y se pelan mucho más fácil.', 12, ['huevo'], { entero: 1 }]],
  omelette: a => [['batir', 'Bate los huevos', 'Con sal y pimienta, hasta que queden parejos.', 1, ['huevo']], ['sarten', 'Cocina el omelette', 'Fuego medio bajo. Cuando los bordes estén firmes, pon el relleno en una mitad, dobla y espera un minuto.', 4, a, { revuelto: 1 }]],
  tortilla: a => [['batir', 'Bate los huevos', 'Mézclalos con sal y júntalos con lo que ya tienes en la sartén.', 1, a], ['sarten', 'Cuaja la tortilla', 'Fuego bajo y tapada, unos 5 minutos. Dala vuelta con ayuda de un plato y deja 2 más.', 8, a, { revuelto: 1 }]],
  panqueque: a => [['sarten', 'Haz los panqueques', 'Sartén caliente con una gota de aceite. Cuando salgan burbujas en la superficie, dalos vuelta. Un minuto más y listo.', 8, a, { revuelto: 1 }]],
  plancha: a => { const [n, x, m] = CARNE[a[0]]; return [['sazonar', `Condimenta ${{ carne: 'la carne', reineta: 'la reineta' }[n] || 'el ' + n}`, 'Sécalo con papel y agrega sal, pimienta y ajo. Seco se dora mucho mejor.', 1, a], ['sarten', 'A la plancha', `Unas gotas de aceite y la sartén bien caliente. ${x}`, m, a]]; },
  dorar: a => [['sarten', `Dora ${{ molida: 'la carne', camaron: 'los camarones' }[a[0]] || 'el ' + a[0]}`, DORAR[a[0]][0], DORAR[a[0]][1], a]],
  saltear: (a, N) => [['sarten', `Saltea ${lista(N)}`, 'Fuego fuerte y poco aceite, revolviendo seguido. Pocos minutos: tienen que quedar con color y todavía firmes.', 5, a]],
  sofrito: (a, N) => [['picar', `Pica ${lista(N)}`, 'En cubos chicos, para que se cocinen rápido.', 3, a], ['sarten', 'Haz el sofrito', 'Con un poco de aceite y fuego medio, unos 5 minutos, hasta que se vea transparente. Agrega ajo, orégano y ají de color.', 5, a]],
  guiso: (a, N) => [['olla', 'Arma el guiso', `Agrega ${lista(N)} con media taza de agua o caldo de verduras. Fuego bajo, hasta que todo esté blando y el jugo espese. Prueba la sal al final.`, 15, a]],
  olla: (a, N) => [['olla', 'A la olla', `Pon ${lista(N)} con agua que los cubra y sal. Lo que demora más va primero. Cocina a fuego medio hasta que todo esté blando y bien cocido. El pollo debe llegar a 74 °C en el centro.`, 30, a]],
  calentarolla: (a, N) => [['olla', 'Junta y calienta', `Pon ${lista(N)} en la olla, a fuego bajo, y revuelve unos 5 minutos para que no se pegue.`, 6, a]],
  avenaolla: a => [['olla', 'Cocina la avena', 'Pon la avena con el líquido a fuego bajo y revuelve unos 5 minutos, hasta que espese. Si quieres, agrega canela.', 6, ['avena', a[0]]]],
  revolverhuevo: () => [['sarten', 'Agrega los huevos', 'Échalos sobre las verduras y revuelve hasta que cuajen por completo.', 3, ['huevo'], { revuelto: 1 }]],
  vapor: (a, N) => [['olla', `Cuece ${lista(N)}`, 'Cuatro a cinco minutos en poca agua hirviendo. Deben quedar verdes y firmes, no blandos.', 5, a, { tapa: 1 }]],
  pure: a => [['moler', 'Haz el puré', 'Bota el agua, muele en caliente y agrega la leche de a poco, hasta que quede suave. Sal y pimienta al gusto.', 4, a]],
  horno: a => [['horno', 'Al horno', (HORNO[a[0]] || ['Horno a 200 grados, hasta que esté dorado.', 25])[0], (HORNO[a[0]] || ['', 25])[1], a]],
  hornear: a => [['horno', 'Al horno', 'Pasa la mezcla a una fuente con unas gotas de aceite. Horno a 180 grados, 25 minutos, hasta que esté firme y dorado.', 25, a]],
  rellenar: a => [['horno', 'Rellena y hornea', 'Parte los zapallitos a lo largo y sácales el centro. Rellena, pon el queso encima y hornea a 200 grados por 25 minutos.', 25, a]],
  sarten: () => [['sarten', 'Dora las hamburguesas', 'Forma discos con las manos mojadas. Cuatro minutos por lado a fuego medio, sin apretarlas.', 8, ['lentejas']]],
  lata: (a, N) => [['lavar', `Escurre ${lista(N)}`, a[0] === 'jurel' ? 'Bota el líquido, ábrelo y sácale el espinazo. Desmenuza con un tenedor.' : 'Bota el agua y desmenuza con un tenedor.', 2, a]],
  mezclar: (a, N) => [['mezclar', 'Mezcla', a.length < 2 ? `Pon ${N[0]} en un bol con limón, sal y ajo, y revuelve hasta que quede parejo.` : `Junta ${lista(N)} en un bol y revuelve suave, hasta que quede parejo.`, 2, a]],
  licuar: (a, N) => [['licuar', 'A la licuadora', `Pon primero lo líquido y después el resto: ${lista(N)}. Licúa un minuto, hasta que no queden grumos.`, 2, a]],
  remojar: (a, N) => [['mezclar', 'Mezcla en un frasco', `Junta ${lista(N)} y revuelve bien.`, 2, a], ['reposar', 'Deja reposar', 'Al refrigerador toda la noche, o por lo menos dos horas. En la mañana ya está listo.', 1, a]],
  untar: a => [['untar', 'Unta', 'Reparte una capa pareja hasta los bordes.', 1, a]],
  fundir: a => [['sarten', 'Derrite el queso', 'Ponlo encima en la misma sartén, baja el fuego y tapa un minuto.', 2, a, { seco: 1 }]],
};
export const TECNICAS = Object.keys(T);
// Pasos de una idea, con las cantidades ya calculadas para la persona. nombres = id -> nombre corto.
export function pasosReceta(tecnicas, servir, items, nombres) {
  const pasos = tecnicas.flatMap(([t, a]) => T[t](a, a.map(id => nombres[id])).map(([escena, titulo, texto, minutos, ing, extra]) => ({ escena, titulo, texto, minutos, ing, ...extra })));
  return [{ escena: 'mesa', titulo: 'Ten todo a mano', texto: `Vas a usar ${items.length} ingredientes. Pesa o mide todo antes de prender el fuego: cocinar se hace mucho más fácil.`, minutos: 2, ing: items.map(i => i.id) }, ...pasos, { escena: 'servir', titulo: 'Sirve', texto: servir, minutos: 1, ing: items.map(i => i.id) }];
}
