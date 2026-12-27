/* Textos en francés del contenido (animales, noticias, yacimientos y libros).
   Cada línea es:  id¦campo¦campo¦...   Si falta una línea o un campo, se muestra el texto en español.
   Los textos fijos de cada página (galería, paisajes, timeline) están traducidos en su propia página. */
var FR_TXT = {
/* id¦descripción¦significado¦dato 1¦dato 2¦dato 3 */
animales: `
1¦Le prédateur terrestre le plus célèbre. Il avait la morsure la plus puissante connue chez un animal terrestre : jusqu'à 57 000 N.¦Lézard tyran roi¦Il vivait en Laramidia, une île-continent qui correspond à l'ouest de l'Amérique du Nord.¦Chaque main n'avait que deux doigts, mais les bras étaient très forts pour leur taille.¦Le spécimen le plus complet mesure environ 12,3 m. Les plus grands pouvaient atteindre 13 m et presque 9 tonnes.
2¦Cousin de l'éléphant d'Asie. Il a vécu avec des humains qui l'ont chassé et peint dans des grottes. Les derniers vivaient sur l'île Wrangel.¦Mammouth primitif (premier-né)¦En 1796, Georges Cuvier a montré que c'était un éléphant disparu. L'idée était révolutionnaire : les espèces pouvaient s'éteindre.¦On a trouvé des corps gelés avec poils, peau et restes de nourriture dans l'estomac.¦L'ADN montre qu'il s'est croisé avec le mammouth de Colomb, en Amérique du Nord.
3¦Le plus grand requin connu. Ses dents, longues de 18 cm au maximum, se trouvent sur tous les continents sauf l'Antarctique.¦Grande dent¦Son squelette était en cartilage : on ne conserve presque que des dents et des vertèbres. Sa taille et sa forme sont donc encore discutées.¦On estime la force de sa morsure entre 108 500 et 182 200 newtons.¦Ce n'était pas un ancêtre du grand requin blanc : il appartenait à une autre famille, les Otodontidae.
4¦Cératopsien à trois cornes et à grande collerette osseuse. Contemporain de T. rex, c'est l'un des dinosaures les plus reconnaissables.¦Visage à trois cornes¦On pense aujourd'hui que la collerette et les cornes servaient surtout à se reconnaître, à séduire et à impressionner les rivaux.¦Ce fut l'un des derniers dinosaures non aviens : il a vécu jusqu'à l'extinction d'il y a 66 millions d'années.¦Certains crânes portent des blessures qui correspondent aux cornes d'un autre Triceratops.
5¦Le plus grand animal volant connu : un ptérosaure azhdarchidé au long cou et au bec sans dents, qui se nourrissait sans doute au sol, comme les cigognes.¦De Quetzalcóatl, le dieu serpent à plumes des Aztèques¦De la grande espèce, Q. northropi, on ne connaît que quelques os d'une aile ; sa taille est donc une estimation.¦En 2021, une deuxième espèce plus petite a été nommée, Q. lawsoni.¦Au sol, il marchait à quatre pattes, en s'appuyant sur ses ailes repliées.
6¦Petit théropode agile avec une grande griffe en forme de faucille à chaque pied. Il avait sans doute des plumes et chassait de petites proies.¦Voleur rapide¦Il avait la taille d'une dinde. Les « raptors » du cinéma s'inspirent de cousins plus grands, comme Deinonychus.¦En 2007, on a trouvé sur un avant-bras les marques d'attache des plumes.¦En 2026, deux nouvelles espèces du genre ont été décrites.
7¦Dinosaure herbivore avec de grandes plaques osseuses sur le dos et quatre pointes défensives au bout de la queue, appelées thagomizer.¦Lézard à toit¦On a trouvé les restes de plus de 80 individus.¦Les plaques servaient peut-être surtout à parader et, en second lieu, à régler la température.¦On en a aussi trouvé au Portugal : à l'époque, il existait donc un passage entre l'Amérique et l'Europe.
8¦Grand sauropode au très long cou, avec des pattes avant plus longues que les pattes arrière, ce qui inclinait son corps vers le haut.¦Lézard à bras¦Beaucoup d'images célèbres de Brachiosaurus montrent en fait Giraffatitan, un cousin africain reconnu comme un genre distinct en 2009.¦Chez presque tous les autres sauropodes, c'est l'inverse : les pattes longues sont à l'arrière.¦Le spécimen qui a servi à nommer l'espèce n'avait pas fini de grandir.
9¦Grand théropode semi-aquatique avec une énorme voile dorsale portée par de longues épines vertébrales. Il mangeait sans doute surtout du poisson.¦Lézard à épines¦Les fossiles d'origine ont été détruits dans un bombardement de Munich en 1944.¦Une étude de 2022 estime sa longueur à environ 14 m et son poids à 7,4 tonnes.¦En 2026, une deuxième espèce a été présentée : Spinosaurus mirabilis, trouvée au Niger.
10¦Dinosaure herbivore fortement cuirassé, couvert de plaques osseuses, avec une grande massue au bout de la queue pour se défendre.¦Lézard fusionné¦Beaucoup d'os du crâne et du corps étaient soudés entre eux, d'où son nom.¦On n'a encore trouvé aucun squelette complet.¦Ses narines s'ouvraient sur les côtés, ce qui est rare chez les ankylosaures.
11¦Sauropode au long cou et à la queue extrêmement longue, peut-être utilisée comme un fouet pour se défendre.¦Double poutre¦Le nom vient d'os situés sous la queue qui se terminent en deux pointes.¦C'est l'un des dinosaures les plus courants de la formation de Morrison, en Amérique du Nord.¦Au début du XXe siècle, Andrew Carnegie a offert des copies de son squelette à plusieurs musées, dont celui de Paris.
12¦Grand théropode prédateur aux mâchoires puissantes et aux bras assez longs, terminés par trois griffes.¦Lézard différent¦Dans la carrière Cleveland-Lloyd (Utah), on a trouvé les restes d'au moins 46 individus.¦Une vertèbre d'Allosaurus porte une blessure qui correspond à une pointe de la queue de Stegosaurus.¦Il vivait aussi dans l'actuel Portugal.
13¦Dinosaure herbivore connu pour son crâne bombé et très épais, peut-être utilisé dans des combats entre individus.¦Lézard à tête épaisse¦Le toit de son crâne pouvait atteindre 22 cm d'épaisseur.¦On le connaît surtout par des crânes ; le reste du corps est bien moins connu.¦L'idée qu'ils se cognaient la tête comme des béliers est encore discutée.
14¦Hadrosaure avec une très longue crête en forme de tube, qui servait sans doute à produire des sons et à communiquer.¦Proche du lézard à crête (Saurolophus)¦Les conduits du nez parcouraient la crête creuse, qui pouvait servir de caisse de résonance.¦Il pouvait marcher sur deux ou quatre pattes.¦On reconnaît trois espèces ; l'une d'elles avait une crête courte et courbée.
15¦L'un des premiers dinosaures découverts. Son pouce en forme de pointe lui servait peut-être à se défendre.¦Dent d'iguane¦Mantell croyait que la pointe du pouce était une corne et l'avait placée sur le nez.¦En 1878, des dizaines de squelettes ont été trouvés dans une mine de charbon à Bernissart, à plus de 300 m de profondeur.¦C'est l'un des trois genres avec lesquels Richard Owen a défini le groupe Dinosauria en 1842.
16¦Petit théropode carnivore, l'un des plus petits dinosaures connus. Il chassait sans doute de petits lézards et mammifères.¦Mâchoire élégante¦On ne connaît que deux bons squelettes : un allemand et un français.¦Tous deux conservent des restes de lézards dans le ventre : on sait donc avec certitude ce qu'il mangeait.¦Le spécimen allemand, de la taille d'un poulet, était sans doute jeune.
17¦Sauropode gigantesque, l'un des plus grands animaux terrestres de tous les temps. Il vivait dans de grandes plaines du Crétacé.¦Lézard d'Argentine¦Son premier os a été trouvé en 1987 par un éleveur dans son domaine ; il l'a d'abord pris pour un tronc pétrifié.¦Selon un modèle informatique, il ne dépassait pas 7 km/h.¦Pendant des années on lui a donné 97 à 94 millions d'années, mais une étude de 2026 place ces roches au Crétacé inférieur.
18¦Grand reptile marin prédateur au corps allongé, à la queue puissante et aux fortes mâchoires garnies de dents pointues.¦Lézard de la Meuse¦Son crâne, trouvé à Maastricht au XVIIIe siècle, a d'abord été pris pour celui d'un crocodile ou d'une baleine.¦Il a aidé Cuvier à défendre l'idée que des espèces avaient disparu.¦Ce n'était pas un dinosaure : ses plus proches parents vivants sont les varans ou les serpents.
19¦Théropode agile avec une grande griffe courbée au pied, utilisée pour chasser. Il pesait à peu près autant qu'une personne.¦Griffe terrible¦Son étude dans les années 1960 a changé l'image des dinosaures : de lourds et lents à actifs et agiles.¦Il a servi de modèle aux « raptors » de « Jurassic Park ».¦Il a ouvert le débat sur le sang chaud des dinosaures.
20¦Reptile marin au très long cou, à la petite tête et aux quatre grandes nageoires. Il a inspiré la légende du monstre du Loch Ness.¦Proche du lézard¦Le squelette presque complet trouvé par Mary Anning en 1823 était si étrange que Cuvier l'a cru faux.¦On n'accepte aujourd'hui qu'une seule espèce : Plesiosaurus dolichodeirus.¦Ce n'était pas un dinosaure, mais un reptile marin d'un autre groupe.
21¦Animal avec une grande voile dorsale faite d'épines vertébrales, qui servait sans doute à régler sa température. Ce n'était pas un dinosaure mais un synapside, plus proche des mammifères.¦Deux tailles de dents¦Il s'est éteint environ 40 millions d'années avant l'apparition des premiers dinosaures.¦On a nommé plus d'une douzaine d'espèces, de 1,7 à 4,6 m.¦On en a aussi trouvé des fossiles en Allemagne.
22¦Oiseau incapable de voler, disparu peu après l'arrivée des humains sur son île. Il est devenu le symbole des extinctions causées par l'homme.¦Raphus cucullatus : « à capuche », pour les plumes de la tête¦C'était un parent des pigeons. Son plus proche cousin vivant est le nicobar à camail.¦Les dessins du XVIIe siècle ne se ressemblent pas : on ne connaît donc pas son apparence exacte.¦On ne conserve des tissus mous que d'un seul spécimen, gardé à Oxford.
23¦Le plus grand animal terrestre actuel, cousin vivant du mammouth laineux.¦Dents en forme de losange (Loxodonta)¦Un adulte mange environ 150 kg de plantes et boit environ 230 litres d'eau par jour.¦Ses grandes oreilles l'aident à perdre de la chaleur.¦Le plus grand spécimen enregistré mesurait 3,96 m de haut et pesait environ 10,4 tonnes.
24¦L'animal terrestre le plus haut du monde, connu pour son long cou et ses taches.¦Chameau-léopard (camelopardalis)¦Son cou a sept vertèbres, autant que le nôtre, mais très allongées.¦Beaucoup de scientifiques reconnaissent aujourd'hui quatre espèces de girafe au lieu d'une.¦En 2016, on estimait qu'il en restait environ 97 000 en tout.
25¦Grand félin social qui vit en groupes et compte parmi les principaux prédateurs d'Afrique.¦Panthera leo : « lion »¦Il y a quelques milliers d'années, il vivait aussi dans le sud-est de l'Europe et dans une grande partie de l'Asie.¦Il en reste en Afrique subsaharienne et une petite population en Inde.¦Les femelles d'un groupe sont parentes et chassent souvent ensemble.
26¦Grand reptile semi-aquatique aux mâchoires puissantes. Son groupe existait déjà au temps des dinosaures, mais son espèce est bien plus récente.¦Crocodile du Nil¦Il vit dans 26 pays africains.¦Les plus grands spécimens enregistrés dépassent 6 m et 1 000 kg.¦Les femelles sont environ 30 % plus petites que les mâles.
27¦Le plus grand manchot du monde, adapté à un froid extrême. Il couve ses œufs en plein hiver antarctique.¦Plongeur sans ailes de Forster (Aptenodytes forsteri)¦Il peut descendre à 535 m de profondeur et rester environ 20 minutes sous l'eau.¦Ses os sont pleins, ce qui l'aide à supporter la pression.¦Le mâle couve l'œuf sur ses pattes pendant environ deux mois sans manger.
28¦Théropode unique avec deux cornes au-dessus des yeux. Ses bras étaient extrêmement réduits, encore plus que ceux de T. rex.¦Taureau carnivore¦On le connaît par un seul squelette, très bien conservé.¦Le fossile garde des empreintes de la peau, couverte d'écailles et sans trace de plumes.¦Les muscles de la queue lui permettaient de courir très vite en ligne droite.
29¦Théropode herbivore avec les plus longues griffes connues : l'os seul dépassait 50 cm. Il appartenait au groupe des carnivores mais s'est mis à manger des plantes.¦Lézard à faux¦On a d'abord cru que ses griffes étaient celles d'une sorte de tortue géante.¦Il s'en servait sans doute pour attirer les branches, pas pour chasser.¦Il mesurait 4 ou 5 m de haut et avait un bec et un ventre très large.
30¦Reptile marin à la forme de dauphin, un bel exemple d'évolution convergente. Mary Anning et son frère Joseph ont trouvé un célèbre squelette d'ichtyosaure à Lyme Regis vers 1811–1812, quand elle avait environ 12 ans.¦Lézard poisson¦Il donnait naissance à des petits vivants dans l'eau : on a trouvé des fossiles avec des embryons.¦On en a trouvé des restes en Angleterre, en Belgique, en Allemagne, au Portugal et en Espagne.¦Ce n'était ni un poisson ni un dauphin : c'était un reptile qui respirait de l'air.
31¦Le ptérosaure le plus connu, avec une grande crête osseuse et sans dents. Il planait sur la mer de Niobrara à la recherche de poissons, comme le font les albatros aujourd'hui.¦Aile sans dents¦On en connaît environ 1 200 spécimens, plus que de tout autre ptérosaure.¦Les mâles étaient plus grands que les femelles et avaient une crête plus longue.¦Ce n'était pas un dinosaure, même si les ptérosaures en sont de proches parents.
32¦Le plus célèbre des félins à dents de sabre. Ses canines supérieures mesuraient jusqu'à 28 cm. Des milliers de spécimens viennent des puits de bitume de La Brea, à Los Angeles.¦Dent couteau¦Ce n'était pas un tigre : sa branche s'est séparée de celle des félins actuels il y a environ 20 millions d'années.¦Il y a eu trois espèces. La plus grande, S. populator, vivait en Amérique du Sud.¦Il était bien plus robuste qu'un lion et avait la queue courte.
33¦L'un des plus grands carnivores terrestres connus, comparable à T. rex. Un amateur de fossiles l'a trouvé près de Villa El Chocón.¦Lézard géant du sud¦Le premier squelette était complet à presque 70 %.¦Son crâne mesurait entre 1,5 et 1,8 m.¦On pensait qu'il vivait il y a 99 à 97 millions d'années, mais une étude de 2026 date ses roches d'environ 111 millions d'années.
34¦Son nom veut dire « lézard à dents de requin ». Son crâne dépassait 1,5 m et ses dents étaient tranchantes comme des lames.¦Lézard à dents de requin¦Le squelette trouvé en Égypte a été détruit pendant la Seconde Guerre mondiale.¦En 2025, grâce à d'anciennes photos, ce squelette a été reconnu comme un autre genre : Tameryraptor.¦Il partageait son territoire avec Spinosaurus en Afrique du Nord.
35¦Le plus grand dromaeosauridé connu, la famille de Velociraptor. Sa griffe en faucille mesurait environ 24 cm et a confirmé que les « raptors » pouvaient être énormes.¦Prédateur de l'Utah¦Son nom rend hommage, entre autres, à John Ostrom, qui a étudié Deinonychus.¦On a trouvé des restes d'individus d'âges différents.¦Il a vécu des dizaines de millions d'années avant Velociraptor.
36¦Son nom veut dire « voleur d'œufs » car on l'a trouvé près d'un nid. On a découvert ensuite que ces œufs étaient ceux d'un oviraptoridé et que ces dinosaures couvaient leurs nids.¦Voleur d'œufs¦Il n'avait pas de dents, mais un bec dur.¦On ne connaît avec certitude qu'un squelette partiel, trouvé près d'un nid d'une quinzaine d'œufs.¦Il portait sans doute une crête sur la tête.
37¦Petit cératopsien à collerette et sans cornes. Il est célèbre pour le fossile des « dinosaures combattants », où un Velociraptor l'attaque.¦Premier visage à cornes¦Les jeunes pouvaient marcher sur deux pattes ; les adultes allaient surtout à quatre pattes.¦Il y a deux espèces : une de Mongolie et une autre, plus grande, du nord de la Chine.¦La collerette servait sans doute à parader devant les autres.
38¦Théropode au museau allongé comme celui d'un crocodile, avec une grande griffe d'environ 30 cm au pouce. On a trouvé des écailles de poisson dans ses restes.¦Griffe lourde¦William Walker, un chercheur de fossiles amateur, l'a trouvé en 1983.¦Dans le squelette, il y avait des écailles de poisson et des os d'un jeune iguanodontidé.¦Le premier spécimen n'avait peut-être pas fini de grandir.
39¦Dinosaure léger et agile, aux os creux. À Ghost Ranch, on a trouvé un dépôt avec peut-être plus de mille individus réunis.¦Forme creuse¦C'est l'un des dinosaures dont on connaît le plus de spécimens.¦Un crâne a voyagé dans l'espace en 1998, à bord de la navette Endeavour.¦C'est le fossile officiel de l'État du Nouveau-Mexique.
40¦L'un des premiers dinosaures prédateurs. Il porte le nom du paysan qui l'a trouvé, Victorino Herrera.¦Lézard de Herrera¦En 1988, on a trouvé un squelette presque complet avec son crâne.¦Les scientifiques ont longtemps discuté : théropode, autre type de dinosaure, ou même pas un dinosaure ?¦Il vivait avec Eoraptor dans la Vallée de la Lune.
41¦Petit et agile, c'est l'un des plus anciens dinosaures connus. Son nom veut dire « voleur de l'aube » et il vient de la Vallée de la Lune.¦Voleur de l'aube¦Ses dents avaient plusieurs formes : on pense qu'il mangeait de tout.¦On le considère aujourd'hui comme un cousin ancien des sauropodes géants.¦Le nom de l'espèce, lunensis, vient de la Vallée de la Lune.
42¦Un mélange de dinosaure et d'oiseau : des plumes, des ailes, des dents et une longue queue osseuse. Sa découverte, deux ans après « L'Origine des espèces », a soutenu l'évolution.¦Aile ancienne¦Il vivait quand l'Europe était un archipel dans une mer chaude et peu profonde.¦En 2025, on a décrit le spécimen numéro 14, très complet, conservé à Chicago.¦Ce n'est plus le plus ancien parent des oiseaux que l'on connaisse.
43¦Dinosaure avec de longues plumes aux bras et aux pattes, comme s'il avait quatre ailes. L'analyse de ses plumes suggère un plumage noir irisé.¦Petit voleur¦Dans le ventre de plusieurs spécimens, il y a des restes d'oiseaux, de poissons, de lézards et de mammifères.¦On a nommé trois espèces, mais il pourrait n'y en avoir qu'une.¦C'est l'un des fossiles qui montrent le mieux le lien entre dinosaures et oiseaux.
44¦Son nom veut dire « bonne mère lézard ». Ses nids avec des petits ont montré que certains dinosaures s'occupaient de leur progéniture.¦Bonne mère lézard¦Elle apportait à manger aux petits tant qu'ils restaient au nid.¦En 1985, un morceau d'os et un autre de coquille ont voyagé dans l'espace.¦C'est le fossile officiel de l'État du Montana.
45¦Tyrannosauridé plus léger que T. rex, aux pattes longues pour sa taille. Un gisement avec beaucoup d'individus suggère qu'il vivait peut-être en groupe.¦Lézard de l'Alberta¦Il avait deux doigts à chaque main, un bon odorat et une vision de face.¦Barnum Brown a découvert en 1910 le gisement avec beaucoup d'individus réunis.¦Il a vécu quelques millions d'années avant T. rex.
46¦Le grand tyrannosauridé d'Asie, très proche de T. rex mais avec des bras encore plus courts.¦Lézard alarmant¦On l'a d'abord classé comme une espèce de Tyrannosaurus.¦On en connaît des dizaines de spécimens, dont plusieurs avec un crâne complet.¦En 2013, les États-Unis ont rendu à la Mongolie un squelette sorti en contrebande.
47¦Ornithomimosaure proche d'une autruche, aux longues pattes et sans dents. Il courait très vite.¦Imitateur de poule¦C'est le plus grand ornithomimidé connu : environ 6 m de long et presque 2 m de haut à la hanche.¦On a trouvé des spécimens de plusieurs âges : on sait donc comment il grandissait.¦Il est la vedette d'une célèbre course dans « Jurassic Park ».
48¦Il avait deux fines crêtes sur le crâne. La collerette et le venin montrés dans « Jurassic Park » sont une invention du film.¦Lézard à deux crêtes¦Jesse Williams, un Navajo de l'Arizona, l'a trouvé en 1940.¦On l'a d'abord appelé Megalosaurus ; quand on a vu ses crêtes sur un autre spécimen, il a reçu son propre nom en 1970.¦Une étude récente lui donne environ 186 millions d'années.
49¦Son nom veut dire « lézard trompeur ». Marsh a aussi nommé « Brontosaurus » ; pendant un siècle, ce nom a été jugé inutile, puis une étude de 2015 l'a repris comme genre distinct.¦Lézard trompeur¦Ses vertèbres du cou étaient plus courtes et plus robustes que celles de Diplodocus.¦Pendant des décennies, les musées lui ont mis une mauvaise tête, proche de celle de Camarasaurus.¦Certains spécimens ont pu atteindre 33 tonnes.
50¦Un sauropode nain : il vivait sur une île et ses ancêtres étaient bien plus grands. C'est un exemple classique de nanisme insulaire.¦Lézard d'Europe¦Le nord de l'Allemagne était alors un groupe d'îles.¦L'intérieur de ses os montre que c'étaient de petits adultes, pas des jeunes.¦Plusieurs individus d'âges différents ont été trouvés dans la même carrière.
51¦Titanosaure géant, l'un des plus grands animaux terrestres connus. Un ouvrier de ferme l'a trouvé et le musée Egidio Feruglio l'a fouillé.¦Titan de Patagonie¦On connaît au moins six individus, tous de jeunes adultes.¦On lui a d'abord donné 37 m ; les études suivantes parlent d'environ 31 m et de 50 à 60 tonnes.¦Son fémur mesure presque 2,4 m.
52¦Pendant presque 50 ans, on n'a connu que ses bras de 2,4 m. En 2014, des squelettes plus complets ont révélé une bosse, un bec de canard et un gros ventre.¦Main horrible¦Une partie des nouveaux squelettes avait été volée, puis rendue à la Mongolie en 2014.¦Dans l'un d'eux, il y avait des restes de poisson et des pierres pour broyer la nourriture.¦Beaucoup de ses os étaient creux, ce qui allégeait son énorme corps.
53¦Ptérosaure à grosse tête et à deux types de dents, d'où son nom. Mary Anning l'a trouvé et Richard Owen l'a nommé.¦Deux formes de dents¦Les dents de devant étaient longues et celles du fond, toutes petites.¦On pense aujourd'hui qu'il chassait de petits vertébrés et des insectes, plutôt que des poissons.¦C'est l'un des premiers ptérosaures trouvés hors d'Allemagne.
54¦Reptile marin prédateur à quatre nageoires. La série « Sur la terre des dinosaures » le montrait long de 25 m, mais il mesurait 6 ou 7 m.¦Dent aux côtés lisses¦L'espèce a été nommée à partir d'une seule dent.¦Il partageait la mer avec Leedsichthys, l'un des plus grands poissons de tous les temps.¦Il nageait avec quatre nageoires, comme tous les plésiosaures.
55¦Plésiosaure avec environ 72 vertèbres dans le cou. Cope l'avait reconstitué avec la tête au bout de la queue, une erreur qui a nourri sa rivalité avec Marsh.¦Reptile à plaque mince¦On ne connaît avec certitude qu'un squelette incomplet.¦Plus de la moitié de sa longueur était du cou.¦Il vivait dans la mer intérieure qui coupait l'Amérique du Nord en deux.
56¦Pliosaure géant au crâne de plus de 2 m. Son nom rappelle le titan Cronos de la mythologie grecque.¦Lézard de Cronos¦Le premier fossile, reçu en 1899, a été pris pour celui d'un ichtyosaure.¦Le squelette de l'université Harvard contient tant de plâtre qu'on l'a surnommé « Plasterosaurus ».¦On n'accepte qu'une seule espèce, K. queenslandicus.
57¦Poisson cuirassé sans vraies dents : ses mâchoires portaient des plaques osseuses tranchantes qui coupaient comme des ciseaux.¦Os de Dunkle¦Seule la partie cuirassée de l'avant se conserve bien, donc sa longueur est difficile à calculer. On parlait de 10 m ; aujourd'hui, de moins de 5 m.¦Il ouvrait la gueule en deux centièmes de seconde environ, ce qui aspirait ses proies.¦On en a trouvé des fossiles en Amérique, en Europe et au Maroc.
58¦Poisson avec un cou, des côtes robustes et des nageoires aux os proches de ceux d'une patte. C'est une pièce clé de la sortie des eaux des vertébrés.¦Grand poisson d'eau douce, en inuktitut¦Il avait des écailles et des branchies de poisson, mais aussi un cou et une tête plate de crocodile.¦Ses découvreurs ont cherché exprès dans des roches du bon âge pour trouver un tel animal.¦Il pouvait s'appuyer sur ses nageoires dans l'eau peu profonde.
59¦Baleine primitive au corps allongé comme un serpent, avec de minuscules pattes arrière. On l'a prise pour un reptile marin, d'où son nom de « lézard roi ».¦Lézard roi¦Le nom vient d'une erreur : on pensait que c'était un reptile, et les règles interdisent de le changer.¦C'était le grand prédateur de sa mer et il chassait des baleines plus petites.¦Ses pattes arrière ne mesuraient que quelques dizaines de centimètres.
60¦Cachalot prédateur aux dents longues d'environ 36 cm au maximum, les plus grandes connues chez un animal qui s'en servait pour mordre. Son nom unit le Léviathan biblique et Herman Melville.¦De Léviathan, le monstre marin de la Bible¦On l'a d'abord appelé Leviathan, mais ce nom était déjà pris pour un mastodonte.¦Il partageait la mer avec le mégalodon.¦On a trouvé des dents semblables au Chili, en Argentine, en Afrique du Sud et en Australie.
61¦Paresseux terrestre de la taille d'un éléphant. Son squelette, envoyé d'Argentine à Madrid en 1788, a été décrit par Cuvier et se trouve toujours au musée de Madrid.¦Énorme bête¦Il pouvait se dresser sur ses pattes arrière et s'appuyer sur sa queue.¦Ce fut l'un des premiers animaux disparus à recevoir un nom scientifique, en 1796.¦C'est un cousin des paresseux actuels, qui ne pèsent que quelques kilos.
62¦Cousin géant des tatous, avec une carapace de plaques osseuses soudées et une queue cuirassée.¦Dent sculptée¦Sa carapace était faite de plus de mille plaques osseuses.¦Au début, certains de ses fossiles ont été attribués par erreur à Megatherium.¦Il a vécu avec les premiers humains d'Amérique du Sud.
63¦Rhinocéros au pelage dense et à deux cornes, dont la plus grande mesurait environ 1 m. À Starunia (Ukraine actuelle), on a trouvé en 1907 un spécimen conservé dans l'ozokérite, une cire naturelle.¦Dent creuse (Coelodonta)¦Il figure sur des peintures rupestres, comme celles de la grotte Chauvet, en France.¦Il avait une grande bosse sur les épaules et mangeait surtout de l'herbe.¦On a trouvé des corps momifiés dans la glace de Sibérie.
64¦Il portait les plus grands bois connus chez un cerf, jusqu'à 3,6 m d'une pointe à l'autre. On l'appelle « élan irlandais » à cause des restes trouvés dans les tourbières d'Irlande.¦Grande corne (Megaloceros)¦Ce n'était pas un élan : ses plus proches cousins vivants sont les daims.¦Les mâles perdaient leurs bois et les refaisaient chaque année.¦Les restes les plus récents, vieux d'environ 7 700 ans, viennent de l'ouest de la Russie.
65¦Rhinocéros sans cornes et l'un des plus grands mammifères terrestres connus. Son long cou lui permettait de manger les feuilles des cimes.¦Proche de la bête sans cornes¦Il mesurait environ 4,8 m de haut aux épaules, presque comme une girafe.¦Son crâne mesurait 1,3 m et il avait peut-être une lèvre préhensile ou une petite trompe.¦On en a trouvé des restes de la Chine aux Balkans.
66¦Marsupial prédateur au dos rayé, appelé « loup de Tasmanie ». Le dernier spécimen connu est mort au zoo de Hobart le 7 septembre 1936.¦Animal à poche et à tête de chien¦Il vivait aussi en Australie continentale et en Nouvelle-Guinée, où il a disparu il y a plus de 3 000 ans.¦Le gouvernement de Tasmanie payait des primes pour le tuer.¦Son plus proche cousin vivant n'est pas le loup, mais des marsupiaux comme le diable de Tasmanie.
67¦Oiseau marin incapable de voler ; le mot « pingouin » a d'abord été utilisé pour lui. Chassé jusqu'au bout, il a disparu sur l'île d'Eldey (Islande) en 1844.¦Pinguinus impennis : « sans plumes de vol »¦Les manchots du sud lui ressemblent, mais ils ne sont pas de la même famille.¦Il ne pondait qu'un œuf par an.¦Il se reproduisait sur très peu d'îles rocheuses, ce qui a facilité sa chasse.
68¦Sirénien géant et sans dents, mangeur d'algues. Découvert en 1741, il a été exterminé par les chasseurs en moins de 30 ans.¦Hydrodamalis gigas : « vache d'eau géante »¦Presque tout ce que l'on sait de son comportement a été écrit par Steller, naufragé sur l'île Béring.¦Elle vivait en groupes près du rivage et nageait lentement, ce qui a facilité sa chasse.¦C'était une cousine du dugong, qui mesure environ 3 m.
69¦Oiseau incapable de voler, le plus haut de tous les temps. Chassé par les premiers habitants, il a disparu en quelques siècles. Son grand prédateur était l'aigle de Haast.¦Oiseau terrible (Dinornis)¦Les femelles étaient bien plus grandes que les mâles.¦Il n'avait plus la moindre trace d'ailes.¦En 1839, Richard Owen a déduit l'existence d'un oiseau géant à partir d'un seul morceau d'os.
70¦On le croyait disparu depuis 66 millions d'années, jusqu'à ce qu'on en pêche un en Afrique du Sud en 1938. C'est un « fossile vivant » d'une lignée d'environ 400 millions d'années.¦Épine creuse¦Il y a deux espèces vivantes : celle de l'ouest de l'océan Indien et celle d'Indonésie, reconnue dans les années 1990.¦Il est plus proche de nous que d'une sardine : c'est un poisson à nageoires charnues.¦Il donne naissance à des petits vivants et peut vivre environ un siècle.
71¦Le plus grand animal de tous les temps, plus grand que n'importe quel dinosaure. Elle se nourrit de krill et son cœur pèse plus de 150 kg.¦Balaenoptera musculus : « baleine à aileron »¦Le record confirmé est d'environ 30 m, et les plus grosses approchent 200 tonnes.¦Un petit mesure environ 7 m à la naissance.¦La chasse du XXe siècle l'a presque fait disparaître.
72¦Grand prédateur souvent comparé au mégalodon, sans en être le descendant : le mégalodon était bien plus grand et appartient à une autre branche (Otodus).¦Dent pointue (Carcharodon)¦Il a environ 300 dents triangulaires qui se renouvellent sans arrêt.¦Il garde une partie de son corps plus chaude que l'eau, ce qui lui permet de chasser dans des mers froides.¦Son foie peut dépasser le quart de son poids.
73¦Théropode avec une corne sur le nez et deux crêtes devant les yeux. Il vivait avec Allosaurus, qui était plus abondant.¦Lézard à corne¦Le squelette qui a servi à le nommer reste le plus complet.¦Il avait une rangée de petits os le long du dos.¦En 2000, on a nommé deux autres espèces, mais presque personne ne les accepte aujourd'hui.
74¦Le dinosaure le plus courant de la formation de Morrison : on en connaît plus de 530 spécimens. Son crâne était court et robuste, ses dents en forme de cuillère.¦Lézard à chambres¦Le nom vient des creux de ses vertèbres, qui les rendaient plus légères.¦Il mangeait surtout des plantes situées entre 2 et 5 m de haut.¦On en a trouvé de tous les âges, d'un possible embryon à un individu d'environ 40 ans.
75¦L'un des premiers grands herbivores, cousin des sauropodes. Il marchait sur ses pattes arrière.¦Sans doute « lézard large »¦Les adultes avaient des tailles très différentes : 5 m pour certains, 10 m pour d'autres.¦Ce fut le cinquième genre de dinosaure à recevoir un nom, en 1837.¦On a trouvé beaucoup de spécimens piégés dans une ancienne boue.
76¦Cératopsien avec une grande corne sur le nez et quatre à six longues pointes sur la collerette.¦Lézard à pointes¦La corne du nez pouvait atteindre 60 cm.¦La forme des pointes changeait d'un individu à l'autre.¦Ses dents, disposées en rangées, coupaient les plantes comme des ciseaux.
77¦Grand hadrosaure au large bec, contemporain de T. rex et de Triceratops jusqu'à la fin du Crétacé.¦Lézard d'Edmonton¦On connaît plusieurs « momies » qui gardent la forme de la peau.¦Une étude de 2026 a montré qu'il avait une crête charnue sur le dos et des sabots aux pattes arrière.¦Quelques spécimens exceptionnels ont pu atteindre 15 m.
78¦Cousin des tyrannosaures couvert de plumes filamenteuses. C'est le plus grand dinosaure avec des preuves directes de plumes.¦Tyran à plumes¦On en connaît trois spécimens d'âges différents.¦Ses plumes le protégeaient peut-être du froid.¦Il avait une crête sur le museau et trois doigts à chaque main.
79¦Le premier dinosaure, oiseaux exceptés, chez qui on a trouvé des plumes. C'étaient des filaments très simples.¦Aile de reptile chinoise¦Sa très longue queue avait des bandes claires et foncées.¦Le dos était foncé et le ventre clair, un camouflage fréquent chez les animaux actuels.¦C'est l'un des plus petits dinosaures adultes.
80¦Théropode espagnol avec une bosse ou une petite voile près de la hanche, formée par deux vertèbres très hautes.¦Chasseur bossu de Cuenca¦Son squelette, presque complet, est surnommé « Pepito ».¦Il conserve des marques de la peau des pieds.¦Sur l'avant-bras, il a des bosses qui pourraient être des points d'attache de plumes, mais on en discute.
81¦L'un des plus grands dinosaures d'Europe. Ses restes sont exposés à Dinópolis, à Teruel.¦Lézard de Turia (Teruel)¦Son fémur mesurait environ 2,2 m.¦On lui a d'abord donné plus de 30 m ; on pense aujourd'hui qu'il mesurait entre 25 et 30 m.¦Il a été présenté dans la revue Science en 2006.
82¦Petit cousin bipède de Triceratops, avec un bec de perroquet et de courtes cornes aux joues.¦Lézard perroquet¦C'est le dinosaure non avien avec le plus d'espèces : jusqu'à 13.¦Un spécimen garde de longs filaments sur la queue.¦On connaît des individus de tous les âges, même des petits de moins de 13 cm.
83¦Petit sauropode avec deux rangées de longues épines le long du cou et du dos.¦Lézard de La Amarga¦On n'en connaît qu'un squelette, presque complet.¦On ne sait pas si les épines étaient libres ou portaient une voile de peau.¦Son cou mesurait environ 2,4 m, ce qui est court pour un sauropode.
84¦Sauropode au cou court et au museau très large, avec plus de 500 dents pour manger des plantes au ras du sol.¦Reptile du Niger¦Il changeait chaque dent environ tous les 14 jours.¦Les os de son crâne étaient très fins.¦Il vivait au même endroit que le crocodile géant Sarcosuchus.
85¦Dinosaure cuirassé qui semble endormi : on conserve l'armure en place, la peau et même son dernier repas.¦Bouclier du nord¦C'est le conducteur d'une pelleteuse qui l'a trouvé dans une mine.¦Il était roux, d'après les pigments conservés.¦Son dernier repas se composait surtout de fougères.
86¦Le premier ptérosaure connu de la science. Son nom a donné le mot « ptérodactyle ».¦Doigt ailé¦L'aile était portée par un quatrième doigt très long.¦Collini ne savait pas ce que c'était et pensait qu'il nageait peut-être ; Cuvier a compris qu'il volait.¦Ce n'était pas un dinosaure.
87¦Ichtyosaure géant du Trias. Dans le Nevada, on a trouvé les restes d'au moins 37 individus.¦Lézard des monts Shoshone¦On peut voir ses fossiles dans le parc Berlin–Ichthyosaur.¦C'est le fossile officiel de l'État du Nevada.¦Il a vécu bien avant les baleines, mais a atteint une taille semblable.
88¦La plus grande tortue connue. Au lieu d'une carapace rigide, elle avait une couverture proche du cuir.¦Tortue dominante¦Son bec crochu lui servait à chasser en mer.¦On ne la connaît que dans des roches d'Amérique du Nord appelées Pierre Shale.¦On la croyait proche de la tortue luth, mais on la place aujourd'hui sur une autre branche.
89¦Cousin géant des crocodiles, deux fois plus long qu'un crocodile du Nil.¦Crocodile de chair¦Il avait une bosse creuse au bout du museau.¦Il vivait aussi au Brésil, quand l'Afrique et l'Amérique du Sud étaient presque unies.¦Ce n'était pas un ancêtre direct des crocodiles actuels.
90¦Le plus grand boa connu, de plus d'une tonne. Il vivait dans l'une des premières forêts tropicales d'Amérique.¦Boa titanesque¦Ses restes ont été trouvés dans une mine de charbon à ciel ouvert.¦On a recueilli 186 fossiles de l'animal.¦Il se nourrissait peut-être en grande partie de poisson.
91¦Cousin lointain des mammifères qui a survécu à la plus grande extinction de l'histoire et est devenu très abondant.¦Lézard pelle¦On l'a trouvé en Afrique du Sud, en Inde, en Chine, en Russie et en Antarctique : une preuve que les continents étaient unis.¦Il n'avait que deux dents, en forme de défenses, et un bec.¦Il creusait sans doute des terriers.
92¦Le grand prédateur d'avant les dinosaures, avec des crocs en sabre. C'était un cousin lointain des mammifères.¦Du nom du géologue Alexandre Inostrantsev¦En 2023, on a présenté des restes trouvés en Afrique du Sud, très loin de la Russie.¦Il appartient aux gorgonopsiens, les premiers animaux à dents de sabre.¦Son groupe a disparu avec la grande extinction du Permien.
93¦Insecte proche d'une libellule et grand comme une mouette. Il chassait d'autres insectes en vol.¦Grandes nervures, celles de ses ailes¦Ce n'était pas une vraie libellule, mais un groupe proche aujourd'hui disparu.¦On le croyait si grand grâce à l'oxygène de l'air, mais une étude de 2026 en doute.¦Les fossiles viennent de mines de charbon.
94¦Mille-pattes géant, le plus grand arthropode terrestre connu.¦Côte articulée¦Il a laissé des traces larges de 50 cm au maximum.¦Il vivait en Europe et en Amérique du Nord.¦En 2024, on a enfin décrit sa tête, à partir de jeunes spécimens.
95¦Scorpion de mer géant, le plus grand arthropode connu.¦Aile de Jaekel¦Sa taille a été calculée à partir d'une seule pince d'environ 46 cm.¦Malgré son surnom, ce n'était pas un scorpion.¦Il y a des espèces en Allemagne et aux États-Unis.
96¦L'un des plus grands animaux du Cambrien et l'un des premiers grands prédateurs.¦Crevette étrange¦On a décrit ses parties séparément : les bras comme une crevette, la bouche comme une méduse et le corps comme une éponge ou un ver.¦Il avait des yeux composés de milliers de lentilles.¦Il nageait en ondulant des volets sur les côtés du corps.
97¦Poisson cartilagineux aux dents en spirale, comme une scie circulaire dans la mâchoire inférieure.¦Scie en spirale¦Pendant un siècle, on n'a pas su où placer la spirale : on l'a dessinée sur le museau, la queue et le dos.¦Ce n'était pas un requin : il est plus proche des chimères.¦Il mangeait sans doute des animaux mous, comme des calmars.
98¦L'oiseau volant le plus lourd connu, cousin lointain des condors.¦Oiseau d'Argentine¦Seul Pelagornis sandersi, un oiseau marin, avait une plus grande envergure.¦Il planait en profitant des courants d'air.¦Il pesait environ cinq fois plus qu'un condor actuel.
99¦Espèce humaine très proche de la nôtre. Il fabriquait des outils, utilisait le feu et enterrait certains de ses morts.¦Humain de la vallée de Neander¦Les personnes dont les ancêtres viennent d'en dehors de l'Afrique ont environ 2 % d'ADN néandertalien.¦Son cerveau était aussi grand que le nôtre.¦La péninsule Ibérique fut l'un de ses derniers refuges.
100¦Ancêtre ou proche parent des humains. Il marchait debout, mais son cerveau était petit. Lucy est son squelette le plus célèbre.¦Singe du sud de l'Afar¦Lucy doit son nom à une chanson des Beatles que l'on écoutait au campement.¦Les empreintes de Laetoli (Tanzanie) montrent que l'on marchait déjà sur deux jambes il y a 3,6 millions d'années.¦On conserve environ 40 % du squelette de Lucy.
101¦Minuscule animal du Cambrien, avec des pattes molles terminées par des griffes et deux rangées d'épines sur le dos. C'est un cousin des vers de velours actuels.¦Hallucination, à cause de son aspect si étrange¦On l'a d'abord dessiné à l'envers : on croyait qu'il marchait sur ses épines.¦Pendant des décennies, on n'a pas su non plus où était la tête. La réponse est venue en 2015, quand on a trouvé ses yeux et ses dents.¦On ne sait pas avec certitude ce qu'il mangeait ; peut-être des éponges ou des restes.
102¦Elle avait cinq yeux et une trompe souple terminée par une pince, qui portait sans doute la nourriture à la bouche.¦D'après le col d'Opabin, dans les Rocheuses canadiennes¦Quand on a présenté sa reconstruction en 1972, le public a éclaté de rire.¦C'est une cousine lointaine des insectes, des araignées et des crabes.¦Elle nageait en bougeant les nageoires de ses côtés.
103¦Le plus grand trilobite complet connu. La plupart des trilobites ne mesuraient que quelques centimètres.¦Extrémités égales, car la tête et la queue se ressemblent¦On l'a trouvé sur la côte de la baie d'Hudson, un lieu très froid qui était alors près de l'équateur.¦Les trilobites ont été parmi les premiers animaux aux yeux complexes, faits de cristaux de calcite.¦Beaucoup de trilobites s'enroulaient comme des cloportes pour se protéger.
104¦Grand amphibien à la tête énorme et au corps robuste. Ce fut l'un des plus grands prédateurs de terre et d'eau douce de son époque.¦Visage allongé¦En plus des dents de la mâchoire, il avait des dents au palais pour retenir les poissons.¦Ses pattes courtes et fortes lui permettaient de marcher sur terre, mais il dépendait de l'eau.¦Il partageait son territoire avec Dimetrodon.
105¦Amphibien à la tête en forme de boomerang. Il vivait au fond des rivières et des lacs.¦Double tige, à cause de ses vertèbres¦D'après des essais de maquettes en soufflerie, sa tête agissait comme une aile et l'aidait à monter vite dans l'eau.¦Les petits avaient une tête presque normale : les « cornes » grandissaient avec l'âge.¦On a trouvé des groupes dans des terriers de boue, certains mordus par Dimetrodon.
106¦L'un des premiers reptiles retournés vivre dans l'eau. Il est célèbre car c'est une des preuves que les continents bougent.¦Lézard intermédiaire¦On trouve ses fossiles en Afrique et en Amérique du Sud, séparées aujourd'hui par un océan qu'il n'aurait pas pu traverser.¦Alfred Wegener s'en est servi comme preuve de la dérive des continents.¦Il avait de nombreuses dents fines comme des aiguilles pour attraper de petits crustacés.
107¦Reptile au cou trois fois plus long que le tronc. Il chassait sans doute poissons et calmars à l'affût, sous l'eau.¦Celui aux longues vertèbres¦Son cou n'avait que 13 vertèbres, mais très longues.¦En 1923, on l'a publié comme un reptile volant, car on avait pris ses vertèbres pour des os d'aile.¦Une étude de 2023 a décrit deux cous arrachés d'un coup de dents.
108¦Proche parent des ancêtres des mammifères, avec une tête de chien et des dents de plusieurs types.¦Mâchoire de chien¦Il avait des incisives, des canines et des molaires, comme les mammifères.¦On trouve ses fossiles sur des continents aujourd'hui séparés : la preuve qu'ils étaient unis.¦Sa tête mesurait environ 30 cm, beaucoup pour son corps.
109¦L'un des plus grands carnivores de son époque. Il avait une crête qui traversait le front d'un côté à l'autre.¦Lézard à crête gelée¦Ce fut le premier dinosaure carnivore trouvé en Antarctique.¦On l'a surnommé « Elvisaurus », car sa crête rappelle la banane d'Elvis Presley.¦L'Antarctique n'était pas gelé à l'époque : il y avait des forêts.
110¦Petit cousin de Stegosaurus, avec des plaques sur le cou et de longues pointes du milieu du dos jusqu'à la queue.¦Lézard à pointes¦D'après une étude avec des modèles numériques, sa queue frappait assez fort pour casser des os.¦À Tendaguru, des centaines de personnes ont travaillé de 1909 à 1913 et portaient les os à pied jusqu'à la côte.¦Une bonne partie de ses fossiles a été perdue pendant la Seconde Guerre mondiale.
111¦Cousin de Spinosaurus et de Baryonyx, au museau long et étroit pour attraper des poissons.¦Celui qui imite un crocodile¦Il avait plus de cent dents, courbées vers l'arrière.¦La griffe du pouce était une énorme faucille.¦Il vivait au même endroit que Nigersaurus et le crocodile géant Sarcosuchus.
112¦Le grand prédateur d'Amérique du Nord des millions d'années avant T. rex. Il avait une crête de muscle et de peau le long du dos.¦Lézard à hautes épines¦Les épines de ses vertèbres mesuraient plus de deux fois la hauteur de l'os.¦Les célèbres empreintes de la rivière Paluxy (Texas) sont peut-être les siennes.¦Ses bras étaient courts mais très forts, avec trois griffes.
113¦Dinosaure à bec de canard avec une crête ronde et creuse, semblable à un casque.¦Lézard à casque¦L'air passait par les tubes de la crête et produisait sans doute des sons graves.¦On conserve des spécimens dont la peau est marquée dans la roche.¦En 1916, un navire qui portait des fossiles de ce type à Londres a été coulé par la marine allemande.
114¦Petit théropode espagnol, ancien cousin des dinosaures à allure d'autruche.¦Celui qui imite un pélican¦Il avait environ 220 dents, plus que tout autre théropode connu.¦Il conserve des traces d'une poche à la gorge, comme celle d'un pélican, et une petite crête molle.¦On l'a trouvé dans le même gisement que Concavenator.
115¦Cousin géant des crocodiles qui vivait des deux côtés de la mer qui coupait l'Amérique du Nord.¦Crocodile terrible¦Des os de dinosaures et des carapaces de tortues portent les marques de ses dents.¦On lui donnait jusqu'à 12 m. Une étude de 2025 a mesuré environ 7,7 m chez un spécimen, mais il y en a eu de plus grands.¦La même étude propose qu'il tolérait l'eau salée, et qu'il aurait ainsi traversé la mer.
116¦La plus grande ammonite connue : une cousine des calmars et des pieuvres dans une coquille en spirale plus haute que bien des gens.¦D'après le lieu où on l'a trouvée, Seppenrade¦Il manque une partie de la coquille au spécimen le plus célèbre ; entier, il mesurerait environ 2 m.¦Les ammonites remplissaient de gaz les loges de leur coquille pour flotter.¦Elles ont disparu lors de la même extinction que les dinosaures.
117¦Oiseau marin à dents qui ne pouvait pas voler. Il plongeait pour pêcher en se poussant avec les pattes.¦Oiseau de l'Ouest¦Ses ailes étaient minuscules, presque inutiles.¦Ses dents ont aidé à démontrer que les oiseaux viennent des reptiles.¦Sur terre, il se déplaçait très mal : il ne sortait sans doute que pour nicher.
118¦Ptérosaure géant au cou court et très fort. Il était peut-être le plus grand prédateur d'une île pleine de dinosaures nains.¦Aile de Hațeg¦Au début, on a pris ses os pour ceux d'un dinosaure carnivore.¦On n'a pas trouvé de grands dinosaures carnivores sur son île : il occupait peut-être leur place.¦On connaît très peu d'os, et sa taille est donc une estimation.
119¦Oiseau géant qui ne volait pas, au bec énorme. Ce fut l'un des plus grands animaux d'Europe après la disparition des dinosaures.¦Oiseau de Gaston¦Pendant des années, on l'a dessiné chassant de petits chevaux, mais l'analyse de ses os indique qu'il mangeait des plantes.¦Il se servait sans doute de son bec pour casser des fruits et des graines dures.¦C'est un cousin des canards et des poules, pas des autruches.
120¦Ancêtre ou cousin des baleines qui avait encore des pattes. Il vivait entre l'eau et la terre, un peu comme un crocodile.¦Baleine qui marche et qui nage¦Il nageait en bougeant le dos de haut en bas, comme les loutres.¦L'analyse de ses dents indique qu'il passait de l'eau douce à l'eau salée.¦Sous l'eau, il entendait en partie grâce à sa mâchoire, comme les dauphins actuels.
121¦Mammifère de la taille d'un rhinocéros, avec six bosses osseuses sur la tête et deux canines longues comme des sabres.¦Bête des monts Uinta¦Son cerveau était très petit pour sa taille.¦Marsh et Cope se sont disputés pour lui donner un nom, et il en a reçu beaucoup.¦Malgré ses canines, il ne mangeait que des plantes.
122¦Cousin des éléphants aux défenses placées sur la mâchoire du bas et courbées vers le sol.¦Bête terrible¦On ne sait pas bien à quoi servaient ces défenses ; peut-être à écarter ou à casser des branches.¦Au début, on a dessiné sa mâchoire à l'envers, car personne n'avait rien vu de tel.¦Il était plus haut qu'un éléphant d'Afrique actuel.
123¦Le plus grand mammifère carnivore d'Australie. Ce n'était pas un lion, mais un cousin des koalas et des wombats.¦Lion à poche et bourreau¦Pour sa taille, sa morsure était l'une des plus fortes chez les mammifères.¦À la place des canines, il se servait de deux grandes incisives et de longues molaires en forme de lames.¦Des marques de griffes dans des grottes montrent qu'il grimpait très bien.
124¦Le plus grand marsupial de tous les temps : un cousin des wombats de la taille d'un hippopotame.¦Deux dents de devant¦D'après l'analyse d'une dent, il migrait chaque année, ce qu'aucun marsupial actuel ne fait.¦Il portait ses petits dans une poche, comme les kangourous.¦Il a côtoyé pendant des milliers d'années les premiers humains d'Australie.
125¦Le plus grand singe connu. C'était un cousin des orangs-outans.¦Singe géant¦On l'a découvert dans une pharmacie de Hong Kong, où l'on vendait ses dents comme « os de dragon ».¦On ne connaît que quatre mâchoires et près de 2 000 dents : sa taille est donc une estimation.¦Il a disparu quand les forêts ont changé et qu'il n'a pas su s'adapter à une autre nourriture, selon une étude de 2024.
126¦Théropode au museau court et aux bras minuscules. C'était le grand prédateur de Madagascar à la fin du Crétacé.¦Lézard de Mahajanga (Madagascar)¦Plusieurs os de Majungasaurus portent des marques de dents de sa propre espèce : ils se mangeaient entre eux, vivants ou déjà morts.¦Il avait une bosse d'os, comme une corne courte, au sommet de la tête.¦Pendant des années, un morceau de son crâne a été attribué à un dinosaure à tête bombée.
127¦Le premier dinosaure à recevoir un nom scientifique, en 1824, quand le mot « dinosaure » n'existait pas encore.¦Grand lézard¦Au début, on l'imaginait comme un énorme lézard marchant à quatre pattes.¦C'est l'un des trois animaux avec lesquels Richard Owen a créé le groupe des dinosaures en 1842.¦Pendant plus d'un siècle, on a appelé Megalosaurus presque tous les grands théropodes mal connus.
128¦Cousin d'Oviraptor, à bec et sans dents. On a trouvé des spécimens fossilisés assis sur leurs œufs.¦Seigneur du bûcher funéraire, une figure bouddhiste¦Le spécimen le plus célèbre, surnommé « Big Mama », est mort les bras ouverts autour du nid.¦Il plaçait les œufs en cercles et laissait le centre libre pour ne pas les écraser.¦Beaucoup de dessins d'Oviraptor s'inspirent en fait de fossiles de Citipati ou de ses cousins.
129¦Le plus grand des dinosaures à bec proches d'Oviraptor. Presque tous ses cousins avaient la taille d'une personne ou moins.¦Voleur géant¦On l'a découvert par hasard en 2005, pendant le tournage d'un documentaire sur un autre dinosaure.¦Les lignes de croissance de ses os indiquent qu'il est mort vers 11 ans et n'avait pas fini de grandir.¦Il a peut-être pondu les œufs énormes, de presque un demi-mètre, trouvés en Asie.
130¦Petit dinosaure à plumes, aux longues pattes et aux bras très courts terminés par une seule grande griffe.¦Une seule griffe¦Chaque main avait une griffe d'environ 7,5 cm ; les autres doigts avaient presque disparu.¦On pense qu'il ouvrait avec sa griffe les nids de termites, comme un fourmilier.¦Au début, il s'appelait Mononychus, mais un scarabée portait déjà ce nom.
131¦L'un des titanosaures géants les mieux connus : on conserve environ la moitié de son squelette.¦Il ne craint rien¦La première étude lui donnait 59 tonnes ; d'autres, avec des modèles en 3D, descendent bien en dessous de 40.¦Le spécimen le plus complet grandissait encore quand il est mort.¦On n'a pas trouvé le crâne, ce qui est courant chez les sauropodes.
132¦Sauropode chinois célèbre pour son cou, qui pouvait représenter la moitié de tout son corps.¦Lézard de Mamenxi, à cause d'une erreur en notant le lieu¦Une étude de 2023 a calculé que le cou de l'une de ses espèces, M. sinocanadorum, mesurait environ 15 m.¦Ses vertèbres étaient pleines d'air, ce qui rendait le cou bien plus léger.¦Le premier squelette est apparu sur le chantier d'une route.
133¦Sauropode au cou court pour son groupe, avec une massue d'os au bout de la queue.¦Lézard de Shu, l'ancien nom du Sichuan¦La massue portait deux paires de pointes courtes. On l'a découverte des années après le reste de l'animal.¦On en connaît une vingtaine de spécimens, dont plusieurs presque complets : c'est l'un des sauropodes les mieux connus.¦Des étudiants ont trouvé les premiers os en 1977, au bord d'une route.
134¦L'un des plus anciens stégosaures, bien plus petit que Stegosaurus, qui a vécu 10 ou 15 millions d'années plus tard.¦Lézard de Huayang, un autre nom ancien du Sichuan¦Il avait des dents au bout du museau, là où Stegosaurus n'avait qu'un bec.¦Ses pattes avant étaient presque aussi longues que ses pattes arrière.¦Il portait des plaques étroites sur le dos et des pointes sur la queue.
135¦Cousin de Triceratops qui, à la place d'une corne sur le nez, avait une épaisse bosse d'os rugueuse.¦Lézard au nez épais¦On connaît trois espèces. L'une vivait en Alaska, où l'hiver apportait des mois d'obscurité.¦L'une des espèces porte le nom d'Al Lakusta, le professeur qui a trouvé en 1974 un gisement avec beaucoup d'individus réunis.¦C'est le héros du film « Sur la terre des dinosaures » (2013).
136¦Cousin d'Iguanodon avec une voile ou une bosse le long du dos, portée par de très hautes épines des vertèbres.¦Lézard courageux¦On ne sait pas si les épines portaient une fine voile ou une bosse avec des réserves de graisse.¦Il partageait son territoire avec Suchomimus et le crocodile géant Sarcosuchus.¦Il avait le museau large et plat, semblable à celui d'un canard.
137¦Le plus grand dinosaure à bec de canard connu, et l'un des plus grands animaux terrestres en dehors des sauropodes.¦Lézard du Shandong¦Son crâne mesurait à lui seul 1,63 m de long.¦Les premiers os sont apparus en 1964, alors qu'on cherchait du pétrole.¦Comme les autres hadrosaures, il broyait les plantes avec des centaines de dents serrées les unes contre les autres.
138¦Petit herbivore qui vivait à l'intérieur du cercle polaire, quand l'Australie était bien plus au sud et passait une partie de l'hiver dans le noir.¦Lézard de Leaellyn¦Il porte le nom de Leaellyn, la fille des scientifiques qui l'ont décrit.¦Ses yeux étaient grands, peut-être pour voir avec peu de lumière, mais le crâne connu est celui d'un jeune.¦Il avait une queue immense par rapport à la taille de son corps.
139¦Reptile qui vivait entre la mer et la côte, un peu comme un phoque, ancien cousin des plésiosaures.¦Faux lézard¦Il avait des dents fines qui s'emboîtaient comme un piège pour retenir les poissons.¦En Chine, on a trouvé les marques de ses « rames » au fond d'une mer du Trias.¦Ses pattes avaient encore des doigts, peut-être unis par une membrane.
140¦Reptile marin robuste qui mangeait des animaux à coquille : il les arrachait avec les dents de devant et les broyait avec celles du fond.¦Dent plate¦Ses dents étaient si étranges qu'on les a d'abord prises pour celles d'un poisson.¦Ses os épais l'aidaient à couler et à rester au fond.¦D'autres placodontes, ses cousins, ont fini par avoir une carapace semblable à celle des tortues.
141¦Ptérosaure à longue queue, terminée par un petit gouvernail de peau, avec des dents vers l'avant pour attraper les poissons.¦Museau à bec¦Un fossile célèbre montre un Rhamphorhynchus accroché à un grand poisson, Aspidorhynchus : ils sont morts ensemble.¦Certains fossiles gardent des restes de poissons dans l'estomac.¦On en connaît plus de cent spécimens, des petits aux adultes.
142¦Ptérosaure à l'énorme crête sur la tête, portée par deux tiges d'os et faite surtout de tissus mous.¦Doigt de Tupã, le tonnerre dans la tradition tupi¦La crête occupait environ cinq sixièmes de la tête vue de profil.¦En 2022, on a étudié un spécimen avec des plumes de types et de couleurs différents sur la crête.¦De cette espèce, on ne connaît presque que des crânes : sa taille est donc une estimation.
143¦Il mangeait comme un flamant : il filtrait l'eau avec un millier de dents fines comme des soies.¦Aile du sud¦Les dents de la mâchoire inférieure étaient longues et souples, et le bec se courbait vers le haut.¦On a trouvé des centaines de fossiles, dont des petits et même un œuf avec son embryon.¦On le dessine parfois en rose, comme les flamants, mais rien ne le prouve.
144¦L'un des « oiseaux de terreur » : de grands chasseurs incapables de voler qui ont vécu en Amérique du Sud pendant des millions d'années.¦D'un esprit en forme d'oiseau des Tehuelches¦Il a le plus grand crâne connu chez un oiseau : 71,6 cm.¦Les os de ses pattes, longs et fins, indiquent qu'il courait bien.¦Ses plus proches cousins vivants sont les cariamas, des oiseaux sud-américains à longues pattes.
145¦Oiseau incapable de voler et l'un des plus lourds de tous les temps. Il a disparu des siècles après l'arrivée des humains à Madagascar.¦Oiseau haut (Aepyornis)¦Il pondait les plus gros œufs connus : certains valent environ 150 œufs de poule.¦Son plus proche cousin vivant est le kiwi de Nouvelle-Zélande, d'après l'ADN.¦On trouve encore des coquilles de ses œufs sur les plages de Madagascar.
146¦Mammifère connu par un seul crâne géant, de 83 cm. Pendant des décennies, on l'a dessiné comme un énorme loup.¦Chef d'Andrews, pour Roy Chapman Andrews¦C'était un cousin des hippopotames, des baleines et des entélodontes, pas des loups.¦Le crâne a été trouvé en 1923 et reste le seul certain.¦Comme le reste du corps manque, les tailles que l'on donne ne sont que des suppositions.
147¦L'un des plus grands ours ayant existé. Dressé sur ses pattes arrière, il dépassait 3 mètres.¦Dent d'ours (Arctodus)¦On l'imaginait comme un chasseur très rapide, mais une étude de 2010 a conclu qu'il mangeait de tout.¦Les mâles pouvaient peser presque le double des femelles.¦Son plus proche cousin vivant est l'ours à lunettes, des Andes.
148¦Canidé robuste, un peu plus lourd que le loup gris. Rien qu'à La Brea, on a trouvé les restes de milliers d'individus.¦Loup sinistre¦En 2021, son ADN a montré que ce n'était pas un vrai loup : sa branche s'est séparée il y a plus de 5 millions d'années.¦En 2025, une entreprise a présenté comme « loups sinistres » trois loups gris avec quelques gènes modifiés.¦Sa morsure était plus forte que celle du loup gris.
149¦Cousin lointain des éléphants et des mammouths. Plus bas et plus robuste qu'un mammouth, il vivait surtout dans les forêts.¦Dent en forme de mamelon (mastodonte)¦Ses molaires avaient des pointes pour broyer branches et feuilles ; celles des mammouths étaient plates, pour l'herbe.¦En 1739, des soldats français ont ramassé ses os dans le Kentucky et les ont envoyés à Paris.¦Thomas Jefferson croyait qu'il pouvait en rester des vivants dans l'ouest de l'Amérique du Nord.
150¦Rhinocéros géant surnommé « licorne de Sibérie » à cause de la grande corne qu'on lui prêtait sur le front.¦Bête à plaques, pour ses dents¦On n'a jamais trouvé la corne. Une étude de 2021 propose qu'il n'avait sur le front qu'un coussinet dur.¦On le croyait disparu depuis 200 000 ans, jusqu'à ce qu'en 2018 on date des os de 39 000 ans : il a côtoyé des humains.¦Ses molaires poussaient toute sa vie, car l'herbe les usait beaucoup.
151¦Cousin de la girafe au cou court, au corps robuste et aux grandes cornes larges sur la tête.¦Bête de Shiva, le dieu hindou¦Au début, on pensait qu'il reliait les ruminants aux éléphants.¦Il avait deux petites cornes au-dessus des yeux et deux autres, d'environ 70 cm, plus en arrière.¦Un modèle de 2016 a calculé qu'il pesait plus d'une tonne : l'un des plus grands ruminants connus.
152¦L'espèce humaine qui a existé le plus longtemps : presque deux millions d'années. Son corps ressemblait au nôtre et elle fut l'une des premières à sortir d'Afrique.¦Humain dressé¦Le « garçon du Turkana », trouvé au Kenya en 1984, est l'un des squelettes humains anciens les plus complets.¦Il fabriquait des haches de pierre taillées sur les deux faces.¦Les derniers connus ont vécu à Java il y a 117 000 à 108 000 ans.
153¦Une espèce humaine d'un mètre de haut qui vivait sur une île d'Indonésie. On l'a surnommée « hobbit ».¦Humain de Flores¦Son cerveau avait la taille de celui d'un chimpanzé, mais il utilisait des outils de pierre.¦Il vivait avec des éléphants nains, des cigognes géantes et des dragons de Komodo.¦Il descend sans doute d'Homo erectus, devenu petit en vivant sur une île.
154¦Sans doute le plus grand poisson osseux de tous les temps. Il était paisible : il filtrait l'eau pour manger du plancton, comme le requin-baleine.¦Poisson de Leeds, pour Alfred Leeds¦On n'a jamais trouvé de squelette complet, et on lui a donné jusqu'à presque 30 m.¦Les anneaux de croissance de ses os indiquent qu'il vivait au moins 40 ans.¦« Problematicus » vient de la difficulté à comprendre ses os brisés.
155¦Poisson prédateur au corps allongé et aux dents comme des crocs, visibles même la bouche fermée.¦Rayon en forme d'épée, pour sa nageoire¦Un fossile célèbre garde à l'intérieur un autre poisson entier de presque 2 m : il est peut-être mort de l'avoir avalé.¦Il vivait dans la mer qui coupait l'Amérique du Nord en deux, avec mosasaures et plésiosaures.¦On a aussi trouvé ses restes en Europe et en Australie.
156¦L'un des premiers animaux à pattes. Il passait beaucoup de temps dans l'eau, mais pouvait se traîner sur la terre.¦Toit de poisson, pour les os de son crâne¦Ses pattes arrière avaient sept doigts, et non cinq.¦Un modèle 3D de 2012 a montré qu'il ne pouvait pas marcher comme une salamandre : il avançait en s'appuyant sur ses pattes avant.¦Il gardait une nageoire à la queue, comme les poissons.
157¦Cousin géant d'Anomalocaris qui ne chassait pas : il filtrait l'eau pour manger du plancton, comme certaines baleines aujourd'hui.¦Casque d'Ægir, le dieu nordique de la mer¦Ce fut l'un des plus grands animaux de son époque.¦Le nom de l'espèce rend hommage à Mohamed Ben Moula, le chercheur de fossiles qui l'a trouvé.¦Il avait deux rangées de nageoires sur les côtés, un indice sur l'origine des pattes des arthropodes.
158¦Animal semblable à un ver plat qui nageait en ondulant. C'est un ancien cousin de tous les animaux à colonne vertébrale.¦Du mont Pika, au Canada¦Au début, on l'a classé comme un ver, cousin des lombrics.¦Il avait des muscles en blocs, comme ceux des poissons.¦Il avait deux petits tentacules sur la tête, et on ne lui a pas vu d'yeux.
159¦Un ovale plat à rayures, comme un paillasson. C'est l'un des plus anciens animaux connus.¦De Ben Dickinson, directeur des mines d'Australie-Méridionale¦En 2018, on a trouvé dans un fossile des restes de cholestérol, la graisse typique des animaux : cela a confirmé que c'en était un.¦On ne lui voit ni bouche, ni yeux, ni pattes. Il absorbait peut-être sa nourriture par-dessous.¦Des marques indiquent qu'il se posait à un endroit, mangeait, puis allait ailleurs.
160¦Grand chasseur du Trias. Il ressemblait à un dinosaure carnivore, mais c'était un cousin des crocodiles.¦Crocodile de Post, une ville du Texas¦Il a côtoyé les premiers dinosaures, alors bien plus petits que lui.¦Ses bras courts font penser qu'il marchait surtout sur deux pattes.¦Son groupe a disparu à la fin du Trias, et les dinosaures ont pris sa place.
161¦Il ressemblait à un félin à dents de sabre, mais c'était un cousin des marsupiaux. Les deux groupes sont arrivés à la même forme séparément.¦Couteau à poche¦Les racines de ses canines montaient au-dessus des yeux.¦La mâchoire inférieure avait deux étuis d'os où reposaient les canines.¦Une étude de 2020 propose qu'il ne chassait pas avec ses canines, mais ouvrait des animaux déjà morts.
162¦Le plus grand rongeur connu. On n'a trouvé que son crâne, long de 53 cm.¦De José Artigas, héros national de l'Uruguay¦C'était un cousin du pacarana, un rongeur sud-américain de la taille d'un petit chien.¦Ses incisives supportaient bien plus de force que celle de sa morsure : il s'en servait peut-être pour creuser ou se défendre, comme des défenses d'éléphant.¦Le crâne est apparu en 1987 et a passé des années dans un musée avant d'être étudié.
163¦Le plus grand lézard terrestre connu, cousin du dragon de Komodo. Il vivait en Australie avec des marsupiaux géants.¦Grand vagabond (Megalania)¦Il n'existe aucun squelette complet, et les estimations de sa taille varient donc beaucoup.¦Il avait peut-être du venin, comme le dragon de Komodo, mais on n'a pas pu le démontrer.¦Les premiers habitants de l'Australie l'ont peut-être vu.
164¦Cousin lointain des mammifères, de la taille d'un taureau, avec des cornes d'os sur les côtés et le dessus de la tête.¦Crocodile couronné¦On conserve des marques de sa peau : elle était lisse, sans écailles ni poils.¦Son crâne mesurait environ 65 cm.¦Les cornes servaient sans doute à parader ou à se mesurer aux rivaux.
165¦Herbivore trapu, cousin lointain des mammifères, à l'os du front très épais.¦Visage de veau¦Ils se poussaient peut-être avec la tête, comme certains animaux à cornes aujourd'hui.¦En 2017, on a scanné un crâne avec des rayons X très puissants pour voir comment il protégeait le cerveau des chocs.¦Il a vécu en Afrique du Sud des millions d'années avant les premiers dinosaures.
166¦Un ours énorme de l'âge de glace qui passait l'hiver dans les grottes. Malgré sa taille, il mangeait surtout des plantes.¦Ours des cavernes¦Certaines grottes contiennent les os de centaines d'ours : beaucoup sont morts pendant leur hibernation.¦Il était plus grand que presque tous les ours bruns actuels.¦Son ADN vit encore : les ours bruns en portent un peu, car les deux espèces se sont croisées.
167¦Proche cousin du lion actuel, adapté au froid. Les humains de l'âge de glace l'ont peint dans les grottes.¦Panthère des cavernes¦En Sibérie, on a trouvé des petits congelés, avec la peau et les poils conservés.¦Sur les peintures de la grotte Chauvet, en France, les lions n'ont pas de crinière.¦Il ne vivait pas dans les grottes : son nom vient du fait qu'on y a trouvé ses os.
168¦Félin aux dents de sabre plus courtes et plus plates que celles de Smilodon, avec de longues pattes de bon coureur.¦Bête semblable¦En 2020, on a trouvé en Sibérie un petit congelé d'environ trois semaines, avec poils et moustaches.¦Ses pattes avant étaient plus longues que les pattes arrière : son dos était incliné, comme celui d'une hyène.¦Il avait à peu près la taille d'un lion, mais un corps plus léger.
169¦Le taureau sauvage dont descendent toutes les vaches. On le voit sur les peintures de Lascaux et d'Altamira.¦Bœuf primitif¦La dernière femelle est morte en 1627 dans la forêt de Jaktorów, en Pologne.¦Les humains ont commencé à le domestiquer il y a plus de 10 000 ans.¦Les taureaux étaient bien plus hauts que ceux d'aujourd'hui et leurs cornes se courbaient vers l'avant.
170¦Elle ressemblait à un chameau sans bosse, avec les narines au sommet de la tête. Charles Darwin en a trouvé les premiers os.¦Grand lama¦On a cru qu'elle avait une trompe. On pense aujourd'hui plutôt à une lèvre comme celle de l'élan ou à un museau gonflé.¦Son ADN a montré en 2017 qu'elle était une cousine lointaine des chevaux, des rhinocéros et des tapirs, pas des lamas.¦Sa lignée s'est séparée de celle des chevaux il y a environ 66 millions d'années.
171¦Un herbivore lourd, entre rhinocéros et hippopotame, qui n'a existé qu'en Amérique.¦Dent en arc¦Charles Darwin a acheté son crâne à un fermier d'Uruguay en 1833 pour 18 pence.¦Des enfants avaient utilisé ce crâne comme cible pour jeter des pierres et lui avaient cassé les dents.¦Ses dents courbées poussaient toute la vie.
172¦Il ressemble à un rhinocéros à deux cornes géantes, mais il était plus proche des éléphants et des lamantins.¦Bête d'Arsinoé, reine de l'Égypte antique¦Ses deux grandes cornes étaient en os et creuses à l'intérieur.¦Derrière, il avait deux autres cornes minuscules.¦Ses fossiles se trouvent près de l'endroit où se dressait le palais de la reine Arsinoé.
173¦Un cousin des chevaux avec des griffes au lieu de sabots et des bras très longs, comme un gorille géant à tête de cheval.¦Bête des cailloux¦Il marchait probablement sur les articulations des doigts, pour ne pas user ses griffes.¦Avec ses griffes, il rapprochait les branches de sa bouche.¦En 1822, Cuvier a cru qu'une de ses griffes venait d'un pangolin géant.
174¦On le surnomme « cochon de l'enfer », mais il était plus proche des hippopotames et des baleines que des cochons.¦Dent hostile ou redoutable¦Son crâne mesurait environ 90 cm de long.¦Il mangeait de tout : des plantes, des charognes et peut-être des animaux qu'il chassait.¦Il avait des bosses d'os sur les joues et la mâchoire.
175¦Un géant avec deux cornes émoussées en forme de fourche sur le nez. Il ressemble à un rhinocéros, mais il était d'une autre famille.¦Face à grandes cornes¦Ses cornes étaient en os ; celles des rhinocéros sont en kératine, comme les ongles.¦Les mâles avaient des cornes plus grandes que les femelles.¦Sa famille, les brontothères, a commencé par de petits animaux et a fini par des géants.
176¦L'un des premiers chevaux : il n'était pas plus haut qu'un petit chien.¦Cheval de l'aube¦Il avait quatre doigts à chaque patte avant et trois à chaque patte arrière, tous avec un petit sabot.¦Il mangeait des feuilles tendres dans la forêt, pas de l'herbe.¦On l'a longtemps appelé Hyracotherium.
177¦Une baleine à quatre pattes, de la taille d'un grand chien. Elle vivait entre la terre et l'eau douce.¦Baleine du Pakistan¦On sait que c'était une baleine grâce à un os de l'oreille, qui n'est aussi épais que chez les cétacés.¦Elle avait les yeux au sommet de la tête, comme les crocodiles.¦Les squelettes des musées ont été montés avec les os de plusieurs animaux.
178¦Un cousin des dauphins et des narvals à tête de morse, avec deux défenses vers l'arrière, l'une bien plus longue que l'autre.¦Cétacé qui semble marcher avec ses dents¦Chez une espèce proche, la défense droite du mâle mesurait 1,35 m ; la gauche, seulement 25 cm environ.¦Il cherchait probablement sa nourriture au fond de la mer, comme les morses.¦Il ne ressemble à aucune baleine vivante : sa tête est unique.
179¦Le plus grand kangourou connu, à la face courte et au corps très robuste.¦Dent pliée vers l'avant¦À chaque pied arrière, il n'avait qu'un seul grand doigt, semblable à un sabot.¦Il marchait peut-être au lieu de sauter, en s'appuyant sur une jambe puis sur l'autre. On en discute encore.¦Avec ses longs bras, il pouvait atteindre des branches hautes.
180¦L'un des plus grands mammifères de l'époque des dinosaures, de la taille d'un blaireau. Il mangeait des bébés dinosaures.¦Mammifère reptile géant¦Un fossile d'une espèce plus petite garde dans l'estomac les os d'un jeune Psittacosaurus.¦Un autre fossile le montre agrippé à un Psittacosaurus plus grand que lui : un volcan les a ensevelis en plein combat.¦Il prouve que tous les mammifères ne vivaient pas cachés des dinosaures.
181¦Un reptile herbivore au corps de taureau et à la peau couverte de plaques d'os.¦Lézard bouclier¦Il avait de grandes excroissances d'os sur les joues.¦Il vivait à côté d'Inostrancevia, le grand prédateur à dents de sabre de l'époque.¦Son groupe a disparu lors de la grande extinction de la fin du Permien.
182¦Un poisson semblable à un requin, avec sur le dos une nageoire en forme d'enclume ou de planche à repasser.¦Épine de la poitrine¦Seuls les mâles adultes avaient cette étrange nageoire : elle servait peut-être à attirer les femelles.¦Le dessus de la nageoire et le front étaient couverts de petites dents.¦On l'appelle souvent requin, mais on le croit aujourd'hui plus proche des chimères.
183¦Le scorpion de mer le plus abondant : plus de 95 % des fossiles de son groupe appartiennent à ce genre.¦Aile large, à cause de ses pattes en forme de rame¦Il nageait avec deux pattes arrière larges comme des pagaies.¦Le premier fossile a été trouvé en 1818 et on l'a pris pour un poisson-chat.¦C'est le fossile officiel de l'État de New York depuis 1984.
184¦Un cousin des nautiles à la coquille droite, comme un cornet très long. C'est le plus long céphalopode fossile connu.¦Corne intérieure¦Le plus grand fossile mesure 3 m, mais il lui manque la fin : entier, il mesurerait environ 5,7 m.¦Beaucoup de livres l'appellent Cameroceras ; les plus grands exemplaires sont aujourd'hui classés comme Endoceras.¦Malgré sa longueur, il était étroit et devait peser environ 100 kg.
185¦Une grande grenouille cuirassée qui a vécu avec les dinosaures à Madagascar. On la surnomme « grenouille du diable ».¦Crapaud démon à bouclier¦On a d'abord calculé qu'elle mesurait 40 cm ; en 2014, avec plus d'os, on est descendu à environ 20.¦Son crâne était couvert d'os rugueux, comme un casque.¦Elle ressemblait aux grenouilles cornues d'Amérique du Sud, qui attendent sans bouger et avalent ce qui passe.
186¦Une tortue d'eau douce de la taille d'une voiture. Sa carapace est la plus grande jamais trouvée entière.¦Tortue stupéfiante¦La carapace mesurait 2,4 m de long.¦Les mâles avaient deux cornes sur la carapace, de chaque côté du cou, peut-être pour se battre.¦Elle partageait les fleuves avec des caïmans géants.
187¦Un « oiseau de la terreur » : il ne volait pas et chassait en courant. C'est le seul de sa famille trouvé en Amérique du Nord.¦Titan, à cause de sa grande taille¦Sa famille vient d'Amérique du Sud : Titanis a traversé vers le nord.¦Des plongeurs ont trouvé les premiers os dans une rivière de Floride.¦On a dit qu'il avait des griffes aux ailes, mais on ne le pense plus aujourd'hui.
188¦Un stégosaure au cou très long, qui imitait les sauropodes.¦De Miragaia, le village portugais où on l'a trouvé¦Il avait au moins 17 vertèbres dans le cou, plus que la plupart des sauropodes.¦Plusieurs de ces vertèbres venaient du dos et se sont ajoutées au cou.¦Avec lui, on a trouvé les premiers os de crâne d'un stégosaure européen.
189¦L'un des plus grands prédateurs terrestres trouvés en Europe. Une autre espèce du même genre vivait en Amérique du Nord.¦Lézard sauvage¦Ses dents pouvaient mesurer 10 cm.¦L'espèce portugaise se distingue de l'américaine par un nombre plus petit de dents à la mâchoire supérieure.¦Le nom « gurneyi » vient de James Gurney, l'auteur des livres Dinotopia.
190¦Un petit théropode aux dents de devant penchées vers l'extérieur, différentes de celles de tout autre dinosaure carnivore.¦Lézard méchant, en malgache¦Le nom « knopfleri » vient de Mark Knopfler, le guitariste de Dire Straits : on écoutait sa musique pendant les fouilles.¦Ses dents servaient à attraper de petites proies, pas à arracher la viande.¦Il partageait l'île avec Majungasaurus, bien plus grand.
191¦Un tyrannosaure robuste et lourd, plus ancien que Tyrannosaurus rex.¦Lézard effrayant¦Il vivait dans la même région et à la même époque que Gorgosaurus, mais il était plus lourd.¦Ses dents étaient énormes, même pour un tyrannosaure.¦Le mot « torosus » veut dire « musclé » en latin.
192¦Un tyrannosaure aux longues pattes et aux bras très courts, connu par plusieurs squelettes très complets.¦Lézard féroce¦Un jeune, étudié en 2023, avait dans l'estomac les pattes de deux petits dinosaures.¦Le crâne d'un adulte mesurait presque un mètre.¦Pendant des années, beaucoup d'experts l'ont appelé Albertosaurus, car ils se ressemblent beaucoup.
193¦Un cousin de Triceratops avec une grande corne sur le nez et deux crochets au bord de la collerette.¦Lézard à pointes¦Près de Hilda, au Canada, quatorze lits d'os contiennent des milliers d'individus morts en même temps.¦Cela fait penser qu'ils voyageaient en troupeaux immenses.¦Son nom vient des pointes de la collerette, pas de la corne du nez.
194¦Un dinosaure à bec de canard avec une crête creuse en forme de hache.¦Lézard de Lambe¦Son nom rend hommage à Lawrence Lambe, un paléontologue canadien.¦La crête a pu servir de caisse de résonance pour produire des sons.¦C'était un proche cousin de Corythosaurus, qui portait une crête ronde.
195¦Un dinosaure cuirassé avec une massue en os au bout de la queue.¦Tête bien armée¦De petits os au-dessus des yeux servaient peut-être de paupières blindées.¦On l'a d'abord appelé Stereocephalus, mais ce nom était déjà celui d'un insecte et il a fallu le changer.¦Les derniers os de la queue étaient soudés et formaient le manche de la massue.
196¦Un petit dinosaure léger et très bon coureur.¦Dent à haute crête¦Pendant plus de cinquante ans, on a cru qu'il grimpait aux arbres.¦En 1971, le paléontologue Peter Galton a montré que ses pattes étaient faites pour courir, pas pour grimper.¦Sa queue rigide l'aidait à garder l'équilibre en courant.
197¦L'un des premiers dinosaures cuirassés, avec des rangées de plaques osseuses dans la peau.¦Lézard à pattes¦James Harrison a trouvé les premiers os en 1858, en extrayant de la pierre d'une falaise.¦Son squelette presque complet est l'un des premiers que l'on ait connus d'un dinosaure.¦Pourtant, il n'a été étudié en entier et en détail qu'en 2020.
198¦Un géant au long cou, avec les pattes avant plus longues que les pattes arrière.¦Girafe titanesque¦Le squelette du musée de Berlin mesure 13,27 m de haut : c'est le dinosaure monté le plus haut du monde.¦Il est fait d'os de plusieurs animaux de la même espèce.¦Pendant longtemps, on l'a appelé Brachiosaurus brancai.
199¦Un chasseur d'Inde avec une corne basse sur le front, cousin de Majungasaurus.¦Lézard prince¦À l'époque, l'Inde était une île qui dérivait vers l'Asie.¦Il côtoyait de grands sauropodes, qui étaient peut-être ses proies.¦Sa taille est discutée : les calculs vont de 6,6 à plus de 9 m, et d'une à quatre tonnes.
200¦Un énorme lézard marin au long museau, cousin de Mosasaurus.¦Lézard à bosse¦Dans son estomac, on a trouvé des poissons, des oiseaux de mer, des requins, des plésiosaures et même d'autres mosasaures.¦En 2026, les plus grands spécimens sont passés à une nouvelle espèce : Tylosaurus rex, l'autre « T. rex ».¦Le Kansas est aujourd'hui loin de la mer, mais une mer intérieure le recouvrait alors.
201¦Un ichtyosaure en forme de dauphin avec des yeux géants.¦Lézard œil¦Un anneau d'os d'environ 22 cm protégeait chaque œil.¦Il pouvait peut-être plonger environ 20 minutes sans respirer.¦On se demande s'il chassait en eau profonde ou la nuit : la mer où il vivait n'était pas très profonde.
202¦Un requin aussi grand qu'un requin blanc, ou plus, qui chassait dans les mers des dinosaures.¦Museau pointu du Crétacé¦On le surnomme « requin Ginsu », d'après une marque de couteaux, car ses dents coupaient la chair en tranches.¦On a trouvé une de ses dents contre une vertèbre du cou d'un Pteranodon.¦Selon un calcul, il pouvait accélérer jusqu'à 70 km/h.
203¦Un oiseau de la taille d'un corbeau, l'un des premiers avec un bec et sans dents.¦Oiseau de Confucius¦On en a trouvé des centaines, dont beaucoup avec les plumes imprimées dans la roche.¦Certains avaient deux très longues plumes à la queue et d'autres non : c'était peut-être une différence entre mâles et femelles.¦Il avait encore des griffes aux ailes.
204¦Le plus grand des « chiens-ours », une famille qui n'était ni celle des chiens ni celle des ours.¦Chien ambigu¦Il pouvait peser autant qu'un grand ours polaire.¦D'autres espèces d'Amphicyon vivaient en Europe : le premier a été trouvé à Sansan, dans le sud de la France.¦Chez beaucoup de chiens-ours, les mâles étaient nettement plus grands que les femelles.
205¦Un glyptodonte de la taille d'une voiture, avec une massue au bout de la queue.¦Queue en pilon¦La massue pouvait mesurer un mètre et peser entre 40 et 65 kg.¦En 2016, son ADN a montré que les glyptodontes étaient des tatous géants.¦Il ressemble à un ankylosaure, mais c'est un mammifère : les deux ont inventé la massue séparément.
206¦Un paresseux qui entrait dans la mer pour manger des plantes marines.¦Paresseux de mer¦Ses os sont devenus de plus en plus lourds avec le temps et lui servaient de lest pour ne pas flotter.¦On connaît cinq espèces, chacune plus marine que la précédente.¦La côte du Pérou était déjà un désert : à terre, il n'y avait presque rien à manger.
207¦Il avait une voile sur le dos comme Dimetrodon, mais il mangeait des plantes.¦Lézard pavé, à cause de ses plaques de dents¦Les épines de sa voile portaient de petites barres transversales ; celles de Dimetrodon étaient lisses.¦Les deux groupes ont développé leur voile séparément.¦C'était l'un des premiers grands animaux terrestres à manger des plantes.
208¦L'un des premiers animaux avec des pattes et des doigts, même s'il vivait presque toujours dans l'eau.¦Toit épineux¦Il avait huit doigts à chaque patte avant.¦Ses pattes servaient plutôt à pagayer entre les plantes qu'à marcher sur la terre ferme.¦Il a montré que les pattes sont apparues avant que les animaux sortent de l'eau.
209¦Un petit animal couvert d'écailles, avec deux rangées d'épines sur le dos.¦Des pics Wiwaxy, au Canada¦Il raclait le fond de la mer avec une bouche de deux ou trois rangées de dents.¦Les longues épines poussaient avec l'âge : les plus petits n'en avaient pas.¦On se demande s'il était cousin des mollusques ou des vers à anneaux.
210¦Une tortue très ancienne, avec des dents et seulement la moitié inférieure de la carapace.¦Tortue à dents et à demi-carapace¦Les tortues actuelles ont un bec et aucune dent.¦Elle fait penser que la carapace a commencé à se former par le ventre.¦Elle vivait dans l'eau, où les attaques pouvaient venir d'en dessous.
`,
/* id¦nombre (solo los que cambian) */
nombres: `
103¦Isotelus, le trilobite géant
116¦Parapuzosia, l'ammonite géante
123¦Lion marsupial
2¦Mammouth laineux
3¦Mégalodon
23¦Éléphant d'Afrique
24¦Girafe
25¦Lion
26¦Crocodile du Nil
27¦Manchot empereur
63¦Rhinocéros laineux
64¦Cerf géant
66¦Thylacine
67¦Grand pingouin
68¦Rhytine de Steller
69¦Moa géant
70¦Cœlacanthe
71¦Baleine bleue
72¦Grand requin blanc
99¦Néandertal
145¦Oiseau-éléphant
147¦Ours à face courte
148¦Loup sinistre
149¦Mastodonte américain
166¦Ours des cavernes
167¦Lion des cavernes
169¦Aurochs
`,
/* id¦título¦resumen */
noticias: `
35¦Une coquille d'œuf molle du Jurassique éclaire les premiers œufs de dinosaures¦L'œuf est celui d'un parent ancien des sauropodes. Sa coquille était molle, avec une couche minérale très fine et une membrane épaisse. Elle se place entre les œufs mous sans minéral et ceux à coquille plus rigide apparus ensuite.
36¦Norellraptor : le vol est peut-être apparu plusieurs fois chez les dinosaures¦Ce nouveau cousin de Microraptor, très bien conservé, a des adaptations au vol apparues dans un autre ordre que chez les oiseaux. Les auteurs concluent que les deux groupes les ont acquises séparément.
12¦Le retour du mammouth laineux est repoussé aux années 2030¦L'entreprise Colossal Biosciences voulait faire naître en 2028 un éléphanteau modifié avec des traits de mammouth. Son directeur reconnaît que ce sera au début des années 2030 et qu'il n'y a pas de date fixe.
37¦Eoceras, un minuscule cousin ancien des calmars et des nautiles¦C'est une coquille droite de quelques millimètres, trouvée dans des roches du Cambrien inférieur du sud de la Chine. Elle a des chambres et un tube qui les relie, comme celui des nautiles pour flotter. Elle fait reculer l'origine connue des céphalopodes.
38¦Les bryozoaires aussi sont nés pendant l'explosion cambrienne¦Les bryozoaires sont de minuscules animaux qui vivent en colonies : c'était le grand groupe qui manquait au Cambrien. Des fossiles de Chine aux tissus mous conservés confirment qu'ils existaient déjà.
39¦Megachelicerax : un cousin des araignées et des scorpions d'il y a environ 500 millions d'années¦Ce grand arthropode au corps mou, trouvé dans l'Utah, avait déjà des chélicères : les pinces dont se servent araignées et scorpions pour manger. C'est la preuve la plus claire que le groupe est né au Cambrien.
17¦Pourquoi les insectes du Carbonifère étaient-ils géants ? L'oxygène ne l'explique peut-être pas¦Des cousins des libellules avaient environ 70 cm d'envergure, et l'on pensait que c'était grâce à un air plus riche en oxygène. Une étude des muscles de vol de 44 espèces remet cette idée en cause : l'apport d'oxygène ne semble pas limiter leur taille.
21¦Spinosaurus mirabilis : une nouvelle espèce à la crête en forme de cimeterre¦Trouvé au Niger, loin de toute côte ancienne, il vivait près de rivières il y a environ 95 millions d'années. Une crête osseuse courbe dépassait largement de son crâne.
40¦Alnashetri, un petit dinosaure argentin qui change l'histoire de son groupe¦C'est l'alvarezsaure le plus complet et le plus petit d'Amérique du Sud. L'étude propose que le groupe était déjà réparti en Pangée avant la séparation des continents, et ne soutient pas l'idée d'une réduction progressive de sa taille.
41¦Huayuan : 153 espèces d'une mer d'il y a 512 millions d'années¦Un gisement du Hunan (Chine) conserve des animaux au corps mou avec des détails cellulaires, et 59 % des espèces sont nouvelles. Elles vivaient en eau profonde, peu après la première extinction massive du Cambrien.
42¦Paranthropus vivait beaucoup plus au nord qu'on ne le pensait¦Un morceau de mâchoire trouvé dans la région de l'Afar (Éthiopie), vieux de 2,5 à 2,9 millions d'années, est l'un des plus anciens restes de ce cousin des humains. Il montre qu'il s'adaptait à des milieux très variés.
43¦Deux « momies » d'Edmontosaurus révèlent une crête charnue et des sabots¦Les fossiles montrent une crête sur le cou et le dos, une rangée de pointes sur la queue et des sabots aux pattes arrière. La peau ne s'est pas conservée : il reste un moulage d'argile de moins de 1 mm d'épaisseur.
51¦La Bolivie possède le plus grand gisement d'empreintes de dinosaures du monde¦À Carreras Pampa, dans le parc national Torotoro, on a compté 16 600 empreintes de théropodes de la fin du Crétacé, ainsi que 1 378 traces d'animaux qui nageaient et des marques de queues. C'était le bord d'un ancien lac ou d'une côte.
23¦Nanotyrannus était une vraie espèce, pas un jeune T. rex¦Après environ 40 ans de débat, cette étude apporte la preuve la plus solide à ce jour que Nanotyrannus et Tyrannosaurus étaient des dinosaures distincts et contemporains, à la fin du Crétacé.
44¦Zavacephale, le plus ancien dinosaure à tête bombée¦Il vient de Mongolie et c'est le pachycéphalosaure le plus complet connu. Il fait reculer d'au moins 14 millions d'années l'apparition du dôme du crâne, déjà développé avant la fin de la croissance de l'animal.
45¦Spicomellus : le plus ancien ankylosaure portait une armure unique¦Un spécimen bien plus complet, trouvé au Maroc, montre une armure différente de celle de tout autre vertébré. Sa queue indique qu'il avait déjà une arme au Jurassique moyen, bien plus tôt qu'on ne le croyait.
46¦Khankhuuluu, un ancêtre proche des grands tyrannosaures¦Ce tyrannosauroïde de Mongolie était léger, avec un museau bas. Selon l'étude, des parents à lui sont passés d'Asie en Amérique du Nord, où ils ont donné les grands tyrannosaures. Plus tard, certains sont revenus en Asie.
47¦Le dernier repas d'un sauropode : feuilles, fruits et rameaux de conifères¦C'est le premier contenu intestinal fossile d'un sauropode. Il appartenait à un Diamantinasaurus d'Australie et confirme qu'il mangeait des plantes très variées, à différentes hauteurs et presque sans mâcher.
48¦Des empreintes australiennes : le groupe des reptiles et des mammifères est plus ancien qu'on ne le croyait¦Ce sont des pas avec griffes d'un animal proche d'un reptile, du début du Carbonifère. Le groupe qui réunit reptiles, oiseaux et mammifères serait donc apparu 35 à 40 millions d'années plus tôt qu'on ne le pensait.
49¦L'Archaeopteryx de Chicago montre des détails jamais vus¦C'est le spécimen numéro 14, presque complet et non écrasé. Il conserve des plumes près du corps qui complètent la surface de l'aile, absentes chez les dinosaures proches des oiseaux, ce qui suggère qu'elles servaient à voler.
22¦Chadititan calvoi : un nouveau titanosaure d'il y a 78 millions d'années¦Il mesurait environ 7 mètres et a été trouvé près de General Roca, dans le nord de la Patagonie argentine. Dans la même carrière, il y avait plus de 400 fossiles, surtout des tortues, mais aussi des poissons, des escargots et des cousins des crocodiles.
50¦Duonychus, un thérizinosaure à deux doigts seulement¦Ses cousins avaient trois doigts à chaque main ; lui, seulement deux. Trouvé dans le désert de Gobi, il conserve l'étui de kératine d'une grande griffe courbée, qui servait sans doute à attraper des branches.
20¦Fona herzogae : le dinosaure qui creusait des terriers¦Ce petit herbivore vivait dans l'Utah il y a environ 99 millions d'années. On a trouvé un squelette presque complet et des restes de plusieurs individus, peut-être parce qu'ils restaient enterrés dans leurs propres terriers.
18¦Koleken inakayali : le carnivore de Patagonie aux bras minuscules¦Cet abélisauridé d'il y a environ 70 millions d'années vient de la formation La Colonia, en Argentine. Dans son groupe, les bras étaient encore plus courts que ceux de T. rex et dépassaient à peine du corps.
19¦Titanomachya gimenezi : un titanosaure très petit de la fin du Crétacé¦Il mesurait environ 6 mètres et pesait entre 5 et 10 tonnes, ce qui est peu pour un titanosaure. Une hypothèse est qu'ils ont rapetissé quand l'Atlantique a inondé une partie de la Patagonie, mais on ne le sait pas encore.
32¦Smilodon rugissait-il ou ronronnait-il ?¦La forme des os hyoïdes de Smilodon, dans la gorge, ressemble plus à celle des félins qui ronronnent, mais ils sont plus grands et plus robustes. Il faisait peut-être des sons semblables, plus graves ; l'étude ne peut pas l'affirmer.
13¦Oblitosaurus, le grand ornithopode jurassique de Teruel¦Trouvé à Riodeva, il pouvait atteindre 7 mètres : c'est le plus grand ornithopode décrit dans le Jurassique supérieur d'Europe. Son nom complet, Oblitosaurus bunnueli, rend hommage au cinéaste Luis Buñuel.
2¦Le plus vieil ADN : un écosystème arctique d'il y a 2 millions d'années¦L'ADN conservé dans des sédiments du nord du Groenland révèle une forêt de peupliers et de bouleaux où vivaient des mastodontes, des rennes, des lièvres et des oies. Aucun écosystème actuel ne lui ressemble.
27¦La sécheresse dévoile des empreintes de dinosaures au Texas¦Quand la rivière Paluxy s'est asséchée dans le parc Dinosaur Valley, on a vu des empreintes d'environ 113 millions d'années, d'habitude couvertes par l'eau. La plupart sont d'Acrocanthosaurus.
16¦Les ptérosaures avaient déjà des plumes de plusieurs couleurs¦Un fossile brésilien de Tupandactylus conserve des mélanosomes différents dans la peau et dans chaque type de plume. Les plumes servaient donc peut-être déjà à communiquer par la vue, même si l'on ne connaît pas leur couleur.
10¦L'astéroïde de Chicxulub est tombé au printemps¦Les lignes de croissance des os de poissons fossiles de Tanis (Dakota du Nord) indiquent qu'ils sont morts au printemps de l'hémisphère nord, le jour même de l'impact, il y a environ 66 millions d'années.
7¦Cal Orcko : des milliers d'empreintes de dinosaures sur un mur de Bolivie¦Sur la paroi presque verticale d'une carrière de ciment, près de Sucre, on a compté plus de 12 000 empreintes du Crétacé, et l'on estime qu'il y en a environ 14 000. Des sauropodes, des théropodes et des ankylosaures les ont laissées.
5¦La queue de Spinosaurus servait à nager, selon une étude¦Une queue fossile du Maroc, haute et souple comme une nageoire, soutient l'idée qu'il se propulsait dans l'eau. Le débat continue : d'autres chercheurs pensent qu'il chassait depuis la rive, comme un héron.
24¦On découvre environ 50 nouvelles espèces de dinosaures par an¦C'est ce que racontait le paléontologue Stephen Brusatte : presque une nouvelle espèce par semaine. Il l'explique par l'ouverture à la recherche de pays comme la Chine, la Mongolie et l'Argentine, où il y a beaucoup de jeunes paléontologues.
6¦Archaeopteryx pouvait voler en battant des ailes¦Les os des ailes de trois spécimens, étudiés aux rayons X, ressemblent à ceux d'oiseaux qui battent des ailes sur de courts vols. Les auteurs pensent qu'il volait activement, mais avec un autre mouvement que les oiseaux actuels.
4¦Caihong juji, le dinosaure chinois aux plumes irisées¦Ce dinosaure du Jurassique, de la taille d'un corbeau, conserve des structures interprétées comme des mélanosomes. Elles ressemblent à celles qui donnent un éclat métallique aux plumes d'oiseaux actuels comme les colibris.
3¦Patagotitan mayorum : un géant finalement un peu plus petit¦À sa description, on lui a donné 37 mètres et environ 69 tonnes, et on l'a présenté comme le plus grand dinosaure connu. Des études suivantes le ramènent à environ 31 mètres et 50 à 60 tonnes, une taille proche de celle d'Argentinosaurus.
34¦La queue de Carnotaurus en faisait un grand sprinteur¦Par rapport à son corps, il avait le plus gros muscle de queue propulsant les pattes de tous les théropodes étudiés. Il était sans doute bon sur de courtes distances, mais sa queue rigide gênait les virages serrés.
9¦Un prédateur marin géant dans l'Ordovicien du Maroc¦Les fossiles de Fezouata montrent que les anomalocarididés, cousins lointains des arthropodes, ont survécu environ 30 millions d'années de plus qu'on ne le croyait. Certains spécimens sont plus grands que tous ceux du Cambrien.
30¦Velociraptor chassait-il la nuit ? Ce que disent ses yeux¦L'étude des orbites et des anneaux osseux de l'œil de 33 dinosaures, ptérosaures et cousins suggère que les prédateurs terrestres étaient actifs la nuit, au moins en partie. D'autres scientifiques ont critiqué la méthode la même année.
26¦Un fossile exceptionnel montre que les mosasaures avaient une nageoire à la queue¦Un Platecarpus du Kansas, avec des restes de peau et d'autres tissus mous, révèle un corps hydrodynamique et une nageoire caudale en croissant de lune. Ils nageaient mieux qu'on ne le pensait.
28¦Triceratops et Torosaurus étaient-ils le même dinosaure ?¦Une étude a proposé que Torosaurus soit en fait un Triceratops mûr, car son crâne changeait avec l'âge. En 2012, un autre travail a comparé les crânes et conclu que ce sont des dinosaures distincts.
14¦Les sauropodes tenaient-ils le cou en l'air ? Une étude proposait que non¦Des reconstructions numériques de Diplodocus et d'Apatosaurus indiquent un cou presque droit et une tête près du sol : ils auraient donc mangé des plantes basses. D'autres chercheurs ne sont pas d'accord et le débat reste ouvert.
52¦Nyana, un cousin des géants au long cou au crâne presque complet¦Il vivait en Afrique du Sud il y a plus de 210 millions d'années, au Trias. C'est le premier crâne presque complet trouvé dans ces roches. L'animal était jeune, mais pesait déjà environ 400 kg : son groupe a vite commencé à grandir rapidement.
53¦Un fossile gardé cent ans se révèle être un chasseur à grandes griffes inconnu en Europe¦Ce morceau de crâne a été trouvé sur l'île de Wight en 1924 et se trouvait au Muséum d'histoire naturelle de Londres. Il s'appelle maintenant Invictibellatrix. Long d'environ 5 m, il vivait il y a environ 120 millions d'années et c'est le premier mégaraptor identifié en Europe.
54¦Plus de 700 fossiles de Chine montrent des animaux complexes avant le Cambrien¦La faune de Jiangchuan, au Yunnan, a entre 554 et 539 millions d'années. Elle mêle les êtres étranges de l'Édiacarien à des animaux que l'on croyait plus tardifs, comme de possibles cousins des étoiles de mer. Certains scientifiques demandent plus de preuves.
55¦Prototaxites, le géant d'il y a 400 millions d'années, n'était peut-être pas un champignon¦C'étaient des colonnes de jusqu'à 8 mètres, quand les plantes ne dépassaient guère quelques centimètres. L'analyse de fossiles écossais de 407 millions d'années ne correspond pas aux champignons. Les auteurs proposent une branche de la vie aujourd'hui disparue.
56¦Dasosaurus, un géant brésilien qui a de la famille en Espagne¦Il mesurait environ 20 m et vivait il y a environ 120 millions d'années. Ses os, dont un fémur d'un mètre et demi, sont apparus sur un chantier du Maranhão. Son plus proche cousin, Garumbatitan, a été trouvé en Espagne, signe que les deux continents ont été reliés.
57¦Une longue sécheresse a pu faire disparaître les « hobbits » de Flores¦Les stalagmites d'une grotte voisine gardent la trace des pluies. Elles indiquent qu'il y a environ 61 000 ans ont commencé des étés très secs, pendant des milliers d'années. Les éléphants nains que chassait Homo floresiensis se sont raréfiés, et la grotte a été abandonnée.
58¦Le plus ancien ARN connu vient d'un mammouth vieux de 39 000 ans¦L'ARN se dégrade bien avant l'ADN et montre quels gènes étaient actifs. Dans les muscles du jeune mammouth Yuka, il restait des signes de stress de ses derniers moments. On a aussi vu que Yuka était un mâle, et non une femelle comme on le pensait.
59¦Joaquinraptor, un grand chasseur trouvé avec un os de crocodile près de la gueule¦Il vivait en Patagonie il y a environ 70 millions d'années, mesurait environ 7 m et pesait plus d'une tonne. L'os de patte d'un cousin des crocodiles, collé à ses mâchoires, fut peut-être son dernier repas, mais ce n'est pas certain.
60¦Le crâne de l'« Homme-dragon » était celui d'un Dénisovien¦Des Dénisoviens, on ne connaissait que l'ADN et quelques os isolés. Le tartre d'une dent du crâne de Harbin (Chine), vieux de plus de 146 000 ans, conservait de l'ADN de ce groupe. On sait enfin à quoi ressemblait leur visage, même si certains experts demandent plus de preuves.
61¦Un crâne de l'Antarctique révèle un cousin des canards qui a côtoyé les dinosaures¦Vegavis nageait sur la côte antarctique il y a environ 69 millions d'années. Son crâne, presque complet, a un bec fin et des muscles de mâchoire puissants, utiles pour plonger et pêcher. Sa place exacte dans l'arbre des oiseaux est encore discutée.
62¦Punk et Emo : deux mollusques à piquants vieux de 430 millions d'années¦On les a trouvés dans le Herefordshire (Angleterre) et reconstitués en 3D. Leurs noms viennent des piquants, qui rappellent des coiffures de musiciens. Ce sont des cousins des chitons, et Emo avançait peut-être en se repliant et en s'étirant, comme une chenille.
63¦Un petit félin à dents de sabre, congelé avec sa peau et ses poils¦Il est apparu dans la glace de Yakoutie (Russie). Il avait environ trois semaines quand il est mort, il y a près de 35 000 ans. C'est la première fois que l'on voit le véritable aspect d'Homotherium : poil sombre, cou épais et pattes larges.
64¦Le plus ancien têtard du monde vivait en Patagonie¦C'est celui de la grenouille Notobatrachus, et il a entre 168 et 161 millions d'années. Il était presque aussi grand qu'un adulte. Il prouve que les grenouilles passaient déjà par le stade de têtard au Jurassique.
65¦On connaît enfin la tête d'Arthropleura, le mille-pattes géant¦Pendant plus d'un siècle, on a trouvé ses plaques, mais jamais une tête complète. Deux jeunes spécimens de Montceau-les-Mines (France) la conservent. Elle mêle des traits d'iules et de scolopendres, et aide à comprendre la parenté des deux groupes.
66¦Les ancêtres du « hobbit » étaient encore plus petits¦Un os du bras trouvé à Mata Menge (Flores) vient d'un adulte plus petit qu'Homo floresiensis lui-même, et bien plus ancien. Il indique que ces humains ont vite rapetissé, peut-être à partir d'Homo erectus, et sont restés petits très longtemps.
67¦Lokiceratops, un cousin de Triceratops aux cornes dignes de Loki¦On l'a trouvé dans le Montana (États-Unis) et il vivait il y a environ 78 millions d'années. Il n'avait pas de corne sur le nez, mais deux grandes lames courbes en haut de la collerette. Les auteurs ont compté plusieurs espèces à cornes vivant dans la même région.
68¦Ichthyotitan, peut-être le plus grand reptile marin connu¦Un père et sa fille de 11 ans ont trouvé sur une plage anglaise des morceaux d'une mâchoire de plus de 2 m. On calcule ainsi que l'animal mesurait environ 25 m, presque comme une baleine bleue. Il vivait à la fin du Trias, il y a environ 202 millions d'années.
69¦Perucetus, la baleine ancienne qui a failli prendre le record à la baleine bleue¦Elle vivait au Pérou il y a environ 39 millions d'années et avait des os très denses. La première étude a calculé qu'elle pouvait peser plus qu'une baleine bleue. Une autre, en 2024, l'a ramenée entre 60 et 114 tonnes : énorme, mais pas de record.
70¦Vividavenatrix, un cousin des oiseaux de la taille d'un poney aux bras courts¦Il vivait en Mongolie au Crétacé supérieur et on connaît presque tout son squelette, sauf la tête. C'est un troodontidé, un groupe très proche des oiseaux. L'étude montre que plus ces animaux étaient grands, plus leurs bras étaient courts, comme chez les tyrannosaures.
71¦Le Velociraptor serait en réalité quatre espèces¦Une méthode qui mesure combien les os varient au sein d'une même espèce a été testée sur les fossiles de Velociraptor mongoliensis. Résultat : il y aurait trois espèces de Velociraptor et un nouveau genre, appelé Pterolestes. D'autres experts devront dire s'ils sont d'accord.
72¦Une deuxième espèce de Tarbosaurus, le grand tyrannosaure d'Asie, est proposée¦Elle s'appelle Tarbosaurus khaan et vient de la formation de Nemegt, en Mongolie. Elle se distingue de Tarbosaurus bataar surtout par la forme de l'os de la mâchoire supérieure. Si cela se confirme, deux espèces de tyrannosaures géants ont vécu dans la même région.
73¦Un lis de mer conserve ses minuscules pieds depuis l'Ordovicien¦Les lis de mer sont des cousins des étoiles de mer et des oursins. Ce fossile du Québec, au Canada, garde en pyrite les petits tubes mous avec lesquels il attrapait sa nourriture. C'est l'exemple le plus ancien connu dans son groupe.
74¦Breugnathair, un reptile écossais aux dents de serpent et au corps de lézard¦Il vivait sur l'île de Skye il y a environ 167 millions d'années et mesurait environ 40 cm. Il avait des dents courbées comme celles d'un python, mais des pattes de lézard. On ne sait pas encore si c'est un proche cousin des serpents ou quelque chose de plus ancien.
75¦Mirasaura, le reptile des arbres à la crête semblable à des plumes¦Il vivait dans le nord-est de la France il y a environ 247 millions d'années. Il portait sur le dos un éventail de longues lames. Ce n'étaient pas des plumes, mais elles leur ressemblaient par certains détails : les reptiles pouvaient donc déjà former de tels ornements bien avant les oiseaux.
76¦Baminornis, un oiseau à queue courte du Jurassique¦Trouvé dans le Fujian, en Chine, il a environ 149 millions d'années, presque comme Archaeopteryx. Mais sa queue était déjà courte, comme celle des oiseaux actuels, et non longue comme celle d'un reptile. Certains chercheurs discutent la façon d'interpréter cet os.
77¦Gaiasia, le géant des marécages glacés de Namibie¦Il vivait il y a environ 280 millions d'années, avant les dinosaures. Son crâne à lui seul mesurait plus de 60 cm et portait de grands crocs. C'était le plus grand chasseur de sa région, alors bien plus proche du pôle Sud qu'aujourd'hui.
78¦Vasuki, un serpent d'Inde aussi long qu'un autobus¦Il vivait il y a environ 47 millions d'années et mesurait entre 11 et 15 m, selon le calcul fait à partir de ses vertèbres. Il pourrait égaler Titanoboa, le plus grand serpent connu. Il faisait très chaud : environ 28 °C en moyenne.
79¦Le dernier repas d'un jeune tyrannosaure : deux petits dinosaures¦Un Gorgosaurus d'environ 5 à 7 ans, du Canada, garde dans le ventre les pattes de deux jeunes d'un dinosaure semblable à un oiseau. Les jeunes tyrannosaures chassaient de petites proies et, en grandissant, passaient aux géantes.
80¦Venetoraptor, un cousin des ptérosaures au bec de rapace et aux grandes griffes¦Il a été trouvé dans le sud du Brésil, dans des roches d'environ 230 millions d'années. Il ne volait pas. Il montre que les cousins des dinosaures et des ptérosaures étaient déjà très variés avant que ces groupes ne dominent.
81¦Un mammifère et un dinosaure ensevelis en plein combat¦Le fossile vient de Chine et a environ 125 millions d'années. Un Repenomamus, de la taille d'un blaireau, mord un Psittacosaurus plus grand que lui. Une coulée de boue volcanique les a recouverts tous les deux.
82¦Le T. rex avait peut-être des lèvres¦Les scientifiques ont comparé les dents et les crânes de dinosaures, de crocodiles et de varans. Leur conclusion : bouche fermée, les dents du T. rex étaient probablement couvertes par des lèvres d'écailles, comme chez les lézards, et non à l'air comme chez les crocodiles.
83¦Un embryon de dinosaure recroquevillé dans son œuf comme un poussin¦On l'appelle « Baby Yingliang » et il vient du sud de la Chine. L'œuf mesure environ 17 cm. Le petit oviraptorosaure avait la tête entre les pattes et le dos courbé, une posture que prennent aujourd'hui les oiseaux avant de naître.
84¦Elpistostege, le poisson qui avait déjà des doigts dans la nageoire¦Un exemplaire entier de 1,57 m, trouvé à Miguasha, au Canada, a été étudié de l'intérieur aux rayons X. Dans la nageoire, il y avait des os rangés comme ceux d'une main. Il a environ 380 millions d'années : les doigts sont apparus avant les pattes.
85¦Crosspelta, un nouveau dinosaure cuirassé de l'Utah¦Il vivait au début du Crétacé et on en connaît au moins trois individus de tailles différentes. Il mélange des traits de Mymoorapelta, plus ancien, et de Gastonia, plus récent. Il vient du plus ancien gisement du Crétacé d'Amérique du Nord avec plusieurs espèces de dinosaures. La photo montre son cousin Gastonia.
86¦Guanganosaurus, un stégosaure chinois à mi-chemin¦Il vivait au Jurassique supérieur, dans l'actuel Sichuan. On ne connaît que quelques vertèbres et une partie du bassin, mais elles mélangent des traits des stégosaures anciens et des plus récents. Son plus proche cousin est Chungkingosaurus, de la même région.
87¦Le « dragon chinois » du Trias, vu en entier pour la première fois¦Dinocephalosaurus vivait en mer il y a environ 240 millions d'années. Plusieurs nouveaux fossiles montrent son corps presque complet : il mesurait environ 5 m et son cou, avec 32 vertèbres, était plus long que le corps et la queue réunis. L'un d'eux avait des poissons dans le ventre.
88¦Kumimanu, peut-être le plus grand manchot de l'histoire¦Il vivait en Nouvelle-Zélande il y a 59 à 55 millions d'années. D'après la taille de son humérus, les scientifiques calculent qu'il pesait environ 150 kg, plus du triple d'un manchot empereur.
89¦Jakapil, un dinosaure cuirassé du poids d'un chat¦Il vivait en Argentine il y a environ 95 millions d'années. Il mesurait environ 1,5 m, pesait entre 4 et 7 kg et marchait sans doute sur deux pattes. C'est un cousin de Scelidosaurus, plus ancien de presque 100 millions d'années.
90¦Meraxes, un géant de Patagonie aux bras minuscules¦Il mesurait environ 11 m et pesait plus de 4 tonnes. Ce n'était pas un tyrannosaure mais un cousin de Giganotosaurus, et pourtant ses bras étaient aussi très courts. L'étude conclut que les bras ont raccourci séparément dans plusieurs groupes de grands carnivores.
91¦Dearc, le grand ptérosaure de l'île de Skye¦Une étudiante, Amelia Penny, a vu sa mâchoire dépasser d'une roche en Écosse en 2017. Il a environ 170 millions d'années et ses ailes mesuraient plus de 2,5 m d'envergure. Il montre que les ptérosaures étaient déjà grands bien plus tôt qu'on ne le croyait.
92¦Stegouros, un dinosaure chilien avec une arme unique à la queue¦Il mesurait environ 2 m et vivait à la fin du Crétacé à l'extrême sud du Chili. Sept paires de plaques osseuses formaient sur sa queue une sorte de lame plate, semblable au macuahuitl, l'arme des Aztèques. Aucun autre cuirassé connu alors n'avait rien de pareil.
93¦Des empreintes humaines de plus de 21 000 ans en Amérique du Nord¦On les a trouvées à White Sands, au Nouveau-Mexique, près d'un ancien lac. Elles ont entre 23 000 et 21 000 ans : il y avait donc déjà des humains en Amérique en plein âge de glace, bien plus tôt qu'on ne le pensait. La date a provoqué un grand débat.
94¦Shuvuuia, un dinosaure qui chassait la nuit comme un hibou¦Les scientifiques ont mesuré l'oreille interne et l'anneau osseux des yeux de nombreux dinosaures. Shuvuuia, un petit cousin de Mononykus qui vivait en Mongolie, voyait très bien dans le noir et entendait un peu comme une chouette.
95¦Des traces de cholestérol prouvent que Dickinsonia était un animal¦Pendant des décennies, on n'a pas su si ces êtres en forme de tapis étaient des animaux, des champignons ou autre chose. Des fossiles gardaient des restes de graisse presque uniquement de cholestérol, propre aux animaux. Dickinsonia vivait il y a environ 558 millions d'années.
96¦Denny, fille d'une Néandertalienne et d'un Dénisovien¦Un petit morceau d'os de la grotte de Denisova, en Sibérie, gardait l'ADN d'une fille d'au moins 13 ans, morte il y a environ 90 000 ans. Sa mère était néandertalienne et son père dénisovien. C'est le premier enfant direct connu de deux groupes humains différents.
98¦Tylosaurus rex, l'autre « T. rex », régnait sur la mer¦C'est une nouvelle espèce de mosasaure qui vivait au Texas il y a environ 80 millions d'années et atteignait 13 m. Ses fossiles étaient depuis des décennies dans des musées sous le nom d'une autre espèce, Tylosaurus proriger. Il avait des dents aux bords en scie et des mâchoires très puissantes.
97¦Une queue de dinosaure à plumes, piégée dans l'ambre¦Lida Xing a trouvé la pièce sur un marché de Birmanie, où on la vendait comme si elle contenait une plante. À l'intérieur, il y a huit vertèbres d'un tout petit dinosaure, avec ses plumes, vieilles d'environ 99 millions d'années. La photo montre un autre ambre de la même région.
`,
/* id¦nombre¦país¦descripción¦hallazgo·hallazgo·hallazgo */
yacimientos: `
1¦Formation de Hell Creek¦Montana, États-Unis¦L'un des gisements les plus célèbres du monde. Daté de 66 à 68 Ma, il conserve la faune de la fin du Crétacé, juste avant l'impact de l'astéroïde.¦Tyrannosaurus rex : plusieurs spécimens très complets·Triceratops horridus : crâne et squelette·Edmontosaurus : hadrosaure géant·Ankylosaurus magniventris
2¦Calcaires de Solnhofen¦Bavière, Allemagne¦Calcaires d'eaux peu profondes du Jurassique supérieur (~150 Ma). La conservation exceptionnelle montre des empreintes de plumes et de tissus mous.¦Archaeopteryx lithographica : l'un des fossiles les plus célèbres du monde·Rhamphorhynchus : ptérosaure à longue queue·Poissons et méduses conservés en détail·Compsognathus longipes : petit dinosaure
3¦Schistes de Burgess¦Colombie-Britannique, Canada¦Patrimoine mondial de l'UNESCO. Schistes du Cambrien moyen (~508 Ma) qui conservent les tissus mous. Une fenêtre unique sur l'explosion cambrienne.¦Anomalocaris : grand prédateur du Cambrien·Hallucigenia : créature au dos épineux·Opabinia : 5 yeux et une pince à l'avant·Marrella splendens : le fossile le plus abondant du site
4¦Désert de Gobi : falaises flamboyantes¦Ömnögovi, Mongolie¦Bayanzag, les « falaises flamboyantes ». L'équipe de Roy Chapman Andrews y a découvert en 1923 les premiers nids d'œufs de dinosaures reconnus. Formation Djadokhta, 75 Ma.¦Premiers nids d'œufs de dinosaures reconnus·Velociraptor mongoliensis : spécimen original·Protoceratops : petit cératopsien très abondant·Oviraptor philoceratops
5¦Liaoning (biote de Jehol)¦Liaoning, Chine¦Gisements du Crétacé inférieur (~130–120 Ma) où les plumes se sont très bien conservées. Ils ont bouleversé ce que l'on savait du passage des dinosaures aux oiseaux.¦Microraptor gui : dinosaure à 4 ailes emplumées·Sinosauropteryx : premier dinosaure non avien où l'on a vu des plumes·Archaefructus : l'une des premières plantes à fleurs·Psittacosaurus : ancien cousin de Triceratops
6¦Formation de Morrison¦Wyoming/Colorado, États-Unis¦La formation jurassique la plus riche d'Amérique du Nord : 150 Ma, étendue sur 13 États. Ce fut le centre de la « guerre des os » entre Cope et Marsh au XIXe siècle.¦Diplodocus : sauropode d'environ 25 m·Brachiosaurus altithorax : sauropode aux pattes avant très hautes·Allosaurus fragilis : le grand carnivore le plus commun de la région·Stegosaurus stenops
7¦Tendaguru¦Lindi, Tanzanie¦Le gisement jurassique le plus important d'Afrique. Des expéditions allemandes (1909-1913) en ont rapporté 225 tonnes de fossiles. Le Giraffatitan du musée de Berlin vient d'ici.¦Giraffatitan brancai : squelette monté au Museum für Naturkunde·Dicraeosaurus hansemanni : sauropode à épines·Elaphrosaurus bambergi : théropode élancé·Kentrosaurus aethiopicus : stégosaure africain
8¦Ischigualasto (Vallée de la Lune)¦San Juan, Argentine¦Patrimoine mondial de l'UNESCO. Formation du Trias supérieur (~231 Ma) avec certains des dinosaures les plus primitifs connus.¦Eoraptor lunensis : l'un des premiers dinosaures connus·Herrerasaurus ischigualastensis : dinosaure carnivore primitif·Eodromaeus murphi : petit théropode·Pisanosaurus mertii : possible ornithischien primitif
9¦Site de Messel¦Hesse, Allemagne¦Patrimoine mondial de l'UNESCO. Ancien lac volcanique de l'Éocène (~47 Ma) à la conservation exceptionnelle : on y voit la peau, les poils et même le contenu de l'estomac.¦Propalaeotherium : cheval primitif de la taille d'un renard·Eoconstrictor : serpent qui détectait la chaleur·Gastornis : oiseau géant, sans doute herbivore·Darwinius masillae : primate primitif surnommé « Ida »
10¦Collines d'Ediacara¦Australie-Méridionale, Australie¦Le gisement qui a donné son nom à l'Édiacarien (~550 Ma). On y a trouvé certains des premiers organismes complexes connus, le biote d'Ediacara.¦Dickinsonia costata : organisme énigmatique de plus de 1 m·Charniodiscus : organisme en forme de feuille·Spriggina floundersi : possible parent des arthropodes·Tribrachidium : organisme à symétrie triple
11¦La Brea Tar Pits¦Californie, États-Unis¦Puits de bitume du Pléistocène (10 000 à 50 000 ans) en plein Los Angeles. Plus de 3,5 millions de fossiles en ont été extraits, dont une énorme collection de mégafaune.¦Smilodon fatalis : des milliers de félins à dents de sabre·Panthera atrox : lion américain disparu·Mammuthus columbi : mammouth de Colomb·Teratornis merriami : oiseau de 3,5 m d'envergure
12¦Parc provincial Dinosaur¦Alberta, Canada¦Patrimoine mondial de l'UNESCO. Les badlands de l'Alberta concentrent énormément de fossiles du Crétacé supérieur (~75 Ma). Plus de 40 espèces de dinosaures identifiées.¦Centrosaurus apertus : cératopsien vivant en troupeau·Gorgosaurus libratus : tyrannosauridé·Corythosaurus casuarius : hadrosauridé à crête·Styracosaurus albertensis
13¦Biote de Chengjiang¦Yunnan, Chine¦Patrimoine mondial de l'UNESCO. Schistes du Cambrien inférieur (~518 Ma), environ 10 Ma plus anciens que Burgess. Ils montrent les débuts de la diversité animale.¦Myllokunmingia : l'un des poissons les plus primitifs·Amplectobelua : cousin d'Anomalocaris·Fuxianhuia : arthropode au cerveau conservé·Haikouichthys : l'un des plus anciens vertébrés connus
14¦Falaises de Joggins¦Nouvelle-Écosse, Canada¦Patrimoine mondial de l'UNESCO. Falaises du Carbonifère (~310 Ma), avec des troncs fossiles encore debout. Le géologue Charles Lyell les citait comme le meilleur exemple au monde de roches de cette époque, et Darwin en parle dans « L'Origine des espèces ».¦Lepidodendron : troncs conservés debout·Hylonomus lyelli : l'un des plus anciens reptiles connus·Arthropleura : traces d'un mille-pattes géant·Forêt carbonifère complète sur place
15¦Patagonie : Neuquén¦Neuquén, Argentine¦La région du monde la plus riche en sauropodes géants. Le Crétacé de Neuquén a livré certains des plus grands animaux ayant marché sur Terre.¦Argentinosaurus huinculensis : l'un des plus grands animaux terrestres·Giganotosaurus carolinii : l'un des plus grands carnivores terrestres·Neuquensaurus : titanosaure cuirassé·Auca Mahuevo : des milliers d'œufs de sauropodes, certains avec embryons
16¦Gorges d'Olduvai¦Arusha, Tanzanie¦Les Leakey y ont découvert des fossiles d'homininés de 1,8 Ma qui ont changé notre vision de l'évolution humaine.¦Homo habilis : l'une des premières espèces du genre Homo·Paranthropus boisei : australopithèque robuste·Industrie oldowayenne : outils de 1,8 Ma·Homo erectus : plusieurs spécimens
17¦Ghost Ranch¦Nouveau-Mexique, États-Unis¦Formation Chinle du Trias supérieur (~210 Ma). En 1947, on y a découvert une énorme accumulation de squelettes de Coelophysis.¦Coelophysis bauri : peut-être plus de mille individus dans un seul dépôt·Hesperosuchus agilis : crocodylomorphe primitif·Chindesaurus bryansmalli : dinosaure primitif·Flore du Trias supérieur
18¦Riversleigh¦Queensland, Australie¦Patrimoine mondial de l'UNESCO. Fossiles des 25 derniers millions d'années, qui racontent l'évolution des marsupiaux australiens.¦Ekaltadeta : kangourou mangeur de viande·Wakaleo : lion marsupial de la taille d'un chien·Obdurodon dicksoni : ornithorynque avec des dents·Barawertornis : oiseau coureur de la taille d'un casoar
19¦Lyme Regis¦Dorset, Royaume-Uni¦Il fait partie de la Côte jurassique, patrimoine mondial de l'UNESCO. Ses falaises gardent des reptiles marins du Jurassique inférieur (~195 Ma), et Mary Anning y a fait ses découvertes au XIXe siècle.¦Ichthyosaurus : squelettes complets·Plesiosaurus : reptile marin du Jurassique·Scelidosaurus : dinosaure ancien·Ammonites : fossiles marins abondants
24¦Formation de Bahariya¦Oasis de Bahariya, Égypte¦Formation du Crétacé (~95 Ma) dans le Sahara. On y a trouvé en 1912 les premiers restes de Spinosaurus, étudiés par Stromer et détruits pendant la Seconde Guerre mondiale.¦Spinosaurus aegyptiacus : découvert ici·Tameryraptor : grand carnivore longtemps confondu avec Carcharodontosaurus·Paralititan stromeri : sauropode géant·Stomatosuchus inermis : cousin des crocodiles d'environ 10 m
20¦Formation de Nemegt¦Ömnögovi, Mongolie¦Formation du Crétacé supérieur (~72–66 Ma) dans le Gobi. L'une des plus riches d'Asie, avec des prédateurs géants et d'énormes herbivores.¦Tarbosaurus bataar : le T. rex asiatique·Therizinosaurus cheloniformis : griffes de plus de 50 cm·Nemegtosaurus mongoliensis : sauropode connu par son crâne·Deinocheirus mirificus : bras de 2,4 m
21¦Dashanpu (Zigong)¦Sichuan, Chine¦Gisement jurassique de Zigong, l'un des plus riches d'Asie, avec des milliers d'os dans une seule carrière. Son âge est discuté : entre 170 et 159 Ma environ. Un musée a été construit au-dessus.¦Shunosaurus lii : sauropode avec une massue au bout de la queue·Omeisaurus tianfuensis : sauropode au cou très long·Huayangosaurus taibaii : l'un des premiers stégosaures·Gasosaurus constructus : trouvé par une entreprise de gaz·Poissons et tortues du Jurassique
22¦Dinosaur Ridge¦Colorado, États-Unis¦Crête rocheuse près de Denver. D'un côté, des empreintes du Crétacé (~100 Ma) ; de l'autre, des os du Jurassique (~150 Ma), le tout visible à l'œil nu.¦Plus de 300 empreintes, presque toutes de cousins d'Iguanodon·Pas de sauropodes vus de profil dans la roche·Empreintes de théropodes et de crocodiles·Les premiers os de Stegosaurus, trouvés tout près en 1877
23¦Bassin du Karoo¦Cap-Occidental, Afrique du Sud¦Bassin sédimentaire du Permien et du Trias (~260-240 Ma). Il enregistre la plus grande extinction de l'histoire et la reprise qui a suivi, avec une faune de synapsides exceptionnelle.¦Lystrosaurus : l'animal qui a survécu à la grande extinction·Gorgonops : prédateur à longs crocs·Dicynodon : herbivore dominant du Permien·Des roches d'avant et d'après la grande extinction
25¦Dinosaur National Monument¦Utah et Colorado, États-Unis¦Monument national avec le mur de fossiles de la carrière Carnegie : plus de 1 500 os de dinosaures du Jurassique supérieur (~150 Ma), encore pris dans la roche.¦Apatosaurus louisae : squelette presque complet trouvé en 1909·Diplodocus et Camarasaurus·Allosaurus fragilis·Stegosaurus
26¦Carrière Cleveland-Lloyd¦Utah, États-Unis¦Carrière jurassique (~147 Ma) avec la plus forte concentration connue d'os d'Allosaurus : au moins 46 individus, et d'autres dinosaures en plus petit nombre.¦Allosaurus fragilis : au moins 46 individus·Ceratosaurus nasicornis·Stegosaurus et Camarasaurus
27¦Las Hoyas¦Cuenca, Espagne¦Ancienne zone humide du Crétacé inférieur (~125 Ma) à la conservation exceptionnelle : plumes, tissus mous et des milliers de plantes, poissons et insectes.¦Iberomesornis romerali : oiseau primitif·Concavenator corcovatus : théropode bossu·Pelecanimimus polyodon : dinosaure aux 220 dents environ·Eoalulavis hoyasi : oiseau avec alule
28¦Riodeva¦Teruel, Espagne¦Gisement du Jurassique supérieur (~150 Ma) célèbre pour Turiasaurus riodevensis, l'un des plus grands dinosaures d'Europe. Il fait partie du réseau Dinópolis.¦Turiasaurus riodevensis : sauropode géant·Os d'autres sauropodes et de théropodes
29¦Lo Hueco¦Cuenca, Espagne¦Gisement du Crétacé supérieur (~70 Ma) découvert en 2007 pendant les travaux du train à grande vitesse, près de Fuentes. Il a livré des milliers d'os de titanosaures et d'autres animaux.¦Lohuecotitan pandafilandi : titanosaure·Crocodiles et tortues du Crétacé supérieur·Des milliers d'os de sauropodes
30¦Atapuerca¦Burgos, Espagne¦Collines aux grottes et gouffres qui gardent la plus grande collection de fossiles humains d'Europe ; patrimoine mondial depuis 2000.¦Homo antecessor : environ 850 000 ans, à la Gran Dolina·Sima de los Huesos : plus de 6 000 fossiles d'au moins 28 individus, d'environ 430 000 ans·Outils de pierre et restes de faune
31¦Île de Hațeg¦Transylvanie, Roumanie¦Île du Crétacé supérieur (~70 Ma) où vivaient des dinosaures nains à cause de l'isolement. Le baron Franz Nopcsa les a étudiés dès 1895.¦Magyarosaurus dacus : sauropode nain de 6 m·Balaur bondoc : théropode trapu proche des oiseaux·Hatzegopteryx : ptérosaure géant d'environ 10 m d'envergure
32¦Bernissart¦Hainaut, Belgique¦En 1878, des mineurs de charbon sont tombés, à plus de 300 m de profondeur, sur des squelettes d'Iguanodon. On en a récupéré des dizaines, parmi les premiers squelettes de dinosaures montés en entier, aujourd'hui à Bruxelles.¦Iguanodon bernissartensis : des dizaines d'individus·Crocodiles, poissons et plantes du Crétacé inférieur
33¦Île de Wight¦Angleterre, Royaume-Uni¦Côte du Crétacé inférieur (~125 Ma), l'un des meilleurs endroits d'Europe pour trouver des dinosaures et leurs empreintes.¦Neovenator salerii·Iguanodon et Hypsilophodon·Polacanthus : dinosaure cuirassé·Empreintes de dinosaures sur la plage
34¦Mistaken Point¦Terre-Neuve, Canada¦Côte avec certaines des plus anciennes roches à grands fossiles de l'Édiacarien (~565 Ma), des organismes ensevelis par des cendres volcaniques. Patrimoine mondial depuis 2016.¦Charnia : organisme en forme de feuille·Fractofusus : organisme en forme de fuseau
35¦Sterkfontein¦Gauteng, Afrique du Sud¦Grottes du « berceau de l'humanité » (patrimoine mondial). On y a trouvé « Mrs. Ples » en 1947 et, des années plus tard, « Little Foot », un squelette presque complet d'environ 3,7 millions d'années.¦Mrs. Ples : Australopithecus africanus, 1947·Little Foot : squelette presque complet de ~3,7 Ma·Anciens outils de pierre
36¦Hadar¦Région de l'Afar, Éthiopie¦C'est ici que, le 24 novembre 1974, Donald Johanson et Tom Gray ont trouvé « Lucy », un squelette partiel d'Australopithecus afarensis d'environ 3,2 millions d'années.¦Lucy (AL 288-1) : Australopithecus afarensis·La « première famille » (AL 333), 1975
37¦Fossil Butte¦Wyoming, États-Unis¦Sédiments d'un lac subtropical de l'Éocène (~52 Ma) qui ont conservé des poissons et d'autres animaux dans tous leurs détails.¦Knightia : le poisson fossile le plus abondant·Diplomystus·Tortues et crocodiles·Insectes, plantes et une chauve-souris primitive
38¦Dinosaur Cove¦Victoria, Australie¦Côte du Crétacé inférieur (~106 Ma). L'Australie était alors près du pôle Sud : ses dinosaures supportaient des mois de nuit hivernale.¦Leaellynasaura amicagraphica·Timimus hermani·Atlascopcosaurus loadsi
39¦Wadi Al-Hitan (Vallée des Baleines)¦Fayoum, Égypte¦Patrimoine mondial depuis 2005. En plein désert, des centaines de fossiles de baleines de l'Éocène aux minuscules pattes arrière montrent comment un mammifère terrestre est devenu un animal marin.¦Basilosaurus isis·Dorudon atrox·Tortues et siréniens
40¦Formation Pisco¦Ica, Pérou¦Ancien fond marin d'il y a 9,6 à 4,5 millions d'années, aujourd'hui dans le désert. Il conserve des squelettes d'animaux marins avec un détail exceptionnel.¦Livyatan melvillei : cachalot prédateur·Mégalodon·Thalassocnus : paresseux marin·Manchots fossiles
41¦Cerrejón¦La Guajira, Colombie¦Une mine de charbon conserve la plus ancienne forêt tropicale d'Amérique connue, du Paléocène, quelques millions d'années après l'extinction des dinosaures.¦Titanoboa cerrejonensis·Carbonemys : tortue géante·Feuilles d'une forêt tropicale
42¦Gadoufaoua (formation Elrhaz)¦Agadez, Niger¦C'est aujourd'hui le désert du Ténéré, mais il y a 125 à 112 millions d'années, de grands fleuves pleins de crocodiles le traversaient.¦Sarcosuchus imperator·Nigersaurus taqueti·Suchomimus tenerensis·Ouranosaurus nigeriensis
43¦Kem Kem¦Sud-est du Maroc¦Roches d'environ 95 millions d'années avec une quantité étonnante de prédateurs : dinosaures, crocodiles, ptérosaures et poissons géants. Ils n'ont peut-être pas tous vécu ensemble.¦Spinosaurus aegyptiacus·Carcharodontosaurus saharicus·Onchopristis : poisson-scie géant·Alanqa saharica
44¦Bassin d'Araripe¦Ceará, Brésil¦Géoparc de l'UNESCO. Ses roches du Crétacé inférieur gardent des poissons en trois dimensions, des insectes et certains des ptérosaures les mieux conservés.¦Thalassodromeus : ptérosaure à grande crête·Irritator challengeri·Poissons fossiles en 3D·Des milliers d'insectes
45¦Lourinhã¦District de Lisbonne, Portugal¦Falaises du Jurassique supérieur avec une faune très proche de celle d'Amérique du Nord. Célèbre pour ses œufs et ses empreintes de dinosaures.¦Torvosaurus gurneyi·Lourinhanosaurus : nid avec œufs et embryons·Miragaia longicollum
46¦Winton¦Queensland, Australie¦Plaines et rivières d'il y a 103 à 94 millions d'années. C'est le meilleur endroit pour connaître les grands dinosaures australiens.¦Diamantinasaurus matildae : avec son dernier repas conservé·Australovenator wintonensis·Savannasaurus elliottorum
47¦Mazon Creek¦Illinois, États-Unis¦Nodules de fer d'environ 309 millions d'années. En les ouvrant, on trouve des plantes et des animaux au corps mou qui ne se fossilisent presque jamais.¦Tullimonstrum : le mystérieux « monstre de Tully »·Fougères du Carbonifère·Méduses
48¦Rhynie¦Aberdeenshire, Écosse¦Une source volcanique a pétrifié un écosystème entier il y a environ 410 millions d'années. On voit jusqu'aux cellules de certaines des premières plantes terrestres.¦Rhynia et Aglaophyton : plantes sans feuilles·Champignons et lichens·Arachnides primitifs
49¦Cal Orcko¦Sucre, Bolivie¦Un mur presque vertical avec 12 092 empreintes de dinosaures réparties en 465 pistes. C'était le bord d'un lac ; les mouvements de la croûte terrestre l'ont redressé.¦Pistes de sauropodes·Pistes de théropodes·Empreintes d'ankylosaures et d'ornithopodes
50¦Berlin–Ichthyosaur¦Nevada, États-Unis¦Dans ces montagnes, à 2 100 m d'altitude, il y avait un océan il y a environ 227 millions d'années. Les ichtyosaures géants sont conservés là où on les a trouvés.¦Shonisaurus popularis : au moins 37 spécimens
51¦Empreintes d'Enciso¦La Rioja, Espagne¦L'un des meilleurs endroits d'Europe pour voir des empreintes de dinosaures en plein air. La commune en compte plus de 1 400, laissées dans la boue il y a environ 120 millions d'années.¦Valdecevillo : 168 empreintes, dont celles d'un grand carnivore·Pas de théropodes à trois doigts·Empreintes d'ornithopodes et de sauropodes·Un sentier d'environ 7 km qui relie plusieurs sites
52¦Côte des Dinosaures¦Asturies, Espagne¦Les falaises entre Gijón et Ribadesella gardent des empreintes du Jurassique supérieur. Elles sont classées Monument naturel depuis 2001, et le musée MUJA, à Colunga, a la forme d'une empreinte à trois doigts.¦Empreintes de sauropodes, théropodes, ornithopodes et stégosaures·Traces de ptérosaures·Empreintes de crocodiles, de tortues et de lézards·Plus de 500 empreintes de dinosaures étudiées dans la collection du MUJA
53¦Gisements d'Orce¦Grenade, Espagne¦Au bord d'un ancien lac vivaient des mammouths, des hippopotames et certains des premiers humains d'Europe occidentale, il y a entre 1,4 et 1,2 million d'années.¦Une dent de lait humaine, à Barranco León·Des milliers d'outils de pierre très simples·Restes de mammouth à Fuente Nueva 3·Des os marqués de coupures, signe qu'ils mangeaient de la viande
54¦Holzmaden¦Bade-Wurtemberg, Allemagne¦Des schistes noirs du fond d'une mer d'il y a environ 180 millions d'années. Il n'y avait presque pas d'oxygène, et certains ichtyosaures ont donc conservé jusqu'à leur peau.¦Stenopterygius : ichtyosaures avec la silhouette du corps·Femelles d'ichtyosaures avec des petits à l'intérieur·Crocodiles marins·Lis de mer qui vivaient accrochés à des troncs flottants
55¦Monte Bolca¦Vérone, Italie¦Des poissons d'une mer tropicale d'il y a environ 50 millions d'années, si bien conservés que l'on voit parfois des taches de couleur. On les récolte depuis le XVIe siècle.¦Environ 250 espèces de poissons·Eoplatax : un poisson chauve-souris aux très hautes nageoires·Un ancien cousin des baudroies·Plantes et insectes de la côte voisine
56¦Monte San Giorgio¦Suisse et Italie¦Le meilleur témoignage de la vie marine du Trias, il y a entre 245 et 230 millions d'années. Il est inscrit au patrimoine mondial depuis 2003.¦Environ 30 espèces de reptiles, presque tous marins·Tanystropheus : un reptile au cou immense·Environ 80 espèces de poissons·Plus de 10 000 fossiles récoltés
57¦Dmanissi¦Géorgie¦Sous les ruines d'une ville médiévale sont apparus les plus anciens humains connus hors d'Afrique avec des crânes complets : ils ont environ 1,8 million d'années.¦Cinq crânes très différents entre eux·Le crâne 5 : un cerveau d'un tiers du nôtre·Un ancien qui a vécu des années sans dents·Outils de pierre simples
58¦Zhucheng¦Shandong, Chine¦L'un des plus grands dépôts d'os de dinosaures du monde. Rien que depuis 2008, on en a sorti plus de 7 600 os, presque tous d'hadrosaures géants.¦Shantungosaurus : le plus grand hadrosaure connu·Zhuchengtyrannus : un tyrannosaure aussi grand que Tarbosaurus·Sinoceratops : un dinosaure à cornes, rare en Asie·Zhuchengceratops : un petit cousin de Triceratops
59¦Sangiran¦Java, Indonésie¦On a trouvé ici les restes de plus de 100 individus d'Homo erectus, vieux de 1,5 à 0,4 million d'années. Le site est inscrit au patrimoine mondial depuis 1996.¦Crânes d'Homo erectus·Outils de pierre·Anciens cousins des éléphants·Hippopotames, cerfs et buffles
60¦Liang Bua¦Flores, Indonésie¦La grotte où Homo floresiensis, le « hobbit », est apparu en 2003. Il a vécu dans la grotte et ses environs jusqu'à il y a environ 50 000 ans.¦Homo floresiensis : squelette d'une femme de 1,06 m·Stegodon : éléphants nains·Dragons de Komodo·Des milliers d'outils de pierre
61¦Grottes de Naracoorte¦Australie-Méridionale, Australie¦Pendant au moins 500 000 ans, des animaux sont tombés par des trous du sol sans pouvoir ressortir. En 1969, des explorateurs ont découvert la grande salle pleine d'os.¦Thylacoleo : le lion marsupial·Kangourous géants à face courte·Thylacines·Zygomaturus : un marsupial de la taille d'un taureau
62¦Miguasha¦Québec, Canada¦Une falaise pleine de poissons du Dévonien, d'il y a environ 380 millions d'années, quand certains commençaient à avoir des nageoires semblables à des pattes. Elle est inscrite au patrimoine mondial depuis 1999.¦Eusthenopteron : plus de 2 000 spécimens·Elpistostege : un poisson de 1,57 m avec des os de doigts dans la nageoire·Bothriolepis : un poisson cuirassé·Plantes anciennes du rivage
63¦Forêt pétrifiée¦Arizona, États-Unis¦Des troncs de plus de 200 millions d'années changés en pierre de toutes les couleurs. Au même endroit vivaient certains des premiers dinosaures d'Amérique du Nord.¦Araucarioxylon : de grands arbres pétrifiés·Phytosaures : semblables aux crocodiles, très abondants·Chindesaurus : un petit dinosaure ancien·Métoposaures : des amphibiens d'environ 3 m
64¦White Sands¦Nouveau-Mexique, États-Unis¦Des empreintes humaines au bord d'un lac asséché, datées de 23 000 à 21 000 ans. Elles avancent de milliers d'années l'arrivée des humains en Amérique, et plusieurs méthodes donnent des âges proches.¦Empreintes d'adultes et d'enfants·Paresseux géants suivis par des humains·Traces de mammouth·Empreintes de canidés et de félins
65¦Florissant¦Colorado, États-Unis¦Il y a environ 34 millions d'années, un volcan a barré un ruisseau et formé un lac. La cendre a recouvert feuilles et insectes avec un détail étonnant.¦Plus de 1 500 espèces d'insectes·Des papillons, très rares comme fossiles·Souches géantes de séquoia changées en pierre·Feuilles, fleurs et fruits
66¦Cerro de los Batallones¦Madrid, Espagne¦Des grottes qui, il y a environ 9 millions d'années, étaient des pièges naturels : les carnivores entraient et ne pouvaient plus sortir. On les a découvertes en 1991, en cherchant de l'argile dans une mine.¦Machairodus et Promegantereon, des félins à dents de sabre·Bien plus de carnivores que d'herbivores dans deux des grottes·Neuf sites sur la même colline·À environ 30 km au sud de Madrid
67¦Angeac-Charente¦Charente, France¦Un ancien marécage d'il y a environ 140 millions d'années, découvert dans une carrière en 2010. On y fouille presque chaque été et il a livré des milliers d'os.¦Un fémur de sauropode de plus de 2 m de long·Des centaines d'os de dinosaures à allure d'autruche·Tortues, crocodiles et poissons·Plus de 7 500 fossiles identifiés entre 2010 et 2017
68¦Plage aux Ptérosaures (Crayssac)¦Lot, France¦Un ancien rivage boueux d'il y a environ 150 millions d'années, couvert d'empreintes. C'est ici qu'on a trouvé les premières traces connues d'un ptérosaure en train d'atterrir.¦Des pistes de ptérosaures qui marchaient à quatre pattes·Les marques d'un atterrissage·Des empreintes de dinosaures et de crocodiles·Un musée construit au-dessus pour les protéger
69¦Ashfall¦Nebraska, États-Unis¦Une mare où des troupeaux entiers sont morts il y a environ 12 millions d'années : ils ont respiré la cendre d'un volcan situé à environ 1 500 km. Les squelettes sont encore entiers dans le sol.¦Plus de cent rhinocéros Teleoceras·De petits chevaux et chameaux·Des oiseaux, morts les premiers·Un bâtiment couvre les os, visibles là où on les a trouvés
70¦The Mammoth Site¦Dakota du Sud, États-Unis¦Un trou d'eau tiède aux parois glissantes où les mammouths tombaient sans pouvoir ressortir. Une pelleteuse qui préparait le terrain pour des maisons l'a découvert en 1974.¦Plus de 60 mammouths, presque tous de Colomb·Quelques mammouths laineux aussi·Ceux qu'on a identifiés sont des mâles, presque tous jeunes·On peut le visiter pendant les fouilles
71¦Ardoises de Hunsrück¦Rhénanie-Palatinat, Allemagne¦Des ardoises d'environ 405 millions d'années où la pyrite, un minéral doré, a recouvert les corps des animaux du fond de la mer. Aux rayons X, on les voit de l'intérieur.¦Des étoiles de mer avec tous leurs bras·Des trilobites avec pattes et antennes·Des lis de mer·Plus de 260 espèces décrites
72¦Formation de Gogo¦Kimberley, Australie¦Un récif du Dévonien, d'il y a environ 380 millions d'années. Les poissons n'ont pas été écrasés : ils sont conservés en trois dimensions, parfois avec des muscles et des nerfs.¦Près de 50 espèces de poissons·Materpiscis, un poisson avec son petit à l'intérieur et le cordon ombilical·De nombreux placodermes, des poissons cuirassés·Des restes de muscles et de nerfs
73¦Grotte de Rising Star¦Gauteng, Afrique du Sud¦En 2013, deux spéléologues ont trouvé, au bout d'un passage très étroit, les os d'une espèce humaine inconnue : Homo naledi.¦Plus de 1 500 fossiles d'Homo naledi·Au moins 15 individus, des enfants aux personnes âgées·Ils ont entre 335 000 et 236 000 ans·On discute encore de la façon dont les corps sont arrivés là
74¦Laetoli¦Tanzanie¦Il y a environ 3,66 millions d'années, plusieurs hominines ont marché sur de la cendre volcanique mouillée. Leurs empreintes prouvent qu'ils marchaient déjà sur deux jambes.¦Une piste de près de 27 m avec environ 70 empreintes·Probablement de l'espèce de Lucy, Australopithecus afarensis·Des empreintes de beaucoup d'autres animaux·L'équipe de Mary Leakey a trouvé la piste en 1978
75¦Koobi Fora¦Lac Turkana, Kenya¦La rive est du lac Turkana, l'un des lieux les plus riches du monde en fossiles humains. Il montre que plusieurs espèces humaines y vivaient il y a près de 2 millions d'années.¦KNM-ER 1470, un crâne d'Homo rudolfensis trouvé en 1972·KNM-ER 3733, un crâne d'Homo erectus presque entier·Plus de 200 fossiles d'hominines dans la région·Au moins trois espèces humaines à la même époque
76¦Egg Mountain (formation de Two Medicine)¦Montana, États-Unis¦La « montagne aux œufs », d'il y a environ 76 millions d'années. On y a trouvé des nids avec des petits, qui indiquent que certains dinosaures s'occupaient de leurs jeunes.¦Des nids de Maiasaura groupés, comme une colonie·Des petits qui restaient au nid et recevaient de la nourriture·Des œufs et des nids de Troodon·Les premiers os de jeunes sont apparus en 1978
77¦Sirius Passet¦Nord du Groenland¦L'un des sites les plus au nord du monde. Ses animaux vivaient il y a environ 518 millions d'années, avant ceux des schistes de Burgess.¦Halkieria, un animal couvert d'écailles avec une coquille à chaque bout·Kerygmachela, un cousin ancien des arthropodes·Environ 40 espèces·Découvert en 1984
78¦Can Mata (Els Hostalets de Pierola)¦Barcelone, Espagne¦Une décharge où les paléontologues surveillent chaque creusement. On y a trouvé plus de 60 000 restes d'animaux d'il y a environ 12 millions d'années.¦« Pau » (Pierolapithecus), un ancien grand singe trouvé en 2002·D'autres grands singes fossiles de la même époque·Plus de 60 000 restes de vertébrés·Les machines s'arrêtent dès qu'un fossile apparaît
79¦Zhoukoudian¦Pékin, Chine¦La grotte de l'« Homme de Pékin », un groupe d'Homo erectus qui y a vécu il y a environ 770 000 à 400 000 ans.¦Un crâne trouvé par Pei Wenzhong le 2 décembre 1929·Les restes d'environ 40 personnes·Presque tous les os ont été perdus en 1941, pendant la guerre·Heureusement, on en avait fait des copies
80¦Pikermi¦Attique, Grèce¦Près d'Athènes, ce site conserve les animaux d'une savane européenne d'il y a environ 7 millions d'années. On y fouille depuis le XIXe siècle.¦Mesopithecus, un singe ancien·Plus de 40 espèces de mammifères·Des soldats l'ont découvert en 1839·Albert Gaudry a publié la première grande étude
81¦Bear Gulch¦Montana, États-Unis¦Une baie tropicale d'il y a environ 320 millions d'années. Ses poissons sont si bien conservés qu'on voit des vaisseaux sanguins et des restes de couleur.¦Beaucoup d'étranges cousins des requins·Plus de 100 espèces de poissons·Plusieurs cœlacanthes·Des organes et des derniers repas conservés
82¦Tlayúa¦Puebla, Mexique¦Des carrières de dalles du centre du Mexique, vieilles de plus de 100 millions d'années. La famille Aranguthy, propriétaire de la carrière, a aidé les scientifiques à extraire les fossiles.¦Plus des trois quarts des fossiles sont des poissons·Le premier cœlacanthe trouvé au Mexique·L'université UNAM l'étudie depuis 1981·Un musée à côté des carrières
83¦Auca Mahuevo¦Neuquén, Argentine¦Un immense champ de nids de titanosaures d'il y a environ 80 millions d'années, découvert en 1997 par une équipe qui cherchait des oiseaux fossiles.¦Des milliers d'œufs sur plus de 1 km²·Les premiers embryons certains de sauropode·Des morceaux de peau des petits·Des pontes de 15 à 35 œufs
84¦Emu Bay¦Île Kangourou, Australie¦Des schistes d'il y a environ 515 millions d'années, semblables à ceux de Burgess mais plus anciens. Ils sont célèbres pour leurs yeux fossiles.¦Un œil d'Anomalocaris avec au moins 16 000 lentilles·Des trilobites Redlichia·Des vers et des arthropodes à corps mou·Plus de 50 espèces
85¦Red Hill¦Pennsylvanie, États-Unis¦Une tranchée de route qui montre un fleuve d'il y a environ 365 millions d'années, juste quand les premiers animaux à pattes commençaient à sortir de l'eau.¦Hynerpeton, l'un des premiers animaux à pattes, trouvé en 1993·Hyneria, un grand poisson chasseur·Archaeopteris, l'un des premiers arbres·Ted Daeschler et Neil Shubin l'ont trouvé
86¦Geiseltal¦Saxe-Anhalt, Allemagne¦Une ancienne mine de charbon au sud de Halle. Il y a 48 à 41 millions d'années, c'était un marécage chaud, plein d'animaux.¦Un squelette entier de Propalaeotherium, un cheval minuscule, trouvé en 1933·Des coléoptères qui ont encore leur couleur·Des serpents, des grenouilles et des poissons·Au moins 30 000 fossiles de vertébrés
87¦Djebel Irhoud¦Safi, Maroc¦On y a trouvé les plus anciens fossiles connus de notre espèce, Homo sapiens : ils ont environ 300 000 ans.¦Un crâne trouvé par des mineurs en 1961·Des outils de pierre brûlés, qui ont permis de connaître la date·L'étude de 2017 a changé l'histoire de notre espèce·Tous les experts ne pensent pas que c'étaient déjà des Homo sapiens
`,
/* id¦artículo de Wikipedia en francés (vacío: solo hay en otro idioma) */
enlaces: `
1¦https://fr.wikipedia.org/wiki/Formation_de_Hell_Creek
2¦https://fr.wikipedia.org/wiki/Calcaire_de_Solnhofen
4¦https://fr.wikipedia.org/wiki/Flaming_Cliffs
5¦https://fr.wikipedia.org/wiki/Formation_de_Yixian
6¦https://fr.wikipedia.org/wiki/Formation_de_Morrison
7¦https://fr.wikipedia.org/wiki/Formation_de_Tendaguru
10¦https://fr.wikipedia.org/wiki/Collines_Ediacara
15¦
16¦https://fr.wikipedia.org/wiki/Gorges_d%27Olduva%C3%AF
17¦
19¦https://fr.wikipedia.org/wiki/Lyme_Regis
24¦https://fr.wikipedia.org/wiki/Formation_de_Bahariya
20¦https://fr.wikipedia.org/wiki/Formation_de_Nemegt
21¦https://fr.wikipedia.org/wiki/Formation_de_Shaximiao
22¦
23¦https://fr.wikipedia.org/wiki/Supergroupe_du_Karoo
25¦https://fr.wikipedia.org/wiki/Dinosaur_National_Monument
26¦https://fr.wikipedia.org/wiki/Jurassic_National_Monument
27¦
28¦https://fr.wikipedia.org/wiki/Turiasaurus
29¦https://fr.wikipedia.org/wiki/Lohuecotitan
30¦https://fr.wikipedia.org/wiki/Sierra_d%27Atapuerca
31¦https://fr.wikipedia.org/wiki/%C3%8Ele_Ha%C8%9Beg
32¦https://fr.wikipedia.org/wiki/Bernissart
33¦
34¦https://fr.wikipedia.org/wiki/R%C3%A9serve_%C3%A9cologique_de_Mistaken_Point
35¦https://fr.wikipedia.org/wiki/Sterkfontein
36¦https://fr.wikipedia.org/wiki/Hadar_(%C3%89thiopie)
37¦https://fr.wikipedia.org/wiki/Monument_national_de_Fossil_Butte
38¦https://fr.wikipedia.org/wiki/Dinosaur_Cove
39¦https://fr.wikipedia.org/wiki/Ouadi_Al-Hitan
40¦
41¦
42¦https://fr.wikipedia.org/wiki/Formation_d%27Elrhaz
43¦https://fr.wikipedia.org/wiki/Kem_Kem
44¦
45¦https://fr.wikipedia.org/wiki/Formation_de_Lourinh%C3%A3
46¦https://fr.wikipedia.org/wiki/Formation_de_Winton
47¦https://fr.wikipedia.org/wiki/Mazon_Creek
48¦https://fr.wikipedia.org/wiki/Chert_de_Rhynie
49¦
50¦
51¦https://fr.wikipedia.org/wiki/Enciso_(La_Rioja)
53¦https://fr.wikipedia.org/wiki/Orce
54¦https://fr.wikipedia.org/wiki/Holzmaden
56¦https://fr.wikipedia.org/wiki/Monte_San_Giorgio
58¦https://fr.wikipedia.org/wiki/Zhucheng
59¦https://fr.wikipedia.org/wiki/Site_des_premiers_hommes_de_Sangiran
60¦https://fr.wikipedia.org/wiki/Liang_Bua
61¦https://fr.wikipedia.org/wiki/Parc_national_de_Naracoorte_Caves
62¦https://fr.wikipedia.org/wiki/Parc_national_de_Miguasha
63¦https://fr.wikipedia.org/wiki/Parc_national_de_Petrified_Forest
64¦https://fr.wikipedia.org/wiki/Parc_national_des_White_Sands
65¦https://fr.wikipedia.org/wiki/Florissant_Fossil_Beds_National_Monument
66¦https://fr.wikipedia.org/wiki/Cerro_de_los_Batallones
67¦https://fr.wikipedia.org/wiki/Angeac-Charente
68¦https://fr.wikipedia.org/wiki/Crayssac
71¦https://fr.wikipedia.org/wiki/Ardoises_d%27Hunsr%C3%BCck
72¦https://fr.wikipedia.org/wiki/Formation_de_Gogo
73¦https://fr.wikipedia.org/wiki/Grottes_de_Rising_Star
74¦https://fr.wikipedia.org/wiki/Laetoli
75¦https://fr.wikipedia.org/wiki/Koobi_Fora
76¦https://fr.wikipedia.org/wiki/Formation_de_Two_Medicine
77¦https://fr.wikipedia.org/wiki/Sirius_Passet
78¦https://fr.wikipedia.org/wiki/Els_Hostalets_de_Pierola
79¦https://fr.wikipedia.org/wiki/Zhoukoudian
80¦https://fr.wikipedia.org/wiki/Pikérmi
84¦https://fr.wikipedia.org/wiki/Schistes_d'Emu_Bay
85¦https://fr.wikipedia.org/wiki/Hynerpeton
86¦https://fr.wikipedia.org/wiki/Gisement_de_fossiles_du_Geiseltal
87¦https://fr.wikipedia.org/wiki/Djebel_Irhoud
`,
/* id¦descripción¦título pág. 1¦texto pág. 1¦título pág. 2¦texto pág. 2... */
libros: `
1¦L'histoire des dinosaures, de leurs origines à leur extinction, racontée par l'un des paléontologues les plus connus.¦À propos de ce livre¦<p class='drop-cap'>Steve Brusatte raconte toute l'histoire des dinosaures : comment ces petits animaux du Trias ont fini par dominer la terre ferme, et comment presque tous ont disparu il y a 66 millions d'années.</p><p>Il mêle la science à ses propres expéditions et aux portraits d'autres chasseurs de fossiles.</p>
2¦Encyclopédie illustrée de la vie sur Terre, des premiers microbes aux humains modernes.¦À propos de ce livre¦<p class='drop-cap'>Elle parcourt la vie sur Terre période par période, avec des photos de fossiles et des reconstructions d'animaux et de plantes.</p><p>C'est un livre à feuilleter et à consulter, plus qu'à lire du début à la fin.</p>
3¦Le géologue qui a trouvé les preuves du grand impact raconte une découverte qui a changé la paléontologie.¦À propos de ce livre¦<p class='drop-cap'>Walter Alvarez raconte comment lui, son père Luis (prix Nobel de physique) et leurs collègues ont trouvé trop d'iridium dans une fine couche d'argile d'Italie, datant de la toute fin du Crétacé.</p><p>L'iridium est rare dans la croûte terrestre et plus courant dans les astéroïdes. Le livre suit la recherche de preuves jusqu'au cratère de Chicxulub, au Mexique.</p>
4¦L'histoire vraie d'un squelette sorti illégalement de Mongolie et du commerce des fossiles.¦À propos de ce livre¦<p class='drop-cap'>Le livre suit Eric Prokopi, un vendeur de fossiles de Floride, et un squelette de Tarbosaurus vendu aux enchères à New York en 2012 pour environ un million de dollars.</p><p>Le fossile était sorti illégalement de Mongolie. Le livre raconte comment il est rentré dans son pays en 2013 et comment fonctionne ce marché.</p>
5¦Guide des animaux de la formation de Morrison, les roches jurassiques les plus riches en dinosaures d'Amérique du Nord.¦À propos de ce livre¦<p class='drop-cap'>John Foster décrit les animaux et les plantes de la formation de Morrison, où l'on a trouvé Diplodocus, Allosaurus ou Stegosaurus.</p><p>C'est un livre technique : il passe en revue les gisements, les espèces et l'écosystème d'il y a environ 150 millions d'années.</p>
6¦Le classique de Gould sur les schistes de Burgess et la part du hasard dans l'évolution.¦À propos de ce livre¦<p class='drop-cap'>Stephen Jay Gould raconte la découverte des schistes de Burgess en 1909 et comment, des décennies plus tard, d'autres scientifiques ont réétudié leurs fossiles et vu à quel point ils étaient étranges.</p><p>Son idée principale : l'évolution dépend beaucoup du hasard. Le livre date de 1989, et plusieurs de ses interprétations ont changé depuis.</p>
7¦Un panorama complet des dinosaures sud-américains, par l'un des paléontologues argentins les plus connus.¦À propos de ce livre¦<p class='drop-cap'>Fernando Novas parcourt les dinosaures trouvés de la Patagonie au Pérou : leur apparence, leurs liens de parenté et leur évolution.</p><p>C'est un livre technique, pour ceux qui connaissent déjà les noms de base. Il aide à comprendre pourquoi l'Amérique du Sud a eu des dinosaures si différents de ceux du Nord.</p>
8¦Ces parties de notre corps qui viennent des poissons et d'autres ancêtres très anciens.¦À propos de ce livre¦<p class='drop-cap'>Neil Shubin, l'un des découvreurs de Tiktaalik, explique quelles parties de notre corps viennent de poissons et d'autres animaux anciens : les mains, la tête, les dents ou l'oreille.</p><p>Il relie les fossiles à la génétique, et s'adresse à tous les publics.</p>
9¦L'avis contraire : un ornithologue qui n'accepte pas que les oiseaux descendent des dinosaures. Utile pour voir comment on débat en science.¦À propos de ce livre¦<p class='drop-cap'>Alan Feduccia soutient que beaucoup de « dinosaures à plumes » de Chine étaient en fait des oiseaux, dont certains incapables de voler.</p><p>Presque tous les paléontologues sont en désaccord : les preuves que les oiseaux sont des dinosaures théropodes sont très nombreuses. Il faut le lire en sachant qu'il défend une position minoritaire.</p>
10¦L'histoire de l'art paléontologique, des premières reconstructions de 1830 jusqu'à 1990.¦À propos de ce livre¦<p class='drop-cap'>Zoë Lescaze réunit des peintures, des gravures et des fresques d'animaux préhistoriques réalisées entre 1830 et 1990.</p><p>Elle montre comment l'image des dinosaures a changé à chaque époque, et combien elle dépendait de l'imagination quand on n'avait que quelques os.</p>
11¦Les dinosaures comme partie d'écosystèmes entiers, et non comme des monstres isolés.¦À propos de ce livre¦<p class='drop-cap'>Scott Sampson présente les dinosaures dans leur écosystème : ce qu'ils mangeaient, qui les mangeait et le rôle des plantes, du climat et du mouvement des continents.</p><p>Il aide à comprendre comment fonctionnait leur monde, et pas seulement chaque animal.</p>
12¦Guide illustré des dinosaures, avec des dessins de squelettes et des données sur plus de 700 espèces.¦À propos de ce livre¦<p class='drop-cap'>Gregory S. Paul est connu pour ses dessins très détaillés de squelettes de dinosaures.</p><p>Le guide donne la taille, le poids, l'époque et le lieu de plus de 700 espèces. Certains noms et classements qu'il utilise sont discutés.</p>
13¦Science, histoire, contes et légendes de la paléontologie, par l'un des paléontologues espagnols les plus connus.¦À propos de ce livre¦<p class='drop-cap'>José Luis Sanz, qui a étudié les fossiles de Las Hoyas (Cuenca), mélange dans ce livre la science des fossiles, son histoire, ses anecdotes et ses légendes.</p><p>Il est écrit en espagnol et compte presque 600 pages.</p>
14¦Des millions de pages de publications scientifiques historiques en accès libre sur l'histoire naturelle.¦À propos de cette bibliothèque¦<p class='drop-cap'>La Biodiversity Heritage Library est l'une des plus grandes archives numériques du monde sur la biodiversité : plus de 60 millions de pages de livres, revues et manuscrits.</p><p>Tout est en accès libre et gratuit sur biodiversitylibrary.org.</p>
15¦Revue scientifique de paléontologie en accès totalement libre, avec des articles relus par des pairs.¦À propos de cette revue¦<p class='drop-cap'>Palaeontologia Electronica est une revue de paléontologie en accès libre. Ce fut l'une des premières revues scientifiques uniquement numériques, dès 1998.</p><p>Tous les articles sont relus par des pairs et se téléchargent gratuitement sur palaeo-electronica.org.</p>
16¦Il défend que les oiseaux sont des dinosaures vivants et raconte comment le vol est apparu et s'est perdu.¦À propos de ce livre¦<p class='drop-cap'>Gregory S. Paul soutient que les oiseaux descendent de dinosaures théropodes. Il propose aussi des idées discutées, par exemple que certains dinosaures descendraient d'ancêtres qui volaient.</p>
17¦Un voyage à rebours dans des écosystèmes disparus, d'aujourd'hui à l'Édiacarien.¦À propos de ce livre¦<p class='drop-cap'>Le paléontologue Thomas Halliday parcourt l'histoire de la Terre à l'envers. Chaque chapitre décrit un paysage précis d'une époque, avec ses animaux et ses plantes, sur environ 550 millions d'années.</p>
18¦Une histoire de la vie sur Terre racontée par un paléontologue du Muséum d'histoire naturelle de Londres.¦À propos de ce livre¦<p class='drop-cap'>Richard Fortey raconte l'évolution de la vie depuis les premiers microbes, en mêlant science, visites de gisements et anecdotes de travail.</p>
19¦Tout sur les trilobites, les arthropodes marins qui ont peuplé les mers du Paléozoïque.¦À propos de ce livre¦<p class='drop-cap'>Fortey, spécialiste des trilobites, explique comment ils vivaient, comment étaient leurs yeux et ce que nous apprennent ces animaux qui ont existé pendant environ 270 millions d'années.</p>
20¦La véritable histoire des premiers chasseurs de fossiles du XIXe siècle et de leur rivalité.¦À propos de ce livre¦<p class='drop-cap'>Le livre suit Gideon Mantell et Richard Owen, deux figures de la découverte des dinosaures dans l'Angleterre du XIXe siècle, et raconte le rôle de collectionneurs comme Mary Anning.</p>
21¦La découverte de Lucy en Éthiopie et ce qu'elle a changé dans notre vision de l'évolution humaine.¦À propos de ce livre¦<p class='drop-cap'>Donald Johanson raconte comment son équipe a trouvé en 1974 le squelette partiel d'Australopithecus afarensis, d'environ 3,2 millions d'années, et comment on a interprété sa place dans l'évolution humaine.</p>
22¦Roman historique inspiré de la vie de la chasseuse de fossiles Mary Anning.¦À propos de ce livre¦<p class='drop-cap'>Roman sur Mary Anning et son amie Elizabeth Philpot sur la côte de Lyme Regis, au début du XIXe siècle, et sur la façon dont leurs découvertes de reptiles marins ont bousculé les idées de l'époque.</p>
`
};

