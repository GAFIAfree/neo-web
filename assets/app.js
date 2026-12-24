/* NEO · área de empresa y área de clientes (PRUEBA).
   Todo se guarda en ESTE navegador (localStorage): sirve para ver y tocar cómo funcionará, no es todavía el sistema real.
   Lo que el dueño apunta en el área de empresa (avance, fotos, incidencias, avisos) es lo que ve el cliente en la suya. */
(function () {
  'use strict';
  var d = document, SRC = (d.currentScript || {}).src || '', BASE = SRC.replace(/[^/]*$/, ''), IMG = BASE + 'img/', K = 'neo-app-4';
  var JEFE = 'Marcos';   // 21/12: no es empleado; no sale en Personal ni cuenta en las medias (en la hoja sigue como referencia)
  function sinJefe(a) { return (a || []).filter(function (n) { return n !== JEFE; }); }
  var GENTE = ['José', 'René', 'David', 'Javi', 'Tony', 'Nombre 1', 'Nombre 2', 'Nombre 3', 'Nombre 4', 'Nombre 5'];   // 20/12: reales José, René, Javi y David; Tony es subcontrata (electricista); el resto, inventados. Oscar ya no está
  function iso(x) { x = x || new Date(); return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
  function semilla() {
    return { obras: [
      // la obra REAL en curso (19/12): se va completando con sus datos; lo que falta sale como «Por completar»
      {"id":"gustavo","real":1,"nombre":"Casa Gustavo","cliente":"Gustavo","trato":"Cliente","tel":"659 258 276","tipo":"Casita / apartamento, muros linderos, cancha y agua y luz exteriores","lugar":"Extremadura 7","inicio":"2026-11-04","presupuesto":72088,"partidas":[["A1 · Demoliciones",71,[["Desm. cubierta teja",1.0,570.75],["Recorte borde losa",1.0,237.9],["Picado fachada ppal.",1.0,221.54],["Demol. losa y excavación",1.0,110.19],["Hueco ventana baño",1.0,243.97],["Hueco puerta entrada",0.0,392.11],["Ampl. ventana salón sur",1.0,435.68],["Hueco vent. salón-cocina",1.0,261.41],["Nicho ducha",0.0,104.57],["Nicho lavabo",0.0,130.7],["Subir puerta salón-hab.",0.0,217.84]],2926.66],["A2 · Cimentación y muros",26,[["Ciment. muro nuevo",1.0,314.33],["Muro fachada hab.",0.5,491.52],["Contin. muros hab.",1.0,488.28],["Imperm. muro vecino",0.0,500.78],["Imperm. ext. y drenaje",0.0,1550.0],["Imperm. int. base muros",0.0,724.0]],4068.91],["A3 · Cubierta",0,[["Estruct. apoyo tubo 60×40",0.0,1800.0],["Aisl. sobre losa",0.0,740.0],["Panel sándwich",0.0,2339.33],["Canalón y bajante",0.0,339.53],["Salida humos chimenea",0.0,400.4],["Aisl. cubierta hab.",0.0,324.56]],5943.82],["A4 · Suelos",0,[["Horm. limpieza y lámina",0.0,850.0],["Aisl. bajo losa",0.0,542.53],["Suelo radiante",0.0,1864.93],["Losa horm. pulido",0.0,1542.72],["Rebaje ducha",0.0,116.92],["Pizarra negra entradas",0.0,77.95],["Suelo hab. radiante + porc.",0.0,712.69]],5707.74],["A5 · Fachada",0,[["Enfoscado fachada blanco",0.0,1029.74],["Acero corten",0.0,457.22],["Revoco caras vecinos",0.0,1768.55]],3255.51],["A6 · Carpintería",0,[["Elementos PVC",0.0,3000.0],["Puerta entrada PVC",0.0,1200.0],["Ventana baño PVC negro",0.0,450.0],["Puerta hab.-jardín PVC",0.0,900.0],["Puerta salón-hab. PVC",0.0,750.0]],6300.0],["A7 · Mezanines",20,[["Estruct. mezanines",0.2,1700.0]],1700.0],["A8 · Instalaciones",7,[["Desagües",0.0,980.0],["Colector a caja ppal.",0.75,850.0],["Ptos. agua fría",0.0,677.76],["Ptos. agua caliente",0.0,272.31],["Toma WC agua lluvia",0.0,145.24],["Agua caliente prov.",0.0,423.61],["Cuadro eléctrico",0.0,786.7],["Ptos. luz interiores",0.0,1398.21],["Tiras LED",0.0,369.29],["Enchufes",0.0,726.25],["Toma de datos",0.0,133.14],["Ptos. luz alero",0.0,272.3],["Preinst. luz muebles",0.0,300.0],["Circuitos de cocina",0.0,236.01],["Preinst. fancoils",0.0,1000.0],["Extractor baño",0.0,217.86]],8788.68],["A9 · Pladur",0,[["Tabique baño-cocina",0.0,181.27],["Falso techo pladur hab.",0.0,438.3]],619.57],["A10 · Acabados int.",46,[["Revoco int. saneamiento",0.8,1750.0],["Alicatado baño",0.0,148.93],["Alicatado cocina",0.0,39.84],["Alicatado chimenea",0.0,217.31],["Acabado nicho ducha",0.0,86.93],["Falso techo friso hab.",0.0,282.58],["Rodapié oculto negro",0.0,533.02]],3058.61],["A11 · Vidrios",0,[["Vidrio fijo ducha-baño",0.0,950.77],["Puerta vidrio ducha",0.0,697.23]],1648.0],["A12 · Baño y cocina",0,[["Inodoro",0.0,297.65],["Lavabo de obra",0.0,773.88],["Plato ducha de obra",0.0,654.82],["Asiento ducha de obra",0.0,261.93]],1988.28],["M1 · Lindero sur",40,[["Muro bloque armado",0.4,4253.16]],4253.16],["M2 · Lindero norte",0,[["Recrecido muro",0.0,733.97]],733.97],["M3 · Acabados muros",0,[["Cara vecino sur",0.0,922.22],["Cara vecino norte",0.0,1033.82],["Nuestra cara muros",0.0,2391.28]],4347.32],["C1 · Mov. tierras",70,[["Excav. cancha",0.7,1294.63]],1294.63],["C2 · Drenaje",0,[["Tubo drenante",0.0,584.3],["Geotextil",0.0,406.3],["Grava drenante",0.0,812.6],["Arqueta y conexión",0.0,477.97]],2281.17],["C3 · Césped natural",0,[["Tierra vegetal",0.0,456.09],["Césped natural",0.0,684.5]],1140.59],["C4 · Losas y postes",0,[["Losa sauna",0.0,181.62],["Losa ud. ext. aerotermia",0.0,119.49],["Postes red cancha",0.0,600.0]],901.11],["C5 · Inst. cancha",0,[["Inst. eléctrica sauna",0.0,902.83],["Focos borde cancha",0.0,350.0],["Preinst. aerotermia",0.0,796.62],["Ptos. riego automático",0.0,477.97],["Preinst. jacuzzi",0.0,584.19],["Preinst. barbacoa",0.0,371.76]],3483.37],["J2 · Agua",0,[["Conexión acometida agua",0.0,350.0],["Línea agua a apartam.",0.0,1026.0],["Deriv. agua jardín",0.0,600.0]],1976.0],["J3 · Electricidad",0,[["Nicho y canaliz. caja luz",0.0,650.0],["Línea eléct. a apartam.",0.0,960.0],["Nueva línea casa",0.0,480.0],["Tubos y arquetas jardín",0.0,675.0]],2765.0]],"gastos":[{"f":null,"c":"Perfil de hierro en T (~3 m)","q":8,"u":"perfil","pu":"","e":null},{"f":null,"c":"Bloque de hormigón 19 × 20","q":240,"u":"","pu":"","e":null},{"f":null,"c":"Ladrillo hueco","q":0.5,"u":"palet","pu":"","e":null},{"f":null,"c":"Ladrillo hueco","q":1,"u":"palet","pu":"","e":null},{"f":"2026-11-30","c":"Codo PVC Ø125 de 90°","q":1,"u":"ud","pu":"","e":null},{"f":"2026-11-30","c":"Codo PVC Ø125 de 45°","q":1,"u":"ud","pu":"","e":null},{"f":"2026-11-30","c":"Tubo PVC Ø125 × 3 m","q":3,"u":"ud","pu":"","e":null},{"f":"2026-12-03","c":"Cemento gris, sacos de 25 kg · 1.er palet","q":1,"u":"palet","pu":"","e":null},{"f":"2026-12-03","c":"Sacas vacías para escombro","q":10,"u":"ud","pu":"","e":null},{"f":"2026-12-03","c":"Tubo 60×40 · trozo de 2,25 m","q":1,"u":"trozo","pu":"","e":null},{"f":"2026-12-03","c":"Tubo 60×40 · trozo de 2,30 m","q":1,"u":"trozo","pu":"","e":null},{"f":"2026-12-03","c":"Tubo 60×40 · trozo de 2,50 m","q":1,"u":"trozo","pu":"","e":null},{"f":"2026-12-03","c":"Tubo 60×40 · trozo de 3,00 m","q":1,"u":"trozo","pu":"","e":null},{"f":"2026-12-03","c":"Tubo 60×40 · trozo de 3,00 m","q":1,"u":"trozo","pu":"","e":null},{"f":"2026-12-03","c":"Tubo 60×40 · trozo de 3,70 m","q":1,"u":"trozo","pu":"","e":null},{"f":"2026-12-03","c":"Tubo 60×40 · trozo de 3,75 m","q":1,"u":"trozo","pu":"","e":null},{"f":"2026-12-03","c":"IPE 80 (mezanines) · 5 piezas","q":14.46,"u":"m","pu":"","e":null},{"f":"2026-12-03","c":"Tubo PVC Ø125 × 3 m","q":1,"u":"ud","pu":"","e":null},{"f":"2026-12-10","c":"Varilla corrugada delgada Ø8 mm (horizontales)","q":10,"u":"","pu":"","e":null},{"f":"2026-12-10","c":"Varilla corrugada gruesa Ø16 mm (verticales)","q":10,"u":"","pu":"","e":null},{"f":"2026-12-10","c":"Bloques medios","q":10,"u":"ud","pu":"","e":null},{"f":"2026-12-10","c":"Palet de madera (del cemento)","q":1,"u":"ud","pu":"","e":null},{"f":"2026-12-10","c":"Cemento gris, sacos de 25 kg · 56 sacos","q":1,"u":"palet","pu":"","e":null},{"f":"2026-12-10","c":"Sacas de arena de río","q":3,"u":"saca","pu":"","e":null},{"f":"2026-12-15","c":"Grava","q":1,"u":"palet","pu":"","e":null},{"f":"2026-12-17","c":"Sacas vacías para escombro","q":10,"u":"ud","pu":"","e":null},{"f":"2026-12-17","c":"Plástico negro 600 galgas («6×40») · 56 m²","q":1,"u":"rollo","pu":"","e":null},{"f":"2026-12-17","c":"Sacas de arena de río","q":10,"u":"saca","pu":"","e":null}],"personal":{"2026-11-04":["José","René"],"2026-11-05":["José","René"],"2026-11-06":["José","René"],"2026-11-07":[],"2026-11-09":["José","René"],"2026-11-10":["Marcos","José","René"],"2026-11-11":[],"2026-11-12":[],"2026-11-13":["José","René"],"2026-11-14":["Marcos"],"2026-11-16":["José","René"],"2026-11-17":["José","René"],"2026-11-18":["José","René"],"2026-11-19":["José","René"],"2026-11-20":["José","René"],"2026-11-21":[],"2026-11-23":["José","René"],"2026-11-24":["José","René"],"2026-11-25":["José","René"],"2026-11-26":["José","René"],"2026-11-27":["José","René"],"2026-11-28":[],"2026-11-30":["José","René"],"2026-12-01":["José","René"],"2026-12-02":["José","René"],"2026-12-03":["Marcos","José","René"],"2026-12-04":["José","René"],"2026-12-05":[],"2026-12-07":["José","René"],"2026-12-08":["José","René"],"2026-12-09":["José","René"],"2026-12-10":["Marcos","José","René","Javi","Oscar","David"],"2026-12-11":["José","René","Javi","Oscar","David"],"2026-12-12":[],"2026-12-14":["José","René","Javi","Oscar","David"],"2026-12-15":["José","René","Javi"],"2026-12-16":["José","René","Javi"],"2026-12-17":["José","René","Javi"],"2026-12-18":["Javi","David"],"2026-12-19":[]},"huchas":[{"f":"2026-11-04","h":1,"e":5441},{"f":"2026-11-04","h":1,"e":2930},{"f":"2026-11-04","h":2,"e":26950},{"f":"2026-11-04","h":2,"e":723},{"f":"2026-12-10","h":2,"e":9970},{"f":"2026-12-10","h":1,"e":3014},{"f":"2026-12-10","h":1,"e":2009}],"fotos":[],"inci":[],"avisos":[],"v":4,"gm":1,"nc":1},
      { id: 'carmen', nombre: 'Ejemplo 1', cliente: 'Carmen', trato: 'Clienta', tel: '659 258 276', tipo: 'Cambio de bañera por ducha', lugar: 'Leganés', inicio: '2026-12-14', presupuesto: 4800,
        partidas: [['Demolición y retirada', 100, [['Quitar bañera y sanitarios', 1], ['Picar azulejo viejo', 1], ['Levantar el suelo', 1], ['Bajar escombro y contenedor', 1]]],
          ['Fontanería y electricidad', 100, [['Tomas de agua nuevas', 1], ['Desagüe del plato de ducha', 1], ['Puntos de luz y enchufes', 1], ['Prueba de presión', 1]]],
          ['Alicatado y suelo', 60, [['Impermeabilizar la zona de ducha', 1], ['Alicatar paredes', 1], ['Colocar el suelo', 1], ['Rejuntar', 0], ['Sellar encuentros', 0]]],
          ['Sanitarios y mampara', 0, [['Colocar el plato de ducha', 0], ['Inodoro y lavabo', 0], ['Grifería', 0], ['Mampara', 0]]],
          ['Remates y limpieza', 0, [['Pintar el techo', 0], ['Colocar accesorios', 0], ['Limpieza final', 0]]]],
        gastos: [{ f: '2026-12-14', c: 'Contenedor de escombros', e: 180 }, { f: '2026-12-16', c: 'Fontanería: tubo y llaves', e: 236.4 }, { f: '2026-12-17', c: 'Azulejo 20×60, 18 m²', e: 412 }],
        personal: { '2026-12-14': ['José', 'René'], '2026-12-15': ['José', 'René'], '2026-12-16': ['José'], '2026-12-17': ['José', 'Javi'], '2026-12-18': ['José', 'René'] }, huchas: [{ f: '2026-12-14', h: 1, e: 1500 }, { f: '2026-12-17', h: 2, e: 500 }],
        fotos: [{ f: '2026-12-18', s: 'par-28-despues.jpg', p: 'Plato y mampara colocados' }, { f: '2026-12-18', s: 'par-24-despues.jpg', p: 'Alicatado terminado' }, { f: '2026-12-16', s: 'par-28-antes.jpg', p: 'Antes de quitar la bañera' }, { f: '2026-12-16', s: 'par-24-antes.jpg', p: 'Pared saneada' }, { f: '2026-12-14', s: 'par-01-antes.jpg', p: 'Así estaba el primer día' }],
        inci: [{ f: '2026-12-16', e: 'Resuelta', t: 'Bajante vieja detrás de la bañera', x: 'Al quitar la bañera apareció una bajante antigua en mal estado. La cambiamos el mismo día.', c: 'No cambia el presupuesto', s: 'par-24-antes.jpg' }],
        avisos: [{ f: '2026-12-18', q: 'José', t: 'El lunes 21 llega el azulejo que elegiste. Ese día no habrá agua en el baño de 9 a 13 h.' }, { f: '2026-12-14', q: 'NEO', t: 'Empezamos. Protegido el pasillo y avisados los vecinos.' }] },
      { id: 'ines', nombre: 'Ejemplo 2', cliente: 'Inés', trato: 'Clienta', tel: '659 258 276', tipo: 'Cocina abierta al comedor', lugar: 'Boadilla del Monte', inicio: '2026-12-09', presupuesto: 14200,
        partidas: [['Demolición', 100, [['Tirar el tabique del comedor', 1], ['Quitar muebles y azulejo', 1], ['Retirar escombro', 1]]],
          ['Instalaciones', 100, [['Fontanería nueva', 1, 6], ['Electricidad y cuadro', 1, 8], ['Salida de humos', 1, 1]]],
          ['Albañilería y suelo', 80, [['Recibir premarcos', 1], ['Enlucir y alisar', 1], ['Solar', 1], ['Rodapié', 1], ['Pintar', 0]]],
          ['Muebles y encimera', 33, [['Montar muebles bajos', 1], ['Medir y colocar encimera', 0], ['Muebles altos y barra', 0]]],
          ['Electrodomésticos y remates', 0, [['Conectar electrodomésticos', 0], ['Iluminación', 0], ['Limpieza final', 0]]]],
        gastos: [{ f: '2026-12-09', c: 'Contenedor y sacas', e: 240 }, { f: '2026-12-11', c: 'Electricidad: cuadro y cable', e: 618.5 }, { f: '2026-12-15', c: 'Suelo porcelánico', e: 1320 }, { f: '2026-12-17', c: 'Señal de muebles de cocina', e: 2100 }],
        personal: { '2026-12-09': ['Pablo', 'Luis'], '2026-12-10': ['Pablo', 'Luis'], '2026-12-11': ['Pablo', 'Javi', 'Luis'], '2026-12-14': ['Pablo', 'Javi'], '2026-12-15': ['Pablo', 'Javi', 'Luis'], '2026-12-16': ['Pablo', 'Luis'], '2026-12-17': ['Pablo', 'Javi', 'Luis'], '2026-12-18': ['Pablo', 'Javi', 'Luis'] }, huchas: [{ f: '2026-12-09', h: 1, e: 5000 }, { f: '2026-12-16', h: 1, e: 3000 }, { f: '2026-12-16', h: 2, e: 1000 }],
        fotos: [{ f: '2026-12-17', s: 'par-16-despues.jpg', p: 'La barra ya montada' }, { f: '2026-12-09', s: 'par-16-antes.jpg', p: 'El primer día' }], inci: [],
        avisos: [{ f: '2026-12-17', q: 'Pablo', t: 'La encimera se mide el jueves. Necesitamos que alguien esté en casa por la mañana.' }] },
      { id: 'portal', nombre: 'Ejemplo 3', cliente: 'Comunidad Olmo 12', trato: 'Cliente', tel: '659 258 276', tipo: 'Portal sin escalones', lugar: 'Madrid', inicio: '2026-12-01', presupuesto: 9600,
        partidas: [['Demolición de escalones', 100, [['Picar los tres escalones', 1], ['Retirar escombro', 1]]],
          ['Rampa y solado', 100, [['Formar la rampa', 1], ['Solar portal y rampa', 1], ['Antideslizante', 1]]],
          ['Buzones y barandilla', 100, [['Colocar 12 buzones', 1], ['Barandilla de acero', 1]]],
          ['Pintura y luz', 75, [['Pintar paredes', 1], ['Pintar techo', 1], ['Luminarias', 1], ['Último repaso', 0]]]],
        gastos: [{ f: '2026-12-02', c: 'Solado y cemento', e: 890 }, { f: '2026-12-10', c: 'Buzones (12)', e: 540 }, { f: '2026-12-12', c: 'Barandilla de acero', e: 760 }],
        personal: { '2026-12-18': ['Andrés'] }, huchas: [{ f: '2026-12-01', h: 1, e: 4800 }, { f: '2026-12-15', h: 1, e: 2400 }],
        fotos: [{ f: '2026-12-15', s: 'par-38-despues.jpg', p: 'Rampa, buzones y barandilla' }, { f: '2026-12-01', s: 'par-38-antes.jpg', p: 'Antes de empezar' }], inci: [],
        avisos: [{ f: '2026-12-15', q: 'Andrés', t: 'Queda el último repaso de pintura. El portal ya se puede usar con normalidad.' }] }
    ] };
  }
  var NC = {"t":{"Desmontaje de cubierta de teja":"Desm. cubierta teja","Recorte del borde de la losa":"Recorte borde losa","Picado del revestimiento de la fachada principal":"Picado fachada ppal.","Demolición de la losa existente y excavación":"Demol. losa y excavación","Hueco nuevo de ventana en el baño":"Hueco ventana baño","Adaptación del hueco de la puerta de entrada":"Hueco puerta entrada","Ampliación del hueco de la ventana del salón sur":"Ampl. ventana salón sur","Adaptación del hueco de la ventana salón-cocina":"Hueco vent. salón-cocina","Nicho en la ducha":"Nicho ducha","Nicho sobre el lavabo":"Nicho lavabo","Subida del hueco de la puerta salón-habitación":"Subir puerta salón-hab.","Cimentación del muro nuevo":"Ciment. muro nuevo","Muro nuevo de fachada de la habitación":"Muro fachada hab.","Continuación de los muros existentes de la habitación":"Contin. muros hab.","Impermeabilización del muro con tierra del vecino":"Imperm. muro vecino","Impermeabilización exterior y drenaje de la fachada":"Imperm. ext. y drenaje","Impermeabilización interior de la base de los muros":"Imperm. int. base muros","Estructura de apoyo (tubo 60×40 en vez de IPN 100)":"Estruct. apoyo tubo 60×40","Aislamiento rígido sobre la losa":"Aisl. sobre losa","Cubierta de panel sándwich":"Panel sándwich","Canalón y bajante de pluviales":"Canalón y bajante","Salida de humos de la chimenea":"Salida humos chimenea","Aislamiento de la cubierta de la habitación":"Aisl. cubierta hab.","Base de hormigón de limpieza y lámina":"Horm. limpieza y lámina","Aislamiento rígido bajo la losa":"Aisl. bajo losa","Losa de hormigón pulido armado":"Losa horm. pulido","Rebaje de la ducha":"Rebaje ducha","Solado de pizarra negra en las entradas":"Pizarra negra entradas","Suelo de la habitación: losa con radiante y porcelánico":"Suelo hab. radiante + porc.","Enfoscado transpirable de la fachada, blanco en masa":"Enfoscado fachada blanco","Revoco blanco de las caras a vecinos":"Revoco caras vecinos","Elementos de PVC, con sus huecos acabados":"Elementos PVC","Puerta de entrada (PVC)":"Puerta entrada PVC","Ventana del baño de PVC negro":"Ventana baño PVC negro","Puerta de la habitación al jardín (PVC)":"Puerta hab.-jardín PVC","Puerta salón-habitación hasta el mezanine (PVC)":"Puerta salón-hab. PVC","Estructura de los mezanines":"Estruct. mezanines","Colector hasta la caja principal":"Colector a caja ppal.","Puntos de agua fría":"Ptos. agua fría","Puntos de agua caliente":"Ptos. agua caliente","Toma del WC con agua de lluvia":"Toma WC agua lluvia","Agua caliente provisional":"Agua caliente prov.","Puntos de luz interiores":"Ptos. luz interiores","Puntos de luz exteriores en el alero":"Ptos. luz alero","Preinstalación de luz de los muebles (3 puntos)":"Preinst. luz muebles","Preinstalación de fancoils (sin equipos)":"Preinst. fancoils","Extractor del baño":"Extractor baño","Tabique de pladur entre baño y cocina":"Tabique baño-cocina","Falso techo inclinado de pladur en la habitación":"Falso techo pladur hab.","Revoco interior de saneamiento":"Revoco int. saneamiento","Alicatado del baño":"Alicatado baño","Alicatado de la cocina":"Alicatado cocina","Alicatado de la chimenea":"Alicatado chimenea","Acabado del nicho de la ducha":"Acabado nicho ducha","Falso techo de friso de madera en la habitación":"Falso techo friso hab.","Rodapié oculto con perfil negro":"Rodapié oculto negro","Separación fija de vidrio entre ducha y baño":"Vidrio fijo ducha-baño","Puerta de vidrio de la ducha":"Puerta vidrio ducha","Plato de ducha de obra":"Plato ducha de obra","Asiento de obra en la ducha":"Asiento ducha de obra","Muro de bloque armado anclado a la zapata existente":"Muro bloque armado","Recrecido del muro existente":"Recrecido muro","Cara del vecino, lindero sur":"Cara vecino sur","Cara del vecino, lindero norte":"Cara vecino norte","Nuestra cara de los muros":"Nuestra cara muros","Excavación de la cancha":"Excav. cancha","Arqueta y conexión al colector":"Arqueta y conexión","Losa para la sauna":"Losa sauna","Losa para la unidad exterior de aerotermia":"Losa ud. ext. aerotermia","Postes para colgar la red de la cancha":"Postes red cancha","Instalación eléctrica de la sauna":"Inst. eléctrica sauna","Focos de jardín en los bordes de la cancha":"Focos borde cancha","Preinstalación de la unidad exterior de aerotermia":"Preinst. aerotermia","Puntos para riego automático":"Ptos. riego automático","Preinstalación del jacuzzi":"Preinst. jacuzzi","Preinstalación de la barbacoa":"Preinst. barbacoa","Conexión a la acometida de agua de la entrada":"Conexión acometida agua","Línea general de agua hasta el apartamento":"Línea agua a apartam.","Derivaciones de agua para el jardín":"Deriv. agua jardín","Nicho y canalización de la nueva caja de la luz":"Nicho y canaliz. caja luz","Línea eléctrica independiente hasta el apartamento":"Línea eléct. a apartam.","Nueva línea de la casa desde la caja de la entrada":"Nueva línea casa","Tubos y arquetas de reserva para el jardín":"Tubos y arquetas jardín"},"c":{"A1 · Demoliciones y trabajos previos":"A1 · Demoliciones","A2 · Cimentación, muros y humedades":"A2 · Cimentación y muros","A5 · Fachada y caras exteriores":"A5 · Fachada","A7 · Estructura de los mezanines":"A7 · Mezanines","A9 · Pladur: tabiques y falsos techos":"A9 · Pladur","A10 · Acabados interiores":"A10 · Acabados int.","M1 · Lindero sur (muro nuevo)":"M1 · Lindero sur","M2 · Lindero norte (recrecido)":"M2 · Lindero norte","M3 · Acabados de los muros":"M3 · Acabados muros","C1 · Movimiento de tierras":"C1 · Mov. tierras","C4 · Cimentaciones y losas":"C4 · Losas y postes","C5 · Instalaciones de la cancha":"C5 · Inst. cancha"}};   // nombres largos de la hoja -> nombres resumidos de la app
  function lee() {
    try {
      var x = JSON.parse(localStorage.getItem(K));
      if (x && x.obras) {
        if (!x.rep1) {   // 19/12: vuelven las tareas de ejemplo que se borraron sin querer (antes no se pedía confirmación)
          var sem = semilla().obras;
          x.obras.forEach(function (o) {
            var so = sem.filter(function (y) { return y.id === o.id; })[0]; if (!so) return;
            o.partidas.forEach(function (p) {
              var sp = so.partidas.filter(function (y) { return y[0] === p[0]; })[0]; if (!sp) return; p[2] = p[2] || [];
              sp[2].forEach(function (t) { if (!p[2].some(function (u) { return u[0] === t[0]; })) p[2].push([t[0], t[1]]); });
              recalcula(p);
            });
          });
          x.rep1 = 1; try { localStorage.setItem(K, JSON.stringify(x)); } catch (e2) {}
        }
        if (!x.rep2) {   // 19/12: entra Casa Gustavo, la primera, sin tocar lo ya apuntado
          if (!x.obras.some(function (o) { return o.id === 'gustavo'; })) x.obras.unshift(semilla().obras[0]);
          x.rep2 = 1; try { localStorage.setItem(K, JSON.stringify(x)); } catch (e3) {}
        }
        if (!x.rep3) {   // 19/12: Casa Gustavo entra con sus datos reales (hoja EXTREM7 MONEY); lo que ya se apuntó a mano se conserva
          var real = semilla().obras[0], gi = -1; x.obras.forEach(function (o, k) { if (o.id === 'gustavo') gi = k; });
          if (gi < 0) x.obras.unshift(real);
          else if (!x.obras[gi].real) { var v0 = x.obras[gi]; ['gastos', 'fotos', 'inci', 'avisos'].forEach(function (c) { if (v0[c] && v0[c].length) real[c] = v0[c]; }); x.obras[gi] = real; }
          x.rep3 = 1; try { localStorage.setItem(K, JSON.stringify(x)); } catch (e4) {}
        }
        if (!x.rep5) {   // 20/12: Oscar ya no está en el equipo; en las obras de ejemplo pasa a ser Pablo (el diario real de Casa Gustavo no se toca)
          x.obras.forEach(function (o) { if (o.real) return; Object.keys(o.personal || {}).forEach(function (f) { o.personal[f] = o.personal[f].map(function (n) { return n === 'Oscar' ? 'Pablo' : n; }).filter(function (n, k, a) { return a.indexOf(n) === k; }); }); });
          x.rep5 = 1; try { localStorage.setItem(K, JSON.stringify(x)); } catch (e7) {}
        }
        if (!x.rep7) {   // 20/12: en Casa Gustavo los materiales entran SIN precio ni importe: los pone Marcos (los datos siguen en la hoja)
          x.obras.forEach(function (o) { if (o.id === 'gustavo' && o.real) sinPrecios(o); });
          x.rep7 = 1; try { localStorage.setItem(K, JSON.stringify(x)); } catch (e9) {}
        }
        if (!x.rep6) {   // 20/12: las obras de muestra se llaman Ejemplo 1, 2 y 3 (solo si conservan el nombre de fábrica); Casa Gustavo es la real
          var ej = { carmen: ['Baño de Carmen', 'Ejemplo 1'], ines: ['Cocina de Inés', 'Ejemplo 2'], portal: ['Portal de la calle Olmo', 'Ejemplo 3'] };
          x.obras.forEach(function (o) { var c = ej[o.id]; if (c && !o.real && o.nombre === c[0]) o.nombre = c[1]; });
          x.rep6 = 1; try { localStorage.setItem(K, JSON.stringify(x)); } catch (e8) {}
        }
        if (!x.rep4) {   // 19/12: en Casa Gustavo, los días que no vino nadie quedan como «Ninguno»
          x.obras.forEach(function (o) { if (o.id === 'gustavo' && o.real) ["2026-11-07", "2026-11-11", "2026-11-12", "2026-11-21", "2026-11-28", "2026-12-05", "2026-12-12", "2026-12-19"].forEach(function (f) { if (!o.personal[f]) o.personal[f] = []; }); });
          x.rep4 = 1; try { localStorage.setItem(K, JSON.stringify(x)); } catch (e5) {}
        }
        // 19/12: en la obra real manda lo que se cambie en la app. Una actualización no devuelve nada a como estaba: solo añade lo nuevo una vez
        var sg = semilla().obras[0];
        x.obras.forEach(function (o) {
          if (o.id !== 'gustavo' || !o.real) return; var toca = 0;
          if (!o.gm) { o.gastos = sg.gastos.concat(o.gastos || []); o.gm = 1; toca = 1; }   // materiales de la hoja: entran una vez
          if (!o.nc) {   // nombres resumidos de las partidas: solo cambia el nombre de las que siguen llamándose como en la hoja
            o.partidas.forEach(function (p) { if (NC.c[p[0]]) p[0] = NC.c[p[0]]; (p[2] || []).forEach(function (t) { if (NC.t[t[0]]) t[0] = NC.t[t[0]]; }); });
            o.nc = 1; toca = 1;
          }
          if (toca) { try { localStorage.setItem(K, JSON.stringify(x)); } catch (e6) {} }
        });
        return x;
      }
    } catch (e) {}
    var n = semilla(); n.rep1 = 1; n.rep2 = 1; n.rep3 = 1; n.rep4 = 1; n.rep5 = 1; n.rep6 = 1; n.rep7 = 1; return n;
  }
  function sinPrecios(o) { (o.gastos || []).forEach(function (g) { g.pu = ''; g.e = null; }); return o; }
  function guarda(x) { try { localStorage.setItem(K, JSON.stringify(x)); return true; } catch (e) { alert('No cabe más en este navegador de prueba. Borra alguna foto.'); return false; } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function eur(n, redondo) { n = redondo ? Math.round(n || 0) : Math.round((n || 0) * 100) / 100; var t = n.toFixed(!redondo && n % 1 ? 2 : 0).split('.'); t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return t.join(',') + '\u00a0€'; }
  function src(s) { return /^data:/.test(s) ? s : IMG + s; }
  var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function fecha(f, largo) { var p = f.split('-'), x = new Date(+p[0], +p[1] - 1, +p[2]); return DIAS[x.getDay()] + ' ' + x.getDate() + ' de ' + MESES[x.getMonth()] + (largo ? ' de ' + x.getFullYear() : ''); }
  function fcorta(f) { var p = f.split('-'), x = new Date(+p[0], +p[1] - 1, +p[2]); return DIAS[x.getDay()].slice(0, 3) + ' ' + x.getDate() + ' ' + MESES[x.getMonth()].slice(0, 3); }   // Lun 14 dic
  function suma(a, f) { return a.reduce(function (t, x) { return t + (f ? f(x) : x); }, 0); }
  function peso(t) { return t[2] || 5; }   // cuánto pesa cada tarea dentro de su partida (1 a 10; por defecto, todas igual)
  function recalcula(p) {   // % de la partida = peso de las tareas hechas ÷ peso de todas
    var ts = p[2] || []; if (!ts.length) return;
    var tot = suma(ts, peso), he = suma(ts, function (t) { return (+t[1] || 0) * peso(t); }); p[1] = Math.round(he / tot * 100);   // t[1]: 0, 1 o a medias (0,5)
  }
  function avance(o) {   // media de las partidas; si traen su importe (p[3], obra real), cada una pesa lo que vale
    var w = function (p) { return p[3] || 1; }; return o.partidas.length ? Math.round(suma(o.partidas, function (p) { return p[1] * w(p); }) / suma(o.partidas, w)) : 0; }
  function une(a) { return a.filter(function (x) { return x; }).join(' · '); }
  function achica(file, hecho, lado, cal) {   // las fotos se reducen antes de guardarlas
    var r = new FileReader(); r.onload = function () { var i = new Image(); i.onload = function () {
      var m = lado || 900, k = Math.min(1, m / Math.max(i.width, i.height)), c = d.createElement('canvas'); c.width = i.width * k; c.height = i.height * k;
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); hecho(c.toDataURL('image/jpeg', cal || .72)); }; i.src = r.result; }; r.readAsDataURL(file);
  }
  var CAMP = '<svg class="campana" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm7-6V11a7 7 0 0 0-5.5-6.840V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1Z"/></svg>';

  /* ---------------- área de clientes: pinta la obra tal como la lleva la empresa ---------------- */
  function pintaCliente(caja, o, todas) {
    var dias = {}; o.fotos.forEach(function (f) { (dias[f.f] = dias[f.f] || []).push(f); });
    var orden = Object.keys(dias).sort().reverse(), h = '';
    // 19/12: fuera «Ejemplo · obra de muestra» y «Ver como…»: la clienta solo ve su obra
    h += '<h2 class="xl">Hola, ' + esc(o.cliente) + '<span class="acc">.</span></h2><p class="cli-nota">' + esc(une([o.nombre, o.tipo, o.lugar])) + '</p>' + (o.inicio ? '<p class="cli-nota"><b>Empezamos el ' + fecha(o.inicio, 1).toLowerCase() + '.</b></p>' : '');
    h += '<div class="cab mono"><span>En qué punto está</span><span>' + avance(o) + ' % de la obra</span></div><ul class="cli-fases">' + o.partidas.map(function (p) {
      return '<li class="' + (p[1] >= 100 ? 'hecha' : p[1] ? 'curso' : '') + '"><div><span>' + esc(p[0]) + '</span><b>' + p[1] + ' %</b></div><div class="barra-total"><i style="width:' + p[1] + '%"></i></div></li>'; }).join('') + '</ul>';
    h += '<div class="cab mono"><span>Incidencias</span><span>' + o.inci.length + '</span></div><div class="cli-incis">' + (o.inci.length ? o.inci.map(function (i) {
      return '<article class="cli-inci">' + (i.s ? '<img src="' + src(i.s) + '" alt="">' : '<span></span>') + '<div><span class="mono">' + fecha(i.f) + ' · <b>' + esc(i.e) + '</b></span><h3>' + esc(i.t) + '</h3><p>' + esc(i.x) + '</p>' + (i.c ? '<p class="cli-ok">' + esc(i.c) + '</p>' : '') + '</div></article>'; }).join('') : '<p class="cli-nota">Ninguna. Todo va según lo previsto.</p>') + '</div>';
    h += '<div class="cab mono"><span>Fotos de la obra</span><span>Por días</span></div><div class="cli-tira" data-tira><div class="cli-dias">' + orden.map(function (f, k) {
      return '<article class="cli-dia"><header><b>' + fecha(f) + '</b><span class="mono' + (k ? '' : ' nuevo') + '">' + (k ? '' : CAMP + 'Fotos nuevas · ') + dias[f].length + (dias[f].length > 1 ? ' fotos' : ' foto') + '</span></header><div class="cli-fotos">' +
        dias[f].map(function (x) { return '<figure><img src="' + src(x.s) + '" alt="" loading="lazy"><figcaption class="mono">' + esc(x.p) + '</figcaption></figure>'; }).join('') + '</div></article>'; }).join('') + '</div><div class="bolas" aria-hidden="true"></div></div>';
    h += '<div class="cab mono"><span>Avisos relevantes</span><span>' + o.avisos.length + '</span></div><div class="cli-notas">' + o.avisos.map(function (a) { return '<div><span class="mono">' + fecha(a.f) + ' · ' + esc(a.q) + '</span><p>' + esc(a.t) + '</p></div>'; }).join('') + '</div>';
    caja.innerHTML = h; tira(caja.querySelector('[data-tira]'));
  }
  function tira(c) {   // bolitas (ahora «+») de la tira por días
    if (!c) return; var p = c.firstElementChild, b = c.querySelector('.bolas');
    function monta() { var n = Math.max(1, Math.round(p.scrollWidth / p.clientWidth)); b.innerHTML = ''; if (n < 2) return;
      for (var i = 0; i < n; i++) { var x = d.createElement('button'); x.type = 'button'; x.dataset.k = i; b.appendChild(x); } marca(); }
    function marca() { var k = Math.round(p.scrollLeft / p.clientWidth); [].forEach.call(b.children, function (x, i) { x.setAttribute('aria-current', i === k ? 'true' : 'false'); }); }
    b.onclick = function (e) { var x = e.target.closest('button'); if (x) p.scrollTo({ left: x.dataset.k * p.clientWidth, behavior: 'smooth' }); };
    p.addEventListener('scroll', marca, { passive: true }); setTimeout(monta, 60); window.addEventListener('resize', monta);
  }
  // franja de las áreas privadas (19/12): «‹ Web» para salir a la web con la sesión abierta, el nombre del área y «Salir» para cerrarla
  var barra = d.querySelector('.areabar'), bSal = barra && barra.querySelector('[data-area-sal]'), bAtr = barra && barra.querySelector('[data-area-atras]');
  function franja(txt, dentro) { if (!barra) return; bAtr.textContent = txt; bAtr.setAttribute('data-area-atras', txt === '‹ Obras' ? 'obras' : 'web'); bSal.hidden = !dentro; }
  var cli = d.querySelector('[data-cli-obra]');
  if (cli) {
    var puerta = d.querySelector('[data-cli]'), paso = function (n) { [].forEach.call(puerta.querySelectorAll('[data-cli-paso]'), function (p) { p.hidden = p.getAttribute('data-cli-paso') !== String(n); }); };
    var pinta = function (id) { var D = lee(), o = D.obras.filter(function (x) { return x.id === id; })[0] || D.obras[0]; pintaCliente(cli, o, D.obras); return o.id; };
    var entraCli = function (id) { var real = pinta(id); try { localStorage.setItem('neo-cli', real); } catch (e) {} paso(2); franja('‹ Web', true); setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 80); };
    var q = (location.search.match(/[?&]obra=([\w-]+)/) || [])[1], guardada = null; try { guardada = localStorage.getItem('neo-cli'); } catch (e) {}
    pinta(q || guardada);
    if (q || guardada) entraCli(q || guardada);   // con la sesión abierta se entra directo a su obra
    puerta.addEventListener('click', function (e) { if (e.target.closest('[data-cli-ir="2"]')) entraCli(null); });
    if (bSal) bSal.addEventListener('click', function () {   // «Salir»: cierra la sesión y vuelve a la puerta
      try { localStorage.removeItem('neo-cli'); } catch (e) {} if (history.replaceState) history.replaceState(null, '', location.pathname);
      paso(0); franja('‹ Web', false); window.scrollTo(0, 0);
    });
  }

  /* ---------------- área de empresa ---------------- */
  var emp = d.querySelector('[data-emp]'); if (!emp) return;
  var D = lee(), abierta = null, HOY = iso();
  function dentro() { try { return sessionStorage.getItem('neo-emp') === '1'; } catch (e) { return false; } }
  // PRUEBA (20/12): quién puede entrar al área de empresa (rol Dueño de NEO_PERSONAS). La clave es la inicial de pruebas; cuando el script lea la hoja, se comprobará allí.
  var USUARIOS = { 'marcos@neocontigo.es': 'Marcos', 'sara@neocontigo.es': 'Sara', 'gustavo@neocontigo.es': 'Gustavo' };
  // 23/12: PERSONAL DE OBRA («PO»): usuario propio con la coletilla .po; solo ven su pantalla (fichar, fotos del día y materiales)
  var OBREROS = { 'jose.po@neocontigo.es': 'José', 'rene.po@neocontigo.es': 'René', 'javi.po@neocontigo.es': 'Javi', 'david.po@neocontigo.es': 'David', 'trabajador@neocontigo.es': 'Trabajador' };   // trabajador@ es el usuario de PRUEBA para enseñar la app sin tocar los reales
  function esPO() { try { return sessionStorage.getItem('neo-emp-po') === '1'; } catch (e) { return false; } }
  function quien() { try { return sessionStorage.getItem('neo-emp-u') || 'Marcos'; } catch (e) { return 'Marcos'; } }
  function correoDe() { var n = quien(), c = 'marcos@neocontigo.es'; Object.keys(USUARIOS).forEach(function (k) { if (USUARIOS[k] === n) c = k; }); Object.keys(OBREROS).forEach(function (k) { if (esPO() && OBREROS[k] === n) c = k; }); return c; }
  function abreSesion(c) { try { sessionStorage.setItem('neo-emp', '1'); sessionStorage.setItem('neo-emp-u', USUARIOS[c] || OBREROS[c] || 'Marcos'); sessionStorage.setItem('neo-emp-po', OBREROS[c] ? '1' : '0'); localStorage.setItem('neo-emp-c', c); } catch (x) {} }
  function ultimo() { try { return localStorage.getItem('neo-emp-c') || 'marcos@neocontigo.es'; } catch (e) { return 'marcos@neocontigo.es'; } }
  function recupera() {   // PRUEBA: la recuperación está dibujada; todavía no se envía ningún correo
    franja('‹ Web', false);
    emp.innerHTML = '<h2 class="xl">Recupera tu clave.</h2><p class="cli-nota">Escribe tu correo de NEO y te mandamos un enlace para poner una clave nueva.</p><form class="emp-f" data-recupera><label>Correo<input name="correo" type="email" value="' + esc(ultimo()) + '" autocomplete="username" required></label>' +
      '<p class="arranca emp-entra"><button class="btn" type="submit">Enviar enlace</button><button class="btn line" type="button" data-vuelve-entra>Volver</button></p><p class="cli-nota" data-aviso hidden></p></form>';
  }
  // ACCESO PROFESIONAL (21/12, pedido por Gustavo) · EN PRUEBA: solo se ve entrando por /empresa/?acceso=nuevo (se quita con ?acceso=viejo).
  // Usuarios de verdad en Firebase (proyecto «neo-contigo», cuenta NEO): entrada con correo y clave o con Google, clave nueva obligatoria la
  // primera vez, «he olvidado la clave» por correo y «Mi acceso» para cambiar la clave y vincular Google. Nadie puede registrarse solo: los
  // usuarios se crean en la consola. La marca de «ya cambió la clave» es el nombre del usuario en Firebase (vacío = primera vez).
  // OJO: esto todavía NO protege los datos (viven en cada móvil); la protección real llega cuando los datos pasen al servidor.
  var FB = { apiKey: 'AIzaSyCUUQHvcdMMD7ofN-lOxboR5YSUjQ9TBws', authDomain: 'neo-contigo.firebaseapp.com', projectId: 'neo-contigo', appId: '1:648615881743:web:0b82180fa16b78948a077a' };
  var ACC = (function () {
    var listo = null, V = '10.14.1', visto = false, pant = '', ult = '';
    function activo() {
      try { if (/[?&]acceso=nuevo\b/.test(location.search)) localStorage.removeItem('neo-acc'); else if (/[?&]acceso=viejo\b/.test(location.search)) localStorage.setItem('neo-acc', '0'); return localStorage.getItem('neo-acc') !== '0'; } catch (e) { return true; }
    }
    function carga() {   // promesa con el acceso de Firebase ya preparado; las librerías solo se descargan cuando hacen falta
      if (listo) return listo;
      listo = new Promise(function (ok, no) {
        function pon(u, sig) { var s = d.createElement('script'); s.src = u; s.onload = sig; s.onerror = function () { listo = null; no({ code: 'red' }); }; d.head.appendChild(s); }
        function fin() { try { if (!firebase.apps.length) firebase.initializeApp(FB); var a = firebase.auth(); a.languageCode = 'es'; ok(a); } catch (e) { listo = null; no(e); } }
        if (window.firebase && firebase.auth) return fin();
        pon('https://www.gstatic.com/firebasejs/' + V + '/firebase-app-compat.js', function () { pon('https://www.gstatic.com/firebasejs/' + V + '/firebase-auth-compat.js', fin); });
      });
      return listo;
    }
    function dice(e) {
      var c = (e && e.code) || '';
      if (/invalid-credential|wrong-password|user-not-found|invalid-email|invalid-login/.test(c)) return 'Correo o clave incorrectos.';
      if (/too-many-requests/.test(c)) return 'Demasiados intentos. Espera unos minutos o pulsa «¿Has olvidado la clave?».';
      if (/network-request-failed|^red$/.test(c)) return 'Sin conexión. Inténtalo otra vez.';
      if (/popup-closed|cancelled-popup/.test(c)) return 'Has cerrado la ventana de Google.';
      if (/popup-blocked/.test(c)) return 'El navegador ha bloqueado la ventana de Google. Permite las ventanas emergentes y vuelve a pulsar.';
      if (/admin-restricted|operation-not-allowed/.test(c)) return 'Esa cuenta de Google no está vinculada a ningún usuario. Entra con tu correo y tu clave y vincúlala en «Mi acceso».';
      if (/credential-already-in-use|already-linked|email-already-in-use/.test(c)) return 'Esa cuenta de Google ya está vinculada a un usuario.';
      if (/weak-password/.test(c)) return 'La clave es demasiado corta.';
      if (/requires-recent-login/.test(c)) return 'Por seguridad, sal, vuelve a entrar y repítelo.';
      if (/user-disabled/.test(c)) return 'Este usuario está desactivado.';
      return 'No he podido hacerlo. Inténtalo otra vez.';
    }
    function avisa(t, bien) { var a = emp.querySelector('[data-acc] [data-aviso]'); if (!a) return; a.hidden = !t; a.innerHTML = t ? (bien ? t : '<b>' + t + '</b>') : ''; }
    function ocupa(si) { [].forEach.call(emp.querySelectorAll('[data-acc] button'), function (b) { b.disabled = !!si; }); }
    function vale(n, r, vieja) {   // la clave nueva: 8 o más, con letras y números, y distinta de la que tenía
      if (n.length < 8) return 'La clave nueva necesita 8 caracteres o más.';
      if (!/[a-zA-ZñÑ]/.test(n) || !/\d/.test(n)) return 'La clave nueva debe llevar letras y números.';
      if (n !== r) return 'Las dos claves no son iguales.';
      if (vieja && n === vieja) return 'La clave nueva no puede ser la misma que tenías.';
      return '';
    }
    var G = '<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true" style="vertical-align:-3px;margin-right:8px"><path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"/><path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33z"/><path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A8.97 8.97 0 0 0 9 0 9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"/></svg>';
    var OJO = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path data-raya d="M4 4l16 16"/></svg>';
    function ojos() {   // el «ojito» (21/12, pedido por Gustavo): cada casilla de clave lleva un botón para ver lo que se está escribiendo
      [].forEach.call(emp.querySelectorAll('[data-acc] input[type=password], [data-entra] input[type=password]'), function (i) {
        var l = i.parentNode; if (l.querySelector('[data-acc-ojo]')) return; l.style.position = 'relative'; i.style.paddingRight = '46px';
        var b = d.createElement('button'); b.type = 'button'; b.setAttribute('data-acc-ojo', ''); b.setAttribute('aria-label', 'Ver la clave'); b.innerHTML = OJO;
        b.style.cssText = 'position:absolute;right:0;bottom:2px;width:44px;height:44px;display:grid;place-items:center;border:0;background:none;padding:0;color:inherit;opacity:.7;cursor:pointer;-webkit-tap-highlight-color:transparent';
        l.appendChild(b);
      });
    }
    function pEntra(msg) {
      pant = 'entra'; franja('‹ Web', false);
      emp.innerHTML = '<h2 class="xl">Entra en tu empresa.</h2><form class="emp-f" data-acc="entra"><label>Correo<input name="correo" type="email" value="' + esc(ultimo()) + '" autocomplete="username" required></label><label>Clave<input name="clave" type="password" autocomplete="current-password" required></label>' +
        '<p class="arranca emp-entra"><button class="btn" type="submit">Entrar</button><button class="emp-olv" type="button" data-acc-b="olvido">¿Has olvidado la clave?</button></p>' +
        '<p class="arranca emp-entra"><button class="btn line" type="button" data-acc-b="google">' + G + 'Entrar con Google</button></p><p class="cli-nota" data-aviso hidden></p></form>';
      ojos(); if (msg) avisa(msg);
      if (!visto) { visto = true; carga().then(function (a) { var un = a.onAuthStateChanged(function (u) { un(); if (u && pant === 'entra' && !dentro()) pasa(u); }); }).catch(function () {}); }   // si ya había entrado en este teléfono, no se le vuelve a pedir
    }
    function pClave() {
      pant = 'clave'; franja('‹ Web', false);
      emp.innerHTML = '<h2 class="xl">Crea tu clave.</h2><p class="cli-nota">Es tu primera entrada: la clave que te dieron solo sirve una vez. Pon una <b>solo tuya</b>, de 8 caracteres o más, con letras y números.</p>' +
        '<form class="emp-f" data-acc="clave"><input name="u" type="email" autocomplete="username" hidden><label>Clave nueva<input name="n" type="password" autocomplete="new-password" required></label><label>Repítela<input name="r" type="password" autocomplete="new-password" required></label>' +
        '<p class="arranca emp-entra"><button class="btn" type="submit">Guardar y entrar</button><button class="emp-olv" type="button" data-acc-b="salir">Salir</button></p><p class="cli-nota" data-aviso hidden></p></form>';
      ojos();
      carga().then(function (a) { var f = emp.querySelector('[data-acc=clave]'); if (f && a.currentUser) f.elements.u.value = a.currentUser.email || ''; });
    }
    function pGoogle() {
      pant = 'google'; franja('‹ Web', false);
      emp.innerHTML = '<h2 class="xl">Clave guardada.</h2><p class="cli-nota"><b>Un paso más, y es el importante:</b> vincula tu cuenta de <b>Google</b>. Es tu llave de repuesto: si un día olvidas la clave, entras con Google y pones otra. Se hace una vez y tarda diez segundos.</p>' +
        '<form class="emp-f" data-acc="google"><p class="arranca emp-entra"><button class="btn" type="button" data-acc-b="vincula">' + G + 'Vincular mi Google</button><button class="emp-olv" type="button" data-acc-b="sigue">Ahora no</button></p><p class="cli-nota" data-aviso hidden></p></form>';
    }
    function pOlvido() {
      pant = 'olvido'; franja('‹ Web', false);
      emp.innerHTML = '<h2 class="xl">Recupera tu clave.</h2><p class="cli-nota">Escribe tu correo de NEO y te mandamos un enlace para poner una clave nueva.</p><form class="emp-f" data-acc="olvido"><label>Correo<input name="correo" type="email" value="' + esc(ultimo()) + '" autocomplete="username" required></label>' +
        '<p class="arranca emp-entra"><button class="btn" type="submit">Enviar enlace</button><button class="btn line" type="button" data-acc-b="vuelve">Volver</button></p>' +
        '<p class="cli-nota">¿Vinculaste tu Google? Entra con él y pon una clave nueva en «Mi acceso», sin esperar ningún correo.</p><p class="arranca emp-entra"><button class="btn line" type="button" data-acc-b="google">' + G + 'Entrar con Google</button></p><p class="cli-nota" data-aviso hidden></p></form>';
    }
    function pMia() {
      pant = 'mia'; franja('‹ Obras', true);
      emp.innerHTML = '<h2 class="xl">Mi acceso.</h2><p class="cli-nota" data-acc-quien>Cargando…</p>' +
        '<form class="emp-f" data-acc="mia"><input name="u" type="email" autocomplete="username" hidden><label>Clave de ahora<input name="a" type="password" autocomplete="current-password" required></label><label>Clave nueva<input name="n" type="password" autocomplete="new-password" required></label><label>Repítela<input name="r" type="password" autocomplete="new-password" required></label>' +
        '<p class="arranca emp-entra"><button class="btn" type="submit">Cambiar la clave</button></p><p class="arranca emp-entra" data-acc-g></p><p class="arranca emp-entra"><button class="btn line" type="button" data-acc-b="obras">Volver a mis obras</button></p><p class="cli-nota" data-aviso hidden></p></form>';
      ojos();
      carga().then(function (a) { var u = a.currentUser; if (pant !== 'mia') return; if (!u) { pEntra('Vuelve a entrar para ver tu acceso.'); return; } pintaMia(u); }).catch(function (e) { avisa(dice(e)); });
    }
    function pintaMia(u) {
      var q = emp.querySelector('[data-acc-quien]'), g = emp.querySelector('[data-acc-g]'), f = emp.querySelector('[data-acc=mia]'); if (!q || !g) return;
      var go = (u.providerData || []).filter(function (p) { return p.providerId === 'google.com'; })[0];
      f.elements.u.value = u.email || ''; q.innerHTML = 'Usuario: <b>' + esc(u.email || '') + '</b>' + (go ? ' · Google vinculado: <b>' + esc(go.email || '') + '</b>' : '');
      marca(!!go);
      g.innerHTML = go ? '<button class="emp-olv" type="button" data-acc-b="sinvieja">No recuerdo mi clave de ahora</button><button class="emp-olv" type="button" data-acc-b="desvincula">Quitar mi Google</button>' : '<button class="btn" type="button" data-acc-b="vincula">' + G + 'Vincular mi Google</button>';
    }
    function marca(si) { try { localStorage.setItem('neo-acc-g', si ? '1' : '0'); } catch (e) {} }   // ¿tiene Google vinculado? (para el recordatorio de la lista de obras)
    function falta() { try { return activo() && localStorage.getItem('neo-acc-g') === '0'; } catch (e) { return false; } }
    function dentroYa(u) {
      marca((u.providerData || []).some(function (p) { return p.providerId === 'google.com'; }));
      var c = (u.email || '').toLowerCase();
      if (!USUARIOS[c] && !OBREROS[c]) { carga().then(function (a) { a.signOut(); }); pEntra('Este usuario no tiene acceso al área de empresa.'); return; }
      pant = ''; abreSesion(c); lista(); window.scrollTo(0, 0);
    }
    function pasa(u) { if (!u.displayName) pClave(); else dentroYa(u); }   // primera vez (sin nombre guardado): la clave nueva es obligatoria
    function manda(f) {
      var k = f.getAttribute('data-acc'), v = function (x) { return f.elements[x] ? f.elements[x].value || '' : ''; };
      avisa(''); ocupa(1);
      function mal(e) { ocupa(0); avisa(dice(e)); }
      carga().then(function (a) {
        if (k === 'entra') { var cl = v('clave'), co = v('correo').trim().toLowerCase(); return a.signInWithEmailAndPassword(co, cl).then(function (r) { ult = cl; pasa(r.user); }, function (e) {
          if (!/invalid-credential|wrong-password|user-not-found|invalid-login/.test((e && e.code) || '')) throw e;
          entraVieja(co, cl, function (espera) { if (espera) { ocupa(1); avisa('Comprobando…', 1); } else { ocupa(0); avisa('Correo o clave incorrectos.'); } }); }); }
        if (k === 'olvido') return a.sendPasswordResetEmail(v('correo').trim().toLowerCase()).then(function () { ocupa(0); avisa('Si ese correo es de un usuario, le hemos enviado un enlace para poner una clave nueva. Mira también en el correo no deseado.', 1); });
        var u = a.currentUser; if (!u) { pEntra('Vuelve a entrar.'); return; }
        if (k === 'clave') { var m = vale(v('n'), v('r'), ult); if (m) { ocupa(0); avisa(m); return; }
          return u.updatePassword(v('n')).then(function () { ult = ''; return u.updateProfile({ displayName: USUARIOS[(u.email || '').toLowerCase()] || 'NEO' }); }).then(function () { if (!USUARIOS[(u.email || '').toLowerCase()]) dentroYa(u); else pGoogle(); }); }
        if (k === 'mia') { var sin = f.getAttribute('data-sin') === '1', m2 = vale(v('n'), v('r'), sin ? '' : v('a')); if (m2) { ocupa(0); avisa(m2); return; }
          return (sin ? u.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider()) : u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, v('a')))).then(function () { return u.updatePassword(v('n')); }).then(function () { f.reset(); f.removeAttribute('data-sin'); var la = f.elements.a; la.required = true; la.parentNode.style.display = ''; pintaMia(u); ocupa(0); avisa('Clave cambiada.', 1); }); }
      }).catch(function (e) { if (k === 'entra' && /^red$|network/.test((e && e.code) || '')) return entraVieja(v('correo').trim().toLowerCase(), v('clave'), function (espera) { if (espera) { ocupa(1); avisa('Comprobando…', 1); } else mal(e); }); mal(e); });
    }
    function pulsa(b) {
      var k = b.getAttribute('data-acc-b');
      if (k === 'olvido') return pOlvido(); if (k === 'vuelve') return pEntra(); if (k === 'obras') { pant = ''; lista(); window.scrollTo(0, 0); return; }
      if (k === 'sinvieja') { var fm = emp.querySelector('[data-acc=mia]'), ia = fm.elements.a; fm.setAttribute('data-sin', '1'); ia.required = false; ia.value = ''; ia.parentNode.style.display = 'none'; b.hidden = true; avisa('Escribe la clave nueva dos veces y pulsa «Cambiar la clave»: te pediremos confirmar con tu Google.', 1); fm.elements.n.focus(); return; }
      if (k === 'salir') { sale(); try { sessionStorage.removeItem('neo-emp'); } catch (x) {} return pEntra(); }
      avisa(''); ocupa(1);
      carga().then(function (a) {
        var u = a.currentUser, P = new firebase.auth.GoogleAuthProvider();
        if (k === 'google') return a.signInWithPopup(P).then(function (r) { pasa(r.user); });
        if (!u) { pEntra('Vuelve a entrar.'); return; }
        if (k === 'sigue') return dentroYa(u);
        if (k === 'vincula') return u.linkWithPopup(P).then(function (r) { if (pant === 'google') dentroYa(r.user); else { pintaMia(r.user); ocupa(0); avisa('Google vinculado: ya puedes entrar con él.', 1); } });
        if (k === 'desvincula') return u.unlink('google.com').then(function (nu) { pintaMia(nu); ocupa(0); avisa('Google quitado.', 1); });
      }).catch(function (e) { ocupa(0); avisa(dice(e)); });
    }
    function sale() { ult = ''; try { localStorage.removeItem('neo-acc-g'); } catch (e) {} if (listo) listo.then(function (a) { a.signOut(); }).catch(function () {}); }
    function engancha() {
      emp.addEventListener('submit', function (e) { var f = e.target; if (f.hasAttribute && f.hasAttribute('data-acc')) { e.preventDefault(); e.stopImmediatePropagation(); manda(f); } }, true);
      emp.addEventListener('click', function (e) {
        var oj = e.target.closest('[data-acc-ojo]');
        if (oj) { e.preventDefault(); var ip = oj.parentNode.querySelector('input'), ve = ip.type === 'password'; ip.type = ve ? 'text' : 'password'; oj.querySelector('[data-raya]').style.display = ve ? 'none' : ''; oj.setAttribute('aria-label', ve ? 'Ocultar la clave' : 'Ver la clave'); oj.style.opacity = ve ? '1' : '.7'; return; }
        var b = e.target.closest('[data-acc-b]'); if (b) { e.preventDefault(); pulsa(b); } else if (e.target.closest('[data-acc-mia]')) pMia(); });
    }
    function token() {   // 22/12: el pase del usuario que ha entrado; el script de Google lo comprueba antes de leer o guardar nada. '' si no hay sesión de Firebase
      var t = new Promise(function (ok) { setTimeout(function () { ok(''); }, 7000); });
      var p = carga().then(function (a) { return new Promise(function (ok) {
        function de(u) { if (!u) return ok(''); u.getIdToken().then(ok, function () { ok(''); }); }
        if (a.currentUser) return de(a.currentUser);
        var un = a.onAuthStateChanged(function (u) { try { un(); } catch (e) {} de(u); }); }); }).catch(function () { return ''; });
      return Promise.race([p, t]);
    }
    return { activo: activo, entra: pEntra, sale: sale, engancha: engancha, falta: falta, ojos: ojos, token: token };
  })();
  // Claves de antes de los usuarios de verdad: la de pruebas y la de obra real (sus datos no van en la web, se piden a Drive con esa clave).
  // dice(true) = comprobando; dice(false) = no coincide.
  function TK() { return ACC.token(); }
  function entraVieja(cu, clave, dice) {
    if (USUARIOS[cu] && clave.length > 5) {   // 22/12: quitada la clave de pruebas («123»); solo vale la clave propia de cada usuario o la de la obra
      dice(true);
      fetch(GAS + '?lee=obra&obra=gustavo&pin=' + encodeURIComponent(clave)).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.ok) throw 0; sinPrecios(j.obra);
        var i = -1; D.obras.forEach(function (x, k) { if (x.id === 'gustavo') i = k; });
        if (i < 0) D.obras.unshift(j.obra);
        else if (!D.obras[i].real) { var v0 = D.obras[i]; ['gastos', 'fotos', 'inci', 'avisos'].forEach(function (c) { if (v0[c] && v0[c].length) j.obra[c] = v0[c]; }); D.obras[i] = j.obra; }   // lo ya apuntado a mano se conserva
        guarda(D); abreSesion(cu); lista();
      }).catch(function () { dice(false); });
    }
    else dice(false);
  }
  function entra() {
    if (ACC.activo()) return ACC.entra();   // acceso nuevo, en pruebas
    franja('‹ Web', false);
    emp.innerHTML = '<h2 class="xl">Entra en tu empresa.</h2><form class="emp-f" data-entra><label>Correo<input name="correo" type="email" value="' + esc(ultimo()) + '" autocomplete="username"></label><label>Clave<input name="clave" type="password" autocomplete="current-password"></label>' +
      '<p class="arranca emp-entra"><button class="btn" type="submit">Entrar</button><button class="emp-olv" type="button" data-olvido>¿Has olvidado la clave?</button></p><p class="cli-nota" data-aviso hidden></p></form>';
    ACC.ojos();   // el ojito, también en la entrada de siempre
  }
  function tarjeta(o) {
    var g = suma(o.gastos, function (x) { return x.e || 0; }), c = suma(o.huchas, function (x) { return x.e; }), hoy = sinJefe(o.personal[HOY]);
    return '<button type="button" class="emp-obra" data-abre="' + o.id + '"><b class="emp-ot"><span>' + esc(o.nombre) + '</span><em>' + avance(o) + ' %</em></b><span class="mono">' + esc(o.lugar || '') + '</span><div class="barra-total"><i style="width:' + avance(o) + '%"></i></div>' +
      '<dl><div><dt>Gastado</dt><dd>' + eur(g, 1) + '</dd></div><div><dt>Cobrado</dt><dd>' + eur(c, 1) + '</dd></div><div><dt>Por cobrar</dt><dd>' + eur(Math.max(0, (o.presupuesto || 0) - c), 1) + '</dd></div><div><dt>Hoy en obra</dt><dd>' + (hoy.length ? esc(hoy.join(', ')) : 'Nadie') + '</dd></div></dl></button>';
  }
  function lista() {
    if (esPO() || PO.jefe) return PO.pinta();   // el personal de obra solo tiene su pantalla; los dueños la abren desde el botón «Personal de obra»
    var G = suma(D.obras, function (o) { return suma(o.gastos, function (x) { return x.e || 0; }); }), C = suma(D.obras, function (o) { return suma(o.huchas, function (x) { return x.e; }); }), P = suma(D.obras, function (o) { return o.presupuesto; });
    var hp = HOY.split('-'); franja('‹ Web', true);
    alDia();
    emp.innerHTML = '<h2 class="xl emp-hola"><span>Hola, ' + esc(quien()) + '<i class="acc">.</i></span><small>' + (+hp[2]) + '·' + hp[1] + '·' + hp[0].slice(2) + '</small></h2><p class="emp-cuantas">' + D.obras.length + (D.obras.length === 1 ? ' obra' : ' obras') + ' en marcha.</p>' +
      '<dl class="emp-tot"><div><dt>Gastado</dt><dd>' + eur(G, 1) + '</dd></div><div><dt>Cobrado</dt><dd>' + eur(C, 1) + '</dd></div><div><dt>Por cobrar</dt><dd>' + eur(P - C, 1) + '</dd></div></dl>' +
      (ACC.falta() ? '<p class="cli-nota"><b>Te falta un paso:</b> vincula tu Google y no te quedarás fuera si olvidas la clave. <button type="button" class="emp-olv" data-acc-mia>Vincular ahora</button></p>' : '') +
      '<p class="emp-tus mono">Tus obras</p><div class="emp-obras">' + D.obras.map(tarjeta).join('') + '</div>' +
      '<p class="arranca"><button type="button" class="btn" data-po-abre>Personal de obra: fichajes, fotos y materiales</button></p>' +
      '<details class="emp-d emp-cta"><summary><span>Tu cuenta</span><b>' + esc(correoDe()) + '</b><i></i></summary><div class="emp-dc"><form class="emp-f" data-cuenta><label>Correo de recuperación<input name="rec" type="email" value="' + esc((D.rec || {})[correoDe()] || '') + '" placeholder="El general de NEO" autocomplete="email"></label>' +
      '<p class="arranca emp-entra"><button class="btn line" type="submit">Guardar</button></p><p class="cli-nota" data-aviso>Ahí te llega el enlace si olvidas la clave. Si lo dejas vacío, va al correo general de NEO.</p></form></div></details>' +
      (ACC.activo() ? '<p class="arranca"><button type="button" class="btn line" data-acc-mia>Mi acceso: clave y Google</button></p>' : '') +
      '<p class="arranca"><button type="button" class="btn line" data-reinicia>Volver a los datos de ejemplo</button></p>';
  }
  // PRUEBAS: el tique escaneado se guarda además en Drive (la carpeta de tiques de su obra, en la cuenta NEO) a través de un script de Google
  var GAS = 'https://script.google.com/macros/s/AKfycbyFaoc93znxgTEaiG9G5zVHDb7zYga9LZnqjXT3wDm_q9KAUZkBOqxoLnE75VB4B4UNFw/exec';
  // Recorte del tique (19/12): se mira el color del borde de la foto (la mesa) y se busca la mancha mayor que NO es mesa: el papel.
  // Se recorta a su caja con un pequeño margen. Si no está claro (mesa clara como el papel, tique que ocupa toda la foto…), se deja la foto entera.
  function cajaPapel(im) {
    try {
      var W = 220, k = W / im.width, H = Math.max(40, Math.round(im.height * k)), c = d.createElement('canvas'); c.width = W; c.height = H;
      var x = c.getContext('2d'); x.drawImage(im, 0, 0, W, H);
      var px = x.getImageData(0, 0, W, H).data, g = new Float32Array(W * H), i, j, n = W * H;
      for (i = 0; i < n; i++) g[i] = .299 * px[i * 4] + .587 * px[i * 4 + 1] + .114 * px[i * 4 + 2];
      var borde = [], m = Math.max(2, Math.round(W * .03));
      for (j = 0; j < H; j++) for (i = 0; i < W; i++) if (i < m || j < m || i >= W - m || j >= H - m) borde.push(g[j * W + i]);
      borde.sort(function (a, b) { return a - b; });
      var med = borde[borde.length >> 1], dv = 0; borde.forEach(function (v) { dv += Math.abs(v - med); }); dv /= borde.length;
      var tol = Math.max(20, dv * 3), mk = new Uint8Array(n);
      for (i = 0; i < n; i++) mk[i] = g[i] - med > tol ? 1 : 0;   // el papel es MÁS claro que la mesa
      var mejor = null, pila = new Int32Array(n);
      for (var s0 = 0; s0 < n; s0++) {
        if (mk[s0] !== 1) continue;
        var t = 0, cnt = 0, x0 = W, y0 = H, x1 = 0, y1 = 0; pila[t++] = s0; mk[s0] = 2;
        while (t) {
          var q = pila[--t], qx = q % W, qy = (q / W) | 0; cnt++;
          if (qx < x0) x0 = qx; if (qx > x1) x1 = qx; if (qy < y0) y0 = qy; if (qy > y1) y1 = qy;
          if (qx > 0 && mk[q - 1] === 1) { mk[q - 1] = 2; pila[t++] = q - 1; }
          if (qx < W - 1 && mk[q + 1] === 1) { mk[q + 1] = 2; pila[t++] = q + 1; }
          if (qy > 0 && mk[q - W] === 1) { mk[q - W] = 2; pila[t++] = q - W; }
          if (qy < H - 1 && mk[q + W] === 1) { mk[q + W] = 2; pila[t++] = q + W; }
        }
        if (!mejor || cnt > mejor.cnt) mejor = { cnt: cnt, x0: x0, y0: y0, x1: x1, y1: y1 };
      }
      if (!mejor) return null;
      var bw = mejor.x1 - mejor.x0 + 1, bh = mejor.y1 - mejor.y0 + 1, area = bw * bh / n;
      if (area < .06 || area > .9 || mejor.cnt / (bw * bh) < .5 || bw < W * .15 || bh < H * .15) return null;
      var mg = Math.round(W * .025), X0 = Math.max(0, mejor.x0 - mg), Y0 = Math.max(0, mejor.y0 - mg), X1 = Math.min(W, mejor.x1 + 1 + mg), Y1 = Math.min(H, mejor.y1 + 1 + mg);
      return { x: X0 / k, y: Y0 / k, w: (X1 - X0) / k, h: (Y1 - Y0) / k };
    } catch (e) { return null; }
  }
  // ESCÁNER DE DOCUMENTOS (21/12, pedido por Gustavo: «como el de Google Drive»). La cámara se abre dentro de la app, un marco azul sigue al papel
  // (no a la mesa), dispara sola cuando el papel está quieto y enseña el documento ya recortado, enderezado y limpio, listo para subir.
  // Todo se hace en el teléfono, sin librerías: se busca la mancha clara mayor (el papel), su casco y el cuadrilátero de más área dentro de él.
  // Si el papel no destaca de la mesa (mesa blanca), no hay marco: se dispara a mano y se ajustan las cuatro esquinas con el dedo.
  var ESC = (function () {
    var S = null, puesto = false, sinCam = false, lz = d.createElement('canvas'), lx = lz.getContext('2d', { willReadFrequently: true });
    var CSS = '.esc{position:fixed;inset:0;z-index:99999;background:#160E03;color:#EDE6DA;display:flex;flex-direction:column;font:500 15px Sora,system-ui,sans-serif;touch-action:none;-webkit-user-select:none;user-select:none}' +
      '.esc button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
      '.esc-top{display:flex;align-items:center;justify-content:space-between;padding:max(10px,env(safe-area-inset-top)) 10px 8px}.esc-top b{font-weight:600;font-size:17px}.esc-top button{min-width:48px;height:48px;font-size:22px;border-radius:50%}.esc-top button[data-e=luz]{font-size:14px;font-weight:600}.esc-top button.on{background:#EDE6DA;color:#160E03}' +
      '.esc-zona{flex:1;min-height:0;position:relative;overflow:hidden}.esc-zona>div{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}.esc-zona>div[hidden]{display:none}' +
      '.esc-marco{position:relative;flex:none}.esc-marco video,.esc-marco canvas,.esc-marco svg{position:absolute;inset:0;width:100%;height:100%;display:block}.esc-marco svg{overflow:visible;pointer-events:none}' +
      '.esc-marco polygon{fill:rgba(47,107,255,.14);stroke:#2F6BFF;stroke-width:4;stroke-linejoin:round;vector-effect:non-scaling-stroke}.esc-marco polygon.ya{stroke:#39D98A;fill:rgba(57,217,138,.16)}' +
      '.esc-pista{position:absolute;left:50%;top:14px;transform:translateX(-50%);margin:0;padding:10px 18px;border-radius:999px;background:rgba(16,16,16,.78);font-size:15px;white-space:nowrap;pointer-events:none}' +
      '.esc-rev canvas{max-width:calc(100% - 24px);max-height:calc(100% - 24px);box-shadow:0 6px 30px rgba(0,0,0,.6);background:#EDE6DA}' +
      '.esc-esq i{position:absolute;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;border:3px solid #2F6BFF;background:rgba(255,255,255,.35);box-sizing:border-box;touch-action:none}' +
      '.esc-pie{padding:12px 14px max(14px,env(safe-area-inset-bottom))}.esc-pie>div{display:flex;flex-direction:column;align-items:center;gap:12px}.esc-pie>div[hidden]{display:none}.esc-pie p{margin:0;text-align:center;opacity:.85}' +
      '.esc-disp{width:76px;height:76px;border-radius:50%;border:4px solid #EDE6DA!important;padding:0;position:relative}.esc-disp:after{content:"";position:absolute;inset:5px;border-radius:50%;background:#EDE6DA}.esc-disp:active:after{inset:9px}' +
      '.esc-modo{display:flex;background:#342919;border-radius:999px;padding:3px}.esc-modo button{padding:9px 16px;border-radius:999px;font-size:14px}.esc-modo button.on{background:#F0E8DB;color:#160E03;font-weight:600}' +
      '.esc-fila{display:flex;gap:10px;width:100%;max-width:520px;justify-content:center}.esc-fila button{flex:1;padding:13px 10px;border-radius:999px;font-weight:600;border:1.5px solid rgba(255,255,255,.55)!important}' +
      '.esc-fila button.on{background:rgba(47,107,255,.28);border-color:#2F6BFF!important}.esc-fila button.esc-b1{background:#EDE6DA;color:#160E03;border-color:#EDE6DA!important}';

    function cr(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    function area(P) { var s = 0, i, n = P.length; for (i = 0; i < n; i++) s += P[i][0] * P[(i + 1) % n][1] - P[(i + 1) % n][0] * P[i][1]; return Math.abs(s) / 2; }
    function casco(P) {
      P.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }); var h = [], i, t;
      for (i = 0; i < P.length; i++) { while (h.length >= 2 && cr(h[h.length - 2], h[h.length - 1], P[i]) <= 0) h.pop(); h.push(P[i]); }
      t = h.length + 1;
      for (i = P.length - 2; i >= 0; i--) { while (h.length >= t && cr(h[h.length - 2], h[h.length - 1], P[i]) <= 0) h.pop(); h.push(P[i]); }
      h.pop(); return h;
    }
    // Devuelve { p: [[x, y] × 4] en 0..1, empezando arriba a la izquierda y en el sentido del reloj, borde: el papel se sale de la foto } o null
    function detecta(src, sw, sh, W, cen) {
      try {
        var H = Math.max(8, Math.round(W * sh / sw)), n = W * H, i, k, x, y;
        if (lz.width !== W || lz.height !== H) { lz.width = W; lz.height = H; }
        lx.drawImage(src, 0, 0, W, H);
        var px = lx.getImageData(0, 0, W, H).data, g = new Uint8Array(n), hi = new Uint32Array(256);
        var ax = Math.min(W - 1, Math.max(0, Math.round((cen ? cen[0] : .5) * W))), ay = Math.min(H - 1, Math.max(0, Math.round((cen ? cen[1] : .5) * H)));
        function suave(g, hi) {   // media 3×3
          var b = new Uint8Array(n);
          for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
            var xa = x ? x - 1 : 0, xb = x < W - 1 ? x + 1 : x, ya = (y ? y - 1 : 0) * W, yb = (y < H - 1 ? y + 1 : y) * W, yc = y * W;
            var v = ((g[ya + xa] + g[ya + x] + g[ya + xb] + g[yc + xa] + g[yc + x] + g[yc + xb] + g[yb + xa] + g[yb + x] + g[yb + xb]) / 9) | 0; b[yc + x] = v; if (hi) hi[v]++;
          }
          return b;
        }
        // A · papel claro sobre fondo oscuro: «claridad» (pesa el menor de los tres colores) y umbral de Otsu
        for (i = 0, k = 0; i < n; i++, k += 4) { var m = px[k], M = m; if (px[k + 1] < m) m = px[k + 1]; else if (px[k + 1] > M) M = px[k + 1]; if (px[k + 2] < m) m = px[k + 2]; else if (px[k + 2] > M) M = px[k + 2]; g[i] = (2 * m + M) / 3; }
        var b = suave(g, hi), tot = 0, wB = 0, sB = 0, mx = -1, th = 127, mA = 0, mB = 0;
        for (i = 0; i < 256; i++) tot += i * hi[i];
        for (i = 0; i < 256; i++) { wB += hi[i]; if (!wB) continue; var wF = n - wB; if (!wF) break; sB += i * hi[i]; var ma = sB / wB, mf = (tot - sB) / wF, vr = wB * wF * (ma - mf) * (ma - mf); if (vr > mx) { mx = vr; th = i; mA = ma; mB = mf; } }
        var r = mB - mA >= 35 ? saca(b, th) : null;
        if (r) return r;
        // B · escena revuelta (reflejos, otro papel, teclado): se toma el color del papel donde se espera (el centro, o el marco que se veía) y se sigue la mancha de ese color
        var rd = Math.max(4, Math.round(W * .06)), cr0 = [], cg0 = [], cb0 = [], lu = [];
        for (y = Math.max(0, ay - rd); y < Math.min(H, ay + rd); y++) for (x = Math.max(0, ax - rd); x < Math.min(W, ax + rd); x++) { k = (y * W + x) * 4; cr0.push(px[k]); cg0.push(px[k + 1]); cb0.push(px[k + 2]); lu.push(px[k] + px[k + 1] + px[k + 2]); }
        var ord = lu.slice().sort(function (p, q) { return p - q; }), corte = ord[Math.floor(ord.length * .6)], sr = [], sg = [], sb = [];   // lo más claro de la ventana: el papel, no su letra
        for (i = 0; i < lu.length; i++) if (lu[i] >= corte) { sr.push(cr0[i]); sg.push(cg0[i]); sb.push(cb0[i]); }
        function med(a) { a.sort(function (p, q) { return p - q; }); return a[a.length >> 1] || 0; }
        var R = med(sr), G = med(sg), B = med(sb), T = Math.min(56, 26 + .07 * (R + G + B));
        if (R + G + B < 150) return null;   // en el centro no hay papel: está oscuro
        for (i = 0, k = 0; i < n; i++, k += 4) { var d0 = Math.sqrt((px[k] - R) * (px[k] - R) + (px[k + 1] - G) * (px[k + 1] - G) + (px[k + 2] - B) * (px[k + 2] - B)); g[i] = d0 > 255 ? 0 : 255 - d0; }
        return saca(suave(g, null), 255 - T);

        function saca(b, th) {   // de la máscara (b > th) a un cuadrilátero: la mancha que está donde se espera el papel (o la mayor), su casco y el cuadrilátero de más área
          var i, j, k, l, x, y, lab = new Int32Array(n), pila = new Int32Array(n), ars = [0], nl = 0, bl = 0, ba = 0;
          for (i = 0; i < n; i++) {
            if (lab[i] || b[i] <= th) continue; nl++; var top = 0, ar = 0; pila[top++] = i; lab[i] = nl;
            while (top) { var p = pila[--top]; ar++; x = p % W;
              if (x && !lab[p - 1] && b[p - 1] > th) { lab[p - 1] = nl; pila[top++] = p - 1; }
              if (x < W - 1 && !lab[p + 1] && b[p + 1] > th) { lab[p + 1] = nl; pila[top++] = p + 1; }
              if (p >= W && !lab[p - W] && b[p - W] > th) { lab[p - W] = nl; pila[top++] = p - W; }
              if (p < n - W && !lab[p + W] && b[p + W] > th) { lab[p + W] = nl; pila[top++] = p + W; } }
            ars.push(ar); if (ar > ba) { ba = ar; bl = nl; }
          }
          var la = 0, dx, dy;
          for (dy = -6; dy <= 6 && !la; dy += 3) for (dx = -6; dx <= 6 && !la; dx += 3) { var pa = (ay + dy) * W + ax + dx; if (pa >= 0 && pa < n && lab[pa] && ars[lab[pa]] >= n * .04) la = lab[pa]; }
          if (la) { bl = la; ba = ars[la]; }
          if (ba < n * .05) return null;
          var pts = [];
          for (y = 0; y < H; y++) { var a0 = -1, a1 = -1; for (x = 0, k = y * W; x < W; x++, k++) if (lab[k] === bl) { if (a0 < 0) a0 = x; a1 = x; } if (a0 >= 0) pts.push([a0, y], [a1 + 1, y], [a0, y + 1], [a1 + 1, y + 1]); }
          var h = casco(pts), ah = area(h);
          while (h.length > 18) { var mi = 0, mv = Infinity; for (i = 0; i < h.length; i++) { var v = Math.abs(cr(h[(i + h.length - 1) % h.length], h[i], h[(i + 1) % h.length])); if (v < mv) { mv = v; mi = i; } } h.splice(mi, 1); }
          if (h.length < 4) return null;
          var q = null, aq = 0, N = h.length;
          for (i = 0; i < N - 3; i++) for (j = i + 1; j < N - 2; j++) for (k = j + 1; k < N - 1; k++) for (l = k + 1; l < N; l++) { var a = area([h[i], h[j], h[k], h[l]]); if (a > aq) { aq = a; q = [h[i], h[j], h[k], h[l]]; } }
          if (!q || aq < n * .05 || aq / ah < .9 || ba / aq < .7) return null;   // no es un cuadrilátero limpio y macizo
          var cx = 0, cy = 0; q.forEach(function (t) { cx += t[0] / 4; cy += t[1] / 4; });
          q.sort(function (s, t) { return Math.atan2(s[1] - cy, s[0] - cx) - Math.atan2(t[1] - cy, t[0] - cx); });
          var ini = 0; for (i = 1; i < 4; i++) if (q[i][0] + q[i][1] < q[ini][0] + q[ini][1]) ini = i; q = q.slice(ini).concat(q.slice(0, ini));
          var lmin = Infinity; for (i = 0; i < 4; i++) lmin = Math.min(lmin, Math.hypot(q[i][0] - q[(i + 1) % 4][0], q[i][1] - q[(i + 1) % 4][1]));
          if (lmin < Math.min(W, H) * .15) return null;
          var borde = q.some(function (t) { return t[0] <= 1 || t[1] <= 1 || t[0] >= W - 1 || t[1] >= H - 1; });
          return { borde: borde, p: q.map(function (t) { return [t[0] / W + (cx - t[0]) / W * .012, t[1] / H + (cy - t[1]) / H * .012]; }) };   // un pelo hacia dentro: fuera el filo de la mesa
        }
      } catch (e) { return null; }
    }
    // La foto, enderezada: el cuadrilátero q (0..1) pasa a ser un rectángulo
    function plano(c, q) {
      var sw = c.width, sh = c.height, P = q.map(function (p) { return [p[0] * sw, p[1] * sh]; });
      function L(a, b) { return Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]); }
      var w = Math.max(L(0, 1), L(3, 2)), h = Math.max(L(0, 3), L(1, 2)), kk = Math.min(1, 2400 / Math.max(w, h)); w = Math.max(8, Math.round(w * kk)); h = Math.max(8, Math.round(h * kk));
      var x0 = P[0][0], y0 = P[0][1], x1 = P[1][0], y1 = P[1][1], x2 = P[2][0], y2 = P[2][1], x3 = P[3][0], y3 = P[3][1];
      var dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, den = dx1 * dy2 - dx2 * dy1 || 1e-9;
      var g = (sx * dy2 - dx2 * sy) / den, hh = (dx1 * sy - sx * dy1) / den, a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, dd = y1 - y0 + g * y1, e = y3 - y0 + hh * y3;
      var F = c.getContext('2d').getImageData(0, 0, sw, sh).data, o = d.createElement('canvas'); o.width = w; o.height = h;
      var ox = o.getContext('2d'), im = ox.createImageData(w, h), D = im.data, i = 0, u, v, X1 = sw - 1.001, Y1 = sh - 1.001;
      for (v = 0; v < h; v++) { var vv = (v + .5) / h; for (u = 0; u < w; u++, i += 4) {
        var uu = (u + .5) / w, z = g * uu + hh * vv + 1, X = (a * uu + b * vv + x0) / z - .5, Y = (dd * uu + e * vv + y0) / z - .5;
        if (X < 0) X = 0; else if (X > X1) X = X1; if (Y < 0) Y = 0; else if (Y > Y1) Y = Y1;
        var xi = X | 0, yi = Y | 0, fx = X - xi, fy = Y - yi, p = (yi * sw + xi) * 4, r = p + sw * 4, w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
        D[i] = F[p] * w00 + F[p + 4] * w10 + F[r] * w01 + F[r + 4] * w11; D[i + 1] = F[p + 1] * w00 + F[p + 5] * w10 + F[r + 1] * w01 + F[r + 5] * w11; D[i + 2] = F[p + 2] * w00 + F[p + 6] * w10 + F[r + 2] * w01 + F[r + 6] * w11; D[i + 3] = 255;
      } }
      ox.putImageData(im, 0, 0); return o;
    }
    // «Mejorar»: se calcula cómo es el papel en cada zona (sombras, luz amarilla) y se divide la foto por él: papel blanco, tinta oscura, colores vivos
    function mejora(c) {
      var w = c.width, h = c.height, o = d.createElement('canvas'); o.width = w; o.height = h; var ox = o.getContext('2d'); ox.drawImage(c, 0, 0);
      var im = ox.getImageData(0, 0, w, h), D = im.data, B = Math.max(8, Math.round(Math.max(w, h) / 40)), gw = Math.ceil(w / B), gh = Math.ceil(h / B), G = new Float32Array(gw * gh * 3), T = new Float32Array(gw * gh * 3), x, y, i, j, k, c3;
      for (j = 0; j < gh; j++) for (i = 0; i < gw; i++) {
        var s = 0, nn = 0, xa = i * B, ya = j * B, xb = Math.min(w, xa + B), yb = Math.min(h, ya + B), r = 0, g = 0, b = 0, m = 0;
        for (y = ya; y < yb; y += 2) for (x = xa; x < xb; x += 2) { k = (y * w + x) * 4; s += D[k] + D[k + 1] + D[k + 2]; nn++; }
        s /= nn;
        for (y = ya; y < yb; y += 2) for (x = xa; x < xb; x += 2) { k = (y * w + x) * 4; if (D[k] + D[k + 1] + D[k + 2] >= s) { r += D[k]; g += D[k + 1]; b += D[k + 2]; m++; } }
        k = (j * gw + i) * 3; G[k] = r / m; G[k + 1] = g / m; G[k + 2] = b / m;
      }
      function pasa(A, Z, f) { for (j = 0; j < gh; j++) for (i = 0; i < gw; i++) for (c3 = 0; c3 < 3; c3++) { var v = f ? 0 : 0, q = 0, a, e; for (a = -1; a <= 1; a++) for (e = -1; e <= 1; e++) { var jj = j + a, ii = i + e; if (jj < 0 || ii < 0 || jj >= gh || ii >= gw) continue; var t = A[(jj * gw + ii) * 3 + c3]; if (f) { if (t > v) v = t; } else { v += t; q++; } } Z[(j * gw + i) * 3 + c3] = f ? v : v / q; } }
      pasa(G, T, 1); pasa(T, G, 0); pasa(G, T, 0);   // el máximo borra letras y logos; dos suavizados quitan los escalones
      var lut = new Uint8ClampedArray(256), lo = .30, hi = .97; for (i = 0; i < 256; i++) { var nv = i / 200; lut[i] = nv <= lo ? 0 : nv >= hi ? 255 : 255 * Math.pow((nv - lo) / (hi - lo), 2.1); }   // 21/12: antes cortaba en .90 y borraba el lápiz
      for (y = 0, k = 0; y < h; y++) { var gy = (y + .5) / B - .5; if (gy < 0) gy = 0; else if (gy > gh - 1) gy = gh - 1; var y0 = gy | 0, y1 = Math.min(gh - 1, y0 + 1), fy = gy - y0;
        for (x = 0; x < w; x++, k += 4) { var gx = (x + .5) / B - .5; if (gx < 0) gx = 0; else if (gx > gw - 1) gx = gw - 1; var x0 = gx | 0, x1 = Math.min(gw - 1, x0 + 1), fx = gx - x0, p00 = (y0 * gw + x0) * 3, p10 = (y0 * gw + x1) * 3, p01 = (y1 * gw + x0) * 3, p11 = (y1 * gw + x1) * 3;
          for (c3 = 0; c3 < 3; c3++) { var bg = (T[p00 + c3] * (1 - fx) + T[p10 + c3] * fx) * (1 - fy) + (T[p01 + c3] * (1 - fx) + T[p11 + c3] * fx) * fy, ix = (D[k + c3] / (bg || 1) * 200) | 0; D[k + c3] = lut[ix > 255 ? 255 : ix]; } } }
      ox.putImageData(im, 0, 0); return o;
    }
    function gira(c, veces) { veces = ((veces % 4) + 4) % 4; if (!veces) return c; var o = d.createElement('canvas'), q = veces % 2; o.width = q ? c.height : c.width; o.height = q ? c.width : c.height; var x = o.getContext('2d'); x.translate(o.width / 2, o.height / 2); x.rotate(veces * Math.PI / 2); x.drawImage(c, -c.width / 2, -c.height / 2); return o; }
    function sale(c, lado, cal) { var k = Math.min(1, lado / Math.max(c.width, c.height)), o = d.createElement('canvas'); o.width = Math.round(c.width * k); o.height = Math.round(c.height * k); var x = o.getContext('2d'); x.fillStyle = '#EDE6DA'; x.fillRect(0, 0, o.width, o.height); x.drawImage(c, 0, 0, o.width, o.height); return o.toDataURL('image/jpeg', cal); }

    function $(s) { return S.caja.querySelector(s); }
    function pista(t) { if (S.txt !== t) { S.txt = t; $('.esc-pista').textContent = t; } }
    function puntos(q) { return q ? q.map(function (p) { return Math.round(p[0] * 1000) + ',' + Math.round(p[1] * 1000); }).join(' ') : ''; }
    function encaja() {   // la imagen, entera y lo más grande posible dentro de la zona
      if (!S) return; var z = $('.esc-zona'), zw = z.clientWidth, zh = z.clientHeight;
      [['.esc-cam .esc-marco', S.v.videoWidth / (S.v.videoHeight || 1), 0], ['.esc-esq .esc-marco', S.orig ? S.orig.width / S.orig.height : 1, 30]].forEach(function (a) {
        var m = $(a[0]), r = a[1] || 1, W = zw - a[2] * 2, H = zh - a[2] * 2, w = W / H > r ? H * r : W; m.style.width = Math.round(w) + 'px'; m.style.height = Math.round(w / r) + 'px'; });
    }
    function ve(modo) {
      S.modo = modo; ['cam', 'rev', 'esq'].forEach(function (m) { $('.esc-' + m).hidden = m !== modo; $('[data-p=' + m + ']').hidden = m !== modo; });
      $('.esc-top b').textContent = modo === 'cam' ? 'Escanear' : modo === 'rev' ? 'Así queda' : 'Ajustar esquinas'; encaja();
    }
    function apaga() { if (!S) return; cancelAnimationFrame(S.raf); if (S.ms) { S.ms.getTracks().forEach(function (t) { t.stop(); }); S.ms = null; } S.v.srcObject = null; S.luz = null; $('[data-e=luz]').hidden = true; $('[data-e=luz]').classList.remove('on'); }
    function enciende() {
      S.q = null; S.n = 0; S.vac = 0; S.ocupado = false; S.txt = null; $('.esc-cam polygon').setAttribute('points', ''); pista('Abriendo la cámara…'); ve('cam');
      var mio = S;
      navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 3840 }, height: { ideal: 2160 } } }).then(function (ms) {
        if (S !== mio || S.modo !== 'cam') { ms.getTracks().forEach(function (t) { t.stop(); }); return; }
        S.ms = ms; S.v.srcObject = ms; var pl = S.v.play(); if (pl && pl.catch) pl.catch(function () {});
        try { var tr = ms.getVideoTracks()[0], cap = tr.getCapabilities ? tr.getCapabilities() : {};
          if (cap.focusMode && cap.focusMode.indexOf('continuous') >= 0) tr.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(function () {});
          if (cap.torch) { S.luz = tr; $('[data-e=luz]').hidden = false; } } catch (e) {}
        pista('Busca el papel…'); bucle();
      }).catch(function () { if (S !== mio) return; sinCam = true; var f = S.falla; cierra(); if (f) f(); });
    }
    function bucle() { if (!S || S.modo !== 'cam') return; S.raf = requestAnimationFrame(function () { if (!S) return; var t = Date.now(); if (t - S.t0 >= 110 && S.v.videoWidth && S.v.readyState >= 2 && !S.ocupado) { S.t0 = t; paso(); } bucle(); }); }
    function paso() {
      if (S.vw !== S.v.videoWidth || S.vh !== S.v.videoHeight) { S.vw = S.v.videoWidth; S.vh = S.v.videoHeight; encaja(); }
      var q = detecta(S.v, S.vw, S.vh, 240), pol = $('.esc-cam polygon');
      if (!q) { S.n = 0; S.q = null; if (++S.vac > 3) { pol.setAttribute('points', ''); pista(S.auto ? 'Busca el papel…' : 'Encuadra el papel y pulsa el botón'); } return; }
      S.vac = 0; pol.setAttribute('points', puntos(q.p));
      var mv = 1; if (S.q) { mv = 0; q.p.forEach(function (p, i) { mv = Math.max(mv, Math.abs(p[0] - S.q.p[i][0]), Math.abs(p[1] - S.q.p[i][1])); }); }
      S.q = q; S.n = mv < .02 && !q.borde ? S.n + 1 : 0; pol.classList.toggle('ya', S.auto && S.n >= 3);
      if (q.borde) pista('Que se vea el papel entero');
      else if (!S.auto) pista('Pulsa el botón');
      else { pista(S.n >= 3 ? 'Escaneando… No te muevas' : 'No te muevas'); if (S.n >= 8) dispara(); }
    }
    function dispara() {   // 21/12 (2): la foto es el fotograma del vídeo (4K si el teléfono lo da) y el recorte es el marco que se estaba viendo: instantáneo y sin sorpresas
      if (S.ocupado || !S.v.videoWidth) return; S.ocupado = true;
      var w = S.v.videoWidth, h = S.v.videoHeight, k = Math.min(1, 3400 / Math.max(w, h)), c = d.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
      c.getContext('2d', { willReadFrequently: true }).drawImage(S.v, 0, 0, c.width, c.height);
      var previo = S.q && !S.q.borde ? S.q.p : null;
      try { if (navigator.vibrate) navigator.vibrate(30); } catch (e) {}
      apaga(); toma(c, previo);
    }
    function toma(c, previo) {
      S.orig = c; S.giro = 0;
      var cen = previo ? [(previo[0][0] + previo[1][0] + previo[2][0] + previo[3][0]) / 4, (previo[0][1] + previo[1][1] + previo[2][1] + previo[3][1]) / 4] : null;
      var q = detecta(c, c.width, c.height, Math.min(720, c.width), cen), fino = q && !q.borde ? q.p : null;
      if (previo && fino) { var mv = 0; fino.forEach(function (p, i) { mv = Math.max(mv, Math.abs(p[0] - previo[i][0]), Math.abs(p[1] - previo[i][1])); }); if (mv > .06) fino = null; }   // si la detección fina se va a otro sitio, manda el marco que vio la persona
      var vis = $('.esc-esq canvas'), kv = Math.min(1, 1400 / Math.max(c.width, c.height)); vis.width = Math.round(c.width * kv); vis.height = Math.round(c.height * kv); vis.getContext('2d').drawImage(c, 0, 0, vis.width, vis.height);
      if (fino || previo) { S.quad = fino || previo; revela(); } else { S.quad = q ? q.p : [[.07, .07], [.93, .07], [.93, .93], [.07, .93]]; esquinas(); }
    }
    function revela() { S.base = plano(S.orig, S.quad); S.limpia = null; ve('rev'); pinta(); }
    function pinta() {
      var src = S.mej ? (S.limpia = S.limpia || mejora(S.base)) : S.base, g = gira(src, S.giro), c = $('.esc-rev canvas'); c.width = g.width; c.height = g.height; c.getContext('2d').drawImage(g, 0, 0); S.fin = g;
      $('[data-e=mej]').classList.toggle('on', S.mej);
    }
    function esquinas() { ve('esq'); $('.esc-esq polygon').setAttribute('points', puntos(S.quad)); [].forEach.call(S.caja.querySelectorAll('.esc-esq i'), function (h, i) { h.style.left = S.quad[i][0] * 100 + '%'; h.style.top = S.quad[i][1] * 100 + '%'; }); }
    function atras() { if (S) cierra(true); }
    function cierra(porAtras) {
      if (!S) return; var hecho = S.hecho, sal = S.sal; apaga(); window.removeEventListener('popstate', atras); window.removeEventListener('resize', encaja); d.removeEventListener('visibilitychange', oculta);
      S.caja.remove(); d.documentElement.style.overflow = S.ov; S = null;
      try { if (!porAtras && history.state && history.state.neoEsc) history.back(); } catch (e) {}
      if (hecho) hecho(sal || null);
    }
    function oculta() { if (S && d.hidden && S.modo === 'cam') cierra(); }   // si se sale de la app con la cámara abierta, se suelta la cámara
    function monta(hecho, falla) {
      if (!puesto) { puesto = true; var st = d.createElement('style'); st.textContent = CSS; d.head.appendChild(st); }
      var c = d.createElement('div'); c.className = 'esc'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', 'Escanear documento');
      var svg = '<svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><polygon points=""/></svg>';
      c.innerHTML = '<div class="esc-top"><button type="button" data-e="x" aria-label="Cerrar">✕</button><b>Escanear</b><button type="button" data-e="luz" hidden>Luz</button></div>' +
        '<div class="esc-zona"><div class="esc-cam"><div class="esc-marco"><video playsinline muted autoplay></video>' + svg + '</div><p class="esc-pista"></p></div>' +
        '<div class="esc-rev" hidden><canvas></canvas></div><div class="esc-esq" hidden><div class="esc-marco"><canvas></canvas>' + svg + '<i data-h="0"></i><i data-h="1"></i><i data-h="2"></i><i data-h="3"></i></div></div></div>' +
        '<div class="esc-pie"><div data-p="cam"><button type="button" class="esc-disp" data-e="foto" aria-label="Hacer la foto"></button><div class="esc-modo"><button type="button" data-e="man">Manual</button><button type="button" data-e="auto" class="on">Captura automática</button></div></div>' +
        '<div data-p="rev" hidden><div class="esc-fila"><button type="button" data-e="mej">Mejorar</button><button type="button" data-e="gira">Girar</button><button type="button" data-e="esq">Esquinas</button></div><div class="esc-fila"><button type="button" data-e="otra">Repetir</button><button type="button" data-e="usa" class="esc-b1">Usar</button></div></div>' +
        '<div data-p="esq" hidden><p>Arrastra las esquinas hasta el borde del papel.</p><div class="esc-fila"><button type="button" data-e="otra">Repetir</button><button type="button" data-e="listo" class="esc-b1">Listo</button></div></div></div>';
      S = { caja: c, hecho: hecho, falla: falla, v: c.querySelector('video'), auto: true, mej: true, giro: 0, t0: 0, modo: 'cam', ov: d.documentElement.style.overflow };
      d.documentElement.style.overflow = 'hidden'; d.body.appendChild(c);
      try { history.pushState({ neoEsc: 1 }, ''); } catch (e) {}
      window.addEventListener('popstate', atras); window.addEventListener('resize', encaja); d.addEventListener('visibilitychange', oculta);
      c.addEventListener('click', function (e) {
        var b = e.target.closest('[data-e]'); if (!b || !S) return; var a = b.dataset.e;
        if (a === 'x') cierra();
        else if (a === 'foto') dispara();
        else if (a === 'man' || a === 'auto') { S.auto = a === 'auto'; S.n = 0; $('[data-e=man]').classList.toggle('on', !S.auto); $('[data-e=auto]').classList.toggle('on', S.auto); }
        else if (a === 'luz') { var on = !b.classList.contains('on'); if (S.luz) S.luz.applyConstraints({ advanced: [{ torch: on }] }).then(function () { b.classList.toggle('on', on); }).catch(function () {}); }
        else if (a === 'mej') { S.mej = !S.mej; pinta(); }
        else if (a === 'gira') { S.giro = (S.giro + 1) % 4; pinta(); }
        else if (a === 'esq') esquinas();
        else if (a === 'listo') revela();
        else if (a === 'otra') { if (S.fijo) cierra(); else enciende(); }
        else if (a === 'usa') { S.sal = { mini: sale(S.fin, 420, .74), grande: sale(S.fin, 2200, .85), recortado: true }; cierra(); }
      });
      var zona = c.querySelector('.esc-esq');
      zona.addEventListener('pointerdown', function (e) { var h = e.target.closest('i[data-h]'); if (!h) return; e.preventDefault(); try { h.setPointerCapture(e.pointerId); } catch (x) {} S.arr = +h.dataset.h; });
      zona.addEventListener('pointermove', function (e) { if (!S || S.arr == null) return; var r = zona.querySelector('.esc-marco').getBoundingClientRect(), f = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
        S.quad[S.arr] = [f((e.clientX - r.left) / r.width), f((e.clientY - r.top) / r.height)]; var h = zona.querySelectorAll('i')[S.arr]; h.style.left = S.quad[S.arr][0] * 100 + '%'; h.style.top = S.quad[S.arr][1] * 100 + '%'; zona.querySelector('polygon').setAttribute('points', puntos(S.quad)); });
      ['pointerup', 'pointercancel'].forEach(function (t) { zona.addEventListener(t, function () { if (S) S.arr = null; }); });
    }
    return {
      hay: function () { return !sinCam && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && window.isSecureContext !== false; },
      abre: function (hecho, falla) { if (S) return; monta(hecho, falla); enciende(); },                       // con la cámara en vivo
      deImagen: function (im, hecho) {                                                                            // con una foto ya hecha (cámara del teléfono o galería)
        if (S) return; monta(hecho); S.fijo = true; var k = Math.min(1, 2600 / Math.max(im.width, im.height)), c = d.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext('2d', { willReadFrequently: true }).drawImage(im, 0, 0, c.width, c.height); toma(c); },
      _: { detecta: detecta, plano: plano, mejora: mejora }
    };
  })();
  // LECTOR CON IA (21/12, pedido por Gustavo): el albarán o la factura se le enseña a Gemini (Firebase AI Logic, proyecto neo-contigo, nivel gratuito)
  // y devuelve de quién es, qué es, su fecha y sus líneas de material, también si están escritas a mano. Sin precios: aquí no se apuntan.
  // Si la IA no responde (sin cobertura, cuota agotada), queda lo que lea el script de Drive, que solo entiende letra impresa.
  var IA = (function () {
    var V = '13.5.1', listo = null, MODELOS = ['gemini-3.5-flash-lite', 'gemini-3.5-flash'], TOPE = [15000, 45000];   // el ligero contesta en 3 s (medido el 21/12); el otro tarda hasta 50 s y solo entra si el ligero falla
    var PIDE = 'Eres el administrativo de una empresa de reformas española (NEO DISTRIBUCIONES 2.0 S.L., nombre comercial NEO Contigo). Esta imagen es una factura o un albarán de un proveedor de materiales. Puede estar impreso, escrito a mano o las dos cosas. ' +
      'Devuelve SOLO un JSON con: "proveedor" (nombre de quien EMITE el documento tal como firma, corto y con su forma jurídica sin puntos si la lleva, por ejemplo "Galapagar SL"; sin lemas ni actividad; nunca NEO, que es el cliente; "" si no se ve), "clase" ("Factura" o "Albarán"; si no lo dice y no lleva importes, "Albarán"), ' +
      '"fecha" (AAAA-MM-DD, o "" si no se lee con seguridad), "numero" (número del documento o ""), y "lineas": una por cada material o servicio entregado, con "cantidad" (número; 1 si no la pone), "unidad" (ud, sacos, m2, kg… o "") y "concepto" (el nombre del material RESUMIDO para leerlo de un vistazo: como mucho 4 o 5 palabras, sin códigos, referencias ni medidas repetidas, abreviando lo evidente, en minúsculas con solo la primera letra en mayúscula; por ejemplo "Arena de río", "Retirada saca esc.", "Cemento gris 25 kg"). ' +
      'No incluyas precios, importes, totales, direcciones, teléfonos ni firmas. No inventes: si una línea no se lee, no la pongas.';
    function carga() {
      if (listo) return listo;
      var trae = new Function('u', 'return import(u)');   // así un navegador antiguo no se atraganta con todo el archivo
      listo = Promise.all([trae('https://www.gstatic.com/firebasejs/' + V + '/firebase-app.js'), trae('https://www.gstatic.com/firebasejs/' + V + '/firebase-ai.js')]).then(function (m) {
        var A = m[0], I = m[1], app; try { app = A.getApp('neo-ia'); } catch (e) { app = A.initializeApp(FB, 'neo-ia'); }
        return { I: I, ai: I.getAI(app, { backend: new I.GoogleAIBackend() }) };
      }).catch(function (e) { listo = null; throw e; });
      return listo;
    }
    function pide(x, b64, k) {
      var mod = x.I.getGenerativeModel(x.ai, { model: MODELOS[k], generationConfig: { responseMimeType: 'application/json', temperature: 0 } });
      var lento = new Promise(function (ok, no) { setTimeout(function () { no(new Error('tarda')); }, TOPE[k]); });
      return Promise.race([mod.generateContent([PIDE, { inlineData: { data: b64, mimeType: 'image/jpeg' } }]), lento]).then(function (r) { var t = r.response.text(); JSON.parse(String(t).replace(/^```(?:json)?\s*|\s*```$/g, '')); return t; })
        .catch(function (e) { if (k + 1 < MODELOS.length) return pide(x, b64, k + 1); throw e; });
    }
    function lee(dataUrl) {   // promesa: { proveedor, clase, fecha, numero, lineas: [{ q, u, c }] } o null
      var b64 = String(dataUrl || '').replace(/^data:image\/jpeg;base64,/, ''), corta = new Promise(function (ok) { setTimeout(function () { ok(null); }, 62000); });
      var va = carga().then(function (x) { return pide(x, b64, 0); }).then(function (t) {
        var j = JSON.parse(String(t).replace(/^```(?:json)?\s*|\s*```$/g, ''));
        return { proveedor: String(j.proveedor || '').replace(/\s+/g, ' ').trim().slice(0, 40), clase: /factura/i.test(j.clase || '') ? 'Factura' : 'Albarán', fecha: /^\d{4}-\d{2}-\d{2}$/.test(j.fecha || '') ? j.fecha : '', numero: String(j.numero || '').slice(0, 30),
          lineas: (j.lineas || []).map(function (l) { return { q: +l.cantidad || 1, u: String(l.unidad || '').slice(0, 12), c: String(l.concepto || '').replace(/\s+/g, ' ').trim().slice(0, 80) }; }).filter(function (l) { return l.c.length > 2; }).slice(0, 60) };
      }).catch(function (e) { try { console.warn('IA', e && e.message); } catch (z) {} return null; });
      return Promise.race([va, corta]);
    }
    return { lee: lee };
  })();
  function subeDoc(ob, t) {   // factura o albarán ya escaneado: a la lista y a Drive. Lo leen a la vez la IA (también manuscritos) y el script, que además lo guarda en la carpeta de su proveedor (la crea si no existe)
    var dd = { f: HOY, p: '', k: 'Albarán', s: t.mini, dr: 'sube', u: 'd' + Date.now().toString(36) }; (ob.docs = ob.docs || []).unshift(dd); AB.d = true; repinta();
    var corta = window.AbortController ? new AbortController() : null, reloj = setTimeout(function () { if (corta) corta.abort(); }, 60000);
    var sube = TK().then(function (tk) { return fetch(GAS, { method: 'POST', body: JSON.stringify({ tk: tk, tipo: 'docs', obra: ob.id, auto: 1, proveedor: 'Sin clasificar', clase: 'Albarán', datos: t.grande }), signal: corta ? corta.signal : undefined }); })
      .then(function (q) { return q.json(); }).catch(function () { return null; });
    Promise.all([sube, IA.lee(t.grande)]).then(function (r) {
      var j = r[0] || {}, ia = r[1]; clearTimeout(reloj);
      dd.dr = j.ok ? 'ok' : 'no'; if (j.id) dd.id = j.id; if (j.url) dd.url = j.url; if (j.nombre) dd.dn = j.nombre;
      var ps = j.ok ? uni(j.proveedor) : '', dudoso = !ps || /^sin (identificar|clasificar)$/i.test(ps), nuevoS = j.nuevo;
      dd.p = dudoso ? ((ia && ia.proveedor) || ps || 'Sin clasificar') : ps;                       // manda la carpeta que ya existía; si el script no supo, lo que diga la IA
      if (!dudoso && nuevoS && ia && ia.proveedor) dd.p = ia.proveedor;                            // proveedor nuevo para los dos: el nombre más limpio es el de la IA
      dd.k = ia ? ia.clase : (j.clase ? (uni(j.clase) === 'Factura' ? 'Factura' : 'Albarán') : dd.k);
      if (ia && ia.fecha && ia.fecha <= HOY && ia.fecha >= '2020-01-01') dd.f = ia.fecha;
      if (ia && ia.numero) dd.n = ia.numero;
      var ls = ia && ia.lineas.length ? ia.lineas : (j.lineas || []).map(function (l) { return { q: +l.q || '', u: String(l.u || ''), c: uni(l.c) }; });
      ls.forEach(function (l) { if (!l || !l.c) return; var c = bonito(l.c).slice(0, 80); if (!c) return; if (ob.gastos.some(function (g) { return g.f === dd.f && String(g.c).toLowerCase() === c.toLowerCase(); })) return; ob.gastos.push({ f: dd.f, c: c, q: l.q || '', u: String(l.u || '').slice(0, 12), pu: '', e: null, rev: 1, de: dd.p, du: dd.u }); });
      dd.nl = ls.length; if (ls.length) AB.g = 1;
      if (j.ok && dd.id && (dd.p !== ps || dd.k !== (uni(j.clase) === 'Factura' ? 'Factura' : 'Albarán'))) mueveDoc(ob, dd);   // en Drive, a la carpeta y con el nombre definitivos
      repinta();
    });
  }
  function verDoc(ob, x) {   // el documento, a pantalla completa: primero la miniatura y, en cuanto llega, el original de Drive. Se amplía con dos dedos, se arrastra y el doble toque acerca o aleja
    if (!x) return; var v = d.createElement('div'); v.className = 'emp-visor';
    v.innerHTML = '<button type="button" aria-label="Cerrar">✕</button><div><img alt="" draggable="false" src="' + src(x.s) + '"></div><p>' + esc((x.k === 'Factura' ? 'Factura' : 'Albarán') + (x.p ? ' · ' + x.p : '')) + (x.id ? ' · <span>cargando el original…</span>' : '') + '</p>';
    var caja = v.querySelector('div'), im = v.querySelector('img'), Z = { s: 1, x: 0, y: 0 }, P = {}, d0 = 0, s0 = 1, ult = 0;
    function pon() { var mx = caja.clientWidth * (Z.s - 1) / 2, my = caja.clientHeight * (Z.s - 1) / 2; Z.x = Math.max(-mx, Math.min(mx, Z.x)); Z.y = Math.max(-my, Math.min(my, Z.y)); im.style.transform = 'translate(' + Z.x + 'px,' + Z.y + 'px) scale(' + Z.s + ')'; v.setAttribute('data-zoom', Z.s.toFixed(2)); }
    function dos() { var k = Object.keys(P); return Math.hypot(P[k[0]].x - P[k[1]].x, P[k[0]].y - P[k[1]].y); }
    caja.addEventListener('pointerdown', function (e) { try { caja.setPointerCapture(e.pointerId); } catch (z) {} P[e.pointerId] = { x: e.clientX, y: e.clientY }; var n = Object.keys(P).length;
      if (n === 2) { d0 = dos(); s0 = Z.s; ult = 0; }
      else if (n === 1) { var t = Date.now(); if (t - ult < 320) { if (Z.s > 1.05) { Z.s = 1; Z.x = Z.y = 0; } else { var r = caja.getBoundingClientRect(); Z.s = 3; Z.x = (r.left + r.width / 2 - e.clientX) * 2; Z.y = (r.top + r.height / 2 - e.clientY) * 2; } pon(); ult = 0; } else ult = t; } });
    caja.addEventListener('pointermove', function (e) { var a = P[e.pointerId]; if (!a) return; var n = Object.keys(P).length, dx = e.clientX - a.x, dy = e.clientY - a.y; P[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (n === 2 && d0) { Z.s = Math.max(1, Math.min(6, s0 * dos() / d0)); pon(); } else if (n === 1 && Z.s > 1) { Z.x += dx; Z.y += dy; if (Math.abs(dx) + Math.abs(dy) > 3) ult = 0; pon(); } });
    function suelta(e) { delete P[e.pointerId]; if (Object.keys(P).length < 2) d0 = 0; if (Z.s < 1.03) { Z.s = 1; Z.x = Z.y = 0; pon(); } }
    caja.addEventListener('pointerup', suelta); caja.addEventListener('pointercancel', suelta);
    caja.addEventListener('wheel', function (e) { e.preventDefault(); Z.s = Math.max(1, Math.min(6, Z.s * (e.deltaY < 0 ? 1.15 : .87))); pon(); }, { passive: false });
    v.querySelector('button').addEventListener('click', function () { v.remove(); });
    d.body.appendChild(v);
    if (x.id) TK().then(function (tk) { return fetch(GAS + '?lee=doc&obra=' + encodeURIComponent(ob.id) + '&id=' + encodeURIComponent(x.id) + '&tk=' + encodeURIComponent(tk)); }).then(function (r) { return r.json(); }).then(function (j) { var sp = v.querySelector('span'); if (j.ok && /^data:image\//.test(j.datos || '')) { im.src = j.datos; if (sp) sp.textContent = 'original · amplía con dos dedos'; } else if (sp) sp.textContent = 'copia pequeña'; }).catch(function () { var sp = v.querySelector('span'); if (sp) sp.textContent = 'copia pequeña'; });
  }
  function bonito(c) {   // nombre de material leído de un escaneo: nunca en mayúsculas; minúsculas con la primera en mayúscula, sin espacios de más
    c = String(c || '').replace(/\s+/g, ' ').replace(/^[\s.,;:*\-]+|[\s,;:*\-]+$/g, ''); if (!c) return c;
    var le = c.replace(/[^A-Za-zÀ-ÿ]/g, ''), ma = le.replace(/[^A-ZÀ-Þ]/g, '').length;
    if (le.length && ma / le.length > .5) c = c.toLowerCase();
    return c.charAt(0).toUpperCase() + c.slice(1);
  }
  function uni(t) { t = String(t || ''); try { t = decodeURIComponent(escape(t)); } catch (z) {} return t; }   // el script devuelve los acentos a su manera
  function mueveDoc(ob, x) {   // se ha corregido a mano el proveedor o la clase: el archivo cambia de carpeta y de nombre en Drive
    if (!x || !x.id || !x.p) return;
    TK().then(function (tk) { return fetch(GAS, { method: 'POST', body: JSON.stringify({ tk: tk, tipo: 'docs', obra: ob.id, mueve: x.id, proveedor: x.p, clase: x.k }) }); })
      .then(function (q) { return q.json(); }).then(function (j) { if (j.ok) { if (j.url) x.url = j.url; if (j.nombre) x.dn = j.nombre; guarda(D); } }).catch(function () {});
  }
  function tique(file, hecho) {   // una sola lectura del archivo: { mini, grande, recortado }
    var r = new FileReader(); r.onload = function () { var im = new Image(); im.onload = function () {
      var b = cajaPapel(im) || { x: 0, y: 0, w: im.width, h: im.height }, rec = b.w < im.width - 2 || b.h < im.height - 2;
      function sale(lado, cal) { var k = Math.min(1, lado / Math.max(b.w, b.h)), c = d.createElement('canvas'); c.width = Math.round(b.w * k); c.height = Math.round(b.h * k); c.getContext('2d').drawImage(im, b.x, b.y, b.w, b.h, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', cal); }
      hecho({ mini: sale(420, .72), grande: sale(1700, .82), recortado: rec });
    }; im.onerror = function () { hecho(null); }; im.src = r.result; }; r.onerror = function () { hecho(null); }; r.readAsDataURL(file);
  }
  function aDrive(obraId, grande, g) {
    var corta = window.AbortController ? new AbortController() : null, reloj = setTimeout(function () { if (corta) corta.abort(); }, 45000);
    TK().then(function (tk) { return fetch(GAS, { method: 'POST', body: JSON.stringify({ tk: tk, tipo: 'gastos', obra: obraId, datos: grande }), signal: corta ? corta.signal : undefined }); })
      .then(function (r) { return r.json(); }).then(function (j) { clearTimeout(reloj); g.dr = j.ok ? 'ok' : 'no'; if (j.nombre) g.dn = j.nombre; if (j.id) g.id = j.id; if (j.importe) g.e = j.importe; if (j.comercio) g.c = j.comercio; repinta(); })   // el tique se lee solo: importe y comercio
      .catch(function () { clearTimeout(reloj); g.dr = 'no'; repinta(); });
  }
  var DR = { sube: 'Leyendo el tique… unos segundos', ok: 'En Drive ✓', no: 'No ha subido a Drive' };
  var TELI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 2h3.2l1.6 4.6-2.2 1.7a13 13 0 0 0 6.5 6.5l1.7-2.2L22 14.200v3.200c0 2.500-2 4.600-4.600 4.600C9 22 2 15 2 6.600 2 4 4.100 2 6.600 2Z"/></svg>', WAI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.700 14.900L2 22l5.300-1.300A10 10 0 1 0 12 2Zm-4 6.500h8v1.800H8Zm0 3.600h5.500v1.800H8Z" fill-rule="evenodd"/></svg>', AB = {};
  /* fechas con calendario propio (no el gris del sistema): un botón con la fecha y, al tocarlo, el mes debajo */
  function fbreve(f) { var p = f.split('-'); return +p[2] + ' ' + MESES[+p[1] - 1].slice(0, 3) + ' ' + p[0].slice(2); }   // 4 nov 26
  function fe(attrs, f, vacio) { return '<button type="button" class="emp-fe' + (f ? '' : ' sin') + '" data-fe aria-label="Cambiar la fecha">' + (f ? fbreve(f) : vacio) + '</button><input type="hidden" ' + attrs + ' value="' + (f || '') + '">'; }
  function calendario(bot) {
    var inp = bot.nextElementSibling, caja = bot.closest('li, form'), ya = caja.querySelector('.emp-cal'), mismo = ya && ya._de === bot;
    [].forEach.call(emp.querySelectorAll('.emp-cal'), function (c) { c.parentNode.removeChild(c); }); if (mismo) return;
    var sel = inp.value, base = (sel || HOY).split('-'), an = +base[0], me = +base[1] - 1, c = d.createElement('div'); c.className = 'emp-cal'; c._de = bot;
    function pinta() {
      var uno = new Date(an, me, 1), hueco = (uno.getDay() + 6) % 7, n = new Date(an, me + 1, 0).getDate(), h = '<div class="emp-cal-c"><button type="button" data-mes="-1" aria-label="Mes anterior">‹</button><b>' + MESES[me] + ' ' + an + '</b><button type="button" data-mes="1" aria-label="Mes siguiente">›</button></div><div class="emp-cal-d">';
      'LMXJVSD'.split('').forEach(function (x) { h += '<i>' + x + '</i>'; });
      for (var k = 0; k < hueco; k++) h += '<span></span>';
      for (var dd2 = 1; dd2 <= n; dd2++) { var f = an + '-' + ('0' + (me + 1)).slice(-2) + '-' + ('0' + dd2).slice(-2); h += '<button type="button" data-f="' + f + '" class="' + (f === sel ? 'el' : '') + (f === HOY ? ' hoy' : '') + '">' + dd2 + '</button>'; }
      c.innerHTML = h + '</div>';
    }
    c.addEventListener('click', function (e) {
      e.stopPropagation(); var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.mes) { me += +b.dataset.mes; if (me < 0) { me = 11; an--; } if (me > 11) { me = 0; an++; } pinta(); return; }
      inp.value = b.dataset.f; bot.textContent = fbreve(b.dataset.f); bot.classList.remove('sin'); c.parentNode.removeChild(c);
      inp.dispatchEvent(new Event('change', { bubbles: true }));
    });
    pinta(); caja.appendChild(c);
  }
  var PAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l1 2h4v2H4V5h4l1-2Zm-3 6h12l-1 12H7L6 9Zm4 2v8h1.6v-8H10Zm2.4 0v8H14v-8h-1.600Z"/></svg>';   // papelera: borrar no se parece a recoger un desplegable
  var LAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25Zm17.7-10.2a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83Z"/></svg>';   // lápiz: corregir lo que leyó el escáner
  function matsDe(o, x) {   // los materiales que salieron de un documento escaneado (índices en o.gastos)
    var a = []; (o.gastos || []).forEach(function (g, i) { if ((x.u && g.du === x.u) || (g.du == null && g.de != null && g.de === x.p && g.f === x.f)) a.push(i); }); return a;
  }
  function quita(clave, attr) {   // la papelera no borra de golpe: pregunta en la misma fila
    var c = attr === 'data-quita-t' ? 't:' + clave : clave;
    return AB.conf === c ? '<span class="emp-conf">¿Borrar?<button type="button" data-si="' + c + '">Sí</button><button type="button" data-no>No</button></span>' : '<button type="button" ' + attr + '="' + clave + '" aria-label="Borrar" class="emp-pap">' + PAP + '</button>';
  }
  function txt(que, k, campo, v, eti) { return '<span class="emp-tx emp-xt" contenteditable="plaintext-only" spellcheck="false" data-xt="' + que + ':' + k + ':' + campo + '" aria-label="' + eti + '" data-vacio="' + eti + '">' + esc(v || '') + '</span>'; }
  function ops(que, k, campo, v, lista) { return '<select class="emp-xs" data-x="' + que + ':' + k + ':' + campo + '">' + lista.map(function (x) { return '<option' + (x === v ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select>'; }
  function filaX(que, k, x) {   // foto, incidencia o aviso: fecha, textos y estado se cambian en la propia fila
    var c = que === 'fotos' ? '<img src="' + src(x.s) + '" alt="">' + txt(que, k, 'p', x.p, 'Pie de foto')
      : que === 'inci' ? (x.s ? '<img src="' + src(x.s) + '" alt="">' : '') + '<span class="emp-xc">' + txt(que, k, 't', x.t, 'Qué ha pasado') + txt(que, k, 'x', x.x, 'Explicación') + '<span class="emp-xo">' + ops(que, k, 'e', x.e, ['Abierta', 'Resuelta']) + ops(que, k, 'c', x.c, ['No cambia el presupuesto', 'Cambia el presupuesto: te llamamos']) + '</span></span>'
      : '<span class="emp-xc">' + txt(que, k, 't', x.t, 'Aviso') + '<span class="emp-xo"><small>Lo firma</small>' + txt(que, k, 'q', x.q, 'Quién avisa') + '</span></span>';
    return '<li class="emp-x"><span class="mono">' + fe('data-x="' + que + ':' + k + ':f"', x.f, 'fecha') + '</span><span>' + c + '</span>' + quita(que + ':' + k, 'data-quita') + '</li>';
  }
  function fila(f, t, e, k, que, leyendo) {
    var edita = que === 'gastos' || que === 'huchas', imp = '';
    if (leyendo && leyendo.lee) imp = '<span class="emp-ley">Leyendo…</span>';
    else if (que === 'huchas') imp = '<b class="emp-fijo">' + eur(e) + '</b>';
    else if (edita) imp = '<span class="emp-ie"><input class="emp-imp" data-imp="' + que + ':' + k + '" inputmode="decimal" value="' + (e != null ? ncoma(e) : '') + '" placeholder="Importe" aria-label="Importe" size="6"><i>€</i></span>';
    else if (e != null) imp = '<b>' + eur(e) + '</b>';
    if (que === 'gastos') { var x = leyendo && leyendo.g ? leyendo.g : {}, gk = 'data-g="' + k + ':';
      return '<li class="emp-g"><span class="emp-gd">' + fe(gk + 'f"', f, 'fecha') +
        '' +
        '<input ' + gk + 'q" inputmode="decimal" value="' + (x.q ? ncoma(x.q) : '') + '" placeholder="Cant." aria-label="Cantidad" size="4">' + selUd(gk + 'u"', x.u || '') + '<i>×</i>' +
        '<input ' + gk + 'pu" inputmode="decimal" value="' + (x.pu != null && x.pu !== '' ? ncoma(x.pu) : '') + '" placeholder="Precio ud" aria-label="Precio por unidad" size="6"><i>€</i></span><span>' + t + '</span>' + imp + quita(que + ':' + k, 'data-quita') + '</li>'; }
    if (que === 'huchas') return '<li class="emp-h"><span class="mono emp-fijo">' + (f ? fbreve(f) : '') + '</span><span class="emp-fijo">Hucha ' + (leyendo.h == 2 ? 2 : 1) + '</span>' + imp +   // un cobro apuntado no se cambia (ni fecha, ni hucha, ni importe): se borra y se vuelve a apuntar
       quita(que + ':' + k, 'data-quita') + '</li>';
    return '<li><span class="mono">' + fecha(f) + '</span><span>' + t + '</span>' + imp + quita(que + ':' + k, 'data-quita') + '</li>';
  }
  var UDS = ['ud', 'saca', 'saco', 'palet', 'm', 'm²', 'm³', 'kg', 'l', 'rollo', 'trozo', 'pieza', 'perfil', 'caja', 'viaje', 'hora', 'día'];
  function unidades() { var a = UDS.concat(D.unidades || []); D.obras.forEach(function (o) { o.gastos.forEach(function (g) { if (g.u && a.indexOf(g.u) < 0) a.push(g.u); }); }); return a; }
  function selUd(attr, u) {   // desplegable de unidad: siempre las mismas, y «Otra…» para meter una nueva, que se queda en la lista
    return '<select ' + attr + ' class="emp-ud' + (u ? '' : ' sin') + '" aria-label="Unidad"><option value="">elige</option>' + unidades().map(function (x) { return '<option' + (x === u ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '<option value="+">＋ Otra</option></select>';
  }
  function otraUd(sel) {   // «Otra…»: el desplegable pasa a ser una casilla para escribirla
    var i = d.createElement('input'); i.className = 'emp-ud nueva'; i.placeholder = 'nueva unidad'; i.setAttribute('autocapitalize', 'off'); i.setAttribute('aria-label', 'Nueva unidad'); i.size = 9;
    if (sel.name) i.name = sel.name; if (sel.dataset.g) i.dataset.g = sel.dataset.g; var w = sel.previousElementSibling; if (w && w.classList.contains('sel')) w.parentNode.removeChild(w);   // fuera también el desplegable vestido
    sel.parentNode.replaceChild(i, sel); i.focus();
  }
  // unidades sin repetir: «Sacas», «saca.» o «unidad» son la misma que ya hay; si solo se parece, se pregunta
  var UD_ES = { unidad: 'ud', unidade: 'ud', u: 'ud', und: 'ud', metro: 'm', mt: 'm', mtr: 'm', ml: 'm', m2: 'm²', 'metro cuadrado': 'm²', 'metros cuadrado': 'm²', m3: 'm³', 'metro cubico': 'm³', 'metros cubico': 'm³', kilo: 'kg', kilogramo: 'kg', kgs: 'kg', litro: 'l', lt: 'l', bolsa: 'saco', pza: 'pieza', pz: 'pieza', h: 'hora', hr: 'hora', dia: 'día', jornada: 'día', porte: 'viaje' };
  function llana(t) { t = String(t).toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[.\s]+$/g, '').replace(/\s+/g, ' '); if (t.length > 3) t = t.replace(/(es|s)$/, function (m) { return /[^aeiou]es$/.test(t) && m === 'es' ? '' : m === 's' ? '' : m; }); return t; }
  function lejos(a, b) {   // letras de diferencia (hasta 2)
    if (Math.abs(a.length - b.length) > 1) return 9; var i = 0, j = 0, n = 0;
    while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++n > 1) return 9; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
    return n + (a.length - i) + (b.length - j);
  }
  function parecida(u) {   // { u: la que ya hay, igual: true si es la misma }
    var t = llana(u), lista = unidades(), k;
    if (UD_ES[t]) return { u: UD_ES[t], igual: true };
    for (k = 0; k < lista.length; k++) if (llana(lista[k]) === t) return { u: lista[k], igual: true };
    if (t.length >= 4) for (k = 0; k < lista.length; k++) if (lista[k].length >= 4 && lejos(llana(lista[k]), t) === 1) return { u: lista[k], igual: false };
    return null;
  }
  function dudaUd(inp, p) {   // «Ya hay una parecida»: usar esa o añadir la nueva
    var q = inp.parentNode.querySelector('.emp-udq'); if (q) q.parentNode.removeChild(q);
    q = d.createElement('span'); q.className = 'emp-udq'; q.innerHTML = 'Ya hay «' + esc(p.u) + '», parecida.<button type="button" data-udusa="' + esc(p.u) + '">Usar «' + esc(p.u) + '»</button><button type="button" data-udnueva>Añadir «' + esc(inp.value.trim()) + '»</button>';
    inp.parentNode.insertBefore(q, inp.nextSibling);
  }
  function resuelveUd(inp) {   // devuelve la unidad buena, o null si hay que preguntar antes
    var val = inp.value.trim(), p = val ? parecida(val) : null;
    if (p && p.igual) { inp.value = p.u; return p.u; }
    if (p && inp.dataset.ya !== val) { dudaUd(inp, p); return null; }
    return val;
  }
  function apuntaUd(u) { if (u && unidades().indexOf(u) < 0) (D.unidades = D.unidades || []).push(u); }
  function det(k, tit, dato, cuerpo) { return '<details class="emp-d" data-k="' + k + '"' + (AB[k] ? ' open' : '') + '><summary><span>' + tit + '</span><b>' + dato + '</b><i></i></summary><div class="emp-dc">' + cuerpo + '</div></details>'; }
  function dias(o) {   // de la fecha de inicio a hoy, sin domingos, más los días añadidos a mano (los que vienen, o un domingo). El más reciente, arriba
    var a = [iso()];
    if (o.inicio) { var p = o.inicio.split('-'), x = new Date(+p[0], +p[1] - 1, +p[2]), fin = new Date(); a = [];
      do { if (x.getDay()) a.push(iso(x)); x.setDate(x.getDate() + 1); } while (x <= fin && a.length < 400); }
    var sd = o.sindias || []; a = a.filter(function (f) { return sd.indexOf(f) < 0; });   // los días quitados a mano no vuelven solos
    Object.keys(o.personal).concat(o.masdias || []).forEach(function (f) { if (a.indexOf(f) < 0) a.push(f); });
    return a.sort().reverse();
  }
  function sigue(o) {   // el próximo día de trabajo que aún no está en la lista
    var ya = dias(o), x = new Date(); x.setHours(12);
    do { x.setDate(x.getDate() + 1); } while ((!x.getDay() || x.getDay() === 6 || ya.indexOf(iso(x)) >= 0));
    return iso(x);
  }
  function obra(id) {
    var o = D.obras.filter(function (x) { return x.id === id; })[0]; if (!o) return lista(); abierta = id; alDia();
    var g = suma(o.gastos, function (x) { return x.e || 0; }), h1 = suma(o.huchas, function (x) { return x.h === 1 ? x.e : 0; }), h2 = suma(o.huchas, function (x) { return x.h === 2 ? x.e : 0; });
    var tel = (o.tel || '').replace(/\D/g, ''), dd = dias(o), gente = {};
    dd.forEach(function (f) { sinJefe(o.personal[f]).forEach(function (n) { gente[n] = 1; }); });
    var cuantos = Object.keys(gente).length;
    var jornadas = 0, dtrab = 0; dd.forEach(function (f) { var n = sinJefe(o.personal[f]).length; if (n) { jornadas += n; dtrab++; } });   // media de personas por día trabajado (los días sin nadie no cuentan)
    var cGastos = '<p class="emp-dos emp-fsube"><button type="button" class="emp-b" data-form="fg" aria-expanded="' + !!AB.fg + '">Apuntar material</button></p>' +
      '<form class="emp-f emp-rap" data-mas="gastos"' + (AB.fg ? '' : ' hidden') + '><label class="ancho">Concepto<input name="c" enterkeyhint="next"></label><label>Cantidad<input name="q" inputmode="decimal" placeholder="1" enterkeyhint="next"></label><label>Unidad' + selUd('name="u"', '') + '</label><label>Precio ud<input name="pu" inputmode="decimal" placeholder="0,00" enterkeyhint="next"></label><label>Total<input name="e" inputmode="decimal" placeholder="se calcula solo" enterkeyhint="done"></label><button class="btn" type="submit">Añadir</button></form>' +
      '<ul class="emp-l">' + o.gastos.map(function (x, k) { return [x, k]; }).sort(function (a, b) { var fa = a[0].f || '', fb = b[0].f || ''; return fa === fb ? b[1] - a[1] : fa < fb ? 1 : -1; }).map(function (a) {   // lo último, arriba; sin fecha, al final
         var x = a[0]; return fila(x.f, (x.s ? '<img src="' + src(x.s) + '" alt="">' : '') + '<span class="emp-cc"><span class="emp-tx emp-gc" contenteditable="plaintext-only" spellcheck="false" data-edt="' + a[1] + '" aria-label="Concepto">' + esc(x.c) + '</span>' + (x.dr ? '<small class="emp-dr ' + x.dr + '">' + DR[x.dr] + (x.dr === 'ok' && x.e == null ? ' · importe sin leer' + (x.id ? ' <button type="button" class="emp-relee" data-lee="' + a[1] + '">Leer otra vez</button>' : '') : '') + '</small>' : '') + (x.rev ? '<small class="emp-rev">Leído de ' + esc(x.de || 'factura') + ' · <button type="button" class="emp-relee" data-revok="' + a[1] + '">Está bien</button></small>' : '') + '</span>', x.e, a[1], 'gastos', { g: x, lee: x.dr === 'sube' && x.e == null }); }).join('') + '</ul>';
    var todos = GENTE.concat(Object.keys(gente).concat(o.otros || []).filter(function (n, k, a) { return n !== JEFE && GENTE.indexOf(n) < 0 && a.indexOf(n) === k; }));   // el equipo, más quien haya venido alguna vez de fuera
    var cPers = dd.map(function (f) {
      var hay = sinJefe(o.personal[f]), k = 'd:' + f, sab = new Date(f + 'T12:00').getDay() === 6, nin = !hay.length && (!!o.personal[f] || sab);   // «Ninguno»: apuntado así, o sábado sin apuntar (no se trabaja)
      return '<details class="emp-dia" data-k="' + k + '"' + (AB[k] ? ' open' : '') + '><summary><span>' + fcorta(f) + '</span><b' + (hay.length ? '' : ' class="nadie"') + '>' + (hay.length ? esc(hay.join(', ')) : nin ? 'Ninguno' : 'Sin apuntar') + '</b><i></i></summary><p class="emp-qd">' + '<small>Quitar este día</small>' + quita('dia:' + f, 'data-quita') + '</p><ul class="sel-l" role="listbox" aria-multiselectable="true">' +
        '<li role="option" tabindex="0" data-dia="' + f + '" data-n="" aria-selected="' + nin + '">Ninguno</li>' +
        todos.map(function (n) { return '<li role="option" tabindex="0" data-dia="' + f + '" data-n="' + esc(n) + '" aria-selected="' + (hay.indexOf(n) >= 0) + '">' + esc(n) + '</li>'; }).join('') + '</ul>' +
        '<form class="emp-f emp-nt" data-mas="otro" data-f="' + f + '"><label>Otra persona<input name="t" placeholder="Nombre" autocapitalize="words" enterkeyhint="done"></label><button class="btn" type="submit">Añadir</button></form></details>';
    }).join('');
    cPers = '<form class="emp-fila emp-masdia" data-mas="dia"><span class="mono">Otro día</span>' + fe('name="f"', sigue(o), 'fecha') + '<button class="btn" type="submit">Añadir</button></form>' + cPers;
    var cDin = '<dl class="emp-tot"><div><dt>Hucha 1</dt><dd>' + eur(h1, 1) + '</dd></div><div><dt>Hucha 2</dt><dd>' + eur(h2, 1) + '</dd></div><div><dt>Por cobrar</dt><dd>' + eur(Math.max(0, (o.presupuesto || 0) - h1 - h2), 1) + '</dd></div></dl>' +
      '<ul class="emp-l">' + o.huchas.map(function (x, k) { return fila(x.f, 'Hucha ' + x.h, x.e, k, 'huchas', { h: x.h }); }).join('') + '</ul>' +
      '<form class="emp-fila" data-mas="huchas"><span class="mono">' + fecha(HOY) + '</span><select name="h" aria-label="Hucha"><option value="1">Hucha 1</option><option value="2">Hucha 2</option></select><input name="e" inputmode="decimal" placeholder="0,00" aria-label="Importe" enterkeyhint="done"><button class="btn" type="submit">Guardar</button></form>';
    var cPar = o.partidas.map(function (p, k) {
      var ts = p[2] || [], hechas = ts.filter(function (t) { return t[1] >= 1; }).length, medias = ts.filter(function (t) { return t[1] > 0 && t[1] < 1; }).length, kk = 'q:' + k, totp = suma(ts, peso) || 1;
      return '<details class="emp-dia emp-par" data-k="' + kk + '"' + (AB[kk] ? ' open' : '') + '><summary><span class="emp-tx" spellcheck="false"' + (o.real ? '' : ' data-cnn="' + k + '"' + (AB[kk] ? ' contenteditable="plaintext-only"' : '')) + '>' + esc(p[0]) + '</span><b' + (p[1] >= 100 ? ' class="hecha"' : p[1] ? '' : ' class="nadie"') + '>' + p[1] + ' %</b><i></i></summary>' +
        '<ul class="sel-l" role="listbox" aria-multiselectable="true">' + ts.map(function (t, j) { return '<li role="option" tabindex="0" data-tarea="' + k + ':' + j + '" aria-selected="' + (t[1] >= 1) + '"' + ' style="--pc:' + Math.round((+t[1] || 0) * 100) + '%"><span class="emp-tx"' + (o.real ? '' : ' contenteditable="plaintext-only" spellcheck="false" data-tn="' + k + ':' + j + '"') + ' aria-label="Nombre de la partida">' + esc(t[0]) + '</span>' + (o.real ? '<b class="emp-parte emp-fijo">' + eur(peso(t)) + '</b>' : '<b class="emp-parte">' + Math.round(peso(t) / totp * 100) + ' %</b>' + quita(k + ':' + j, 'data-quita-t')) +
          '<label class="emp-pcl emp-pcb"><input type="range" min="0" max="100" step="5" style="--n:' + Math.round((+t[1] || 0) * 20) / 20 + '" value="' + Math.round((+t[1] || 0) * 20) * 5 + '" data-pc="' + k + ':' + j + '" aria-label="Porcentaje hecho de ' + esc(t[0]) + '"><b>' + Math.round((+t[1] || 0) * 100) + ' %</b></label></li>'; }).join('') + '</ul>' +   // sin barra «Cuánto pesa»: el peso saldrá de la hoja de Google, como en Casa Gustavo
        (o.real ? '' : '<form class="emp-f emp-nt" data-mas="tarea" data-p="' + k + '"><label>Añadir a esta partida<input name="t" placeholder="Qué más hay que hacer" enterkeyhint="done"></label><button class="btn" type="submit">Añadir</button><span class="emp-bc">' + (AB.conf === 'partidas:' + k ? '' : '<small>Borrar capítulo</small>') + quita('partidas:' + k, 'data-quita') + '</span></form>') +
        '</details>';
    }).join('');
    var cCli = '<ul class="cli-fases emp-res">' + o.partidas.map(function (p) { return '<li class="' + (p[1] >= 100 ? 'hecha' : p[1] ? 'curso' : '') + '"><div><span>' + esc(p[0]) + '</span><b>' + p[1] + ' %</b></div><div class="barra-total"><i style="width:' + p[1] + '%"></i></div></li>'; }).join('') + '</ul><p class="emp-pn">El avance sale de lo que marques en Partidas.</p>' +
      '<p class="eti mono">Fotos</p><ul class="emp-l fotos">' + o.fotos.map(function (x, k) { return filaX('fotos', k, x); }).join('') + '</ul>' +
      '<form class="emp-f" data-mas="fotos"><label class="sube"><input type="file" name="s" accept="image/*"><span>Foto de la obra</span></label><label>Pie de foto<input name="p" placeholder="Qué se ve"></label><button class="btn" type="submit">Subir foto</button></form>' +
      '<p class="eti mono">Incidencias</p><ul class="emp-l">' + o.inci.map(function (x, k) { return filaX('inci', k, x); }).join('') + '</ul>' +
      '<form class="emp-f" data-mas="inci"><label>Qué ha pasado<input name="t" placeholder="Título"></label><label>Explicación<input name="x" placeholder="Qué hacemos"></label><label>Estado<select name="e"><option>Abierta</option><option>Resuelta</option></select></label><label>Presupuesto<select name="c"><option>No cambia el presupuesto</option><option>Cambia el presupuesto: te llamamos</option></select></label><label class="sube"><input type="file" name="s" accept="image/*"><span>Foto</span></label><button class="btn" type="submit">Añadir incidencia</button></form>' +
      '<p class="eti mono">Avisos relevantes</p><ul class="emp-l">' + o.avisos.map(function (x, k) { return filaX('avisos', k, x); }).join('') + '</ul>' +
      '<form class="emp-f" data-mas="avisos"><label>Aviso al cliente<input name="t" placeholder="Lo que quieres contarle"></label><button class="btn" type="submit">Enviar aviso</button></form>';
    var dcs = o.docs || [], provs = dcs.map(function (x) { return x.p; }).filter(function (x, k, a) { return x && a.indexOf(x) === k; }).sort();
    var cDoc = '<form class="emp-f emp-docf" data-docf><label class="emp-b emp-docb"><input type="file" accept="image/*" capture="environment" data-docscan>Escanear factura o albarán</label><p class="cli-nota" data-aviso hidden></p></form>' +   // 21/12: sin preguntar nada antes; de quién es y qué es se lee del propio documento
      (dcs.length ? '' : '<p class="emp-pn">Escanea y listo: la app lee de quién es, lo guarda en Drive en la carpeta de ese proveedor y apunta sus materiales.</p>') +
      '<ul class="emp-l">' + dcs.map(function (x, k) { return [x, k]; }).sort(function (a, b) { var fa = a[0].f || '', fb = b[0].f || ''; return fa === fb ? b[1] - a[1] : fa < fb ? 1 : -1; }).map(function (a) { var x = a[0], k = a[1], ms = matsDe(o, x);
        return '<li class="emp-x"><span class="mono">' + fe('data-x="docs:' + k + ':f"', x.f, 'fecha') + '</span><span>' + (x.s ? '<img src="' + src(x.s) + '" alt="Ver el documento" data-docver="' + k + '">' : '') + '<span class="emp-xc">' + txt('docs', k, 'p', x.p, 'Proveedor') + '<span class="emp-xo">' + '<select class="emp-xs" data-x="docs:' + k + ':k"><option value="Factura"' + (x.k === 'Factura' ? ' selected' : '') + '>Fact</option><option value="Albarán"' + (x.k !== 'Factura' ? ' selected' : '') + '>Alb</option></select>' + '<small class="emp-dr ' + (x.dr || '') + '">' + ({ sube: 'Leyendo y subiendo…', ok: 'En Drive ✓', no: 'No ha subido a Drive' }[x.dr] || '') + (x.dr !== 'sube' ? ' · ' + ms.length + ' mat' : '') + '</small></span></span></span><span class="emp-acc"><button type="button" class="emp-pap emp-lap" data-edm="' + k + '" aria-label="Corregir los materiales leídos" aria-expanded="' + (AB.ed === k) + '">' + LAP + '</button>' + quita('docs:' + k, 'data-quita') + '</span></li>' +
          (AB.ed !== k ? '' : '<li class="emp-edm"><b>Materiales de este documento</b><small>Toca un texto para corregirlo. La papelera quita el material que sobra.</small>' +
            (ms.length ? ms.map(function (i) { var g = o.gastos[i]; return '<div class="emp-edf">' + txt('gastos', i, 'q', g.q === '' || g.q == null ? '' : String(g.q).replace('.', ','), 'Cant.') + txt('gastos', i, 'u', g.u, 'ud') + txt('gastos', i, 'c', g.c, 'Material') + quita('gastos:' + i, 'data-quita') + '</div>'; }).join('') : '<p class="emp-pn">Ninguno apuntado.</p>') +
            '<form class="emp-f emp-edn" data-mas="matdoc" data-k="' + k + '"><input name="q" inputmode="decimal" placeholder="Cant." aria-label="Cantidad"><input name="c" placeholder="Añadir un material que falta" aria-label="Material" enterkeyhint="done"><button class="btn" type="submit">Añadir</button></form></li>'); }).join('') + '</ul>';   // sin enlace «Ver» a Drive (pedía cuenta de Google): el documento se ve tocando su imagen
    var dz = o.diario || {}, fdd = Object.keys(dz).filter(function (f) { return dz[f].f && dz[f].f.length; }).sort().reverse(), nfo = suma(fdd, function (f) { return dz[f].f.length; });
    var cFot = '<p class="emp-dos emp-fsube"><label class="emp-b"><input type="file" accept="image/*" multiple data-fotosdia>Subir fotos de hoy</label></p>' +
      (fdd.length ? '' : '<p class="emp-pn">Aquí se guardan las fotos del día a día de la obra, ordenadas por fecha.</p>') +
      fdd.map(function (f) { var x = dz[f], k = 'f:' + f, n = x.f.length;
        return '<details class="emp-dia emp-fd" data-k="' + k + '"' + (AB[k] ? ' open' : '') + '><summary><span>' + fcorta(f) + '</span><b>' + (x.t ? esc(x.t) + ' · ' : '') + n + (n === 1 ? ' foto' : ' fotos') + '</b><i></i></summary>' +
          '<input class="emp-ed emp-ftit" data-ftit="' + f + '" value="' + esc(x.t || '') + '" maxlength="60" placeholder="De qué son: muro norte, solera…" aria-label="De qué son las fotos" enterkeyhint="done">' +
          '<div class="emp-fg">' + x.f.map(function (ft, j) { return '<figure><img src="' + src(ft.s) + '" alt="" loading="lazy" data-amplia>' + (ft.q ? '<figcaption>' + esc(ft.q) + '</figcaption>' : '') + quita('fd:' + f + ':' + j, 'data-quita') + '</figure>'; }).join('') + '</div></details>'; }).join('');
    franja('‹ Obras', true);
    emp.innerHTML = '<p class="emp-nav"><a class="emp-b" href="../clientes/?obra=' + o.id + '" target="_blank" rel="noopener">Ver como cliente</a></p>' +
      '<h2 class="emp-t"><input class="emp-tn" data-fi="nombre" value="' + esc(o.nombre) + '" aria-label="Nombre de la obra"><em class="emp-av" title="Avance de la obra">' + avance(o) + ' %</em></h2>' +
      '<ul class="emp-ficha"><li class="quien"><span>' + esc(o.trato || 'Cliente') + '</span><input class="emp-ed fi emp-cl" data-fi="cliente" value="' + esc(o.cliente) + '" aria-label="Nombre del cliente"><input class="emp-num" data-fi="tel" type="tel" inputmode="tel" value="' + esc(o.tel || '') + '" placeholder="Teléfono" aria-label="Teléfono" size="11">' + (tel ? '<a class="emp-ic" href="tel:+34' + tel + '" aria-label="Llamar">' + TELI + '</a><a class="emp-ic" href="https://wa.me/34' + tel + '?text=' + encodeURIComponent('¡Buenos días, ' + o.cliente + '!\n') + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + WAI + '</a>' : '') + '</li>' +
      '<li><span>Obra</span><input class="emp-ed fi" data-fi="tipo" value="' + esc(o.tipo || '') + '" placeholder="Por completar: qué obra es" aria-label="Obra"></li>' +
      '<li><span>Lugar</span><input class="emp-ed fi" data-fi="lugar" value="' + esc(o.lugar || '') + '" placeholder="Por completar: dónde" aria-label="Lugar"></li>' +
      '<li class="dosc"><div><span>Inicio</span>' + (o.inicio ? '<b class="emp-fe emp-fijo">' + fbreve(o.inicio) + '</b>' : fe('data-fi="inicio"', o.inicio, 'Por completar')) + '</div>' +   // una vez puestos, el inicio y el presupuesto no se tocan desde la app
      '<div><span>Presupuesto</span>' + (o.presupuesto ? '<b class="emp-ed fi emp-fijo emp-pfijo">' + eur(o.presupuesto) + '</b>' : '<span class="emp-ie"><input class="emp-ed fi" data-fi="presupuesto" inputmode="decimal" value="" placeholder="Por completar" aria-label="Presupuesto acordado"><i>€</i></span>') + '</div></li></ul>' +
      det('h', 'Dinero recibido', eur(h1 + h2), cDin) +
      det('q', 'Partidas', o.partidas.length + (o.partidas.length === 1 ? ' capítulo' : ' capítulos'), cajaSync(o) + cPar + (o.real ? '' : '<form class="emp-f emp-nt emp-np" data-mas="partida"><label>Añadir partida<input name="t" placeholder="Nombre del capítulo: Demolición, Fontanería…" enterkeyhint="done"></label><button class="btn" type="submit">Añadir</button></form>')) +   // obra real: las partidas son el contrato; desde la app no se añade ninguna
      det('g', 'Materiales', g ? eur(g) : o.gastos.length + (o.gastos.length === 1 ? ' apunte' : ' apuntes'), cGastos) +
      det('d', 'Facturas y albaranes', dcs.length + (dcs.length === 1 ? ' ud.' : ' uds.'), cDoc) +
      det('p', 'Personal', (dtrab ? String(Math.round(jornadas / dtrab * 10) / 10).replace('.', ',') : '0') + ' p/día · ' + dtrab + (dtrab === 1 ? ' día' : ' días'), cPers) +
      det('f', 'Fotos de obra', nfo + (nfo === 1 ? ' foto' : ' fotos') + (fdd.length ? ' · ' + fdd.length + (fdd.length === 1 ? ' día' : ' días') : ''), cFot) +
      det('c', 'Lo que ve el cliente', avance(o) + ' %', cCli).replace('class="emp-d"', 'class="emp-d cli"');
  }
  function repinta() { guarda(D); abierta ? obra(abierta) : lista(); toca(); }
  // SINCRONIZACIÓN con la hoja «Casa Gustavo Números» (20/12; antes EXTREM7 MONEY): el % hecho de cada partida de Casa Gustavo viaja en los dos sentidos por el script de Google.
  // Cada partida lleva el código de su fila de la hoja (t[3]) y o.sh guarda lo último en que app y hoja coincidían:
  // si desde entonces cambió la app, sube; si cambió la hoja, baja; si cambiaron las dos, manda la app. La primera vez, si no coinciden, se pregunta cuál manda.
  var SY = { en: 0, t: 0, txt: '', dif: null, reloj: 0 };
  function pc100(x) { return Math.round((+x || 0) * 100); }
  function laReal() { return D.obras.filter(function (o) { return o.id === 'gustavo' && o.real; })[0]; }
  function tareas(o, f) { o.partidas.forEach(function (p) { (p[2] || []).forEach(function (t) { f(t, p); }); }); }
  // 20/12: la hoja de números es «Casa Gustavo Números» (cuenta NEO) y la lee su propio script, también de la cuenta NEO. Los tiques siguen de momento por GAS.
  var GAS_HOJA = 'https://script.google.com/macros/s/AKfycbyFaoc93znxgTEaiG9G5zVHDb7zYga9LZnqjXT3wDm_q9KAUZkBOqxoLnE75VB4B4UNFw/exec';
  function pideHoja(pon) {
    return TK().then(function (tk) { return fetch(GAS_HOJA + '?lee=avance&tk=' + encodeURIComponent(tk) + (pon ? '&pon=' + encodeURIComponent(pon) : '') + '&_=' + Date.now()); }).then(function (r) { return r.json(); }).then(function (j) { if (!j || !j.ok || !j.partidas) throw 0; return j; });
  }
  function enlaza(o, filas) {   // pone a cada partida de la app el código de su fila: por nombre (largo o resumido) y, si se renombró, por importe
    var usado = {}, porNombre = {};
    tareas(o, function (t) { if (t[3]) usado[t[3]] = 1; });
    filas.forEach(function (f) { if (usado[f[0]]) return; if (!porNombre[f[1]]) porNombre[f[1]] = f; var c = NC.t[f[1]]; if (c && !porNombre[c]) porNombre[c] = f; });
    tareas(o, function (t) { var f = porNombre[t[0]]; if (!t[3] && f && !usado[f[0]]) { t[3] = f[0]; usado[f[0]] = 1; } });
    tareas(o, function (t, p) {
      if (t[3] || !(t[2] > 0)) return;
      var cap = {}; p[2].forEach(function (u) { if (u[3]) cap[u[3].split('.')[0]] = 1; });
      var c = filas.filter(function (f) { return !usado[f[0]] && Math.abs(f[3] - t[2]) < 0.005; });
      if (c.length > 1) c = c.filter(function (f) { return cap[f[0].split('.')[0]]; });
      if (c.length === 1) { t[3] = c[0][0]; usado[c[0][0]] = 1; }
    });
  }
  function pendiente(o) { var hay = false; if (o && o.sh) tareas(o, function (t) { if (t[3] && t[3] in o.sh && pc100(t[1]) !== o.sh[t[3]]) hay = true; }); return hay; }
  function toca() { var o = laReal(); if (!o || !pendiente(o)) return; clearTimeout(SY.reloj); SY.reloj = setTimeout(sincroniza, 1200); }
  function alDia() { if (laReal() && Date.now() - SY.t > 55000) sincroniza(); }
  function dice(t) { SY.txt = t; var b = emp.querySelector('[data-sync]'); if (b) b.textContent = t; }
  function escribiendo() { var a = d.activeElement; return !!(a && emp.contains(a) && (a.tagName === 'INPUT' || a.tagName === 'SELECT' || a.isContentEditable)); }
  function pintaTrasSync() { if (escribiendo()) { setTimeout(pintaTrasSync, 1500); return; } var y = window.scrollY; abierta ? obra(abierta) : lista(); window.scrollTo(0, y); }
  function sincroniza(manda) {
    var o = laReal(); if (!o || SY.en || !dentro()) return;
    SY.en = 1; SY.t = Date.now(); dice('Sincronizando con la hoja…');
    var pinta = false;
    pideHoja().then(function (j) {
      o = laReal(); if (!o) return;
      enlaza(o, j.partidas);
      var hoja = {}, primera = !o.sh, base = o.sh || {}, sube = [], baja = [], dif = [];
      j.partidas.forEach(function (f) { if (!(f[0] in hoja)) hoja[f[0]] = pc100(f[2]); });
      tareas(o, function (t, p) {
        var c = t[3]; if (!c || !(c in hoja)) return;
        var a = pc100(t[1]), h = hoja[c];
        if (a === h) { base[c] = a; return; }
        if (primera && manda !== 'app' && manda !== 'hoja') { dif.push([t[0], a, h]); return; }
        if (primera ? manda === 'app' : a !== base[c]) sube.push([c, a]); else baja.push([t, h, c, p]);
      });
      if (dif.length) { guarda(D); SY.dif = dif; pinta = true; dice('La app y la hoja no coinciden: elige cuál manda.'); return; }
      if (SY.dif) { SY.dif = null; pinta = true; }
      baja.forEach(function (x) { x[0][1] = x[1] / 100; base[x[2]] = x[1]; recalcula(x[3]); });
      if (baja.length) pinta = true;
      o.sh = base; guarda(D);
      var cola = Promise.resolve(), n = 0;
      for (var i = 0; i < sube.length; i += 80) (function (trozo) {
        cola = cola.then(function () { return pideHoja(trozo.map(function (x) { return x[0] + ':' + x[1]; }).join(',')); }).then(function (j2) {
          var q = {}; j2.partidas.forEach(function (f) { if (!(f[0] in q)) q[f[0]] = pc100(f[2]); });
          trozo.forEach(function (x) { if (q[x[0]] === x[1]) { base[x[0]] = x[1]; n++; } });
          guarda(D); if (j2.hora) j.hora = j2.hora;
        });
      })(sube.slice(i, i + 80));
      return cola.then(function () {
        if (n < sube.length) throw 0;
        dice('Hoja Casa Gustavo Números · al día ' + (j.hora || '') + (n ? ' · ' + n + (n === 1 ? ' subida' : ' subidas') : '') + (baja.length ? ' · ' + baja.length + (baja.length === 1 ? ' bajada' : ' bajadas') : ''));
      });
    }).catch(function () { dice('Sin conexión con la hoja · toca para reintentar'); }).then(function () {
      SY.en = 0; if (pinta) pintaTrasSync(); var o2 = laReal(); if (o2 && pendiente(o2) && !/Sin conexión/.test(SY.txt)) toca();
    });
  }
  function cajaSync(o) {
    if (o.id !== 'gustavo' || !o.real) return '';
    return (SY.dif ? '<div class="emp-sy"><p><b>La app y la hoja Casa Gustavo Números no coinciden en ' + SY.dif.length + (SY.dif.length === 1 ? ' partida' : ' partidas') + '.</b> Elige cuál manda; después se sincronizan solas.</p><ul>' +
      SY.dif.map(function (x) { return '<li><span>' + esc(x[0]) + '</span><b>app ' + x[1] + ' %</b><b>hoja ' + x[2] + ' %</b></li>'; }).join('') +
      '</ul><p class="emp-dos"><button type="button" class="emp-b" data-manda="app">Manda la app</button><button type="button" class="emp-b" data-manda="hoja">Manda la hoja</button></p></div>' : '') +
      '<button type="button" class="emp-sync" data-sync>' + esc(SY.txt || 'Sincronizar con Casa Gustavo Números') + '</button>';
  }
  emp.addEventListener('click', function (e) {
    var m = e.target.closest('[data-manda]'), s = e.target.closest('[data-sync]');
    if (m) sincroniza(m.getAttribute('data-manda')); else if (s) sincroniza();
  });
  setInterval(function () { if (!d.hidden && dentro()) alDia(); }, 20000);
  d.addEventListener('visibilitychange', function () { if (!d.hidden && dentro()) { SY.t = 0; alDia(); } });
  function num(t) {   // 69,03 · 69.03 (teclado con punto) · 1.500 · 1.500,50
    t = String(t).replace(/[\s€]/g, '');
    if (t.indexOf(',') > -1) t = t.replace(/\./g, '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
    return parseFloat(t) || 0;
  }
  function ncoma(n) { n = Math.round((n || 0) * 100) / 100; var t = n.toFixed(n % 1 ? 2 : 0).split('.'); t[0] = t[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.'); return t.join(','); }   // 72.088 · 69.182,10
  function miles(t) {   // lo que se va tecleando: el punto de los miles se pone solo; la coma abre los decimales
    var i = t.indexOf(','), ent = (i < 0 ? t : t.slice(0, i)).replace(/\D/g, '').replace(/^0+(?=\d)/, ''), dec = i < 0 ? null : t.slice(i + 1).replace(/\D/g, '').slice(0, 2);
    return ent.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (dec == null ? '' : ',' + dec);
  }
  emp.addEventListener('input', function (e) {   // importes: se formatean mientras se escribe
    var c = e.target; if (c.type === 'range' && c.dataset.pc != null) { c.nextElementSibling.textContent = c.value + ' %'; c.style.setProperty('--n', c.value / 100); return; }   // la barra del % enseña el número mientras se mueve
    if (!c.matches || !c.matches('input[inputmode=decimal]')) return;
    var antes = c.value, pos = c.selectionStart == null ? antes.length : c.selectionStart;
    if (e.data === '.' && antes[pos - 1] === '.') antes = antes.slice(0, pos - 1) + ',' + antes.slice(pos);   // punto recién tecleado (teclado sin coma) = coma decimal
    var dig = antes.slice(0, pos).replace(/[^\d,]/g, '').length, v = miles(antes);
    if (v === c.value) return; c.value = v;
    var k = 0, n = 0; while (k < v.length && n < dig) { if (/[\d,]/.test(v[k])) n++; k++; }
    try { c.setSelectionRange(k, k); } catch (x) {}
  });
  emp.addEventListener('click', function (e) {
    var am = e.target.closest('[data-amplia]'); if (am) { am.parentNode.classList.toggle('gr'); return; }   // tocar una foto de obra la agranda
    if (e.target.closest('[data-olvido]')) recupera(); else if (e.target.closest('[data-vuelve-entra]')) entra();
  });
  emp.addEventListener('submit', function (e) {
    e.preventDefault(); var f = e.target, v = function (x) { return f.elements[x] ? (f.elements[x].value || '').trim() : ''; };
    if (f.hasAttribute('data-entra')) {
      var av2 = f.querySelector('[data-aviso]'), bt = f.querySelector('button');
      entraVieja(v('correo').toLowerCase(), v('clave'), function (espera) { av2.hidden = false; bt.disabled = !!espera; av2.innerHTML = espera ? 'Comprobando…' : '<b>No coincide.</b> Revisa el correo y la clave.'; });
      return;
    }
    if (f.hasAttribute('data-recupera')) {   // misma respuesta exista o no la cuenta (no se dice quién tiene usuario)
      var ar = f.querySelector('[data-aviso]'); ar.hidden = false;
      ar.innerHTML = '<b>Hecho.</b> Si ese correo es de NEO, te hemos enviado un enlace a tu correo de recuperación. Caduca en 30 minutos.<br><small>Prueba: todavía no se envía ningún correo.</small>';
      return;
    }
    if (f.hasAttribute('data-cuenta')) {
      var cr = v('rec'), an = f.querySelector('[data-aviso]'); D.rec = D.rec || {};
      if (cr) D.rec[correoDe()] = cr; else delete D.rec[correoDe()];
      guarda(D); an.hidden = false; an.innerHTML = cr ? '<b>Guardado.</b> Si olvidas la clave, el enlace irá a ' + esc(cr) + '.' : '<b>Guardado.</b> Si olvidas la clave, el enlace irá al correo general de NEO.';
      return;
    }
    var que = f.getAttribute('data-mas'), o = D.obras.filter(function (x) { return x.id === abierta; })[0], file = f.elements.s && f.elements.s.files[0];
    function mete(s) {
      if (que === 'gastos') { var gq = num(v('q')), gp = num(v('pu')), ge = num(v('e')) || Math.round(gq * gp * 100) / 100; if (!v('c') || !ge) { f.elements[v('c') ? (gq ? 'pu' : 'e') : 'c'].focus(); return; } if (gq && !gp) gp = Math.round(ge / gq * 100) / 100; var gu = v('u') === '+' ? '' : v('u'), ui = f.querySelector('input.emp-ud'); if (ui) { gu = resuelveUd(ui); if (gu == null) return; } apuntaUd(gu); o.gastos.push({ f: HOY, c: v('c'), q: gq || '', u: gu, pu: gp || '', e: ge, s: s }); repinta(); var c1 = emp.querySelector('.emp-rap [name=c]'); if (c1) c1.focus(); return; }
      if (que === 'huchas') { if (!num(v('e'))) return; o.huchas.push({ f: HOY, h: +v('h'), e: num(v('e')) }); }
      if (que === 'fotos') { if (!s) return; o.fotos.unshift({ f: HOY, s: s, p: v('p') || 'Hoy' }); }
      if (que === 'inci') { if (!v('t')) return; o.inci.unshift({ f: HOY, e: v('e'), t: v('t'), x: v('x'), c: v('c'), s: s }); }
      if (que === 'dia') { var nf = v('f'); if (!/^\d{4}-\d\d-\d\d$/.test(nf)) return; o.masdias = o.masdias || []; if (o.masdias.indexOf(nf) < 0) o.masdias.push(nf); if (o.sindias) o.sindias = o.sindias.filter(function (z) { return z !== nf; }); AB['d:' + nf] = true; repinta(); return; }
      if (que === 'otro') { var nn = v('t'), fo = f.getAttribute('data-f'); if (!nn) return; o.otros = o.otros || []; if (o.otros.indexOf(nn) < 0 && GENTE.indexOf(nn) < 0) o.otros.push(nn); var dq = o.personal[fo] = o.personal[fo] || []; if (dq.indexOf(nn) < 0) dq.push(nn); repinta(); return; }
      if (que === 'matdoc') { var mx = (o.docs || [])[+f.getAttribute('data-k')], mc = bonito(v('c')); if (!mx || !mc) { f.elements.c.focus(); return; } if (!mx.u) mx.u = 'd' + Date.now().toString(36); o.gastos.push({ f: mx.f, c: mc.slice(0, 80), q: num(v('q')) || '', u: '', pu: '', e: null, de: mx.p, du: mx.u }); repinta(); return; }
      if (que === 'partida') { if (!v('t')) return; o.partidas.push([v('t'), 0, []]); AB['q:' + (o.partidas.length - 1)] = true; repinta(); return; }
      if (que === 'tarea') { if (!v('t')) return; var pp = o.partidas[+f.getAttribute('data-p')]; (pp[2] = pp[2] || []).push([v('t'), 0]); recalcula(pp); repinta(); var nt = emp.querySelector('.emp-nt[data-p="' + f.getAttribute('data-p') + '"] [name=t]'); if (nt) nt.focus(); return; }
      if (que === 'avisos') { if (!v('t')) return; o.avisos.unshift({ f: HOY, q: quien(), t: v('t') }); }
      repinta();
    }
    file ? achica(file, mete) : mete('');
  });
  emp.addEventListener('click', function (e) {
    var o = D.obras.filter(function (x) { return x.id === abierta; })[0], li = e.target.closest('li[data-dia]');
    var cs = e.target.closest('summary [data-cnn]'); if (cs && cs.closest('details').open) { e.preventDefault(); return; }   // capítulo abierto: tocar su nombre es para corregirlo, no para plegarlo
    var fb = e.target.closest('[data-fe]'); if (fb) { calendario(fb); return; }
    var em = e.target.closest('[data-edm]'); if (em && o && o.docs) { var ek = +em.getAttribute('data-edm'), ex = o.docs[ek]; if (!ex) return;
      if (!ex.u) { var eu = 'd' + Date.now().toString(36); matsDe(o, ex).forEach(function (i) { o.gastos[i].du = eu; }); ex.u = eu; guarda(D); }   // el enlace con sus materiales queda fijo, aunque luego cambie la fecha o el proveedor
      AB.ed = AB.ed === ek ? null : ek; repinta(); return; }
    var dv = e.target.closest('[data-docver]'); if (dv && o && o.docs) { verDoc(o, o.docs[+dv.getAttribute('data-docver')]); return; }
    var ds = e.target.closest('.emp-docb');
    if (ds && ESC.hay()) {   // escáner propio: marco sobre el papel, disparo solo, recorte y limpieza
      e.preventDefault();
      ESC.abre(function (t) { if (t) subeDoc(o, t); }, function () { var av = emp.querySelector('[data-docf] [data-aviso]'); if (av) { av.hidden = false; av.innerHTML = '<b>No puedo abrir la cámara desde aquí.</b> Toca otra vez y se abrirá la del teléfono.'; } });
      return;
    }
    var ub = e.target.closest('[data-udusa],[data-udnueva]');
    if (ub) {   // respuesta a «ya hay una parecida»
      var uq = ub.parentNode, ui2 = uq.parentNode.querySelector('input.emp-ud'), uv = ub.hasAttribute('data-udusa') ? ub.getAttribute('data-udusa') : ui2.value.trim();
      ui2.value = uv; ui2.dataset.ya = uv; uq.parentNode.removeChild(uq);
      if (ui2.dataset.g != null) { apuntaUd(uv); o.gastos[+ui2.dataset.g.split(':')[0]].u = uv; repinta(); }
      return;
    }
    var cb = e.target.closest('[data-si],[data-no],[data-quita],[data-quita-t],[data-lee],[data-revok]');
    if (cb) {
      if (cb.hasAttribute('data-no')) { AB.conf = null; repinta(); return; }
      if (cb.hasAttribute('data-si')) { var sa = cb.getAttribute('data-si').split(':'); if (sa[0] === 't') { var sp = o.partidas[+sa[1]]; sp[2].splice(+sa[2], 1); recalcula(sp); }
        else if (sa[0] === 'fd') { var fq = (o.diario || {})[sa[1]]; if (fq) { fq.f.splice(+sa[2], 1); if (!fq.f.length) delete o.diario[sa[1]]; } }   // quitar una foto del día
        else if (sa[0] === 'dia') { delete o.personal[sa[1]]; o.masdias = (o.masdias || []).filter(function (z) { return z !== sa[1]; }); o.sindias = o.sindias || []; if (o.sindias.indexOf(sa[1]) < 0) o.sindias.push(sa[1]); delete AB['d:' + sa[1]]; }   // quitar un día de la lista de personal
        else { o[sa[0]].splice(+sa[1], 1); if (sa[0] === 'docs') AB.ed = null; } AB.conf = null; repinta(); return; }
      if (cb.hasAttribute('data-quita-t')) { AB.conf = 't:' + cb.getAttribute('data-quita-t'); repinta(); return; }
      if (cb.hasAttribute('data-quita')) { AB.conf = cb.getAttribute('data-quita'); repinta(); return; }
      if (cb.hasAttribute('data-revok')) { delete o.gastos[+cb.getAttribute('data-revok')].rev; repinta(); return; }
      if (cb.hasAttribute('data-lee')) {   // volver a leer el importe de un tique que ya está en Drive
        var gl = o.gastos[+cb.getAttribute('data-lee')]; gl.dr = 'sube'; repinta();
        TK().then(function (tk) { return fetch(GAS + '?tk=' + encodeURIComponent(tk) + '&lee=' + encodeURIComponent(gl.id)); }).then(function (r) { return r.json(); }).then(function (j) { gl.dr = 'ok'; if (j.importe) gl.e = j.importe; if (j.comercio) gl.c = j.comercio; repinta(); }).catch(function () { gl.dr = 'ok'; repinta(); });
        return;
      }
    }
    var qt = null, lt = e.target.closest('.emp-peso, .emp-pcl') ? null : e.target.closest('li[data-tarea]');
    if (lt && lt.querySelector('.emp-fijo')) lt = null;   // obra real: el avance solo se mueve con la barra
    if (lt && e.clientX - lt.getBoundingClientRect().left > 46) lt = null;   // solo el botón de la izquierda; el texto no cambia nada al tocarlo
    if (qt) { var a1 = qt.getAttribute('data-quita-t').split(':'), p1 = o.partidas[+a1[0]]; p1[2].splice(+a1[1], 1); recalcula(p1); repinta(); return; }
    if (lt) { var a2 = lt.getAttribute('data-tarea').split(':'), p2 = o.partidas[+a2[0]], t2 = p2[2][+a2[1]]; t2[1] = t2[1] >= 1 ? 0 : 1; recalcula(p2); repinta(); return; }   // tarea hecha / por hacer: ajusta el % de su partida
    if (li && !li.dataset.n) { var fd = li.dataset.dia, ya = o.personal[fd] && !o.personal[fd].length; if (ya) delete o.personal[fd]; else o.personal[fd] = []; repinta(); return; }   // «Ninguno»: ese día no vino nadie (lista vacía, que no es lo mismo que sin apuntar)
    if (li) { var dia = o.personal[li.dataset.dia] = o.personal[li.dataset.dia] || [], kk = dia.indexOf(li.dataset.n); kk < 0 ? dia.push(li.dataset.n) : dia.splice(kk, 1); if (!dia.length) delete o.personal[li.dataset.dia]; repinta(); return; }   // personal de ese día: se guarda al tocar
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.form) { AB[b.dataset.form] = !AB[b.dataset.form]; repinta(); var c0 = emp.querySelector('.emp-rap [name=c]'); if (c0 && AB.fg) c0.focus(); }
    else if (b.dataset.abre) { AB = {}; obra(b.dataset.abre); emp.scrollIntoView(); }
    else if (b.hasAttribute('data-lista')) { abierta = null; lista(); emp.scrollIntoView(); }
    else if (b.hasAttribute('data-sal')) { try { sessionStorage.removeItem('neo-emp'); } catch (x) {} ACC.sale(); entra(); }
    else if (b.hasAttribute('data-reinicia')) { if (confirm('Se borra lo que hayas apuntado en la prueba y vuelven los datos de ejemplo.')) { D = semilla(); repinta(); } }
    else if (b.dataset.quita) { var q = b.dataset.quita.split(':'); o[q[0]].splice(+q[1], 1); repinta(); }
  });
  emp.addEventListener('change', function (e) {
    var r = e.target, ob = D.obras.filter(function (x) { return x.id === abierta; })[0];
    if (r.hasAttribute('data-escanea')) { if (r.files[0]) tique(r.files[0], function (t) { if (!t) return; var g = { f: HOY, c: 'Tique escaneado', e: null, s: t.mini, dr: 'sube' }; ob.gastos.push(g); AB.g = 1; repinta(); aDrive(ob.id, t.grande, g); }); return; }   // foto y listo: entra con la fecha de hoy
    if (r.dataset.imp != null) { var im2 = r.dataset.imp.split(':'), nv = num(r.value), it = ob[im2[0]][+im2[1]]; if (nv > 0) { it.e = nv; if (it.q) it.pu = Math.round(nv / it.q * 100) / 100; } else if (im2[0] === 'gastos' && (r.value.trim() === '' || nv === 0)) { it.e = null; it.pu = ''; } repinta(); return; }   // 21/12: un importe de material se puede vaciar (antes volvía solo)
    if (r.matches('select.emp-ud') && r.value === '+') { otraUd(r); return; }
    if (r.matches('input.emp-ud') && r.dataset.g == null) { resuelveUd(r); return; }   // unidad nueva en «Apuntar gasto»: se comprueba al escribirla
    if (r.dataset.g != null) {   // gasto: fecha, cantidad, unidad y precio ud se corrigen tocando; el total sale de cantidad × precio
      var ga = r.dataset.g.split(':'), gx = ob.gastos[+ga[0]], gc = ga[1];
      if (gc === 'f') gx.f = /^\d{4}-\d{2}-\d{2}$/.test(r.value) ? r.value : null; else if (gc === 'u') { var un = r.tagName === 'INPUT' ? resuelveUd(r) : r.value.trim(); if (un == null) return; apuntaUd(un); gx.u = un; } else gx[gc] = r.value.trim() === '' ? '' : num(r.value);
      if (gc !== 'f' && gc !== 'u') { if (gx.q && gx.pu !== '' && gx.pu != null) gx.e = Math.round(gx.q * gx.pu * 100) / 100; else if (gc === 'pu' || (gc === 'q' && gx.pu !== '' && gx.pu != null)) gx.e = null; }   // sin precio (o sin cantidad) no hay total
      repinta(); return;
    }   // corregir un importe tocándolo
    if (r.dataset.fi != null) {   // la ficha de la obra se corrige tocando cada dato
      var fi = r.dataset.fi, fv = r.value.trim();
      if ((fi === 'nombre' || fi === 'cliente') && !fv) { repinta(); return; }
      if (fi === 'presupuesto') ob.presupuesto = num(fv); else if (fi === 'inicio') ob.inicio = /^\d{4}-\d{2}-\d{2}$/.test(fv) ? fv : null; else ob[fi] = fv;
      repinta(); return;
    }
    if (r.hasAttribute('data-docscan')) {   // sin cámara en vivo (permiso negado, navegador viejo): la foto del teléfono pasa por el mismo recorte y limpieza
      var fl = r.files[0]; r.value = ''; if (!fl) return;
      var rd = new FileReader(); rd.onload = function () { var im = new Image(); im.onload = function () { ESC.deImagen(im, function (t) { if (t) subeDoc(ob, t); }); }; im.src = rd.result; }; rd.readAsDataURL(fl);
      return;
    }
    if (r.hasAttribute('data-fotosdia')) {   // fotos del día: se reducen y entran en la fecha de hoy, firmadas por quien las sube
      var fs = [].slice.call(r.files || []), dia = (ob.diario = ob.diario || {})[HOY] = ob.diario[HOY] || { t: '', f: [] }, eti = r.parentNode.lastChild;
      if (!fs.length) return; r.disabled = true;
      (function sig() { var fl = fs.shift(); if (!fl) { AB.f = true; AB['f:' + HOY] = true; repinta(); return; } if (eti && eti.nodeType === 3) eti.nodeValue = 'Subiendo… quedan ' + (fs.length + 1); achica(fl, function (s) { if (s) dia.f.push({ s: s, q: quien() }); sig(); }, 720, .62); })();
      return;
    }
    if (r.dataset.ftit != null) { var fz = (ob.diario || {})[r.dataset.ftit]; if (fz) fz.t = r.value.trim().slice(0, 60); repinta(); return; }   // de qué son las fotos de ese día
    if (r.dataset.x != null) { var xa = r.dataset.x.split(':'), xo = ob[xa[0]][+xa[1]]; if (xa[2] === 'f') { if (/^\d{4}-\d{2}-\d{2}$/.test(r.value)) xo.f = r.value; } else xo[xa[2]] = r.value; if (xa[0] === 'docs' && xa[2] === 'k') mueveDoc(ob, xo); repinta(); return; }   // fecha o estado de una foto, incidencia o aviso
    if (r.dataset.ed != null) { var tx = r.value.trim(); if (tx) ob.gastos[+r.dataset.ed].c = tx; repinta(); return; }   // corregir el concepto
    if (r.dataset.h != null) { var ha = r.dataset.h.split(':'), hx = ob.huchas[+ha[0]]; if (ha[1] === 'f') { if (/^\d{4}-\d{2}-\d{2}$/.test(r.value)) hx.f = r.value; } else hx.h = +r.value === 2 ? 2 : 1; repinta(); return; }   // dinero recibido: fecha y hucha
    if (r.dataset.tp != null) { var tp = r.dataset.tp.split(':'), pt = ob.partidas[+tp[0]], tv = num(r.value); if (tv > 0) { pt[2][+tp[1]][2] = tv; pt[3] = Math.round(suma(pt[2], peso) * 100) / 100; recalcula(pt); } repinta(); return; }   // importe de una partida
    if (r.dataset.pc != null) { var pc = r.dataset.pc.split(':'), pp2 = ob.partidas[+pc[0]], pv = Math.max(0, Math.min(100, Math.round(num(r.value)))); pp2[2][+pc[1]][1] = pv / 100; recalcula(pp2); repinta(); return; }   // % hecho de una partida, a mano
    if (r.dataset.peso != null) { var pa = r.dataset.peso.split(':'), pq = ob.partidas[+pa[0]]; pq[2][+pa[1]][2] = +r.value; recalcula(pq); repinta(); return; }   // peso de una tarea: reajusta el % de la partida
    if (r.dataset.part == null) { var s = r.closest('.sube'); if (s && r.files[0]) s.querySelector('span').textContent = 'Foto elegida ✓'; return; }
    var o = D.obras.filter(function (x) { return x.id === abierta; })[0]; o.partidas[+r.dataset.part][1] = +r.value; repinta();
  });
  emp.addEventListener('toggle', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (k) AB[k] = e.target.open; }, true);   // lo que está desplegado sigue desplegado al apuntar
  emp.addEventListener('toggle', function (e) {   // el nombre del capítulo solo se puede escribir con el capítulo abierto
    var n = e.target.matches && e.target.matches('details.emp-par') && e.target.querySelector('summary [data-cnn]'); if (!n) return;
    if (e.target.open) n.setAttribute('contenteditable', 'plaintext-only'); else { n.removeAttribute('contenteditable'); n.blur(); }
  }, true);
  emp.addEventListener('focusout', function (e) {
    var t = e.target; if (!t.dataset) return;
    if (t.dataset.cnn != null) { var oc = D.obras.filter(function (x) { return x.id === abierta; })[0], cx = t.textContent.replace(/\s+/g, ' ').trim(); if (!oc) return; var cp = oc.partidas[+t.dataset.cnn]; if (cx && cx !== cp[0]) { cp[0] = cx; guarda(D); } else if (!cx) t.textContent = cp[0]; return; }   // nombre del capítulo, sobre el propio título
    if (t.dataset.edt != null) { var og = D.obras.filter(function (x) { return x.id === abierta; })[0], gt = t.textContent.replace(/\s+/g, ' ').trim(); if (!og || !og.gastos[+t.dataset.edt]) return; var gi = og.gastos[+t.dataset.edt]; if (gt && gt !== gi.c) { gi.c = gt; guarda(D); } else if (!gt) t.textContent = gi.c; return; }   // concepto de un material, sobre el propio texto
    if (t.dataset.xt != null) { var ox = D.obras.filter(function (x) { return x.id === abierta; })[0], xb = t.dataset.xt.split(':'), xv = t.textContent.replace(/\s+/g, ' ').trim(); if (!ox || !ox[xb[0]][+xb[1]]) return; var xi = ox[xb[0]][+xb[1]], esG = xb[0] === 'gastos', oblig = esG ? xb[2] === 'c' : (xb[2] === 't' || xb[2] === 'q');
      if (!xv && oblig) t.textContent = xi[xb[2]] || ''; else if (xv !== (xi[xb[2]] || '')) { var xo0 = xi[xb[2]] || ''; xi[xb[2]] = xv; if (xb[0] === 'docs' && xb[2] === 'p') { (ox.gastos || []).forEach(function (g) { if ((xi.u && g.du === xi.u) || (g.du == null && g.de != null && g.de === xo0 && g.f === xi.f)) g.de = xv; }); guarda(D); mueveDoc(ox, xi); repinta(); } else if (esG) { if (xb[2] === 'q') { xi.q = num(xv) || ''; if (xi.q && xi.pu) xi.e = Math.round(xi.q * xi.pu * 100) / 100; } guarda(D); repinta(); } else guarda(D); } return; }   // corregir el proveedor de un documento corrige también sus materiales   // textos de fotos, incidencias y avisos
    if (t.dataset.tn == null) return; var a = t.dataset.tn.split(':'), ob = D.obras.filter(function (x) { return x.id === abierta; })[0], tx = t.textContent.replace(/\s+/g, ' ').trim();
    if (!ob) return; var it = ob.partidas[+a[0]][2][+a[1]]; if (tx && tx !== it[0]) { it[0] = tx; guarda(D); } else if (!tx) t.textContent = it[0];
  });
  emp.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset && e.target.dataset.cnn != null) { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } else { e.preventDefault(); d.execCommand('insertText', false, ' '); } return; }   // en un título de capítulo, Intro guarda y el espacio escribe (no pliega)
    if (e.key === 'Enter' && e.target.dataset && (e.target.dataset.tn != null || e.target.dataset.xt != null || e.target.dataset.edt != null)) { e.preventDefault(); e.target.blur(); return; }
  });
  emp.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('li[data-dia],li[data-tarea]')) { e.preventDefault(); e.target.click(); } });
  if (barra) {
    bAtr.addEventListener('click', function (e) { if (bAtr.getAttribute('data-area-atras') === 'obras') { e.preventDefault(); abierta = null; AB = {}; PO.jefe = false; lista(); window.scrollTo(0, 0); } });
    bSal.addEventListener('click', function () { try { sessionStorage.removeItem('neo-emp'); sessionStorage.removeItem('neo-emp-po'); } catch (x) {} PO.cierra(); ACC.sale(); abierta = null; entra(); window.scrollTo(0, 0); });
  }
  (function () { var st = d.createElement('style'); st.textContent =
    '.emp-dr.sube{color:#C62828!important;font-weight:700;animation:titila 1.1s ease-in-out infinite}' +                                   // «Leyendo y subiendo…», en rojo hasta que termina
    '[data-emp] .emp-d>summary i,[data-emp] .emp-dia>summary i,[data-emp] .sel-b i{background:none;width:11px;height:11px;border:solid #8C6444;border-width:0 3px 3px 0;transform:rotate(45deg);margin:-5px 4px 0 3px;transition:none}' +   // TODO desplegable plegado: una «v» hacia abajo
    '[data-emp] .emp-d[open]>summary i,[data-emp] .emp-dia[open]>summary i,[data-emp] .sel.ab .sel-b i{border:0;transform:none;width:17px;height:3.5px;margin:0;background:var(--guia,var(--acc,#C62828));animation:titila 1.1s ease-in-out infinite}' +   // abierto: un «−» que titila en rojo (el mismo rojo del menú)
    '.emp-par .sel-l li{cursor:default}.emp-par .sel-l li .emp-fijo{grid-column:3/-1}.emp-par .sel-l li .emp-pcb{grid-column:2/-1;display:flex;align-items:center;gap:10px;padding:0;margin:0;min-width:0}.emp-pcb input[type=range]{flex:1 1 0;width:100%;min-width:0;height:30px;margin:0;padding:0;-webkit-appearance:none;appearance:none;background:transparent;pointer-events:none;touch-action:pan-y}.emp-pcb input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:linear-gradient(#8C6444,#8C6444) 0/calc(13px + (100% - 26px)*var(--n,0)) 100% no-repeat,rgba(0,0,0,.14)}.emp-pcb input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-9px;border-radius:50%;background:#8C6444;border:0;pointer-events:auto;cursor:grab}.emp-pcb input[type=range]::-moz-range-track{height:8px;border-radius:4px;background:rgba(0,0,0,.14)}.emp-pcb input[type=range]::-moz-range-progress{height:8px;border-radius:4px;background:#8C6444}.emp-pcb input[type=range]::-moz-range-thumb{width:26px;height:26px;border-radius:50%;background:#8C6444;border:0;pointer-events:auto;cursor:grab}.emp-pcb b{flex:none;min-width:46px;text-align:right;font-weight:600;font-size:13.5px}' +   // el % hecho, con barra de 5 en 5
    '.emp-d .emp-docf{margin-top:-10px;padding-top:0}' +   // el botón de escanear, pegado al título
    '.emp-dr.ok{color:#2E7D32!important;font-weight:600}' +   // «En Drive ✓ · 2 mat» en verde: el rojo es solo para lo que va mal
    '.emp-b[data-form]::after{content:"";display:inline-block;width:10px;height:10px;margin:-6px 0 0 12px;border:solid currentColor;border-width:0 3px 3px 0;transform:rotate(45deg);vertical-align:middle}' +   // botón que despliega un formulario: «v» plegado…
    '.emp-b[data-form][aria-expanded=true]::after{width:17px;height:3.5px;margin:0 0 0 12px;border:0;transform:none;background:var(--guia,var(--acc,#C62828));animation:titila 1.1s ease-in-out infinite}' +   // …y «−» rojo que titila abierto: se toca y se cierra
    '.emp-qd{display:flex;align-items:center;justify-content:flex-end;gap:10px;margin:0 0 6px;padding:8px 12px;border:1.5px solid currentColor;border-radius:12px;font:600 14px Sora,system-ui,sans-serif}.emp-qd small{font-size:14px;margin-right:auto;color:inherit}' +   // quitar un día: arriba y bien visible (antes iba pequeño y gris al final de la lista)
    '.emp-ficha b.emp-fijo{display:block;border:0;background:none;padding:0;font-weight:700;color:var(--ink)}.emp-ficha b.emp-pfijo{text-align:right}' +
    '.emp-obra b.emp-ot{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.emp-obra b.emp-ot em{flex:none;font-style:normal;font-size:.74em;color:var(--guia,var(--acc));font-variant-numeric:tabular-nums;white-space:nowrap}' +   // el % de avance, al tamaño de las minúsculas del título
    '[data-emp] .emp-l li .emp-pap{width:40px;height:40px;opacity:.85}[data-emp] .emp-l li .emp-pap svg{width:23px;height:23px}.emp-lap[aria-expanded=true]{color:var(--guia,var(--acc));opacity:1}' +   // papelera y lápiz, a tamaño de dedo
    '.emp-l li.emp-edm{display:block;padding:12px 14px 14px;margin:0 0 8px;border:1.5px solid var(--ink);border-radius:12px}.emp-edm>b{display:block;font-size:15px}.emp-edm>small{display:block;color:var(--mute);font-size:12.5px;margin:2px 0 8px}' +
    '.emp-edf{display:grid;grid-template-columns:44px 44px minmax(0,1fr) 40px;gap:8px;align-items:center;padding:7px 0;border-top:1px solid var(--line)}.emp-edf .emp-tx{border-bottom:1.5px dashed var(--mute);min-height:22px;font-size:15px;padding:2px 0}.emp-edf .emp-tx:empty:before{content:attr(data-vacio);color:var(--mute)}.emp-edf .emp-conf{grid-column:1/-1;justify-self:end}' +
    '.emp-edn{display:grid;grid-template-columns:56px minmax(0,1fr) auto;gap:8px;align-items:end;margin-top:10px}.emp-edn input{min-width:0;width:100%;font:400 15px Sora,system-ui,sans-serif;padding:8px 0}.emp-edn .btn{padding:10px 16px;font-size:14px}.emp-l li.emp-x .emp-acc{display:flex;align-items:center;gap:2px;white-space:nowrap}' +
    '.emp-fijo{-webkit-user-select:none;user-select:none;pointer-events:none;white-space:nowrap}' +                                           // importes que solo se ven: el contrato y el dinero ya apuntado
    '.emp-l li.emp-x img[data-docver]{cursor:zoom-in}' +
    '.emp-visor{position:fixed;inset:0;z-index:99998;background:rgba(16,16,16,.95);display:flex;flex-direction:column;color:#EDE6DA}.emp-visor button{align-self:flex-end;width:52px;height:52px;margin:max(6px,env(safe-area-inset-top)) 6px 0 0;border:0;background:none;color:#EDE6DA;font-size:24px;cursor:pointer}' +
    '.emp-visor div{flex:1;min-height:0;overflow:hidden;display:flex;align-items:center;justify-content:center;touch-action:none}.emp-visor img{max-width:100%;max-height:100%;background:#EDE6DA;transform-origin:center;-webkit-user-select:none;user-select:none;pointer-events:none}.emp-visor p{margin:0;padding:10px 14px max(14px,env(safe-area-inset-bottom));text-align:center;font:500 14px Sora,system-ui,sans-serif}';
    d.head.appendChild(st); })();
  (function () { var toca0 = false;   // 21/12 (Gustavo): el proveedor es «Galapagar SL», no «Galapagar»
    D.obras.forEach(function (o) { (o.docs || []).forEach(function (x) { if (x.p === 'Galapagar') { x.p = 'Galapagar SL'; toca0 = true; if (x.id) mueveDoc(o, x); } }); (o.gastos || []).forEach(function (g) { if (g.de === 'Galapagar') { g.de = 'Galapagar SL'; toca0 = true; } }); });
    D.obras.forEach(function (o) { var ds = o.docs || [], ps = ds.map(function (x) { return x.p; }); (o.gastos || []).forEach(function (g) { if (g.de == null || g.du != null || ps.indexOf(g.de) > -1) return; var m = ds.filter(function (x) { return x.f === g.f && x.p; }); if (m.length && m.every(function (x) { return x.p === m[0].p; })) { g.de = m[0].p; toca0 = true; } }); });   // 21/12: materiales que se quedaron con el nombre mal leído aunque el documento ya se corrigió
    D.obras.forEach(function (o) { (o.gastos || []).forEach(function (g) { if (g.de == null && !g.rev) return; var b = bonito(g.c); if (b && b !== g.c) { g.c = b; toca0 = true; } }); });   // 21/12: lo ya leído de escaneos, fuera mayúsculas
    if (toca0) guarda(D); })();

  /* ---------- PERSONAL DE OBRA (23/12): fichar con ubicación, fotos del día y materiales. Todo se guarda en el servidor (script de Google), no en el móvil ---------- */
  var PO = (function () {
    var S = null, AV = '', OC = false, UB = false, SU = '', AP = { pa: true, fi: false, fo: false, ma: false }, me = { jefe: false };
    function llama(c, hecho) {
      OC = true; pinta();
      TK().then(function (tk) { c.tk = tk; c.tipo = 'po'; c.obra = 'gustavo'; return fetch(GAS, { method: 'POST', body: JSON.stringify(c) }); }).then(function (r) { return r.json(); })
        .then(function (j) { OC = false; if (j && j.ok) { S = j; if (hecho) hecho(j); } else AV = j && j.error === 'jornada' ? 'Hoy ya has fichado la entrada y la salida. Mañana se activa de nuevo el botón de fichar.' : j && j.error === 'cerrado' ? 'Ese comentario ya no se puede cambiar: quedó guardado al fichar la salida. Puedes escribir otro.' : j && j.error === 'clave' ? 'Tu sesión ha caducado: pulsa «Salir» y vuelve a entrar con tu usuario.' : 'No se ha podido guardar (' + esc((j && j.error) || 'sin respuesta') + '). Inténtalo otra vez.'; pinta(); })
        .catch(function () { OC = false; AV = 'Sin conexión. Inténtalo otra vez cuando tengas cobertura.'; pinta(); });
    }
    /* Ubicación para fichar: se escucha el GPS unos segundos y se queda la lectura más fina. Sin ubicación precisa NO se ficha.
       El reloj no corre mientras el aviso de permiso del móvil está abierto (antes se agotaba y fichaba «sin ubicación»). */
    function donde(hecho) {
      if (!navigator.geolocation) return hecho(null, 'nada');
      var mejor = null, fin = false, id = null, t = 0, tope = setTimeout(function () { acaba(); }, 90000);
      function acaba(err) {
        if (fin) return; fin = true; clearTimeout(t); clearTimeout(tope); try { navigator.geolocation.clearWatch(id); } catch (e) {}
        if (mejor && mejor.prec <= 150) return hecho(mejor);
        hecho(null, err || (mejor ? 'aprox' : 'nada'), mejor);
      }
      function reloj() { if (!t && !fin) t = setTimeout(function () { acaba(); }, 25000); }
      id = navigator.geolocation.watchPosition(function (p) {
        var q = { lat: p.coords.latitude, lon: p.coords.longitude, prec: Math.round(p.coords.accuracy || 0) };
        if (!mejor || q.prec < mejor.prec) mejor = q; reloj(); if (q.prec <= 30) acaba();
      }, function (e) { if (e && e.code === 1) acaba('denegada'); else reloj(); }, { enableHighAccuracy: true, maximumAge: 0 });
      if (navigator.permissions && navigator.permissions.query) navigator.permissions.query({ name: 'geolocation' }).then(function (s) {
        if (s.state === 'granted') reloj(); else if (s.state === 'denied') acaba('denegada');
        else s.onchange = function () { if (s.state === 'granted') reloj(); else if (s.state === 'denied') acaba('denegada'); };
      }, reloj); else reloj();
    }
    function sinUbi(err, m) {
      return err === 'denegada' ? 'No se ha fichado: esta página no tiene permiso de ubicación. Toca los tres puntos o el candado de arriba › Permisos › Ubicación › Permitir, y vuelve a pulsar.'
        : err === 'aprox' ? 'No se ha fichado: la ubicación llega aproximada (±' + (m ? m.prec : '?') + ' m). En el aviso del móvil elige «Precisa», sal a cielo abierto y vuelve a pulsar.'
        : 'No se ha fichado: no llega la ubicación. Activa la ubicación del móvil (GPS) y vuelve a pulsar.';
    }
    function hh(h) { h = String(h == null ? '' : h); return (/^\d:/.test(h) ? '0' + h : h).slice(0, 5); }
    function dia(f) { var p = String(f).split('-'), D7 = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], x = new Date(+p[0], +p[1] - 1, +p[2]); return (S && f === S.hoy ? 'Hoy, ' : '') + D7[x.getDay()] + ' ' + (+p[2]) + '·' + p[1]; }
    function porDia(filas) { var o = {}, k = []; filas.forEach(function (r) { if (!o[r[0]]) { o[r[0]] = []; k.push(r[0]); } o[r[0]].push(r); }); k.sort().reverse(); return k.map(function (f) { return [f, o[f]]; }); }
    function est(r) { if (r[4] === 'Obra sin punto fijado') return '<em class="po-neu">Ubicación guardada</em>';   // el fichaje está bien: solo falta que un dueño fije el punto de la obra
      var mal = r[4] !== 'En obra'; return '<em class="' + (mal ? 'po-mal' : 'po-bien') + '">' + esc(r[4]) + (r[5] !== '' && mal && r[4] === 'Fuera de obra' ? ' · a ' + esc(r[5]) + ' m' : '') + '</em>'; }
    function det(k, tit, dato, dentro) { return '<details class="emp-d" data-po-d="' + k + '"' + (AP[k] ? ' open' : '') + '><summary><span>' + tit + '</span><b>' + dato + '</b><i></i></summary><div class="emp-dc">' + dentro + '</div></details>'; }
    function pinta() {
      var jefe = me.jefe, hp = HOY.split('-');
      franja(jefe ? '‹ Obras' : '‹ Web', true);
      var h = '<div data-po><h2 class="xl emp-hola' + (jefe ? '' : ' po-hola') + '"><span>Hola, ' + esc(quien()) + (jefe ? '<i class="acc">.</i>' : '') + '</span><small>' + (+hp[2]) + '·' + hp[1] + '·' + hp[0].slice(2) + '</small></h2>';
      if (!S) { emp.innerHTML = h + '<p class="emp-cuantas">' + (AV ? esc(AV) : 'Cargando…') + '</p>' + (AV ? '<p class="arranca"><button type="button" class="btn" data-po-b="lee">Reintentar</button></p>' : '') + '</div>'; if (!OC && !AV) llama({ accion: 'lee' }); return; }
      h += '<p class="emp-cuantas">' + (jefe ? 'Personal de obra · ' : 'Obra: ') + esc(S.obra.nombre) + '</p>';
      var hoy = S.fichas.filter(function (r) { return r[0] === S.hoy; }), ult = hoy[hoy.length - 1];
      if (!jefe) {
        var sal = ult && ult[3] === 'Entrada', fin = ult && ult[3] === 'Salida';   // una entrada y una salida al día: tras la salida el botón queda apagado hasta las 00:00
        h += '<div class="po-fi"><button type="button" class="btn po-gr' + (sal ? ' po-sal' : '') + (fin ? ' po-fin' : '') + '" data-po-b="ficha" data-c="' + (sal ? 'salida' : 'entrada') + '"' + (OC || fin ? ' disabled' : '') + '>' + (fin ? 'Jornada fichada' : UB ? 'Buscando tu ubicación…' : OC ? 'Guardando…' : sal ? 'Fichar SALIDA' : 'Fichar ENTRADA') + '</button>' +
          (fin ? '<p class="po-est po-man">Mañana se activa de nuevo el botón de fichar.</p>' : '') +
          '<p class="po-est">' + (ult ? 'Último fichaje: <b>' + esc(ult[3]) + ' a las ' + esc(hh(ult[1])) + '</b>' : 'Hoy todavía no has fichado.') + '</p></div>';
      } else {
        h += '<div class="po-fi"><p class="po-est">' + (S.obra.punto ? 'La obra tiene su punto fijado: se cuenta «en obra» a menos de <b>' + S.obra.radio + ' m</b>.' : '<b>La obra todavía no tiene punto fijado.</b> Fíjalo estando en la obra y los fichajes dirán si están dentro o fuera.') + '</p>' +
          '<p class="arranca"><button type="button" class="btn line" data-po-b="geo"' + (OC ? ' disabled' : '') + '>' + (UB ? 'Buscando tu ubicación…' : S.obra.punto ? 'Cambiar el punto: estoy en la obra' : 'Fijar aquí el punto de la obra') + '</button></p></div>';
      }
      if (AV) h += '<p class="po-av">' + esc(AV) + '</p>';
      // fichajes, por días
      // el obrero ve su histórico en UNA línea por día: JUE 24/12/26 · Entrada: 08:02 · Salida: 17:30 (si está en obra o fuera lo ven los dueños)
      var D3 = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];
      var fd1 = porDia(S.fichas).map(function (g) {
        var p = g[0].split('-'), en = null, sa = null; g[1].forEach(function (r) { if (r[3] === 'Entrada' && !en) en = r; if (r[3] === 'Salida') sa = r; });
        return '<li><b>' + D3[new Date(+p[0], +p[1] - 1, +p[2]).getDay()] + ' ' + p[2] + '/' + p[1] + '/' + p[0].slice(2) + '</b><span>Entrada: ' + (en ? esc(hh(en[1])) : '—') + '</span><span>Salida: ' + (sa ? esc(hh(sa[1])) : '—') + '</span></li>';
      }).join('');
      var fd = !jefe ? (fd1 ? '<ul class="po-l1">' + fd1 + '</ul>' : '') : porDia(S.fichas).map(function (g) { return '<p class="po-dia mono">' + esc(dia(g[0])) + '</p><ul class="po-l">' + g[1].map(function (r) { return '<li><b>' + esc(hh(r[1])) + '</b><span>' + (jefe ? esc(r[2]) + ' · ' : '') + esc(r[3]) + '</span>' + est(r) + '</li>'; }).join('') + '</ul>'; }).join('');
      if (jefe) {
        // QUÉ HA PASADO: todo lo del personal de la obra, por días y por horas (fichajes, fotos, comentarios y avisos de material)
        var ev = [];
        S.fichas.forEach(function (r) { ev.push([r[0], hh(r[1]), r[2], '<span>' + esc(r[3]) + '</span>' + est(r)]); });
        S.fotos.forEach(function (r) { ev.push([r[0], hh(r[1]), r[2], '<span>Foto' + (r[3] ? ': ' + esc(r[3]) : '') + '</span>' + (r[4] ? '<img src="' + esc(r[4]) + '" alt="">' : '')]); });
        (S.notas || []).forEach(function (r) { ev.push([r[0], hh(r[1]), r[2], '<span class="po-cita">«' + esc(r[3]) + '»</span>']); });
        S.mats.forEach(function (r) { if (r[3]) { var q = String(r[4]).split(' '); ev.push([q[0], hh(q[1] || ''), r[5], '<span>Avisa: <em class="po-mal">se acaba ' + esc(r[0]) + '</em> (quedan ' + esc(String(r[1]).replace('.', ',')) + (r[2] ? ' ' + esc(r[2]) : '') + ')</span>']); } });
        ev.sort(function (x, y) { return (y[0] + y[1]).localeCompare(x[0] + x[1]); });
        var pd = porDia(ev), nh = ev.filter(function (r) { return r[0] === S.hoy; }).length;
        var pa = pd.map(function (g) { return '<p class="po-dia mono">' + esc(dia(g[0])) + '</p><ul class="po-t">' + g[1].map(function (r) { return '<li><b>' + esc(String(r[1]).slice(0, 5)) + '</b><i>' + esc(r[2]) + '</i><div>' + r[3] + '</div></li>'; }).join('') + '</ul>'; }).join('');
        h += det('pa', 'Qué ha pasado', 'hoy ' + nh, pa || '<p class="cli-nota">Todavía no ha pasado nada: aquí irán saliendo los fichajes, las fotos y los comentarios de cada trabajador.</p>');
      }
      h += det('fi', jefe ? 'Fichajes de todos' : 'Mis fichajes', hoy.length ? 'hoy ' + hoy.length : 'hoy 0', fd || '<p class="cli-nota">Todavía no hay fichajes.</p>');
      // fotos del día
      // dos botones y nada más: «Hacer foto» abre la cámara y «Cargar foto» la galería; al elegir, la foto se sube sola
      var ff = '<div class="po-fb' + (OC ? ' po-off' : '') + '"><label class="btn po-bf"><input type="file" accept="image/*" capture="environment" data-po-foto>Hacer foto</label><label class="btn line po-bf"><input type="file" accept="image/*" multiple data-po-foto>Cargar foto</label></div>' +
        (OC && SU ? '<p class="po-sub">' + esc(SU) + '</p>' : '') +
        '<div class="po-nr"><input data-po-nota maxlength="500" autocomplete="off" placeholder="' + (me.edita ? 'Corrige tu comentario' : 'Escribe un comentario de lo que has hecho') + '" value="' + esc(me.nota || '') + '"><button type="button" class="po-ok" data-po-b="nota" aria-label="Guardar el comentario"' + (OC ? ' disabled' : '') + '><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg></button></div>' +
        (me.edita ? '<p class="po-ed">Estás corrigiendo un comentario. <button type="button" class="po-x" data-po-b="notano">Cancelar</button></p>' : '') +
        (jefe ? '' : '<p class="cli-nota po-nn">Puedes corregir tus comentarios de hoy hasta que fiches la salida. Después quedan guardados.</p>');
      var NK = {}; (S.notas || []).forEach(function (r, i) { NK[r[4]] = i; });
      var dias = {}, orden = [];
      function mete(f, que, r) { if (!dias[f]) { dias[f] = { fo: [], no: [] }; orden.push(f); } dias[f][que].push(r); }
      S.fotos.forEach(function (r) { mete(r[0], 'fo', r); }); (S.notas || []).forEach(function (r) { mete(r[0], 'no', r); });
      orden.sort().reverse();
      ff += orden.map(function (f) {
        var g = dias[f], t = [];
        if (g.fo.length) t.push(g.fo.length + (g.fo.length === 1 ? ' foto' : ' fotos')); if (g.no.length) t.push(g.no.length + (g.no.length === 1 ? ' comentario' : ' comentarios'));
        return '<p class="po-dia mono">' + esc(dia(f)) + ' · ' + t.join(' · ') + '</p>' +
          (g.fo.length ? '<div class="po-fotos">' + g.fo.map(function (r) { return '<figure>' + (r[4] ? '<img src="' + esc(r[4]) + '" alt="">' : '<i></i>') + '<figcaption><b>' + esc(r[2]) + ' · ' + esc(hh(r[1])) + '</b>' + (r[3] ? '<span>' + esc(r[3]) + '</span>' : '') + '</figcaption></figure>'; }).join('') + '</div>' : '') +
          (g.no.length ? '<ul class="po-n">' + g.no.map(function (r) { return '<li><b>' + esc(r[2]) + ' · ' + esc(hh(r[1])) + '</b><span>' + esc(r[3]) + '</span>' + (r[5] ? '<button type="button" class="po-lap" data-po-b="notaed" data-k="' + NK[r[4]] + '">Editar</button>' : '') + '</li>'; }).join('') + '</ul>' : '');
      }).join('');
      var fh = S.fotos.filter(function (r) { return r[0] === S.hoy; }).length + (S.notas || []).filter(function (r) { return r[0] === S.hoy; }).length;
      h += det('fo', 'Fotos y comentarios', 'hoy ' + fh, ff);
      // materiales: cuánto queda y qué se acaba
      var ac = S.mats.filter(function (r) { return r[3]; }).length;
      var mm = S.mats.length ? '<ul class="po-m">' + S.mats.map(function (r, i) { return '<li class="' + (r[3] ? 'po-acaba' : '') + '"><b>' + esc(r[0]) + '</b><span class="po-c"><button type="button" data-po-b="menos" data-k="' + i + '" aria-label="Uno menos">−</button><em>' + esc(String(r[1]).replace('.', ',')) + (r[2] ? ' <small>' + esc(r[2]) + '</small>' : '') + '</em><button type="button" data-po-b="mas" data-k="' + i + '" aria-label="Uno más">+</button></span>' +
        '<button type="button" class="po-ac" data-po-b="acaba" data-k="' + i + '" aria-pressed="' + (r[3] ? 'true' : 'false') + '">' + (r[3] ? 'Se acaba: avisado' : 'Avisar: se acaba') + '</button><small class="po-q">' + esc(r[5]) + ' · ' + esc(String(r[4]).slice(5).replace('-', '·')) + (jefe ? ' <button type="button" class="po-x" data-po-b="quita" data-k="' + i + '">Quitar</button>' : '') + '</small></li>'; }).join('') + '</ul>' : '<p class="cli-nota">Todavía no hay materiales apuntados. Añade el primero.</p>';
      mm += '<form class="emp-f po-mf" data-po-f="mat"><label>Material<input name="m" maxlength="60" autocomplete="off" placeholder="Sacas de arena" required></label><label>Cuántas hay<input name="c" inputmode="decimal" autocomplete="off" placeholder="0" required></label><label>Unidad<input name="u" maxlength="16" autocomplete="off" placeholder="sacas"></label><button class="btn" type="submit"' + (OC ? ' disabled' : '') + '>Añadir material</button></form>';
      h += det('ma', 'Materiales', ac ? '<em class="po-mal">' + ac + (ac === 1 ? ' se acaba' : ' se acaban') + '</em>' : S.mats.length + '', mm);
      h += '</div>' + (ACC.activo() ? '<p class="arranca"><button type="button" class="btn line" data-acc-mia>Mi acceso: clave y Google</button></p>' : '');
      var y = window.scrollY; emp.innerHTML = h; window.scrollTo(0, y);
    }
    function guardaNota() { var t = (me.nota || '').trim(); if (!t || OC) return; AV = ''; AP.fo = true; llama({ accion: 'nota', texto: t, id: me.edita || '' }, function () { me.nota = ''; me.edita = null; }); }
    function mat(i, cambio) { var r = S.mats[i]; if (!r) return; var c = Math.max(0, (parseFloat(r[1]) || 0) + (cambio.d || 0)), ac = 'acaba' in cambio ? cambio.acaba : !!r[3]; AV = ''; llama({ accion: 'mat', nombre: r[0], cant: c, ud: r[2], acaba: ac ? 1 : 0 }); }
    emp.addEventListener('click', function (e) {
      if (e.target.closest('[data-po-abre]')) { e.stopPropagation(); me.jefe = true; api.jefe = true; S = null; AV = ''; pinta(); window.scrollTo(0, 0); return; }
      if (!e.target.closest('[data-po]')) return;
      e.stopPropagation();
      var b = e.target.closest('[data-po-b]'); if (!b || OC) return;
      var k = b.getAttribute('data-po-b'), i = +b.getAttribute('data-k'); AV = '';
      if (k === 'lee') { llama({ accion: 'lee' }); }
      else if (k === 'ficha') { var cl = b.getAttribute('data-c'); OC = true; UB = true; pinta(); donde(function (p, err, m) { UB = false; if (!p) { OC = false; AV = sinUbi(err, m); pinta(); return; } llama({ accion: 'ficha', clase: cl, lat: p.lat, lon: p.lon, prec: p.prec }, function () { AV = ''; AP.fi = true; }); }); }
      else if (k === 'geo') { OC = true; UB = true; pinta(); donde(function (p, err, m) { UB = false; if (!p) { OC = false; AV = sinUbi(err, m).replace('No se ha fichado', 'No se ha guardado el punto').replace(/vuelve a pulsar/, 'vuelve a pulsar'); pinta(); return; } llama({ accion: 'geo', lat: p.lat, lon: p.lon, prec: p.prec }, function () { AV = 'Punto de la obra guardado (precisión de ' + p.prec + ' m).'; }); }); }
      else if (k === 'mas') mat(i, { d: 1 }); else if (k === 'menos') mat(i, { d: -1 });
      else if (k === 'acaba') mat(i, { acaba: !S.mats[i][3] });
      else if (k === 'quita') { if (S.mats[i]) llama({ accion: 'matquita', nombre: S.mats[i][0] }); }
      else if (k === 'nota') guardaNota();
      else if (k === 'notaed') { var n = (S.notas || [])[i]; if (n) { me.edita = n[4]; me.nota = n[3]; AP.fo = true; pinta(); var c = emp.querySelector('[data-po-nota]'); if (c) { c.focus(); c.scrollIntoView({ block: 'center' }); } } }
      else if (k === 'notano') { me.edita = null; me.nota = ''; pinta(); }
    }, true);
    emp.addEventListener('submit', function (e) {
      var f = e.target; if (!f.hasAttribute || !f.hasAttribute('data-po-f')) return;
      e.preventDefault(); e.stopPropagation(); if (OC) return; AV = '';
      if (f.getAttribute('data-po-f') === 'mat') { var n = (f.elements.m.value || '').trim(); if (!n) return; AP.ma = true; llama({ accion: 'mat', nombre: n, cant: (f.elements.c.value || '0').replace(',', '.'), ud: (f.elements.u.value || '').trim(), acaba: 0 }); return; }
    }, true);
    function sube(fs, i, nota) {
      if (i >= fs.length) { SU = ''; pinta(); return; }
      SU = fs.length > 1 ? 'Subiendo foto ' + (i + 1) + ' de ' + fs.length + '…' : 'Subiendo la foto…'; OC = true; pinta();
      achica(fs[i], function (grande) { achica(fs[i], function (mini) { llama({ accion: 'foto', datos: grande, mini: mini, nota: nota }, function () { AP.fo = true; sube(fs, i + 1, nota); }); }, 280, .6); }, 1600, .8);
    }
    emp.addEventListener('change', function (e) { if (!e.target.hasAttribute || !e.target.hasAttribute('data-po-foto')) return; e.stopPropagation(); var fs = [].slice.call(e.target.files || []).slice(0, 10); if (!fs.length || OC) return; AV = ''; sube(fs, 0, ''); }, true);
    emp.addEventListener('input', function (e) { if (e.target.closest && e.target.closest('[data-po]')) { e.stopPropagation(); if (e.target.hasAttribute('data-po-nota')) me.nota = e.target.value; } }, true);
    emp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.hasAttribute && e.target.hasAttribute('data-po-nota')) { e.preventDefault(); e.stopPropagation(); guardaNota(); } }, true);
    emp.addEventListener('toggle', function (e) { var t = e.target; if (t.getAttribute && t.getAttribute('data-po-d')) AP[t.getAttribute('data-po-d')] = t.open; }, true);
    var st = d.createElement('style');
    st.textContent = '.po-tag{font-style:normal;font:700 .42em Sora,system-ui,sans-serif;letter-spacing:.08em;vertical-align:middle;padding:.25em .55em;border:2px solid currentColor;border-radius:8px;margin-left:.2em}' +
      '.po-hola{display:block}.po-hola>span,.po-hola>small{display:block}.po-hola>small{margin-top:6px}.po-fi{margin:18px 0 26px}.po-gr{display:block;width:100%;max-width:560px;justify-content:center;text-align:center;font-size:clamp(20px,5.4vw,26px)!important;font-weight:800;padding:26px 20px!important;border-radius:22px}.po-gr.po-sal{background:var(--ink);color:var(--paper)}' +
      '.po-est{margin:14px 0 0;font-size:16px}.po-bien{font-style:normal;color:#2E7D32;font-weight:600}.po-neu{font-style:normal;color:var(--mute);font-weight:600}.po-mal{font-style:normal;color:#C62828;font-weight:700}.po-av{margin:0 0 18px;padding:12px 14px;border:1.5px solid currentColor;border-radius:12px;font-weight:600}' +
      '.po-dia{margin:18px 0 6px;color:var(--mute);text-transform:uppercase;letter-spacing:.06em;font-size:12.5px}.po-l{list-style:none;margin:0;padding:0}.po-l li{display:grid;grid-template-columns:58px minmax(0,1fr) auto;gap:10px;align-items:baseline;padding:10px 0;border-top:1px solid var(--line);font-size:15.5px}.po-l li b{font-variant-numeric:tabular-nums}' +
      '.po-fb{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 10px}.po-bf{position:relative;justify-content:center;text-align:center;cursor:pointer;padding-inline:10px!important}.po-bf input{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}.po-off{opacity:.5;pointer-events:none}.po-sub{margin:0 0 10px;font-weight:700}.po-man{font-size:clamp(12px,3.55vw,15px);white-space:nowrap;font-weight:600}.po-l1{list-style:none;margin:0;padding:0}.po-l1 li{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(0,1fr);gap:6px;align-items:baseline;padding:11px 0;border-top:1px solid var(--line);font-size:clamp(13px,3.7vw,15.5px);white-space:nowrap;font-variant-numeric:tabular-nums}.po-l1 li:first-child{border-top:0}.po-l1 li b{font-weight:700}.po-ff,.po-mf{margin:6px 0 10px}.po-nr{display:flex;gap:10px;align-items:center;margin:4px 0 8px}.po-nr input{flex:1;min-width:0;padding:14px 16px;border:1.5px solid var(--ink);border-radius:14px;background:none;font:500 16.5px Sora,system-ui,sans-serif;color:var(--ink);outline:0}.po-ok{flex:none;width:52px;height:52px;border-radius:50%;border:0;background:#2E7D32;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}.po-ok:active{transform:scale(.94)}.po-ed{margin:0 0 8px;font-weight:600;font-size:14px}.po-nn{margin:0 0 6px;font-size:13.5px}.po-n{list-style:none;margin:10px 0 0;padding:0}.po-n li{padding:10px 0;border-top:1px solid var(--line);display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;font-size:15.5px}.po-n li b{grid-column:1/-1;font-size:13px}.po-n li span{white-space:pre-wrap;overflow-wrap:anywhere}.po-lap{align-self:start;border:1.5px solid var(--ink);background:none;border-radius:999px;padding:6px 12px;font:600 13px Sora,system-ui,sans-serif;color:var(--ink);cursor:pointer}.po-t{list-style:none;margin:0;padding:0}.po-t li{display:grid;grid-template-columns:50px minmax(0,auto) minmax(0,1fr);gap:8px;align-items:start;padding:10px 0;border-top:1px solid var(--line);font-size:15.5px}.po-t li b{font-variant-numeric:tabular-nums}.po-t li i{font-style:normal;font-weight:700;overflow:hidden;text-overflow:ellipsis}.po-t li div{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center}.po-t li img{width:84px;aspect-ratio:4/3;object-fit:cover;border-radius:8px;flex-basis:84px}.po-cita{font-style:italic;overflow-wrap:anywhere}div.po-ff label{display:block;font-size:14.5px;color:var(--mute)}div.po-ff input{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px 0;border:0;border-bottom:1.5px solid var(--ink);border-radius:0;background:none;font:500 17px Sora,system-ui,sans-serif;color:var(--ink);outline:0}.po-fotos{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}.po-fotos figure{margin:0}.po-fotos img,.po-fotos figure>i{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:var(--line)}.po-fotos figcaption{font-size:13px;margin-top:5px;line-height:1.3}.po-fotos figcaption b{display:block}.po-fotos figcaption span{color:var(--mute)}' +
      '.po-m{list-style:none;margin:0 0 16px;padding:0}.po-m li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 12px;align-items:center;padding:14px 0;border-top:1px solid var(--line)}.po-m li>b{font-size:17px}.po-m li.po-acaba>b{color:#C62828}' +
      '.po-c{display:flex;align-items:center;gap:6px}.po-c button{width:46px;height:46px;border-radius:50%;border:1.5px solid var(--ink);background:none;font:700 24px/1 Sora,system-ui,sans-serif;color:var(--ink);cursor:pointer}.po-c em{min-width:70px;text-align:center;font-style:normal;font-weight:800;font-size:20px;font-variant-numeric:tabular-nums}.po-c em small{font-weight:400;font-size:13px;color:var(--mute)}' +
      '.po-ac{justify-self:start;border:1.5px solid var(--ink);background:none;border-radius:999px;padding:9px 14px;font:600 13.5px Sora,system-ui,sans-serif;color:var(--ink);cursor:pointer}.po-ac[aria-pressed=true]{background:#C62828;border-color:#C62828;color:#fff}.po-q{justify-self:end;color:var(--mute);font-size:12.5px}.po-x{border:0;background:none;text-decoration:underline;color:inherit;font:inherit;cursor:pointer;padding:0 0 0 8px}' +
      '[data-po] button:disabled{opacity:.55}.po-gr.po-fin{background:none;color:var(--mute);border:2px dashed var(--mute);opacity:1!important;cursor:default}';
    d.head.appendChild(st);
    var api = { pinta: function () { me.jefe = !esPO() && api.jefe; pinta(); }, jefe: false, cierra: function () { S = null; AV = ''; OC = false; UB = false; me = { jefe: false }; api.jefe = false; } };
    return api;
  })();
  ACC.engancha();
  dentro() ? lista() : entra();
})();
