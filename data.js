// ============================================
// DATA.JS: Aquí añades todo el contenido
// Sin tocar ningún otro archivo
// ============================================

const SITE_CONFIG = {
  nombre: "Edu's Prehistoric Explorer",
  descripcion: "Descubre animales extintos, ecosistemas del pasado y la ciencia detrás de los fósiles.",
  version: "1.4"
};

// ============================================
// ANIMALES
// ============================================

const ANIMALES = [
  {
    id: 1,
    nombre: "Tyrannosaurus rex",
    cientifico: "Tyrannosaurus rex",
    wiki: "Tyrannosaurus rex",
    emoji: "🦖",
    estado: "extinto",
    periodo: "Cretácico tardío (69–66 Ma)",
    dieta: "Carnívoro",
    tamaño: "12–13 m",
    peso: "8.000–14.000 kg",
    habitat: "Bosques y llanuras de América del Norte",
    lugarFosil: "Wyoming, EE. UU.",
    añoDescubrimiento: 1902,
    cientifico2: "Barnum Brown",
    descripcion: "El depredador terrestre más icónico. Tenía la mordida más potente de cualquier animal terrestre conocido: hasta 57.000 N.",
    clasificacion: ["Theropoda", "Dinosauria", "Carnívoro"],
    significado: "Lagarto tirano rey",
    datos: [
      "Vivió en Laramidia, una isla-continente que hoy es el oeste de Norteamérica.",
      "Cada mano tenía solo dos dedos, pero los brazos eran muy fuertes para su tamaño.",
      "El ejemplar más completo mide unos 12,3 m. Los más grandes pudieron llegar a 13 m y casi 9 toneladas."
    ]
  },
  {
    id: 2,
    nombre: "Mamut lanudo",
    cientifico: "Mammuthus primigenius",
    wiki: "Mammuthus primigenius",
    emoji: "🦣",
    estado: "extinto",
    periodo: "Pleistoceno–Holoceno (hace 400.000–4.000 años)",
    dieta: "Herbívoro",
    tamaño: "3,4 m de altura",
    peso: "6.000 kg",
    habitat: "Tundra fría de Eurasia y América del Norte",
    lugarFosil: "Siberia, Rusia",
    añoDescubrimiento: 1799,
    cientifico2: "Johann Blumenbach",
    descripcion: "Pariente del elefante asiático. Coexistió con humanos que lo cazaron y pintaron en cuevas. El último vivió en la isla de Wrangel.",
    clasificacion: ["Proboscidea", "Mammalia", "Herbívoro"],
    significado: "Mamut primigenio (nacido primero)",
    datos: [
      "En 1796 Georges Cuvier demostró que era un elefante extinto, una idea revolucionaria: las especies podían desaparecer.",
      "Se han encontrado cuerpos congelados con pelo, piel y restos de comida en el estómago.",
      "El ADN muestra que se cruzó con el mamut colombino de Norteamérica."
    ]
  },
  {
    id: 3,
    nombre: "Megalodón",
    cientifico: "Otodus megalodon",
    wiki: "Otodus megalodon",
    emoji: "🦈",
    estado: "extinto",
    periodo: "Mioceno–Plioceno (23–3,6 Ma)",
    dieta: "Carnívoro",
    tamaño: "~15–18 m",
    peso: "~50.000–70.000 kg",
    habitat: "Océanos tropicales y templados globales",
    lugarFosil: "Múltiples localidades mundiales",
    añoDescubrimiento: 1835,
    cientifico2: "Louis Agassiz",
    descripcion: "El tiburón más grande conocido. Sus dientes, de hasta 18 cm, se encuentran en todos los continentes salvo la Antártida.",
    clasificacion: ["Chondrichthyes", "Lamniformes", "Superdepredador"],
    significado: "Diente grande",
    datos: [
      "Su esqueleto era de cartílago, así que casi solo se conservan dientes y vértebras. Por eso su tamaño y su forma se siguen discutiendo.",
      "Se calcula que mordía con una fuerza de entre 108.500 y 182.200 newtons.",
      "No era un antepasado del tiburón blanco: pertenecía a otra familia, Otodontidae."
    ]
  },
  {
    id: 4,
    nombre: "Triceratops",
    cientifico: "Triceratops horridus",
    wiki: "Triceratops horridus",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Cretácico tardío (68–66 Ma)",
    dieta: "Herbívoro",
    tamaño: "9 m de largo",
    peso: "6.000–12.000 kg",
    habitat: "Llanuras forestales de América del Norte",
    lugarFosil: "Colorado, EE. UU.",
    añoDescubrimiento: 1889,
    cientifico2: "Othniel Charles Marsh",
    descripcion: "Ceratopsio con tres cuernos y gran gola ósea. Coexistió con T. rex y es uno de los dinosaurios más reconocibles.",
    clasificacion: ["Ceratopsia", "Dinosauria", "Herbívoro"],
    significado: "Cara con tres cuernos",
    datos: [
      "Hoy se piensa que la gola y los cuernos servían sobre todo para reconocerse, atraer pareja e imponerse a los rivales.",
      "Fue uno de los últimos dinosaurios no avianos: vivió hasta la extinción de hace 66 millones de años.",
      "Algunos cráneos tienen heridas que encajan con los cuernos de otro Triceratops."
    ]
  },
  {
    id: 5,
    nombre: "Quetzalcoatlus",
    cientifico: "Quetzalcoatlus northropi",
    wiki: "Quetzalcoatlus northropi",
    emoji: "🦅",
    estado: "extinto",
    periodo: "Cretácico tardío (68–66 Ma)",
    dieta: "Carnívoro/Piscívoro",
    tamaño: "Envergadura alar de 10–12 m",
    peso: "~200–250 kg (estimado)",
    habitat: "Zonas interiores, humedales y llanuras semiáridas de América del Norte",
    lugarFosil: "Texas, EE. UU.",
    añoDescubrimiento: 1971,
    cientifico2: "Douglas A. Lawson",
    descripcion: "El animal volador más grande conocido, un pterosaurio azdárquido con cuello largo y pico sin dientes, que probablemente buscaba comida andando, como las cigüeñas.",
    clasificacion: ["Pterosauria", "Azhdarchidae", "Carnívoro"],
    significado: "Por Quetzalcóatl, el dios serpiente emplumada de los aztecas",
    datos: [
      "De la especie gigante, Q. northropi, solo se conocen unos pocos huesos de un ala; de ahí que su tamaño sea una estimación.",
      "En 2021 se nombró una segunda especie más pequeña, Q. lawsoni.",
      "En el suelo caminaba a cuatro patas, apoyando las alas plegadas."
    ]
  },
  {
    id: 6,
    nombre: "Velociraptor",
    cientifico: "Velociraptor mongoliensis",
    wiki: "Velociraptor mongoliensis",
    emoji: "🦖",
    estado: "extinto",
    periodo: "Cretácico tardío (75–71 Ma)",
    dieta: "Carnívoro",
    tamaño: "1,5–2 m de largo",
    peso: "14–20 kg",
    habitat: "Desiertos y zonas semiáridas de Asia",
    lugarFosil: "Desierto del Gobi, Mongolia",
    añoDescubrimiento: 1923,
    cientifico2: "Peter Kaisen",
    descripcion: "Pequeño dinosaurio terópodo ágil con una gran garra en forma de hoz en cada pie. Probablemente tenía plumas y cazaba presas pequeñas.",
    clasificacion: ["Theropoda", "Dromaeosauridae", "Dinosauria", "Carnívoro"],
    significado: "Ladrón veloz",
    datos: [
      "Era del tamaño de un pavo. Los «raptores» del cine se inspiraron en parientes más grandes, como Deinonychus.",
      "En 2007 se hallaron en un antebrazo las marcas donde se anclaban las plumas.",
      "En 2026 se describieron dos especies nuevas del género."
    ]
  },
  {
    id: 7,
    nombre: "Stegosaurus",
    cientifico: "Stegosaurus stenops",
    wiki: "Stegosaurus stenops",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Jurásico tardío (155–150 Ma)",
    dieta: "Herbívoro",
    tamaño: "9 m de largo",
    peso: "5.000 kg",
    habitat: "Llanuras y bosques abiertos",
    lugarFosil: "Colorado, EE. UU.",
    añoDescubrimiento: 1877,
    cientifico2: "Othniel Charles Marsh",
    descripcion: "Dinosaurio herbívoro con grandes placas óseas en la espalda y una cola con cuatro espinas defensivas llamadas thagomizer.",
    clasificacion: ["Thyreophora", "Stegosauria", "Dinosauria", "Herbívoro"],
    significado: "Lagarto con tejado",
    datos: [
      "Se han encontrado restos de más de 80 individuos.",
      "Las placas quizá servían sobre todo para exhibirse y, en segundo lugar, para regular la temperatura.",
      "También se han hallado fósiles suyos en Portugal, lo que indica que entonces había paso entre América y Europa."
    ]
  },
  {
    id: 8,
    nombre: "Brachiosaurus",
    cientifico: "Brachiosaurus altithorax",
    wiki: "Brachiosaurus altithorax",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Jurásico tardío (154–150 Ma)",
    dieta: "Herbívoro",
    tamaño: "18–22 m de largo",
    peso: "28.000–47.000 kg",
    habitat: "Bosques y llanuras cercanas a ríos",
    lugarFosil: "Colorado, EE. UU.",
    añoDescubrimiento: 1903,
    cientifico2: "Elmer Riggs",
    descripcion: "Gran dinosaurio saurópodo con cuello muy largo y patas delanteras más largas que las traseras, lo que le daba una postura inclinada hacia arriba.",
    clasificacion: ["Sauropoda", "Brachiosauridae", "Dinosauria", "Herbívoro"],
    significado: "Lagarto con brazos",
    datos: [
      "Muchas imágenes famosas de Brachiosaurus muestran en realidad a Giraffatitan, un pariente africano separado como género propio en 2009.",
      "En casi todos los demás saurópodos ocurre al revés: las patas largas son las de atrás.",
      "El ejemplar con el que se nombró la especie aún no había terminado de crecer."
    ]
  },
  {
    id: 9,
    nombre: "Spinosaurus",
    cientifico: "Spinosaurus aegyptiacus",
    wiki: "Spinosaurus aegyptiacus",
    emoji: "🦖",
    estado: "extinto",
    periodo: "Cretácico tardío (100–94 Ma)",
    dieta: "Carnívoro",
    tamaño: "14–15 m de largo",
    peso: "~7.400 kg (estimado)",
    habitat: "Ríos y zonas pantanosas",
    lugarFosil: "Egipto",
    añoDescubrimiento: 1912,
    cientifico2: "Ernst Stromer",
    descripcion: "Gran dinosaurio terópodo semiacuático con una enorme vela dorsal formada por largas espinas vertebrales. Probablemente se alimentaba principalmente de peces.",
    clasificacion: ["Theropoda", "Spinosauridae", "Dinosauria", "Carnívoro"],
    significado: "Lagarto con espinas",
    datos: [
      "Los fósiles originales se destruyeron en un bombardeo sobre Múnich en 1944.",
      "Un estudio de 2022 le calcula unos 14 m de largo y 7,4 toneladas.",
      "En 2026 se presentó una segunda especie, Spinosaurus mirabilis, hallada en Níger."
    ]
  },
  {
    id: 10,
    nombre: "Ankylosaurus",
    cientifico: "Ankylosaurus magniventris",
    wiki: "Ankylosaurus magniventris",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Cretácico tardío (68–66 Ma)",
    dieta: "Herbívoro",
    tamaño: "7 m de largo",
    peso: "6.000 kg",
    habitat: "Llanuras y bosques",
    lugarFosil: "Montana, EE. UU.",
    añoDescubrimiento: 1906,
    cientifico2: "Barnum Brown",
    descripcion: "Dinosaurio herbívoro fuertemente acorazado con placas óseas por todo el cuerpo y una gran maza en la cola para defenderse de depredadores.",
    clasificacion: ["Ankylosauria", "Ankylosauridae", "Dinosauria", "Herbívoro"],
    significado: "Lagarto fusionado",
    datos: [
      "Muchos huesos del cráneo y del cuerpo estaban soldados entre sí, y de ahí viene su nombre.",
      "Aún no se ha encontrado ningún esqueleto completo.",
      "Tenía los orificios nasales hacia los lados, algo raro entre los anquilosaurios."
    ]
  },
  {
    id: 11,
    nombre: "Diplodocus",
    cientifico: "Diplodocus longus",
    wiki: "Diplodocus longus",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Jurásico tardío (154–152 Ma)",
    dieta: "Herbívoro",
    tamaño: "25,5 m de largo",
    peso: "15.000 kg",
    habitat: "Llanuras con vegetación abundante",
    lugarFosil: "Colorado, EE. UU.",
    añoDescubrimiento: 1877,
    cientifico2: "Othniel Charles Marsh",
    descripcion: "Saurópodo de cuello largo y cola extremadamente larga, utilizado posiblemente como látigo defensivo.",
    clasificacion: ["Sauropoda", "Diplodocidae", "Dinosauria", "Herbívoro"],
    significado: "Doble viga",
    datos: [
      "El nombre se refiere a unos huesos de la parte inferior de la cola que terminan en dos puntas.",
      "Es uno de los dinosaurios más comunes de la Formación Morrison, en Norteamérica.",
      "A principios del siglo XX, Andrew Carnegie regaló copias de su esqueleto a varios museos, entre ellos el de Madrid."
    ]
  },
  {
    id: 12,
    nombre: "Allosaurus",
    cientifico: "Allosaurus fragilis",
    wiki: "Allosaurus fragilis",
    emoji: "🦖",
    estado: "extinto",
    periodo: "Jurásico tardío (156–143 Ma)",
    dieta: "Carnívoro",
    tamaño: "7,5–9 m de largo",
    peso: "2.000–3.000 kg",
    habitat: "Llanuras y bosques abiertos",
    lugarFosil: "Utah, EE. UU.",
    añoDescubrimiento: 1877,
    cientifico2: "Othniel Charles Marsh",
    descripcion: "Gran dinosaurio terópodo depredador con fuertes mandíbulas y brazos relativamente largos con tres garras.",
    clasificacion: ["Theropoda", "Allosauridae", "Dinosauria", "Carnívoro"],
    significado: "Lagarto diferente",
    datos: [
      "En la cantera Cleveland-Lloyd (Utah) aparecieron restos de al menos 46 individuos.",
      "Una vértebra de Allosaurus tiene una herida que encaja con una púa de la cola de Stegosaurus.",
      "También vivió en lo que hoy es Portugal."
    ]
  },
  {
    id: 13,
    nombre: "Pachycephalosaurus",
    cientifico: "Pachycephalosaurus wyomingensis",
    wiki: "Pachycephalosaurus wyomingensis",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Cretácico tardío (70–66 Ma)",
    dieta: "Herbívoro",
    tamaño: "4,5 m de largo",
    peso: "450 kg",
    habitat: "Bosques y llanuras",
    lugarFosil: "Wyoming, EE. UU.",
    añoDescubrimiento: 1931,
    cientifico2: "Charles W. Gilmore",
    descripcion: "Dinosaurio herbívoro conocido por su cráneo extremadamente grueso y abombado, posiblemente utilizado en combates entre individuos.",
    clasificacion: ["Ornithischia", "Pachycephalosauridae", "Dinosauria", "Herbívoro"],
    significado: "Lagarto de cabeza gruesa",
    datos: [
      "El techo de su cráneo medía hasta 22 cm de grosor.",
      "Se conoce sobre todo por cráneos; del resto del cuerpo se sabe mucho menos.",
      "Que se embistieran de cabeza como los carneros es una hipótesis que todavía se discute."
    ]
  },
  {
    id: 14,
    nombre: "Parasaurolophus",
    cientifico: "Parasaurolophus walkeri",
    wiki: "Parasaurolophus walkeri",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Cretácico tardío (76–73 Ma)",
    dieta: "Herbívoro",
    tamaño: "9,5 m de largo",
    peso: "2.500 kg",
    habitat: "Llanuras y bosques húmedos",
    lugarFosil: "Alberta, Canadá",
    añoDescubrimiento: 1922,
    cientifico2: "William Parks",
    descripcion: "Hadrosaurio con una cresta tubular muy larga en la cabeza que probablemente servía para producir sonidos o comunicación.",
    clasificacion: ["Ornithopoda", "Hadrosauridae", "Dinosauria", "Herbívoro"],
    significado: "Cercano al lagarto con cresta (Saurolophus)",
    datos: [
      "Los conductos nasales recorrían la cresta hueca, que pudo funcionar como caja de resonancia.",
      "Podía andar a dos o a cuatro patas.",
      "Se reconocen tres especies; una de ellas tenía la cresta corta y curva."
    ]
  },
  {
    id: 15,
    nombre: "Iguanodon",
    cientifico: "Iguanodon bernissartensis",
    wiki: "Iguanodon bernissartensis",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Cretácico temprano (126–122 Ma)",
    dieta: "Herbívoro",
    tamaño: "10 m de largo",
    peso: "3.500–5.000 kg",
    habitat: "Bosques y llanuras",
    lugarFosil: "Bernissart, Bélgica",
    añoDescubrimiento: 1825,
    cientifico2: "Gideon Mantell",
    descripcion: "Uno de los primeros dinosaurios descubiertos. Tenía un pulgar en forma de espina que posiblemente utilizaba para defensa.",
    clasificacion: ["Ornithopoda", "Iguanodontidae", "Dinosauria", "Herbívoro"],
    significado: "Diente de iguana",
    datos: [
      "Mantell creyó que la espina del pulgar era un cuerno y se la puso en la nariz.",
      "En 1878 aparecieron decenas de esqueletos en una mina de carbón de Bernissart, a más de 300 m de profundidad.",
      "Es uno de los tres géneros con los que Richard Owen definió el grupo Dinosauria en 1842."
    ]
  },
  {
    id: 16,
    nombre: "Compsognathus",
    cientifico: "Compsognathus longipes",
    wiki: "Compsognathus longipes",
    emoji: "🦖",
    estado: "extinto",
    periodo: "Jurásico tardío (155–150 Ma)",
    dieta: "Carnívoro",
    tamaño: "1,05 m de largo",
    peso: "3 kg",
    habitat: "Zonas costeras, lagunas y playas cálidas",
    lugarFosil: "Solnhofen, Alemania",
    añoDescubrimiento: 1859,
    cientifico2: "Johann A. Wagner",
    descripcion: "Pequeño dinosaurio terópodo carnívoro, uno de los dinosaurios más pequeños conocidos. Probablemente cazaba pequeños lagartos y mamíferos.",
    clasificacion: ["Theropoda", "Compsognathidae", "Dinosauria", "Carnívoro"],
    significado: "Mandíbula elegante",
    datos: [
      "Solo se conocen dos esqueletos buenos: uno alemán y otro francés.",
      "Los dos conservan restos de lagartijas en el vientre, así que se sabe con certeza qué comían.",
      "El ejemplar alemán, del tamaño de un pollo, era probablemente joven."
    ]
  },
  {
    id: 17,
    nombre: "Argentinosaurus",
    cientifico: "Argentinosaurus huinculensis",
    wiki: "Argentinosaurus huinculensis",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Cretácico temprano (~111 Ma)",
    dieta: "Herbívoro",
    tamaño: "30–35 m de largo",
    peso: "65.000–80.000 kg (estimado)",
    habitat: "Llanuras con vegetación y zonas cercanas a ríos",
    lugarFosil: "Neuquén, Patagonia, Argentina",
    añoDescubrimiento: 1987,
    cientifico2: "Guillermo Heredia",
    descripcion: "Gigantesco dinosaurio saurópodo considerado uno de los animales terrestres más grandes que han existido. Vivía en grandes llanuras del Cretácico.",
    clasificacion: ["Sauropoda", "Titanosauria", "Dinosauria", "Herbívoro"],
    significado: "Lagarto de Argentina",
    datos: [
      "Su primer hueso lo encontró un ganadero en su finca en 1987, y al principio pareció un tronco petrificado.",
      "Según un modelo por ordenador, no pasaba de unos 7 km/h.",
      "Durante años se le atribuyeron 97–94 millones de años, pero un estudio de 2026 data esas rocas en el Cretácico temprano."
    ]
  },
  {
    id: 18,
    nombre: "Mosasaurus",
    cientifico: "Mosasaurus hoffmannii",
    wiki: "Mosasaurus hoffmannii",
    emoji: "🦎",
    estado: "extinto",
    periodo: "Cretácico tardío (82–66 Ma)",
    dieta: "Carnívoro",
    tamaño: "Hasta unos 12 m de largo",
    peso: "~10.000 kg (estimado)",
    habitat: "Océanos cálidos",
    lugarFosil: "Maastricht, Países Bajos",
    añoDescubrimiento: 1764,
    cientifico2: "Trabajadores de cantera cerca del río Mosa",
    descripcion: "Gran reptil marino depredador con cuerpo alargado, cola potente y fuertes mandíbulas con dientes afilados.",
    clasificacion: ["Squamata", "Mosasauridae", "Reptilia", "Carnívoro"],
    significado: "Lagarto del río Mosa",
    datos: [
      "Su cráneo, hallado en Maastricht en el siglo XVIII, se tomó primero por el de un cocodrilo o una ballena.",
      "Ayudó a Cuvier a defender que existían especies extintas.",
      "No era un dinosaurio: sus parientes vivos más cercanos son los varanos o las serpientes."
    ]
  },
  {
    id: 19,
    nombre: "Deinonychus",
    cientifico: "Deinonychus antirrhopus",
    wiki: "Deinonychus antirrhopus",
    emoji: "🦖",
    estado: "extinto",
    periodo: "Cretácico (115–98 Ma)",
    dieta: "Carnívoro",
    tamaño: "3,4 m de largo",
    peso: "70–100 kg",
    habitat: "Bosques y llanuras",
    lugarFosil: "Montana, EE. UU.",
    añoDescubrimiento: 1964,
    cientifico2: "John Ostrom",
    descripcion: "Dinosaurio terópodo ágil con una gran garra curva en el pie utilizada para cazar. Pesaba más o menos como una persona.",
    clasificacion: ["Theropoda", "Dromaeosauridae", "Dinosauria", "Carnívoro"],
    significado: "Garra terrible",
    datos: [
      "Su estudio en los años sesenta cambió la imagen de los dinosaurios: de torpes y lentos a activos y ágiles.",
      "Sirvió de modelo para los «raptores» de «Parque Jurásico».",
      "Abrió el debate sobre si los dinosaurios tenían la sangre caliente."
    ]
  },
  {
    id: 20,
    nombre: "Plesiosaurus",
    cientifico: "Plesiosaurus dolichodeirus",
    wiki: "Plesiosaurus dolichodeirus",
    emoji: "🦎",
    estado: "extinto",
    periodo: "Jurásico temprano (201–175 Ma)",
    dieta: "Carnívoro",
    tamaño: "3–5 m de largo",
    peso: "450 kg",
    habitat: "Océanos",
    lugarFosil: "Inglaterra",
    añoDescubrimiento: 1823,
    cientifico2: "Mary Anning",
    descripcion: "Reptil marino con cuello muy largo, cabeza pequeña y cuatro grandes aletas para nadar. Inspiró la leyenda del monstruo del Lago Ness.",
    clasificacion: ["Plesiosauria", "Sauropterygia", "Reptilia", "Carnívoro"],
    significado: "Cercano al lagarto",
    datos: [
      "El esqueleto casi completo que halló Mary Anning en 1823 era tan raro que Cuvier sospechó que era falso.",
      "Hoy solo se acepta una especie: Plesiosaurus dolichodeirus.",
      "No era un dinosaurio, sino un reptil marino de otro grupo."
    ]
  },
  {
    id: 21,
    nombre: "Dimetrodon",
    cientifico: "Dimetrodon grandis",
    wiki: "Dimetrodon grandis",
    emoji: "🦎",
    estado: "extinto",
    periodo: "Pérmico temprano (295–272 Ma)",
    dieta: "Carnívoro",
    tamaño: "3 m de largo",
    peso: "250 kg",
    habitat: "Zonas pantanosas",
    lugarFosil: "Texas, EE. UU.",
    añoDescubrimiento: 1878,
    cientifico2: "Edward Drinker Cope",
    descripcion: "Animal con una gran vela dorsal formada por espinas vertebrales, probablemente usada para regular la temperatura corporal. No era un dinosaurio sino un sinápsido, más emparentado con los mamíferos.",
    clasificacion: ["Synapsida", "Sphenacodontidae", "Carnívoro"],
    significado: "Dos medidas de dientes",
    datos: [
      "Se extinguió unos 40 millones de años antes de que aparecieran los primeros dinosaurios.",
      "Se han nombrado más de una docena de especies, de entre 1,7 y 4,6 m.",
      "También se han encontrado fósiles suyos en Alemania."
    ]
  },
  {
    id: 22,
    nombre: "Dodo",
    cientifico: "Raphus cucullatus",
    wiki: "Raphus cucullatus",
    emoji: "🦤",
    estado: "extinto",
    periodo: "Holoceno (extinto en el siglo XVII)",
    dieta: "Omnívoro",
    tamaño: "63–75 cm de alto",
    peso: "10–18 kg",
    habitat: "Bosques tropicales",
    lugarFosil: "Isla Mauricio",
    añoDescubrimiento: 1598,
    cientifico2: "Marineros neerlandeses",
    descripcion: "Ave no voladora que se extinguió poco después de la llegada de los humanos a su isla. Se convirtió en símbolo de la extinción causada por el ser humano.",
    clasificacion: ["Aves", "Columbiformes", "Raphidae", "Omnívoro"],
    significado: "Raphus cucullatus: «con capucha», por las plumas de la cabeza",
    datos: [
      "Era pariente de las palomas. Su familiar vivo más cercano es la paloma de Nicobar.",
      "Las ilustraciones del siglo XVII no coinciden entre sí, así que su aspecto exacto no se conoce.",
      "Solo se conservan tejidos blandos de un ejemplar, guardado en Oxford."
    ]
  },
  {
    id: 23,
    nombre: "Elefante africano",
    cientifico: "Loxodonta africana",
    wiki: "Loxodonta africana",
    emoji: "🐘",
    estado: "viviente",
    periodo: "Actual (Holoceno)",
    dieta: "Herbívoro",
    tamaño: "6–7 m de largo",
    peso: "4.000–7.000 kg",
    habitat: "Sabana africana",
    lugarFosil: "África",
    añoDescubrimiento: 1758,
    cientifico2: "Carl Linnaeus",
    descripcion: "El animal terrestre más grande que vive actualmente. Pariente vivo del mamut lanudo.",
    clasificacion: ["Mammalia", "Proboscidea", "Elephantidae", "Herbívoro"],
    significado: "Dientes en forma de rombo (Loxodonta)",
    datos: [
      "Un adulto come unos 150 kg de plantas y bebe unos 230 litros de agua al día.",
      "Sus grandes orejas le ayudan a perder calor.",
      "El mayor ejemplar registrado medía 3,96 m de alto y pesaba unas 10,4 toneladas."
    ]
  },
  {
    id: 24,
    nombre: "Jirafa",
    cientifico: "Giraffa camelopardalis",
    wiki: "Giraffa camelopardalis",
    emoji: "🦒",
    estado: "viviente",
    periodo: "Actual (Holoceno)",
    dieta: "Herbívoro",
    tamaño: "4,3–5,7 m de alto",
    peso: "800–1.200 kg",
    habitat: "Sabana africana",
    lugarFosil: "África",
    añoDescubrimiento: 1758,
    cientifico2: "Carl Linnaeus",
    descripcion: "El animal terrestre más alto del mundo, conocido por su largo cuello y manchas características.",
    clasificacion: ["Mammalia", "Artiodactyla", "Giraffidae", "Herbívoro"],
    significado: "Camello leopardo (camelopardalis)",
    datos: [
      "Su cuello tiene siete vértebras, las mismas que el nuestro, pero muy alargadas.",
      "Muchos científicos reconocen hoy cuatro especies de jirafa en lugar de una.",
      "En 2016 se calculaba que quedaban unas 97.000 en total."
    ]
  },
  {
    id: 25,
    nombre: "León",
    cientifico: "Panthera leo",
    wiki: "Panthera leo",
    emoji: "🦁",
    estado: "viviente",
    periodo: "Actual (Holoceno)",
    dieta: "Carnívoro",
    tamaño: "2–3,3 m de largo",
    peso: "150–250 kg",
    habitat: "Sabana y praderas",
    lugarFosil: "África",
    añoDescubrimiento: 1758,
    cientifico2: "Carl Linnaeus",
    descripcion: "Gran felino social que vive en grupos llamados manadas y es uno de los principales depredadores de África.",
    clasificacion: ["Mammalia", "Carnivora", "Felidae", "Carnívoro"],
    significado: "Panthera leo: «león»",
    datos: [
      "Hace unos miles de años también vivía en el sureste de Europa y en gran parte de Asia.",
      "Hoy quedan poblaciones en África subsahariana y una pequeña en la India.",
      "Las hembras de una manada son parientes entre sí y suelen cazar juntas."
    ]
  },
  {
    id: 26,
    nombre: "Cocodrilo del Nilo",
    cientifico: "Crocodylus niloticus",
    wiki: "Crocodylus niloticus",
    emoji: "🐊",
    estado: "viviente",
    periodo: "Actual (Holoceno)",
    dieta: "Carnívoro",
    tamaño: "4–5 m de largo",
    peso: "500–750 kg",
    habitat: "Ríos y lagos",
    lugarFosil: "África",
    añoDescubrimiento: 1768,
    cientifico2: "Josephus Laurenti",
    descripcion: "Gran reptil semiacuático con fuertes mandíbulas y el mayor depredador de África. Su grupo ya existía en tiempos de los dinosaurios, aunque su especie es mucho más reciente.",
    clasificacion: ["Reptilia", "Crocodylia", "Crocodylidae", "Carnívoro"],
    significado: "Cocodrilo del Nilo",
    datos: [
      "Vive en 26 países africanos.",
      "Los mayores ejemplares registrados superan los 6 m y los 1.000 kg.",
      "Las hembras son alrededor de un 30 % más pequeñas que los machos."
    ]
  },
  {
    id: 27,
    nombre: "Pingüino emperador",
    cientifico: "Aptenodytes forsteri",
    wiki: "Aptenodytes forsteri",
    emoji: "🐧",
    estado: "viviente",
    periodo: "Actual (Holoceno)",
    dieta: "Carnívoro",
    tamaño: "1,1 m de alto",
    peso: "22–45 kg",
    habitat: "Antártida",
    lugarFosil: "Antártida",
    añoDescubrimiento: 1844,
    cientifico2: "George Robert Gray",
    descripcion: "El pingüino más grande del mundo, adaptado a temperaturas extremadamente frías. Incuba los huevos en pleno invierno antártico.",
    clasificacion: ["Aves", "Sphenisciformes", "Spheniscidae", "Carnívoro"],
    significado: "Buceador sin alas de Forster (Aptenodytes forsteri)",
    datos: [
      "Puede bajar a 535 m de profundidad y aguantar unos 20 minutos bajo el agua.",
      "Sus huesos son macizos, lo que le ayuda a soportar la presión.",
      "El macho incuba el huevo sobre los pies durante unos dos meses sin comer."
    ]
  },
  {
    id: 28,
    nombre: "Carnotaurus",
    cientifico: "Carnotaurus sastrei",
    wiki: "Carnotaurus sastrei",
    emoji: "🦖",
    estado: "extinto",
    periodo: "Cretácico tardío (69–66 Ma)",
    dieta: "Carnívoro",
    tamaño: "7,5–8 m de largo",
    peso: "1.300–2.100 kg",
    habitat: "Llanuras y bosques de América del Sur",
    lugarFosil: "Chubut, Patagonia, Argentina",
    añoDescubrimiento: 1984,
    cientifico2: "José Bonaparte",
    descripcion: "Terópodo único con dos cuernos sobre los ojos, el único dinosaurio carnívoro conocido con esta característica. Tenía brazos extremadamente reducidos, incluso más que el T. rex.",
    clasificacion: ["Theropoda", "Abelisauridae", "Dinosauria", "Carnívoro"],
    significado: "Toro carnívoro",
    datos: [
      "Se conoce por un solo esqueleto, muy bien conservado.",
      "El fósil guarda impresiones de la piel, cubierta de escamas y sin rastro de plumas.",
      "Los músculos de la cola le permitían correr muy rápido en línea recta."
    ]
  },
  {
    id: 29,
    nombre: "Therizinosaurus",
    cientifico: "Therizinosaurus cheloniformis",
    wiki: "Therizinosaurus cheloniformis",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Cretácico tardío (70–66 Ma)",
    dieta: "Herbívoro",
    tamaño: "9–10 m de largo",
    peso: "3.000–5.000 kg",
    habitat: "Bosques y zonas con vegetación densa de Asia",
    lugarFosil: "Desierto del Gobi, Mongolia",
    añoDescubrimiento: 1948,
    cientifico2: "Evgeny Maleev",
    descripcion: "Dinosaurio terópodo herbívoro con las garras más largas conocidas: solo el hueso medía más de 50 cm. Pese a pertenecer al grupo de los carnívoros, evolucionó hacia una dieta de plantas.",
    clasificacion: ["Theropoda", "Therizinosauria", "Dinosauria", "Herbívoro"],
    significado: "Lagarto guadaña",
    datos: [
      "Al principio se creyó que sus garras eran de una especie de tortuga gigante.",
      "Usaba las garras probablemente para acercar ramas, no para cazar.",
      "Medía 4 o 5 m de alto y tenía pico y un vientre muy ancho."
    ]
  },
  {
    id: 30,
    nombre: "Ichthyosaurus",
    cientifico: "Ichthyosaurus communis",
    wiki: "Ichthyosaurus communis",
    emoji: "🐬",
    estado: "extinto",
    periodo: "Jurásico temprano (200–190 Ma)",
    dieta: "Carnívoro",
    tamaño: "2–3,5 m de largo",
    peso: "90–200 kg",
    habitat: "Océanos del Jurásico temprano",
    lugarFosil: "Dorset, Inglaterra",
    añoDescubrimiento: 1821,
    cientifico2: "Mary Anning",
    descripcion: "Reptil marino con forma similar a un delfín moderno, resultado de la evolución convergente. Mary Anning y su hermano Joseph hallaron un célebre esqueleto de ictiosaurio en Lyme Regis hacia 1811–1812, cuando ella tenía unos 12 años.",
    clasificacion: ["Reptilia", "Ichthyosauria", "Carnívoro"],
    significado: "Lagarto pez",
    datos: [
      "Paría crías vivas en el agua: se han hallado fósiles con embriones dentro.",
      "Se han encontrado restos en Inglaterra, Bélgica, Alemania, Portugal y España.",
      "No era pez ni delfín: era un reptil que respiraba aire."
    ]
  },
  {
    id: 31,
    nombre: "Pteranodon",
    cientifico: "Pteranodon longiceps",
    wiki: "Pteranodon longiceps",
    emoji: "🦅",
    estado: "extinto",
    periodo: "Cretácico tardío (86–84 Ma)",
    dieta: "Carnívoro (peces)",
    tamaño: "Envergadura de 6–7 m",
    peso: "20–25 kg",
    habitat: "Costas y mares interiores de América del Norte",
    lugarFosil: "Kansas, EE. UU.",
    añoDescubrimiento: 1876,
    cientifico2: "Othniel Charles Marsh",
    descripcion: "El pterosaurio más conocido, con una gran cresta ósea en la cabeza y sin dientes. Planeaba sobre el Mar de Niobrara en busca de peces, como hacen hoy los albatros.",
    clasificacion: ["Pterosauria", "Pteranodontidae", "Piscívoro"],
    significado: "Ala sin dientes",
    datos: [
      "Se conocen unos 1.200 ejemplares, más que de ningún otro pterosaurio.",
      "Los machos eran mayores que las hembras y tenían la cresta más larga.",
      "No era un dinosaurio, aunque los pterosaurios son sus parientes cercanos."
    ]
  },
  {
    id: 32,
    nombre: "Smilodon",
    cientifico: "Smilodon fatalis",
    wiki: "Smilodon fatalis",
    emoji: "🐆",
    estado: "extinto",
    periodo: "Pleistoceno (2,5 Ma – hace 10.000 años)",
    dieta: "Carnívoro",
    tamaño: "1,7–2,5 m de largo",
    peso: "160–280 kg",
    habitat: "Praderas y bosques de América",
    lugarFosil: "La Brea, California, EE. UU.",
    añoDescubrimiento: 1868,
    cientifico2: "Joseph Leidy",
    descripcion: "El felino dientes de sable más famoso. Sus caninos superiores medían hasta 28 cm. Miles de especímenes han sido recuperados de los pozos de alquitrán de La Brea en Los Ángeles.",
    clasificacion: ["Mammalia", "Carnivora", "Felidae", "Carnívoro"],
    significado: "Diente cuchillo",
    datos: [
      "No era un tigre: su rama se separó de la de los felinos actuales hace unos 20 millones de años.",
      "Hubo tres especies. La mayor, S. populator, vivió en Sudamérica.",
      "Era mucho más robusto que un león y tenía la cola corta."
    ]
  },
{
  "id": 33,
  "nombre": "Giganotosaurus",
  "cientifico": "Giganotosaurus carolinii",
  "wiki": "Giganotosaurus",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Cretácico temprano (111–106 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "12–13 m",
  "peso": "4.200–13.800 kg (según el estudio)",
  "habitat": "Llanuras con ríos de la Patagonia",
  "lugarFosil": "Neuquén, Argentina",
  "añoDescubrimiento": 1993,
  "cientifico2": "Rubén Carolini",
  "descripcion": "Uno de los mayores carnívoros terrestres conocidos, comparable al T. rex. Lo encontró un aficionado a los fósiles cerca de Villa El Chocón.",
  "clasificacion": [
    "Theropoda",
    "Carcharodontosauridae",
    "Dinosauria",
    "Carnívoro"
  ],
  "significado": "Lagarto gigante del sur",
  "datos": [
    "El primer esqueleto estaba completo en casi un 70 %.",
    "Su cráneo medía entre 1,5 y 1,8 m.",
    "Se creía que vivió hace 99–97 millones de años, pero un estudio de 2026 data sus rocas en torno a los 111 millones."
  ]
},
{
  "id": 34,
  "nombre": "Carcharodontosaurus",
  "cientifico": "Carcharodontosaurus saharicus",
  "wiki": "Carcharodontosaurus",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Cretácico medio (100–94 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "12–13 m",
  "peso": "6.000–8.000 kg (estimado)",
  "habitat": "Manglares y ríos del norte de África",
  "lugarFosil": "Marruecos y Argelia",
  "añoDescubrimiento": 1925,
  "cientifico2": "Charles Depéret y Justin Savornin",
  "descripcion": "Su nombre significa «lagarto de dientes de tiburón». Tenía un cráneo de más de 1,5 m y dientes afilados como cuchillas.",
  "clasificacion": [
    "Theropoda",
    "Carcharodontosauridae",
    "Dinosauria",
    "Carnívoro"
  ],
  "significado": "Lagarto con dientes de tiburón",
  "datos": [
    "El esqueleto hallado en Egipto se destruyó en la Segunda Guerra Mundial.",
    "En 2025, gracias a fotos antiguas, ese esqueleto se reconoció como otro género: Tameryraptor.",
    "Compartió territorio con Spinosaurus en el norte de África."
  ]
},
{
  "id": 35,
  "nombre": "Utahraptor",
  "cientifico": "Utahraptor ostrommaysi",
  "wiki": "Utahraptor",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Cretácico temprano (139–135 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "6–7 m",
  "peso": "~500 kg",
  "habitat": "Llanuras con ríos del oeste de Norteamérica",
  "lugarFosil": "Utah, EE. UU.",
  "añoDescubrimiento": 1991,
  "cientifico2": "James Kirkland",
  "descripcion": "El mayor dromeosáurido conocido, la familia de Velociraptor. Su garra en forma de hoz medía unos 24 cm y confirmó que los «raptores» podían ser enormes.",
  "clasificacion": [
    "Theropoda",
    "Dromaeosauridae",
    "Dinosauria",
    "Carnívoro"
  ],
  "significado": "Depredador de Utah",
  "datos": [
    "Su nombre rinde homenaje, entre otros, a John Ostrom, que estudió a Deinonychus.",
    "Se han encontrado restos de individuos de distintas edades.",
    "Vivió decenas de millones de años antes que Velociraptor."
  ]
},
{
  "id": 36,
  "nombre": "Oviraptor",
  "cientifico": "Oviraptor philoceratops",
  "wiki": "Oviraptor",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Cretácico tardío (75–71 Ma)",
  "dieta": "Omnívoro",
  "tamaño": "1,6 m",
  "peso": "30–40 kg",
  "habitat": "Desiertos y zonas semiáridas de Asia",
  "lugarFosil": "Desierto del Gobi, Mongolia",
  "añoDescubrimiento": 1923,
  "cientifico2": "Expedición de Roy Chapman Andrews",
  "descripcion": "Su nombre significa «ladrón de huevos» porque apareció junto a un nido. Después se descubrió que esos huevos eran de un oviraptórido y que estos dinosaurios incubaban sus nidos.",
  "clasificacion": [
    "Theropoda",
    "Oviraptoridae",
    "Dinosauria",
    "Omnívoro"
  ],
  "significado": "Ladrón de huevos",
  "datos": [
    "No tenía dientes, sino un pico duro.",
    "Solo se conoce con seguridad un esqueleto parcial, hallado junto a un nido de unos quince huevos.",
    "Probablemente llevaba una cresta en la cabeza."
  ]
},
{
  "id": 37,
  "nombre": "Protoceratops",
  "cientifico": "Protoceratops andrewsi",
  "wiki": "Protoceratops",
  "emoji": "🦕",
  "estado": "extinto",
  "periodo": "Cretácico tardío (75–71 Ma)",
  "dieta": "Herbívoro",
  "tamaño": "2–2,5 m",
  "peso": "62–104 kg",
  "habitat": "Desiertos y dunas de Asia",
  "lugarFosil": "Desierto del Gobi, Mongolia",
  "añoDescubrimiento": 1922,
  "cientifico2": "Roy Chapman Andrews",
  "descripcion": "Ceratopsio pequeño con gola y sin cuernos. Es famoso por el fósil de «los dinosaurios luchadores», un Protoceratops atrapado por un Velociraptor.",
  "clasificacion": [
    "Ceratopsia",
    "Protoceratopsidae",
    "Dinosauria",
    "Herbívoro"
  ],
  "significado": "Primera cara con cuernos",
  "datos": [
    "Los jóvenes podían caminar a dos patas y los adultos iban sobre todo a cuatro.",
    "Hay dos especies: una de Mongolia y otra, mayor, del norte de China.",
    "La gola servía probablemente para exhibirse ante los demás."
  ]
},
{
  "id": 38,
  "nombre": "Baryonyx",
  "cientifico": "Baryonyx walkeri",
  "wiki": "Baryonyx",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Cretácico temprano (130–125 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "7,5–10 m",
  "peso": "1.200–1.700 kg",
  "habitat": "Ríos y llanuras inundables",
  "lugarFosil": "Surrey, Inglaterra",
  "añoDescubrimiento": 1983,
  "cientifico2": "William Walker",
  "descripcion": "Terópodo de hocico alargado como el de un cocodrilo y una gran garra de unos 30 cm en el pulgar. Entre sus restos se hallaron escamas de peces.",
  "clasificacion": [
    "Theropoda",
    "Spinosauridae",
    "Dinosauria",
    "Carnívoro"
  ],
  "significado": "Garra pesada",
  "datos": [
    "Lo encontró en 1983 un buscador de fósiles aficionado, William Walker.",
    "Dentro del esqueleto había escamas de pez y huesos de un joven iguanodóntido.",
    "El primer ejemplar quizá no había terminado de crecer."
  ]
},
{
  "id": 39,
  "nombre": "Coelophysis",
  "cientifico": "Coelophysis bauri",
  "wiki": "Coelophysis",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Triásico tardío (215–201 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "3 m",
  "peso": "15–25 kg",
  "habitat": "Llanuras con ríos del oeste de Pangea",
  "lugarFosil": "Nuevo México, EE. UU.",
  "añoDescubrimiento": 1881,
  "cientifico2": "David Baldwin",
  "descripcion": "Dinosaurio ligero y ágil, de huesos huecos. En Ghost Ranch se halló un depósito con quizá más de mil individuos juntos.",
  "clasificacion": [
    "Theropoda",
    "Coelophysidae",
    "Dinosauria",
    "Carnívoro"
  ],
  "significado": "Forma hueca",
  "datos": [
    "Es uno de los dinosaurios de los que más ejemplares se conocen.",
    "Un cráneo viajó al espacio en 1998, a bordo del transbordador Endeavour.",
    "Es el fósil oficial del estado de Nuevo México."
  ]
},
{
  "id": 40,
  "nombre": "Herrerasaurus",
  "cientifico": "Herrerasaurus ischigualastensis",
  "wiki": "Herrerasaurus",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Triásico tardío (231 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "3–6 m",
  "peso": "150–350 kg",
  "habitat": "Llanuras con ríos del sur de Pangea",
  "lugarFosil": "San Juan, Argentina",
  "añoDescubrimiento": 1958,
  "cientifico2": "Victorino Herrera",
  "descripcion": "Uno de los primeros dinosaurios depredadores. Lleva el nombre del campesino que lo encontró, Victorino Herrera.",
  "clasificacion": [
    "Saurischia",
    "Herrerasauridae",
    "Dinosauria",
    "Carnívoro"
  ],
  "significado": "Lagarto de Herrera",
  "datos": [
    "En 1988 apareció un esqueleto casi completo con su cráneo.",
    "Los científicos discutieron durante años si era un terópodo, otro tipo de dinosaurio o ni siquiera un dinosaurio.",
    "Convivió con Eoraptor en el Valle de la Luna."
  ]
},
{
  "id": 41,
  "nombre": "Eoraptor",
  "cientifico": "Eoraptor lunensis",
  "wiki": "Eoraptor",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Triásico tardío (231 Ma)",
  "dieta": "Omnívoro",
  "tamaño": "1–1,7 m",
  "peso": "~10 kg",
  "habitat": "Llanuras del sur de Pangea",
  "lugarFosil": "San Juan, Argentina",
  "añoDescubrimiento": 1991,
  "cientifico2": "Paul Sereno",
  "descripcion": "Pequeño y ágil, es de los dinosaurios más antiguos conocidos. Su nombre significa «ladrón del amanecer» y se halló en el Valle de la Luna.",
  "clasificacion": [
    "Sauropodomorpha",
    "Dinosauria",
    "Omnívoro"
  ],
  "significado": "Ladrón del amanecer",
  "datos": [
    "Tenía dientes de distintas formas, por lo que se piensa que comía de todo.",
    "Hoy se le considera pariente temprano de los saurópodos gigantes.",
    "El nombre de la especie, lunensis, viene del Valle de la Luna."
  ]
},
{
  "id": 42,
  "nombre": "Archaeopteryx",
  "cientifico": "Archaeopteryx lithographica",
  "wiki": "Archaeopteryx",
  "emoji": "🐦",
  "estado": "extinto",
  "periodo": "Jurásico tardío (150 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "~50 cm",
  "peso": "0,8–1 kg",
  "habitat": "Islas tropicales y lagunas de un archipiélago europeo",
  "lugarFosil": "Solnhofen, Alemania",
  "añoDescubrimiento": 1861,
  "cientifico2": "Hermann von Meyer",
  "descripcion": "Mezcla de dinosaurio y ave: tenía plumas, alas, dientes y una larga cola ósea. Su hallazgo, dos años después de «El origen de las especies», apoyó la evolución.",
  "clasificacion": [
    "Avialae",
    "Archaeopterygidae",
    "Dinosauria",
    "Carnívoro"
  ],
  "significado": "Ala antigua",
  "datos": [
    "Vivió cuando Europa era un archipiélago en un mar cálido y poco profundo.",
    "En 2025 se describió el ejemplar número 14, muy completo, guardado en Chicago.",
    "Ya no es el pariente de las aves más antiguo que se conoce."
  ]
},
{
  "id": 43,
  "nombre": "Microraptor",
  "cientifico": "Microraptor gui",
  "wiki": "Microraptor",
  "emoji": "🐦",
  "estado": "extinto",
  "periodo": "Cretácico temprano (120 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "0,8–1 m",
  "peso": "~1 kg",
  "habitat": "Bosques con lagos del este de Asia",
  "lugarFosil": "Liaoning, China",
  "añoDescubrimiento": 2000,
  "cientifico2": "Xu Xing y colegas",
  "descripcion": "Dinosaurio con plumas largas en brazos y patas, como si tuviera cuatro alas. Los análisis de sus plumas sugieren un plumaje negro iridiscente.",
  "clasificacion": [
    "Theropoda",
    "Dromaeosauridae",
    "Dinosauria",
    "Carnívoro"
  ],
  "significado": "Pequeño ladrón",
  "datos": [
    "En el vientre de varios ejemplares hay restos de aves, peces, lagartos y mamíferos.",
    "Se han nombrado tres especies, pero podrían ser una sola.",
    "Es uno de los fósiles que mejor muestran la relación entre dinosaurios y aves."
  ]
},
{
  "id": 44,
  "nombre": "Maiasaura",
  "cientifico": "Maiasaura peeblesorum",
  "wiki": "Maiasaura",
  "emoji": "🦕",
  "estado": "extinto",
  "periodo": "Cretácico tardío (76–75 Ma)",
  "dieta": "Herbívoro",
  "tamaño": "9 m",
  "peso": "3.000–4.000 kg",
  "habitat": "Llanuras de América del Norte",
  "lugarFosil": "Montana, EE. UU.",
  "añoDescubrimiento": 1978,
  "cientifico2": "Jack Horner y Bob Makela",
  "descripcion": "Su nombre significa «buena madre lagarto». Sus nidos con crías demostraron que algunos dinosaurios cuidaban de sus pequeños.",
  "clasificacion": [
    "Ornithopoda",
    "Hadrosauridae",
    "Dinosauria",
    "Herbívoro"
  ],
  "significado": "Buena madre lagarto",
  "datos": [
    "Llevaba comida a las crías mientras seguían en el nido.",
    "En 1985 un trozo de hueso y otro de cáscara de huevo viajaron al espacio.",
    "Es el fósil oficial del estado de Montana."
  ]
},
{
  "id": 45,
  "nombre": "Albertosaurus",
  "cientifico": "Albertosaurus sarcophagus",
  "wiki": "Albertosaurus",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Cretácico tardío (~71 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "8–9 m",
  "peso": "1.300–2.500 kg",
  "habitat": "Llanuras costeras de América del Norte",
  "lugarFosil": "Alberta, Canadá",
  "añoDescubrimiento": 1884,
  "cientifico2": "Joseph Burr Tyrrell",
  "descripcion": "Tiranosáurido más ligero que el T. rex y de patas proporcionalmente largas. Un yacimiento con muchos individuos sugiere que quizá vivían en grupo.",
  "clasificacion": [
    "Theropoda",
    "Tyrannosauridae",
    "Dinosauria",
    "Carnívoro"
  ],
  "significado": "Lagarto de Alberta",
  "datos": [
    "Tenía dos dedos en cada mano, buen olfato y visión frontal.",
    "El yacimiento con muchos individuos juntos lo descubrió Barnum Brown en 1910.",
    "Vivió unos pocos millones de años antes que el T. rex."
  ]
},
{
  "id": 46,
  "nombre": "Tarbosaurus",
  "cientifico": "Tarbosaurus bataar",
  "wiki": "Tarbosaurus",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Cretácico tardío (70 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "10 m",
  "peso": "4.000–5.000 kg",
  "habitat": "Llanuras con ríos de Asia",
  "lugarFosil": "Desierto del Gobi, Mongolia",
  "añoDescubrimiento": 1946,
  "cientifico2": "Expedición soviético-mongola",
  "descripcion": "El gran tiranosáurido asiático, muy parecido al T. rex pero con brazos aún más cortos.",
  "clasificacion": [
    "Theropoda",
    "Tyrannosauridae",
    "Dinosauria",
    "Carnívoro"
  ],
  "significado": "Lagarto alarmante",
  "datos": [
    "Al principio se clasificó como una especie de Tyrannosaurus.",
    "Se conocen decenas de ejemplares, varios con el cráneo completo.",
    "En 2013 Estados Unidos devolvió a Mongolia un esqueleto sacado de contrabando."
  ]
},
{
  "id": 47,
  "nombre": "Gallimimus",
  "cientifico": "Gallimimus bullatus",
  "wiki": "Gallimimus",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Cretácico tardío (70 Ma)",
  "dieta": "Omnívoro",
  "tamaño": "~6 m",
  "peso": "400–490 kg",
  "habitat": "Llanuras con ríos de Asia",
  "lugarFosil": "Desierto del Gobi, Mongolia",
  "añoDescubrimiento": 1964,
  "cientifico2": "Expediciones polaco-mongolas",
  "descripcion": "Ornitomimosaurio parecido a un avestruz, de patas largas y sin dientes. Podía correr muy rápido.",
  "clasificacion": [
    "Theropoda",
    "Ornithomimidae",
    "Dinosauria",
    "Omnívoro"
  ],
  "significado": "Imitador de gallina",
  "datos": [
    "Es el mayor ornitomímido conocido: medía unos 6 m y casi 2 m de alto en la cadera.",
    "Se han hallado ejemplares de distintas edades, así que se sabe cómo crecía.",
    "Protagoniza una famosa estampida en «Parque Jurásico»."
  ]
},
{
  "id": 48,
  "nombre": "Dilophosaurus",
  "cientifico": "Dilophosaurus wetherilli",
  "wiki": "Dilophosaurus",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Jurásico temprano (~186 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "~7 m",
  "peso": "~400 kg",
  "habitat": "Llanuras con ríos del oeste de Pangea",
  "lugarFosil": "Arizona, EE. UU.",
  "añoDescubrimiento": 1940,
  "cientifico2": "Jesse Williams y Samuel Welles",
  "descripcion": "Tenía dos crestas finas sobre el cráneo. La gola y el veneno que muestra «Parque Jurásico» son invención de la película.",
  "clasificacion": [
    "Theropoda",
    "Dilophosauridae",
    "Dinosauria",
    "Carnívoro"
  ],
  "significado": "Lagarto de dos crestas",
  "datos": [
    "Lo encontró en 1940 Jesse Williams, un navajo de Arizona.",
    "Primero se llamó Megalosaurus; al ver sus crestas en otro ejemplar se le dio nombre propio en 1970.",
    "Un estudio reciente le calcula unos 186 millones de años."
  ]
},
{
  "id": 49,
  "nombre": "Apatosaurus",
  "cientifico": "Apatosaurus ajax",
  "wiki": "Apatosaurus",
  "emoji": "🦕",
  "estado": "extinto",
  "periodo": "Jurásico tardío (152–151 Ma)",
  "dieta": "Herbívoro",
  "tamaño": "21–23 m",
  "peso": "16.000–22.000 kg",
  "habitat": "Llanuras con ríos de América del Norte",
  "lugarFosil": "Colorado, Utah y Wyoming, EE. UU.",
  "añoDescubrimiento": 1877,
  "cientifico2": "Othniel Charles Marsh",
  "descripcion": "Su nombre significa «lagarto engañoso». Marsh bautizó también «Brontosaurus»; durante un siglo se consideró un nombre sobrante y un estudio de 2015 lo rescató como género distinto.",
  "clasificacion": [
    "Sauropoda",
    "Diplodocidae",
    "Dinosauria",
    "Herbívoro"
  ],
  "significado": "Lagarto engañoso",
  "datos": [
    "Sus vértebras del cuello eran más cortas y robustas que las de Diplodocus.",
    "Durante décadas los museos le pusieron una cabeza equivocada, parecida a la de Camarasaurus.",
    "Algunos ejemplares pudieron alcanzar las 33 toneladas."
  ]
},
{
  "id": 50,
  "nombre": "Europasaurus",
  "cientifico": "Europasaurus holgeri",
  "wiki": "Europasaurus",
  "emoji": "🦕",
  "estado": "extinto",
  "periodo": "Jurásico tardío (154 Ma)",
  "dieta": "Herbívoro",
  "tamaño": "6,2 m",
  "peso": "~800 kg",
  "habitat": "Islas de un archipiélago europeo del Jurásico",
  "lugarFosil": "Baja Sajonia, Alemania",
  "añoDescubrimiento": 1998,
  "cientifico2": "Holger Lüdtke",
  "descripcion": "Un saurópodo enano: vivía en una isla y sus antepasados fueron mucho mayores. Es un ejemplo clásico de enanismo insular.",
  "clasificacion": [
    "Sauropoda",
    "Macronaria",
    "Dinosauria",
    "Herbívoro"
  ],
  "significado": "Lagarto de Europa",
  "datos": [
    "El norte de Alemania era entonces un grupo de islas.",
    "El interior de sus huesos demuestra que eran adultos pequeños, no crías.",
    "Aparecieron varios individuos de distintas edades en una misma cantera."
  ]
},
{
  "id": 51,
  "nombre": "Patagotitan",
  "cientifico": "Patagotitan mayorum",
  "wiki": "Patagotitan",
  "emoji": "🦕",
  "estado": "extinto",
  "periodo": "Cretácico temprano (~101 Ma)",
  "dieta": "Herbívoro",
  "tamaño": "~31 m",
  "peso": "50.000–60.000 kg (estimado)",
  "habitat": "Bosques con ríos de la Patagonia",
  "lugarFosil": "Chubut, Argentina",
  "añoDescubrimiento": 2010,
  "cientifico2": "Aurelio Hernández y el MEF",
  "descripcion": "Titanosaurio gigante, uno de los animales terrestres más grandes conocidos. Lo halló un peón de un rancho y lo excavó el Museo Paleontológico Egidio Feruglio.",
  "clasificacion": [
    "Sauropoda",
    "Titanosauria",
    "Dinosauria",
    "Herbívoro"
  ],
  "significado": "Titán de la Patagonia",
  "datos": [
    "Se conoce por al menos seis individuos, todos adultos jóvenes.",
    "Al principio se le calcularon 37 m; los estudios posteriores lo dejan en unos 31 m y 50–60 toneladas.",
    "Su fémur mide casi 2,4 m."
  ]
},
{
  "id": 52,
  "nombre": "Deinocheirus",
  "cientifico": "Deinocheirus mirificus",
  "wiki": "Deinocheirus",
  "emoji": "🦖",
  "estado": "extinto",
  "periodo": "Cretácico tardío (70 Ma)",
  "dieta": "Omnívoro",
  "tamaño": "11 m",
  "peso": "~6.400 kg",
  "habitat": "Humedales y ríos de Asia",
  "lugarFosil": "Desierto del Gobi, Mongolia",
  "añoDescubrimiento": 1965,
  "cientifico2": "Zofia Kielan-Jaworowska",
  "descripcion": "Durante casi 50 años solo se conocieron sus brazos de 2,4 m. En 2014 aparecieron esqueletos completos: tenía joroba, pico de pato y un gran vientre.",
  "clasificacion": [
    "Theropoda",
    "Ornithomimosauria",
    "Dinosauria",
    "Omnívoro"
  ],
  "significado": "Mano horrible",
  "datos": [
    "Parte de los esqueletos nuevos habían sido robados y se devolvieron a Mongolia en 2014.",
    "Dentro de uno había restos de peces y piedras para triturar la comida.",
    "Muchos de sus huesos eran huecos, lo que aligeraba su enorme cuerpo."
  ]
},
{
  "id": 53,
  "nombre": "Dimorphodon",
  "cientifico": "Dimorphodon macronyx",
  "wiki": "Dimorphodon",
  "emoji": "🦅",
  "estado": "extinto",
  "periodo": "Jurásico temprano (201–190 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "Envergadura de ~1,4 m",
  "peso": "~2 kg (estimado)",
  "habitat": "Costas y mares de Europa",
  "lugarFosil": "Lyme Regis, Inglaterra",
  "añoDescubrimiento": 1828,
  "cientifico2": "Mary Anning",
  "descripcion": "Pterosaurio de cabeza grande y dos tipos de dientes: su nombre significa «dos formas de diente». Lo encontró Mary Anning y lo nombró Richard Owen.",
  "clasificacion": [
    "Pterosauria",
    "Dimorphodontidae",
    "Reptilia",
    "Carnívoro"
  ],
  "significado": "Dos formas de diente",
  "datos": [
    "Los dientes de delante eran largos y los de atrás, muy pequeños.",
    "Hoy se piensa que cazaba pequeños vertebrados e insectos, y no tanto peces.",
    "Es uno de los primeros pterosaurios hallados fuera de Alemania."
  ]
},
{
  "id": 54,
  "nombre": "Liopleurodon",
  "cientifico": "Liopleurodon ferox",
  "wiki": "Liopleurodon;File:Liopleurodon ferox 2.jpg",
  "emoji": "🦎",
  "estado": "extinto",
  "periodo": "Jurásico medio-tardío (166–155 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "6–7 m",
  "peso": "1.000–1.700 kg (estimado)",
  "habitat": "Mares someros de Europa",
  "lugarFosil": "Inglaterra y Francia",
  "añoDescubrimiento": 1873,
  "cientifico2": "Henri Émile Sauvage",
  "descripcion": "Reptil marino depredador con cuatro aletas. El documental «Caminando entre dinosaurios» lo mostró de 25 m, pero medía unos 6 o 7.",
  "clasificacion": [
    "Plesiosauria",
    "Pliosauridae",
    "Reptilia",
    "Carnívoro"
  ],
  "significado": "Diente de lados lisos",
  "datos": [
    "La especie se nombró a partir de un solo diente.",
    "Compartía el mar con Leedsichthys, uno de los mayores peces que han existido.",
    "Nadaba moviendo cuatro aletas, como todos los plesiosaurios."
  ]
},
{
  "id": 55,
  "nombre": "Elasmosaurus",
  "cientifico": "Elasmosaurus platyurus",
  "wiki": "Elasmosaurus",
  "emoji": "🦎",
  "estado": "extinto",
  "periodo": "Cretácico tardío (80,5 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "10 m",
  "peso": "~2.000 kg (estimado)",
  "habitat": "Mar interior occidental de Norteamérica",
  "lugarFosil": "Kansas, EE. UU.",
  "añoDescubrimiento": 1867,
  "cientifico2": "Theophilus Turner y Edward Cope",
  "descripcion": "Plesiosaurio con unas 72 vértebras en el cuello. Cope lo reconstruyó con la cabeza en el extremo de la cola, un error que alimentó su rivalidad con Marsh.",
  "clasificacion": [
    "Plesiosauria",
    "Elasmosauridae",
    "Reptilia",
    "Carnívoro"
  ],
  "significado": "Reptil de placas delgadas",
  "datos": [
    "Solo se conoce con seguridad un esqueleto incompleto.",
    "Más de la mitad de su longitud era cuello.",
    "Vivía en el mar interior que dividía Norteamérica en dos."
  ]
},
{
  "id": 56,
  "nombre": "Kronosaurus",
  "cientifico": "Kronosaurus queenslandicus",
  "wiki": "Kronosaurus",
  "emoji": "🦎",
  "estado": "extinto",
  "periodo": "Cretácico temprano (125–100 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "9–10 m",
  "peso": "~11.000 kg (estimado)",
  "habitat": "Mares someros de Australia",
  "lugarFosil": "Queensland, Australia",
  "añoDescubrimiento": 1924,
  "cientifico2": "Heber Longman",
  "descripcion": "Pliosaurio gigante con un cráneo de más de 2 m. Su nombre recuerda al titán Cronos de la mitología griega.",
  "clasificacion": [
    "Plesiosauria",
    "Pliosauridae",
    "Reptilia",
    "Carnívoro"
  ],
  "significado": "Lagarto de Cronos",
  "datos": [
    "El primer fósil, recibido en 1899, se confundió con el de un ictiosaurio.",
    "El esqueleto de la Universidad de Harvard tiene tanto yeso que lo apodaron «Plasterosaurus».",
    "Solo se acepta una especie, K. queenslandicus."
  ]
},
{
  "id": 57,
  "nombre": "Dunkleosteus",
  "cientifico": "Dunkleosteus terrelli",
  "wiki": "Dunkleosteus",
  "emoji": "🐟",
  "estado": "extinto",
  "periodo": "Devónico tardío (382–358 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "3,4–6 m",
  "peso": "~1.000 kg (estimado)",
  "habitat": "Mares someros del Devónico",
  "lugarFosil": "Ohio, EE. UU.",
  "añoDescubrimiento": 1873,
  "cientifico2": "John Strong Newberry",
  "descripcion": "Pez acorazado sin dientes: en su lugar tenía placas óseas afiladas en las mandíbulas que cortaban como tijeras.",
  "clasificacion": [
    "Placodermi",
    "Dunkleosteidae",
    "Pisces",
    "Carnívoro"
  ],
  "significado": "Hueso de Dunkle",
  "datos": [
    "Como solo se conserva bien la parte acorazada de delante, su longitud es difícil de calcular. Antes se hablaba de 10 m; hoy, de menos de 5.",
    "Abría la boca en unas dos centésimas de segundo y creaba succión.",
    "Se han encontrado fósiles en América, Europa y Marruecos."
  ]
},
{
  "id": 58,
  "nombre": "Tiktaalik",
  "cientifico": "Tiktaalik roseae",
  "wiki": "Tiktaalik",
  "emoji": "🐟",
  "estado": "extinto",
  "periodo": "Devónico tardío (375 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "1,25–2,75 m",
  "peso": "Desconocido",
  "habitat": "Ríos poco profundos del Devónico",
  "lugarFosil": "Isla Ellesmere, Canadá",
  "añoDescubrimiento": 2004,
  "cientifico2": "Neil Shubin, Ted Daeschler y Farish Jenkins",
  "descripcion": "Pez con cuello, costillas robustas y aletas con huesos parecidos a los de una pata. Es una pieza clave en la salida de los vertebrados del agua.",
  "clasificacion": [
    "Sarcopterygii",
    "Tetrapodomorpha",
    "Pisces",
    "Carnívoro"
  ],
  "significado": "Gran pez de agua dulce, en inuktitut",
  "datos": [
    "Tenía escamas y branquias como un pez, pero también cuello y una cabeza plana como la de un cocodrilo.",
    "Sus descubridores buscaron a propósito en rocas de la edad justa para encontrar un animal así.",
    "Podía apoyarse sobre las aletas en aguas poco profundas."
  ]
},
{
  "id": 59,
  "nombre": "Basilosaurus",
  "cientifico": "Basilosaurus cetoides",
  "wiki": "Basilosaurus",
  "emoji": "🐋",
  "estado": "extinto",
  "periodo": "Eoceno (41–33 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "17–20 m",
  "peso": "hasta 15.000 kg (estimado)",
  "habitat": "Mares cálidos del Eoceno",
  "lugarFosil": "EE. UU. y Egipto (Wadi Al-Hitan)",
  "añoDescubrimiento": 1834,
  "cientifico2": "Richard Harlan",
  "descripcion": "Ballena primitiva de cuerpo alargado como una serpiente y con diminutas patas traseras. Se creyó un reptil marino, de ahí su nombre «lagarto rey».",
  "clasificacion": [
    "Mammalia",
    "Cetacea",
    "Basilosauridae",
    "Carnívoro"
  ],
  "significado": "Lagarto rey",
  "datos": [
    "El nombre se debe a un error: se pensó que era un reptil, y las normas impiden cambiarlo.",
    "Era el gran depredador de su mar y cazaba ballenas más pequeñas.",
    "Sus patas traseras medían solo unas decenas de centímetros."
  ]
},
{
  "id": 60,
  "nombre": "Livyatan",
  "cientifico": "Livyatan melvillei",
  "wiki": "Livyatan",
  "emoji": "🐋",
  "estado": "extinto",
  "periodo": "Mioceno (9,9–8,9 Ma)",
  "dieta": "Carnívoro",
  "tamaño": "13,5–17,5 m",
  "peso": "~50.000 kg (estimado)",
  "habitat": "Océano Pacífico sudeste",
  "lugarFosil": "Desierto de Ica, Perú",
  "añoDescubrimiento": 2008,
  "cientifico2": "Olivier Lambert y colegas",
  "descripcion": "Cachalote depredador con dientes de hasta unos 36 cm, los mayores conocidos entre los animales con dientes funcionales. Su nombre une al monstruo bíblico Leviatán con Herman Melville.",
  "clasificacion": [
    "Mammalia",
    "Cetacea",
    "Physeteroidea",
    "Carnívoro"
  ],
  "significado": "Por Leviatán, el monstruo marino de la Biblia",
  "datos": [
    "Primero lo llamaron Leviathan, pero ese nombre ya estaba usado para un mastodonte.",
    "Compartía el mar con el megalodón.",
    "Se han hallado dientes parecidos en Chile, Argentina, Sudáfrica y Australia."
  ]
},
{
  "id": 61,
  "nombre": "Megatherium",
  "cientifico": "Megatherium americanum",
  "wiki": "Megatherium",
  "emoji": "🦣",
  "estado": "extinto",
  "periodo": "Pleistoceno (2 Ma–8.000 años)",
  "dieta": "Herbívoro",
  "tamaño": "6 m",
  "peso": "3.500–4.000 kg",
  "habitat": "Bosques y praderas de América del Sur",
  "lugarFosil": "Argentina, Bolivia y Perú",
  "añoDescubrimiento": 1787,
  "cientifico2": "Manuel Torres y Georges Cuvier",
  "descripcion": "Perezoso terrestre del tamaño de un elefante. Su esqueleto, enviado desde Argentina a Madrid en 1788, lo describió Cuvier y se conserva en el Museo Nacional de Ciencias Naturales.",
  "clasificacion": [
    "Mammalia",
    "Pilosa",
    "Megatheriidae",
    "Herbívoro"
  ],
  "significado": "Bestia enorme",
  "datos": [
    "Podía levantarse sobre las patas traseras y apoyarse en la cola.",
    "Fue uno de los primeros animales extintos en recibir nombre científico, en 1796.",
    "Es pariente de los perezosos actuales, que apenas pesan unos kilos."
  ]
},
{
  "id": 62,
  "nombre": "Glyptodon",
  "cientifico": "Glyptodon clavipes",
  "wiki": "Glyptodon",
  "emoji": "🐢",
  "estado": "extinto",
  "periodo": "Plioceno–Pleistoceno (3,2 Ma – hace 11.000 años)",
  "dieta": "Herbívoro",
  "tamaño": "3,3 m",
  "peso": "~2.000 kg",
  "habitat": "Praderas de América del Sur",
  "lugarFosil": "Argentina y Uruguay",
  "añoDescubrimiento": 1839,
  "cientifico2": "Richard Owen",
  "descripcion": "Pariente gigante de los armadillos, con un caparazón de placas óseas soldadas y una cola acorazada.",
  "clasificacion": [
    "Mammalia",
    "Cingulata",
    "Chlamyphoridae",
    "Herbívoro"
  ],
  "significado": "Diente tallado",
  "datos": [
    "Su caparazón estaba formado por más de mil placas óseas.",
    "Al principio algunos de sus fósiles se atribuyeron por error a Megatherium.",
    "Convivió con los primeros humanos de Sudamérica."
  ]
},
{
  "id": 63,
  "nombre": "Rinoceronte lanudo",
  "cientifico": "Coelodonta antiquitatis",
  "wiki": "Woolly rhinoceros",
  "emoji": "🦏",
  "estado": "extinto",
  "periodo": "Pleistoceno (350.000–14.000 años)",
  "dieta": "Herbívoro",
  "tamaño": "3–3,8 m",
  "peso": "1.800–3.000 kg",
  "habitat": "Estepa fría de Eurasia",
  "lugarFosil": "Siberia y Europa",
  "añoDescubrimiento": 1799,
  "cientifico2": "Johann Blumenbach",
  "descripcion": "Rinoceronte de pelaje denso y dos cuernos, el mayor de ~1 m. En Starunia (hoy Ucrania) se halló en 1907 un ejemplar conservado en ozocerita, una cera natural.",
  "clasificacion": [
    "Mammalia",
    "Perissodactyla",
    "Rhinocerotidae",
    "Herbívoro"
  ],
  "significado": "Diente hueco (Coelodonta)",
  "datos": [
    "Aparece en pinturas rupestres, como las de la cueva de Chauvet, en Francia.",
    "Tenía una gran joroba sobre los hombros y comía sobre todo hierba.",
    "Se han encontrado cuerpos momificados en el hielo de Siberia."
  ]
},
{
  "id": 64,
  "nombre": "Alce gigante",
  "cientifico": "Megaloceros giganteus",
  "wiki": "Irish elk",
  "emoji": "🦌",
  "estado": "extinto",
  "periodo": "Pleistoceno (400.000–7.700 años)",
  "dieta": "Herbívoro",
  "tamaño": "2,1 m de alto",
  "peso": "540–600 kg",
  "habitat": "Estepas y bosques abiertos de Eurasia",
  "lugarFosil": "Irlanda y toda Eurasia",
  "añoDescubrimiento": 1799,
  "cientifico2": "Johann Blumenbach",
  "descripcion": "Tenía la mayor cornamenta de cualquier ciervo conocido, de hasta 3,6 m de punta a punta. Se le llama «alce irlandés» por los restos hallados en turberas de Irlanda.",
  "clasificacion": [
    "Mammalia",
    "Artiodactyla",
    "Cervidae",
    "Herbívoro"
  ],
  "significado": "Cuerno grande (Megaloceros)",
  "datos": [
    "No era un alce: sus parientes vivos más cercanos son los gamos.",
    "Los machos perdían la cornamenta y la volvían a formar cada año.",
    "Los restos más recientes, de hace unos 7.700 años, son del oeste de Rusia."
  ]
},
{
  "id": 65,
  "nombre": "Paraceratherium",
  "cientifico": "Paraceratherium bugtiense",
  "wiki": "Paraceratherium",
  "emoji": "🦏",
  "estado": "extinto",
  "periodo": "Oligoceno (34–23 Ma)",
  "dieta": "Herbívoro",
  "tamaño": "7,4–8 m",
  "peso": "15.000–20.000 kg",
  "habitat": "Bosques y llanuras de Asia",
  "lugarFosil": "Pakistán, China y Mongolia",
  "añoDescubrimiento": 1911,
  "cientifico2": "Cecil Forster-Cooper",
  "descripcion": "Rinoceronte sin cuernos y uno de los mayores mamíferos terrestres conocidos. Su cuello largo le permitía comer hojas de las copas de los árboles.",
  "clasificacion": [
    "Mammalia",
    "Perissodactyla",
    "Hyracodontidae",
    "Herbívoro"
  ],
  "significado": "Cercano a la bestia sin cuernos",
  "datos": [
    "Medía unos 4,8 m de alto en los hombros, casi como una jirafa.",
    "Su cráneo medía 1,3 m y quizá tenía un labio prensil o una pequeña trompa.",
    "Se han hallado restos desde China hasta los Balcanes."
  ]
},
{
  "id": 66,
  "nombre": "Tilacino",
  "cientifico": "Thylacinus cynocephalus",
  "wiki": "Thylacine",
  "emoji": "🐺",
  "estado": "extinto",
  "periodo": "Holoceno (extinto en 1936)",
  "dieta": "Carnívoro",
  "tamaño": "1–1,3 m (más cola de ~60 cm)",
  "peso": "15–30 kg",
  "habitat": "Bosques y pastizales de Tasmania",
  "lugarFosil": "Tasmania, Australia",
  "añoDescubrimiento": 1808,
  "cientifico2": "George Harris",
  "descripcion": "Marsupial depredador con rayas en el lomo, llamado «lobo de Tasmania». El último ejemplar conocido murió en el zoo de Hobart el 7 de septiembre de 1936.",
  "clasificacion": [
    "Mammalia",
    "Dasyuromorphia",
    "Thylacinidae",
    "Carnívoro"
  ],
  "significado": "Animal con bolsa y cabeza de perro",
  "datos": [
    "También vivió en Australia continental y Nueva Guinea, donde desapareció hace más de 3.000 años.",
    "El gobierno de Tasmania pagaba recompensas por matarlo.",
    "Su pariente vivo más cercano no es el lobo, sino marsupiales como el demonio de Tasmania."
  ]
},
{
  "id": 67,
  "nombre": "Alca gigante",
  "cientifico": "Pinguinus impennis",
  "wiki": "Great auk",
  "emoji": "🐧",
  "estado": "extinto",
  "periodo": "Holoceno (extinta en 1844)",
  "dieta": "Carnívoro",
  "tamaño": "75–85 cm de alto",
  "peso": "~5 kg",
  "habitat": "Costas e islas del Atlántico Norte",
  "lugarFosil": "Islandia, Terranova y norte de Europa",
  "añoDescubrimiento": 1758,
  "cientifico2": "Carl Linnaeus",
  "descripcion": "Ave marina no voladora; la palabra «pingüino» se usó primero para ella. Se cazó hasta extinguirla y los últimos ejemplares murieron en la isla de Eldey (Islandia) en 1844.",
  "clasificacion": [
    "Aves",
    "Charadriiformes",
    "Alcidae",
    "Carnívoro"
  ],
  "significado": "Pinguinus impennis: «sin plumas de vuelo»",
  "datos": [
    "Los pingüinos del sur recibieron su nombre por parecerse a ella, aunque no son parientes.",
    "Ponía un solo huevo al año.",
    "Criaba en muy pocas islas rocosas, lo que facilitó su caza."
  ]
},
{
  "id": 68,
  "nombre": "Vaca marina de Steller",
  "cientifico": "Hydrodamalis gigas",
  "wiki": "Steller's sea cow",
  "emoji": "🐋",
  "estado": "extinto",
  "periodo": "Holoceno (extinta hacia 1768)",
  "dieta": "Herbívoro",
  "tamaño": "8–9 m",
  "peso": "8.000–10.000 kg",
  "habitat": "Aguas frías del Pacífico Norte",
  "lugarFosil": "Islas del Comandante, Rusia",
  "añoDescubrimiento": 1741,
  "cientifico2": "Georg Steller",
  "descripcion": "Sirenio gigante, sin dientes, que comía algas. Se descubrió en 1741 y los cazadores la extinguieron en menos de 30 años.",
  "clasificacion": [
    "Mammalia",
    "Sirenia",
    "Dugongidae",
    "Herbívoro"
  ],
  "significado": "Hydrodamalis gigas: «vaca de agua gigante»",
  "datos": [
    "Casi todo lo que se sabe de su comportamiento lo escribió Steller tras naufragar en la isla de Bering.",
    "Vivía en grupos cerca de la orilla y era muy lenta, lo que facilitó su caza.",
    "Era pariente del dugongo, que mide unos 3 m."
  ]
},
{
  "id": 69,
  "nombre": "Moa gigante",
  "cientifico": "Dinornis robustus",
  "wiki": "Dinornis",
  "emoji": "🦤",
  "estado": "extinto",
  "periodo": "Holoceno (extinto hacia el siglo XV)",
  "dieta": "Herbívoro",
  "tamaño": "Hasta 3,6 m de alto",
  "peso": "Hasta ~230 kg",
  "habitat": "Bosques y pastizales de Nueva Zelanda",
  "lugarFosil": "Isla Sur, Nueva Zelanda",
  "añoDescubrimiento": 1839,
  "cientifico2": "Richard Owen",
  "descripcion": "Ave no voladora, la más alta que ha existido. La cazaron los primeros pobladores y desapareció en pocos siglos. Su gran depredador era el águila de Haast.",
  "clasificacion": [
    "Aves",
    "Dinornithiformes",
    "Dinornithidae",
    "Herbívoro"
  ],
  "significado": "Ave terrible (Dinornis)",
  "datos": [
    "Las hembras eran mucho más grandes que los machos.",
    "No le quedaba ni rastro de alas.",
    "Richard Owen dedujo en 1839 que existía un ave gigante a partir de un solo trozo de hueso."
  ]
},
{
  "id": 70,
  "nombre": "Celacanto",
  "cientifico": "Latimeria chalumnae",
  "wiki": "Coelacanth",
  "emoji": "🐟",
  "estado": "viviente",
  "periodo": "Actual (Holoceno)",
  "dieta": "Carnívoro",
  "tamaño": "1,8 m",
  "peso": "~90 kg",
  "habitat": "Aguas profundas del océano Índico",
  "lugarFosil": "Islas Comoras",
  "añoDescubrimiento": 1938,
  "cientifico2": "Marjorie Courtenay-Latimer",
  "descripcion": "Se creía extinguido desde hacía 66 millones de años hasta que en 1938 pescaron uno en Sudáfrica. Es un «fósil viviente» de un linaje de unos 400 millones de años.",
  "clasificacion": [
    "Sarcopterygii",
    "Coelacanthiformes",
    "Pisces",
    "Carnívoro"
  ],
  "significado": "Espina hueca",
  "datos": [
    "Hay dos especies vivas: la del océano Índico occidental y la de Indonesia, reconocida en los años noventa.",
    "Está más emparentado con nosotros que con una sardina: es un pez de aletas lobuladas.",
    "Pare crías vivas y puede vivir alrededor de un siglo."
  ]
},
{
  "id": 71,
  "nombre": "Ballena azul",
  "cientifico": "Balaenoptera musculus",
  "wiki": "Blue whale",
  "emoji": "🐋",
  "estado": "viviente",
  "periodo": "Actual (Holoceno)",
  "dieta": "Carnívoro (krill)",
  "tamaño": "24–30 m",
  "peso": "100.000–190.000 kg",
  "habitat": "Todos los océanos",
  "lugarFosil": "Todos los océanos",
  "añoDescubrimiento": 1758,
  "cientifico2": "Carl Linnaeus",
  "descripcion": "El animal más grande que ha existido, mayor que cualquier dinosaurio. Se alimenta de krill y su corazón pesa más de 150 kg.",
  "clasificacion": [
    "Mammalia",
    "Cetacea",
    "Balaenopteridae",
    "Carnívoro"
  ],
  "significado": "Balaenoptera musculus: «ballena con aleta»",
  "datos": [
    "El récord confirmado ronda los 30 m, y los mayores ejemplares se acercan a las 200 toneladas.",
    "Una cría mide unos 7 m al nacer.",
    "La caza del siglo XX casi acabó con ella."
  ]
},
{
  "id": 72,
  "nombre": "Tiburón blanco",
  "cientifico": "Carcharodon carcharias",
  "wiki": "Great white shark",
  "emoji": "🦈",
  "estado": "viviente",
  "periodo": "Actual (Holoceno)",
  "dieta": "Carnívoro",
  "tamaño": "4–6 m",
  "peso": "500–1.100 kg",
  "habitat": "Aguas costeras templadas de todos los océanos",
  "lugarFosil": "Todos los océanos",
  "añoDescubrimiento": 1758,
  "cientifico2": "Carl Linnaeus",
  "descripcion": "Gran depredador que a veces se compara con el megalodón, aunque no son descendientes directos: el megalodón era mucho mayor y pertenece a otra rama (Otodus).",
  "clasificacion": [
    "Chondrichthyes",
    "Lamniformes",
    "Lamnidae",
    "Carnívoro"
  ],
  "significado": "Diente afilado (Carcharodon)",
  "datos": [
    "Tiene unos 300 dientes triangulares que se renuevan sin parar.",
    "Mantiene parte del cuerpo más caliente que el agua, lo que le permite cazar en mares fríos.",
    "Su hígado puede superar la cuarta parte de su peso."
  ]
},
  {
    id: 73,
    nombre: "Ceratosaurus",
    cientifico: "Ceratosaurus nasicornis",
    wiki: "Ceratosaurus",
    emoji: "🦖",
    estado: "extinto",
    periodo: "Jurásico tardío (153–148 Ma)",
    dieta: "Carnívoro",
    tamaño: "5,3–7 m",
    peso: "400–700 kg (estimado)",
    habitat: "Llanuras con ríos de Norteamérica y Europa",
    lugarFosil: "Garden Park, Colorado, EE. UU.",
    añoDescubrimiento: 1883,
    cientifico2: "Marshall Felch y Othniel Charles Marsh",
    descripcion: "Terópodo con un cuerno sobre la nariz y dos crestas delante de los ojos. Convivió con Allosaurus, que era más abundante.",
    clasificacion: ["Theropoda","Dinosauria","Carnívoro"],
    significado: "Lagarto con cuerno",
    datos: [
      "El esqueleto con el que se nombró sigue siendo el más completo.",
      "Tenía una fila de pequeños huesos a lo largo de la espalda.",
      "En el año 2000 se nombraron dos especies más, pero hoy casi nadie las acepta."
    ],
    medidas: { largo: 6, alto: 2.2 }
  },
  {
    id: 74,
    nombre: "Camarasaurus",
    cientifico: "Camarasaurus supremus",
    wiki: "Camarasaurus",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Jurásico tardío (155–143 Ma)",
    dieta: "Herbívoro",
    tamaño: "15–18 m",
    peso: "8.000–17.000 kg",
    habitat: "Llanuras con ríos del oeste de Norteamérica",
    lugarFosil: "Formación Morrison, Colorado, EE. UU.",
    añoDescubrimiento: 1877,
    cientifico2: "Oramel Lucas y Edward Drinker Cope",
    descripcion: "El dinosaurio más común de la Formación Morrison: se conocen más de 530 ejemplares. Tenía un cráneo corto y robusto y dientes en forma de cuchara.",
    clasificacion: ["Sauropoda","Dinosauria","Herbívoro"],
    significado: "Lagarto con cámaras",
    datos: [
      "El nombre se debe a los huecos de sus vértebras, que las hacían más ligeras.",
      "Comía sobre todo plantas situadas entre 2 y 5 m de altura.",
      "Se han hallado desde un posible embrión hasta un ejemplar de unos 40 años."
    ],
    medidas: { largo: 15.5, alto: 5 }
  },
  {
    id: 75,
    nombre: "Plateosaurus",
    cientifico: "Plateosaurus trossingensis",
    wiki: "Plateosaurus",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Triásico tardío (214–204 Ma)",
    dieta: "Herbívoro",
    tamaño: "4,8–10 m",
    peso: "600–4.000 kg",
    habitat: "Llanuras semiáridas del centro de Europa",
    lugarFosil: "Heroldsberg, Alemania",
    añoDescubrimiento: 1834,
    cientifico2: "Johann Friedrich Engelhardt",
    descripcion: "Uno de los primeros grandes herbívoros, pariente de los saurópodos. Caminaba sobre las patas traseras.",
    clasificacion: ["Sauropodomorpha","Dinosauria","Herbívoro"],
    significado: "Probablemente «lagarto ancho»",
    datos: [
      "Los adultos tenían tamaños muy distintos: unos medían 5 m y otros 10.",
      "Fue el quinto género de dinosaurio en recibir nombre, en 1837.",
      "Se han encontrado muchos ejemplares atrapados en antiguo barro."
    ],
    medidas: { largo: 7.5, alto: 2.5 }
  },
  {
    id: 76,
    nombre: "Styracosaurus",
    cientifico: "Styracosaurus albertensis",
    wiki: "Styracosaurus",
    emoji: "🦏",
    estado: "extinto",
    periodo: "Cretácico tardío (75 Ma)",
    dieta: "Herbívoro",
    tamaño: "5–5,8 m",
    peso: "1.800–2.700 kg",
    habitat: "Llanuras costeras de Alberta",
    lugarFosil: "Alberta, Canadá",
    añoDescubrimiento: 1913,
    cientifico2: "Lawrence Lambe",
    descripcion: "Ceratopsio con un gran cuerno en la nariz y de cuatro a seis púas largas en la gola.",
    clasificacion: ["Ceratopsia","Dinosauria","Herbívoro"],
    significado: "Lagarto con púas",
    datos: [
      "El cuerno de la nariz pudo medir hasta 60 cm.",
      "La forma de las púas cambiaba de un individuo a otro.",
      "Sus dientes, dispuestos en filas, cortaban las plantas como tijeras."
    ],
    medidas: { largo: 5.4, alto: 1.8 }
  },
  {
    id: 77,
    nombre: "Edmontosaurus",
    cientifico: "Edmontosaurus annectens",
    wiki: "Edmontosaurus",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Cretácico tardío (73–66 Ma)",
    dieta: "Herbívoro",
    tamaño: "9–12 m",
    peso: "~5.600 kg",
    habitat: "Llanuras costeras del oeste de Norteamérica",
    lugarFosil: "Alberta, Canadá, y Wyoming, EE. UU.",
    añoDescubrimiento: 1917,
    cientifico2: "Lawrence Lambe",
    descripcion: "Gran hadrosaurio de pico ancho que convivió con T. rex y Triceratops hasta el final del Cretácico.",
    clasificacion: ["Hadrosauridae","Dinosauria","Herbívoro"],
    significado: "Lagarto de Edmonton",
    datos: [
      "Se conocen varias «momias» con la forma de la piel.",
      "Un estudio de 2026 mostró que tenía una cresta carnosa en el lomo y pezuñas en las patas traseras.",
      "Algunos ejemplares excepcionales pudieron llegar a 15 m."
    ],
    medidas: { largo: 11.5, alto: 3.6 }
  },
  {
    id: 78,
    nombre: "Yutyrannus",
    cientifico: "Yutyrannus huali",
    wiki: "Yutyrannus",
    emoji: "🦖",
    estado: "extinto",
    periodo: "Cretácico temprano (~125 Ma)",
    dieta: "Carnívoro",
    tamaño: "~9–10 m",
    peso: "~1.400 kg",
    habitat: "Bosques frescos del noreste de China",
    lugarFosil: "Liaoning, China",
    añoDescubrimiento: 2012,
    cientifico2: "Xu Xing y colegas",
    descripcion: "Pariente de los tiranosaurios cubierto de plumas filamentosas. Es el mayor dinosaurio con pruebas directas de plumas.",
    clasificacion: ["Theropoda","Tyrannosauroidea","Carnívoro"],
    significado: "Tirano con plumas",
    datos: [
      "Se conocen tres ejemplares de distintas edades.",
      "Sus plumas quizá le protegían del frío.",
      "Tenía una cresta en el hocico y tres dedos en cada mano."
    ],
    medidas: { largo: 9.5, alto: 3 }
  },
  {
    id: 79,
    nombre: "Sinosauropteryx",
    cientifico: "Sinosauropteryx prima",
    wiki: "Sinosauropteryx",
    emoji: "🦖",
    estado: "extinto",
    periodo: "Cretácico temprano (~125 Ma)",
    dieta: "Carnívoro",
    tamaño: "0,7–1,07 m",
    peso: "0,5–1 kg",
    habitat: "Bosques del noreste de China",
    lugarFosil: "Liaoning, China",
    añoDescubrimiento: 1996,
    cientifico2: "Ji Qiang y Ji Shu'an",
    descripcion: "Fue el primer dinosaurio, sin contar las aves, en el que se encontraron plumas. Eran filamentos muy sencillos.",
    clasificacion: ["Theropoda","Dinosauria","Carnívoro"],
    significado: "Ala de reptil china",
    datos: [
      "Su cola, larguísima, tenía bandas claras y oscuras.",
      "El lomo era oscuro y el vientre claro, un camuflaje frecuente en los animales actuales.",
      "Es uno de los dinosaurios adultos más pequeños."
    ],
    medidas: { largo: 1, alto: 0.3 }
  },
  {
    id: 80,
    nombre: "Concavenator",
    cientifico: "Concavenator corcovatus",
    wiki: "Concavenator",
    emoji: "🦖",
    estado: "extinto",
    periodo: "Cretácico temprano (~125 Ma)",
    dieta: "Carnívoro",
    tamaño: "5–6 m",
    peso: "320–400 kg",
    habitat: "Humedales de la actual Cuenca",
    lugarFosil: "Las Hoyas, Cuenca, España",
    añoDescubrimiento: 2010,
    cientifico2: "Francisco Ortega, Fernando Escaso y José Luis Sanz",
    descripcion: "Terópodo español con una joroba o pequeña vela junto a la cadera, formada por dos vértebras muy altas.",
    clasificacion: ["Theropoda","Carcharodontosauria","Carnívoro"],
    significado: "Cazador de Cuenca con joroba",
    datos: [
      "El apodo de su esqueleto, casi completo, es «Pepito».",
      "Conserva marcas de la piel de los pies.",
      "En el antebrazo tiene unos bultos que podrían ser puntos de anclaje de plumas, aunque se discute."
    ],
    medidas: { largo: 5.8, alto: 2 }
  },
  {
    id: 81,
    nombre: "Turiasaurus",
    cientifico: "Turiasaurus riodevensis",
    wiki: "Turiasaurus",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Jurásico tardío (~150 Ma)",
    dieta: "Herbívoro",
    tamaño: "25–30 m",
    peso: "40.000–50.000 kg",
    habitat: "Llanuras costeras del este de España",
    lugarFosil: "Riodeva, Teruel, España",
    añoDescubrimiento: 2003,
    cientifico2: "Rafael Royo-Torres, Alberto Cobos y Luis Alcalá",
    descripcion: "Uno de los mayores dinosaurios de Europa. Sus restos se exponen en Dinópolis, en Teruel.",
    clasificacion: ["Sauropoda","Dinosauria","Herbívoro"],
    significado: "Lagarto de Turia (Teruel)",
    datos: [
      "Su fémur medía unos 2,2 m.",
      "Al principio se le calcularon más de 30 m; hoy se piensa que medía entre 25 y 30.",
      "Se presentó en la revista Science en 2006."
    ],
    medidas: { largo: 27, alto: 9 }
  },
  {
    id: 82,
    nombre: "Psittacosaurus",
    cientifico: "Psittacosaurus mongoliensis",
    wiki: "Psittacosaurus",
    emoji: "🦜",
    estado: "extinto",
    periodo: "Cretácico temprano (125–105 Ma)",
    dieta: "Herbívoro",
    tamaño: "1–2 m",
    peso: "~20 kg (estimado)",
    habitat: "Bosques y zonas semiáridas de Asia",
    lugarFosil: "Mongolia",
    añoDescubrimiento: 1922,
    cientifico2: "Expedición de Roy Chapman Andrews",
    descripcion: "Pequeño pariente bípedo de Triceratops, con pico de loro y mejillas con cuernos cortos.",
    clasificacion: ["Ceratopsia","Dinosauria","Herbívoro"],
    significado: "Lagarto loro",
    datos: [
      "Es el dinosaurio no aviano con más especies: hasta 13.",
      "Un ejemplar conserva largos filamentos en la cola.",
      "Se conocen individuos de todas las edades, desde crías de menos de 13 cm."
    ],
    medidas: { largo: 1.9, alto: 0.8 }
  },
  {
    id: 83,
    nombre: "Amargasaurus",
    cientifico: "Amargasaurus cazaui",
    wiki: "Amargasaurus",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Cretácico temprano (130–120 Ma)",
    dieta: "Herbívoro",
    tamaño: "9–13 m",
    peso: "2.500–4.000 kg",
    habitat: "Llanuras de la Patagonia",
    lugarFosil: "La Amarga, Neuquén, Argentina",
    añoDescubrimiento: 1984,
    cientifico2: "José Bonaparte y Leonardo Salgado",
    descripcion: "Saurópodo pequeño con dos filas de largas espinas a lo largo del cuello y la espalda.",
    clasificacion: ["Sauropoda","Dinosauria","Herbívoro"],
    significado: "Lagarto de La Amarga",
    datos: [
      "Solo se conoce un esqueleto, casi completo.",
      "No está claro si las espinas iban sueltas o sostenían una vela de piel.",
      "Su cuello medía unos 2,4 m, corto para un saurópodo."
    ],
    medidas: { largo: 10, alto: 3 }
  },
  {
    id: 84,
    nombre: "Nigersaurus",
    cientifico: "Nigersaurus taqueti",
    wiki: "Nigersaurus",
    emoji: "🦕",
    estado: "extinto",
    periodo: "Cretácico temprano (115–105 Ma)",
    dieta: "Herbívoro",
    tamaño: "9–14 m",
    peso: "1.900–4.000 kg",
    habitat: "Llanuras con ríos del actual Sáhara",
    lugarFosil: "Gadoufaoua, Níger",
    añoDescubrimiento: 1999,
    cientifico2: "Philippe Taquet y Paul Sereno",
    descripcion: "Saurópodo de cuello corto y hocico muy ancho, con más de 500 dientes para comer plantas a ras de suelo.",
    clasificacion: ["Sauropoda","Dinosauria","Herbívoro"],
    significado: "Reptil de Níger",
    datos: [
      "Cambiaba cada diente más o menos cada 14 días.",
      "Los huesos del cráneo eran finísimos.",
      "Vivió en el mismo lugar que el cocodrilo gigante Sarcosuchus."
    ],
    medidas: { largo: 10, alto: 2.4 }
  },
  {
    id: 85,
    nombre: "Borealopelta",
    cientifico: "Borealopelta markmitchelli",
    wiki: "Borealopelta",
    emoji: "🦎",
    estado: "extinto",
    periodo: "Cretácico temprano (~110 Ma)",
    dieta: "Herbívoro",
    tamaño: "5,5 m",
    peso: "~1.300 kg",
    habitat: "Bosques costeros de Alberta",
    lugarFosil: "Fort McMurray, Alberta, Canadá",
    añoDescubrimiento: 2011,
    cientifico2: "Shawn Funk",
    descripcion: "Dinosaurio acorazado que parece dormido: se conservan la armadura en su sitio, la piel y hasta su última comida.",
    clasificacion: ["Ankylosauria","Dinosauria","Herbívoro"],
    significado: "Escudo del norte",
    datos: [
      "Lo encontró el operador de una excavadora en una mina.",
      "Era de tono rojizo, según los pigmentos conservados.",
      "Su última comida fueron sobre todo helechos."
    ],
    medidas: { largo: 5.5, alto: 1.6 }
  },
  {
    id: 86,
    nombre: "Pterodactylus",
    cientifico: "Pterodactylus antiquus",
    wiki: "Pterodactylus",
    emoji: "🦅",
    estado: "extinto",
    periodo: "Jurásico tardío (151–148 Ma)",
    dieta: "Carnívoro",
    tamaño: "Envergadura de ~1 m",
    peso: "~1 kg (estimado)",
    habitat: "Islas y lagunas del sur de Alemania",
    lugarFosil: "Solnhofen, Alemania",
    añoDescubrimiento: 1784,
    cientifico2: "Cosimo Collini",
    descripcion: "El primer pterosaurio conocido por la ciencia. De su nombre viene la palabra «pterodáctilo».",
    clasificacion: ["Pterosauria","Reptil volador","Carnívoro"],
    significado: "Dedo alado",
    datos: [
      "El ala se sostenía en un cuarto dedo larguísimo.",
      "Collini no sabía qué era y pensó que quizá nadaba; Cuvier comprendió que volaba.",
      "No era un dinosaurio."
    ],
    medidas: { largo: 1, alto: 0.3 }
  },
  {
    id: 87,
    nombre: "Shonisaurus",
    cientifico: "Shonisaurus popularis",
    wiki: "Shonisaurus",
    emoji: "🐋",
    estado: "extinto",
    periodo: "Triásico tardío (~227 Ma)",
    dieta: "Carnívoro",
    tamaño: "13–15 m",
    peso: "~20.000–30.000 kg (estimado)",
    habitat: "Océano que cubría Nevada",
    lugarFosil: "Formación Luning, Nevada, EE. UU.",
    añoDescubrimiento: 1928,
    cientifico2: "Siemon Muller y Charles Camp",
    descripcion: "Ictiosaurio gigante del Triásico. En Nevada aparecieron restos de al menos 37 individuos.",
    clasificacion: ["Ichthyosauria","Reptil marino","Carnívoro"],
    significado: "Lagarto de los montes Shoshone",
    datos: [
      "Sus fósiles pueden verse en el parque Berlin–Ichthyosaur.",
      "Es el fósil oficial del estado de Nevada.",
      "Vivió mucho antes que las ballenas, pero alcanzó un tamaño parecido."
    ],
    medidas: { largo: 14, alto: 3 }
  },
  {
    id: 88,
    nombre: "Archelon",
    cientifico: "Archelon ischyros",
    wiki: "Archelon",
    emoji: "🐢",
    estado: "extinto",
    periodo: "Cretácico tardío (~75 Ma)",
    dieta: "Carnívoro",
    tamaño: "4,6 m",
    peso: "2.200–3.200 kg",
    habitat: "Mar interior de Norteamérica",
    lugarFosil: "Dakota del Sur, EE. UU.",
    añoDescubrimiento: 1895,
    cientifico2: "George Wieland",
    descripcion: "La mayor tortuga que se conoce. En lugar de un caparazón rígido tenía una cubierta parecida al cuero.",
    clasificacion: ["Testudines","Protostegidae","Carnívoro"],
    significado: "Tortuga dominante",
    datos: [
      "Su pico ganchudo le servía para cazar presas en el mar.",
      "Se conoce solo de unas rocas de Norteamérica llamadas Pierre Shale.",
      "Se creía cercana a la tortuga laúd, pero hoy se considera de otra rama."
    ],
    medidas: { largo: 4.6, alto: 1.4 }
  },
  {
    id: 89,
    nombre: "Sarcosuchus",
    cientifico: "Sarcosuchus imperator",
    wiki: "Sarcosuchus",
    emoji: "🐊",
    estado: "extinto",
    periodo: "Cretácico temprano (133–101 Ma)",
    dieta: "Carnívoro",
    tamaño: "9–9,5 m",
    peso: "~3.500–4.300 kg (estimado)",
    habitat: "Ríos del norte de África y Brasil",
    lugarFosil: "Gadoufaoua, Níger",
    añoDescubrimiento: 1966,
    cientifico2: "France de Broin y Philippe Taquet",
    descripcion: "Pariente gigante de los cocodrilos, el doble de largo que un cocodrilo del Nilo.",
    clasificacion: ["Crocodylomorpha","Reptil semiacuático","Carnívoro"],
    significado: "Cocodrilo de la carne",
    datos: [
      "Tenía un bulto hueco en la punta del hocico.",
      "También vivió en Brasil, cuando África y Sudamérica estaban casi unidas.",
      "No era un antepasado directo de los cocodrilos actuales."
    ],
    medidas: { largo: 9.3, alto: 1.4 }
  },
  {
    id: 90,
    nombre: "Titanoboa",
    cientifico: "Titanoboa cerrejonensis",
    wiki: "Titanoboa",
    emoji: "🐍",
    estado: "extinto",
    periodo: "Paleoceno (60–58 Ma)",
    dieta: "Carnívoro",
    tamaño: "~13 m",
    peso: "730–1.135 kg",
    habitat: "Selva tropical con ríos",
    lugarFosil: "Cerrejón, La Guajira, Colombia",
    añoDescubrimiento: 2009,
    cientifico2: "Jason Head y colegas",
    descripcion: "La mayor boa conocida, de más de una tonelada. Vivió en una de las primeras selvas tropicales de América.",
    clasificacion: ["Serpentes","Reptilia","Carnívoro"],
    significado: "Boa titánica",
    datos: [
      "Sus restos aparecieron en una mina de carbón a cielo abierto.",
      "Se recogieron 186 fósiles del animal.",
      "Pudo alimentarse en buena parte de peces."
    ],
    medidas: { largo: 13, alto: 0.8 }
  },
  {
    id: 91,
    nombre: "Lystrosaurus",
    cientifico: "Lystrosaurus murrayi",
    wiki: "Lystrosaurus",
    emoji: "🐖",
    estado: "extinto",
    periodo: "Pérmico tardío–Triásico temprano (~255–248 Ma)",
    dieta: "Herbívoro",
    tamaño: "1–2,5 m",
    peso: "~50–100 kg (estimado)",
    habitat: "Llanuras de Pangea",
    lugarFosil: "Karoo, Sudáfrica",
    añoDescubrimiento: 1870,
    cientifico2: "Edward Drinker Cope",
    descripcion: "Pariente lejano de los mamíferos que sobrevivió a la mayor extinción de la historia y se volvió abundantísimo.",
    clasificacion: ["Synapsida","Therapsida","Herbívoro"],
    significado: "Lagarto pala",
    datos: [
      "Se ha encontrado en Sudáfrica, India, China, Rusia y la Antártida: una prueba de que los continentes estuvieron unidos.",
      "Solo tenía dos dientes, en forma de colmillo, y un pico.",
      "Probablemente excavaba madrigueras."
    ],
    medidas: { largo: 1.5, alto: 0.7 }
  },
  {
    id: 92,
    nombre: "Inostrancevia",
    cientifico: "Inostrancevia alexandri",
    wiki: "Inostrancevia",
    emoji: "🐺",
    estado: "extinto",
    periodo: "Pérmico tardío (~259–252 Ma)",
    dieta: "Carnívoro",
    tamaño: "3–3,5 m",
    peso: "~300 kg (estimado)",
    habitat: "Llanuras de Pangea",
    lugarFosil: "Río Dviná Septentrional, Rusia",
    añoDescubrimiento: 1899,
    cientifico2: "Vladimir Amalitski",
    descripcion: "El gran depredador de antes de los dinosaurios, con colmillos de sable. Era pariente lejano de los mamíferos.",
    clasificacion: ["Synapsida","Therapsida","Carnívoro"],
    significado: "Por el geólogo Aleksandr Inostrántsev",
    datos: [
      "En 2023 se presentaron restos suyos hallados en Sudáfrica, muy lejos de Rusia.",
      "Pertenece a los gorgonopsios, los primeros animales con dientes de sable.",
      "Su grupo desapareció con la gran extinción del Pérmico."
    ],
    medidas: { largo: 3.2, alto: 1.1 }
  },
  {
    id: 93,
    nombre: "Meganeura",
    cientifico: "Meganeura monyi",
    wiki: "Meganeura",
    emoji: "🦟",
    estado: "extinto",
    periodo: "Carbonífero tardío (~300 Ma)",
    dieta: "Carnívoro",
    tamaño: "Envergadura de 65–70 cm",
    peso: "Desconocido",
    habitat: "Bosques húmedos y riberas",
    lugarFosil: "Commentry, Francia",
    añoDescubrimiento: 1880,
    cientifico2: "Charles Brongniart",
    descripcion: "Insecto parecido a una libélula y grande como una gaviota. Cazaba otros insectos al vuelo.",
    clasificacion: ["Insecta","Meganisoptera","Carnívoro"],
    significado: "Grandes nervios, por los de sus alas",
    datos: [
      "No era una libélula auténtica, sino de un grupo cercano ya extinto.",
      "Se creía que era tan grande por el oxígeno del aire, pero un estudio de 2026 lo pone en duda.",
      "Los fósiles aparecieron en unas minas de carbón."
    ],
    medidas: { largo: 0.7, alto: 0.2 }
  },
  {
    id: 94,
    nombre: "Arthropleura",
    cientifico: "Arthropleura armata",
    wiki: "Arthropleura",
    emoji: "🐛",
    estado: "extinto",
    periodo: "Carbonífero–Pérmico temprano (344–292 Ma)",
    dieta: "Herbívoro",
    tamaño: "2–2,6 m",
    peso: "~50 kg (estimado)",
    habitat: "Zonas abiertas con pocos árboles cerca del agua",
    lugarFosil: "Sarre, Alemania",
    añoDescubrimiento: 1854,
    cientifico2: "Hermann Jordan y Hermann von Meyer",
    descripcion: "Milpiés gigante, el mayor artrópodo terrestre conocido.",
    clasificacion: ["Arthropoda","Myriapoda","Herbívoro"],
    significado: "Costilla articulada",
    datos: [
      "Dejó huellas de hasta 50 cm de ancho.",
      "Vivió en Europa y Norteamérica.",
      "En 2024 se describió por fin su cabeza, a partir de ejemplares jóvenes."
    ],
    medidas: { largo: 2.3, alto: 0.3 }
  },
  {
    id: 95,
    nombre: "Jaekelopterus",
    cientifico: "Jaekelopterus rhenaniae",
    wiki: "Jaekelopterus",
    emoji: "🦂",
    estado: "extinto",
    periodo: "Silúrico–Devónico temprano (~430–400 Ma)",
    dieta: "Carnívoro",
    tamaño: "2,3–2,6 m",
    peso: "Desconocido",
    habitat: "Aguas dulces y salobres",
    lugarFosil: "Renania, Alemania",
    añoDescubrimiento: 1914,
    cientifico2: "Otto Jaekel",
    descripcion: "Escorpión marino gigante, el mayor artrópodo que se conoce.",
    clasificacion: ["Arthropoda","Eurypterida","Carnívoro"],
    significado: "Ala de Jaekel",
    datos: [
      "Su tamaño se calculó a partir de una sola pinza de unos 46 cm.",
      "A pesar del apodo, no era un escorpión.",
      "Hay especies en Alemania y Estados Unidos."
    ],
    medidas: { largo: 2.5, alto: 0.4 }
  },
  {
    id: 96,
    nombre: "Anomalocaris",
    cientifico: "Anomalocaris canadensis",
    wiki: "Anomalocaris",
    emoji: "🦐",
    estado: "extinto",
    periodo: "Cámbrico (~515–505 Ma)",
    dieta: "Carnívoro",
    tamaño: "34–38 cm",
    peso: "Desconocido",
    habitat: "Mares poco profundos",
    lugarFosil: "Columbia Británica, Canadá",
    añoDescubrimiento: 1892,
    cientifico2: "Joseph Whiteaves",
    descripcion: "Uno de los mayores animales del Cámbrico y de los primeros grandes depredadores.",
    clasificacion: ["Arthropoda","Radiodonta","Carnívoro"],
    significado: "Gamba extraña",
    datos: [
      "Sus partes se describieron por separado: los brazos como una gamba, la boca como una medusa y el cuerpo como una esponja o un gusano.",
      "Tenía ojos compuestos con miles de lentes.",
      "Nadaba ondulando unas aletas a los lados del cuerpo."
    ],
    medidas: { largo: 0.38, alto: 0.12 }
  },
  {
    id: 97,
    nombre: "Helicoprion",
    cientifico: "Helicoprion bessonowi",
    wiki: "Helicoprion",
    emoji: "🦈",
    estado: "extinto",
    periodo: "Pérmico (290–270 Ma)",
    dieta: "Carnívoro",
    tamaño: "~5–8 m (estimado)",
    peso: "Desconocido",
    habitat: "Mares de todo el mundo",
    lugarFosil: "Montes Urales, Rusia",
    añoDescubrimiento: 1899,
    cientifico2: "Aleksandr Karpinski",
    descripcion: "Pez cartilaginoso con los dientes en espiral, como una sierra circular en la mandíbula inferior.",
    clasificacion: ["Chondrichthyes","Holocephali","Carnívoro"],
    significado: "Sierra en espiral",
    datos: [
      "Durante un siglo no se supo dónde iba la espiral: se dibujó en el hocico, en la cola y en el lomo.",
      "No era un tiburón: está más cerca de las quimeras.",
      "Comía probablemente animales blandos, como calamares."
    ],
    medidas: { largo: 6.5, alto: 1.3 }
  },
  {
    id: 98,
    nombre: "Argentavis",
    cientifico: "Argentavis magnificens",
    wiki: "Argentavis",
    emoji: "🦅",
    estado: "extinto",
    periodo: "Mioceno tardío (9–6,8 Ma)",
    dieta: "Carnívoro",
    tamaño: "Envergadura de 5–6 m",
    peso: "70–72 kg",
    habitat: "Llanuras y laderas de los Andes",
    lugarFosil: "La Pampa, Argentina",
    añoDescubrimiento: 1980,
    cientifico2: "Kenneth Campbell y Eduardo Tonni",
    descripcion: "El ave voladora más pesada que se conoce, pariente lejana de los cóndores.",
    clasificacion: ["Aves","Teratornithidae","Carnívoro"],
    significado: "Ave de Argentina",
    datos: [
      "Solo la supera en envergadura Pelagornis sandersi, un ave marina.",
      "Planeaba aprovechando las corrientes de aire.",
      "Pesaba unas cinco veces más que un cóndor actual."
    ],
    medidas: { largo: 1.5, alto: 1.7 }
  },
  {
    id: 99,
    nombre: "Neandertal",
    cientifico: "Homo neanderthalensis",
    wiki: "Neanderthal;La Ferrassie 1;La Chapelle-aux-Saints 1;Neanderthal 1",
    emoji: "🦴",
    estado: "extinto",
    periodo: "Pleistoceno (~400.000–40.000 años)",
    dieta: "Omnívoro",
    tamaño: "1,55–1,68 m de alto",
    peso: "60–80 kg",
    habitat: "Europa y Asia occidental y central",
    lugarFosil: "Valle de Neander, Alemania",
    añoDescubrimiento: 1856,
    cientifico2: "Johann Carl Fuhlrott",
    descripcion: "Especie humana muy próxima a la nuestra. Fabricaba herramientas, usaba el fuego y enterraba a algunos de sus muertos.",
    clasificacion: ["Mammalia","Hominidae","Omnívoro"],
    significado: "Humano del valle de Neander",
    datos: [
      "Las personas con antepasados de fuera de África tienen alrededor de un 2 % de ADN neandertal.",
      "Su cerebro era tan grande como el nuestro.",
      "La península ibérica fue uno de sus últimos refugios."
    ],
    medidas: { largo: 0.6, alto: 1.65 }
  },
  {
    id: 100,
    nombre: "Lucy (Australopithecus)",
    cientifico: "Australopithecus afarensis",
    wiki: "Australopithecus afarensis",
    emoji: "🦴",
    estado: "extinto",
    periodo: "Plioceno (3,9–2,9 Ma)",
    dieta: "Omnívoro",
    tamaño: "1,05–1,5 m de alto",
    peso: "29–45 kg",
    habitat: "Sabanas y bosques del este de África",
    lugarFosil: "Hadar, Etiopía",
    añoDescubrimiento: 1974,
    cientifico2: "Donald Johanson y colegas",
    descripcion: "Antepasado o pariente cercano de los humanos. Caminaba erguido, pero tenía un cerebro pequeño. Lucy es su esqueleto más famoso.",
    clasificacion: ["Mammalia","Hominidae","Omnívoro"],
    significado: "Simio del sur de Afar",
    datos: [
      "Lucy debe su nombre a una canción de los Beatles que sonaba en el campamento.",
      "Las huellas de Laetoli (Tanzania) demuestran que ya andaba sobre dos piernas hace 3,6 millones de años.",
      "De Lucy se conserva alrededor del 40 % del esqueleto."
    ],
    medidas: { largo: 0.5, alto: 1.1 }
  },
  {
    "id": 101,
    "nombre": "Hallucigenia",
    "cientifico": "Hallucigenia sparsa",
    "wiki": "Hallucigenia",
    "emoji": "🐛",
    "estado": "extinto",
    "periodo": "Cámbrico (~508 Ma)",
    "dieta": "Omnívoro",
    "tamaño": "0,5–5,5 cm de largo",
    "peso": "Desconocido",
    "habitat": "Fondo de mares poco profundos",
    "lugarFosil": "Canadá (Burgess Shale)",
    "añoDescubrimiento": 1911,
    "cientifico2": "Charles Walcott",
    "descripcion": "Animal diminuto del Cámbrico, con patas blandas acabadas en garras y dos filas de espinas en la espalda. Es pariente de los actuales gusanos de terciopelo.",
    "clasificacion": [
      "Lobopodia",
      "Panarthropoda",
      "Omnívoro"
    ],
    "significado": "Alucinación, por su aspecto tan raro",
    "datos": [
      "Primero se dibujó al revés: se creía que andaba sobre las espinas.",
      "Durante décadas tampoco se supo qué extremo era la cabeza. Se resolvió en 2015, al encontrar sus ojos y sus dientes.",
      "De qué se alimentaba no se sabe con seguridad; quizá de esponjas o restos."
    ],
    "medidas": {
      "largo": 0.05,
      "alto": 0.03
    }
  },
  {
    "id": 102,
    "nombre": "Opabinia",
    "cientifico": "Opabinia regalis",
    "wiki": "Opabinia",
    "emoji": "🦐",
    "estado": "extinto",
    "periodo": "Cámbrico (~508 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "4–7 cm de largo",
    "peso": "Desconocido",
    "habitat": "Fondo de mares poco profundos",
    "lugarFosil": "Canadá (Burgess Shale)",
    "añoDescubrimiento": 1912,
    "cientifico2": "Charles Walcott",
    "descripcion": "Tenía cinco ojos y una trompa flexible acabada en una pinza, con la que probablemente se llevaba la comida a la boca.",
    "clasificacion": [
      "Arthropoda",
      "Opabiniidae",
      "Carnívoro"
    ],
    "significado": "Por el paso de Opabin, en las Montañas Rocosas de Canadá",
    "datos": [
      "Cuando se presentó su reconstrucción en 1972, el público se echó a reír.",
      "Es un pariente lejano de los insectos, las arañas y los cangrejos.",
      "Nadaba moviendo las aletas de los lados del cuerpo."
    ],
    "medidas": {
      "largo": 0.07,
      "alto": 0.02
    }
  },
  {
    "id": 103,
    "nombre": "Isotelus, el trilobites gigante",
    "cientifico": "Isotelus rex",
    "wiki": "Isotelus",
    "emoji": "🐛",
    "estado": "extinto",
    "periodo": "Ordovícico tardío (~445 Ma)",
    "dieta": "Omnívoro",
    "tamaño": "72 cm de largo",
    "peso": "Desconocido",
    "habitat": "Mares tropicales poco profundos",
    "lugarFosil": "Canadá (Manitoba)",
    "añoDescubrimiento": 1998,
    "cientifico2": "David Rudkin y colegas",
    "descripcion": "El mayor trilobites completo que se conoce. La mayoría de los trilobites medían solo unos centímetros.",
    "clasificacion": [
      "Arthropoda",
      "Trilobita",
      "Omnívoro"
    ],
    "significado": "Extremos iguales, porque la cabeza y la cola se parecen",
    "datos": [
      "Apareció en la costa de la bahía de Hudson, hoy un lugar muy frío que entonces estaba cerca del ecuador.",
      "Los trilobites fueron de los primeros animales con ojos complejos, hechos de cristales de calcita.",
      "Muchos trilobites se enrollaban como las cochinillas para protegerse."
    ],
    "medidas": {
      "largo": 0.72,
      "alto": 0.07
    }
  },
  {
    "id": 104,
    "nombre": "Eryops",
    "cientifico": "Eryops megacephalus",
    "wiki": "Eryops",
    "emoji": "🦎",
    "estado": "extinto",
    "periodo": "Pérmico temprano (299–275 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "1,5–2 m de largo",
    "peso": "~90 kg",
    "habitat": "Ríos, lagos y pantanos",
    "lugarFosil": "Texas y Nuevo México, EE. UU.",
    "añoDescubrimiento": 1877,
    "cientifico2": "Edward Drinker Cope",
    "descripcion": "Gran anfibio de cabeza enorme y cuerpo robusto. Fue uno de los mayores depredadores de tierra y agua dulce de su época.",
    "clasificacion": [
      "Temnospondyli",
      "Eryopidae",
      "Carnívoro"
    ],
    "significado": "Cara alargada",
    "datos": [
      "Además de los dientes de la mandíbula, tenía dientes en el paladar para sujetar peces.",
      "Sus patas cortas y fuertes le permitían andar por tierra, aunque dependía del agua.",
      "Compartía territorio con Dimetrodon."
    ],
    "medidas": {
      "largo": 2,
      "alto": 0.5
    }
  },
  {
    "id": 105,
    "nombre": "Diplocaulus",
    "cientifico": "Diplocaulus magnicornis",
    "wiki": "Diplocaulus",
    "emoji": "🦎",
    "estado": "extinto",
    "periodo": "Pérmico temprano (299–272 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~1 m de largo",
    "peso": "Desconocido",
    "habitat": "Ríos y lagos",
    "lugarFosil": "Texas, EE. UU.",
    "añoDescubrimiento": 1882,
    "cientifico2": "Edward Drinker Cope",
    "descripcion": "Anfibio con la cabeza en forma de bumerán. Vivía en el fondo de ríos y lagos.",
    "clasificacion": [
      "Lepospondyli",
      "Diplocaulidae",
      "Carnívoro"
    ],
    "significado": "Tallo doble, por sus vértebras",
    "datos": [
      "Según pruebas con modelos en túnel de viento, su cabeza funcionaba como un ala y le ayudaba a subir rápido en el agua.",
      "Las crías tenían la cabeza casi normal: los «cuernos» crecían con la edad.",
      "Se han encontrado grupos en madrigueras de barro, algunos mordidos por Dimetrodon."
    ],
    "medidas": {
      "largo": 1,
      "alto": 0.15
    }
  },
  {
    "id": 106,
    "nombre": "Mesosaurus",
    "cientifico": "Mesosaurus tenuidens",
    "wiki": "Mesosaurus",
    "emoji": "🦎",
    "estado": "extinto",
    "periodo": "Pérmico temprano (~280 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "Alrededor de 1 m de largo, quizá más",
    "peso": "Desconocido",
    "habitat": "Mar interior salado",
    "lugarFosil": "Sudáfrica, Namibia, Brasil y Uruguay",
    "añoDescubrimiento": 1865,
    "cientifico2": "Paul Gervais",
    "descripcion": "Uno de los primeros reptiles que volvieron a vivir en el agua. Es famoso por ser una de las pruebas de que los continentes se mueven.",
    "clasificacion": [
      "Reptilia",
      "Mesosauridae",
      "Carnívoro"
    ],
    "significado": "Lagarto intermedio",
    "datos": [
      "Sus fósiles aparecen en África y en Sudamérica, hoy separadas por un océano que no podría haber cruzado.",
      "Alfred Wegener lo usó como prueba de la deriva continental.",
      "Tenía muchos dientes finos como agujas, con los que atrapaba pequeños crustáceos."
    ],
    "medidas": {
      "largo": 1,
      "alto": 0.12
    }
  },
  {
    "id": 107,
    "nombre": "Tanystropheus",
    "cientifico": "Tanystropheus hydroides",
    "wiki": "Tanystropheus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Triásico medio (~242 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "5–6 m de largo",
    "peso": "Desconocido",
    "habitat": "Costas y mares cálidos",
    "lugarFosil": "Suiza e Italia (Monte San Giorgio)",
    "añoDescubrimiento": 1852,
    "cientifico2": "Hermann von Meyer (género)",
    "descripcion": "Reptil con un cuello tres veces más largo que el tronco. Probablemente cazaba peces y calamares al acecho, bajo el agua.",
    "clasificacion": [
      "Reptilia",
      "Archosauromorpha",
      "Tanystropheidae",
      "Carnívoro"
    ],
    "significado": "El de las vértebras largas",
    "datos": [
      "Su cuello tenía solo 13 vértebras, pero larguísimas.",
      "En 1923 se publicó como un reptil volador, porque sus vértebras se confundieron con huesos de ala.",
      "Un estudio de 2023 describió dos cuellos arrancados de un mordisco."
    ],
    "medidas": {
      "largo": 5.5,
      "alto": 0.9
    }
  },
  {
    "id": 108,
    "nombre": "Cynognathus",
    "cientifico": "Cynognathus crateronotus",
    "wiki": "Cynognathus",
    "emoji": "🐺",
    "estado": "extinto",
    "periodo": "Triásico temprano-medio (247–237 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~1,2 m de largo",
    "peso": "Desconocido",
    "habitat": "Llanuras cálidas y secas",
    "lugarFosil": "Sudáfrica, Argentina y la Antártida",
    "añoDescubrimiento": 1895,
    "cientifico2": "Harry Seeley",
    "descripcion": "Pariente cercano de los antepasados de los mamíferos, con cabeza de perro y dientes de varios tipos.",
    "clasificacion": [
      "Synapsida",
      "Cynodontia",
      "Carnívoro"
    ],
    "significado": "Mandíbula de perro",
    "datos": [
      "Tenía incisivos, colmillos y muelas, como los mamíferos.",
      "Sus fósiles aparecen en continentes hoy separados: prueba de que estuvieron unidos.",
      "La cabeza medía unos 30 cm, muy grande para su cuerpo."
    ],
    "medidas": {
      "largo": 1.2,
      "alto": 0.5
    }
  },
  {
    "id": 109,
    "nombre": "Cryolophosaurus",
    "cientifico": "Cryolophosaurus ellioti",
    "wiki": "Cryolophosaurus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Jurásico temprano (~190 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "6–7 m de largo",
    "peso": "~465 kg (estimado)",
    "habitat": "Bosques templados",
    "lugarFosil": "Antártida (monte Kirkpatrick)",
    "añoDescubrimiento": 1991,
    "cientifico2": "William Hammer",
    "descripcion": "Uno de los mayores carnívoros de su época. Tenía una cresta que cruzaba la frente de lado a lado.",
    "clasificacion": [
      "Theropoda",
      "Dinosauria",
      "Carnívoro"
    ],
    "significado": "Lagarto de cresta helada",
    "datos": [
      "Fue el primer dinosaurio carnívoro encontrado en la Antártida.",
      "Lo apodaron «Elvisaurus» porque su cresta recuerda al tupé de Elvis Presley.",
      "La Antártida no estaba helada entonces: tenía bosques."
    ],
    "medidas": {
      "largo": 6.5,
      "alto": 2
    }
  },
  {
    "id": 110,
    "nombre": "Kentrosaurus",
    "cientifico": "Kentrosaurus aethiopicus",
    "wiki": "Kentrosaurus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Jurásico tardío (~152 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~4,5 m de largo",
    "peso": "1.000–1.600 kg",
    "habitat": "Llanuras costeras",
    "lugarFosil": "Tanzania (Tendaguru)",
    "añoDescubrimiento": 1915,
    "cientifico2": "Edwin Hennig",
    "descripcion": "Pariente pequeño de Stegosaurus, con placas en el cuello y largas púas desde la mitad de la espalda hasta la cola.",
    "clasificacion": [
      "Stegosauria",
      "Dinosauria",
      "Herbívoro"
    ],
    "significado": "Lagarto con púas",
    "datos": [
      "Según un estudio con modelos digitales, su cola golpeaba con fuerza suficiente para romper huesos.",
      "En Tendaguru trabajaron cientos de personas entre 1909 y 1913, que llevaban los huesos a pie hasta la costa.",
      "Buena parte de sus fósiles se perdió en la Segunda Guerra Mundial."
    ],
    "medidas": {
      "largo": 4.5,
      "alto": 1.6
    }
  },
  {
    "id": 111,
    "nombre": "Suchomimus",
    "cientifico": "Suchomimus tenerensis",
    "wiki": "Suchomimus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Cretácico temprano (125–112 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "9,5–11 m de largo",
    "peso": "2.500–5.000 kg",
    "habitat": "Ríos y llanuras inundables",
    "lugarFosil": "Níger (desierto del Teneré)",
    "añoDescubrimiento": 1997,
    "cientifico2": "Paul Sereno y colegas",
    "descripcion": "Pariente de Spinosaurus y Baryonyx, con hocico largo y estrecho para atrapar peces.",
    "clasificacion": [
      "Theropoda",
      "Spinosauridae",
      "Dinosauria",
      "Carnívoro"
    ],
    "significado": "El que imita a un cocodrilo",
    "datos": [
      "Tenía más de cien dientes, curvados hacia atrás.",
      "La garra del pulgar era una hoz enorme.",
      "Vivió en el mismo lugar que Nigersaurus y el cocodrilo gigante Sarcosuchus."
    ],
    "medidas": {
      "largo": 10.5,
      "alto": 3.2
    }
  },
  {
    "id": 112,
    "nombre": "Acrocanthosaurus",
    "cientifico": "Acrocanthosaurus atokensis",
    "wiki": "Acrocanthosaurus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Cretácico temprano (113–110 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~11,5 m de largo",
    "peso": "4.400–6.000 kg",
    "habitat": "Llanuras y costas con ríos",
    "lugarFosil": "Oklahoma y Texas, EE. UU.",
    "añoDescubrimiento": 1950,
    "cientifico2": "J. Willis Stovall y Wann Langston",
    "descripcion": "El gran depredador de Norteamérica millones de años antes de T. rex. Tenía una cresta de músculo y piel a lo largo de la espalda.",
    "clasificacion": [
      "Theropoda",
      "Carcharodontosauridae",
      "Dinosauria",
      "Carnívoro"
    ],
    "significado": "Lagarto de espinas altas",
    "datos": [
      "Las espinas de sus vértebras medían más de dos veces la altura del hueso.",
      "Las famosas huellas del río Paluxy (Texas) pueden ser suyas.",
      "Sus brazos eran cortos pero muy fuertes, con tres garras."
    ],
    "medidas": {
      "largo": 11.5,
      "alto": 3.7
    }
  },
  {
    "id": 113,
    "nombre": "Corythosaurus",
    "cientifico": "Corythosaurus casuarius",
    "wiki": "Corythosaurus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Cretácico tardío (77–75 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "8–9 m de largo",
    "peso": "~3.000 kg",
    "habitat": "Bosques y llanuras costeras",
    "lugarFosil": "Alberta, Canadá",
    "añoDescubrimiento": 1914,
    "cientifico2": "Barnum Brown",
    "descripcion": "Dinosaurio de pico de pato con una cresta redonda y hueca, parecida a un casco.",
    "clasificacion": [
      "Ornithischia",
      "Hadrosauridae",
      "Dinosauria",
      "Herbívoro"
    ],
    "significado": "Lagarto con casco",
    "datos": [
      "El aire pasaba por los tubos de la cresta y es probable que hiciera sonidos graves.",
      "Se conservan ejemplares con la piel marcada en la roca.",
      "En 1916 un barco que llevaba fósiles de este tipo a Londres fue hundido por la marina alemana."
    ],
    "medidas": {
      "largo": 8.5,
      "alto": 3.5
    }
  },
  {
    "id": 114,
    "nombre": "Pelecanimimus",
    "cientifico": "Pelecanimimus polyodon",
    "wiki": "Pelecanimimus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Cretácico temprano (~126 Ma)",
    "dieta": "Omnívoro",
    "tamaño": "~2 m de largo",
    "peso": "~25 kg (estimado)",
    "habitat": "Humedal con lagos",
    "lugarFosil": "España (Las Hoyas, Cuenca)",
    "añoDescubrimiento": 1994,
    "cientifico2": "Bernardino Pérez-Moreno y colegas",
    "descripcion": "Pequeño terópodo español, pariente antiguo de los dinosaurios con aspecto de avestruz.",
    "clasificacion": [
      "Theropoda",
      "Ornithomimosauria",
      "Dinosauria",
      "Omnívoro"
    ],
    "significado": "El que imita a un pelícano",
    "datos": [
      "Tenía unos 220 dientes, más que ningún otro terópodo conocido.",
      "Conserva restos de una bolsa en la garganta, como la de un pelícano, y una pequeña cresta blanda.",
      "Se encontró en el mismo yacimiento que Concavenator."
    ],
    "medidas": {
      "largo": 2,
      "alto": 1
    }
  },
  {
    "id": 115,
    "nombre": "Deinosuchus",
    "cientifico": "Deinosuchus riograndensis",
    "wiki": "Deinosuchus",
    "emoji": "🐊",
    "estado": "extinto",
    "periodo": "Cretácico tardío (82–73 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~8 m o más de largo",
    "peso": "Varias toneladas",
    "habitat": "Ríos, estuarios y costas",
    "lugarFosil": "Estados Unidos y México",
    "añoDescubrimiento": 1909,
    "cientifico2": "William Jacob Holland (género)",
    "descripcion": "Pariente gigante de los cocodrilos que vivía a los dos lados del mar que partía Norteamérica.",
    "clasificacion": [
      "Crocodylia",
      "Reptilia",
      "Carnívoro"
    ],
    "significado": "Cocodrilo terrible",
    "datos": [
      "Hay huesos de dinosaurio y caparazones de tortuga con marcas de sus dientes.",
      "Se le calculaban hasta 12 m. Un estudio de 2025 midió unos 7,7 m en un ejemplar, aunque los hubo mayores.",
      "Ese mismo estudio propone que toleraba el agua salada, y así habría cruzado el mar."
    ],
    "medidas": {
      "largo": 8.5,
      "alto": 1.1
    }
  },
  {
    "id": 116,
    "nombre": "Parapuzosia, el amonites gigante",
    "cientifico": "Parapuzosia seppenradensis",
    "wiki": "Parapuzosia",
    "emoji": "🐚",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~83–72 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~1,8 m de diámetro",
    "peso": "~1.450 kg con la concha (discutido)",
    "habitat": "Mar abierto",
    "lugarFosil": "Alemania (Seppenrade)",
    "añoDescubrimiento": 1895,
    "cientifico2": "Hermann Landois",
    "descripcion": "El mayor amonites conocido: un pariente de los calamares y pulpos dentro de una concha en espiral más alta que muchas personas.",
    "clasificacion": [
      "Mollusca",
      "Cephalopoda",
      "Ammonoidea",
      "Carnívoro"
    ],
    "significado": "Por el lugar donde apareció, Seppenrade",
    "datos": [
      "Al ejemplar más famoso le falta parte de la concha; entero mediría alrededor de 2 m.",
      "Los amonites llenaban de gas las cámaras de la concha para flotar.",
      "Desaparecieron en la misma extinción que los dinosaurios."
    ],
    "medidas": {
      "largo": 1.8,
      "alto": 1.8
    }
  },
  {
    "id": 117,
    "nombre": "Hesperornis",
    "cientifico": "Hesperornis regalis",
    "wiki": "Hesperornis",
    "emoji": "🐧",
    "estado": "extinto",
    "periodo": "Cretácico tardío (83–78 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~1,8 m de largo",
    "peso": "Desconocido",
    "habitat": "Mar interior de Norteamérica",
    "lugarFosil": "Kansas, EE. UU.",
    "añoDescubrimiento": 1872,
    "cientifico2": "Othniel Charles Marsh",
    "descripcion": "Ave marina con dientes que no podía volar. Buceaba para pescar impulsándose con las patas.",
    "clasificacion": [
      "Aves",
      "Hesperornithes",
      "Carnívoro"
    ],
    "significado": "Ave del oeste",
    "datos": [
      "Sus alas eran diminutas, casi inútiles.",
      "Sus dientes ayudaron a demostrar que las aves vienen de los reptiles.",
      "En tierra se movía muy mal: seguramente solo salía para anidar."
    ],
    "medidas": {
      "largo": 1.8,
      "alto": 0.9
    }
  },
  {
    "id": 118,
    "nombre": "Hatzegopteryx",
    "cientifico": "Hatzegopteryx thambema",
    "wiki": "Hatzegopteryx",
    "emoji": "🦅",
    "estado": "extinto",
    "periodo": "Cretácico tardío (70–66 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "10–12 m de envergadura (estimado)",
    "peso": "200–250 kg (estimado)",
    "habitat": "Isla con bosques y llanuras",
    "lugarFosil": "Rumanía (Hațeg, Transilvania)",
    "añoDescubrimiento": 2002,
    "cientifico2": "Éric Buffetaut y colegas",
    "descripcion": "Pterosaurio gigante de cuello corto y muy fuerte. Pudo ser el mayor depredador de una isla llena de dinosaurios enanos.",
    "clasificacion": [
      "Pterosauria",
      "Azhdarchidae",
      "Reptilia",
      "Carnívoro"
    ],
    "significado": "Ala de Hațeg",
    "datos": [
      "Al principio sus huesos se confundieron con los de un dinosaurio carnívoro.",
      "En su isla no se han encontrado grandes dinosaurios carnívoros, así que quizá ocupaba su lugar.",
      "Se conocen muy pocos huesos, y por eso su tamaño es una estimación."
    ],
    "medidas": {
      "largo": 11,
      "alto": 4.5
    }
  },
  {
    "id": 119,
    "nombre": "Gastornis",
    "cientifico": "Gastornis parisiensis",
    "wiki": "Gastornis",
    "emoji": "🦤",
    "estado": "extinto",
    "periodo": "Paleoceno–Eoceno (57–45 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~2 m de alto",
    "peso": "~175 kg",
    "habitat": "Bosques tropicales",
    "lugarFosil": "Francia, Alemania y Norteamérica",
    "añoDescubrimiento": 1855,
    "cientifico2": "Gaston Planté",
    "descripcion": "Ave gigante que no volaba, con un pico enorme. Fue de los animales más grandes de Europa tras la desaparición de los dinosaurios.",
    "clasificacion": [
      "Aves",
      "Gastornithidae",
      "Herbívoro"
    ],
    "significado": "Ave de Gaston",
    "datos": [
      "Durante años se dibujó cazando caballos pequeños, pero el análisis de sus huesos indica que comía plantas.",
      "Usaría el pico para partir frutos y semillas duras.",
      "Es pariente de los patos y las gallinas, no de los avestruces."
    ],
    "medidas": {
      "largo": 1.5,
      "alto": 2
    }
  },
  {
    "id": 120,
    "nombre": "Ambulocetus",
    "cientifico": "Ambulocetus natans",
    "wiki": "Ambulocetus",
    "emoji": "🐊",
    "estado": "extinto",
    "periodo": "Eoceno (~48 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~3 m de largo",
    "peso": "140–235 kg",
    "habitat": "Costas, ríos y estuarios",
    "lugarFosil": "Pakistán",
    "añoDescubrimiento": 1994,
    "cientifico2": "Hans Thewissen y colegas",
    "descripcion": "Antepasado o pariente de las ballenas que todavía tenía patas. Vivía entre el agua y la tierra, un poco como un cocodrilo.",
    "clasificacion": [
      "Mammalia",
      "Cetacea",
      "Carnívoro"
    ],
    "significado": "Ballena que camina y nada",
    "datos": [
      "Nadaba moviendo la espalda arriba y abajo, como las nutrias.",
      "El análisis de sus dientes indica que se movía entre agua dulce y salada.",
      "Oía bajo el agua en parte gracias a la mandíbula, como los delfines de hoy."
    ],
    "medidas": {
      "largo": 3,
      "alto": 0.6
    }
  },
  {
    "id": 121,
    "nombre": "Uintatherium",
    "cientifico": "Uintatherium anceps",
    "wiki": "Uintatherium",
    "emoji": "🦏",
    "estado": "extinto",
    "periodo": "Eoceno (~46–40 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~4 m de largo",
    "peso": "~2.000 kg",
    "habitat": "Bosques cerca de lagos y ríos",
    "lugarFosil": "Wyoming y Utah, EE. UU.",
    "añoDescubrimiento": 1872,
    "cientifico2": "Joseph Leidy",
    "descripcion": "Mamífero del tamaño de un rinoceronte, con seis bultos óseos en la cabeza y dos colmillos largos como sables.",
    "clasificacion": [
      "Mammalia",
      "Dinocerata",
      "Herbívoro"
    ],
    "significado": "Bestia de los montes Uinta",
    "datos": [
      "Tenía un cerebro muy pequeño para su tamaño.",
      "Marsh y Cope pelearon por ponerle nombre, y le dieron muchos distintos.",
      "A pesar de los colmillos, solo comía plantas."
    ],
    "medidas": {
      "largo": 4,
      "alto": 1.6
    }
  },
  {
    "id": 122,
    "nombre": "Deinotherium",
    "cientifico": "Deinotherium giganteum",
    "wiki": "Deinotherium",
    "emoji": "🐘",
    "estado": "extinto",
    "periodo": "Mioceno–Plioceno (~15–3 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "3,6–4 m de alto",
    "peso": "8.000–12.000 kg",
    "habitat": "Bosques",
    "lugarFosil": "Europa (Alemania, España, Grecia...)",
    "añoDescubrimiento": 1829,
    "cientifico2": "Johann Jakob Kaup",
    "descripcion": "Pariente de los elefantes con los colmillos en la mandíbula de abajo y curvados hacia el suelo.",
    "clasificacion": [
      "Mammalia",
      "Proboscidea",
      "Herbívoro"
    ],
    "significado": "Bestia terrible",
    "datos": [
      "No está claro para qué usaba esos colmillos; quizá para apartar o romper ramas.",
      "Al principio se dibujó con la mandíbula al revés, porque nadie había visto algo así.",
      "Era más alto que un elefante africano actual."
    ],
    "medidas": {
      "largo": 6,
      "alto": 3.8
    }
  },
  {
    "id": 123,
    "nombre": "León marsupial",
    "cientifico": "Thylacoleo carnifex",
    "wiki": "Thylacoleo",
    "emoji": "🦁",
    "estado": "extinto",
    "periodo": "Pleistoceno (~2 Ma – hace 40.000 años)",
    "dieta": "Carnívoro",
    "tamaño": "~1,5 m de largo",
    "peso": "100–130 kg",
    "habitat": "Bosques y zonas de matorral",
    "lugarFosil": "Australia",
    "añoDescubrimiento": 1859,
    "cientifico2": "Richard Owen",
    "descripcion": "El mayor mamífero carnívoro de Australia. No era un león, sino un pariente de los koalas y los wombats.",
    "clasificacion": [
      "Mammalia",
      "Marsupialia",
      "Carnívoro"
    ],
    "significado": "León con bolsa y verdugo",
    "datos": [
      "Para su tamaño, tenía una de las mordidas más fuertes entre los mamíferos.",
      "En lugar de colmillos usaba dos grandes incisivos y unas muelas largas como cuchillas.",
      "Las marcas de garras en cuevas muestran que trepaba muy bien."
    ],
    "medidas": {
      "largo": 1.5,
      "alto": 0.75
    }
  },
  {
    "id": 124,
    "nombre": "Diprotodon",
    "cientifico": "Diprotodon optatum",
    "wiki": "Diprotodon",
    "emoji": "🐻",
    "estado": "extinto",
    "periodo": "Pleistoceno (~1,8 Ma – hace 40.000 años)",
    "dieta": "Herbívoro",
    "tamaño": "~3 m de largo",
    "peso": "~2.700 kg",
    "habitat": "Sabanas y bosques abiertos",
    "lugarFosil": "Australia",
    "añoDescubrimiento": 1838,
    "cientifico2": "Richard Owen",
    "descripcion": "El mayor marsupial que ha existido: un pariente de los wombats del tamaño de un hipopótamo.",
    "clasificacion": [
      "Mammalia",
      "Marsupialia",
      "Herbívoro"
    ],
    "significado": "Dos dientes delanteros",
    "datos": [
      "Según el análisis de un diente, hacía migraciones cada año, algo que no hace ningún marsupial actual.",
      "Llevaba a las crías en una bolsa, como los canguros.",
      "Convivió miles de años con los primeros humanos de Australia."
    ],
    "medidas": {
      "largo": 3,
      "alto": 1.8
    }
  },
  {
    "id": 125,
    "nombre": "Gigantopithecus",
    "cientifico": "Gigantopithecus blacki",
    "wiki": "Gigantopithecus",
    "emoji": "🦍",
    "estado": "extinto",
    "periodo": "Pleistoceno (~2,2 Ma – hace 215.000 años)",
    "dieta": "Herbívoro",
    "tamaño": "Hasta 3 m de alto (estimado)",
    "peso": "200–300 kg (estimado)",
    "habitat": "Bosques tropicales",
    "lugarFosil": "Sur de China",
    "añoDescubrimiento": 1935,
    "cientifico2": "Ralph von Koenigswald",
    "descripcion": "El mayor simio conocido. Era pariente de los orangutanes.",
    "clasificacion": [
      "Mammalia",
      "Hominidae",
      "Herbívoro"
    ],
    "significado": "Simio gigante",
    "datos": [
      "Se descubrió en una farmacia de Hong Kong, donde vendían sus dientes como «huesos de dragón».",
      "Solo se conocen cuatro mandíbulas y casi 2.000 dientes, así que su tamaño es una estimación.",
      "Desapareció cuando los bosques cambiaron y no supo adaptarse a otra comida, según un estudio de 2024."
    ],
    "medidas": {
      "largo": 1.2,
      "alto": 2.7
    }
  },
  {
    "id": 126,
    "nombre": "Majungasaurus",
    "cientifico": "Majungasaurus crenatissimus",
    "wiki": "Majungasaurus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Cretácico tardío (70–66 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "6–7 m",
    "peso": "~1.100 kg",
    "habitat": "Llanuras semiáridas con ríos de Madagascar",
    "lugarFosil": "Madagascar",
    "añoDescubrimiento": "1896",
    "cientifico2": "Charles Depéret",
    "descripcion": "Terópodo de hocico corto y brazos diminutos. Era el gran depredador de Madagascar al final del Cretácico.",
    "clasificacion": [
      "Dinosauria",
      "Theropoda",
      "Abelisauridae",
      "Carnívoro"
    ],
    "significado": "Lagarto de Mahajanga (Madagascar)",
    "datos": [
      "Varios huesos de Majungasaurus llevan marcas de dientes de su propia especie: se comían entre ellos, vivos o ya muertos.",
      "Tenía un bulto de hueso, como un cuerno corto, en lo alto de la cabeza.",
      "Durante años, un trozo de su cráneo se atribuyó a un dinosaurio de cabeza abovedada."
    ],
    "medidas": {
      "largo": 6.5,
      "alto": 2.2
    }
  },
  {
    "id": 127,
    "nombre": "Megalosaurus",
    "cientifico": "Megalosaurus bucklandii",
    "wiki": "Megalosaurus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Jurásico medio (~166 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~6 m",
    "peso": "~700–2.000 kg",
    "habitat": "Costas y bosques de Inglaterra",
    "lugarFosil": "Oxfordshire, Inglaterra",
    "añoDescubrimiento": "1824",
    "cientifico2": "William Buckland",
    "descripcion": "El primer dinosaurio que recibió un nombre científico, en 1824, cuando la palabra «dinosaurio» todavía no existía.",
    "clasificacion": [
      "Dinosauria",
      "Theropoda",
      "Megalosauridae",
      "Carnívoro"
    ],
    "significado": "Gran lagarto",
    "datos": [
      "Al principio lo imaginaron como un lagarto enorme que andaba a cuatro patas.",
      "Es uno de los tres animales con los que Richard Owen creó el grupo de los dinosaurios en 1842.",
      "Durante más de un siglo se llamó Megalosaurus a casi cualquier terópodo grande mal conocido."
    ],
    "medidas": {
      "largo": 6,
      "alto": 2
    }
  },
  {
    "id": 128,
    "nombre": "Citipati",
    "cientifico": "Citipati osmolskae",
    "wiki": "Citipati",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~75–71 Ma)",
    "dieta": "Omnívoro",
    "tamaño": "2,5–2,9 m",
    "peso": "~80 kg",
    "habitat": "Desiertos y dunas de Asia",
    "lugarFosil": "Desierto del Gobi, Mongolia",
    "añoDescubrimiento": "2001",
    "cientifico2": "James Clark, Mark Norell y Rinchen Barsbold",
    "descripcion": "Pariente de Oviraptor, con pico y sin dientes. Se han encontrado ejemplares fosilizados sentados sobre sus huevos.",
    "clasificacion": [
      "Dinosauria",
      "Theropoda",
      "Oviraptoridae",
      "Omnívoro"
    ],
    "significado": "Señor de la pira funeraria, una figura budista",
    "datos": [
      "El ejemplar más famoso, apodado «Big Mama», murió con los brazos abiertos alrededor del nido.",
      "Colocaba los huevos en círculos, dejando libre el centro para no aplastarlos.",
      "Muchos dibujos de Oviraptor se basan en realidad en fósiles de Citipati o de parientes suyos."
    ],
    "medidas": {
      "largo": 2.7,
      "alto": 1.4
    }
  },
  {
    "id": 129,
    "nombre": "Gigantoraptor",
    "cientifico": "Gigantoraptor erlianensis",
    "wiki": "Gigantoraptor",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Cretácico tardío (edad exacta discutida)",
    "dieta": "Desconocida (quizá omnívoro)",
    "tamaño": "~8 m",
    "peso": "~2.000 kg (estimado)",
    "habitat": "Llanuras con ríos de Asia",
    "lugarFosil": "Mongolia Interior, China",
    "añoDescubrimiento": "2007",
    "cientifico2": "Xu Xing y colegas",
    "descripcion": "El mayor de los dinosaurios con pico parecidos a Oviraptor. Casi todos sus parientes eran del tamaño de una persona o más pequeños.",
    "clasificacion": [
      "Dinosauria",
      "Theropoda",
      "Caenagnathidae",
      "Omnívoro"
    ],
    "significado": "Ladrón gigante",
    "datos": [
      "Lo descubrieron por casualidad en 2005, mientras grababan un documental sobre otro dinosaurio.",
      "Las líneas de crecimiento de sus huesos indican que murió con unos 11 años y todavía no había terminado de crecer.",
      "Podría ser el autor de unos huevos enormes, de casi medio metro, encontrados en Asia."
    ],
    "medidas": {
      "largo": 8,
      "alto": 3.5
    }
  },
  {
    "id": 130,
    "nombre": "Mononykus",
    "cientifico": "Mononykus olecranus",
    "wiki": "Mononykus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~70 Ma)",
    "dieta": "Carnívoro (insectos)",
    "tamaño": "1–1,2 m",
    "peso": "~3,5 kg",
    "habitat": "Llanuras con ríos de Asia",
    "lugarFosil": "Desierto del Gobi, Mongolia",
    "añoDescubrimiento": "1993",
    "cientifico2": "Altangerel Perle y colegas",
    "descripcion": "Pequeño dinosaurio con plumas, patas largas y unos brazos cortísimos acabados en una sola garra grande.",
    "clasificacion": [
      "Dinosauria",
      "Theropoda",
      "Alvarezsauridae",
      "Carnívoro"
    ],
    "significado": "Una sola garra",
    "datos": [
      "Cada mano tenía una garra de unos 7,5 cm; los demás dedos casi habían desaparecido.",
      "Se piensa que usaba la garra para abrir nidos de termitas, como un oso hormiguero.",
      "Al principio se llamó Mononychus, pero ese nombre ya lo tenía un escarabajo."
    ],
    "medidas": {
      "largo": 1.1,
      "alto": 0.5
    }
  },
  {
    "id": 131,
    "nombre": "Dreadnoughtus",
    "cientifico": "Dreadnoughtus schrani",
    "wiki": "Dreadnoughtus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~76–70 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~26 m",
    "peso": "25.000–59.000 kg (muy discutido)",
    "habitat": "Llanuras y bosques de América del Sur",
    "lugarFosil": "Santa Cruz, Patagonia, Argentina",
    "añoDescubrimiento": "2014",
    "cientifico2": "Kenneth Lacovara y colegas",
    "descripcion": "Uno de los titanosaurios gigantes mejor conocidos: se conserva cerca de la mitad de su esqueleto.",
    "clasificacion": [
      "Dinosauria",
      "Sauropoda",
      "Titanosauria",
      "Herbívoro"
    ],
    "significado": "No teme a nada",
    "datos": [
      "El primer estudio calculó que pesaba 59 toneladas; otros con modelos en 3D lo dejan muy por debajo de 40.",
      "El ejemplar más completo aún estaba creciendo cuando murió.",
      "El cráneo no se ha encontrado, algo habitual en los saurópodos."
    ],
    "medidas": {
      "largo": 26,
      "alto": 8
    }
  },
  {
    "id": 132,
    "nombre": "Mamenchisaurus",
    "cientifico": "Mamenchisaurus constructus",
    "wiki": "Mamenchisaurus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Jurásico tardío (~160 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "13–26 m, según la especie",
    "peso": "Varias decenas de toneladas en las especies mayores",
    "habitat": "Bosques y llanuras de Asia",
    "lugarFosil": "Sichuan, China",
    "añoDescubrimiento": "1954",
    "cientifico2": "Yang Zhongjian",
    "descripcion": "Saurópodo chino famoso por su cuello, que podía ser la mitad de todo su cuerpo.",
    "clasificacion": [
      "Dinosauria",
      "Sauropoda",
      "Mamenchisauridae",
      "Herbívoro"
    ],
    "significado": "Lagarto de Mamenxi, por un error al apuntar el lugar",
    "datos": [
      "Un estudio de 2023 calculó que el cuello de una de sus especies, M. sinocanadorum, medía unos 15 m.",
      "Sus vértebras estaban llenas de aire, y eso hacía el cuello mucho más ligero.",
      "El primer esqueleto apareció en las obras de una carretera."
    ],
    "medidas": {
      "largo": 22,
      "alto": 8
    }
  },
  {
    "id": 133,
    "nombre": "Shunosaurus",
    "cientifico": "Shunosaurus lii",
    "wiki": "Shunosaurus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Jurásico medio-tardío (~160 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~9,5 m",
    "peso": "~3.000 kg",
    "habitat": "Bosques y llanuras de Asia",
    "lugarFosil": "Dashanpu, Sichuan, China",
    "añoDescubrimiento": "1983",
    "cientifico2": "Dong Zhiming, Zhou Shiwu y Zhang Yihong",
    "descripcion": "Saurópodo de cuello corto, para ser de su grupo, con una maza de hueso al final de la cola.",
    "clasificacion": [
      "Dinosauria",
      "Sauropoda",
      "Herbívoro"
    ],
    "significado": "Lagarto de Shu, el antiguo nombre de Sichuan",
    "datos": [
      "La maza llevaba encima dos pares de pinchos cortos. La descubrieron años después que el resto del animal.",
      "Se conocen unos veinte ejemplares, varios casi completos: es uno de los saurópodos mejor conocidos.",
      "Los primeros huesos los encontraron estudiantes en 1977, junto a una carretera."
    ],
    "medidas": {
      "largo": 9.5,
      "alto": 3
    }
  },
  {
    "id": 134,
    "nombre": "Huayangosaurus",
    "cientifico": "Huayangosaurus taibaii",
    "wiki": "Huayangosaurus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Jurásico medio-tardío (~165 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~4,5 m",
    "peso": "~500 kg",
    "habitat": "Bosques y llanuras de Asia",
    "lugarFosil": "Dashanpu, Sichuan, China",
    "añoDescubrimiento": "1982",
    "cientifico2": "Dong Zhiming, Tang Zilu y Zhou Shiwu",
    "descripcion": "Uno de los estegosaurios más antiguos, bastante más pequeño que Stegosaurus, que vivió unos 10 o 15 millones de años después.",
    "clasificacion": [
      "Dinosauria",
      "Stegosauria",
      "Herbívoro"
    ],
    "significado": "Lagarto de Huayang, otro nombre antiguo de Sichuan",
    "datos": [
      "Tenía dientes en la punta del hocico, donde Stegosaurus solo tenía pico.",
      "Sus patas delanteras eran casi tan largas como las traseras.",
      "Llevaba placas estrechas en el lomo y pinchos en la cola."
    ],
    "medidas": {
      "largo": 4.5,
      "alto": 1.6
    }
  },
  {
    "id": 135,
    "nombre": "Pachyrhinosaurus",
    "cientifico": "Pachyrhinosaurus canadensis",
    "wiki": "Pachyrhinosaurus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Cretácico tardío (74–68 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "6–8 m",
    "peso": "3.000–4.000 kg",
    "habitat": "Llanuras costeras de Alberta y Alaska",
    "lugarFosil": "Alberta, Canadá, y Alaska, EE. UU.",
    "añoDescubrimiento": "1950",
    "cientifico2": "Charles M. Sternberg",
    "descripcion": "Pariente de Triceratops que, en lugar de un cuerno en la nariz, tenía un bulto de hueso grueso y rugoso.",
    "clasificacion": [
      "Dinosauria",
      "Ceratopsia",
      "Ceratopsidae",
      "Herbívoro"
    ],
    "significado": "Lagarto de nariz gruesa",
    "datos": [
      "Se conocen tres especies. Una vivía en Alaska, donde había meses de oscuridad en invierno.",
      "Una de las especies lleva el nombre de Al Lakusta, el profesor que encontró en 1974 un yacimiento con muchos ejemplares juntos.",
      "Es el protagonista de la película «Caminando entre dinosaurios» (2013)."
    ],
    "medidas": {
      "largo": 7,
      "alto": 2.5
    }
  },
  {
    "id": 136,
    "nombre": "Ouranosaurus",
    "cientifico": "Ouranosaurus nigeriensis",
    "wiki": "Ouranosaurus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Cretácico temprano (~112 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "7–8,3 m",
    "peso": "~2.200–4.000 kg",
    "habitat": "Llanuras con ríos del actual Sáhara",
    "lugarFosil": "Gadoufaoua, Níger",
    "añoDescubrimiento": "1976",
    "cientifico2": "Philippe Taquet",
    "descripcion": "Pariente de Iguanodon con una vela o joroba a lo largo del lomo, sostenida por espinas de las vértebras muy altas.",
    "clasificacion": [
      "Dinosauria",
      "Ornithopoda",
      "Herbívoro"
    ],
    "significado": "Lagarto valiente",
    "datos": [
      "No se sabe si las espinas llevaban una vela fina o una joroba con reservas de grasa.",
      "Compartía territorio con Suchomimus y con el cocodrilo gigante Sarcosuchus.",
      "Tenía el hocico ancho y plano, parecido al de un pato."
    ],
    "medidas": {
      "largo": 8,
      "alto": 3
    }
  },
  {
    "id": 137,
    "nombre": "Shantungosaurus",
    "cientifico": "Shantungosaurus giganteus",
    "wiki": "Shantungosaurus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~75 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~15 m",
    "peso": "~13.000 kg",
    "habitat": "Bosques y llanuras de Asia",
    "lugarFosil": "Zhucheng, Shandong, China",
    "añoDescubrimiento": "1973",
    "cientifico2": "Hu Chengzhi",
    "descripcion": "El mayor dinosaurio de pico de pato que se conoce, y uno de los mayores animales terrestres que no eran saurópodos.",
    "clasificacion": [
      "Dinosauria",
      "Ornithopoda",
      "Hadrosauridae",
      "Herbívoro"
    ],
    "significado": "Lagarto de Shandong",
    "datos": [
      "Solo su cráneo medía 1,63 m de largo.",
      "Los primeros huesos aparecieron en 1964, cuando se buscaba petróleo.",
      "Como los demás hadrosaurios, molía las plantas con cientos de dientes pegados unos a otros."
    ],
    "medidas": {
      "largo": 15,
      "alto": 4.5
    }
  },
  {
    "id": 138,
    "nombre": "Leaellynasaura",
    "cientifico": "Leaellynasaura amicagraphica",
    "wiki": "Leaellynasaura",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Cretácico temprano (~110 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~1 m (quizá más, por la cola)",
    "peso": "Pocos kilos",
    "habitat": "Bosques polares del sur de Australia",
    "lugarFosil": "Dinosaur Cove, Australia",
    "añoDescubrimiento": "1989",
    "cientifico2": "Tom Rich y Patricia Vickers-Rich",
    "descripcion": "Pequeño herbívoro que vivía dentro del círculo polar, cuando Australia estaba mucho más al sur y pasaba parte del invierno a oscuras.",
    "clasificacion": [
      "Dinosauria",
      "Ornithischia",
      "Herbívoro"
    ],
    "significado": "Lagarto de Leaellyn",
    "datos": [
      "Lleva el nombre de Leaellyn, la hija de los científicos que lo describieron.",
      "Sus ojos eran grandes, quizá para ver con poca luz, aunque el cráneo conocido es de un animal joven.",
      "Tenía una cola larguísima para el tamaño de su cuerpo."
    ],
    "medidas": {
      "largo": 1.2,
      "alto": 0.4
    }
  },
  {
    "id": 139,
    "nombre": "Nothosaurus",
    "cientifico": "Nothosaurus mirabilis",
    "wiki": "Nothosaurus",
    "emoji": "🦎",
    "estado": "extinto",
    "periodo": "Triásico medio-tardío (~245–228 Ma)",
    "dieta": "Carnívoro (peces)",
    "tamaño": "Hasta 5–7 m en las especies mayores",
    "peso": "Desconocido",
    "habitat": "Costas y mares someros de Europa y Asia",
    "lugarFosil": "Baviera, Alemania",
    "añoDescubrimiento": "1834",
    "cientifico2": "Georg zu Münster",
    "descripcion": "Reptil que vivía entre el mar y la costa, un poco como una foca, pariente antiguo de los plesiosaurios.",
    "clasificacion": [
      "Reptilia",
      "Sauropterygia",
      "Carnívoro"
    ],
    "significado": "Falso lagarto",
    "datos": [
      "Tenía dientes finos que encajaban como un cepo para sujetar peces.",
      "En China hay huellas de sus «remos» marcadas en el fondo del mar del Triásico.",
      "Sus patas aún tenían dedos, quizá unidos por una membrana."
    ],
    "medidas": {
      "largo": 4,
      "alto": 0.8
    }
  },
  {
    "id": 140,
    "nombre": "Placodus",
    "cientifico": "Placodus gigas",
    "wiki": "Placodus",
    "emoji": "🦎",
    "estado": "extinto",
    "periodo": "Triásico medio (~245–240 Ma)",
    "dieta": "Carnívoro (moluscos)",
    "tamaño": "2,5–3 m",
    "peso": "Desconocido",
    "habitat": "Costas y mares someros de Europa",
    "lugarFosil": "Alemania",
    "añoDescubrimiento": "1833",
    "cientifico2": "Louis Agassiz",
    "descripcion": "Reptil marino robusto que comía animales con concha: los arrancaba con los dientes de delante y los trituraba con los del fondo.",
    "clasificacion": [
      "Reptilia",
      "Sauropterygia",
      "Placodontia",
      "Carnívoro"
    ],
    "significado": "Diente plano",
    "datos": [
      "Sus dientes eran tan raros que al principio se creyó que eran de un pez.",
      "Los huesos gruesos le ayudaban a hundirse y a quedarse en el fondo.",
      "Otros placodontos, sus parientes, acabaron con un caparazón parecido al de las tortugas."
    ],
    "medidas": {
      "largo": 2.5,
      "alto": 0.7
    }
  },
  {
    "id": 141,
    "nombre": "Rhamphorhynchus",
    "cientifico": "Rhamphorhynchus muensteri",
    "wiki": "Rhamphorhynchus",
    "emoji": "🦅",
    "estado": "extinto",
    "periodo": "Jurásico tardío (~150 Ma)",
    "dieta": "Carnívoro (peces)",
    "tamaño": "Hasta 1,8 m de envergadura",
    "peso": "Desconocido",
    "habitat": "Islas y lagunas del sur de Alemania",
    "lugarFosil": "Solnhofen, Alemania",
    "añoDescubrimiento": "1846",
    "cientifico2": "Hermann von Meyer",
    "descripcion": "Pterosaurio de cola larga, terminada en un pequeño timón de piel, con dientes hacia delante para atrapar peces.",
    "clasificacion": [
      "Reptilia",
      "Pterosauria",
      "Carnívoro"
    ],
    "significado": "Hocico con pico",
    "datos": [
      "Un fósil famoso muestra a un Rhamphorhynchus atrapado con un gran pez, Aspidorhynchus: murieron juntos.",
      "Algunos fósiles tienen restos de peces en el estómago.",
      "Se conocen más de cien ejemplares, de crías a adultos."
    ],
    "medidas": {
      "largo": 1.8,
      "alto": 0.5
    }
  },
  {
    "id": 142,
    "nombre": "Tupandactylus",
    "cientifico": "Tupandactylus imperator",
    "wiki": "Tupandactylus",
    "emoji": "🦅",
    "estado": "extinto",
    "periodo": "Cretácico temprano (~115 Ma)",
    "dieta": "Desconocida (quizá herbívoro)",
    "tamaño": "3–4 m de envergadura (estimado)",
    "peso": "Desconocido",
    "habitat": "Lagunas del noreste de Brasil",
    "lugarFosil": "Cuenca de Araripe, Brasil",
    "añoDescubrimiento": "1997",
    "cientifico2": "Diogenes Campos y Alexander Kellner",
    "descripcion": "Pterosaurio con una cresta enorme en la cabeza, sostenida por dos varillas de hueso y hecha sobre todo de tejido blando.",
    "clasificacion": [
      "Reptilia",
      "Pterosauria",
      "Tapejaridae"
    ],
    "significado": "Dedo de Tupã, el trueno en la tradición tupí",
    "datos": [
      "La cresta ocupaba cerca de cinco sextas partes de la cabeza vista de lado.",
      "En 2022 se estudió un ejemplar con plumas de distintos tipos y colores en la cresta.",
      "De esta especie casi solo se conocen cráneos, así que su tamaño es una estimación."
    ],
    "medidas": {
      "largo": 3.2,
      "alto": 1.2
    }
  },
  {
    "id": 143,
    "nombre": "Pterodaustro",
    "cientifico": "Pterodaustro guinazui",
    "wiki": "Pterodaustro",
    "emoji": "🦅",
    "estado": "extinto",
    "periodo": "Cretácico temprano (~105 Ma)",
    "dieta": "Carnívoro (animales diminutos del agua)",
    "tamaño": "2,5–3 m de envergadura",
    "peso": "Desconocido",
    "habitat": "Lagos del centro de Argentina",
    "lugarFosil": "San Luis, Argentina",
    "añoDescubrimiento": "1970",
    "cientifico2": "José Bonaparte",
    "descripcion": "Comía como un flamenco: filtraba el agua con unos mil dientes finos como cerdas.",
    "clasificacion": [
      "Reptilia",
      "Pterosauria",
      "Ctenochasmatidae",
      "Carnívoro"
    ],
    "significado": "Ala del sur",
    "datos": [
      "Los dientes de la mandíbula inferior eran largos y flexibles, y el pico se curvaba hacia arriba.",
      "Se han encontrado cientos de fósiles, entre ellos crías y hasta un huevo con el embrión dentro.",
      "A veces se dibuja de color rosa, como los flamencos, pero no hay ninguna prueba de ello."
    ],
    "medidas": {
      "largo": 2.7,
      "alto": 0.9
    }
  },
  {
    "id": 144,
    "nombre": "Kelenken",
    "cientifico": "Kelenken guillermoi",
    "wiki": "Kelenken",
    "emoji": "🦤",
    "estado": "extinto",
    "periodo": "Mioceno medio (~15 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~3 m de alto (estimado)",
    "peso": "Más de 100 kg (estimado)",
    "habitat": "Llanuras de la Patagonia",
    "lugarFosil": "Comallo, Río Negro, Argentina",
    "añoDescubrimiento": "2007",
    "cientifico2": "Sara Bertelli, Luis Chiappe y Claudia Tambussi",
    "descripcion": "Una de las «aves del terror»: grandes cazadoras que no volaban y vivieron en Sudamérica durante millones de años.",
    "clasificacion": [
      "Aves",
      "Phorusrhacidae",
      "Carnívoro"
    ],
    "significado": "De un espíritu con forma de ave de los tehuelches",
    "datos": [
      "Tiene el cráneo más grande conocido en un ave: 71,6 cm.",
      "Los huesos de sus patas, largos y finos, indican que corría bien.",
      "Sus parientes vivos más cercanos son las seriemas, unas aves de patas largas de Sudamérica."
    ],
    "medidas": {
      "largo": 1.8,
      "alto": 2.8
    }
  },
  {
    "id": 145,
    "nombre": "Ave elefante",
    "cientifico": "Aepyornis maximus",
    "wiki": "Aepyornis",
    "emoji": "🦤",
    "estado": "extinto",
    "periodo": "Holoceno (extinta hacia el siglo XI)",
    "dieta": "Herbívoro",
    "tamaño": "~3 m de alto",
    "peso": "Entre 275 y 1.000 kg",
    "habitat": "Bosques y sabanas de Madagascar",
    "lugarFosil": "Madagascar",
    "añoDescubrimiento": "1851",
    "cientifico2": "Isidore Geoffroy Saint-Hilaire",
    "descripcion": "Ave que no volaba y una de las más pesadas de todos los tiempos. Desapareció siglos después de que las personas llegaran a Madagascar.",
    "clasificacion": [
      "Aves",
      "Palaeognathae",
      "Herbívoro"
    ],
    "significado": "Ave alta (Aepyornis)",
    "datos": [
      "Ponía los huevos más grandes que se conocen: algunos equivalen a unos 150 huevos de gallina.",
      "Su pariente vivo más cercano es el kiwi de Nueva Zelanda, según el ADN.",
      "Aún se encuentran cáscaras de sus huevos en las playas de Madagascar."
    ],
    "medidas": {
      "largo": 2,
      "alto": 3
    }
  },
  {
    "id": 146,
    "nombre": "Andrewsarchus",
    "cientifico": "Andrewsarchus mongoliensis",
    "wiki": "Andrewsarchus",
    "emoji": "🐺",
    "estado": "extinto",
    "periodo": "Eoceno medio (~45–40 Ma)",
    "dieta": "Omnívoro",
    "tamaño": "Desconocido: solo se conoce el cráneo (83 cm)",
    "peso": "Desconocido",
    "habitat": "Llanuras de Asia",
    "lugarFosil": "Mongolia Interior, China",
    "añoDescubrimiento": "1923",
    "cientifico2": "Kan Chuen Pao",
    "descripcion": "Mamífero conocido por un solo cráneo gigante, de 83 cm. Durante décadas se dibujó como un lobo enorme.",
    "clasificacion": [
      "Mammalia",
      "Artiodactyla",
      "Omnívoro"
    ],
    "significado": "Jefe de Andrews, por Roy Chapman Andrews",
    "datos": [
      "Era pariente de los hipopótamos, las ballenas y los entelodontos, no de los lobos.",
      "El cráneo se encontró en 1923 y sigue siendo el único seguro.",
      "Como falta el resto del cuerpo, los tamaños que se dan son solo suposiciones."
    ],
    "medidas": {
      "largo": 3.4,
      "alto": 1.6
    }
  },
  {
    "id": 147,
    "nombre": "Oso de cara corta",
    "cientifico": "Arctodus simus",
    "wiki": "Arctodus",
    "emoji": "🐻",
    "estado": "extinto",
    "periodo": "Pleistoceno (~1,4 Ma – hace 12.800 años)",
    "dieta": "Omnívoro",
    "tamaño": "1,6–1,7 m de alto a los hombros",
    "peso": "~770 kg los machos grandes",
    "habitat": "Praderas y bosques de América del Norte",
    "lugarFosil": "California, EE. UU.",
    "añoDescubrimiento": "1879",
    "cientifico2": "Edward Drinker Cope",
    "descripcion": "Uno de los mayores osos que han existido. De pie sobre las patas traseras pasaba de 3 metros.",
    "clasificacion": [
      "Mammalia",
      "Carnivora",
      "Ursidae",
      "Omnívoro"
    ],
    "significado": "Diente de oso (Arctodus)",
    "datos": [
      "Se le imaginó como un cazador muy veloz, pero un estudio de 2010 concluyó que comía de todo.",
      "Los machos podían pesar casi el doble que las hembras.",
      "Su pariente vivo más cercano es el oso de anteojos, de los Andes."
    ],
    "medidas": {
      "largo": 2.6,
      "alto": 1.7
    }
  },
  {
    "id": 148,
    "nombre": "Lobo terrible",
    "cientifico": "Aenocyon dirus",
    "wiki": "Dire wolf",
    "emoji": "🐺",
    "estado": "extinto",
    "periodo": "Pleistoceno (~125.000–10.000 años)",
    "dieta": "Carnívoro",
    "tamaño": "~1,5 m (sin la cola)",
    "peso": "~60–68 kg",
    "habitat": "Praderas y bosques de América",
    "lugarFosil": "Indiana, EE. UU.",
    "añoDescubrimiento": "1858",
    "cientifico2": "Joseph Leidy",
    "descripcion": "Cánido robusto, algo más pesado que el lobo gris. Solo en La Brea se han encontrado restos de miles de ejemplares.",
    "clasificacion": [
      "Mammalia",
      "Carnivora",
      "Canidae",
      "Carnívoro"
    ],
    "significado": "Lobo terrible",
    "datos": [
      "En 2021 su ADN mostró que no era un lobo de verdad: su rama se separó hace más de 5 millones de años.",
      "En 2025 una empresa presentó como «lobos terribles» a tres lobos grises con unos pocos genes cambiados.",
      "Tenía un mordisco más fuerte que el del lobo gris."
    ],
    "medidas": {
      "largo": 1.6,
      "alto": 0.85
    }
  },
  {
    "id": 149,
    "nombre": "Mastodonte americano",
    "cientifico": "Mammut americanum",
    "wiki": "Mastodon;Mammut",
    "emoji": "🐘",
    "estado": "extinto",
    "periodo": "Plioceno–Pleistoceno (~3,5 Ma – hace 11.000 años)",
    "dieta": "Herbívoro",
    "tamaño": "2,5–3 m de alto",
    "peso": "4.000–9.000 kg",
    "habitat": "Bosques de América del Norte",
    "lugarFosil": "Nueva York y Kentucky, EE. UU.",
    "añoDescubrimiento": "1792",
    "cientifico2": "Robert Kerr",
    "descripcion": "Pariente lejano de los elefantes y los mamuts. Era más bajo y robusto que un mamut, y vivía sobre todo en los bosques.",
    "clasificacion": [
      "Mammalia",
      "Proboscidea",
      "Herbívoro"
    ],
    "significado": "Diente con forma de pezón (mastodonte)",
    "datos": [
      "Sus muelas tenían picos para triturar ramas y hojas; las de los mamuts eran planas, para la hierba.",
      "En 1739 unos soldados franceses recogieron huesos suyos en Kentucky y los enviaron a París.",
      "Thomas Jefferson creía que aún podía quedar alguno vivo en el oeste de Norteamérica."
    ],
    "medidas": {
      "largo": 4.5,
      "alto": 2.8
    }
  },
  {
    "id": 150,
    "nombre": "Elasmotherium",
    "cientifico": "Elasmotherium sibiricum",
    "wiki": "Elasmotherium",
    "emoji": "🦏",
    "estado": "extinto",
    "periodo": "Pleistoceno (hasta hace ~39.000 años)",
    "dieta": "Herbívoro",
    "tamaño": "~4,5 m",
    "peso": "~3.500 kg",
    "habitat": "Estepa fría de Eurasia",
    "lugarFosil": "Rusia, Ucrania y Kazajistán",
    "añoDescubrimiento": "1808",
    "cientifico2": "Gotthelf Fischer von Waldheim",
    "descripcion": "Rinoceronte gigante conocido como «unicornio siberiano» por el gran cuerno que se le suponía en la frente.",
    "clasificacion": [
      "Mammalia",
      "Perissodactyla",
      "Rhinocerotidae",
      "Herbívoro"
    ],
    "significado": "Bestia de placas, por sus dientes",
    "datos": [
      "Nunca se ha encontrado el cuerno. Un estudio de 2021 propone que en la frente solo tenía una almohadilla dura.",
      "Se creía extinguido hace 200.000 años, hasta que en 2018 se fecharon huesos de hace 39.000: convivió con personas.",
      "Sus muelas crecían durante toda la vida, porque la hierba las desgastaba mucho."
    ],
    "medidas": {
      "largo": 4.5,
      "alto": 2.2
    }
  },
  {
    "id": 151,
    "nombre": "Sivatherium",
    "cientifico": "Sivatherium giganteum",
    "wiki": "Sivatherium",
    "emoji": "🦒",
    "estado": "extinto",
    "periodo": "Plioceno–Pleistoceno (~2,5 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~1,8–2,2 m de alto a los hombros",
    "peso": "~1.200 kg",
    "habitat": "Sabanas y bosques del sur de Asia",
    "lugarFosil": "Colinas Siwalik, India",
    "añoDescubrimiento": "1836",
    "cientifico2": "Hugh Falconer y Proby Cautley",
    "descripcion": "Pariente de la jirafa con cuello corto, cuerpo robusto y grandes cuernos anchos sobre la cabeza.",
    "clasificacion": [
      "Mammalia",
      "Artiodactyla",
      "Giraffidae",
      "Herbívoro"
    ],
    "significado": "Bestia de Shiva, el dios hindú",
    "datos": [
      "Al principio se pensó que unía a los rumiantes con los elefantes.",
      "Tenía dos cuernos pequeños sobre los ojos y otros dos, de unos 70 cm, más atrás.",
      "Un modelo de 2016 calculó que pesaba más de una tonnelada: de los mayores rumiantes conocidos."
    ],
    "medidas": {
      "largo": 3,
      "alto": 2.8
    }
  },
  {
    "id": 152,
    "nombre": "Homo erectus",
    "cientifico": "Homo erectus",
    "wiki": "Homo erectus",
    "emoji": "🦴",
    "estado": "extinto",
    "periodo": "Pleistoceno (~2 Ma – hace 110.000 años)",
    "dieta": "Omnívoro",
    "tamaño": "1,45–1,85 m de alto",
    "peso": "40–68 kg",
    "habitat": "Sabanas y bosques de África y Asia",
    "lugarFosil": "Java, Indonesia",
    "añoDescubrimiento": "1891",
    "cientifico2": "Eugène Dubois",
    "descripcion": "La especie humana que más tiempo ha existido: casi dos millones de años. Tenía un cuerpo parecido al nuestro y fue de las primeras en salir de África.",
    "clasificacion": [
      "Mammalia",
      "Hominidae",
      "Omnívoro"
    ],
    "significado": "Humano erguido",
    "datos": [
      "El «niño de Turkana», hallado en Kenia en 1984, es uno de los esqueletos humanos antiguos más completos.",
      "Fabricaba hachas de piedra talladas por los dos lados.",
      "Los últimos conocidos vivieron en Java hace entre 117.000 y 108.000 años."
    ],
    "medidas": {
      "largo": 0.6,
      "alto": 1.7
    }
  },
  {
    "id": 153,
    "nombre": "Homo floresiensis",
    "cientifico": "Homo floresiensis",
    "wiki": "Homo floresiensis",
    "emoji": "🦴",
    "estado": "extinto",
    "periodo": "Pleistoceno (~100.000–50.000 años)",
    "dieta": "Omnívoro",
    "tamaño": "~1,06 m de alto",
    "peso": "~25–30 kg",
    "habitat": "Bosques de la isla de Flores",
    "lugarFosil": "Cueva de Liang Bua, Flores, Indonesia",
    "añoDescubrimiento": "2003",
    "cientifico2": "Mike Morwood y colegas",
    "descripcion": "Una especie humana de un metro de alto que vivió en una isla de Indonesia. La apodaron «hobbit».",
    "clasificacion": [
      "Mammalia",
      "Hominidae",
      "Omnívoro"
    ],
    "significado": "Humano de Flores",
    "datos": [
      "Su cerebro era del tamaño del de un chimpancé, pero usaba herramientas de piedra.",
      "Vivía junto a elefantes enanos, cigüeñas gigantes y dragones de Komodo.",
      "Probablemente desciende de Homo erectus, que se hizo pequeño al vivir en una isla."
    ],
    "medidas": {
      "largo": 0.4,
      "alto": 1.06
    }
  },
  {
    "id": 154,
    "nombre": "Leedsichthys",
    "cientifico": "Leedsichthys problematicus",
    "wiki": "Leedsichthys",
    "emoji": "🐟",
    "estado": "extinto",
    "periodo": "Jurásico medio-tardío (~165–152 Ma)",
    "dieta": "Carnívoro (plancton)",
    "tamaño": "8–16 m",
    "peso": "Desconocido",
    "habitat": "Mares someros de Europa",
    "lugarFosil": "Peterborough, Inglaterra",
    "añoDescubrimiento": "1889",
    "cientifico2": "Arthur Smith Woodward",
    "descripcion": "Probablemente el mayor pez óseo de todos los tiempos. Era pacífico: filtraba el agua para comer plancton, como el tiburón ballena.",
    "clasificacion": [
      "Actinopterygii",
      "Pachycormidae",
      "Pisces"
    ],
    "significado": "Pez de Leeds, por Alfred Leeds",
    "datos": [
      "Nunca se ha hallado un esqueleto completo, y se llegó a decir que medía casi 30 m.",
      "Los anillos de crecimiento de sus huesos indican que vivía al menos 40 años.",
      "«Problematicus» se debe a lo difícil que fue entender sus huesos rotos."
    ],
    "medidas": {
      "largo": 14,
      "alto": 3
    }
  },
  {
    "id": 155,
    "nombre": "Xiphactinus",
    "cientifico": "Xiphactinus audax",
    "wiki": "Xiphactinus",
    "emoji": "🐟",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~100–66 Ma)",
    "dieta": "Carnívoro (peces)",
    "tamaño": "5–6 m",
    "peso": "Desconocido",
    "habitat": "Mar interior de Norteamérica",
    "lugarFosil": "Kansas, EE. UU.",
    "añoDescubrimiento": "1870",
    "cientifico2": "Joseph Leidy",
    "descripcion": "Pez depredador de cuerpo alargado y dientes como colmillos, que asomaban incluso con la boca cerrada.",
    "clasificacion": [
      "Actinopterygii",
      "Ichthyodectidae",
      "Pisces",
      "Carnívoro"
    ],
    "significado": "Rayo con forma de espada, por su aleta",
    "datos": [
      "Un fósil famoso conserva dentro otro pez entero de casi 2 m: quizá murió por tragárselo.",
      "Vivía en el mar que partía Norteamérica en dos, junto a mosasaurios y plesiosaurios.",
      "También se han encontrado sus restos en Europa y Australia."
    ],
    "medidas": {
      "largo": 5,
      "alto": 1.2
    }
  },
  {
    "id": 156,
    "nombre": "Ichthyostega",
    "cientifico": "Ichthyostega stensioei",
    "wiki": "Ichthyostega",
    "emoji": "🐊",
    "estado": "extinto",
    "periodo": "Devónico tardío (~365–360 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "1–1,5 m",
    "peso": "Desconocido",
    "habitat": "Ríos y pantanos del Devónico",
    "lugarFosil": "Groenlandia",
    "añoDescubrimiento": "1932",
    "cientifico2": "Gunnar Säve-Söderbergh",
    "descripcion": "Uno de los primeros animales con patas. Pasaba mucho tiempo en el agua, pero podía arrastrarse por tierra.",
    "clasificacion": [
      "Tetrapoda",
      "Carnívoro"
    ],
    "significado": "Techo de pez, por los huesos de su cráneo",
    "datos": [
      "Sus patas traseras tenían siete dedos, no cinco.",
      "Un modelo en 3D de 2012 indicó que no podía andar como una salamandra: avanzaba apoyándose en las patas delanteras.",
      "Conservaba una aleta en la cola, como los peces."
    ],
    "medidas": {
      "largo": 1.3,
      "alto": 0.3
    }
  },
  {
    "id": 157,
    "nombre": "Aegirocassis",
    "cientifico": "Aegirocassis benmoulai",
    "wiki": "Aegirocassis",
    "emoji": "🦐",
    "estado": "extinto",
    "periodo": "Ordovícico temprano (~480 Ma)",
    "dieta": "Carnívoro (plancton)",
    "tamaño": "~2 m",
    "peso": "Desconocido",
    "habitat": "Mares fríos cerca del polo sur",
    "lugarFosil": "Fezouata, Marruecos",
    "añoDescubrimiento": "2015",
    "cientifico2": "Peter Van Roy, Allison Daley y Derek Briggs",
    "descripcion": "Pariente gigante de Anomalocaris que no cazaba: filtraba el agua para comer plancton, como hacen hoy algunas ballenas.",
    "clasificacion": [
      "Arthropoda",
      "Radiodonta"
    ],
    "significado": "Casco de Aegir, el dios nórdico del mar",
    "datos": [
      "Fue uno de los mayores animales de su época.",
      "El nombre de la especie es un homenaje a Mohamed Ben Moula, el buscador de fósiles que lo encontró.",
      "Tenía dos filas de aletas a los lados, una pista de cómo surgieron las patas de los artrópodos."
    ],
    "medidas": {
      "largo": 2,
      "alto": 0.5
    }
  },
  {
    "id": 158,
    "nombre": "Pikaia",
    "cientifico": "Pikaia gracilens",
    "wiki": "Pikaia",
    "emoji": "🐟",
    "estado": "extinto",
    "periodo": "Cámbrico (~508 Ma)",
    "dieta": "Desconocida (quizá partículas del agua)",
    "tamaño": "~4 cm",
    "peso": "Desconocido",
    "habitat": "Mares poco profundos",
    "lugarFosil": "Canadá (Burgess Shale)",
    "añoDescubrimiento": "1911",
    "cientifico2": "Charles D. Walcott",
    "descripcion": "Animal parecido a un gusano plano que nadaba ondulando el cuerpo. Es un pariente antiguo de todos los animales con columna vertebral.",
    "clasificacion": [
      "Chordata"
    ],
    "significado": "Del monte Pika, en Canadá",
    "datos": [
      "Al principio se clasificó como un gusano, pariente de las lombrices.",
      "Tenía músculos en bloques, como los de los peces.",
      "Tenía dos pequeños tentáculos en la cabeza, y no se le han visto ojos."
    ],
    "medidas": {
      "largo": 0.04,
      "alto": 0.008
    }
  },
  {
    "id": 159,
    "nombre": "Dickinsonia",
    "cientifico": "Dickinsonia costata",
    "wiki": "Dickinsonia",
    "emoji": "🐛",
    "estado": "extinto",
    "periodo": "Ediacárico (~567–550 Ma)",
    "dieta": "Desconocida (quizá microbios del fondo)",
    "tamaño": "De pocos milímetros a más de 1 m",
    "peso": "Desconocido",
    "habitat": "Fondo de mares poco profundos",
    "lugarFosil": "Australia, Rusia y Ucrania",
    "añoDescubrimiento": "1947",
    "cientifico2": "Reg Sprigg",
    "descripcion": "Un óvalo plano con rayas, como un felpudo. Es uno de los animales más antiguos que se conocen.",
    "clasificacion": [
      "Animalia"
    ],
    "significado": "De Ben Dickinson, director de minas de Australia del Sur",
    "datos": [
      "En 2018 se encontraron en un fósil restos de colesterol, la grasa típica de los animales: así se confirmó que lo era.",
      "No se le ven boca, ojos ni patas. Quizá absorbía la comida por debajo.",
      "Hay marcas que indican que se posaba en un sitio, comía y se movía a otro."
    ],
    "medidas": {
      "largo": 0.8,
      "alto": 0.01
    }
  },
  {
    "id": 160,
    "nombre": "Postosuchus",
    "cientifico": "Postosuchus kirkpatricki",
    "wiki": "Postosuchus",
    "emoji": "🐊",
    "estado": "extinto",
    "periodo": "Triásico tardío (~220 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "4–5 m",
    "peso": "~250–300 kg",
    "habitat": "Llanuras con ríos del oeste de Pangea",
    "lugarFosil": "Post, Texas, EE. UU.",
    "añoDescubrimiento": "1985",
    "cientifico2": "Sankar Chatterjee",
    "descripcion": "Gran cazador del Triásico. Parecía un dinosaurio carnívoro, pero era pariente de los cocodrilos.",
    "clasificacion": [
      "Reptilia",
      "Archosauria",
      "Rauisuchidae",
      "Carnívoro"
    ],
    "significado": "Cocodrilo de Post, una ciudad de Texas",
    "datos": [
      "Convivió con los primeros dinosaurios, que entonces eran mucho más pequeños.",
      "Sus brazos cortos hacen pensar que andaba sobre todo a dos patas.",
      "Su grupo desapareció al final del Triásico, y los dinosaurios ocuparon su lugar."
    ],
    "medidas": {
      "largo": 4.5,
      "alto": 1.8
    }
  },
  {
    "id": 161,
    "nombre": "Thylacosmilus",
    "cientifico": "Thylacosmilus atrox",
    "wiki": "Thylacosmilus",
    "emoji": "🐆",
    "estado": "extinto",
    "periodo": "Mioceno–Plioceno (~9–3 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~1,5 m (sin la cola)",
    "peso": "~80–120 kg (estimado)",
    "habitat": "Praderas de América del Sur",
    "lugarFosil": "Catamarca, Argentina",
    "añoDescubrimiento": "1933",
    "cientifico2": "Elmer Riggs",
    "descripcion": "Parecía un dientes de sable, pero no era un felino: era pariente de los marsupiales. Los dos grupos llegaron a la misma forma por separado.",
    "clasificacion": [
      "Mammalia",
      "Sparassodonta",
      "Carnívoro"
    ],
    "significado": "Cuchillo con bolsa",
    "datos": [
      "Las raíces de sus colmillos llegaban por encima de los ojos.",
      "La mandíbula inferior tenía dos fundas de hueso donde descansaban los colmillos.",
      "Un estudio de 2020 propone que no cazaba con los colmillos, sino que abría animales ya muertos."
    ],
    "medidas": {
      "largo": 1.6,
      "alto": 0.75
    }
  },
  {
    "id": 162,
    "nombre": "Josephoartigasia",
    "cientifico": "Josephoartigasia monesi",
    "wiki": "Josephoartigasia",
    "emoji": "🐻",
    "estado": "extinto",
    "periodo": "Plioceno–Pleistoceno (~4–2 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~2,5 m (estimado)",
    "peso": "480–1.000 kg (muy discutido)",
    "habitat": "Ríos y bosques de Uruguay",
    "lugarFosil": "San José, Uruguay",
    "añoDescubrimiento": "2008",
    "cientifico2": "Andrés Rinderknecht y Ernesto Blanco",
    "descripcion": "El mayor roedor conocido. Solo se ha encontrado su cráneo, que mide 53 cm de largo.",
    "clasificacion": [
      "Mammalia",
      "Rodentia",
      "Herbívoro"
    ],
    "significado": "De José Artigas, héroe nacional de Uruguay",
    "datos": [
      "Era pariente de la pacarana, un roedor de Sudamérica del tamaño de un perro pequeño.",
      "Sus incisivos aguantaban mucha más fuerza que la de su mordisco: quizá los usaba para cavar o defenderse, como los colmillos de un elefante.",
      "El cráneo apareció en 1987 y pasó años guardado en un museo antes de estudiarse."
    ],
    "medidas": {
      "largo": 2.5,
      "alto": 1.3
    }
  },
  {
    "id": 163,
    "nombre": "Megalania",
    "cientifico": "Varanus priscus",
    "wiki": "Megalania",
    "emoji": "🦎",
    "estado": "extinto",
    "periodo": "Pleistoceno (hasta hace ~50.000 años)",
    "dieta": "Carnívoro",
    "tamaño": "4,5–7 m (muy discutido)",
    "peso": "300–600 kg (estimado)",
    "habitat": "Bosques abiertos y praderas de Australia",
    "lugarFosil": "Queensland, Australia",
    "añoDescubrimiento": "1859",
    "cientifico2": "Richard Owen",
    "descripcion": "El mayor lagarto terrestre conocido, pariente del dragón de Komodo. Vivió en Australia junto a marsupiales gigantes.",
    "clasificacion": [
      "Reptilia",
      "Squamata",
      "Varanidae",
      "Carnívoro"
    ],
    "significado": "Gran vagabundo (Megalania)",
    "datos": [
      "No hay ningún esqueleto completo, y por eso los cálculos de su tamaño varían tanto.",
      "Pudo tener veneno, como el dragón de Komodo, aunque no se ha podido demostrar.",
      "Quizá lo llegaron a ver los primeros habitantes de Australia."
    ],
    "medidas": {
      "largo": 5,
      "alto": 0.9
    }
  },
  {
    "id": 164,
    "nombre": "Estemmenosuchus",
    "cientifico": "Estemmenosuchus uralensis",
    "wiki": "Estemmenosuchus",
    "emoji": "🐖",
    "estado": "extinto",
    "periodo": "Pérmico medio (~267 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "3–4,5 m, según la fuente",
    "peso": "Desconocido",
    "habitat": "Orillas de ríos y lagos de Pangea",
    "lugarFosil": "Región de Perm, Rusia",
    "añoDescubrimiento": "1960",
    "cientifico2": "Piotr Chudinov",
    "descripcion": "Pariente lejano de los mamíferos, del tamaño de un toro, con cuernos de hueso a los lados y encima de la cabeza.",
    "clasificacion": [
      "Synapsida",
      "Therapsida",
      "Dinocephalia",
      "Herbívoro"
    ],
    "significado": "Cocodrilo coronado",
    "datos": [
      "Se conservan marcas de su piel: era lisa, sin escamas ni pelo.",
      "Su cráneo medía unos 65 cm.",
      "Los cuernos seguramente servían para lucirse o medirse con los rivales."
    ],
    "medidas": {
      "largo": 3.2,
      "alto": 1.3
    }
  },
  {
    "id": 165,
    "nombre": "Moschops",
    "cientifico": "Moschops capensis",
    "wiki": "Moschops",
    "emoji": "🐖",
    "estado": "extinto",
    "periodo": "Pérmico medio (~265–260 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~2,5 m",
    "peso": "Desconocido",
    "habitat": "Llanuras del sur de Pangea",
    "lugarFosil": "Karoo, Sudáfrica",
    "añoDescubrimiento": "1911",
    "cientifico2": "Robert Broom",
    "descripcion": "Herbívoro rechoncho, pariente lejano de los mamíferos, con el hueso de la frente muy grueso.",
    "clasificacion": [
      "Synapsida",
      "Therapsida",
      "Dinocephalia",
      "Herbívoro"
    ],
    "significado": "Cara de ternero",
    "datos": [
      "Quizá se empujaban con la cabeza, como hacen hoy algunos animales con cuernos.",
      "En 2017 se escaneó un cráneo con rayos X muy potentes para ver cómo protegía el cerebro de los golpes.",
      "Vivió en Sudáfrica millones de años antes que los primeros dinosaurios."
    ],
    "medidas": {
      "largo": 2.5,
      "alto": 1.3
    }
  },
  {
    "id": 166,
    "nombre": "Oso de las cavernas",
    "cientifico": "Ursus spelaeus",
    "wiki": "Cave bear",
    "emoji": "🐻",
    "estado": "extinto",
    "periodo": "Pleistoceno (hasta hace ~24.000 años)",
    "dieta": "Herbívoro",
    "tamaño": "~2,7–3,5 m",
    "peso": "350–600 kg los machos",
    "habitat": "Bosques y montañas de Europa",
    "lugarFosil": "Alemania",
    "añoDescubrimiento": "1794",
    "cientifico2": "Johann Christian Rosenmüller",
    "descripcion": "Un oso enorme de la Edad de Hielo que pasaba el invierno en las cuevas. A pesar de su tamaño, comía sobre todo plantas.",
    "clasificacion": [
      "Mammalia",
      "Carnivora",
      "Ursidae",
      "Herbívoro"
    ],
    "significado": "Oso de las cavernas",
    "datos": [
      "Hay cuevas con los huesos de cientos de osos: muchos murieron mientras hibernaban.",
      "Era más grande que casi todos los osos pardos de hoy.",
      "Su ADN sigue vivo: los osos pardos llevan un poco, porque las dos especies se cruzaron."
    ],
    "medidas": {
      "largo": 2.9,
      "alto": 1.5
    }
  },
  {
    "id": 167,
    "nombre": "León de las cavernas",
    "cientifico": "Panthera spelaea",
    "wiki": "Panthera spelaea",
    "emoji": "🦁",
    "estado": "extinto",
    "periodo": "Pleistoceno (hasta hace ~14.000 años)",
    "dieta": "Carnívoro",
    "tamaño": "~2 m sin la cola",
    "peso": "Hasta ~340 kg",
    "habitat": "Estepas frías de Europa, Asia y Alaska",
    "lugarFosil": "Alemania",
    "añoDescubrimiento": "1810",
    "cientifico2": "Georg August Goldfuss",
    "descripcion": "Pariente cercano del león actual, adaptado al frío. Los humanos de la Edad de Hielo lo pintaron en las cuevas.",
    "clasificacion": [
      "Mammalia",
      "Carnivora",
      "Felidae",
      "Carnívoro"
    ],
    "significado": "Pantera de las cavernas",
    "datos": [
      "En Siberia han aparecido crías congeladas, con la piel y el pelo conservados.",
      "En las pinturas de la cueva de Chauvet, en Francia, los leones salen sin melena.",
      "No vivía en cuevas: el nombre viene de que allí se encontraron sus huesos."
    ],
    "medidas": {
      "largo": 2.1,
      "alto": 1.2
    }
  },
  {
    "id": 168,
    "nombre": "Homotherium",
    "cientifico": "Homotherium latidens",
    "wiki": "Homotherium",
    "emoji": "🐆",
    "estado": "extinto",
    "periodo": "Plioceno-Pleistoceno (~4 Ma – hace ~12.000 años)",
    "dieta": "Carnívoro",
    "tamaño": "1,5–2 m",
    "peso": "~190 kg",
    "habitat": "Llanuras abiertas de Europa, Asia, África y América",
    "lugarFosil": "Inglaterra",
    "añoDescubrimiento": "1846",
    "cientifico2": "Richard Owen",
    "descripcion": "Felino con dientes de sable más cortos y planos que los de Smilodon, y patas largas de buen corredor.",
    "clasificacion": [
      "Mammalia",
      "Carnivora",
      "Felidae",
      "Carnívoro"
    ],
    "significado": "Bestia igual o parecida",
    "datos": [
      "En 2020 se encontró en Siberia una cría congelada de unas tres semanas, con pelo y bigotes.",
      "Sus patas delanteras eran más largas que las traseras: tenía el lomo inclinado, como una hiena.",
      "Medía más o menos como un león, pero era más ligero de cuerpo."
    ],
    "medidas": {
      "largo": 1.8,
      "alto": 1.1
    }
  },
  {
    "id": 169,
    "nombre": "Uro",
    "cientifico": "Bos primigenius",
    "wiki": "Aurochs",
    "emoji": "🦌",
    "estado": "extinto",
    "periodo": "Holoceno (extinto en 1627)",
    "dieta": "Herbívoro",
    "tamaño": "1,55–1,8 m de alto los toros",
    "peso": "Desconocido",
    "habitat": "Bosques y praderas de Europa, Asia y el norte de África",
    "lugarFosil": "Europa",
    "añoDescubrimiento": "1827",
    "cientifico2": "Ludwig Bojanus",
    "descripcion": "El toro salvaje del que vienen todas las vacas. Sale en las pinturas de Lascaux y de Altamira.",
    "clasificacion": [
      "Mammalia",
      "Artiodactyla",
      "Bovidae",
      "Herbívoro"
    ],
    "significado": "Buey primitivo",
    "datos": [
      "La última hembra murió en 1627 en el bosque de Jaktorów, en Polonia.",
      "Los humanos empezaron a domesticarlo hace más de 10.000 años.",
      "Los toros eran mucho más altos que los de hoy y tenían los cuernos curvados hacia delante."
    ],
    "medidas": {
      "largo": 3,
      "alto": 1.7
    }
  },
  {
    "id": 170,
    "nombre": "Macrauchenia",
    "cientifico": "Macrauchenia patachonica",
    "wiki": "Macrauchenia",
    "emoji": "🦒",
    "estado": "extinto",
    "periodo": "Pleistoceno (hasta hace ~11.000 años)",
    "dieta": "Herbívoro",
    "tamaño": "~3 m",
    "peso": "~500–1.000 kg",
    "habitat": "Llanuras de Sudamérica",
    "lugarFosil": "Patagonia, Argentina",
    "añoDescubrimiento": "1838",
    "cientifico2": "Richard Owen",
    "descripcion": "Parecía un camello sin joroba, con los orificios de la nariz en lo alto de la cabeza. Los primeros huesos los encontró Charles Darwin.",
    "clasificacion": [
      "Mammalia",
      "Litopterna",
      "Macraucheniidae",
      "Herbívoro"
    ],
    "significado": "Llama grande",
    "datos": [
      "Se pensó que tenía trompa. Hoy se cree más probable un labio como el del alce o un hocico hinchado.",
      "Su ADN mostró en 2017 que era pariente lejano de caballos, rinocerontes y tapires, no de las llamas.",
      "Su linaje se separó del de los caballos hace unos 66 millones de años."
    ],
    "medidas": {
      "largo": 3,
      "alto": 2
    }
  },
  {
    "id": 171,
    "nombre": "Toxodon",
    "cientifico": "Toxodon platensis",
    "wiki": "Toxodon",
    "emoji": "🦏",
    "estado": "extinto",
    "periodo": "Pleistoceno (hasta hace ~11.000 años)",
    "dieta": "Herbívoro",
    "tamaño": "~2,7 m",
    "peso": "1.000–1.400 kg",
    "habitat": "Llanuras de Sudamérica",
    "lugarFosil": "Uruguay",
    "añoDescubrimiento": "1837",
    "cientifico2": "Richard Owen",
    "descripcion": "Un herbívoro pesado, entre rinoceronte e hipopótamo, que solo existió en América.",
    "clasificacion": [
      "Mammalia",
      "Notoungulata",
      "Toxodontidae",
      "Herbívoro"
    ],
    "significado": "Diente de arco",
    "datos": [
      "Charles Darwin compró su cráneo a un granjero de Uruguay en 1833 por 18 peniques.",
      "Unos niños habían usado ese cráneo como blanco para tirar piedras y le habían roto los dientes.",
      "Sus dientes, curvados, crecían durante toda la vida."
    ],
    "medidas": {
      "largo": 2.7,
      "alto": 1.5
    }
  },
  {
    "id": 172,
    "nombre": "Arsinoitherium",
    "cientifico": "Arsinoitherium zitteli",
    "wiki": "Arsinoitherium",
    "emoji": "🦏",
    "estado": "extinto",
    "periodo": "Eoceno-Oligoceno (~36–30 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~3 m",
    "peso": "~2.500 kg",
    "habitat": "Bosques y pantanos del norte de África",
    "lugarFosil": "El Fayum, Egipto",
    "añoDescubrimiento": "1902",
    "cientifico2": "Hugh Beadnell",
    "descripcion": "Parece un rinoceronte con dos cuernos gigantes, pero estaba más cerca de los elefantes y los manatíes.",
    "clasificacion": [
      "Mammalia",
      "Embrithopoda",
      "Herbívoro"
    ],
    "significado": "Bestia de Arsínoe, reina del antiguo Egipto",
    "datos": [
      "Sus dos cuernos grandes eran de hueso y estaban huecos por dentro.",
      "Detrás tenía otros dos cuernos muy pequeños.",
      "Sus fósiles aparecen cerca de donde estuvo el palacio de la reina Arsínoe."
    ],
    "medidas": {
      "largo": 3,
      "alto": 1.75
    }
  },
  {
    "id": 173,
    "nombre": "Chalicotherium",
    "cientifico": "Chalicotherium goldfussi",
    "wiki": "Chalicotherium",
    "emoji": "🐘",
    "estado": "extinto",
    "periodo": "Mioceno (~12–9 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~2,6 m de alto",
    "peso": "~1.500 kg",
    "habitat": "Bosques de Europa",
    "lugarFosil": "Eppelsheim, Alemania",
    "añoDescubrimiento": "1833",
    "cientifico2": "Johann Jakob Kaup",
    "descripcion": "Pariente de los caballos con garras en vez de pezuñas y brazos larguísimos, como un gorila gigante con cabeza de caballo.",
    "clasificacion": [
      "Mammalia",
      "Perissodactyla",
      "Chalicotheriidae",
      "Herbívoro"
    ],
    "significado": "Bestia de los guijarros",
    "datos": [
      "Probablemente andaba apoyando los nudillos, para no gastar las garras.",
      "Con las garras acercaba las ramas a la boca.",
      "En 1822, Cuvier pensó que una de sus garras era de un pangolín gigante."
    ],
    "medidas": {
      "largo": 2.8,
      "alto": 2.6
    }
  },
  {
    "id": 174,
    "nombre": "Daeodon",
    "cientifico": "Daeodon shoshonensis",
    "wiki": "Daeodon",
    "emoji": "🐖",
    "estado": "extinto",
    "periodo": "Oligoceno-Mioceno (~29–19 Ma)",
    "dieta": "Omnívoro",
    "tamaño": "~3,6 m",
    "peso": "~430–1.000 kg",
    "habitat": "Llanuras de Norteamérica",
    "lugarFosil": "Oregón y Nebraska, EE. UU.",
    "añoDescubrimiento": "1878",
    "cientifico2": "Edward Drinker Cope",
    "descripcion": "Lo llaman «cerdo del infierno», aunque estaba más cerca de los hipopótamos y las ballenas que de los cerdos.",
    "clasificacion": [
      "Mammalia",
      "Artiodactyla",
      "Entelodontidae",
      "Omnívoro"
    ],
    "significado": "Diente hostil o temible",
    "datos": [
      "Su cráneo medía unos 90 cm de largo.",
      "Comía de todo: plantas, carroña y quizá animales que cazaba.",
      "Tenía bultos de hueso en las mejillas y en la mandíbula."
    ],
    "medidas": {
      "largo": 3.6,
      "alto": 1.8
    }
  },
  {
    "id": 175,
    "nombre": "Megacerops",
    "cientifico": "Megacerops coloradensis",
    "wiki": "Megacerops",
    "emoji": "🦏",
    "estado": "extinto",
    "periodo": "Eoceno tardío (~38–34 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~4,3 m",
    "peso": "~3.000–4.000 kg",
    "habitat": "Llanuras y bosques de Norteamérica",
    "lugarFosil": "Colorado, EE. UU.",
    "añoDescubrimiento": "1870",
    "cientifico2": "Joseph Leidy",
    "descripcion": "Un gigante con dos cuernos romos en la nariz en forma de horquilla. Parece un rinoceronte, pero era de otra familia.",
    "clasificacion": [
      "Mammalia",
      "Perissodactyla",
      "Brontotheriidae",
      "Herbívoro"
    ],
    "significado": "Cara de grandes cuernos",
    "datos": [
      "Sus cuernos eran de hueso; los de los rinocerontes son de queratina, como las uñas.",
      "Los machos tenían los cuernos más grandes que las hembras.",
      "Su familia, los brontoterios, empezó con animales pequeños y acabó con gigantes."
    ],
    "medidas": {
      "largo": 4.3,
      "alto": 2.5
    }
  },
  {
    "id": 176,
    "nombre": "Eohippus",
    "cientifico": "Eohippus angustidens",
    "wiki": "Eohippus",
    "emoji": "🦌",
    "estado": "extinto",
    "periodo": "Eoceno temprano (~56–50 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~60 cm",
    "peso": "Desconocido",
    "habitat": "Bosques de Norteamérica",
    "lugarFosil": "Oeste de EE. UU.",
    "añoDescubrimiento": "1876",
    "cientifico2": "Othniel Charles Marsh",
    "descripcion": "Uno de los primeros caballos: no era más alto que un perro pequeño.",
    "clasificacion": [
      "Mammalia",
      "Perissodactyla",
      "Equidae",
      "Herbívoro"
    ],
    "significado": "Caballo del amanecer",
    "datos": [
      "Tenía cuatro dedos en cada pata delantera y tres en cada trasera, todos con una pequeña pezuña.",
      "Comía hojas tiernas en el bosque, no hierba.",
      "Durante mucho tiempo se le llamó Hyracotherium."
    ],
    "medidas": {
      "largo": 0.6,
      "alto": 0.3
    }
  },
  {
    "id": 177,
    "nombre": "Pakicetus",
    "cientifico": "Pakicetus inachus",
    "wiki": "Pakicetus",
    "emoji": "🐋",
    "estado": "extinto",
    "periodo": "Eoceno temprano (~50 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "1–2 m",
    "peso": "Desconocido",
    "habitat": "Ríos y charcas del sur de Asia",
    "lugarFosil": "Kohat, Pakistán",
    "añoDescubrimiento": "1981",
    "cientifico2": "Philip Gingerich y Donald Russell",
    "descripcion": "Una ballena con cuatro patas, del tamaño de un perro grande. Vivía entre la tierra y el agua dulce.",
    "clasificacion": [
      "Mammalia",
      "Cetacea",
      "Pakicetidae",
      "Carnívoro"
    ],
    "significado": "Ballena de Pakistán",
    "datos": [
      "Se sabe que era una ballena por un hueso del oído, que solo es así de grueso en los cetáceos.",
      "Tenía los ojos en lo alto de la cabeza, como los cocodrilos.",
      "Los esqueletos de los museos se han montado con huesos de varios animales."
    ],
    "medidas": {
      "largo": 1.5,
      "alto": 0.6
    }
  },
  {
    "id": 178,
    "nombre": "Odobenocetops",
    "cientifico": "Odobenocetops peruvianus",
    "wiki": "Odobenocetops",
    "emoji": "🐋",
    "estado": "extinto",
    "periodo": "Mioceno-Plioceno (~7–4 Ma)",
    "dieta": "Carnívoro (moluscos)",
    "tamaño": "~3–4 m",
    "peso": "~800–1.000 kg",
    "habitat": "Costas del Pacífico de Sudamérica",
    "lugarFosil": "Formación Pisco, Perú",
    "añoDescubrimiento": "1993",
    "cientifico2": "Christian de Muizon",
    "descripcion": "Pariente de delfines y narvales con cara de morsa y dos colmillos hacia atrás, uno mucho más largo que el otro.",
    "clasificacion": [
      "Mammalia",
      "Cetacea",
      "Odobenocetopsidae",
      "Carnívoro"
    ],
    "significado": "Cetáceo que parece andar con los dientes",
    "datos": [
      "En una especie cercana, el colmillo derecho del macho medía 1,35 m; el izquierdo, solo unos 25 cm.",
      "Probablemente buscaba comida en el fondo del mar, como las morsas.",
      "No se parece a ninguna ballena viva: su cara es única."
    ],
    "medidas": {
      "largo": 3.5,
      "alto": 0.9
    }
  },
  {
    "id": 179,
    "nombre": "Procoptodon",
    "cientifico": "Procoptodon goliah",
    "wiki": "Procoptodon",
    "emoji": "🐆",
    "estado": "extinto",
    "periodo": "Pleistoceno (hasta hace ~15.000 años)",
    "dieta": "Herbívoro",
    "tamaño": "~2 m de alto",
    "peso": "200–240 kg",
    "habitat": "Llanuras secas de Australia",
    "lugarFosil": "Australia",
    "añoDescubrimiento": "1846",
    "cientifico2": "Richard Owen",
    "descripcion": "El canguro más grande que se conoce, de cara corta y cuerpo muy robusto.",
    "clasificacion": [
      "Mammalia",
      "Marsupialia",
      "Macropodidae",
      "Herbívoro"
    ],
    "significado": "Diente plegado hacia delante",
    "datos": [
      "En cada pie trasero tenía un solo dedo grande, parecido a una pezuña.",
      "Quizá andaba en lugar de saltar, apoyando el peso en una pierna y luego en la otra. Todavía se discute.",
      "Con sus largos brazos podía alcanzar ramas altas."
    ],
    "medidas": {
      "largo": 1.6,
      "alto": 2
    }
  },
  {
    "id": 180,
    "nombre": "Repenomamus",
    "cientifico": "Repenomamus giganticus",
    "wiki": "Repenomamus",
    "emoji": "🐺",
    "estado": "extinto",
    "periodo": "Cretácico temprano (~125 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~1 m",
    "peso": "12–14 kg",
    "habitat": "Bosques de Asia con volcanes",
    "lugarFosil": "Liaoning, China",
    "añoDescubrimiento": "2005",
    "cientifico2": "Yaoming Hu y su equipo",
    "descripcion": "Uno de los mayores mamíferos de la época de los dinosaurios, del tamaño de un tejón. Comía crías de dinosaurio.",
    "clasificacion": [
      "Mammalia",
      "Gobiconodontidae",
      "Carnívoro"
    ],
    "significado": "Mamífero reptil gigante",
    "datos": [
      "Un fósil de una especie más pequeña guarda en el estómago los huesos de una cría de Psittacosaurus.",
      "Otro fósil lo muestra agarrado a un Psittacosaurus más grande que él: un volcán los enterró en plena pelea.",
      "Demuestra que no todos los mamíferos vivían escondidos de los dinosaurios."
    ],
    "medidas": {
      "largo": 1,
      "alto": 0.3
    }
  },
  {
    "id": 181,
    "nombre": "Scutosaurus",
    "cientifico": "Scutosaurus karpinskii",
    "wiki": "Scutosaurus",
    "emoji": "🦎",
    "estado": "extinto",
    "periodo": "Pérmico tardío (~255–252 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "2,5–3 m",
    "peso": "~1.160 kg",
    "habitat": "Llanuras secas de Rusia",
    "lugarFosil": "Río Dviná Septentrional, Rusia",
    "añoDescubrimiento": "1922",
    "cientifico2": "Vladímir Amalitski",
    "descripcion": "Reptil herbívoro con el cuerpo de un toro y la piel llena de placas de hueso.",
    "clasificacion": [
      "Reptilia",
      "Pareiasauria",
      "Pareiasauridae",
      "Herbívoro"
    ],
    "significado": "Lagarto escudo",
    "datos": [
      "Tenía grandes salientes de hueso en las mejillas.",
      "Vivía al lado de Inostrancevia, el gran depredador de dientes de sable de la época.",
      "Su grupo desapareció en la gran extinción del final del Pérmico."
    ],
    "medidas": {
      "largo": 2.8,
      "alto": 1.4
    }
  },
  {
    "id": 182,
    "nombre": "Stethacanthus",
    "cientifico": "Stethacanthus altonensis",
    "wiki": "Stethacanthus",
    "emoji": "🦈",
    "estado": "extinto",
    "periodo": "Devónico-Carbonífero (~360–320 Ma)",
    "dieta": "Carnívoro (peces)",
    "tamaño": "~1–1,5 m",
    "peso": "Desconocido",
    "habitat": "Mares poco profundos",
    "lugarFosil": "Illinois y Montana, EE. UU.",
    "añoDescubrimiento": "1875",
    "cientifico2": "Orestes St. John y Amos Worthen",
    "descripcion": "Pez parecido a un tiburón con una aleta en forma de yunque o tabla de planchar sobre el lomo.",
    "clasificacion": [
      "Chondrichthyes",
      "Holocephali",
      "Symmoriiformes",
      "Carnívoro"
    ],
    "significado": "Espina del pecho",
    "datos": [
      "Solo los machos adultos tenían esa aleta tan rara: quizá servía para atraer a las hembras.",
      "La parte de arriba de la aleta y la frente estaban cubiertas de pequeños dientes.",
      "Se le suele llamar tiburón, pero hoy se cree más cercano a las quimeras."
    ],
    "medidas": {
      "largo": 1.4,
      "alto": 0.5
    }
  },
  {
    "id": 183,
    "nombre": "Eurypterus",
    "cientifico": "Eurypterus remipes",
    "wiki": "Eurypterus",
    "emoji": "🦂",
    "estado": "extinto",
    "periodo": "Silúrico (~432–418 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~13–20 cm",
    "peso": "Desconocido",
    "habitat": "Costas y lagunas saladas",
    "lugarFosil": "Nueva York, EE. UU.",
    "añoDescubrimiento": "1825",
    "cientifico2": "James Ellsworth De Kay",
    "descripcion": "El escorpión marino más abundante: más del 95 % de los fósiles de su grupo son de este género.",
    "clasificacion": [
      "Arthropoda",
      "Eurypterida",
      "Eurypteridae",
      "Carnívoro"
    ],
    "significado": "Ala ancha, por sus patas en forma de remo",
    "datos": [
      "Nadaba con dos patas traseras anchas como palas.",
      "El primer fósil se encontró en 1818 y lo tomaron por un pez gato.",
      "Es el fósil oficial del estado de Nueva York desde 1984."
    ],
    "medidas": {
      "largo": 0.2,
      "alto": 0.03
    }
  },
  {
    "id": 184,
    "nombre": "Endoceras",
    "cientifico": "Endoceras giganteum",
    "wiki": "Endoceras",
    "emoji": "🐚",
    "estado": "extinto",
    "periodo": "Ordovícico (~470–445 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "Hasta ~5,7 m",
    "peso": "~100 kg",
    "habitat": "Mares poco profundos",
    "lugarFosil": "Nueva York, EE. UU.",
    "añoDescubrimiento": "1847",
    "cientifico2": "James Hall",
    "descripcion": "Pariente de los nautilos con una concha recta como un cucurucho larguísimo. Es el cefalópodo fósil más largo que se conoce.",
    "clasificacion": [
      "Mollusca",
      "Cephalopoda",
      "Carnívoro"
    ],
    "significado": "Cuerno interior",
    "datos": [
      "El mayor fósil mide 3 m, pero le falta el final: entero mediría unos 5,7 m.",
      "Muchos libros lo llaman Cameroceras; hoy los ejemplares más grandes se consideran Endoceras.",
      "A pesar de su longitud, era estrecho y pesaría unos 100 kg."
    ],
    "medidas": {
      "largo": 5.7,
      "alto": 0.4
    }
  },
  {
    "id": 185,
    "nombre": "Beelzebufo",
    "cientifico": "Beelzebufo ampinga",
    "wiki": "Beelzebufo",
    "emoji": "🐊",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~70–66 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~20 cm",
    "peso": "Desconocido",
    "habitat": "Llanuras semiáridas de Madagascar",
    "lugarFosil": "Madagascar",
    "añoDescubrimiento": "2008",
    "cientifico2": "Susan Evans, Marc Jones y David Krause",
    "descripcion": "Una rana grande y acorazada que vivió con los dinosaurios en Madagascar. La llaman «rana del demonio».",
    "clasificacion": [
      "Amphibia",
      "Anura",
      "Carnívoro"
    ],
    "significado": "Sapo demonio con escudo",
    "datos": [
      "Al principio se calculó que medía 40 cm; en 2014, con más huesos, se rebajó a unos 20.",
      "Tenía el cráneo cubierto de hueso rugoso, como un casco.",
      "Se parecía a las ranas cornudas de Sudamérica, que esperan quietas y se tragan lo que pasa."
    ],
    "medidas": {
      "largo": 0.2,
      "alto": 0.12
    }
  },
  {
    "id": 186,
    "nombre": "Stupendemys",
    "cientifico": "Stupendemys geographicus",
    "wiki": "Stupendemys",
    "emoji": "🐢",
    "estado": "extinto",
    "periodo": "Mioceno (~10–5 Ma)",
    "dieta": "Omnívoro",
    "tamaño": "Hasta ~4 m",
    "peso": "~1.145 kg",
    "habitat": "Ríos y lagos del norte de Sudamérica",
    "lugarFosil": "Urumaco, Venezuela",
    "añoDescubrimiento": "1976",
    "cientifico2": "Roger Wood",
    "descripcion": "Tortuga de agua dulce del tamaño de un coche. Su caparazón es el más grande que se ha encontrado entero.",
    "clasificacion": [
      "Reptilia",
      "Testudines",
      "Podocnemididae",
      "Omnívoro"
    ],
    "significado": "Tortuga asombrosa",
    "datos": [
      "El caparazón medía 2,4 m de largo.",
      "Los machos tenían dos cuernos en el caparazón, a los lados del cuello, quizá para pelear.",
      "Compartía los ríos con caimanes gigantes."
    ],
    "medidas": {
      "largo": 3.5,
      "alto": 0.9
    }
  },
  {
    "id": 187,
    "nombre": "Titanis",
    "cientifico": "Titanis walleri",
    "wiki": "Titanis",
    "emoji": "🐦",
    "estado": "extinto",
    "periodo": "Plioceno-Pleistoceno (~5–1,8 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "1,4–2 m de alto",
    "peso": "150–300 kg",
    "habitat": "Llanuras del sur de Norteamérica",
    "lugarFosil": "Florida, EE. UU.",
    "añoDescubrimiento": "1963",
    "cientifico2": "Pierce Brodkorb",
    "descripcion": "Un «ave del terror»: no volaba y cazaba corriendo. Es la única de su familia que se ha encontrado en Norteamérica.",
    "clasificacion": [
      "Aves",
      "Phorusrhacidae",
      "Carnívoro"
    ],
    "significado": "Titán, por su gran tamaño",
    "datos": [
      "Su familia viene de Sudamérica: Titanis cruzó hacia el norte.",
      "Los primeros huesos los encontraron unos buceadores en un río de Florida.",
      "Se llegó a decir que tenía garras en las alas, pero hoy se descarta."
    ],
    "medidas": {
      "largo": 1.6,
      "alto": 1.8
    }
  },
  {
    "id": 188,
    "nombre": "Miragaia",
    "cientifico": "Miragaia longicollum",
    "wiki": "Miragaia longicollum",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Jurásico tardío (~150 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~6 m",
    "peso": "~2.000 kg",
    "habitat": "Llanuras con ríos de Portugal",
    "lugarFosil": "Lourinhã, Portugal",
    "añoDescubrimiento": "2009",
    "cientifico2": "Octávio Mateus, Susannah Maidment y Nicolai Christiansen",
    "descripcion": "Un estegosaurio de cuello larguísimo, que imitaba a los saurópodos.",
    "clasificacion": [
      "Dinosauria",
      "Stegosauria",
      "Stegosauridae",
      "Herbívoro"
    ],
    "significado": "De Miragaia, el pueblo portugués donde apareció",
    "datos": [
      "Tenía al menos 17 vértebras en el cuello, más que la mayoría de los saurópodos.",
      "Varias de esas vértebras eran de la espalda y pasaron a formar parte del cuello.",
      "Con él se encontraron los primeros huesos de cráneo de un estegosaurio europeo."
    ],
    "medidas": {
      "largo": 6,
      "alto": 2.2
    }
  },
  {
    "id": 189,
    "nombre": "Torvosaurus",
    "cientifico": "Torvosaurus gurneyi",
    "wiki": "Torvosaurus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Jurásico tardío (~150 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~10 m",
    "peso": "4.000–5.000 kg",
    "habitat": "Llanuras con ríos de Portugal",
    "lugarFosil": "Lourinhã, Portugal",
    "añoDescubrimiento": "2014",
    "cientifico2": "Christophe Hendrickx y Octávio Mateus",
    "descripcion": "Uno de los mayores depredadores terrestres que se han encontrado en Europa. Otra especie del mismo género vivía en Norteamérica.",
    "clasificacion": [
      "Dinosauria",
      "Theropoda",
      "Megalosauridae",
      "Carnívoro"
    ],
    "significado": "Lagarto salvaje",
    "datos": [
      "Sus dientes podían medir 10 cm.",
      "La especie portuguesa se distingue de la americana porque tenía menos dientes en la mandíbula superior.",
      "El nombre «gurneyi» es por James Gurney, el autor de los libros de Dinotopia."
    ],
    "medidas": {
      "largo": 10,
      "alto": 2.8
    }
  },
  {
    "id": 190,
    "nombre": "Masiakasaurus",
    "cientifico": "Masiakasaurus knopfleri",
    "wiki": "Masiakasaurus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~70–66 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~2 m",
    "peso": "~20 kg",
    "habitat": "Llanuras semiáridas de Madagascar",
    "lugarFosil": "Madagascar",
    "añoDescubrimiento": "2001",
    "cientifico2": "Scott Sampson, Matthew Carrano y Catherine Forster",
    "descripcion": "Terópodo pequeño con los dientes de delante inclinados hacia fuera, distintos de los de cualquier otro dinosaurio carnívoro.",
    "clasificacion": [
      "Dinosauria",
      "Theropoda",
      "Noasauridae",
      "Carnívoro"
    ],
    "significado": "Lagarto malvado, en malgache",
    "datos": [
      "El nombre «knopfleri» es por Mark Knopfler, el guitarrista de Dire Straits: su música sonaba durante la excavación.",
      "Sus dientes servían para atrapar presas pequeñas, no para arrancar carne.",
      "Compartía la isla con Majungasaurus, mucho más grande."
    ],
    "medidas": {
      "largo": 2,
      "alto": 0.7
    }
  },
  {
    "id": 191,
    "nombre": "Daspletosaurus",
    "cientifico": "Daspletosaurus torosus",
    "wiki": "Daspletosaurus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~79–75 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~8–9 m",
    "peso": "~2.000–2.300 kg",
    "habitat": "Bosques y llanuras del oeste de Norteamérica",
    "lugarFosil": "Alberta, Canadá",
    "añoDescubrimiento": "1970",
    "cientifico2": "Dale Russell",
    "descripcion": "Un tiranosaurio robusto y pesado, más antiguo que Tyrannosaurus rex.",
    "clasificacion": [
      "Dinosauria",
      "Theropoda",
      "Tyrannosauridae",
      "Carnívoro"
    ],
    "significado": "Lagarto espantoso",
    "datos": [
      "Vivió en la misma región y época que Gorgosaurus, pero era más pesado.",
      "Tenía unos dientes enormes, incluso para ser un tiranosaurio.",
      "La palabra «torosus» significa «musculoso» en latín."
    ],
    "medidas": {
      "largo": 8.5,
      "alto": 2.8
    }
  },
  {
    "id": 192,
    "nombre": "Gorgosaurus",
    "cientifico": "Gorgosaurus libratus",
    "wiki": "Gorgosaurus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~77–75 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~8–9 m",
    "peso": "~2.000–3.000 kg",
    "habitat": "Llanuras costeras del oeste de Norteamérica",
    "lugarFosil": "Alberta, Canadá",
    "añoDescubrimiento": "1914",
    "cientifico2": "Lawrence Lambe",
    "descripcion": "Un tiranosaurio de patas largas y brazos muy cortos, conocido por varios esqueletos muy completos.",
    "clasificacion": [
      "Dinosauria",
      "Theropoda",
      "Tyrannosauridae",
      "Carnívoro"
    ],
    "significado": "Lagarto feroz",
    "datos": [
      "Un ejemplar joven, estudiado en 2023, tenía en el estómago las patas de dos dinosaurios pequeños.",
      "El cráneo de un adulto medía casi un metro.",
      "Durante años, muchos expertos lo llamaron Albertosaurus, porque se parecen mucho."
    ],
    "medidas": {
      "largo": 8.5,
      "alto": 2.8
    }
  },
  {
    "id": 193,
    "nombre": "Centrosaurus",
    "cientifico": "Centrosaurus apertus",
    "wiki": "Centrosaurus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~76–75 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~5,5 m",
    "peso": "~1.400–2.300 kg",
    "habitat": "Llanuras costeras del oeste de Norteamérica",
    "lugarFosil": "Alberta, Canadá",
    "añoDescubrimiento": "1904",
    "cientifico2": "Lawrence Lambe",
    "descripcion": "Un pariente de Triceratops con un gran cuerno en la nariz y dos ganchos en el borde de la gola.",
    "clasificacion": [
      "Dinosauria",
      "Ceratopsia",
      "Ceratopsidae",
      "Herbívoro"
    ],
    "significado": "Lagarto con puntas",
    "datos": [
      "Cerca de Hilda, en Canadá, hay catorce capas de huesos con miles de ejemplares que murieron a la vez.",
      "Eso hace pensar que viajaban en manadas enormes.",
      "Su nombre se refiere a las puntas de la gola, no al cuerno de la nariz."
    ],
    "medidas": {
      "largo": 5.5,
      "alto": 1.8
    }
  },
  {
    "id": 194,
    "nombre": "Lambeosaurus",
    "cientifico": "Lambeosaurus lambei",
    "wiki": "Lambeosaurus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~76–74 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~7–7,7 m",
    "peso": "~2.600–3.400 kg",
    "habitat": "Llanuras costeras del oeste de Norteamérica",
    "lugarFosil": "Alberta, Canadá",
    "añoDescubrimiento": "1923",
    "cientifico2": "William Parks",
    "descripcion": "Un dinosaurio de pico de pato con una cresta hueca en forma de hacha.",
    "clasificacion": [
      "Dinosauria",
      "Ornithischia",
      "Hadrosauridae",
      "Herbívoro"
    ],
    "significado": "Lagarto de Lambe",
    "datos": [
      "Su nombre es un homenaje a Lawrence Lambe, un paleontólogo canadiense.",
      "La cresta pudo servir de caja de resonancia para hacer sonidos.",
      "Era pariente cercano de Corythosaurus, que llevaba una cresta redonda."
    ],
    "medidas": {
      "largo": 7.4,
      "alto": 3
    }
  },
  {
    "id": 195,
    "nombre": "Euoplocephalus",
    "cientifico": "Euoplocephalus tutus",
    "wiki": "Euoplocephalus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~76–75 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~5,3 m",
    "peso": "~2.000 kg",
    "habitat": "Bosques y llanuras del oeste de Norteamérica",
    "lugarFosil": "Alberta, Canadá",
    "añoDescubrimiento": "1910",
    "cientifico2": "Lawrence Lambe",
    "descripcion": "Un dinosaurio acorazado con una maza de hueso en la cola.",
    "clasificacion": [
      "Dinosauria",
      "Ankylosauria",
      "Ankylosauridae",
      "Herbívoro"
    ],
    "significado": "Cabeza bien armada",
    "datos": [
      "Tenía unos huesos pequeños sobre los ojos que quizá funcionaban como párpados blindados.",
      "Primero se llamó Stereocephalus, pero ese nombre ya era de un insecto y hubo que cambiarlo.",
      "Los últimos huesos de la cola estaban unidos y formaban el mango de la maza."
    ],
    "medidas": {
      "largo": 5.3,
      "alto": 1.6
    }
  },
  {
    "id": 196,
    "nombre": "Hypsilophodon",
    "cientifico": "Hypsilophodon foxii",
    "wiki": "Hypsilophodon",
    "emoji": "🦎",
    "estado": "extinto",
    "periodo": "Cretácico temprano (~130–125 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~1,8 m",
    "peso": "~20 kg",
    "habitat": "Llanuras con ríos del sur de Inglaterra",
    "lugarFosil": "Isla de Wight, Inglaterra",
    "añoDescubrimiento": "1869",
    "cientifico2": "Thomas Henry Huxley",
    "descripcion": "Un dinosaurio pequeño, ligero y muy buen corredor.",
    "clasificacion": [
      "Dinosauria",
      "Ornithischia",
      "Hypsilophodontidae",
      "Herbívoro"
    ],
    "significado": "Diente de cresta alta",
    "datos": [
      "Durante más de cincuenta años se creyó que trepaba a los árboles.",
      "En 1971, el paleontólogo Peter Galton demostró que sus patas eran de corredor, no de trepador.",
      "La cola rígida lo ayudaba a mantener el equilibrio al correr."
    ],
    "medidas": {
      "largo": 1.8,
      "alto": 0.6
    }
  },
  {
    "id": 197,
    "nombre": "Scelidosaurus",
    "cientifico": "Scelidosaurus harrisonii",
    "wiki": "Scelidosaurus",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Jurásico temprano (~195–190 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~4–6 m",
    "peso": "~270 kg",
    "habitat": "Costas del sur de Inglaterra",
    "lugarFosil": "Charmouth, Inglaterra",
    "añoDescubrimiento": "1861",
    "cientifico2": "Richard Owen",
    "descripcion": "Uno de los primeros dinosaurios acorazados, con filas de placas de hueso en la piel.",
    "clasificacion": [
      "Dinosauria",
      "Thyreophora",
      "Herbívoro"
    ],
    "significado": "Lagarto con patas",
    "datos": [
      "James Harrison encontró los primeros huesos en 1858, al sacar piedra de un acantilado.",
      "Su esqueleto casi completo es de los primeros que se conocieron de un dinosaurio.",
      "Aun así, no se estudió entero y en detalle hasta 2020."
    ],
    "medidas": {
      "largo": 4,
      "alto": 1.3
    }
  },
  {
    "id": 198,
    "nombre": "Giraffatitan",
    "cientifico": "Giraffatitan brancai",
    "wiki": "Giraffatitan",
    "emoji": "🦕",
    "estado": "extinto",
    "periodo": "Jurásico tardío (~150 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~22 m",
    "peso": "~23.000–31.500 kg",
    "habitat": "Costas y bosques del este de África",
    "lugarFosil": "Tendaguru, Tanzania",
    "añoDescubrimiento": "1914",
    "cientifico2": "Werner Janensch",
    "descripcion": "Un gigante de cuello largo, con las patas de delante más largas que las de atrás.",
    "clasificacion": [
      "Dinosauria",
      "Sauropoda",
      "Brachiosauridae",
      "Herbívoro"
    ],
    "significado": "Jirafa titánica",
    "datos": [
      "El esqueleto del Museo de Berlín mide 13,27 m de alto: es el dinosaurio montado más alto del mundo.",
      "Está hecho con huesos de varios animales de la misma especie.",
      "Durante mucho tiempo se llamó Brachiosaurus brancai."
    ],
    "medidas": {
      "largo": 22,
      "alto": 12
    }
  },
  {
    "id": 199,
    "nombre": "Rajasaurus",
    "cientifico": "Rajasaurus narmadensis",
    "wiki": "Rajasaurus",
    "emoji": "🦖",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~69–66 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~6,6–9 m",
    "peso": "~1.000–4.000 kg",
    "habitat": "Llanuras con ríos de la India",
    "lugarFosil": "Guyarat, India",
    "añoDescubrimiento": "2003",
    "cientifico2": "Jeffrey Wilson y Paul Sereno",
    "descripcion": "Un cazador de la India con un cuerno bajo en la frente, pariente de Majungasaurus.",
    "clasificacion": [
      "Dinosauria",
      "Theropoda",
      "Abelisauridae",
      "Carnívoro"
    ],
    "significado": "Lagarto príncipe",
    "datos": [
      "Entonces la India era una isla que viajaba hacia Asia.",
      "Convivió con grandes saurópodos, que quizá eran sus presas.",
      "Su tamaño se discute: los cálculos van de 6,6 a más de 9 m, y de una a cuatro toneladas."
    ],
    "medidas": {
      "largo": 7.5,
      "alto": 2.4
    }
  },
  {
    "id": 200,
    "nombre": "Tylosaurus",
    "cientifico": "Tylosaurus proriger",
    "wiki": "File:Tylosaurus proriger (USNM V6086).png;Mosasaur",
    "emoji": "🦎",
    "estado": "extinto",
    "periodo": "Cretácico tardío (~90–66 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~8–13 m según la especie",
    "peso": "Desconocido",
    "habitat": "Mar interior de Norteamérica",
    "lugarFosil": "Kansas, EE. UU.",
    "añoDescubrimiento": "1872",
    "cientifico2": "Othniel Charles Marsh",
    "descripcion": "Un enorme lagarto marino de hocico largo, pariente de Mosasaurus.",
    "clasificacion": [
      "Reptilia",
      "Squamata",
      "Mosasauridae",
      "Carnívoro"
    ],
    "significado": "Lagarto con bulto",
    "datos": [
      "En su estómago se han encontrado peces, aves marinas, tiburones, plesiosaurios y hasta otros mosasaurios.",
      "En 2026, los ejemplares más grandes pasaron a una especie nueva: Tylosaurus rex, el otro «T. rex».",
      "Kansas está hoy lejos del mar, pero entonces lo cubría un mar interior."
    ],
    "medidas": {
      "largo": 10.5,
      "alto": 1.5
    }
  },
  {
    "id": 201,
    "nombre": "Ophthalmosaurus",
    "cientifico": "Ophthalmosaurus icenicus",
    "wiki": "Ophthalmosaurus",
    "emoji": "🐬",
    "estado": "extinto",
    "periodo": "Jurásico (~165–150 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~4–6 m",
    "peso": "Desconocido",
    "habitat": "Mares poco profundos de Europa",
    "lugarFosil": "Inglaterra",
    "añoDescubrimiento": "1874",
    "cientifico2": "Harry Seeley",
    "descripcion": "Un ictiosaurio con forma de delfín y unos ojos gigantes.",
    "clasificacion": [
      "Reptilia",
      "Ichthyosauria",
      "Ophthalmosauridae",
      "Carnívoro"
    ],
    "significado": "Lagarto ojo",
    "datos": [
      "Un anillo de huesos de unos 22 cm protegía cada ojo.",
      "Quizá podía bucear unos 20 minutos sin respirar.",
      "Se discute si cazaba en aguas profundas o de noche: el mar donde vivía no era muy hondo."
    ],
    "medidas": {
      "largo": 5,
      "alto": 1.1
    }
  },
  {
    "id": 202,
    "nombre": "Cretoxyrhina",
    "cientifico": "Cretoxyrhina mantelli",
    "wiki": "Cretoxyrhina",
    "emoji": "🦈",
    "estado": "extinto",
    "periodo": "Cretácico (~107–73 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "Hasta ~8 m",
    "peso": "Hasta ~7.100 kg",
    "habitat": "Mares de casi todo el mundo",
    "lugarFosil": "Inglaterra",
    "añoDescubrimiento": "1835",
    "cientifico2": "Louis Agassiz",
    "descripcion": "Un tiburón tan grande como un tiburón blanco, o más, que cazaba en los mares de los dinosaurios.",
    "clasificacion": [
      "Chondrichthyes",
      "Lamniformes",
      "Cretoxyrhinidae",
      "Carnívoro"
    ],
    "significado": "Hocico afilado del Cretácico",
    "datos": [
      "Lo apodan «tiburón Ginsu», por una marca de cuchillos, porque sus dientes cortaban la carne en rodajas.",
      "Se encontró uno de sus dientes junto a una vértebra del cuello de un Pteranodon.",
      "Según un cálculo, podía acelerar hasta 70 km/h."
    ],
    "medidas": {
      "largo": 7,
      "alto": 1.8
    }
  },
  {
    "id": 203,
    "nombre": "Confuciusornis",
    "cientifico": "Confuciusornis sanctus",
    "wiki": "Confuciusornis",
    "emoji": "🐦",
    "estado": "extinto",
    "periodo": "Cretácico temprano (~125–120 Ma)",
    "dieta": "Omnívoro",
    "tamaño": "Hasta ~70 cm de envergadura",
    "peso": "~0,2–1,5 kg",
    "habitat": "Bosques con lagos de China",
    "lugarFosil": "Liaoning, China",
    "añoDescubrimiento": "1995",
    "cientifico2": "Hou Lianhai",
    "descripcion": "Un ave del tamaño de un cuervo, de las primeras con pico y sin dientes.",
    "clasificacion": [
      "Aves",
      "Confuciusornithidae",
      "Omnívoro"
    ],
    "significado": "Ave de Confucio",
    "datos": [
      "Se han encontrado cientos de ejemplares, muchos con las plumas marcadas en la roca.",
      "Algunos tenían dos plumas larguísimas en la cola y otros no: quizá era una diferencia entre machos y hembras.",
      "Todavía tenía garras en las alas."
    ],
    "medidas": {
      "largo": 0.5,
      "alto": 0.25
    }
  },
  {
    "id": 204,
    "nombre": "Amphicyon",
    "cientifico": "Amphicyon ingens",
    "wiki": "Amphicyon",
    "emoji": "🐻",
    "estado": "extinto",
    "periodo": "Mioceno (~16–14 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~2,5 m",
    "peso": "Hasta ~600 kg",
    "habitat": "Llanuras y bosques de Norteamérica",
    "lugarFosil": "Estados Unidos",
    "añoDescubrimiento": "1924",
    "cientifico2": "William Diller Matthew",
    "descripcion": "El mayor de los «perros-oso», una familia que no era ni de perros ni de osos.",
    "clasificacion": [
      "Mammalia",
      "Carnivora",
      "Amphicyonidae",
      "Carnívoro"
    ],
    "significado": "Perro ambiguo",
    "datos": [
      "Podía pesar tanto como un oso polar grande.",
      "Otras especies de Amphicyon vivían en Europa: el primero se encontró en Sansan, en el sur de Francia.",
      "En muchos perros-oso, los machos eran bastante mayores que las hembras."
    ],
    "medidas": {
      "largo": 2.5,
      "alto": 1.2
    }
  },
  {
    "id": 205,
    "nombre": "Doedicurus",
    "cientifico": "Doedicurus clavicaudatus",
    "wiki": "Doedicurus",
    "emoji": "🐢",
    "estado": "extinto",
    "periodo": "Pleistoceno (hasta hace ~10.000 años)",
    "dieta": "Herbívoro",
    "tamaño": "~3,6 m",
    "peso": "~1.400 kg",
    "habitat": "Praderas de Sudamérica",
    "lugarFosil": "Argentina",
    "añoDescubrimiento": "1874",
    "cientifico2": "Hermann Burmeister",
    "descripcion": "Un gliptodonte del tamaño de un coche, con una maza en la punta de la cola.",
    "clasificacion": [
      "Mammalia",
      "Cingulata",
      "Chlamyphoridae",
      "Herbívoro"
    ],
    "significado": "Cola de mano de mortero",
    "datos": [
      "La maza podía medir un metro y pesar entre 40 y 65 kg.",
      "En 2016, su ADN demostró que los gliptodontes eran armadillos gigantes.",
      "Parece un anquilosaurio, pero es un mamífero: los dos inventaron la maza por separado."
    ],
    "medidas": {
      "largo": 3.6,
      "alto": 1.5
    }
  },
  {
    "id": 206,
    "nombre": "Thalassocnus",
    "cientifico": "Thalassocnus natans",
    "wiki": "Thalassocnus",
    "emoji": "🦥",
    "estado": "extinto",
    "periodo": "Mioceno-Plioceno (~9–5 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~2,5 m",
    "peso": "Desconocido",
    "habitat": "Costas del Pacífico de Sudamérica",
    "lugarFosil": "Formación Pisco, Perú",
    "añoDescubrimiento": "1995",
    "cientifico2": "Christian de Muizon y Greg McDonald",
    "descripcion": "Un perezoso que se metía en el mar a comer plantas marinas.",
    "clasificacion": [
      "Mammalia",
      "Pilosa",
      "Megatheriidae",
      "Herbívoro"
    ],
    "significado": "Perezoso del mar",
    "datos": [
      "Sus huesos se fueron haciendo más pesados con el tiempo y le servían de lastre para no flotar.",
      "Se conocen cinco especies, cada una más marina que la anterior.",
      "La costa de Perú ya era un desierto: en tierra casi no había comida."
    ],
    "medidas": {
      "largo": 2.5,
      "alto": 0.9
    }
  },
  {
    "id": 207,
    "nombre": "Edaphosaurus",
    "cientifico": "Edaphosaurus pogonias",
    "wiki": "Edaphosaurus",
    "emoji": "🦎",
    "estado": "extinto",
    "periodo": "Carbonífero-Pérmico (~303–272 Ma)",
    "dieta": "Herbívoro",
    "tamaño": "~3,5 m",
    "peso": "~200 kg",
    "habitat": "Llanuras húmedas de Norteamérica y Europa",
    "lugarFosil": "Texas, EE. UU.",
    "añoDescubrimiento": "1882",
    "cientifico2": "Edward Drinker Cope",
    "descripcion": "Tenía una vela en la espalda como Dimetrodon, pero comía plantas.",
    "clasificacion": [
      "Synapsida",
      "Edaphosauridae",
      "Herbívoro"
    ],
    "significado": "Lagarto pavimento, por sus placas de dientes",
    "datos": [
      "Las espinas de su vela llevaban barritas cruzadas; las de Dimetrodon eran lisas.",
      "Los dos grupos desarrollaron la vela por separado.",
      "Fue uno de los primeros animales terrestres grandes que comía plantas."
    ],
    "medidas": {
      "largo": 3.3,
      "alto": 1.6
    }
  },
  {
    "id": 208,
    "nombre": "Acanthostega",
    "cientifico": "Acanthostega gunnari",
    "wiki": "Acanthostega",
    "emoji": "🐊",
    "estado": "extinto",
    "periodo": "Devónico tardío (~365–360 Ma)",
    "dieta": "Carnívoro",
    "tamaño": "~60 cm",
    "peso": "Desconocido",
    "habitat": "Ríos poco profundos del Devónico",
    "lugarFosil": "Groenlandia",
    "añoDescubrimiento": "1952",
    "cientifico2": "Erik Jarvik",
    "descripcion": "Uno de los primeros animales con patas y dedos, aunque vivía casi siempre en el agua.",
    "clasificacion": [
      "Tetrapoda",
      "Carnívoro"
    ],
    "significado": "Techo con espinas",
    "datos": [
      "Tenía ocho dedos en cada pata de delante.",
      "Sus patas servían más para remar entre plantas que para andar por tierra.",
      "Demostró que las patas aparecieron antes de que los animales salieran del agua."
    ],
    "medidas": {
      "largo": 0.6,
      "alto": 0.1
    }
  },
  {
    "id": 209,
    "nombre": "Wiwaxia",
    "cientifico": "Wiwaxia corrugata",
    "wiki": "Wiwaxia",
    "emoji": "🐌",
    "estado": "extinto",
    "periodo": "Cámbrico (~508 Ma)",
    "dieta": "Omnívoro",
    "tamaño": "Hasta ~5 cm",
    "peso": "Desconocido",
    "habitat": "Fondo de mares poco profundos",
    "lugarFosil": "Columbia Británica, Canadá",
    "añoDescubrimiento": "1911",
    "cientifico2": "Charles Walcott",
    "descripcion": "Un animal pequeño cubierto de escamas y con dos filas de espinas en la espalda.",
    "clasificacion": [
      "Lophotrochozoa",
      "Mollusca",
      "Omnívoro"
    ],
    "significado": "De los picos Wiwaxy, en Canadá",
    "datos": [
      "Raspaba el fondo del mar con una boca de dos o tres filas de dientes.",
      "Las espinas largas le salían al crecer: los más pequeños no las tenían.",
      "Se discute si era pariente de los moluscos o de los gusanos con anillos."
    ],
    "medidas": {
      "largo": 0.05,
      "alto": 0.03
    }
  },
  {
    "id": 210,
    "nombre": "Odontochelys",
    "cientifico": "Odontochelys semitestacea",
    "wiki": "Odontochelys",
    "emoji": "🐢",
    "estado": "extinto",
    "periodo": "Triásico tardío (~220 Ma)",
    "dieta": "Omnívoro",
    "tamaño": "~35 cm",
    "peso": "Desconocido",
    "habitat": "Costas y deltas del sur de China",
    "lugarFosil": "Guizhou, China",
    "añoDescubrimiento": "2008",
    "cientifico2": "Chun Li",
    "descripcion": "Una tortuga muy antigua, con dientes y con solo la mitad de abajo del caparazón.",
    "clasificacion": [
      "Reptilia",
      "Testudines",
      "Omnívoro"
    ],
    "significado": "Tortuga con dientes y medio caparazón",
    "datos": [
      "Las tortugas de hoy tienen pico y ningún diente.",
      "Hace pensar que el caparazón empezó a formarse por la barriga.",
      "Vivía en el agua, donde los ataques podían venir de abajo."
    ],
    "medidas": {
      "largo": 0.35,
      "alto": 0.1
    }
  }
];

// ============================================
// NOTICIAS
// ============================================

const NOTICIAS = [
  {
    id: 70,
    titulo: "Vividavenatrix, un pariente de las aves del tamaño de un poni y con brazos cortos",
    wiki: "Vividavenatrix;Troodontidae",
    fecha: "Diciembre 2026",
    fuente: "PNAS",
    url: "https://doi.org/10.1073/pnas.2614965123",
    categoria: "descubrimiento",
    resumen: "Vivió en Mongolia en el Cretácico tardío y se conoce casi todo su esqueleto, menos la cabeza. Es un troodóntido, un grupo muy cercano a las aves. El estudio muestra que, cuanto más grandes eran estos animales, más cortos tenían los brazos, igual que pasó con los tiranosaurios."
  },
  {
    id: 71,
    titulo: "El Velociraptor podría ser en realidad cuatro especies",
    wiki: "Velociraptor",
    fecha: "Diciembre 2026",
    fuente: "PNAS",
    url: "https://doi.org/10.1073/pnas.2614968123",
    categoria: "ciencia",
    resumen: "Un método que mide cuánto varían los huesos dentro de una misma especie se probó con los fósiles de Velociraptor mongoliensis. El resultado: serían tres especies de Velociraptor y un género nuevo, llamado Pterolestes. Otros expertos tendrán que comprobar si están de acuerdo."
  },
  {
    id: 72,
    titulo: "Proponen una segunda especie de Tarbosaurus, el gran tiranosaurio de Asia",
    wiki: "Tarbosaurus",
    fecha: "Diciembre 2026",
    fuente: "The Anatomical Record",
    url: "https://doi.org/10.1002/ar.70412",
    categoria: "descubrimiento",
    resumen: "Se llama Tarbosaurus khaan y viene de la formación Nemegt, en Mongolia. Se diferencia de Tarbosaurus bataar sobre todo en la forma del hueso de la mandíbula superior. Si se confirma, dos especies de tiranosaurios gigantes vivieron en la misma región."
  },
  {
    id: 85,
    titulo: "Crosspelta, un nuevo dinosaurio acorazado de Utah",
    wiki: "Gastonia (dinosaur)",
    fecha: "Diciembre 2026",
    fuente: "Geology of the Intermountain West",
    url: "https://doi.org/10.31711/giw.v13.pp209-263",
    categoria: "descubrimiento",
    resumen: "Vivió al principio del Cretácico y se conocen al menos tres ejemplares de distintos tamaños. Mezcla rasgos de Mymoorapelta, que es más antiguo, y de Gastonia, que es más moderno. Sale del yacimiento con varias especies de dinosaurios más antiguo del Cretácico de Norteamérica. La foto es de su pariente Gastonia."
  },
  {
    id: 86,
    titulo: "Guanganosaurus, un estegosaurio chino a medio camino",
    wiki: "Guanganosaurus;Chungkingosaurus",
    fecha: "Diciembre 2026",
    fuente: "Journal of Systematic Palaeontology",
    url: "https://doi.org/10.1080/14772019.2026.2767674",
    categoria: "descubrimiento",
    resumen: "Vivió en el Jurásico tardío, en lo que hoy es Sichuan. Solo se conocen unas vértebras y parte de la cadera, pero mezclan rasgos de los estegosaurios antiguos y de los más modernos. Su pariente más cercano es Chungkingosaurus, de la misma zona."
  },
  {
    id: 52,
    titulo: "Nyana, un pariente de los gigantes de cuello largo con el cráneo casi completo",
    wiki: "Nyana rooiwalensis;Ngwevu;Massospondylus",
    fecha: "Noviembre 2026",
    fuente: "Royal Society Open Science",
    url: "https://doi.org/10.1098/rsos.261002",
    categoria: "descubrimiento",
    resumen: "Vivió en Sudáfrica hace más de 210 millones de años, en el Triásico. Es el primer cráneo casi completo que se encuentra en esas rocas. El animal era joven, pero ya pesaba unos 400 kg: su grupo empezó pronto a crecer deprisa."
  },
  {
    id: 35,
    titulo: "Una cáscara de huevo blanda del Jurásico ayuda a entender los primeros huevos de dinosaurio",
    wiki: "Dinosaur egg",
    fecha: "Octubre 2026",
    fuente: "Nature Communications",
    url: "https://doi.org/10.1038/s41467-026-78709-0",
    categoria: "descubrimiento",
    resumen: "El huevo es de un pariente temprano de los saurópodos y tenía una cáscara blanda, con una capa de mineral muy fina y una membrana gruesa. Encaja entre los huevos blandos sin mineral y los de cáscara más rígida que vinieron después."
  },
  {
    id: 53,
    titulo: "Un fósil guardado cien años resulta ser un cazador de grandes garras desconocido en Europa",
    wiki: "Invictibellatrix;Megaraptora",
    fecha: "Octubre 2026",
    fuente: "Royal Society Open Science",
    url: "https://doi.org/10.1098/rsos.260937",
    categoria: "descubrimiento",
    resumen: "El trozo de cráneo se encontró en la isla de Wight en 1924 y estaba en el Museo de Historia Natural de Londres. Ahora se llama Invictibellatrix. Medía unos 5 m, vivió hace unos 120 millones de años y es el primer megarraptor identificado en Europa."
  },
  {
    id: 36,
    titulo: "Norellraptor: el vuelo pudo aparecer más de una vez entre los dinosaurios",
    wiki: "Microraptor",
    fecha: "Septiembre 2026",
    fuente: "Nature Communications",
    url: "https://doi.org/10.1038/s41467-026-77804-6",
    categoria: "descubrimiento",
    resumen: "Este nuevo pariente de Microraptor, muy bien conservado, tiene adaptaciones para el vuelo que surgieron en otro orden que en las aves. Los autores concluyen que los dos grupos las desarrollaron por separado."
  },
  {
    id: 12,
    titulo: "El regreso del mamut lanudo se retrasa a la década de 2030",
    wiki: "Woolly mammoth",
    fecha: "Agosto 2026",
    fuente: "TIME",
    url: "https://time.com/article/2026/08/24/woolly-mammoth-de-extinct-colossal-biosciences/",
    categoria: "ciencia",
    resumen: "La empresa Colossal Biosciences quería que naciera en 2028 una cría de elefante modificada con rasgos de mamut. Su director reconoce ahora que será a principios de la década de 2030 y que no hay una fecha fija."
  },
  {
    id: 37,
    titulo: "Eoceras, un diminuto pariente antiguo de los calamares y los nautilos",
    wiki: "Cephalopod",
    fecha: "Julio 2026",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-026-10868-y",
    categoria: "descubrimiento",
    resumen: "Es una concha recta de tamaño milimétrico, hallada en rocas del Cámbrico temprano del sur de China. Tiene cámaras y un tubo que las une, como el que usan los nautilos para flotar. Adelanta el origen conocido de los cefalópodos."
  },
  {
    id: 38,
    titulo: "Los briozoos también nacieron en la explosión cámbrica",
    wiki: "Bryozoa",
    fecha: "Junio 2026",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-026-10590-9",
    categoria: "ciencia",
    resumen: "Los briozoos son animales diminutos que viven en colonias y eran el gran grupo que faltaba en el Cámbrico. Unos fósiles de China con tejidos blandos conservados confirman que ya existían entonces."
  },
  {
    id: 73,
    titulo: "Un lirio de mar conserva sus diminutos pies desde el Ordovícico",
    wiki: "Crinoid",
    fecha: "Junio 2026",
    fuente: "Royal Society Open Science",
    url: "https://doi.org/10.1098/rsos.260101",
    categoria: "descubrimiento",
    resumen: "Los lirios de mar son parientes de las estrellas y los erizos. Este fósil de Quebec, en Canadá, guarda en pirita los pequeños tubos blandos con los que atrapaba la comida. Es el ejemplo más antiguo que se conoce en su grupo."
  },
  {
    id: 98,
    titulo: "Tylosaurus rex, el otro «T. rex», mandaba en el mar",
    wiki: "File:Tylosaurus rex holotype.jpg;Mosasaur",
    fecha: "Mayo 2026",
    fuente: "Bulletin of the American Museum of Natural History",
    url: "https://doi.org/10.1206/0003-0090.482.1.1",
    categoria: "descubrimiento",
    resumen: "Es una especie nueva de mosasaurio que vivió en Texas hace unos 80 millones de años y llegaba a los 13 m. Sus fósiles llevaban décadas en museos con el nombre de otra especie, Tylosaurus proriger. Tenía dientes con bordes de sierra y mandíbulas muy fuertes."
  },
  {
    id: 39,
    titulo: "Megachelicerax: un pariente de arañas y escorpiones de hace unos 500 millones de años",
    wiki: "Chelicerata",
    fecha: "Abril 2026",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-026-10284-2",
    categoria: "descubrimiento",
    resumen: "Este gran artrópodo de cuerpo blando, hallado en Utah, tenía ya quelíceros: las pinzas que las arañas y los escorpiones usan para comer. Es la prueba más clara de que el grupo surgió en el Cámbrico."
  },
  {
    id: 54,
    titulo: "Más de 700 fósiles de China muestran animales complejos antes del Cámbrico",
    wiki: "Ediacaran biota",
    fecha: "Abril 2026",
    fuente: "Science",
    url: "https://doi.org/10.1126/science.adu2291",
    categoria: "descubrimiento",
    resumen: "La fauna de Jiangchuan, en Yunnan, tiene entre 554 y 539 millones de años. Mezcla los seres extraños del Ediacárico con animales que se creían posteriores, como posibles parientes de las estrellas de mar. Algunos científicos piden más pruebas."
  },
  {
    id: 17,
    titulo: "¿Por qué eran gigantes los insectos del Carbonífero? El oxígeno quizá no lo explica",
    wiki: "Meganeura",
    fecha: "Marzo 2026",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-026-10291-3",
    categoria: "curiosidad",
    resumen: "Había parientes de las libélulas con unos 70 cm de envergadura, y se creía que era gracias a un aire con más oxígeno. Un estudio de los músculos de vuelo de 44 especies cuestiona esa idea: el reparto de oxígeno no parece limitar su tamaño."
  },
  {
    id: 21,
    titulo: "Spinosaurus mirabilis: una nueva especie con cresta en forma de cimitarra",
    wiki: "Spinosaurus",
    fecha: "Febrero 2026",
    fuente: "Science",
    url: "https://doi.org/10.1126/science.adx5486",
    categoria: "descubrimiento",
    resumen: "Hallado en Níger, lejos de cualquier costa antigua, vivía junto a ríos hace unos 95 millones de años. Una cresta ósea curva sobresalía muy por encima de su cráneo."
  },
  {
    id: 40,
    titulo: "Alnashetri, un pequeño dinosaurio argentino que cambia la historia de su grupo",
    wiki: "Alvarezsauroidea",
    fecha: "Febrero 2026",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-026-10194-3",
    categoria: "descubrimiento",
    resumen: "Es el alvarezsaurio más completo y pequeño de Sudamérica. El estudio propone que el grupo ya estaba repartido por Pangea antes de que se separaran los continentes, y no apoya la idea de que se fue haciendo cada vez más pequeño."
  },
  {
    id: 41,
    titulo: "Huayuan: 153 especies de un mar de hace 512 millones de años",
    wiki: "Radiodonta",
    fecha: "Enero 2026",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-025-10030-0",
    categoria: "descubrimiento",
    resumen: "Un yacimiento de Hunan (China) conserva animales de cuerpo blando con detalle celular, y el 59 % de las especies son nuevas. Vivieron poco después de la primera extinción masiva del Cámbrico, en aguas profundas."
  },
  {
    id: 42,
    titulo: "Paranthropus vivió mucho más al norte de lo que se sabía",
    wiki: "Paranthropus",
    fecha: "Enero 2026",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-025-09826-x",
    categoria: "descubrimiento",
    resumen: "Un trozo de mandíbula hallado en la región de Afar (Etiopía), de entre 2,5 y 2,9 millones de años, es de los restos más antiguos de este pariente de los humanos. Demuestra que se adaptaba a ambientes muy variados."
  },
  {
    id: 43,
    titulo: "Dos «momias» de Edmontosaurus revelan una cresta carnosa y pezuñas",
    wiki: "Edmontosaurus mummy AMNH 5060;Edmontosaurus",
    fecha: "Enero 2026",
    fuente: "Science",
    url: "https://doi.org/10.1126/science.adw3536",
    categoria: "descubrimiento",
    resumen: "Los fósiles muestran una cresta en el cuello y el lomo, una fila de púas en la cola y pezuñas en las patas traseras. La piel no se conservó: lo que queda es un molde de arcilla de menos de 1 mm de grosor."
  },
  {
    id: 55,
    titulo: "Prototaxites, el gigante de hace 400 millones de años, quizá no era un hongo",
    wiki: "Prototaxites",
    fecha: "Enero 2026",
    fuente: "Science Advances",
    url: "https://doi.org/10.1126/sciadv.aec6277",
    categoria: "ciencia",
    resumen: "Eran columnas de hasta 8 metros, cuando las plantas apenas levantaban unos centímetros. El análisis de fósiles escoceses de 407 millones de años no encaja con los hongos. Los autores proponen que era una rama de la vida que ya no existe."
  },
  {
    id: 56,
    titulo: "Dasosaurus, un gigante brasileño con parientes en España",
    wiki: "Dasosaurus;Garumbatitan;Titanosauriformes",
    fecha: "Enero 2026",
    fuente: "Journal of Systematic Palaeontology",
    url: "https://doi.org/10.1080/14772019.2025.2601579",
    categoria: "descubrimiento",
    resumen: "Medía unos 20 m y vivió hace unos 120 millones de años. Sus huesos, con un fémur de metro y medio, aparecieron durante unas obras en Maranhão. Su pariente más cercano, Garumbatitan, se encontró en España, señal de que los dos continentes estuvieron conectados."
  },
  {
    id: 51,
    titulo: "Bolivia tiene el mayor yacimiento de huellas de dinosaurio del mundo",
    wiki: "Torotoro National Park;Fossil track",
    fecha: "Diciembre 2025",
    fuente: "PLOS ONE",
    url: "https://doi.org/10.1371/journal.pone.0335973",
    categoria: "descubrimiento",
    resumen: "En Carreras Pampa, dentro del Parque Nacional Torotoro, se han contado 16.600 huellas de terópodos del final del Cretácico, además de 1.378 rastros de animales nadando y marcas de colas. Era la orilla de un antiguo lago o costa."
  },
  {
    id: 57,
    titulo: "Una larga sequía pudo acabar con los «hobbits» de Flores",
    wiki: "Liang Bua",
    fecha: "Diciembre 2025",
    fuente: "Communications Earth & Environment",
    url: "https://doi.org/10.1038/s43247-025-02961-3",
    categoria: "ciencia",
    resumen: "Las estalagmitas de una cueva cercana guardan el registro de la lluvia. Indican que hace unos 61.000 años empezaron veranos muy secos que duraron miles de años. Los elefantes enanos que cazaba Homo floresiensis escasearon, y la cueva quedó abandonada."
  },
  {
    id: 58,
    titulo: "El ARN más antiguo conocido sale de un mamut de hace 39.000 años",
    wiki: "Yuka (mammoth);Woolly mammoth",
    fecha: "Noviembre 2025",
    fuente: "Cell",
    url: "https://doi.org/10.1016/j.cell.2025.10.025",
    categoria: "ciencia",
    resumen: "El ARN se rompe mucho antes que el ADN y muestra qué genes estaban en marcha. En los músculos del joven mamut Yuka aún quedaban señales de estrés de sus últimos momentos. También se vio que Yuka era macho, y no hembra como se pensaba."
  },
  {
    id: 23,
    titulo: "Nanotyrannus era una especie real, no un T. rex joven",
    wiki: "Nanotyrannus",
    fecha: "Octubre 2025",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-025-09801-6",
    categoria: "ciencia",
    resumen: "Tras unos 40 años de debate, este estudio aporta la prueba más sólida hasta ahora de que Nanotyrannus y Tyrannosaurus eran dinosaurios distintos y convivieron al final del Cretácico."
  },
  {
    id: 74,
    titulo: "Breugnathair, un reptil escocés con dientes de serpiente y cuerpo de lagarto",
    wiki: "Breugnathair;Isle of Skye",
    fecha: "Octubre 2025",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-025-09566-y",
    categoria: "descubrimiento",
    resumen: "Vivió en la isla de Skye hace unos 167 millones de años y medía unos 40 cm. Tenía dientes curvados como los de una pitón, pero patas de lagarto. Todavía no se sabe si es un pariente cercano de las serpientes o algo más antiguo."
  },
  {
    id: 44,
    titulo: "Zavacephale, el dinosaurio de cabeza abovedada más antiguo",
    wiki: "Zavacephale;Pachycephalosauria",
    fecha: "Septiembre 2025",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-025-09213-6",
    categoria: "descubrimiento",
    resumen: "Procede de Mongolia y es el paquicefalosaurio más completo que se conoce. Adelanta al menos 14 millones de años la aparición de la cúpula del cráneo, que ya estaba desarrollada antes de que el animal terminara de crecer."
  },
  {
    id: 59,
    titulo: "Joaquinraptor, un gran cazador hallado con un hueso de cocodrilo junto a la boca",
    wiki: "Joaquinraptor;Megaraptora",
    fecha: "Septiembre 2025",
    fuente: "Nature Communications",
    url: "https://doi.org/10.1038/s41467-025-63793-5",
    categoria: "descubrimiento",
    resumen: "Vivió en la Patagonia hace unos 70 millones de años, medía unos 7 m y pesaba más de una tonelada. El hueso de la pata de un pariente de los cocodrilos, pegado a sus mandíbulas, quizá fue su última comida, aunque no es seguro."
  },
  {
    id: 45,
    titulo: "Spicomellus: el anquilosaurio más antiguo llevaba una armadura única",
    wiki: "Spicomellus",
    fecha: "Agosto 2025",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-025-09453-6",
    categoria: "descubrimiento",
    resumen: "Un ejemplar mucho más completo, hallado en Marruecos, muestra una armadura distinta de la de cualquier otro vertebrado. Su cola indica que ya tenía un arma en el Jurásico medio, mucho antes de lo que se creía."
  },
  {
    id: 75,
    titulo: "Mirasaura, el reptil de los árboles con una cresta que parecía de plumas",
    wiki: "Mirasaura;Drepanosaur",
    fecha: "Julio 2025",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-025-09167-9",
    categoria: "descubrimiento",
    resumen: "Vivió en el noreste de Francia hace unos 247 millones de años. En el lomo llevaba un abanico de láminas largas. No eran plumas, pero se parecían en algunos detalles: indica que los reptiles ya podían formar adornos así mucho antes de las aves."
  },
  {
    id: 46,
    titulo: "Khankhuuluu, un antepasado cercano de los grandes tiranosaurios",
    wiki: "Khankhuuluu;Tyrannosauroidea",
    fecha: "Junio 2025",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-025-08964-6",
    categoria: "descubrimiento",
    resumen: "Este tiranosauroide de Mongolia era ligero y de hocico bajo. Según el estudio, parientes suyos pasaron de Asia a Norteamérica y allí dieron origen a los grandes tiranosaurios. Más tarde, algunos volvieron a Asia."
  },
  {
    id: 47,
    titulo: "La última comida de un saurópodo: hojas, frutos y ramas de coníferas",
    wiki: "Diamantinasaurus",
    fecha: "Junio 2025",
    fuente: "Current Biology",
    url: "https://doi.org/10.1016/j.cub.2025.04.053",
    categoria: "descubrimiento",
    resumen: "Es el primer contenido intestinal fósil de un saurópodo. Perteneció a un Diamantinasaurus de Australia y confirma que comía plantas muy distintas, a diferentes alturas y casi sin masticar."
  },
  {
    id: 60,
    titulo: "El cráneo del «Hombre Dragón» era de un denisovano",
    wiki: "Homo longi;Denisovan",
    fecha: "Junio 2025",
    fuente: "Cell",
    url: "https://doi.org/10.1016/j.cell.2025.05.040",
    categoria: "ciencia",
    resumen: "De los denisovanos solo se conocían su ADN y unos pocos huesos sueltos. La placa pegada a un diente del cráneo de Harbin (China), de más de 146.000 años, conservaba ADN de ese grupo. Por fin se sabe cómo era su cara, aunque algunos expertos piden más pruebas."
  },
  {
    id: 48,
    titulo: "Unas huellas australianas: el grupo de reptiles y mamíferos es más antiguo de lo que se creía",
    wiki: "Amniote",
    fecha: "Mayo 2025",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-025-08884-5",
    categoria: "descubrimiento",
    resumen: "Son pisadas con garras de un animal parecido a un reptil, de principios del Carbonífero. Indican que el grupo que incluye a reptiles, aves y mamíferos surgió entre 35 y 40 millones de años antes de lo que se pensaba."
  },
  {
    id: 49,
    titulo: "El Archaeopteryx de Chicago enseña detalles nunca vistos",
    wiki: "Archaeopteryx",
    fecha: "Mayo 2025",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-025-08912-4",
    categoria: "descubrimiento",
    resumen: "Es el ejemplar número 14 y está casi completo y sin aplastar. Conserva unas plumas junto al cuerpo que completan la superficie del ala, algo que no tienen los dinosaurios cercanos a las aves y que sugiere que servían para volar."
  },
  {
    id: 22,
    titulo: "Chadititan calvoi: un nuevo titanosaurio de hace 78 millones de años",
    wiki: "Chadititan;Titanosauria",
    fecha: "Marzo 2025",
    fuente: "National Geographic",
    url: "https://www.nationalgeographic.com/science/article/new-titanosaur-dinosaur-fossils-patagonia",
    categoria: "descubrimiento",
    resumen: "Medía unos 7 metros y apareció cerca de General Roca, en el norte de la Patagonia argentina. En la misma cantera había más de 400 fósiles, sobre todo de tortugas, además de peces, caracoles y parientes de los cocodrilos."
  },
  {
    id: 50,
    titulo: "Duonychus, un terizinosaurio con solo dos dedos",
    wiki: "Duonychus;Therizinosauridae",
    fecha: "Marzo 2025",
    fuente: "iScience",
    url: "https://doi.org/10.1016/j.isci.2025.112141",
    categoria: "descubrimiento",
    resumen: "Sus parientes tenían tres dedos en cada mano y él, solo dos. Hallado en el desierto del Gobi, conserva la funda de queratina de una garra grande y curva, con la que probablemente agarraba ramas."
  },
  {
    id: 61,
    titulo: "Un cráneo de la Antártida muestra a un pariente de los patos que vivió con los dinosaurios",
    wiki: "Vegavis",
    fecha: "Febrero 2025",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-024-08390-0",
    categoria: "descubrimiento",
    resumen: "Vegavis nadaba en la costa antártica hace unos 69 millones de años. El cráneo, casi completo, tiene un pico fino y músculos fuertes en la mandíbula, útiles para bucear y pescar. Su sitio exacto en el árbol de las aves aún se discute."
  },
  {
    id: 76,
    titulo: "Baminornis, un ave de cola corta del Jurásico",
    wiki: "Baminornis;Archaeopteryx",
    fecha: "Febrero 2025",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-024-08410-z",
    categoria: "descubrimiento",
    resumen: "Se encontró en Fujian, en China, y tiene unos 149 millones de años, casi como Archaeopteryx. Pero su cola ya era corta, como la de las aves de hoy, y no larga como la de un reptil. Algunos investigadores discuten cómo interpretar ese hueso."
  },
  {
    id: 62,
    titulo: "Punk y Emo: dos moluscos con pinchos de hace 430 millones de años",
    wiki: "Aculifera;Chiton;Polyplacophora",
    fecha: "Enero 2025",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-024-08312-0",
    categoria: "curiosidad",
    resumen: "Se encontraron en Herefordshire (Inglaterra) y se reconstruyeron en 3D. Sus nombres vienen de los pinchos, que recuerdan a peinados de músicos. Son parientes de los quitones, y Emo quizá avanzaba encogiéndose y estirándose, como una oruga."
  },
  {
    id: 63,
    titulo: "Una cría de dientes de sable, congelada con piel y pelo",
    wiki: "Homotherium",
    fecha: "Noviembre 2024",
    fuente: "Scientific Reports",
    url: "https://doi.org/10.1038/s41598-024-79546-1",
    categoria: "descubrimiento",
    resumen: "Apareció en el hielo de Yakutia (Rusia). Tenía unas tres semanas cuando murió, hace alrededor de 35.000 años. Es la primera vez que se ve el aspecto real de Homotherium: pelo oscuro, cuello grueso y patas anchas."
  },
  {
    id: 64,
    titulo: "El renacuajo más antiguo del mundo vivió en la Patagonia",
    wiki: "Tadpole",
    fecha: "Octubre 2024",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-024-08055-y",
    categoria: "descubrimiento",
    resumen: "Es de la rana Notobatrachus y tiene entre 168 y 161 millones de años. Era casi tan grande como un adulto. Demuestra que las ranas ya pasaban por la fase de renacuajo en el Jurásico."
  },
  {
    id: 65,
    titulo: "Por fin se conoce la cabeza de Arthropleura, el milpiés gigante",
    wiki: "Arthropleura",
    fecha: "Octubre 2024",
    fuente: "Science Advances",
    url: "https://doi.org/10.1126/sciadv.adp6362",
    categoria: "descubrimiento",
    resumen: "Durante más de un siglo se encontraron sus placas, pero nunca una cabeza completa. Dos ejemplares jóvenes de Montceau-les-Mines (Francia) la conservan. Mezcla rasgos de milpiés y de ciempiés, y ayuda a entender cómo se emparentan los dos grupos."
  },
  {
    id: 66,
    titulo: "Los antepasados del «hobbit» eran aún más bajos",
    wiki: "Homo floresiensis",
    fecha: "Agosto 2024",
    fuente: "Nature Communications",
    url: "https://doi.org/10.1038/s41467-024-50649-7",
    categoria: "ciencia",
    resumen: "Un hueso del brazo hallado en Mata Menge (Flores) es de un adulto más pequeño que el propio Homo floresiensis, y mucho más antiguo. Indica que esos humanos encogieron pronto, quizá a partir de Homo erectus, y siguieron siendo pequeños durante mucho tiempo."
  },
  {
    id: 20,
    titulo: "Fona herzogae: el dinosaurio que cavaba madrigueras",
    wiki: "Fona herzogae;Ornithopoda",
    fecha: "Julio 2024",
    fuente: "The Anatomical Record",
    url: "https://doi.org/10.1002/ar.25505",
    categoria: "descubrimiento",
    resumen: "Este pequeño herbívoro vivió en Utah hace unos 99 millones de años. Se han encontrado un esqueleto casi completo y restos de varios ejemplares, quizá porque quedaban enterrados en sus propias madrigueras."
  },
  {
    id: 77,
    titulo: "Gaiasia, el gigante de los pantanos helados de Namibia",
    wiki: "Gaiasia",
    fecha: "Julio 2024",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-024-07572-0",
    categoria: "descubrimiento",
    resumen: "Vivió hace unos 280 millones de años, antes de los dinosaurios. Solo su cráneo medía más de 60 cm y tenía grandes colmillos. Era el mayor cazador de su zona, que entonces estaba mucho más cerca del polo sur que hoy."
  },
  {
    id: 67,
    titulo: "Lokiceratops, un pariente de Triceratops con cuernos dignos de Loki",
    wiki: "Lokiceratops",
    fecha: "Junio 2024",
    fuente: "PeerJ",
    url: "https://doi.org/10.7717/peerj.17224",
    categoria: "descubrimiento",
    resumen: "Se encontró en Montana (EE. UU.) y vivió hace unos 78 millones de años. No tenía cuerno en la nariz, pero sí dos grandes hojas curvas en lo alto de la gola. Los autores contaron varias especies con cuernos viviendo en la misma zona."
  },
  {
    id: 18,
    titulo: "Koleken inakayali: el carnívoro patagónico de brazos diminutos",
    wiki: "Koleken;Abelisauridae",
    fecha: "Mayo 2024",
    fuente: "National Geographic",
    url: "https://www.nationalgeographic.com/premium/article/new-carnivorous-dinosaur-patagonia-argentina",
    categoria: "descubrimiento",
    resumen: "Este abelisáurido de hace unos 70 millones de años apareció en la Formación La Colonia, en Argentina. En su grupo los brazos eran aún más cortos que los del T. rex y apenas sobresalían del cuerpo."
  },
  {
    id: 19,
    titulo: "Titanomachya gimenezi: un titanosaurio muy pequeño del final del Cretácico",
    wiki: "Titanomachya;Titanosauria",
    fecha: "Abril 2024",
    fuente: "National Geographic",
    url: "https://www.nationalgeographic.com/science/article/new-dinosaur-titanosaur-patagonia-fossils",
    categoria: "descubrimiento",
    resumen: "Medía unos 6 metros y pesaba entre 5 y 10 toneladas, poco para un titanosaurio. Una hipótesis es que encogieron cuando el Atlántico inundó parte de la Patagonia, pero aún no se sabe."
  },
  {
    id: 68,
    titulo: "Ichthyotitan, quizá el mayor reptil marino conocido",
    wiki: "Ichthyotitan",
    fecha: "Abril 2024",
    fuente: "PLOS ONE",
    url: "https://doi.org/10.1371/journal.pone.0300289",
    categoria: "descubrimiento",
    resumen: "Un padre y su hija, de 11 años, encontraron en una playa inglesa trozos de una mandíbula de más de 2 m. Con ellos se calcula que el animal medía unos 25 m, casi como una ballena azul. Vivió al final del Triásico, hace unos 202 millones de años."
  },
  {
    id: 78,
    titulo: "Vasuki, una serpiente de la India tan larga como un autobús",
    wiki: "Vasuki indicus",
    fecha: "Abril 2024",
    fuente: "Scientific Reports",
    url: "https://doi.org/10.1038/s41598-024-58377-0",
    categoria: "descubrimiento",
    resumen: "Vivió hace unos 47 millones de años y medía entre 11 y 15 m, según el cálculo hecho con sus vértebras. Podría igualar a Titanoboa, la serpiente más grande conocida. Hacía mucho calor: unos 28 °C de media."
  },
  {
    id: 87,
    titulo: "El «dragón chino» del Triásico, visto entero por primera vez",
    wiki: "Dinocephalosaurus",
    fecha: "Febrero 2024",
    fuente: "Transactions of the Royal Society of Edinburgh",
    url: "https://doi.org/10.1017/S175569102400001X",
    categoria: "descubrimiento",
    resumen: "Dinocephalosaurus vivió en el mar hace unos 240 millones de años. Varios fósiles nuevos permiten ver su cuerpo casi completo: medía unos 5 m y su cuello, con 32 vértebras, era más largo que el cuerpo y la cola juntos. Uno llevaba peces en la barriga."
  },
  {
    id: 79,
    titulo: "La última comida de un tiranosaurio joven: dos dinosaurios pequeños",
    wiki: "Gorgosaurus",
    fecha: "Diciembre 2023",
    fuente: "Science Advances",
    url: "https://doi.org/10.1126/sciadv.adi0505",
    categoria: "descubrimiento",
    resumen: "Un Gorgosaurus de unos 5 a 7 años, de Canadá, conserva en el vientre las patas de dos crías de un dinosaurio parecido a un ave. Los tiranosaurios jóvenes cazaban presas pequeñas y, al crecer, pasaban a las gigantes."
  },
  {
    id: 32,
    titulo: "¿Rugía o ronroneaba el Smilodon?",
    wiki: "Smilodon",
    fecha: "Octubre 2023",
    fuente: "Journal of Morphology",
    url: "https://doi.org/10.1002/jmor.21627",
    categoria: "ciencia",
    resumen: "La forma de los huesos hioides del Smilodon, en la garganta, se parece más a la de los felinos que ronronean, pero son más grandes y robustos. Quizá hacía sonidos parecidos, aunque más graves; el estudio no puede asegurarlo."
  },
  {
    id: 69,
    titulo: "Perucetus, la ballena antigua que casi le quita el récord a la ballena azul",
    wiki: "Perucetus",
    fecha: "Agosto 2023",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-023-06381-1",
    categoria: "ciencia",
    resumen: "Vivió en Perú hace unos 39 millones de años y tenía huesos muy densos. El primer estudio calculó que podía pesar más que una ballena azul. Otro de 2024 lo rebajó a entre 60 y 114 toneladas: enorme, pero sin récord."
  },
  {
    id: 80,
    titulo: "Venetoraptor, un pariente de los pterosaurios con pico de rapaz y grandes garras",
    wiki: "Venetoraptor",
    fecha: "Agosto 2023",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-023-06359-z",
    categoria: "descubrimiento",
    resumen: "Se encontró en el sur de Brasil, en rocas de hace unos 230 millones de años. No volaba. Muestra que los parientes de los dinosaurios y los pterosaurios ya eran muy variados antes de que esos grupos dominaran."
  },
  {
    id: 13,
    titulo: "Oblitosaurus, el gran ornitópodo jurásico de Teruel",
    wiki: "Oblitosaurus",
    fecha: "Julio 2023",
    fuente: "Zoological Journal of the Linnean Society",
    url: "https://doi.org/10.1093/zoolinnean/zlad076",
    categoria: "descubrimiento",
    resumen: "Hallado en Riodeva, podía llegar a los 7 metros y es el mayor ornitópodo descrito en el Jurásico Superior de Europa. Su nombre completo, Oblitosaurus bunnueli, homenajea al cineasta Luis Buñuel."
  },
  {
    id: 81,
    titulo: "Un mamífero y un dinosaurio, enterrados en plena pelea",
    wiki: "Repenomamus;Psittacosaurus",
    fecha: "Julio 2023",
    fuente: "Scientific Reports",
    url: "https://doi.org/10.1038/s41598-023-37545-8",
    categoria: "descubrimiento",
    resumen: "El fósil viene de China y tiene unos 125 millones de años. Un Repenomamus, del tamaño de un tejón, muerde a un Psittacosaurus más grande que él. Una avalancha de barro volcánico los cubrió a los dos."
  },
  {
    id: 82,
    titulo: "El T. rex quizá tenía labios",
    wiki: "Tyrannosaurus",
    fecha: "Marzo 2023",
    fuente: "Science",
    url: "https://doi.org/10.1126/science.abo7877",
    categoria: "ciencia",
    resumen: "Los científicos compararon dientes y cráneos de dinosaurios, cocodrilos y varanos. Su conclusión: lo más probable es que, con la boca cerrada, los dientes del T. rex quedaran tapados por labios de escamas, como en los lagartos, y no al aire como en los cocodrilos."
  },
  {
    id: 88,
    titulo: "Kumimanu, quizá el pingüino más grande de la historia",
    wiki: "Kumimanu",
    fecha: "Febrero 2023",
    fuente: "Journal of Paleontology",
    url: "https://doi.org/10.1017/jpa.2022.88",
    categoria: "descubrimiento",
    resumen: "Vivió en Nueva Zelanda hace entre 59 y 55 millones de años. Por el tamaño de su húmero, los científicos calculan que pesaba unos 150 kg, más del triple que un pingüino emperador."
  },
  {
    id: 2,
    titulo: "El ADN más antiguo: un ecosistema ártico de hace 2 millones de años",
    wiki: "Woolly mammoth;Ancient DNA",
    fecha: "Diciembre 2022",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-022-05453-y",
    categoria: "ciencia",
    resumen: "El ADN conservado en sedimentos del norte de Groenlandia revela un bosque con álamos y abedules donde vivían mastodontes, renos, liebres y gansos. No existe hoy ningún ecosistema igual."
  },
  {
    id: 27,
    titulo: "La sequía deja al descubierto huellas de dinosaurio en Texas",
    wiki: "Dinosaur Valley State Park",
    fecha: "Agosto 2022",
    fuente: "Smithsonian Magazine",
    url: "https://www.smithsonianmag.com/smart-news/drought-reveals-113-million-year-old-dinosaur-tracks-in-texas-180982829/",
    categoria: "descubrimiento",
    resumen: "Al secarse el río Paluxy en el parque Dinosaur Valley aparecieron huellas de hace unos 113 millones de años que suelen estar cubiertas por el agua. La mayoría son de Acrocanthosaurus."
  },
  {
    id: 89,
    titulo: "Jakapil, un dinosaurio acorazado del peso de un gato",
    wiki: "Jakapil;Scelidosaurus",
    fecha: "Agosto 2022",
    fuente: "Scientific Reports",
    url: "https://doi.org/10.1038/s41598-022-15535-6",
    categoria: "descubrimiento",
    resumen: "Vivió en Argentina hace unos 95 millones de años. Medía alrededor de 1,5 m, pesaba entre 4 y 7 kg y probablemente andaba a dos patas. Es pariente de Scelidosaurus, que es casi 100 millones de años más antiguo."
  },
  {
    id: 90,
    titulo: "Meraxes, un gigante de la Patagonia con brazos diminutos",
    wiki: "Meraxes",
    fecha: "Julio 2022",
    fuente: "Current Biology",
    url: "https://doi.org/10.1016/j.cub.2022.05.057",
    categoria: "descubrimiento",
    resumen: "Medía unos 11 m y pesaba más de 4 toneladas. No era un tiranosaurio, sino pariente de Giganotosaurus, pero también tenía los brazos muy cortos. El estudio concluye que los brazos se acortaron por separado en varios grupos de grandes carnívoros."
  },
  {
    id: 16,
    titulo: "Los pterosaurios ya tenían plumas de distintos colores",
    wiki: "Tupandactylus",
    fecha: "Abril 2022",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-022-04622-3",
    categoria: "ciencia",
    resumen: "Un fósil brasileño de Tupandactylus conserva melanosomas distintos en la piel y en cada tipo de pluma. Eso sugiere que las plumas ya servían para comunicarse con la vista, aunque no se sabe de qué color eran."
  },
  {
    id: 10,
    titulo: "El asteroide de Chicxulub cayó en primavera",
    wiki: "Chicxulub crater",
    fecha: "Febrero 2022",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-022-04446-1",
    categoria: "ciencia",
    resumen: "Las líneas de crecimiento en huesos de peces fósiles de Tanis (Dakota del Norte) indican que murieron durante la primavera del hemisferio norte, el mismo día del impacto, hace unos 66 millones de años."
  },
  {
    id: 91,
    titulo: "Dearc, el gran pterosaurio de la isla de Skye",
    wiki: "Dearc;Rhamphorhynchus",
    fecha: "Febrero 2022",
    fuente: "Current Biology",
    url: "https://doi.org/10.1016/j.cub.2022.01.073",
    categoria: "descubrimiento",
    resumen: "Una estudiante, Amelia Penny, vio su mandíbula asomando de una roca en Escocia en 2017. Tiene unos 170 millones de años y sus alas medían más de 2,5 m de punta a punta. Demuestra que los pterosaurios ya eran grandes mucho antes de lo que se creía."
  },
  {
    id: 83,
    titulo: "Un embrión de dinosaurio acurrucado en su huevo como un polluelo",
    wiki: "Oviraptorosauria;Oviraptor",
    fecha: "Diciembre 2021",
    fuente: "iScience",
    url: "https://doi.org/10.1016/j.isci.2021.103516",
    categoria: "descubrimiento",
    resumen: "Lo llaman «Baby Yingliang» y viene del sur de China. El huevo mide unos 17 cm. El pequeño oviraptorosaurio tenía la cabeza metida entre las patas y la espalda curvada, una postura que hoy toman las aves antes de nacer."
  },
  {
    id: 92,
    titulo: "Stegouros, un dinosaurio chileno con un arma única en la cola",
    wiki: "Stegouros",
    fecha: "Diciembre 2021",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-021-04147-1",
    categoria: "descubrimiento",
    resumen: "Medía unos 2 m y vivió al final del Cretácico en el extremo sur de Chile. Siete pares de placas de hueso formaban en su cola una especie de hoja plana, parecida al macuahuitl, el arma de los aztecas. Ningún otro acorazado conocido entonces tenía algo así."
  },
  {
    id: 93,
    titulo: "Huellas humanas de hace más de 21.000 años en Norteamérica",
    wiki: "White Sands footprints;White Sands National Park",
    fecha: "Septiembre 2021",
    fuente: "Science",
    url: "https://doi.org/10.1126/science.abg7586",
    categoria: "ciencia",
    resumen: "Aparecieron en White Sands, en Nuevo México, junto a un antiguo lago. Tienen entre 23.000 y 21.000 años, así que ya había personas en América en plena Edad de Hielo, mucho antes de lo que se pensaba. La fecha provocó un gran debate."
  },
  {
    id: 94,
    titulo: "Shuvuuia, un dinosaurio que cazaba de noche como un búho",
    wiki: "Shuvuuia;Mononykus",
    fecha: "Mayo 2021",
    fuente: "Science",
    url: "https://doi.org/10.1126/science.abe7941",
    categoria: "ciencia",
    resumen: "Los científicos midieron el oído interno y el anillo de huesos de los ojos de muchos dinosaurios. Shuvuuia, un pequeño pariente de Mononykus que vivió en Mongolia, veía muy bien en la oscuridad y oía de forma parecida a una lechuza."
  },
  {
    id: 7,
    titulo: "Cal Orcko: miles de huellas de dinosaurio en una pared de Bolivia",
    wiki: "Cal Orcko;Dinosaur tracks",
    fecha: "Marzo 2021",
    fuente: "Journal of South American Earth Sciences",
    url: "https://doi.org/10.1016/j.jsames.2020.102992",
    categoria: "descubrimiento",
    resumen: "En una pared casi vertical de una cantera de cemento, a las afueras de Sucre, se han contado más de 12.000 huellas del Cretácico, y se calcula que hay unas 14.000. Las dejaron saurópodos, terópodos y anquilosaurios."
  },
  {
    id: 5,
    titulo: "La cola del Spinosaurus servía para nadar, según un estudio",
    wiki: "Spinosaurus",
    fecha: "Mayo 2020",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-020-2190-3",
    categoria: "ciencia",
    resumen: "Una cola fósil de Marruecos, alta y flexible como una aleta, apoya que se impulsaba en el agua. La idea sigue en debate: otros investigadores creen que cazaba desde la orilla, como una garza."
  },
  {
    id: 84,
    titulo: "Elpistostege, el pez que ya tenía dedos dentro de la aleta",
    wiki: "Elpistostege",
    fecha: "Marzo 2020",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-020-2100-8",
    categoria: "descubrimiento",
    resumen: "Un ejemplar entero de 1,57 m, hallado en Miguasha, en Canadá, se estudió por dentro con rayos X. En la aleta había huesos ordenados como los de una mano. Tiene unos 380 millones de años: los dedos empezaron antes que las patas."
  },
  {
    id: 95,
    titulo: "Restos de colesterol demuestran que Dickinsonia era un animal",
    wiki: "Dickinsonia",
    fecha: "Septiembre 2018",
    fuente: "Science",
    url: "https://doi.org/10.1126/science.aat7228",
    categoria: "ciencia",
    resumen: "Durante décadas no se supo si estos seres con forma de alfombra eran animales, hongos u otra cosa. Unos fósiles conservaban restos de grasa casi solo de colesterol, algo propio de los animales. Dickinsonia vivió hace unos 558 millones de años."
  },
  {
    id: 96,
    titulo: "Denny, hija de una neandertal y un denisovano",
    wiki: "Denisova Cave",
    fecha: "Agosto 2018",
    fuente: "Nature",
    url: "https://doi.org/10.1038/s41586-018-0455-x",
    categoria: "ciencia",
    resumen: "Un trocito de hueso de la cueva Denisova, en Siberia, guardaba el ADN de una chica de al menos 13 años que murió hace unos 90.000 años. Su madre era neandertal y su padre, denisovano. Es la primera hija directa conocida de dos grupos humanos distintos."
  },
  {
    id: 24,
    titulo: "Se descubren unas 50 especies nuevas de dinosaurio al año",
    wiki: "Dinosaur",
    fecha: "Junio 2018",
    fuente: "National Geographic",
    url: "https://www.nationalgeographic.com/science/article/why-now-is-the-best-time-ever-for-dinosaur-discoveries",
    categoria: "curiosidad",
    resumen: "Lo contaba el paleontólogo Stephen Brusatte: casi una especie nueva por semana. Lo atribuye a que países como China, Mongolia y Argentina se han abierto a la investigación y tienen muchos paleontólogos jóvenes."
  },
  {
    id: 6,
    titulo: "El Archaeopteryx podía volar batiendo las alas",
    wiki: "Archaeopteryx",
    fecha: "Marzo 2018",
    fuente: "Nature Communications",
    url: "https://doi.org/10.1038/s41467-018-03296-8",
    categoria: "ciencia",
    resumen: "Los huesos de las alas de tres ejemplares, estudiados con rayos X, se parecen a los de aves que aletean en vuelos cortos. Los autores creen que volaba de forma activa, aunque movía las alas de otra manera que las aves actuales."
  },
  {
    id: 4,
    titulo: "Caihong juji, el dinosaurio chino con plumas iridiscentes",
    wiki: "Caihong",
    fecha: "Enero 2018",
    fuente: "Nature Communications",
    url: "https://doi.org/10.1038/s41467-017-02515-y",
    categoria: "descubrimiento",
    resumen: "Este dinosaurio del Jurásico, del tamaño de un cuervo, conserva estructuras interpretadas como melanosomas. Se parecen a las que dan brillo metálico a las plumas de aves actuales como los colibríes."
  },
  {
    id: 3,
    titulo: "Patagotitan mayorum: un gigante que resultó algo más pequeño",
    wiki: "Patagotitan",
    fecha: "Agosto 2017",
    fuente: "Proceedings of the Royal Society B",
    url: "https://doi.org/10.1098/rspb.2017.1219",
    categoria: "descubrimiento",
    resumen: "Al describirlo se le calcularon 37 metros y unas 69 toneladas, y se presentó como el dinosaurio más grande conocido. Estudios posteriores lo rebajan a unos 31 metros y entre 50 y 60 toneladas, un tamaño parecido al del Argentinosaurus."
  },
  {
    id: 97,
    titulo: "Una cola de dinosaurio con plumas, atrapada en ámbar",
    wiki: "Burmese amber;Amber",
    fecha: "Diciembre 2016",
    fuente: "Current Biology",
    url: "https://doi.org/10.1016/j.cub.2016.10.008",
    categoria: "descubrimiento",
    resumen: "Lida Xing encontró la pieza en un mercado de Birmania, donde la vendían como si llevara una planta. Dentro hay ocho vértebras de un dinosaurio muy pequeño, con sus plumas, de hace unos 99 millones de años. La foto es de otro ámbar de la misma región."
  },
  {
    id: 34,
    titulo: "La cola del Carnotaurus lo hacía un gran velocista",
    wiki: "Carnotaurus",
    fecha: "Octubre 2011",
    fuente: "PLOS ONE",
    url: "https://doi.org/10.1371/journal.pone.0025763",
    categoria: "ciencia",
    resumen: "En proporción a su cuerpo, tenía el músculo de la cola que impulsa las patas más grande de todos los terópodos estudiados. Sería bueno en carreras cortas, pero su cola rígida le dificultaba los giros cerrados."
  },
  {
    id: 9,
    titulo: "Un depredador marino gigante en el Ordovícico de Marruecos",
    wiki: "Aegirocassis;Anomalocaris",
    fecha: "Mayo 2011",
    fuente: "Nature",
    url: "https://doi.org/10.1038/nature09920",
    categoria: "descubrimiento",
    resumen: "Los fósiles de Fezouata muestran que los anomalocarídidos, parientes lejanos de los artrópodos, sobrevivieron unos 30 millones de años más de lo que se creía. Algunos ejemplares son mayores que cualquiera de los conocidos del Cámbrico."
  },
  {
    id: 30,
    titulo: "¿Cazaba de noche el Velociraptor? Lo que dicen sus ojos",
    wiki: "Velociraptor",
    fecha: "Mayo 2011",
    fuente: "Science",
    url: "https://doi.org/10.1126/science.1200043",
    categoria: "ciencia",
    resumen: "El estudio de las órbitas y los anillos óseos del ojo en 33 dinosaurios, pterosaurios y parientes sugiere que los depredadores terrestres eran activos de noche, al menos en parte. Otros científicos criticaron el método ese mismo año."
  },
  {
    id: 26,
    titulo: "Un fósil excepcional muestra que los mosasaurios tenían aleta en la cola",
    wiki: "Platecarpus;Mosasaurus",
    fecha: "Agosto 2010",
    fuente: "PLOS ONE",
    url: "https://doi.org/10.1371/journal.pone.0011998",
    categoria: "ciencia",
    resumen: "Un Platecarpus de Kansas con restos de piel y otros tejidos blandos revela un cuerpo hidrodinámico y una aleta caudal en forma de media luna. Nadaban mejor de lo que se pensaba."
  },
  {
    id: 28,
    titulo: "¿Eran Triceratops y Torosaurus el mismo dinosaurio?",
    wiki: "Torosaurus;Triceratops",
    fecha: "Julio 2010",
    fuente: "Journal of Vertebrate Paleontology",
    url: "https://doi.org/10.1080/02724634.2010.483632",
    categoria: "ciencia",
    resumen: "Un estudio propuso que el Torosaurus era en realidad un Triceratops ya maduro, porque su cráneo cambiaba con la edad. En 2012 otro trabajo comparó los cráneos y concluyó que son dinosaurios distintos."
  },
  {
    id: 14,
    titulo: "¿Llevaban los saurópodos el cuello en alto? Un estudio propuso que no",
    wiki: "Apatosaurus",
    fecha: "Abril 1999",
    fuente: "Science",
    url: "https://doi.org/10.1126/science.284.5415.798",
    categoria: "curiosidad",
    resumen: "Reconstrucciones digitales de Diplodocus y Apatosaurus indican que tenían el cuello casi recto y la cabeza cerca del suelo, así que comerían plantas bajas. Otros investigadores no están de acuerdo y el debate sigue abierto."
  }
];

// ============================================
// YACIMIENTOS
// ============================================

const YACIMIENTOS = [
  {
    id: 1,
    nombre: "Formación Hell Creek",
    wiki: "Hell Creek Formation",
    pais: "Montana, EE. UU.",
    era: "Cretácico",
    color: "#3aaa30",
    lat: 47.3, lng: -106.5,
    emoji: "🦖",
    desc: "Uno de los yacimientos más famosos del mundo. Datado en 66–68 Ma, conserva la fauna del final del Cretácico justo antes del impacto del asteroide.",
    hallazgos: [
      { e: "🦖", t: "Tyrannosaurus rex: varios ejemplares muy completos" },
      { e: "🦕", t: "Triceratops horridus: cráneos y esqueletos" },
      { e: "🦕", t: "Edmontosaurus: hadrosaurio gigante" },
      { e: "🦴", t: "Ankylosaurus magniventris" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Hell_Creek",
    linkText: "Wikipedia"
  },
  {
    id: 2,
    nombre: "Calizas de Solnhofen",
    wiki: "Solnhofen Limestone",
    pais: "Baviera, Alemania",
    era: "Jurásico",
    color: "#2a9a40",
    lat: 48.9, lng: 11.0,
    emoji: "🐦",
    desc: "Calizas de aguas poco profundas del Jurásico tardío (~150 Ma). Se conservan tan bien que se ven impresiones de plumas y tejidos blandos.",
    hallazgos: [
      { e: "🐦", t: "Archaeopteryx lithographica: uno de los fósiles más famosos del mundo" },
      { e: "🦅", t: "Rhamphorhynchus: pterosaurio de cola larga" },
      { e: "🐟", t: "Peces y medusas conservados con todo detalle" },
      { e: "🦎", t: "Compsognathus longipes: dinosaurio pequeño" }
    ],
    link: "https://es.wikipedia.org/wiki/Caliza_de_Solnhofen",
    linkText: "Wikipedia"
  },
  {
    id: 3,
    nombre: "Burgess Shale",
    wiki: "Burgess Shale",
    pais: "Columbia Británica, Canadá",
    era: "Paleozoico",
    color: "#c8a030",
    lat: 51.4, lng: -116.5,
    emoji: "🦐",
    desc: "Patrimonio Mundial de la UNESCO. Pizarras del Cámbrico medio (~508 Ma) que conservan los tejidos blandos. Es una de las mejores ventanas a la explosión cámbrica.",
    hallazgos: [
      { e: "🦑", t: "Anomalocaris: gran depredador del Cámbrico" },
      { e: "🐌", t: "Hallucigenia: animal con espinas en la espalda" },
      { e: "👁️", t: "Opabinia: cinco ojos y una trompa con pinza" },
      { e: "🦀", t: "Marrella splendens: el fósil más abundante del sitio" }
    ],
    link: "https://burgess-shale.rom.on.ca/",
    linkText: "Royal Ontario Museum"
  },
  {
    id: 4,
    nombre: "Desierto del Gobi: Acantilados Llameantes",
    wiki: "Flaming Cliffs",
    pais: "Ömnögovi, Mongolia",
    era: "Cretácico",
    color: "#3aaa30",
    lat: 44.1, lng: 103.73,
    emoji: "🥚",
    desc: "Los mongoles lo llaman Bayanzag. En 1923, el equipo de Roy Chapman Andrews encontró aquí los primeros nidos reconocidos como de dinosaurio. Sus rocas tienen unos 75 millones de años.",
    hallazgos: [
      { e: "🥚", t: "Primeros nidos reconocidos como de dinosaurio" },
      { e: "🦖", t: "Velociraptor mongoliensis: el primer ejemplar" },
      { e: "🦕", t: "Protoceratops: pequeño ceratopsio muy abundante" },
      { e: "🦴", t: "Oviraptor philoceratops" }
    ],
    link: "https://es.wikipedia.org/wiki/Acantilados_Llameantes",
    linkText: "Wikipedia"
  },
  {
    id: 5,
    nombre: "Liaoning (Biota de Jehol)",
    wiki: "Yixian Formation",
    pais: "Liaoning, China",
    era: "Cretácico",
    color: "#3aaa30",
    lat: 41.5, lng: 120.8,
    emoji: "🐦",
    desc: "Yacimientos del Cretácico inferior (~130–120 Ma) donde las plumas se conservaron muy bien. Cambiaron lo que se sabía del paso de los dinosaurios a las aves.",
    hallazgos: [
      { e: "🐦", t: "Microraptor gui: dinosaurio con cuatro alas emplumadas" },
      { e: "🦖", t: "Sinosauropteryx: el primer dinosaurio no aviano en el que se vieron plumas" },
      { e: "🌸", t: "Archaefructus: una de las primeras plantas con flores" },
      { e: "🦎", t: "Psittacosaurus: pariente antiguo de Triceratops" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_de_Yixian",
    linkText: "Wikipedia"
  },
  {
    id: 6,
    nombre: "Formación Morrison",
    wiki: "Morrison Formation",
    pais: "Wyoming/Colorado, EE. UU.",
    era: "Jurásico",
    color: "#2a9a40",
    lat: 41.8, lng: -108.5,
    emoji: "🦕",
    desc: "Las rocas jurásicas con más dinosaurios de Norteamérica: tienen unos 150 Ma y se extienden por 13 estados. Aquí se libró gran parte de la «Guerra de los Huesos» entre Cope y Marsh en el siglo XIX.",
    hallazgos: [
      { e: "🦕", t: "Diplodocus: saurópodo de unos 25 m" },
      { e: "🦕", t: "Brachiosaurus altithorax: saurópodo de patas delanteras muy altas" },
      { e: "🦖", t: "Allosaurus fragilis: el gran carnívoro más común de la zona" },
      { e: "🦕", t: "Stegosaurus stenops" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Morrison",
    linkText: "Wikipedia"
  },
  {
    id: 7,
    nombre: "Tendaguru",
    wiki: "Tendaguru Formation",
    pais: "Lindi, Tanzania",
    era: "Jurásico",
    color: "#2a9a40",
    lat: -9.7, lng: 39.2,
    emoji: "🦕",
    desc: "El yacimiento jurásico más importante de África. Expediciones alemanas (1909–1913) extrajeron 225 toneladas de fósiles. El Giraffatitan del Museo de Berlín proviene de aquí.",
    hallazgos: [
      { e: "🦕", t: "Giraffatitan brancai: esqueleto completo en el Museum für Naturkunde" },
      { e: "🦕", t: "Dicraeosaurus hansemanni: saurópodo con espinas" },
      { e: "🦖", t: "Elaphrosaurus bambergi: terópodo esbelto" },
      { e: "🦴", t: "Kentrosaurus aethiopicus: estegosáurido africano" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Tendaguru",
    linkText: "Wikipedia"
  },
  {
    id: 8,
    nombre: "Ischigualasto (Valle de la Luna)",
    wiki: "Ischigualasto Provincial Park",
    pais: "San Juan, Argentina",
    era: "Triásico",
    color: "#c85030",
    lat: -30.1, lng: -67.9,
    emoji: "🦖",
    desc: "Patrimonio Mundial de la UNESCO. Formación del Triásico tardío (~231 Ma) con algunos de los dinosaurios más primitivos conocidos.",
    hallazgos: [
      { e: "🦖", t: "Eoraptor lunensis: uno de los primeros dinosaurios conocidos" },
      { e: "🦖", t: "Herrerasaurus ischigualastensis: dinosaurio carnívoro primitivo" },
      { e: "🦎", t: "Eodromaeus murphi: pequeño terópodo" },
      { e: "🦴", t: "Pisanosaurus mertii: posible ornitisquio primitivo" }
    ],
    link: "https://whc.unesco.org/en/list/966",
    linkText: "UNESCO"
  },
  {
    id: 9,
    nombre: "Messel",
    wiki: "Messel Pit",
    pais: "Hesse, Alemania",
    era: "Cenozoico",
    color: "#5a8aaa",
    lat: 49.9, lng: 8.75,
    emoji: "🐴",
    desc: "Patrimonio Mundial de la UNESCO. Antiguo lago volcánico del Eoceno (~47 Ma) donde los animales se conservan con piel, pelo y hasta la comida en el estómago.",
    hallazgos: [
      { e: "🐴", t: "Propalaeotherium: caballo primitivo del tamaño de un zorro" },
      { e: "🐍", t: "Eoconstrictor: serpiente que detectaba el calor" },
      { e: "🦅", t: "Gastornis: ave gigante, probablemente herbívora" },
      { e: "🦎", t: "Darwinius masillae: primate primitivo, apodado «Ida»" }
    ],
    link: "https://whc.unesco.org/en/list/720",
    linkText: "UNESCO"
  },
  {
    id: 10,
    nombre: "Colinas de Ediacara",
    wiki: "Ediacara Hills",
    pais: "Australia del Sur, Australia",
    era: "Precámbrico",
    color: "#9a78c0",
    lat: -30.82, lng: 138.14,
    emoji: "🫧",
    desc: "El lugar que dio nombre al período Ediacárico (~550 Ma). Aquí se encontraron algunos de los primeros seres vivos grandes y complejos que se conocen, la biota de Ediacara.",
    hallazgos: [
      { e: "🫧", t: "Dickinsonia costata: organismo enigmático de más de 1 m" },
      { e: "🫧", t: "Charniodiscus: organismo similar a una hoja" },
      { e: "🫧", t: "Spriggina floundersi: posible pariente de los artrópodos" },
      { e: "🫧", t: "Tribrachidium: organismo con simetría triple" }
    ],
    link: "https://es.wikipedia.org/wiki/Yacimiento_de_Ediacara",
    linkText: "Wikipedia"
  },
  {
    id: 11,
    nombre: "La Brea Tar Pits",
    wiki: "La Brea Tar Pits",
    pais: "California, EE. UU.",
    era: "Cenozoico",
    color: "#5a8aaa",
    lat: 34.06, lng: -118.36,
    emoji: "🐆",
    desc: "Pozos de asfalto del Pleistoceno (10.000–50.000 años) en pleno Los Ángeles. Se han sacado más de 3,5 millones de fósiles, entre ellos una enorme colección de grandes mamíferos.",
    hallazgos: [
      { e: "🐆", t: "Smilodon fatalis: miles de ejemplares de este dientes de sable" },
      { e: "🦁", t: "Panthera atrox: león americano extinto" },
      { e: "🦣", t: "Mammuthus columbi: mamut colombino" },
      { e: "🦅", t: "Teratornis merriami: ave voladora de 3,5 m de envergadura" }
    ],
    link: "https://tarpits.org",
    linkText: "La Brea Tar Pits"
  },
  {
    id: 12,
    nombre: "Dinosaur Provincial Park",
    wiki: "Dinosaur Provincial Park",
    pais: "Alberta, Canadá",
    era: "Cretácico",
    color: "#3aaa30",
    lat: 50.75, lng: -111.5,
    emoji: "🦕",
    desc: "Patrimonio Mundial de la UNESCO. Uno de los lugares con más fósiles del Cretácico tardío (~75 Ma): se han identificado más de 40 especies de dinosaurios.",
    hallazgos: [
      { e: "🦕", t: "Centrosaurus apertus: ceratopsio que vivía en manadas" },
      { e: "🦖", t: "Gorgosaurus libratus: tiranosáurido" },
      { e: "🦴", t: "Corythosaurus casuarius: hadrosáurido con cresta" },
      { e: "🦕", t: "Styracosaurus albertensis" }
    ],
    link: "https://whc.unesco.org/en/list/71",
    linkText: "UNESCO"
  },
  {
    id: 13,
    nombre: "Chengjiang Biota",
    wiki: "Chengjiang biota",
    pais: "Yunnan, China",
    era: "Paleozoico",
    color: "#c8a030",
    lat: 24.7, lng: 102.9,
    emoji: "🦑",
    desc: "Patrimonio Mundial de la UNESCO. Rocas del Cámbrico temprano (~518 Ma), unos 10 millones de años más antiguas que Burgess Shale. Enseñan los comienzos de la variedad animal.",
    hallazgos: [
      { e: "🐟", t: "Myllokunmingia: uno de los peces más antiguos" },
      { e: "🦑", t: "Amplectobelua: pariente de Anomalocaris" },
      { e: "👁️", t: "Fuxianhuia: artrópodo primitivo que conserva restos del cerebro" },
      { e: "🦴", t: "Haikouichthys: uno de los vertebrados más antiguos que se conocen" }
    ],
    link: "https://whc.unesco.org/en/list/1388",
    linkText: "UNESCO"
  },
  {
    id: 14,
    nombre: "Acantilados de Joggins",
    wiki: "Joggins Fossil Cliffs",
    pais: "Nova Scotia, Canadá",
    era: "Paleozoico",
    color: "#c8a030",
    lat: 45.7, lng: -64.4,
    emoji: "🌳",
    desc: "Patrimonio Mundial de la UNESCO. Acantilados del Carbonífero (~310 Ma), con troncos fósiles todavía de pie. El geólogo Charles Lyell los puso como el mejor ejemplo del mundo de rocas de esta época, y Darwin los citó en «El origen de las especies».",
    hallazgos: [
      { e: "🌳", t: "Lepidodendron: troncos conservados en posición vertical" },
      { e: "🦎", t: "Hylonomus lyelli: uno de los reptiles más antiguos conocidos" },
      { e: "🦟", t: "Arthropleura: rastros de un milpiés gigante" },
      { e: "🌿", t: "Un bosque del Carbonífero en su sitio original" }
    ],
    link: "https://whc.unesco.org/en/list/1285",
    linkText: "UNESCO"
  },
  {
    id: 15,
    nombre: "Patagonia: Neuquén",
    wiki: "Argentinosaurus;Neuquén Province",
    pais: "Neuquén, Argentina",
    era: "Cretácico",
    color: "#3aaa30",
    lat: -38.5, lng: -68.0,
    emoji: "🦕",
    desc: "Una de las regiones del mundo con más saurópodos gigantes. Aquí aparecieron algunos de los mayores animales que han caminado sobre la Tierra.",
    hallazgos: [
      { e: "🦕", t: "Argentinosaurus huinculensis: uno de los mayores animales terrestres" },
      { e: "🦖", t: "Giganotosaurus carolinii: uno de los mayores carnívoros terrestres" },
      { e: "🦕", t: "Neuquensaurus: titanosaurio acorazado" },
      { e: "🥚", t: "Auca Mahuevo: miles de huevos de saurópodo, algunos con embriones" }
    ],
    link: "https://es.wikipedia.org/wiki/Grupo_Neuqu%C3%A9n",
    linkText: "Wikipedia"
  },
  {
    id: 16,
    nombre: "Garganta de Olduvai",
    wiki: "Olduvai Gorge",
    pais: "Arusha, Tanzania",
    era: "Cenozoico",
    color: "#5a8aaa",
    lat: -2.99, lng: 35.35,
    emoji: "🧑",
    desc: "Los Leakey descubrieron aquí fósiles de homininos de unos 1,8 Ma que cambiaron lo que se sabía de la evolución humana.",
    hallazgos: [
      { e: "🧑", t: "Homo habilis: una de las primeras especies del género Homo" },
      { e: "🦴", t: "Paranthropus boisei: pariente nuestro de mandíbula y muelas enormes" },
      { e: "🪨", t: "Herramientas de piedra de 1,8 Ma" },
      { e: "🧑", t: "Homo erectus: varios ejemplares" }
    ],
    link: "https://es.wikipedia.org/wiki/Garganta_de_Olduvai",
    linkText: "Wikipedia"
  },
  {
    id: 17,
    nombre: "Ghost Ranch",
    wiki: "Ghost Ranch",
    pais: "Nuevo México, EE. UU.",
    era: "Triásico",
    color: "#c85030",
    lat: 36.32, lng: -106.48,
    emoji: "🦖",
    desc: "Formación Chinle del Triásico tardío (~210 Ma). En 1947 se descubrió una enorme acumulación de esqueletos de Coelophysis.",
    hallazgos: [
      { e: "🦖", t: "Coelophysis bauri: quizá más de mil individuos en un solo depósito" },
      { e: "🦎", t: "Hesperosuchus agilis: cocodrilomorfo primitivo" },
      { e: "🦴", t: "Chindesaurus bryansmalli: dinosaurio primitivo" },
      { e: "🌿", t: "Plantas del Triásico tardío" }
    ],
    link: "https://es.wikipedia.org/wiki/Ghost_Ranch",
    linkText: "Wikipedia"
  },
  {
    id: 18,
    nombre: "Riversleigh",
    wiki: "Riversleigh World Heritage Area",
    pais: "Queensland, Australia",
    era: "Cenozoico",
    color: "#5a8aaa",
    lat: -19.1, lng: 138.7,
    emoji: "🦘",
    desc: "Patrimonio Mundial de la UNESCO. Fósiles de los últimos 25 millones de años, que cuentan la evolución de los marsupiales australianos.",
    hallazgos: [
      { e: "🦘", t: "Ekaltadeta: canguro que comía carne" },
      { e: "🦁", t: "Wakaleo: león marsupial del tamaño de un perro" },
      { e: "🦆", t: "Obdurodon dicksoni: ornitorrinco con dientes" },
      { e: "🦆", t: "Barawertornis: ave no voladora del tamaño de un casuario" }
    ],
    link: "https://whc.unesco.org/en/list/586",
    linkText: "UNESCO"
  },
  {
    id: 19,
    nombre: "Lyme Regis",
    wiki: "Lyme Regis",
    pais: "Dorset, Reino Unido",
    era: "Jurásico",
    color: "#2a9a40",
    lat: 50.7252,
    lng: -2.9366,
    emoji: "🦕",
    desc: "Forma parte de la Costa Jurásica, Patrimonio Mundial de la UNESCO. Sus acantilados guardan reptiles marinos del Jurásico temprano (~195 Ma), y aquí hizo sus descubrimientos Mary Anning en el siglo XIX.",
    hallazgos: [
      { e: "🦎", t: "Ichthyosaurus: esqueletos completos" },
      { e: "🦴", t: "Plesiosaurus: reptiles marinos del Jurásico" },
      { e: "🦕", t: "Scelidosaurus: dinosaurio temprano" },
      { e: "🐚", t: "Ammonites: fósiles marinos abundantes" }
    ],
    link: "https://es.wikipedia.org/wiki/Lyme_Regis",
    linkText: "Wikipedia"
  },
  {
    id: 24,
    nombre: "Formación Bahariya",
    wiki: "Bahariya Oasis;Spinosaurus",
    pais: "Oasis de Bahariya, Egipto",
    era: "Cretácico",
    color: "#3aaa30",
    lat: 28.3, lng: 28.8,
    emoji: "🦖",
    desc: "Formación del Cretácico medio (~95 Ma) en el desierto del Sáhara. Aquí aparecieron en 1912 los primeros restos de Spinosaurus, que estudió Ernst Stromer y se destruyeron en la Segunda Guerra Mundial.",
    hallazgos: [
      { e: "🦖", t: "Spinosaurus aegyptiacus: se descubrió aquí" },
      { e: "🦖", t: "Tameryraptor: gran carnívoro que se confundió con Carcharodontosaurus" },
      { e: "🦕", t: "Paralititan stromeri: saurópodo gigante" },
      { e: "🐊", t: "Stomatosuchus inermis: pariente de los cocodrilos, de unos 10 m" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Baharija",
    linkText: "Wikipedia"
  },
  {
    id: 20,
    nombre: "Formación Nemegt",
    wiki: "Nemegt Formation;Tarbosaurus",
    pais: "Ömnögovi, Mongolia",
    era: "Cretácico",
    color: "#3aaa30",
    lat: 43.5, lng: 100.8,
    emoji: "🦖",
    desc: "Formación del Cretácico tardío (~72–66 Ma) en el Gobi. Es una de las más ricas de Asia, con depredadores gigantes y enormes herbívoros.",
    hallazgos: [
      { e: "🦖", t: "Tarbosaurus bataar: el T. rex asiático" },
      { e: "🦕", t: "Therizinosaurus cheloniformis: garras de más de 50 cm" },
      { e: "🦕", t: "Nemegtosaurus mongoliensis: saurópodo conocido por su cráneo" },
      { e: "🦆", t: "Deinocheirus mirificus: brazos de 2,4 m" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Nemegt",
    linkText: "Wikipedia"
  },
  {
    id: 21,
    nombre: "Dashanpu (Zigong)",
    wiki: "Shaximiao Formation;Shunosaurus",
    pais: "Sichuan, China",
    era: "Jurásico",
    color: "#2a9a40",
    lat: 29.3, lng: 104.7,
    emoji: "🦕",
    desc: "Yacimiento jurásico de Zigong, uno de los más ricos de Asia, con miles de huesos en una sola cantera. Su edad se discute: entre unos 170 y 159 Ma. Hoy hay un museo construido encima.",
    hallazgos: [
      { e: "🦕", t: "Shunosaurus lii: saurópodo con maza en la cola" },
      { e: "🦕", t: "Omeisaurus tianfuensis: saurópodo de cuello larguísimo" },
      { e: "🦕", t: "Huayangosaurus taibaii: uno de los primeros estegosaurios" },
      { e: "🦖", t: "Gasosaurus constructus: hallado por una empresa de gas" },
      { e: "🐟", t: "Peces y tortugas jurásicas preservados" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Dashanpu",
    linkText: "Wikipedia"
  },
  {
    id: 22,
    nombre: "Dinosaur Ridge",
    wiki: "Dinosaur Ridge",
    pais: "Colorado, EE. UU.",
    era: "Cretácico",
    color: "#3aaa30",
    lat: 39.7, lng: -105.2,
    emoji: "🦶",
    desc: "Cresta rocosa cerca de Denver. En un lado hay huellas del Cretácico (~100 Ma) y en el otro, huesos del Jurásico (~150 Ma), todo visible a simple vista.",
    hallazgos: [
      { e: "🦶", t: "Más de 300 huellas, casi todas de parientes de Iguanodon" },
      { e: "🦕", t: "Pisadas de saurópodos vistas de perfil en la roca" },
      { e: "🦖", t: "Huellas de terópodos y de cocodrilos" },
      { e: "🦴", t: "Los primeros huesos de Stegosaurus, hallados cerca en 1877" }
    ],
    link: "https://en.wikipedia.org/wiki/Dinosaur_Ridge",
    linkText: "Wikipedia (en inglés)"
  },
  {
    id: 23,
    nombre: "Cuenca del Karoo",
    wiki: "Karoo Supergroup;Lystrosaurus",
    pais: "Cabo Occidental, Sudáfrica",
    era: "Paleozoico",
    color: "#c8a030",
    lat: -32.5, lng: 22.0,
    emoji: "🦎",
    desc: "Cuenca sedimentaria del Pérmico y el Triásico (~260–240 Ma). Registra la mayor extinción de la historia y la recuperación posterior. Tiene una colección excepcional de sinápsidos, los parientes antiguos de los mamíferos.",
    hallazgos: [
      { e: "🦎", t: "Lystrosaurus: sobrevivió a la gran extinción" },
      { e: "🦎", t: "Gorgonops: depredador de largos colmillos" },
      { e: "🦎", t: "Dicynodon: herbívoro dominante del Pérmico" },
      { e: "🦴", t: "Rocas de antes y después de la gran extinción" }
    ],
    link: "https://es.wikipedia.org/wiki/Supergrupo_Karoo",
    linkText: "Wikipedia"
  },
{
  "id": 25,
  "nombre": "Dinosaur National Monument",
  "pais": "Utah y Colorado, EE. UU.",
  "era": "Jurásico",
  "color": "#2a9a40",
  "lat": 40.44,
  "lng": -109.3,
  "emoji": "🦕",
  "wiki": "Dinosaur National Monument",
  "desc": "Monumento nacional con la Pared de Fósiles de la cantera Carnegie: más de 1.500 huesos de dinosaurios del Jurásico tardío (~150 Ma) que se ven todavía incrustados en la roca.",
  "hallazgos": [
    {
      "e": "🦕",
      "t": "Apatosaurus louisae: esqueleto casi completo hallado en 1909"
    },
    {
      "e": "🦕",
      "t": "Diplodocus y Camarasaurus"
    },
    {
      "e": "🦖",
      "t": "Allosaurus fragilis"
    },
    {
      "e": "🦕",
      "t": "Stegosaurus"
    }
  ],
  "link": "https://es.wikipedia.org/wiki/Monumento_nacional_Dinosaurio",
  "linkText": "Wikipedia"
},
{
  "id": 26,
  "nombre": "Cleveland-Lloyd Dinosaur Quarry",
  "pais": "Utah, EE. UU.",
  "era": "Jurásico",
  "color": "#2a9a40",
  "lat": 39.32,
  "lng": -110.68,
  "emoji": "🦖",
  "wiki": "Cleveland-Lloyd Dinosaur Quarry",
  "desc": "Cantera jurásica (~147 Ma) con la mayor concentración conocida de huesos de Allosaurus: restos de al menos 46 individuos, además de otros dinosaurios en menor número.",
  "hallazgos": [
    {
      "e": "🦖",
      "t": "Allosaurus fragilis: al menos 46 individuos"
    },
    {
      "e": "🦖",
      "t": "Ceratosaurus nasicornis"
    },
    {
      "e": "🦕",
      "t": "Stegosaurus y Camarasaurus"
    }
  ],
  "link": "https://en.wikipedia.org/wiki/Cleveland-Lloyd_Dinosaur_Quarry",
  "linkText": "Wikipedia (en inglés)"
},
{
  "id": 27,
  "nombre": "Las Hoyas",
  "pais": "Cuenca, España",
  "era": "Cretácico",
  "color": "#3aaa30",
  "lat": 40.0,
  "lng": -1.9,
  "emoji": "🐦",
  "wiki": "Las Hoyas",
  "desc": "Antiguo humedal del Cretácico temprano (~125 Ma) con una preservación excepcional: plumas, tejidos blandos y miles de plantas, peces e insectos. Es uno de los yacimientos más importantes de Europa.",
  "hallazgos": [
    {
      "e": "🐦",
      "t": "Iberomesornis romerali: ave primitiva"
    },
    {
      "e": "🦖",
      "t": "Concavenator corcovatus: terópodo con una joroba"
    },
    {
      "e": "🦖",
      "t": "Pelecanimimus polyodon: dinosaurio con unos 220 dientes"
    },
    {
      "e": "🐦",
      "t": "Eoalulavis hoyasi: ave con álula"
    }
  ],
  "link": "https://en.wikipedia.org/wiki/Las_Hoyas",
  "linkText": "Wikipedia (en inglés)"
},
{
  "id": 28,
  "nombre": "Riodeva",
  "pais": "Teruel, España",
  "era": "Jurásico",
  "color": "#2a9a40",
  "lat": 40.2,
  "lng": -1.2,
  "emoji": "🦕",
  "wiki": "Riodeva;Turiasaurus",
  "desc": "Yacimiento del Jurásico tardío (~150 Ma) en Teruel, famoso por el Turiasaurus riodevensis, uno de los mayores dinosaurios de Europa. Forma parte de la oferta paleontológica de Dinópolis.",
  "hallazgos": [
    {
      "e": "🦕",
      "t": "Turiasaurus riodevensis: saurópodo gigante"
    },
    {
      "e": "🦴",
      "t": "Huesos de otros saurópodos y de terópodos"
    }
  ],
  "link": "https://es.wikipedia.org/wiki/Turiasaurus_riodevensis",
  "linkText": "Wikipedia"
},
{
  "id": 29,
  "nombre": "Lo Hueco",
  "pais": "Cuenca, España",
  "era": "Cretácico",
  "color": "#3aaa30",
  "lat": 40.07,
  "lng": -2.2,
  "emoji": "🦕",
  "wiki": "Lohuecotitan;Titanosauria",
  "desc": "Yacimiento del Cretácico tardío (~70 Ma) descubierto en 2007 durante las obras del tren de alta velocidad, cerca de Fuentes. Ha dado miles de huesos de titanosaurios y de otros animales.",
  "hallazgos": [
    {
      "e": "🦕",
      "t": "Lohuecotitan pandafilandi: titanosaurio"
    },
    {
      "e": "🐊",
      "t": "Cocodrilos y tortugas del Cretácico tardío"
    },
    {
      "e": "🦴",
      "t": "Miles de huesos de saurópodos"
    }
  ],
  "link": "https://es.wikipedia.org/wiki/Lohuecotitan_pandafilandi",
  "linkText": "Wikipedia"
},
{
  "id": 30,
  "nombre": "Atapuerca",
  "pais": "Burgos, España",
  "era": "Cenozoico",
  "color": "#5a8aaa",
  "lat": 42.35,
  "lng": -3.52,
  "emoji": "🧑",
  "wiki": "Archaeological site of Atapuerca",
  "desc": "Sierra con cuevas y simas que guarda la mayor colección de fósiles humanos de Europa; es Patrimonio de la Humanidad desde 2000.",
  "hallazgos": [
    {
      "e": "🧑",
      "t": "Homo antecessor: unos 850.000 años, en la Gran Dolina"
    },
    {
      "e": "🦴",
      "t": "Sima de los Huesos: más de 6.000 fósiles de al menos 28 individuos, de unos 430.000 años"
    },
    {
      "e": "🪨",
      "t": "Herramientas de piedra y restos de fauna"
    }
  ],
  "link": "https://es.wikipedia.org/wiki/Sierra_de_Atapuerca",
  "linkText": "Wikipedia"
},
{
  "id": 31,
  "nombre": "Isla de Hațeg",
  "pais": "Transilvania, Rumanía",
  "era": "Cretácico",
  "color": "#3aaa30",
  "lat": 45.6,
  "lng": 23.1,
  "emoji": "🦕",
  "wiki": "Hațeg Island;Magyarosaurus",
  "desc": "Isla del Cretácico tardío (~70 Ma) donde vivían dinosaurios enanos por el aislamiento insular. El barón Franz Nopcsa los estudió desde 1895.",
  "hallazgos": [
    {
      "e": "🦕",
      "t": "Magyarosaurus dacus: saurópodo enano de 6 m"
    },
    {
      "e": "🦖",
      "t": "Balaur bondoc: terópodo robusto cercano a las aves"
    },
    {
      "e": "🦅",
      "t": "Hatzegopteryx: pterosaurio gigante de ~10 m de envergadura"
    }
  ],
  "link": "https://es.wikipedia.org/wiki/Isla_de_Ha%C8%9Beg",
  "linkText": "Wikipedia"
},
{
  "id": 32,
  "nombre": "Bernissart",
  "pais": "Hainaut, Bélgica",
  "era": "Cretácico",
  "color": "#3aaa30",
  "lat": 50.48,
  "lng": 3.65,
  "emoji": "🦕",
  "wiki": "Bernissart",
  "desc": "En 1878 unos mineros de carbón toparon, a más de 300 m de profundidad, con esqueletos de Iguanodon. Se recuperaron decenas de ejemplares, de los primeros esqueletos de dinosaurio montados enteros, hoy en Bruselas.",
  "hallazgos": [
    {
      "e": "🦕",
      "t": "Iguanodon bernissartensis: decenas de individuos"
    },
    {
      "e": "🐊",
      "t": "Cocodrilos, peces y plantas del Cretácico temprano"
    }
  ],
  "link": "https://es.wikipedia.org/wiki/Bernissart",
  "linkText": "Wikipedia"
},
{
  "id": 33,
  "nombre": "Isla de Wight",
  "pais": "Inglaterra, Reino Unido",
  "era": "Cretácico",
  "color": "#3aaa30",
  "lat": 50.65,
  "lng": -1.35,
  "emoji": "🦖",
  "wiki": "Wessex Formation;Isle of Wight",
  "desc": "Costa del Cretácico temprano (~125 Ma), uno de los mejores lugares de Europa para encontrar dinosaurios y sus huellas.",
  "hallazgos": [
    {
      "e": "🦖",
      "t": "Neovenator salerii"
    },
    {
      "e": "🦕",
      "t": "Iguanodon y Hypsilophodon"
    },
    {
      "e": "🦕",
      "t": "Polacanthus: dinosaurio acorazado"
    },
    {
      "e": "🦶",
      "t": "Huellas de dinosaurio en la playa"
    }
  ],
  "link": "https://es.wikipedia.org/wiki/Formaci%C3%B3n_de_Wessex",
  "linkText": "Wikipedia"
},
{
  "id": 34,
  "nombre": "Mistaken Point",
  "pais": "Terranova, Canadá",
  "era": "Precámbrico",
  "color": "#9a78c0",
  "lat": 46.63,
  "lng": -53.17,
  "emoji": "🫧",
  "wiki": "Mistaken Point",
  "desc": "Costa con algunos de los seres vivos grandes más antiguos que se conocen (~565 Ma), enterrados por cenizas volcánicas. Patrimonio Mundial desde 2016.",
  "hallazgos": [
    {
      "e": "🫧",
      "t": "Charnia: organismo en forma de hoja"
    },
    {
      "e": "🫧",
      "t": "Fractofusus: organismo en forma de huso"
    }
  ],
  "link": "https://es.wikipedia.org/wiki/Reserva_ecol%C3%B3gica_de_Mistaken_Point",
  "linkText": "Wikipedia"
},
{
  "id": 35,
  "nombre": "Sterkfontein",
  "pais": "Gauteng, Sudáfrica",
  "era": "Cenozoico",
  "color": "#5a8aaa",
  "lat": -26.02,
  "lng": 27.74,
  "emoji": "🧑",
  "wiki": "Sterkfontein",
  "desc": "Cuevas de la «Cuna de la Humanidad» (Patrimonio Mundial). Aquí se halló en 1947 «Mrs. Ples» y, años después, «Little Foot», un esqueleto casi completo de unos 3,7 millones de años.",
  "hallazgos": [
    {
      "e": "🧑",
      "t": "Mrs. Ples: Australopithecus africanus, 1947"
    },
    {
      "e": "🧑",
      "t": "Little Foot: esqueleto casi completo de ~3,7 Ma"
    },
    {
      "e": "🪨",
      "t": "Herramientas de piedra antiguas"
    }
  ],
  "link": "https://es.wikipedia.org/wiki/Sterkfontein",
  "linkText": "Wikipedia"
},
{
  "id": 36,
  "nombre": "Hadar",
  "pais": "Región Afar, Etiopía",
  "era": "Cenozoico",
  "color": "#5a8aaa",
  "lat": 11.1,
  "lng": 40.6,
  "emoji": "🧑",
  "wiki": "Lucy (Australopithecus)",
  "desc": "Aquí, el 24 de noviembre de 1974, Donald Johanson y Tom Gray hallaron a «Lucy», un esqueleto parcial de Australopithecus afarensis de unos 3,2 millones de años.",
  "hallazgos": [
    {
      "e": "🧑",
      "t": "Lucy (AL 288-1): Australopithecus afarensis"
    },
    {
      "e": "🦴",
      "t": "La «Primera Familia» (AL 333), 1975"
    }
  ],
  "link": "https://es.wikipedia.org/wiki/Hadar_(Etiop%C3%ADa)",
  "linkText": "Wikipedia"
},
{
  "id": 37,
  "nombre": "Fossil Butte",
  "pais": "Wyoming, EE. UU.",
  "era": "Cenozoico",
  "color": "#5a8aaa",
  "lat": 41.85,
  "lng": -110.77,
  "emoji": "🐟",
  "wiki": "Fossil Butte National Monument",
  "desc": "Sedimentos de un lago subtropical del Eoceno (~52 Ma) que conservaron peces y otros animales con todo detalle.",
  "hallazgos": [
    {
      "e": "🐟",
      "t": "Knightia: el pez fósil más abundante"
    },
    {
      "e": "🐟",
      "t": "Diplomystus"
    },
    {
      "e": "🐢",
      "t": "Tortugas y cocodrilos"
    },
    {
      "e": "🦟",
      "t": "Insectos, plantas y un murciélago primitivo"
    }
  ],
  "link": "https://en.wikipedia.org/wiki/Fossil_Butte_National_Monument",
  "linkText": "Wikipedia (en inglés)"
},
{
  "id": 38,
  "nombre": "Dinosaur Cove",
  "pais": "Victoria, Australia",
  "era": "Cretácico",
  "color": "#3aaa30",
  "lat": -38.76,
  "lng": 143.4,
  "emoji": "🦕",
  "wiki": "Dinosaur Cove",
  "desc": "Costa del Cretácico temprano (~106 Ma). Entonces Australia estaba cerca del Polo Sur, así que sus dinosaurios soportaban meses de oscuridad invernal.",
  "hallazgos": [
    {
      "e": "🦕",
      "t": "Leaellynasaura amicagraphica"
    },
    {
      "e": "🦕",
      "t": "Timimus hermani"
    },
    {
      "e": "🦕",
      "t": "Atlascopcosaurus loadsi"
    }
  ],
  "link": "https://en.wikipedia.org/wiki/Dinosaur_Cove",
  "linkText": "Wikipedia (en inglés)"
},
  {
    id: 39,
    nombre: "Wadi Al-Hitan (Valle de las Ballenas)",
    wiki: "Wadi al Hitan",
    pais: "Fayún, Egipto",
    era: "Cenozoico",
    color: "#5a8aaa",
    lat: 29.333,
    lng: 30.183,
    emoji: "🐋",
    desc: "Patrimonio Mundial desde 2005. En pleno desierto hay cientos de fósiles de ballenas del Eoceno con patas traseras diminutas: enseñan cómo un mamífero terrestre se convirtió en animal marino.",
    hallazgos: [
      { e: "🐋", t: "Basilosaurus isis" },
      { e: "🐋", t: "Dorudon atrox" },
      { e: "🐢", t: "Tortugas y vacas marinas" }
    ],
    link: "https://es.wikipedia.org/wiki/Wadi_Al-Hitan",
    linkText: "Wikipedia"
  },
  {
    id: 40,
    nombre: "Formación Pisco",
    wiki: "Pisco Formation",
    pais: "Ica, Perú",
    era: "Cenozoico",
    color: "#5a8aaa",
    lat: -14.6,
    lng: -75.6,
    emoji: "🦈",
    desc: "Antiguo fondo marino de hace entre 9,6 y 4,5 millones de años, hoy en el desierto. Conserva esqueletos de animales marinos con un detalle excepcional.",
    hallazgos: [
      { e: "🐋", t: "Livyatan melvillei: cachalote depredador" },
      { e: "🦈", t: "Megalodón" },
      { e: "🦥", t: "Thalassocnus: perezoso marino" },
      { e: "🐦", t: "Pingüinos fósiles" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Pisco",
    linkText: "Wikipedia"
  },
  {
    id: 41,
    nombre: "Cerrejón",
    wiki: "Cerrejón Formation",
    pais: "La Guajira, Colombia",
    era: "Cenozoico",
    color: "#5a8aaa",
    lat: 11.089,
    lng: -72.675,
    emoji: "🐍",
    desc: "Una mina de carbón guarda la selva tropical americana más antigua que se conoce, del Paleoceno, pocos millones de años después de la extinción de los dinosaurios.",
    hallazgos: [
      { e: "🐍", t: "Titanoboa cerrejonensis" },
      { e: "🐢", t: "Carbonemys: tortuga gigante" },
      { e: "🌿", t: "Hojas de una selva tropical" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Cerrej%C3%B3n",
    linkText: "Wikipedia"
  },
  {
    id: 42,
    nombre: "Gadoufaoua (Formación Elrhaz)",
    wiki: "Elrhaz Formation",
    pais: "Agadez, Níger",
    era: "Cretácico",
    color: "#3aaa30",
    lat: 16.8,
    lng: 9.5,
    emoji: "🐊",
    desc: "Hoy es el desierto del Teneré, pero hace entre 125 y 112 millones de años lo cruzaban grandes ríos llenos de cocodrilos.",
    hallazgos: [
      { e: "🐊", t: "Sarcosuchus imperator" },
      { e: "🦕", t: "Nigersaurus taqueti" },
      { e: "🦖", t: "Suchomimus tenerensis" },
      { e: "🦕", t: "Ouranosaurus nigeriensis" }
    ],
    link: "https://en.wikipedia.org/wiki/Elrhaz_Formation",
    linkText: "Wikipedia (en inglés)"
  },
  {
    id: 43,
    nombre: "Kem Kem",
    wiki: "Kem Kem Group",
    pais: "Sureste de Marruecos",
    era: "Cretácico",
    color: "#3aaa30",
    lat: 31.3,
    lng: -4.2,
    emoji: "🦖",
    desc: "Rocas de hace unos 95 millones de años con una cantidad asombrosa de depredadores: dinosaurios, cocodrilos, pterosaurios y peces gigantes. Puede que no todos vivieran juntos.",
    hallazgos: [
      { e: "🦖", t: "Spinosaurus aegyptiacus" },
      { e: "🦖", t: "Carcharodontosaurus saharicus" },
      { e: "🐟", t: "Onchopristis: pez sierra gigante" },
      { e: "🦅", t: "Alanqa saharica" }
    ],
    link: "https://en.wikipedia.org/wiki/Kem_Kem_Group",
    linkText: "Wikipedia (en inglés)"
  },
  {
    id: 44,
    nombre: "Cuenca de Araripe",
    wiki: "Santana Group",
    pais: "Ceará, Brasil",
    era: "Cretácico",
    color: "#3aaa30",
    lat: -7.2,
    lng: -39.4,
    emoji: "🦅",
    desc: "Geoparque de la UNESCO. Sus rocas del Cretácico temprano guardan peces en tres dimensiones, insectos y algunos de los pterosaurios mejor conservados.",
    hallazgos: [
      { e: "🦅", t: "Thalassodromeus: pterosaurio de gran cresta" },
      { e: "🦖", t: "Irritator challengeri" },
      { e: "🐟", t: "Peces fósiles en 3D" },
      { e: "🦟", t: "Miles de insectos" }
    ],
    link: "https://en.wikipedia.org/wiki/Santana_Group",
    linkText: "Wikipedia (en inglés)"
  },
  {
    id: 45,
    nombre: "Lourinhã",
    wiki: "Lourinhã Formation",
    pais: "Distrito de Lisboa, Portugal",
    era: "Jurásico",
    color: "#2a9a40",
    lat: 39.24,
    lng: -9.31,
    emoji: "🥚",
    desc: "Acantilados del Jurásico tardío con una fauna muy parecida a la de Norteamérica. Es famoso por sus huevos y huellas de dinosaurio.",
    hallazgos: [
      { e: "🦖", t: "Torvosaurus gurneyi" },
      { e: "🦖", t: "Lourinhanosaurus: nido con huevos y embriones" },
      { e: "🦕", t: "Miragaia longicollum" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Lourinh%C3%A3",
    linkText: "Wikipedia"
  },
  {
    id: 46,
    nombre: "Winton",
    wiki: "Winton Formation",
    pais: "Queensland, Australia",
    era: "Cretácico",
    color: "#3aaa30",
    lat: -22.3,
    lng: 143.1,
    emoji: "🦕",
    desc: "Llanuras con ríos de hace entre 103 y 94 millones de años. Es el mejor lugar para conocer los grandes dinosaurios australianos.",
    hallazgos: [
      { e: "🦕", t: "Diamantinasaurus matildae: con su última comida conservada" },
      { e: "🦖", t: "Australovenator wintonensis" },
      { e: "🦕", t: "Savannasaurus elliottorum" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Winton",
    linkText: "Wikipedia"
  },
  {
    id: 47,
    nombre: "Mazon Creek",
    wiki: "Tullimonstrum",
    pais: "Illinois, EE. UU.",
    era: "Paleozoico",
    color: "#c8a030",
    lat: 41.321,
    lng: -88.346,
    emoji: "🦐",
    desc: "Nódulos de hierro de hace unos 309 millones de años. Al abrirlos aparecen plantas y animales de cuerpo blando que casi nunca fosilizan.",
    hallazgos: [
      { e: "🐙", t: "Tullimonstrum: el misterioso «monstruo de Tully»" },
      { e: "🌿", t: "Helechos del Carbonífero" },
      { e: "🫧", t: "Medusas" }
    ],
    link: "https://en.wikipedia.org/wiki/Mazon_Creek_fossil_beds",
    linkText: "Wikipedia (en inglés)"
  },
  {
    id: 48,
    nombre: "Rhynie",
    wiki: "Rhynie chert",
    pais: "Aberdeenshire, Escocia",
    era: "Paleozoico",
    color: "#c8a030",
    lat: 57.337,
    lng: -2.841,
    emoji: "🌿",
    desc: "Un manantial volcánico petrificó un ecosistema entero hace unos 410 millones de años. Se ven hasta las células de algunas de las primeras plantas terrestres.",
    hallazgos: [
      { e: "🌿", t: "Rhynia y Aglaophyton: plantas sin hojas" },
      { e: "🍄", t: "Hongos y líquenes" },
      { e: "🕷️", t: "Arácnidos primitivos" }
    ],
    link: "https://es.wikipedia.org/wiki/Rhynie_Chert",
    linkText: "Wikipedia"
  },
  {
    id: 49,
    nombre: "Cal Orcko",
    wiki: "Cal Orck'o",
    pais: "Sucre, Bolivia",
    era: "Cretácico",
    color: "#3aaa30",
    lat: -19.003,
    lng: -65.237,
    emoji: "👣",
    desc: "Una pared casi vertical con 12.092 huellas de dinosaurio repartidas en 465 rastros. Era la orilla de un lago; los movimientos de la corteza terrestre la levantaron.",
    hallazgos: [
      { e: "🦕", t: "Rastros de saurópodos" },
      { e: "🦖", t: "Rastros de terópodos" },
      { e: "🦴", t: "Huellas de anquilosaurios y ornitópodos" }
    ],
    link: "https://es.wikipedia.org/wiki/Cal_Orcko",
    linkText: "Wikipedia"
  },
  {
    id: 50,
    nombre: "Berlin–Ichthyosaur",
    wiki: "Berlin–Ichthyosaur State Park",
    pais: "Nevada, EE. UU.",
    era: "Triásico",
    color: "#c85030",
    lat: 38.875,
    lng: -117.59,
    emoji: "🐋",
    desc: "En estas montañas, a 2.100 m de altura, hubo un océano hace unos 227 millones de años. Los ictiosaurios gigantes se conservan donde aparecieron.",
    hallazgos: [
      { e: "🐋", t: "Shonisaurus popularis: al menos 37 ejemplares" }
    ],
    link: "https://en.wikipedia.org/wiki/Berlin%E2%80%93Ichthyosaur_State_Park",
    linkText: "Wikipedia (en inglés)"
  },
  {
    id: 51, nombre: "Icnitas de Enciso", wiki: "Enciso, La Rioja", pais: "La Rioja, España", era: "Cretácico", color: "#3aaa30",
    lat: 42.149, lng: -2.269, emoji: "👣",
    desc: "Uno de los mejores lugares de Europa para ver huellas de dinosaurio al aire libre. En el municipio hay más de 1.400, dejadas en el barro hace unos 120 millones de años.",
    hallazgos: [
      { e: "👣", t: "Valdecevillo: 168 huellas, algunas de un gran carnívoro" },
      { e: "🦖", t: "Pisadas de terópodos de tres dedos" },
      { e: "🦕", t: "Huellas de ornitópodos y saurópodos" },
      { e: "🚶", t: "Un sendero de unos 7 km que une varios yacimientos" }
    ],
    link: "https://es.wikipedia.org/wiki/Enciso_(La_Rioja)", linkText: "Wikipedia"
  },
  {
    id: 52, nombre: "Costa de los Dinosaurios", wiki: "Jurassic Museum of Asturias", pais: "Asturias, España", era: "Jurásico", color: "#2a9a40",
    lat: 43.5, lng: -5.27, emoji: "🌊",
    desc: "Los acantilados entre Gijón y Ribadesella guardan huellas del Jurásico tardío. Son Monumento Natural desde 2001, y el museo MUJA, en Colunga, tiene forma de huella de tres dedos.",
    hallazgos: [
      { e: "👣", t: "Huellas de saurópodos, terópodos, ornitópodos y estegosaurios" },
      { e: "🦅", t: "Rastros de pterosaurios" },
      { e: "🐊", t: "Huellas de cocodrilos, tortugas y lagartos" },
      { e: "🏛️", t: "Más de 500 huellas de dinosaurio estudiadas en la colección del MUJA" }
    ],
    link: "https://es.wikipedia.org/wiki/Museo_del_Jur%C3%A1sico_de_Asturias", linkText: "Wikipedia"
  },
  {
    id: 53, nombre: "Yacimientos de Orce", wiki: "Orce", pais: "Granada, España", era: "Cenozoico", color: "#5a8aaa",
    lat: 37.721, lng: -2.479, emoji: "🦴",
    desc: "Junto a un antiguo lago vivieron mamuts, hipopótamos y algunos de los primeros humanos de Europa occidental, hace entre 1,4 y 1,2 millones de años.",
    hallazgos: [
      { e: "🦷", t: "Un diente de leche humano, en Barranco León" },
      { e: "🪨", t: "Miles de herramientas de piedra muy sencillas" },
      { e: "🦣", t: "Restos de mamut en Fuente Nueva 3" },
      { e: "🔪", t: "Huesos con marcas de corte, señal de que comían carne" }
    ],
    link: "https://es.wikipedia.org/wiki/Orce", linkText: "Wikipedia"
  },
  {
    id: 54, nombre: "Holzmaden", wiki: "Stenopterygius", pais: "Baden-Wurtemberg, Alemania", era: "Jurásico", color: "#2a9a40",
    lat: 48.634, lng: 9.517, emoji: "🐬",
    desc: "Pizarras negras del fondo de un mar de hace unos 180 millones de años. Allí casi no había oxígeno, y por eso algunos ictiosaurios conservan hasta la piel.",
    hallazgos: [
      { e: "🐬", t: "Stenopterygius: ictiosaurios con la silueta del cuerpo" },
      { e: "🤰", t: "Hembras de ictiosaurio con crías dentro" },
      { e: "🐊", t: "Cocodrilos marinos" },
      { e: "🌿", t: "Lirios de mar que vivían pegados a troncos flotantes" }
    ],
    link: "https://en.wikipedia.org/wiki/Holzmaden", linkText: "Wikipedia (en inglés)"
  },
  {
    id: 55, nombre: "Monte Bolca", wiki: "Monte Bolca", pais: "Verona, Italia", era: "Cenozoico", color: "#5a8aaa",
    lat: 45.595, lng: 11.21, emoji: "🐟",
    desc: "Peces de un mar tropical de hace unos 50 millones de años, tan bien conservados que a veces se ven manchas de color. Se recogen desde el siglo XVI.",
    hallazgos: [
      { e: "🐟", t: "Unas 250 especies de peces" },
      { e: "🦇", t: "Eoplatax: un pez murciélago de aletas altísimas" },
      { e: "🎣", t: "Un pariente antiguo de los rapes" },
      { e: "🌴", t: "Plantas e insectos de la costa cercana" }
    ],
    link: "https://en.wikipedia.org/wiki/Monte_Bolca", linkText: "Wikipedia (en inglés)"
  },
  {
    id: 56, nombre: "Monte San Giorgio", wiki: "Monte San Giorgio", pais: "Suiza e Italia", era: "Triásico", color: "#c85030",
    lat: 45.914, lng: 8.95, emoji: "⛰️",
    desc: "El mejor registro de la vida marina del Triásico, de hace entre 245 y 230 millones de años. Es Patrimonio de la Humanidad desde 2003.",
    hallazgos: [
      { e: "🦎", t: "Unas 30 especies de reptiles, casi todos marinos" },
      { e: "🦒", t: "Tanystropheus: un reptil de cuello larguísimo" },
      { e: "🐟", t: "Unas 80 especies de peces" },
      { e: "🔬", t: "Más de 10.000 fósiles recogidos" }
    ],
    link: "https://es.wikipedia.org/wiki/Monte_San_Giorgio", linkText: "Wikipedia"
  },
  {
    id: 57, nombre: "Dmanisi", wiki: "Dmanisi historic site", pais: "Georgia", era: "Cenozoico", color: "#5a8aaa",
    lat: 41.336, lng: 44.344, emoji: "💀",
    desc: "Bajo las ruinas de una ciudad medieval aparecieron los humanos más antiguos conocidos fuera de África con cráneos completos: tienen unos 1,8 millones de años.",
    hallazgos: [
      { e: "💀", t: "Cinco cráneos muy distintos entre sí" },
      { e: "🧠", t: "El cráneo 5: un cerebro de un tercio del nuestro" },
      { e: "🦷", t: "Un anciano que vivió años sin dientes" },
      { e: "🪨", t: "Herramientas de piedra sencillas" }
    ],
    link: "https://es.wikipedia.org/wiki/Sitio_hist%C3%B3rico_de_Dmanisi", linkText: "Wikipedia"
  },
  {
    id: 58, nombre: "Zhucheng", wiki: "Zhucheng;Shantungosaurus", pais: "Shandong, China", era: "Cretácico", color: "#3aaa30",
    lat: 36, lng: 119.42, emoji: "🦴",
    desc: "Uno de los mayores depósitos de huesos de dinosaurio del mundo. Solo desde 2008 se han sacado más de 7.600 huesos, casi todos de hadrosaurios gigantes.",
    hallazgos: [
      { e: "🦕", t: "Shantungosaurus: el mayor hadrosaurio conocido" },
      { e: "🦖", t: "Zhuchengtyrannus: un tiranosaurio tan grande como Tarbosaurus" },
      { e: "🦏", t: "Sinoceratops: un dinosaurio con cuernos, raro en Asia" },
      { e: "🦴", t: "Zhuchengceratops: un pariente pequeño de Triceratops" }
    ],
    link: "https://es.wikipedia.org/wiki/Zhucheng", linkText: "Wikipedia"
  },
  {
    id: 59, nombre: "Sangiran", wiki: "Sangiran", pais: "Java, Indonesia", era: "Cenozoico", color: "#5a8aaa",
    lat: -7.45, lng: 110.833, emoji: "💀",
    desc: "Aquí se han encontrado restos de más de 100 individuos de Homo erectus, de entre 1,5 y 0,4 millones de años. Es Patrimonio de la Humanidad desde 1996.",
    hallazgos: [
      { e: "💀", t: "Cráneos de Homo erectus" },
      { e: "🪨", t: "Herramientas de piedra" },
      { e: "🐘", t: "Parientes antiguos de los elefantes" },
      { e: "🦛", t: "Hipopótamos, ciervos y búfalos" }
    ],
    link: "https://es.wikipedia.org/wiki/Sitio_de_los_primeros_hombres_de_Sangiran", linkText: "Wikipedia"
  },
  {
    id: 60, nombre: "Liang Bua", wiki: "Liang Bua", pais: "Flores, Indonesia", era: "Cenozoico", color: "#5a8aaa",
    lat: -8.534, lng: 120.46, emoji: "🕳️",
    desc: "La cueva donde en 2003 apareció Homo floresiensis, el «hobbit». Vivió en ella y en sus alrededores hasta hace unos 50.000 años.",
    hallazgos: [
      { e: "🦴", t: "Homo floresiensis: esqueleto de una mujer de 1,06 m" },
      { e: "🐘", t: "Stegodon: elefantes enanos" },
      { e: "🦎", t: "Dragones de Komodo" },
      { e: "🪨", t: "Miles de herramientas de piedra" }
    ],
    link: "https://es.wikipedia.org/wiki/Liang_Bua", linkText: "Wikipedia"
  },
  {
    id: 61, nombre: "Cuevas de Naracoorte", wiki: "Naracoorte Caves National Park", pais: "Australia del Sur, Australia", era: "Cenozoico", color: "#5a8aaa",
    lat: -37.036, lng: 140.798, emoji: "🕳️",
    desc: "Durante al menos 500.000 años, los animales cayeron por agujeros del suelo y ya no pudieron salir. En 1969 unos exploradores encontraron la gran sala llena de huesos.",
    hallazgos: [
      { e: "🦁", t: "Thylacoleo: el león marsupial" },
      { e: "🦘", t: "Canguros gigantes de cara corta" },
      { e: "🐺", t: "Tilacinos" },
      { e: "🐻", t: "Zygomaturus: un marsupial del tamaño de un toro" }
    ],
    link: "https://es.wikipedia.org/wiki/Parque_nacional_Cuevas_de_Naracoorte", linkText: "Wikipedia"
  },
  {
    id: 62, nombre: "Miguasha", wiki: "Miguasha National Park", pais: "Quebec, Canadá", era: "Paleozoico", color: "#c8a030",
    lat: 48.111, lng: -66.369, emoji: "🐠",
    desc: "Un acantilado lleno de peces del Devónico, de hace unos 380 millones de años, cuando algunos empezaban a tener aletas parecidas a patas. Es Patrimonio de la Humanidad desde 1999.",
    hallazgos: [
      { e: "🐟", t: "Eusthenopteron: más de 2.000 ejemplares" },
      { e: "🖐️", t: "Elpistostege: un pez de 1,57 m con huesos de dedos dentro de la aleta" },
      { e: "🛡️", t: "Bothriolepis: un pez acorazado" },
      { e: "🌿", t: "Plantas antiguas de la orilla" }
    ],
    link: "https://es.wikipedia.org/wiki/Parque_nacional_de_Miguasha", linkText: "Wikipedia"
  },
  {
    id: 63, nombre: "Bosque Petrificado", wiki: "Petrified Forest National Park", pais: "Arizona, EE. UU.", era: "Triásico", color: "#c85030",
    lat: 35.088, lng: -109.806, emoji: "🪵",
    desc: "Troncos de hace más de 200 millones de años convertidos en piedra de colores. En el mismo sitio vivieron algunos de los primeros dinosaurios de Norteamérica.",
    hallazgos: [
      { e: "🪵", t: "Araucarioxylon: grandes árboles petrificados" },
      { e: "🐊", t: "Fitosaurios: parecidos a los cocodrilos, muy abundantes" },
      { e: "🦖", t: "Chindesaurus: un dinosaurio pequeño y antiguo" },
      { e: "🐸", t: "Metoposaurios: anfibios de unos 3 m" }
    ],
    link: "https://es.wikipedia.org/wiki/Parque_nacional_del_Bosque_Petrificado", linkText: "Wikipedia"
  },
  {
    id: 64, nombre: "White Sands", wiki: "White Sands fossil footprints;White Sands National Park", pais: "Nuevo México, EE. UU.", era: "Cenozoico", color: "#5a8aaa",
    lat: 32.779, lng: -106.172, emoji: "👣",
    desc: "Huellas humanas a la orilla de un lago seco, datadas entre 23.000 y 21.000 años. Adelantan miles de años la llegada de las personas a América, y varios métodos dan edades parecidas.",
    hallazgos: [
      { e: "👣", t: "Huellas de adultos y de niños" },
      { e: "🦥", t: "Perezosos gigantes seguidos por personas" },
      { e: "🦣", t: "Pisadas de mamut" },
      { e: "🐺", t: "Huellas de cánidos y felinos" }
    ],
    link: "https://es.wikipedia.org/wiki/Parque_nacional_White_Sands", linkText: "Wikipedia"
  },
  {
    id: 65, nombre: "Florissant", wiki: "Florissant Formation;Florissant Fossil Beds National Monument", pais: "Colorado, EE. UU.", era: "Cenozoico", color: "#5a8aaa",
    lat: 38.914, lng: -105.287, emoji: "🦋",
    desc: "Hace unos 34 millones de años, un volcán taponó un arroyo y formó un lago. La ceniza cubrió hojas e insectos con un detalle asombroso.",
    hallazgos: [
      { e: "🐞", t: "Más de 1.500 especies de insectos" },
      { e: "🦋", t: "Mariposas, rarísimas como fósiles" },
      { e: "🌲", t: "Tocones gigantes de secuoya convertidos en piedra" },
      { e: "🍃", t: "Hojas, flores y frutos" }
    ],
    link: "https://en.wikipedia.org/wiki/Florissant_Formation", linkText: "Wikipedia (en inglés)"
  },
  {
    id: 66, nombre: "Cerro de los Batallones", wiki: "Cerro de los Batallones;Machairodus", pais: "Madrid, España", era: "Cenozoico", color: "#5a8aaa",
    lat: 40.172, lng: -3.714, emoji: "🐆",
    desc: "Cuevas que hace unos 9 millones de años fueron trampas naturales: los carnívoros entraban y no podían salir. Se descubrieron en 1991, al buscar arcilla en una mina.",
    hallazgos: [
      { e: "🐆", t: "Machairodus y Promegantereon, felinos de dientes de sable" },
      { e: "🐻", t: "Muchos más carnívoros que herbívoros en dos de las cuevas" },
      { e: "🕳️", t: "Nueve yacimientos en el mismo cerro" },
      { e: "📍", t: "A unos 30 km al sur de Madrid" }
    ],
    link: "https://es.wikipedia.org/wiki/Cerro_de_los_Batallones_(yacimiento)", linkText: "Wikipedia"
  },
  {
    id: 67, nombre: "Angeac-Charente", wiki: "Angeac-Charente bonebed;Angeac-Charente", pais: "Charente, Francia", era: "Cretácico", color: "#3aaa30",
    lat: 45.631, lng: -0.074, emoji: "🦕",
    desc: "Un antiguo pantano de hace unos 140 millones de años, descubierto en una cantera en 2010. Se excava casi todos los veranos y ha dado miles de huesos.",
    hallazgos: [
      { e: "🦴", t: "Un fémur de saurópodo de más de 2 m de largo" },
      { e: "🦖", t: "Cientos de huesos de dinosaurios con aspecto de avestruz" },
      { e: "🐢", t: "Tortugas, cocodrilos y peces" },
      { e: "🔎", t: "Más de 7.500 fósiles identificados entre 2010 y 2017" }
    ],
    link: "https://es.wikipedia.org/wiki/Angeac-Charente", linkText: "Wikipedia"
  },
  {
    id: 68, nombre: "Playa de los Pterosaurios (Crayssac)", wiki: "Pterosaur Beach;Pterodactylus", pais: "Lot, Francia", era: "Jurásico", color: "#2a9a40",
    lat: 44.511, lng: 1.328, emoji: "🦅",
    desc: "Una antigua orilla fangosa de hace unos 150 millones de años, llena de huellas. Aquí se encontraron las primeras huellas conocidas de un pterosaurio aterrizando.",
    hallazgos: [
      { e: "🦅", t: "Rastros de pterosaurios que andaban a cuatro patas" },
      { e: "🛬", t: "Las marcas de un aterrizaje" },
      { e: "🦖", t: "Huellas de dinosaurios y cocodrilos" },
      { e: "🏛️", t: "Un museo construido encima para protegerlas" }
    ],
    link: "https://es.wikipedia.org/wiki/Crayssac", linkText: "Wikipedia"
  },
  {
    id: 69, nombre: "Ashfall", wiki: "Teleoceras;Ashfall Fossil Beds", pais: "Nebraska, EE. UU.", era: "Cenozoico", color: "#5a8aaa",
    lat: 42.425, lng: -98.159, emoji: "🌋",
    desc: "Una charca donde murieron manadas enteras hace unos 12 millones de años: respiraron la ceniza de un volcán que estaba a unos 1.500 km. Los esqueletos siguen enteros en el suelo.",
    hallazgos: [
      { e: "🦏", t: "Más de cien rinocerontes Teleoceras" },
      { e: "🐎", t: "Caballos y camellos pequeños" },
      { e: "🐦", t: "Aves, que murieron las primeras" },
      { e: "🏠", t: "Un edificio cubre los huesos, que se ven donde aparecieron" }
    ],
    link: "https://en.wikipedia.org/wiki/Ashfall_Fossil_Beds", linkText: "Wikipedia (en inglés)"
  },
  {
    id: 70, nombre: "The Mammoth Site", wiki: "The Mammoth Site;Columbian mammoth", pais: "Dakota del Sur, EE. UU.", era: "Cenozoico", color: "#5a8aaa",
    lat: 43.425, lng: -103.483, emoji: "🦣",
    desc: "Un hoyo con agua templada y paredes resbaladizas donde los mamuts caían y no podían salir. Lo descubrió en 1974 una excavadora que preparaba el terreno para unas casas.",
    hallazgos: [
      { e: "🦣", t: "Más de 60 mamuts, casi todos colombinos" },
      { e: "🐘", t: "También algunos mamuts lanudos" },
      { e: "♂️", t: "Los identificados son machos, casi todos jóvenes" },
      { e: "🏛️", t: "Se puede visitar mientras se excava" }
    ],
    link: "https://en.wikipedia.org/wiki/The_Mammoth_Site", linkText: "Wikipedia (en inglés)"
  },
  {
    id: 71, nombre: "Pizarras de Hunsrück", wiki: "Hunsrück Slate;Chotecops", pais: "Renania-Palatinado, Alemania", era: "Paleozoico", color: "#c8a030",
    lat: 49.84, lng: 7.38, emoji: "⭐",
    desc: "Pizarras de hace unos 405 millones de años donde la pirita, un mineral dorado, cubrió los cuerpos de los animales del fondo del mar. Con rayos X se ven por dentro.",
    hallazgos: [
      { e: "⭐", t: "Estrellas de mar con todos sus brazos" },
      { e: "🦐", t: "Trilobites con patas y antenas" },
      { e: "🌸", t: "Lirios de mar" },
      { e: "🔬", t: "Más de 260 especies descritas" }
    ],
    link: "https://en.wikipedia.org/wiki/Hunsr%C3%BCck_Slate", linkText: "Wikipedia (en inglés)"
  },
  {
    id: 72, nombre: "Formación Gogo", wiki: "Materpiscis;Gogo Formation", pais: "Kimberley, Australia", era: "Paleozoico", color: "#c8a030",
    lat: -18.3, lng: 126.5, emoji: "🐟",
    desc: "Un arrecife del Devónico, de hace unos 380 millones de años. Los peces no se aplastaron: se conservan en tres dimensiones, a veces con músculos y nervios.",
    hallazgos: [
      { e: "🐟", t: "Casi 50 especies de peces" },
      { e: "🤰", t: "Materpiscis, un pez con su cría dentro y el cordón umbilical" },
      { e: "🛡️", t: "Muchos placodermos, peces con armadura" },
      { e: "💪", t: "Restos de músculos y nervios" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Gogo", linkText: "Wikipedia"
  },
  {
    id: 73, nombre: "Cueva Rising Star", wiki: "Rising Star Cave;Homo naledi", pais: "Gauteng, Sudáfrica", era: "Cenozoico", color: "#5a8aaa",
    lat: -26.02, lng: 27.71, emoji: "🦴",
    desc: "Dos espeleólogos encontraron en 2013, al final de un paso estrechísimo, los huesos de una especie humana desconocida: Homo naledi.",
    hallazgos: [
      { e: "🦴", t: "Más de 1.500 fósiles de Homo naledi" },
      { e: "👨‍👩‍👧", t: "Al menos 15 individuos, de niños a ancianos" },
      { e: "⏳", t: "Tienen entre 335.000 y 236.000 años" },
      { e: "❓", t: "Todavía se discute cómo llegaron allí los cuerpos" }
    ],
    link: "https://es.wikipedia.org/wiki/Cueva_Rising_Star", linkText: "Wikipedia"
  },
  {
    id: 74, nombre: "Laetoli", wiki: "Laetoli", pais: "Tanzania", era: "Cenozoico", color: "#5a8aaa",
    lat: -2.996, lng: 35.352, emoji: "👣",
    desc: "Hace unos 3,66 millones de años, varios homininos caminaron sobre ceniza de volcán mojada. Sus huellas demuestran que ya andaban a dos patas.",
    hallazgos: [
      { e: "👣", t: "Un rastro de casi 27 m con unas 70 huellas" },
      { e: "🦴", t: "Probablemente de la especie de Lucy, Australopithecus afarensis" },
      { e: "🐾", t: "Huellas de muchos otros animales" },
      { e: "🔍", t: "El equipo de Mary Leakey encontró el rastro en 1978" }
    ],
    link: "https://es.wikipedia.org/wiki/Laetoli", linkText: "Wikipedia"
  },
  {
    id: 75, nombre: "Koobi Fora", wiki: "Koobi Fora;KNM-ER 1470", pais: "Lago Turkana, Kenia", era: "Cenozoico", color: "#5a8aaa",
    lat: 3.948, lng: 36.187, emoji: "🦴",
    desc: "La orilla este del lago Turkana, uno de los lugares con más fósiles humanos del mundo. Muestra que varias especies humanas vivieron allí hace casi 2 millones de años.",
    hallazgos: [
      { e: "💀", t: "KNM-ER 1470, un cráneo de Homo rudolfensis hallado en 1972" },
      { e: "💀", t: "KNM-ER 3733, un cráneo de Homo erectus casi entero" },
      { e: "🦴", t: "Más de 200 fósiles de homininos en la zona" },
      { e: "👥", t: "Al menos tres especies humanas en la misma época" }
    ],
    link: "https://es.wikipedia.org/wiki/Koobi_Fora", linkText: "Wikipedia"
  },
  {
    id: 76, nombre: "Egg Mountain (Formación Two Medicine)", wiki: "Two Medicine Formation;Maiasaura", pais: "Montana, EE. UU.", era: "Cretácico", color: "#3aaa30",
    lat: 47.8, lng: -112.4, emoji: "🥚",
    desc: "La «montaña de los huevos», de hace unos 76 millones de años. Aquí se encontraron nidos con crías que indican que algunos dinosaurios cuidaban de sus pequeños.",
    hallazgos: [
      { e: "🥚", t: "Nidos de Maiasaura agrupados, como una colonia" },
      { e: "🐣", t: "Crías que seguían en el nido y recibían comida" },
      { e: "🦖", t: "Huevos y nidos de Troodon" },
      { e: "🔍", t: "Los primeros huesos de cría aparecieron en 1978" }
    ],
    link: "https://es.wikipedia.org/wiki/Formaci%C3%B3n_Two_Medicine", linkText: "Wikipedia"
  },
  {
    id: 77, nombre: "Sirius Passet", wiki: "Sirius Passet;Halkieria", pais: "Norte de Groenlandia", era: "Paleozoico", color: "#c8a030",
    lat: 82.793, lng: -42.228, emoji: "🧊",
    desc: "Uno de los yacimientos más al norte del mundo. Sus animales vivieron hace unos 518 millones de años, antes que los de Burgess Shale.",
    hallazgos: [
      { e: "🐌", t: "Halkieria, un animal cubierto de escamas con una concha en cada punta" },
      { e: "🦐", t: "Kerygmachela, pariente antiguo de los artrópodos" },
      { e: "🪨", t: "Cerca de 40 especies" },
      { e: "📅", t: "Descubierto en 1984" }
    ],
    link: "https://en.wikipedia.org/wiki/Sirius_Passet", linkText: "Wikipedia (en inglés)"
  },
  {
    id: 78, nombre: "Can Mata (Els Hostalets de Pierola)", wiki: "Pierolapithecus;Els Hostalets de Pierola", pais: "Barcelona, España", era: "Cenozoico", color: "#5a8aaa",
    lat: 41.526, lng: 1.807, emoji: "🦴",
    desc: "Un vertedero donde los paleontólogos vigilan cada excavación. Han salido más de 60.000 restos de animales de hace unos 12 millones de años.",
    hallazgos: [
      { e: "🦍", t: "«Pau» (Pierolapithecus), un antiguo simio hallado en 2002" },
      { e: "🦷", t: "Otros simios fósiles de la misma época" },
      { e: "🦴", t: "Más de 60.000 restos de vertebrados" },
      { e: "🔎", t: "Las máquinas paran cuando aparece un fósil" }
    ],
    link: "https://es.wikipedia.org/wiki/Els_Hostalets_de_Pierola", linkText: "Wikipedia"
  },
  {
    id: 79, nombre: "Zhoukoudian", wiki: "Peking Man;Zhoukoudian Peking Man Site", pais: "Pekín, China", era: "Cenozoico", color: "#5a8aaa",
    lat: 39.689, lng: 115.924, emoji: "💀",
    desc: "La cueva del «Hombre de Pekín», un grupo de Homo erectus que vivió allí hace entre unos 770.000 y 400.000 años.",
    hallazgos: [
      { e: "💀", t: "Un cráneo encontrado por Pei Wenzhong el 2 de diciembre de 1929" },
      { e: "👥", t: "Restos de unas 40 personas" },
      { e: "❓", t: "Casi todos los huesos se perdieron en 1941, durante la guerra" },
      { e: "🔎", t: "Por suerte, se habían hecho copias" }
    ],
    link: "https://es.wikipedia.org/wiki/Zhoukoudian", linkText: "Wikipedia"
  },
  {
    id: 80, nombre: "Pikermi", wiki: "Mesopithecus;Pikermi", pais: "Ática, Grecia", era: "Cenozoico", color: "#5a8aaa",
    lat: 38.0, lng: 23.933, emoji: "🐒",
    desc: "Cerca de Atenas, este sitio conserva los animales de una sabana europea de hace unos 7 millones de años. Se excava desde el siglo XIX.",
    hallazgos: [
      { e: "🐒", t: "Mesopithecus, un mono antiguo" },
      { e: "🦴", t: "Más de 40 especies de mamíferos" },
      { e: "🔎", t: "Lo descubrieron unos soldados en 1839" },
      { e: "📜", t: "Albert Gaudry publicó el primer gran estudio" }
    ],
    link: "https://en.wikipedia.org/wiki/Pikermi", linkText: "Wikipedia (en inglés)"
  },
  {
    id: 81, nombre: "Bear Gulch", wiki: "Bear Gulch Limestone;Falcatus", pais: "Montana, EE. UU.", era: "Paleozoico", color: "#c8a030",
    lat: 46.95, lng: -109.0, emoji: "🐟",
    desc: "Una bahía tropical de hace unos 320 millones de años. Sus peces están tan bien conservados que se ven vasos sanguíneos y restos de color.",
    hallazgos: [
      { e: "🦈", t: "Muchos parientes raros de los tiburones" },
      { e: "🐟", t: "Más de 100 especies de peces" },
      { e: "🐠", t: "Varios celacantos" },
      { e: "🔬", t: "Órganos y última comida conservados" }
    ],
    link: "https://en.wikipedia.org/wiki/Bear_Gulch_Limestone", linkText: "Wikipedia (en inglés)"
  },
  {
    id: 82, nombre: "Tlayúa", wiki: "Tlayúa Formation", pais: "Puebla, México", era: "Cretácico", color: "#3aaa30",
    lat: 18.583, lng: -97.933, emoji: "🐟",
    desc: "Unas canteras de losas del centro de México, de hace más de 100 millones de años. La familia Aranguthy, dueña de la cantera, ayudó a los científicos a sacar los fósiles.",
    hallazgos: [
      { e: "🐟", t: "Más de tres cuartas partes de los fósiles son peces" },
      { e: "🐠", t: "El primer celacanto encontrado en México" },
      { e: "🔎", t: "La universidad UNAM lo estudia desde 1981" },
      { e: "🏛️", t: "Un museo junto a las canteras" }
    ],
    link: "https://es.wikipedia.org/wiki/Tepexi_de_Rodríguez", linkText: "Wikipedia"
  },
  {
    id: 83, nombre: "Auca Mahuevo", wiki: "Titanosauria;Saltasaurus", pais: "Neuquén, Argentina", era: "Cretácico", color: "#3aaa30",
    lat: -37.9, lng: -68.5, emoji: "🥚",
    desc: "Un enorme campo de nidos de titanosaurios de hace unos 80 millones de años, descubierto en 1997 por un equipo que buscaba aves fósiles.",
    hallazgos: [
      { e: "🥚", t: "Miles de huevos en más de 1 km²" },
      { e: "🦕", t: "Los primeros embriones seguros de saurópodo" },
      { e: "🦎", t: "Trozos de piel de las crías" },
      { e: "🪺", t: "Nidadas de 15 a 35 huevos" }
    ],
    link: "https://es.wikipedia.org/wiki/Auca_Mahuevo", linkText: "Wikipedia"
  },
  {
    id: 84, nombre: "Emu Bay", wiki: "Redlichia;Emu Bay Shale", pais: "Isla Canguro, Australia", era: "Paleozoico", color: "#c8a030",
    lat: -35.583, lng: 137.5, emoji: "👁️",
    desc: "Pizarras de hace unos 515 millones de años, parecidas a las de Burgess Shale pero más antiguas. Son famosas por sus ojos fósiles.",
    hallazgos: [
      { e: "👁️", t: "Un ojo de Anomalocaris con al menos 16.000 lentes" },
      { e: "🦐", t: "Trilobites Redlichia" },
      { e: "🐛", t: "Gusanos y artrópodos de cuerpo blando" },
      { e: "🔬", t: "Más de 50 especies" }
    ],
    link: "https://en.wikipedia.org/wiki/Emu_Bay_Shale", linkText: "Wikipedia (en inglés)"
  },
  {
    id: 85, nombre: "Red Hill", wiki: "Hynerpeton;Archaeopteris", pais: "Pensilvania, EE. UU.", era: "Paleozoico", color: "#c8a030",
    lat: 41.34, lng: -77.67, emoji: "🐸",
    desc: "Un corte de carretera que enseña un río de hace unos 365 millones de años, justo cuando los primeros animales con patas empezaban a salir del agua.",
    hallazgos: [
      { e: "🐸", t: "Hynerpeton, uno de los primeros animales con patas, hallado en 1993" },
      { e: "🐟", t: "Hyneria, un gran pez cazador" },
      { e: "🌳", t: "Archaeopteris, uno de los primeros árboles" },
      { e: "🔎", t: "Lo encontraron Ted Daeschler y Neil Shubin" }
    ],
    link: "https://es.wikipedia.org/wiki/Hynerpeton", linkText: "Wikipedia"
  },
  {
    id: 86, nombre: "Geiseltal", wiki: "Propalaeotherium;Geiseltal (fossil deposit)", pais: "Sajonia-Anhalt, Alemania", era: "Cenozoico", color: "#5a8aaa",
    lat: 51.308, lng: 11.869, emoji: "🐎",
    desc: "Una antigua mina de carbón al sur de Halle. Hace entre 48 y 41 millones de años era un pantano cálido, lleno de animales.",
    hallazgos: [
      { e: "🐎", t: "Un esqueleto entero de Propalaeotherium, un caballo diminuto, hallado en 1933" },
      { e: "🐞", t: "Escarabajos que aún tienen color" },
      { e: "🐍", t: "Serpientes, ranas y peces" },
      { e: "🦴", t: "Al menos 30.000 fósiles de vertebrados" }
    ],
    link: "https://es.wikipedia.org/wiki/Yacimiento_de_Geiseltal", linkText: "Wikipedia"
  },
  {
    id: 87, nombre: "Jebel Irhoud", wiki: "Jebel Irhoud", pais: "Safí, Marruecos", era: "Cenozoico", color: "#5a8aaa",
    lat: 31.855, lng: -8.873, emoji: "💀",
    desc: "Aquí se encontraron los fósiles más antiguos conocidos de nuestra especie, Homo sapiens: tienen unos 300.000 años.",
    hallazgos: [
      { e: "💀", t: "Un cráneo que encontraron unos mineros en 1961" },
      { e: "🔥", t: "Herramientas de piedra quemadas, que sirvieron para saber la fecha" },
      { e: "🔎", t: "El estudio de 2017 cambió la historia de nuestra especie" },
      { e: "❓", t: "No todos los expertos creen que ya fueran Homo sapiens" }
    ],
    link: "https://es.wikipedia.org/wiki/Djebel_Irhoud", linkText: "Wikipedia"
  }
];

// ============================================
// LIBROS_DATA (con páginas Kindle)
// ============================================

const LIBROS_DATA = [
  {
    id: 1, titulo: "The Rise and Fall of the Dinosaurs", autor: "Steve Brusatte", tipo: "recomendado",
    descripcion: "La historia de los dinosaurios, de sus orígenes a su extinción, contada por uno de los paleontólogos más conocidos.",
    categoria: "Paleontología", emoji: "🦖",
    portada: "https://covers.openlibrary.org/b/id/8797646-L.jpg?default=false",
    googleBooks: "https://www.google.com/search?q=The+Rise+and+Fall+of+the+Dinosaurs+Steve+Brusatte",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>Steve Brusatte cuenta la historia completa de los dinosaurios: cómo pasaron de ser animales pequeños del Triásico a dominar la tierra firme, y cómo desaparecieron casi todos hace 66 millones de años.</p><p>Mezcla la ciencia con sus propias expediciones y con retratos de otros buscadores de fósiles.</p>" }
    ]
  },
  {
    id: 2, titulo: "Prehistoric Life", autor: "DK Publishing", tipo: "recomendado",
    descripcion: "Enciclopedia ilustrada de la vida en la Tierra, desde los primeros microbios hasta los humanos modernos.",
    categoria: "Enciclopedia", emoji: "🌍",
    portada: "https://covers.openlibrary.org/b/id/9405311-L.jpg?default=false",
    googleBooks: "https://www.google.com/search?q=Prehistoric+Life+DK+Publishing+book",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>Repasa la vida en la Tierra período a período, con fotos de fósiles y reconstrucciones de animales y plantas.</p><p>Es un libro para hojear y consultar, más que para leer de principio a fin.</p>" }
    ]
  },
  {
    id: 3, titulo: "T. rex and the Crater of Doom", autor: "Walter Alvarez", tipo: "recomendado",
    descripcion: "El geólogo que encontró las pruebas del gran impacto cuenta un hallazgo que cambió la paleontología.",
    categoria: "Ciencia", emoji: "☄️",
    portada: "https://covers.openlibrary.org/b/id/440126-L.jpg?default=false",
    googleBooks: "https://www.google.com/search?q=T+rex+Crater+of+Doom+Walter+Alvarez",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>Walter Alvarez cuenta cómo él, su padre Luis (premio Nobel de Física) y sus colegas encontraron demasiado iridio en una fina capa de arcilla de Italia, justo del final del Cretácico.</p><p>El iridio es raro en la corteza terrestre y más común en los asteroides. El libro sigue la búsqueda de pruebas hasta el cráter de Chicxulub, en México.</p>" }
    ]
  },
  {
    id: 4, titulo: "The Dinosaur Artist", autor: "Paige Williams", tipo: "recomendado",
    descripcion: "La historia real de un esqueleto sacado de Mongolia ilegalmente y del comercio de fósiles.",
    categoria: "Historia", emoji: "🦴",
    portada: "https://covers.openlibrary.org/b/id/10861301-L.jpg?default=false",
    googleBooks: "https://www.google.com/search?q=The+Dinosaur+Artist+Paige+Williams",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>Sigue el caso de Eric Prokopi, un vendedor de fósiles de Florida, y de un esqueleto de Tarbosaurus subastado en Nueva York en 2012 por alrededor de un millón de dólares.</p><p>El fósil había salido de Mongolia ilegalmente. El libro cuenta cómo volvió a su país en 2013 y cómo funciona ese mercado.</p>" }
    ]
  },
  {
    id: 5, titulo: "Jurassic West", autor: "John Foster", tipo: "recomendado",
    descripcion: "Guía de los animales de la Formación Morrison, las rocas jurásicas con más dinosaurios de Norteamérica.",
    categoria: "Técnico", emoji: "🗺️",
    portada: "https://covers.openlibrary.org/b/id/1153413-L.jpg?default=false",
    googleBooks: "https://www.google.com/search?q=Jurassic+West+John+Foster+book",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>John Foster describe los animales y plantas de la Formación Morrison, donde aparecieron Diplodocus, Allosaurus o Stegosaurus.</p><p>Es un libro técnico: repasa los yacimientos, las especies y cómo era aquel ecosistema hace unos 150 millones de años.</p>" }
    ]
  },
  {
    id: 6, titulo: "Wonderful Life", autor: "Stephen Jay Gould", tipo: "recomendado",
    descripcion: "El clásico de Gould sobre Burgess Shale y el papel del azar en la evolución.",
    categoria: "Evolución", emoji: "🦐",
    portada: "https://covers.openlibrary.org/b/isbn/9780393027051-L.jpg?default=false",
    googleBooks: "https://www.google.com/search?q=Wonderful+Life+Stephen+Jay+Gould",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>Stephen Jay Gould cuenta el descubrimiento de Burgess Shale en 1909 y cómo, décadas después, otros científicos volvieron a estudiar sus fósiles y vieron lo raros que eran.</p><p>Su idea principal es que la evolución depende mucho del azar. Se publicó en 1989, y desde entonces han cambiado varias de sus interpretaciones.</p>" }
    ]
  },
  {
    id: 7, titulo: "The Age of Dinosaurs in South America", autor: "Fernando Novas", tipo: "recomendado",
    descripcion: "Un repaso completo a los dinosaurios sudamericanos, escrito por uno de los paleontólogos argentinos más conocidos.",
    categoria: "Paleontología", emoji: "🦕",
    portada: "",
    googleBooks: "https://www.google.com/search?q=The+Age+of+Dinosaurs+in+South+America+Fernando+Novas",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>Fernando Novas recorre los dinosaurios hallados desde la Patagonia hasta Perú: cómo eran, con quién estaban emparentados y cómo evolucionaron.</p><p>Es un libro técnico, pensado para quien ya conoce los nombres básicos. Sirve para entender por qué Sudamérica tuvo dinosaurios tan distintos de los de Norteamérica.</p>" }
    ]
  },
  {
    id: 8, titulo: "Your Inner Fish", autor: "Neil Shubin", tipo: "recomendado",
    descripcion: "Qué partes de nuestro cuerpo vienen de los peces y de otros antepasados muy antiguos.",
    categoria: "Evolución", emoji: "🐟",
    portada: "https://covers.openlibrary.org/b/isbn/9780307277459-L.jpg?default=false",
    googleBooks: "https://www.google.com/search?q=Your+Inner+Fish+Neil+Shubin",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>Neil Shubin, uno de los descubridores de Tiktaalik, explica qué partes de nuestro cuerpo vienen de peces y otros animales antiguos: las manos, la cabeza, los dientes o el oído.</p><p>Une los fósiles con la genética, y está escrito para todos los públicos.</p>" }
    ]
  },
  {
    id: 9, titulo: "Riddle of the Feathered Dragons", autor: "Alan Feduccia", tipo: "recomendado",
    descripcion: "La opinión contraria: un ornitólogo que no acepta que las aves desciendan de los dinosaurios. Útil para ver cómo se discute en ciencia.",
    categoria: "Evolución", emoji: "🐦",
    portada: "",
    googleBooks: "https://www.google.com/search?q=Riddle+of+the+Feathered+Dragons+Alan+Feduccia",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>Alan Feduccia sostiene que muchos «dinosaurios con plumas» de China eran en realidad aves, algunas de ellas incapaces de volar.</p><p>Casi todos los paleontólogos están en desacuerdo: las pruebas de que las aves son dinosaurios terópodos son muy numerosas. Conviene leerlo sabiendo que defiende una postura minoritaria.</p>" }
    ]
  },
  {
    id: 10, titulo: "Paleoart: Visions of the Prehistoric Past", autor: "Zoë Lescaze", tipo: "recomendado",
    descripcion: "La historia del arte paleontológico, desde las primeras reconstrucciones de 1830 hasta 1990.",
    categoria: "Arte", emoji: "🎨",
    portada: "https://covers.openlibrary.org/b/id/13283141-L.jpg?default=false",
    googleBooks: "https://www.google.com/search?q=Paleoart+Visions+Prehistoric+Past+Lescaze",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>Zoë Lescaze reúne pinturas, grabados y murales de animales prehistóricos hechos entre 1830 y 1990.</p><p>Enseña cómo cambió la imagen de los dinosaurios con cada época, y cuánto dependía de la imaginación cuando solo había unos pocos huesos.</p>" }
    ]
  },
  {
    id: 11, titulo: "Dinosaur Odyssey", autor: "Scott Sampson", tipo: "recomendado",
    descripcion: "Los dinosaurios como parte de ecosistemas completos, no como monstruos aislados.",
    categoria: "Paleontología", emoji: "🌿",
    portada: "https://covers.openlibrary.org/b/id/7236135-L.jpg?default=false",
    googleBooks: "https://www.google.com/search?q=Dinosaur+Odyssey+Scott+Sampson",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>Scott Sampson explica los dinosaurios como parte de un ecosistema: qué comían, quién se los comía y cómo influían las plantas, el clima y el movimiento de los continentes.</p><p>Ayuda a entender cómo funcionaba su mundo, y no solo cómo era cada animal.</p>" }
    ]
  },
  {
    id: 12, titulo: "The Princeton Field Guide to Dinosaurs", autor: "Gregory S. Paul", tipo: "recomendado",
    descripcion: "Guía ilustrada de los dinosaurios, con dibujos de esqueletos y datos de más de 700 especies.",
    categoria: "Referencia", emoji: "📋",
    portada: "https://covers.openlibrary.org/b/id/6918742-L.jpg?default=false",
    googleBooks: "https://www.google.com/search?q=Princeton+Field+Guide+Dinosaurs+Gregory+Paul",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>Gregory S. Paul es conocido por sus dibujos de esqueletos de dinosaurios, hechos con mucho detalle.</p><p>La guía da el tamaño, el peso, la época y el lugar de más de 700 especies. Algunos de los nombres y clasificaciones que usa se discuten.</p>" }
    ]
  },
  {
    id: 13, titulo: "Dinosaurios y otros animales", autor: "José Luis Sanz", tipo: "recomendado",
    descripcion: "Ciencia, historia, cuentos y leyendas de la paleontología, de la mano de uno de los paleontólogos españoles más conocidos.",
    categoria: "Paleontología", emoji: "🦖",
    portada: "",
    googleBooks: "https://www.planetadelibros.com/libro-dinosaurios-y-otros-animales/382867",
    paginas: [
      { titulo: "Sobre este libro", contenido: "<p class='drop-cap'>José Luis Sanz, que estudió los fósiles de Las Hoyas (Cuenca), mezcla en este libro la ciencia de los fósiles con su historia, sus anécdotas y sus leyendas.</p><p>Está escrito en español y tiene casi 600 páginas.</p>" }
    ]
  },
  {
    id: 14, titulo: "Biodiversity Heritage Library", autor: "biodiversitylibrary.org", tipo: "digital",
    descripcion: "Millones de páginas de publicaciones científicas históricas de libre acceso sobre historia natural.",
    categoria: "Archivo digital", emoji: "🌐",
    portada: "",
    googleBooks: "https://www.biodiversitylibrary.org",
    paginas: [
      { titulo: "Sobre esta biblioteca", contenido: "<p class='drop-cap'>La Biodiversity Heritage Library es uno de los mayores archivos digitales del mundo sobre biodiversidad. Contiene más de 60 millones de páginas de libros, revistas y manuscritos sobre historia natural, paleontología y biología.</p><p>Todo el contenido es de acceso libre y gratuito. Visita biodiversitylibrary.org para explorar la colección completa.</p>" }
    ]
  },
  {
    id: 15, titulo: "Palaeontologia Electronica", autor: "palaeo-electronica.org", tipo: "digital",
    descripcion: "Revista científica de paleontología de acceso completamente libre con artículos revisados por pares.",
    categoria: "Revista científica", emoji: "🔓",
    portada: "",
    googleBooks: "https://palaeo-electronica.org",
    paginas: [
      { titulo: "Sobre esta revista", contenido: "<p class='drop-cap'>Palaeontologia Electronica es una revista científica de paleontología de acceso completamente libre. Fue una de las primeras revistas científicas en existir únicamente en formato digital, desde 1998.</p><p>Todos los artículos están revisados por pares y son descargables gratuitamente en PDF. Visita palaeo-electronica.org para acceder a todos los artículos.</p>" }
    ]
  },
{
  "id": 16,
  "titulo": "Dinosaurs of the Air",
  "autor": "Gregory S. Paul",
  "tipo": "recomendado",
  "descripcion": "Defiende que las aves son dinosaurios vivos y repasa cómo evolucionó, y se perdió, el vuelo.",
  "categoria": "Evolución",
  "emoji": "🐦",
  "portada": "https://covers.openlibrary.org/b/id/567035-L.jpg?default=false",
  "googleBooks": "https://www.google.com/search?q=Dinosaurs+of+the+Air+Gregory+Paul",
  "paginas": [
    {
      "titulo": "Sobre este libro",
      "contenido": "<p class='drop-cap'>Gregory S. Paul, conocido por sus reconstrucciones de dinosaurios, sostiene que las aves descienden de dinosaurios terópodos. Propone además ideas polémicas, como que algunos dinosaurios podrían descender de antepasados que volaban.</p>"
    }
  ]
},
{
  "id": 17,
  "titulo": "Otherlands: A Journey Through Earth's Extinct Ecosystems",
  "autor": "Thomas Halliday",
  "tipo": "recomendado",
  "descripcion": "Un viaje hacia atrás en el tiempo, visitando ecosistemas desaparecidos desde la actualidad hasta el Ediacárico.",
  "categoria": "Paleontología",
  "emoji": "🌍",
  "portada": "",
  "googleBooks": "https://www.google.com/search?q=Otherlands+Thomas+Halliday",
  "paginas": [
    {
      "titulo": "Sobre este libro",
      "contenido": "<p class='drop-cap'>El paleontólogo Thomas Halliday recorre la historia de la Tierra al revés. Cada capítulo describe un paisaje concreto de una época, con sus animales y plantas, desde hace unos 550 millones de años hasta hoy.</p>"
    }
  ]
},
{
  "id": 18,
  "titulo": "Life: A Natural History of the First Four Billion Years of Life on Earth",
  "autor": "Richard Fortey",
  "tipo": "recomendado",
  "descripcion": "Una historia de la vida en la Tierra contada por un paleontólogo del Museo de Historia Natural de Londres.",
  "categoria": "Evolución",
  "emoji": "🌿",
  "portada": "https://covers.openlibrary.org/b/isbn/9780375401190-L.jpg?default=false",
  "googleBooks": "https://www.google.com/search?q=Life+Natural+History+First+Four+Billion+Years+Richard+Fortey",
  "paginas": [
    {
      "titulo": "Sobre este libro",
      "contenido": "<p class='drop-cap'>Richard Fortey cuenta la evolución de la vida desde los primeros microbios hasta la actualidad, mezclando ciencia con visitas a yacimientos y anécdotas de su trabajo.</p>"
    }
  ]
},
{
  "id": 19,
  "titulo": "Trilobite!: Eyewitness to Evolution",
  "autor": "Richard Fortey",
  "tipo": "recomendado",
  "descripcion": "Todo sobre los trilobites, los artrópodos marinos que dominaron los mares del Paleozoico.",
  "categoria": "Paleontología",
  "emoji": "🐚",
  "portada": "https://covers.openlibrary.org/b/id/6853-L.jpg?default=false",
  "googleBooks": "https://www.google.com/search?q=Trilobite+Eyewitness+to+Evolution+Richard+Fortey",
  "paginas": [
    {
      "titulo": "Sobre este libro",
      "contenido": "<p class='drop-cap'>Fortey, especialista en trilobites, explica cómo vivían, cómo eran sus ojos y qué nos enseñan sobre la evolución estos animales que existieron durante unos 270 millones de años.</p>"
    }
  ]
},
{
  "id": 20,
  "titulo": "The Dinosaur Hunters",
  "autor": "Deborah Cadbury",
  "tipo": "recomendado",
  "descripcion": "La historia real de los primeros cazadores de fósiles del siglo XIX y de su rivalidad.",
  "categoria": "Historia",
  "emoji": "🦴",
  "portada": "https://covers.openlibrary.org/b/id/908322-L.jpg?default=false",
  "googleBooks": "https://www.google.com/search?q=The+Dinosaur+Hunters+Deborah+Cadbury",
  "paginas": [
    {
      "titulo": "Sobre este libro",
      "contenido": "<p class='drop-cap'>El libro sigue a Gideon Mantell y a Richard Owen, dos protagonistas del descubrimiento de los dinosaurios en la Inglaterra del siglo XIX, y cuenta el papel de coleccionistas como Mary Anning.</p>"
    }
  ]
},
{
  "id": 21,
  "titulo": "Lucy: The Beginnings of Humankind",
  "autor": "Donald Johanson y Maitland Edey",
  "tipo": "recomendado",
  "descripcion": "El hallazgo de Lucy en Etiopía y lo que cambió en nuestra visión de la evolución humana.",
  "categoria": "Evolución humana",
  "emoji": "🧑",
  "portada": "https://covers.openlibrary.org/b/id/9504612-L.jpg?default=false",
  "googleBooks": "https://www.google.com/search?q=Lucy+Beginnings+of+Humankind+Johanson+Edey",
  "paginas": [
    {
      "titulo": "Sobre este libro",
      "contenido": "<p class='drop-cap'>Donald Johanson cuenta cómo su equipo halló en 1974 el esqueleto parcial de Australopithecus afarensis, de unos 3,2 millones de años, y cómo se interpretó su lugar en el árbol de la evolución humana.</p>"
    }
  ]
},
{
  "id": 22,
  "titulo": "Remarkable Creatures",
  "autor": "Tracy Chevalier",
  "tipo": "recomendado",
  "descripcion": "Novela histórica inspirada en la vida de la cazadora de fósiles Mary Anning.",
  "categoria": "Novela",
  "emoji": "📖",
  "portada": "https://covers.openlibrary.org/b/id/10433098-L.jpg?default=false",
  "googleBooks": "https://www.google.com/search?q=Remarkable+Creatures+Tracy+Chevalier",
  "paginas": [
    {
      "titulo": "Sobre este libro",
      "contenido": "<p class='drop-cap'>Novela sobre Mary Anning y su amiga Elizabeth Philpot en la costa de Lyme Regis, a principios del siglo XIX, y sobre cómo sus hallazgos de reptiles marinos desafiaron las ideas de su época.</p>"
    }
  ]
}
];

// ============================================
// TRADUCCIONES
// ES = español (base), FR = francés
// ============================================

const TRADUCCIONES = {
  es: {
    nav_explorer:   "Animales",
    nav_landscapes: "Paisajes",
    nav_fossil:     "Fósiles",
    nav_gallery:    "Galería",
    nav_news:       "Noticias",
    nav_books:      "Libros",
    nav_updates:    "Novedades",
    nav_comparator: "Comparador",

    home_badge:  "Divulgación científica · Paleontología",
    home_desc:   "Descubre animales extintos, ecosistemas del pasado y la ciencia detrás de los fósiles. Un viaje de 4.000 millones de años.",
    home_stat_animales:   "Animales",
    home_stat_noticias:   "Noticias",
    home_stat_libros:     "Libros",
    home_stat_version:    "Versión",
    home_card_explorer_titulo: "Explorador de animales",
    home_card_explorer_desc:   "Busca y explora fichas de animales actuales y prehistóricos con datos científicos.",
    home_card_landscapes_titulo: "Paisajes antiguos",
    home_card_landscapes_desc:   "Biomas extintos, reconstrucciones científicas y comparaciones pasado vs presente.",
    home_card_fossil_titulo: "Ciencia de los fósiles",
    home_card_fossil_desc:   "Cómo se forman los fósiles, cómo se descubren y qué tecnología usan los científicos.",
    home_card_gallery_titulo: "Galería de ilustraciones",
    home_card_gallery_desc:   "Galería de reconstrucciones científicas y arte paleontológico.",
    home_card_news_titulo: "Noticias científicas",
    home_card_news_desc:   "Descubrimientos recientes, artículos simplificados y curiosidades científicas.",
    home_card_books_titulo: "Libros y recursos",
    home_card_books_desc:   "Libros, revistas digitales y recursos educativos recomendados.",
    home_card_comparator_titulo: "Comparador de tamaños",
    home_card_comparator_desc:   "Compara el tamaño de cualquier animal con otro y con un humano.",
    home_card_timeline_titulo:   "Línea del tiempo",
    home_card_timeline_desc:     "Explora los 17 períodos de la historia de la Tierra en un globo 3D interactivo.",
    home_card_fossilmap_titulo:  "Mapa de yacimientos",
    home_card_fossilmap_desc:    "Localiza 50 yacimientos paleontológicos importantes de todo el mundo.",
    home_card_arbol_titulo:      "Árbol de la vida",
    home_card_arbol_desc:        "Descubre quién es pariente de quién, desde los trilobites hasta las personas.",
    home_card_juegos_titulo:     "Juegos",
    home_card_juegos_desc:       "Preguntas, parejas y retos con los animales de la web.",
    home_card_glosario_titulo:   "Glosario",
    home_card_glosario_desc:     "Las palabras difíciles de la paleontología, explicadas de forma sencilla.",

    explorer_label:       "Explorador de animales",
    explorer_titulo:      "Buscador de Animales",
    explorer_sub:         "Explora especies actuales y prehistóricas. Busca por nombre o filtra por tipo.",
    explorer_placeholder: "Buscar animal... (ej: T-Rex, mamut...)",
    explorer_buscar:      "Buscar",
    explorer_todos:       "Todos",
    explorer_extintos:    "Extintos",
    explorer_vivientes:   "Vivientes",
    explorer_sin_result:  "No se encontraron animales con ese nombre.",
    explorer_volver:      "← Volver a la lista",
    explorer_extinto:     "Extinto",
    explorer_viviente:    "Viviente",
    campo_dieta:          "Dieta",
    campo_tamaño:         "Tamaño",
    campo_peso:           "Peso",
    campo_habitat:        "Hábitat",
    campo_periodo:        "Época geológica",
    campo_año:            "Año descubrimiento",
    campo_fosil:          "Lugar del fósil",
    campo_cientifico:     "Descubierto por",
    campo_clasificacion:  "Clasificación",
    val_cargando:         "Cargando...",
    val_sin_votos:        "Sin valoraciones aún",
    val_voto:             "voto",
    val_votos:            "votos",
    val_ya_votaste:       "Ya votaste",
    val_no_disponible:    "Las valoraciones no están disponibles en este momento.",
    val_error_voto:       "No se ha podido guardar tu voto. Inténtalo más tarde.",

    landscapes_label:  "Paisajes antiguos",
    landscapes_titulo: "Paisajes Antiguos",
    landscapes_sub:    "Cómo era la Tierra millones de años antes de que llegáramos.",
    tab_biomas:        "Biomas Antiguos",
    tab_recon:         "Reconstrucciones",
    tab_comparacion:   "Pasado vs Presente",
    tabla_lugar:       "Lugar",
    tabla_hace:        "Hace",
    tabla_entonces:    "Entonces",
    tabla_hoy:         "Hoy",
    bioma_clima:       "Clima",
    bioma_flora:       "Flora",
    bioma_fauna:       "Fauna",

    fossil_label:  "Ciencia de los fósiles",
    fossil_titulo: "Ciencia de los Fósiles",
    fossil_sub:    "Cómo los científicos leen la historia de la vida en piedra.",
    fossil_como:   "¿Cómo se forma un fósil?",

    gallery_label:  "Arte e imágenes",
    gallery_titulo: "Galería de Ilustraciones",
    gallery_sub:    "Reconstrucciones científicas y arte paleontológico.",
    gallery_todos:       "Todos",
    gallery_animales:    "Animales prehistóricos",
    gallery_ecosistemas: "Ecosistemas",
    gallery_comp:        "Comparaciones",
    gallery_mostrando:   "Mostrando",
    gallery_ilustraciones: "ilustraciones",

    news_label:         "Noticias científicas",
    news_titulo:        "Noticias Científicas",
    news_sub:           "Descubrimientos recientes, artículos simplificados y curiosidades.",
    news_todas:         "Todas",
    news_descubrimiento:"Descubrimientos",
    news_ciencia:       "Ciencia",
    news_curiosidad:    "Curiosidades",
    news_sin_result:    "No hay noticias en esta categoría todavía.",
    cat_descubrimiento: "Descubrimiento",
    cat_ciencia:        "Ciencia",
    cat_curiosidad:     "Curiosidad",

    books_label:       "Libros y recursos",
    books_titulo:      "Biblioteca Científica",
    books_sub:         "Libros, recursos digitales y material educativo para explorar más.",
    tab_recomendados:  "Libros recomendados",
    tab_digitales:     "Libros digitales",
    tab_recursos:      "Recursos educativos",

    updates_label:  "Novedades",
    updates_titulo: "Actualizaciones",
    updates_sub:    "Registro de cambios del sitio. Actualización grande cada 1–2 meses.",
    updates_proximas: "Próximamente",
    badge_nuevo:     "Nueva versión",
    badge_contenido: "Contenido",
    badge_inicio:    "Inicio",
    badge_idioma:    "Idiomas",
    estado_desarrollo: "En desarrollo",
    estado_planificado: "Planificado",
    estado_idea:     "Idea",

    comparator_label:  "Comparador",
    comparator_titulo: "Comparador de Tamaños",
    comparator_sub:    "Compara el tamaño de cualquier animal con otro y con un humano de referencia.",
    comparator_animal1: "Animal 1",
    comparator_animal2: "Animal 2",
    comparator_veces:  "veces más largo que",
    comparator_barras: "Comparación de longitud",
    comparator_ref:    "Humano (referencia)",

    footer_copy: "© 2026 Eduardo · Proyecto educativo de divulgación paleontológica",
  },

  fr: {
    nav_explorer:   "Explorateur",
    nav_landscapes: "Paysages",
    nav_fossil:     "Science des Fossiles",
    nav_gallery:    "Galerie",
    nav_news:       "Actualités",
    nav_books:      "Livres",
    nav_updates:    "Mises à jour",
    nav_comparator: "Comparateur",

    home_badge:  "Vulgarisation scientifique · Paléontologie",
    home_desc:   "Découvre des animaux disparus, des écosystèmes du passé et la science derrière les fossiles. Un voyage de 4 milliards d'années.",
    home_stat_animales:   "Animaux",
    home_stat_noticias:   "Actualités",
    home_stat_libros:     "Livres",
    home_stat_version:    "Version",
    home_card_explorer_titulo: "Explorateur d'Animaux",
    home_card_explorer_desc:   "Recherche et explore des fiches d'animaux actuels et préhistoriques avec des données scientifiques.",
    home_card_landscapes_titulo: "Paysages Anciens",
    home_card_landscapes_desc:   "Biomes disparus, reconstructions scientifiques et comparaisons passé vs présent.",
    home_card_fossil_titulo: "Science des Fossiles",
    home_card_fossil_desc:   "Comment se forment les fossiles, comment on les découvre et quelles technologies utilisent les scientifiques.",
    home_card_gallery_titulo: "Galerie d'Illustrations",
    home_card_gallery_desc:   "Galerie de reconstructions scientifiques et d'art paléontologique.",
    home_card_news_titulo: "Actualités Scientifiques",
    home_card_news_desc:   "Découvertes récentes, articles simplifiés et curiosités scientifiques.",
    home_card_books_titulo: "Livres & Ressources",
    home_card_books_desc:   "Livres, ressources numériques et matériel éducatif recommandés.",
    home_card_comparator_titulo: "Comparateur de Tailles",
    home_card_comparator_desc:   "Compare la taille de n'importe quel animal avec un autre et un humain.",
    home_card_timeline_titulo:   "Chronologie Géologique",
    home_card_timeline_desc:     "Explore les 17 périodes de l'histoire de la Terre sur un globe 3D interactif.",
    home_card_fossilmap_titulo:  "Carte des Sites Fossiles",
    home_card_fossilmap_desc:    "Localise 50 sites paléontologiques importants dans le monde entier.",
    home_card_arbol_titulo:      "Arbre de la vie",
    home_card_arbol_desc:        "Découvre qui est cousin de qui, des trilobites aux humains.",
    home_card_juegos_titulo:     "Jeux",
    home_card_juegos_desc:       "Questions, paires et défis avec les animaux du site.",
    home_card_glosario_titulo:   "Glossaire",
    home_card_glosario_desc:     "Les mots difficiles de la paléontologie, expliqués simplement.",
    
    explorer_label:       "Explorateur d'Animaux",
    explorer_titulo:      "Recherche d'Animaux",
    explorer_sub:         "Explore des espèces actuelles et préhistoriques. Recherche par nom ou filtre par type.",
    explorer_placeholder: "Rechercher un animal... (ex: T-Rex, Smilodon...)",
    explorer_buscar:      "Rechercher",
    explorer_todos:       "Tous",
    explorer_extintos:    "Disparus",
    explorer_vivientes:   "Vivants",
    explorer_sin_result:  "Aucun animal trouvé avec ce nom.",
    explorer_volver:      "← Retour à la liste",
    explorer_extinto:     "Disparu",
    explorer_viviente:    "Vivant",
    campo_dieta:          "Régime",
    campo_tamaño:         "Taille",
    campo_peso:           "Poids",
    campo_habitat:        "Habitat",
    campo_periodo:        "Époque géologique",
    campo_año:            "Année de découverte",
    campo_fosil:          "Lieu du fossile",
    campo_cientifico:     "Découvert par",
    campo_clasificacion:  "Classification",
    val_cargando:         "Chargement...",
    val_sin_votos:        "Pas encore d'évaluations",
    val_voto:             "vote",
    val_votos:            "votes",
    val_ya_votaste:       "Tu as déjà voté",
    val_no_disponible:    "Les évaluations ne sont pas disponibles pour le moment.",
    val_error_voto:       "Ton vote n'a pas pu être enregistré. Réessaie plus tard.",

    landscapes_label:  "Paysages Anciens",
    landscapes_titulo: "Paysages Anciens",
    landscapes_sub:    "Comment était la Terre des millions d'années avant notre arrivée.",
    tab_biomas:        "Biomes Anciens",
    tab_recon:         "Reconstructions",
    tab_comparacion:   "Passé vs Présent",
    tabla_lugar:       "Lieu",
    tabla_hace:        "Il y a",
    tabla_entonces:    "Autrefois",
    tabla_hoy:         "Aujourd'hui",
    bioma_clima:       "Climat",
    bioma_flora:       "Flore",
    bioma_fauna:       "Faune",

    fossil_label:  "Science des Fossiles",
    fossil_titulo: "Science des Fossiles",
    fossil_sub:    "Comment les scientifiques lisent l'histoire de la vie dans la pierre.",
    fossil_como:   "Comment se forme un fossile ?",

    gallery_label:  "Galerie d'Illustrations",
    gallery_titulo: "Galerie d'Illustrations",
    gallery_sub:    "Reconstructions scientifiques et art paléontologique.",
    gallery_todos:       "Tous",
    gallery_animales:    "Animaux préhistoriques",
    gallery_ecosistemas: "Écosystèmes",
    gallery_comp:        "Comparaisons",
    gallery_mostrando:   "Affichage de",
    gallery_ilustraciones: "illustrations",

    news_label:         "Actualités Scientifiques",
    news_titulo:        "Actualités Scientifiques",
    news_sub:           "Découvertes récentes, articles simplifiés et curiosités.",
    news_todas:         "Toutes",
    news_descubrimiento:"Découvertes",
    news_ciencia:       "Science",
    news_curiosidad:    "Curiosités",
    news_sin_result:    "Pas encore d'actualités dans cette catégorie.",
    cat_descubrimiento: "Découverte",
    cat_ciencia:        "Science",
    cat_curiosidad:     "Curiosité",

    books_label:       "Livres & Ressources",
    books_titulo:      "Bibliothèque Scientifique",
    books_sub:         "Livres, ressources numériques et matériel éducatif pour en savoir plus.",
    tab_recomendados:  "Livres recommandés",
    tab_digitales:     "Livres numériques",
    tab_recursos:      "Ressources éducatives",

    updates_label:  "Mises à jour",
    updates_titulo: "Mises à jour",
    updates_sub:    "Journal des modifications du site. Grande mise à jour tous les 1-2 mois.",
    updates_proximas: "Prochainement",
    badge_nuevo:     "Nouvelle version",
    badge_contenido: "Contenu",
    badge_inicio:    "Début",
    badge_idioma:    "Langues",
    estado_desarrollo: "En développement",
    estado_planificado: "Planifié",
    estado_idea:     "Idée",

    comparator_label:  "Comparateur de Tailles",
    comparator_titulo: "Comparateur de Tailles",
    comparator_sub:    "Compare la taille de n'importe quel animal avec un autre et avec un humain de référence.",
    comparator_animal1: "Animal 1",
    comparator_animal2: "Animal 2",
    comparator_veces:  "fois plus long que",
    comparator_barras: "Comparaison de longueur",
    comparator_ref:    "Humain (référence)",

    footer_copy: "© 2026 Eduardo · Projet éducatif de vulgarisation paléontologique",
  }
};

// ── SISTEMA DE IDIOMA ──
function getLang() {
  return localStorage.getItem('lang') || 'es';
}

function setLang(lang) {
  localStorage.setItem('lang', lang);
  aplicarIdioma(lang);
}

function t(clave) {
  const lang = getLang();
  return (TRADUCCIONES[lang] && TRADUCCIONES[lang][clave])
    ? TRADUCCIONES[lang][clave]
    : (TRADUCCIONES['es'][clave] || clave);
}

function aplicarIdioma(lang) {
  document.querySelectorAll('.btn-idioma').forEach(b => {
    b.classList.remove('activo');
    if ((lang === 'fr' && b.textContent.trim() === 'FR') ||
        (lang === 'es' && b.textContent.trim() === 'ES')) {
      b.classList.add('activo');
    }
  });
  if (typeof renderPagina === 'function') renderPagina();
}

// ── MEDIDAS (en metros) de los animales 1 a 72 ──
// Los demás llevan "medidas" en su propia ficha. Las usan el comparador y el explorador.
const MEDIDAS = {
  1:  { largo: 12,   alto: 4.0 },
  2:  { largo: 5,    alto: 3.4 },
  3:  { largo: 18,   alto: 3.0 },
  4:  { largo: 9,    alto: 3.0 },
  5:  { largo: 5.5,  alto: 5.5 },
  6:  { largo: 2,    alto: 0.5 },
  7:  { largo: 9,    alto: 4.0 },
  8:  { largo: 20,   alto: 11 },
  9:  { largo: 15,   alto: 5.5 },
  10: { largo: 7,    alto: 1.7 },
  11: { largo: 25.5, alto: 4.5 },
  12: { largo: 8.5,  alto: 2.8 },
  13: { largo: 4.5,  alto: 2.0 },
  14: { largo: 9.5,  alto: 4.0 },
  15: { largo: 10,   alto: 3.0 },
  16: { largo: 1.05, alto: 0.3 },
  17: { largo: 33.3, alto: 16.5 },
  18: { largo: 12,   alto: 2.2 },
  19: { largo: 3.4,  alto: 1.5 },
  20: { largo: 4,    alto: 1.5 },
  21: { largo: 3,    alto: 1.7 },
  22: { largo: 0.7,  alto: 0.7 },
  23: { largo: 6.5,  alto: 3.5 },
  24: { largo: 5.5,  alto: 5.5 },
  25: { largo: 2.5,  alto: 1.2 },
  26: { largo: 4.5,  alto: 1.0 },
  27: { largo: 1.1,  alto: 1.1 },
  28: { largo: 7.5,  alto: 3.0 },   // Carnotaurus
  29: { largo: 9.5,  alto: 4.5 },   // Therizinosaurus
  30: { largo: 3.0,  alto: 0.8 },   // Ichthyosaurus
  31: { largo: 6.5,  alto: 1.5 },   // Pteranodon
  32: { largo: 2.0,  alto: 1.2 },   // Smilodon
  33: { largo: 12.5, alto: 3.5 },   // Giganotosaurus
  34: { largo: 12.5, alto: 4 },   // Carcharodontosaurus
  35: { largo: 6, alto: 1.8 },   // Utahraptor
  36: { largo: 1.6, alto: 1 },   // Oviraptor
  37: { largo: 2, alto: 0.8 },   // Protoceratops
  38: { largo: 8.5, alto: 3 },   // Baryonyx
  39: { largo: 3, alto: 1 },   // Coelophysis
  40: { largo: 4.5, alto: 1.2 },   // Herrerasaurus
  41: { largo: 1.5, alto: 0.6 },   // Eoraptor
  42: { largo: 0.5, alto: 0.3 },   // Archaeopteryx
  43: { largo: 0.9, alto: 0.3 },   // Microraptor
  44: { largo: 9, alto: 3.5 },   // Maiasaura
  45: { largo: 8.5, alto: 3.5 },   // Albertosaurus
  46: { largo: 10, alto: 4 },   // Tarbosaurus
  47: { largo: 6, alto: 2.4 },   // Gallimimus
  48: { largo: 6.5, alto: 2.2 },   // Dilophosaurus
  49: { largo: 22, alto: 4.5 },   // Apatosaurus
  50: { largo: 6.2, alto: 2.5 },   // Europasaurus
  51: { largo: 31, alto: 14 },   // Patagotitan
  52: { largo: 11, alto: 5 },   // Deinocheirus
  53: { largo: 1.4, alto: 0.5 },   // Dimorphodon
  54: { largo: 6.5, alto: 1.5 },   // Liopleurodon
  55: { largo: 10, alto: 2 },   // Elasmosaurus
  56: { largo: 9.5, alto: 2 },   // Kronosaurus
  57: { largo: 4.5, alto: 1.2 },   // Dunkleosteus
  58: { largo: 2.5, alto: 0.5 },   // Tiktaalik
  59: { largo: 18, alto: 1.6 },   // Basilosaurus
  60: { largo: 15, alto: 3 },   // Livyatan
  61: { largo: 6, alto: 3 },   // Megatherium
  62: { largo: 3.3, alto: 1.5 },   // Glyptodon
  63: { largo: 3.5, alto: 2 },   // Rinoceronte lanudo
  64: { largo: 2.5, alto: 2.1 },   // Alce gigante
  65: { largo: 7.7, alto: 4.8 },   // Paraceratherium
  66: { largo: 1.8, alto: 0.6 },   // Tilacino
  67: { largo: 0.8, alto: 0.8 },   // Alca gigante
  68: { largo: 8.5, alto: 2.5 },   // Vaca marina de Steller
  69: { largo: 2, alto: 3.6 },   // Moa gigante
  70: { largo: 1.8, alto: 0.5 },   // Celacanto
  71: { largo: 27, alto: 4 },   // Ballena azul
  72: { largo: 5, alto: 1.5 },   // Tiburón blanco
};