/* Campos cortos que se repiten: primero frases enteras y después palabras sueltas */
var FR_FRASES = `
~8–13 m según la especie¦~8–13 m selon l'espèce
Hasta ~70 cm de envergadura¦Jusqu'à ~70 cm d'envergure
Bosques y llanuras del oeste de Norteamérica¦Forêts et plaines de l'ouest de l'Amérique du Nord
Alberta, Canadá¦Alberta, Canada
Llanuras costeras del oeste de Norteamérica¦Plaines côtières de l'ouest de l'Amérique du Nord
Llanuras con ríos del sur de Inglaterra¦Plaines fluviales du sud de l'Angleterre
Isla de Wight, Inglaterra¦Île de Wight, Angleterre
Costas del sur de Inglaterra¦Côtes du sud de l'Angleterre
Charmouth, Inglaterra¦Charmouth, Angleterre
Costas y bosques del este de África¦Côtes et forêts de l'est de l'Afrique
Tendaguru, Tanzania¦Tendaguru, Tanzanie
Llanuras con ríos de la India¦Plaines fluviales d'Inde
Guyarat, India¦Gujarat, Inde
Mar interior de Norteamérica¦Mer intérieure d'Amérique du Nord
Kansas, EE. UU.¦Kansas, États-Unis
Mares poco profundos de Europa¦Mers peu profondes d'Europe
Inglaterra¦Angleterre
Mares de casi todo el mundo¦Mers de presque tout le globe
Bosques con lagos de China¦Forêts et lacs de Chine
Liaoning, China¦Liaoning, Chine
Llanuras y bosques de Norteamérica¦Plaines et forêts d'Amérique du Nord
Estados Unidos¦États-Unis
Praderas de Sudamérica¦Prairies d'Amérique du Sud
Argentina¦Argentine
Costas del Pacífico de Sudamérica¦Côtes pacifiques d'Amérique du Sud
Formación Pisco, Perú¦Formation de Pisco, Pérou
Llanuras húmedas de Norteamérica y Europa¦Plaines humides d'Amérique du Nord et d'Europe
Texas, EE. UU.¦Texas, États-Unis
Groenlandia¦Groenland
Columbia Británica, Canadá¦Colombie-Britannique, Canada
Costas y deltas del sur de China¦Côtes et deltas du sud de la Chine
Guizhou, China¦Guizhou, Chine
350–600 kg los machos¦350–600 kg les mâles
~2 m sin la cola¦~2 m sans la queue
1,55–1,8 m de alto los toros¦1,55–1,8 m de haut pour les taureaux
Yaoming Hu y su equipo¦Yaoming Hu et son équipe
Ordovícico (~470–445 Ma)¦Ordovicien (~470–445 Ma)
Bosques y montañas de Europa¦Forêts et montagnes d'Europe
Alemania¦Allemagne
Estepas frías de Europa, Asia y Alaska¦Steppes froides d'Europe, d'Asie et d'Alaska
Llanuras abiertas de Europa, Asia, África y América¦Plaines ouvertes d'Europe, d'Asie, d'Afrique et d'Amérique
Inglaterra¦Angleterre
Bosques y praderas de Europa, Asia y el norte de África¦Forêts et prairies d'Europe, d'Asie et d'Afrique du Nord
Europa¦Europe
Llanuras de Sudamérica¦Plaines d'Amérique du Sud
Patagonia, Argentina¦Patagonie, Argentine
Bosques y pantanos del norte de África¦Forêts et marécages d'Afrique du Nord
El Fayum, Egipto¦Le Fayoum, Égypte
Bosques de Europa¦Forêts d'Europe
Eppelsheim, Alemania¦Eppelsheim, Allemagne
Llanuras de Norteamérica¦Plaines d'Amérique du Nord
Oregón y Nebraska, EE. UU.¦Oregon et Nebraska, États-Unis
Llanuras y bosques de Norteamérica¦Plaines et forêts d'Amérique du Nord
Colorado, EE. UU.¦Colorado, États-Unis
Bosques de Norteamérica¦Forêts d'Amérique du Nord
Oeste de EE. UU.¦Ouest des États-Unis
Ríos y charcas del sur de Asia¦Rivières et mares d'Asie du Sud
Kohat, Pakistán¦Kohat, Pakistan
Costas del Pacífico de Sudamérica¦Côtes pacifiques d'Amérique du Sud
Formación Pisco, Perú¦Formation de Pisco, Pérou
Llanuras secas de Australia¦Plaines sèches d'Australie
Australia¦Australie
Bosques de Asia con volcanes¦Forêts volcaniques d'Asie
Liaoning, China¦Liaoning, Chine
Llanuras secas de Rusia¦Plaines sèches de Russie
Río Dviná Septentrional, Rusia¦Rivière Dvina septentrionale, Russie
Mares poco profundos¦Mers peu profondes
Illinois y Montana, EE. UU.¦Illinois et Montana, États-Unis
Costas y lagunas saladas¦Côtes et lagunes salées
Nueva York, EE. UU.¦New York, États-Unis
Llanuras semiáridas de Madagascar¦Plaines semi-arides de Madagascar
Ríos y lagos del norte de Sudamérica¦Fleuves et lacs du nord de l'Amérique du Sud
Llanuras del sur de Norteamérica¦Plaines du sud de l'Amérique du Nord
Florida, EE. UU.¦Floride, États-Unis
Llanuras con ríos de Portugal¦Plaines et rivières du Portugal
Cretácico tardío (edad exacta discutida)¦Crétacé supérieur (âge exact discuté)
Ordovícico temprano (~480 Ma)¦Ordovicien inférieur (~480 Ma)
Ediacárico (~567–550 Ma)¦Édiacarien (~567–550 Ma)
Holoceno (extinta hacia el siglo XI)¦Holocène (disparu vers le XIe siècle)
Desconocida (quizá omnívoro)¦Inconnu (peut-être omnivore)
Desconocida (quizá herbívoro)¦Inconnu (peut-être herbivore)
Desconocida (quizá partículas del agua)¦Inconnu (peut-être des particules dans l'eau)
Desconocida (quizá microbios del fondo)¦Inconnu (peut-être des microbes du fond)
Carnívoro (insectos)¦Carnivore (insectes)
Carnívoro (moluscos)¦Carnivore (mollusques)
Carnívoro (plancton)¦Carnivore (plancton)
Carnívoro (animales diminutos del agua)¦Carnivore (animaux minuscules de l'eau)
13–26 m, según la especie¦13–26 m, selon l'espèce
~1 m (quizá más, por la cola)¦~1 m (peut-être plus, à cause de la queue)
Hasta 5–7 m en las especies mayores¦Jusqu'à 5–7 m pour les plus grandes espèces
Hasta 1,8 m de envergadura¦Jusqu'à 1,8 m d'envergure
3–4 m de envergadura (estimado)¦3–4 m d'envergure (estimation)
2,5–3 m de envergadura¦2,5–3 m d'envergure
Desconocido: solo se conoce el cráneo (83 cm)¦Inconnue : on ne connaît que le crâne (83 cm)
1,6–1,7 m de alto a los hombros¦1,6–1,7 m de haut au garrot
~1,8–2,2 m de alto a los hombros¦~1,8–2,2 m de haut au garrot
~1,5 m (sin la cola)¦~1,5 m (sans la queue)
De pocos milímetros a más de 1 m¦De quelques millimètres à plus de 1 m
4,5–7 m (muy discutido)¦4,5–7 m (très discuté)
3–4,5 m, según la fuente¦3–4,5 m, selon la source
25.000–59.000 kg (muy discutido)¦25 000–59 000 kg (très discuté)
480–1.000 kg (muy discutido)¦480–1 000 kg (très discuté)
Varias decenas de toneladas en las especies mayores¦Plusieurs dizaines de tonnes pour les plus grandes espèces
Pocos kilos¦Quelques kilos
Más de 100 kg (estimado)¦Plus de 100 kg (estimation)
~770 kg los machos grandes¦~770 kg pour les grands mâles
Llanuras semiáridas con ríos de Madagascar¦Plaines semi-arides et rivières de Madagascar
Costas y bosques de Inglaterra¦Côtes et forêts d'Angleterre
Oxfordshire, Inglaterra¦Oxfordshire, Angleterre
Mongolia Interior, China¦Mongolie-Intérieure, Chine
Santa Cruz, Patagonia, Argentina¦Santa Cruz, Patagonie, Argentine
Sichuan, China¦Sichuan, Chine
Dashanpu, Sichuan, China¦Dashanpu, Sichuan, Chine
Llanuras costeras de Alberta y Alaska¦Plaines côtières de l'Alberta et de l'Alaska
Alberta, Canadá, y Alaska, EE. UU.¦Alberta, Canada, et Alaska, États-Unis
Zhucheng, Shandong, China¦Zhucheng, Shandong, Chine
Bosques polares del sur de Australia¦Forêts polaires du sud de l'Australie
Dinosaur Cove, Australia¦Dinosaur Cove, Australie
Costas y mares someros de Europa y Asia¦Côtes et mers peu profondes d'Europe et d'Asie
Baviera, Alemania¦Bavière, Allemagne
Costas y mares someros de Europa¦Côtes et mers peu profondes d'Europe
Alemania¦Allemagne
Lagunas del noreste de Brasil¦Lagunes du nord-est du Brésil
Cuenca de Araripe, Brasil¦Bassin d'Araripe, Brésil
Lagos del centro de Argentina¦Lacs du centre de l'Argentine
San Luis, Argentina¦San Luis, Argentine
Comallo, Río Negro, Argentina¦Comallo, Río Negro, Argentine
Bosques y sabanas de Madagascar¦Forêts et savanes de Madagascar
Llanuras de Asia¦Plaines d'Asie
Praderas y bosques de América del Norte¦Prairies et forêts d'Amérique du Nord
California, EE. UU.¦Californie, États-Unis
Indiana, EE. UU.¦Indiana, États-Unis
Bosques de América del Norte¦Forêts d'Amérique du Nord
Nueva York y Kentucky, EE. UU.¦New York et Kentucky, États-Unis
Rusia, Ucrania y Kazajistán¦Russie, Ukraine et Kazakhstan
Sabanas y bosques del sur de Asia¦Savanes et forêts d'Asie du Sud
Colinas Siwalik, India¦Collines Siwalik, Inde
Sabanas y bosques de África y Asia¦Savanes et forêts d'Afrique et d'Asie
Java, Indonesia¦Java, Indonésie
Bosques de la isla de Flores¦Forêts de l'île de Flores
Cueva de Liang Bua, Flores, Indonesia¦Grotte de Liang Bua, Flores, Indonésie
Peterborough, Inglaterra¦Peterborough, Angleterre
Ríos y pantanos del Devónico¦Rivières et marais du Dévonien
Groenlandia¦Groenland
Mares fríos cerca del polo sur¦Mers froides près du pôle Sud
Fezouata, Marruecos¦Fezouata, Maroc
Australia, Rusia y Ucrania¦Australie, Russie et Ukraine
Post, Texas, EE. UU.¦Post, Texas, États-Unis
Catamarca, Argentina¦Catamarca, Argentine
Ríos y bosques de Uruguay¦Rivières et forêts de l'Uruguay
Bosques abiertos y praderas de Australia¦Forêts claires et prairies d'Australie
Orillas de ríos y lagos de Pangea¦Bords de rivières et de lacs de la Pangée
Región de Perm, Rusia¦Région de Perm, Russie
10–12 m de envergadura (estimado)¦10–12 m d'envergure (estimation)
Fondo de mares poco profundos¦Fond de mers peu profondes
Canadá (Burgess Shale)¦Canada (schistes de Burgess)
Mares tropicales poco profundos¦Mers tropicales peu profondes
Canadá (Manitoba)¦Canada (Manitoba)
David Rudkin y colegas¦David Rudkin et ses collègues
Ríos, lagos y pantanos¦Rivières, lacs et marais
Texas y Nuevo México, EE. UU.¦Texas et Nouveau-Mexique, États-Unis
Texas, EE. UU.¦Texas, États-Unis
Mar interior salado¦Mer intérieure salée
Sudáfrica, Namibia, Brasil y Uruguay¦Afrique du Sud, Namibie, Brésil et Uruguay
Costas y mares cálidos¦Côtes et mers chaudes
Suiza e Italia (Monte San Giorgio)¦Suisse et Italie (Monte San Giorgio)
Hermann von Meyer (género)¦Hermann von Meyer (genre)
Llanuras cálidas y secas¦Plaines chaudes et sèches
Sudáfrica, Argentina y la Antártida¦Afrique du Sud, Argentine et Antarctique
Bosques templados¦Forêts tempérées
Antártida (monte Kirkpatrick)¦Antarctique (mont Kirkpatrick)
Llanuras costeras¦Plaines côtières
Tanzania (Tendaguru)¦Tanzanie (Tendaguru)
Níger (desierto del Teneré)¦Niger (désert du Ténéré)
Paul Sereno y colegas¦Paul Sereno et ses collègues
Llanuras y costas con ríos¦Plaines et côtes avec des rivières
Oklahoma y Texas, EE. UU.¦Oklahoma et Texas, États-Unis
J. Willis Stovall y Wann Langston¦J. Willis Stovall et Wann Langston
Bosques y llanuras costeras¦Forêts et plaines côtières
Humedal con lagos¦Zone humide avec des lacs
España (Las Hoyas, Cuenca)¦Espagne (Las Hoyas, Cuenca)
Bernardino Pérez-Moreno y colegas¦Bernardino Pérez-Moreno et ses collègues
Ríos, estuarios y costas¦Rivières, estuaires et côtes
Estados Unidos y México¦États-Unis et Mexique
William Jacob Holland (género)¦William Jacob Holland (genre)
Mar abierto¦Haute mer
Alemania (Seppenrade)¦Allemagne (Seppenrade)
Kansas, EE. UU.¦Kansas, États-Unis
Isla con bosques y llanuras¦Île avec forêts et plaines
Rumanía (Hațeg, Transilvania)¦Roumanie (Hațeg, Transylvanie)
Éric Buffetaut y colegas¦Éric Buffetaut et ses collègues
Francia, Alemania y Norteamérica¦France, Allemagne et Amérique du Nord
Costas, ríos y estuarios¦Côtes, rivières et estuaires
Pakistán¦Pakistan
Hans Thewissen y colegas¦Hans Thewissen et ses collègues
Bosques cerca de lagos y ríos¦Forêts près de lacs et de rivières
Wyoming y Utah, EE. UU.¦Wyoming et Utah, États-Unis
Bosques¦Forêts
Europa (Alemania, España, Grecia...)¦Europe (Allemagne, Espagne, Grèce...)
Bosques y zonas de matorral¦Forêts et zones de broussailles
Australia¦Australie
Sabanas y bosques abiertos¦Savanes et forêts claires
Sur de China¦Sud de la Chine
Alrededor de 1 m de largo, quizá más¦Environ 1 m de long, peut-être plus
~8 m o más de largo¦~8 m de long ou plus
Varias toneladas¦Plusieurs tonnes
~1,8 m de diámetro¦~1,8 m de diamètre
~1.450 kg con la concha (discutido)¦~1 450 kg avec la coquille (discuté)
Hasta 3 m de alto (estimado)¦Jusqu'à 3 m de haut (estimation)
Triásico temprano-medio (247–237 Ma)¦Trias inférieur-moyen (247–237 Ma)
Ordovícico tardío (~445 Ma)¦Ordovicien supérieur (~445 Ma)
Carnívoro¦Carnivore
Herbívoro¦Herbivore
Omnívoro¦Omnivore
Piscívoro¦Piscivore
Superdepredador¦Superprédateur
Reptil volador¦Reptile volant
Reptil marino¦Reptile marin
Reptil semiacuático¦Reptile semi-aquatique
Carnívoro/Piscívoro¦Carnivore/Piscivore
Carnívoro (peces)¦Carnivore (poissons)
Carnívoro (krill)¦Carnivore (krill)
Desconocido¦Inconnu
Bosques y llanuras de América del Norte¦Forêts et plaines d'Amérique du Nord
Tundra fría de Eurasia y América del Norte¦Toundra froide d'Eurasie et d'Amérique du Nord
Océanos tropicales y templados globales¦Océans tropicaux et tempérés du monde entier
Llanuras forestales de América del Norte¦Plaines boisées d'Amérique du Nord
Zonas interiores, humedales y llanuras semiáridas de América del Norte¦Zones humides et plaines semi-arides d'Amérique du Nord
Desiertos y zonas semiáridas de Asia¦Déserts et zones semi-arides d'Asie
Llanuras y bosques abiertos¦Plaines et forêts claires
Bosques y llanuras cercanas a ríos¦Forêts et plaines près des rivières
Ríos y zonas pantanosas¦Rivières et marais
Llanuras y bosques¦Plaines et forêts
Llanuras con vegetación abundante¦Plaines à végétation abondante
Bosques y llanuras¦Forêts et plaines
Llanuras y bosques húmedos¦Plaines et forêts humides
Zonas costeras, lagunas y playas cálidas¦Côtes, lagunes et plages chaudes
Llanuras con vegetación y zonas cercanas a ríos¦Plaines avec végétation et bords de rivière
Océanos cálidos¦Océans chauds
Océanos¦Océans
Zonas pantanosas¦Marais
Bosques tropicales¦Forêts tropicales
Sabana africana¦Savane africaine
Sabana y praderas¦Savane et prairies
Ríos y lagos¦Rivières et lacs
Antártida¦Antarctique
Llanuras y bosques de América del Sur¦Plaines et forêts d'Amérique du Sud
Bosques y zonas con vegetación densa de Asia¦Forêts et zones de végétation dense d'Asie
Océanos del Jurásico temprano¦Océans du Jurassique inférieur
Costas y mares interiores de América del Norte¦Côtes et mers intérieures d'Amérique du Nord
Praderas y bosques de América¦Prairies et forêts d'Amérique
Llanuras con ríos de la Patagonia¦Plaines fluviales de Patagonie
Manglares y ríos del norte de África¦Mangroves et rivières d'Afrique du Nord
Llanuras con ríos del oeste de Norteamérica¦Plaines fluviales de l'ouest de l'Amérique du Nord
Desiertos y dunas de Asia¦Déserts et dunes d'Asie
Ríos y llanuras inundables¦Rivières et plaines inondables
Llanuras con ríos del oeste de Pangea¦Plaines fluviales de l'ouest de la Pangée
Llanuras con ríos del sur de Pangea¦Plaines fluviales du sud de la Pangée
Llanuras del sur de Pangea¦Plaines du sud de la Pangée
Islas tropicales y lagunas de un archipiélago europeo¦Îles tropicales et lagunes d'un archipel européen
Bosques con lagos del este de Asia¦Forêts et lacs d'Asie de l'Est
Llanuras de América del Norte¦Plaines d'Amérique du Nord
Llanuras costeras de América del Norte¦Plaines côtières d'Amérique du Nord
Llanuras con ríos de Asia¦Plaines fluviales d'Asie
Llanuras con ríos de América del Norte¦Plaines fluviales d'Amérique du Nord
Islas de un archipiélago europeo del Jurásico¦Îles d'un archipel européen du Jurassique
Bosques con ríos de la Patagonia¦Forêts et rivières de Patagonie
Humedales y ríos de Asia¦Zones humides et rivières d'Asie
Costas y mares de Europa¦Côtes et mers d'Europe
Mares someros de Europa¦Mers peu profondes d'Europe
Mar interior occidental de Norteamérica¦Mer intérieure de l'ouest de l'Amérique du Nord
Mares someros de Australia¦Mers peu profondes d'Australie
Mares someros del Devónico¦Mers peu profondes du Dévonien
Ríos poco profundos del Devónico¦Rivières peu profondes du Dévonien
Mares cálidos del Eoceno¦Mers chaudes de l'Éocène
Océano Pacífico sudeste¦Sud-est de l'océan Pacifique
Bosques y praderas de América del Sur¦Forêts et prairies d'Amérique du Sud
Praderas de América del Sur¦Prairies d'Amérique du Sud
Estepa fría de Eurasia¦Steppe froide d'Eurasie
Estepas y bosques abiertos de Eurasia¦Steppes et forêts claires d'Eurasie
Bosques y llanuras de Asia¦Forêts et plaines d'Asie
Bosques y pastizales de Tasmania¦Forêts et prairies de Tasmanie
Costas e islas del Atlántico Norte¦Côtes et îles de l'Atlantique Nord
Aguas frías del Pacífico Norte¦Eaux froides du Pacifique Nord
Bosques y pastizales de Nueva Zelanda¦Forêts et prairies de Nouvelle-Zélande
Aguas profundas del océano Índico¦Eaux profondes de l'océan Indien
Todos los océanos¦Tous les océans
Aguas costeras templadas de todos los océanos¦Eaux côtières tempérées de tous les océans
Llanuras con ríos de Norteamérica y Europa¦Plaines fluviales d'Amérique du Nord et d'Europe
Llanuras semiáridas del centro de Europa¦Plaines semi-arides d'Europe centrale
Llanuras costeras de Alberta¦Plaines côtières de l'Alberta
Llanuras costeras del oeste de Norteamérica¦Plaines côtières de l'ouest de l'Amérique du Nord
Bosques frescos del noreste de China¦Forêts fraîches du nord-est de la Chine
Bosques del noreste de China¦Forêts du nord-est de la Chine
Humedales de la actual Cuenca¦Zones humides de l'actuelle Cuenca
Llanuras costeras del este de España¦Plaines côtières de l'est de l'Espagne
Bosques y zonas semiáridas de Asia¦Forêts et zones semi-arides d'Asie
Llanuras de la Patagonia¦Plaines de Patagonie
Llanuras con ríos del actual Sáhara¦Plaines fluviales de l'actuel Sahara
Bosques costeros de Alberta¦Forêts côtières de l'Alberta
Islas y lagunas del sur de Alemania¦Îles et lagunes du sud de l'Allemagne
Océano que cubría Nevada¦Océan qui couvrait le Nevada
Mar interior de Norteamérica¦Mer intérieure d'Amérique du Nord
Ríos del norte de África y Brasil¦Rivières d'Afrique du Nord et du Brésil
Selva tropical con ríos¦Forêt tropicale avec rivières
Llanuras de Pangea¦Plaines de la Pangée
Bosques húmedos y riberas¦Forêts humides et rivages
Zonas abiertas con pocos árboles cerca del agua¦Zones ouvertes avec peu d'arbres, près de l'eau
Aguas dulces y salobres¦Eaux douces et saumâtres
Mares poco profundos¦Mers peu profondes
Mares de todo el mundo¦Mers du monde entier
Llanuras y laderas de los Andes¦Plaines et versants des Andes
Europa y Asia occidental y central¦Europe, Asie occidentale et centrale
Sabanas y bosques del este de África¦Savanes et forêts d'Afrique de l'Est
Múltiples localidades mundiales¦Nombreux sites dans le monde
Siberia, Rusia¦Sibérie, Russie
Desierto del Gobi, Mongolia¦Désert de Gobi, Mongolie
Egipto¦Égypte
Bernissart, Bélgica¦Bernissart, Belgique
Solnhofen, Alemania¦Solnhofen, Allemagne
Neuquén, Patagonia, Argentina¦Neuquén, Patagonie, Argentine
Maastricht, Países Bajos¦Maastricht, Pays-Bas
Inglaterra¦Angleterre
Isla Mauricio¦Île Maurice
África¦Afrique
Chubut, Patagonia, Argentina¦Chubut, Patagonie, Argentine
Dorset, Inglaterra¦Dorset, Angleterre
La Brea, California, EE. UU.¦La Brea, Californie, États-Unis
Neuquén, Argentina¦Neuquén, Argentine
Marruecos y Argelia¦Maroc et Algérie
Surrey, Inglaterra¦Surrey, Angleterre
Nuevo México, EE. UU.¦Nouveau-Mexique, États-Unis
San Juan, Argentina¦San Juan, Argentine
Liaoning, China¦Liaoning, Chine
Baja Sajonia, Alemania¦Basse-Saxe, Allemagne
Chubut, Argentina¦Chubut, Argentine
Lyme Regis, Inglaterra¦Lyme Regis, Angleterre
Inglaterra y Francia¦Angleterre et France
Queensland, Australia¦Queensland, Australie
Isla Ellesmere, Canadá¦Île d'Ellesmere, Canada
EE. UU. y Egipto (Wadi Al-Hitan)¦États-Unis et Égypte (Wadi Al-Hitan)
Desierto de Ica, Perú¦Désert d'Ica, Pérou
Argentina, Bolivia y Perú¦Argentine, Bolivie et Pérou
Argentina y Uruguay¦Argentine et Uruguay
Siberia y Europa¦Sibérie et Europe
Irlanda y toda Eurasia¦Irlande et toute l'Eurasie
Pakistán, China y Mongolia¦Pakistan, Chine et Mongolie
Tasmania, Australia¦Tasmanie, Australie
Islandia, Terranova y norte de Europa¦Islande, Terre-Neuve et nord de l'Europe
Islas del Comandante, Rusia¦Îles du Commandeur, Russie
Isla Sur, Nueva Zelanda¦Île du Sud, Nouvelle-Zélande
Islas Comoras¦Îles Comores
Formación Morrison, Colorado, EE. UU.¦Formation de Morrison, Colorado, États-Unis
Heroldsberg, Alemania¦Heroldsberg, Allemagne
Alberta, Canadá, y Wyoming, EE. UU.¦Alberta, Canada, et Wyoming, États-Unis
Las Hoyas, Cuenca, España¦Las Hoyas, Cuenca, Espagne
Riodeva, Teruel, España¦Riodeva, Teruel, Espagne
Mongolia¦Mongolie
La Amarga, Neuquén, Argentina¦La Amarga, Neuquén, Argentine
Gadoufaoua, Níger¦Gadoufaoua, Niger
Fort McMurray, Alberta, Canadá¦Fort McMurray, Alberta, Canada
Alberta, Canadá¦Alberta, Canada
Formación Luning, Nevada, EE. UU.¦Formation Luning, Nevada, États-Unis
Dakota del Sur, EE. UU.¦Dakota du Sud, États-Unis
Cerrejón, La Guajira, Colombia¦Cerrejón, La Guajira, Colombie
Karoo, Sudáfrica¦Karoo, Afrique du Sud
Río Dviná Septentrional, Rusia¦Dvina septentrionale, Russie
Commentry, Francia¦Commentry, France
Sarre, Alemania¦Sarre, Allemagne
Renania, Alemania¦Rhénanie, Allemagne
Columbia Británica, Canadá¦Colombie-Britannique, Canada
Montes Urales, Rusia¦Oural, Russie
La Pampa, Argentina¦La Pampa, Argentine
Valle de Neander, Alemania¦Vallée de Neander, Allemagne
Hadar, Etiopía¦Hadar, Éthiopie
Trabajadores de cantera cerca del río Mosa¦Des ouvriers de carrière près de la Meuse
Marineros neerlandeses¦Des marins néerlandais
Expedición de Roy Chapman Andrews¦Expédition de Roy Chapman Andrews
Expedición soviético-mongola¦Expédition soviéto-mongole
Expediciones polaco-mongolas¦Expéditions polono-mongoles
Aurelio Hernández y el MEF¦Aurelio Hernández et le MEF
Paleontología¦Paléontologie
Enciclopedia¦Encyclopédie
Ciencia¦Science
Historia¦Histoire
Técnico¦Technique
Evolución¦Évolution
Arte¦Art
Referencia¦Référence
Archivo digital¦Archives numériques
Revista científica¦Revue scientifique
Evolución humana¦Évolution humaine
Novela¦Roman
Cretácico¦Crétacé
Jurásico¦Jurassique
Triásico¦Trias
Precámbrico¦Précambrien
Paleozoico¦Paléozoïque
Wikipedia (en inglés)¦Wikipédia (en anglais)
Cenozoico¦Cénozoïque
`;
var FR_REGLAS = [
  [/ y colegas/g, ' et ses collègues'], [/EE\.\s?UU\./g, 'États-Unis'],
  [/medio-tardío/g, 'moyen-supérieur'], [/temprano/g, 'inférieur'], [/tardío/g, 'supérieur'], [/\bmedio\b/g, 'moyen'],
  [/Mioceno/g, 'Miocène'], [/Plioceno/g, 'Pliocène'], [/Pleistoceno/g, 'Pléistocène'], [/Holoceno/g, 'Holocène'], [/Eoceno/g, 'Éocène'], [/Oligoceno/g, 'Oligocène'], [/Paleoceno/g, 'Paléocène'],
  [/Cretácico/g, 'Crétacé'], [/Jurásico/g, 'Jurassique'], [/Triásico/g, 'Trias'], [/Pérmico/g, 'Permien'], [/Carbonífero/g, 'Carbonifère'], [/Devónico/g, 'Dévonien'], [/Silúrico/g, 'Silurien'], [/Cámbrico/g, 'Cambrien'],
  [/Mioc\S+ supérieur/g, 'Miocène supérieur'], [/\bActual\b/g, 'Actuel'], [/extint[oa] en el siglo ([XVI]+)/g, 'disparu au $1e siècle'], [/extint[oa] hacia el siglo ([XVI]+)/g, 'disparu vers le $1e siècle'], [/extint[oa] en /g, 'disparu en '], [/extint[oa] hacia /g, 'disparu vers '],
  [/ y /g, ' et '], [/hace /g, 'il y a '], [/ años/g, ' ans'],
  [/\(estimado\)/g, '(estimé)'], [/\(según el estudio\)/g, "(selon l'étude)"], [/Envergadura alar de/g, 'Envergure de'], [/Envergadura de/g, 'Envergure de'], [/Hasta unos/g, "Jusqu'à"], [/[Hh]asta/g, "jusqu'à"], [/más cola de/g, 'plus une queue de'],
  [/ de largo/g, ' de long'], [/ de altura/g, ' de haut'], [/ de alto/g, ' de haut'],
  [/(\d)\.(\d{3})/g, '$1\u202f$2'], [/^j/, 'J'], [/^d/, 'D']
];
var FR_MESES = { enero: 'Janvier', febrero: 'Février', marzo: 'Mars', abril: 'Avril', mayo: 'Mai', junio: 'Juin', julio: 'Juillet', agosto: 'Août', septiembre: 'Septembre', octubre: 'Octobre', noviembre: 'Novembre', diciembre: 'Décembre' };

(function () {
  function tabla(txt) {
    var m = {};
    txt.trim().split('\n').forEach(function (l) { var p = l.split('¦'); m[p[0]] = p.slice(1); });
    return m;
  }
  var T = {}, frases = {};
  Object.keys(FR_TXT).forEach(function (k) { T[k] = tabla(FR_TXT[k]); });
  FR_FRASES.trim().split('\n').forEach(function (l) { var p = l.split('¦'); frases[p[0]] = p[1]; });
  var esFr = function () { return getLang() === 'fr'; };

  // Campo corto (dieta, período, lugar...): frase exacta o reglas palabra a palabra
  window.trCorto = function (s) {
    if (!esFr() || s == null) return s;
    s = String(s);
    if (frases[s]) return frases[s];
    return FR_REGLAS.reduce(function (r, x) { return r.replace(x[0], x[1]); }, s);
  };
  window.trFecha = function (f) {
    return esFr() ? f.replace(/^\S+/, function (m) { return FR_MESES[m.toLowerCase()] || m; }) : f;
  };
  // Devuelven una copia del objeto en el idioma elegido; los datos originales no se tocan
  window.trAnimal = function (a) {
    if (!esFr()) return a;
    var f = T.animales[a.id] || [], r = Object.assign({}, a);
    r.nombre = (T.nombres[a.id] || [])[0] || a.nombre;
    r.descripcion = f[0] || a.descripcion;
    r.significado = f[1] || a.significado;
    if (f.length > 4) r.datos = f.slice(2);
    ['periodo', 'dieta', 'tamaño', 'peso', 'habitat', 'lugarFosil', 'cientifico2'].forEach(function (k) { r[k] = trCorto(a[k]); });
    r.clasificacion = a.clasificacion.map(function (c) { return frases[c] || c; });
    return r;
  };
  window.trNoticia = function (n) {
    var f = esFr() && T.noticias[n.id], r = Object.assign({}, n);
    r.fecha = trFecha(n.fecha);
    if (f) { r.titulo = f[0]; r.resumen = f[1]; }
    return r;
  };
  window.trYacimiento = function (y) {
    var f = esFr() && T.yacimientos[y.id];
    if (!f) return y;
    var h = f[3].split('·'), w = (T.enlaces[y.id] || [''])[0];
    return Object.assign({}, y, { link: w || y.link, linkText: w ? 'Wikipédia' : /es\.wikipedia/.test(y.link) ? 'Wikipédia (en espagnol)' : trCorto(y.linkText), nombre: f[0], pais: f[1], desc: f[2], era: trCorto(y.era), hallazgos: y.hallazgos.map(function (x, i) { return { e: x.e, t: h[i] || x.t }; }) });
  };
  window.trLibro = function (l) {
    var f = esFr() && T.libros[l.id];
    if (!f) return l;
    return Object.assign({}, l, { descripcion: f[0], autor: l.autor.replace(/ y /g, ' et '), categoria: trCorto(l.categoria), paginas: l.paginas.map(function (p, i) {
      return { titulo: f[1 + i * 2] || p.titulo, contenido: f[2 + i * 2] || p.contenido };
    }) });
  };
  window.FR_TABLAS = T;
})();
