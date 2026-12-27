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
8¦Grand sauropode au très long cou, avec des pattes avant plus longues que les pattes arrière, ce qui inclinait son corps vers le haut.¦Lézard à bras¦Beaucoup d'images célèbres de Brachiosaurus montrent en fait Giraffatitan, un cousin africain reconnu comme un genre distinct en 2009.¦Ses pattes avant étaient plus longues que celles de derrière, à l'inverse de presque tous les sauropodes.¦Le spécimen qui a servi à nommer l'espèce n'avait pas fini de grandir.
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
19¦Théropode agile avec une grande griffe courbée au pied, utilisée pour chasser. Sa découverte a changé l'image des dinosaures, que l'on croyait lents.¦Griffe terrible¦Son étude dans les années 1960 a changé l'image des dinosaures : de lourds et lents à actifs et agiles.¦Il a servi de modèle aux « raptors » de « Jurassic Park ».¦Il a ouvert le débat sur le sang chaud des dinosaures.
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
30¦Reptile marin à la forme de dauphin, un bel exemple d'évolution convergente. Mary Anning et son frère Joseph ont trouvé un célèbre squelette d'ichtyosaure à Lyme Regis vers 1811-1812, quand elle avait environ 12 ans.¦Lézard poisson¦Il donnait naissance à des petits vivants dans l'eau : on a trouvé des fossiles avec des embryons.¦On en a trouvé des restes en Angleterre, en Belgique, en Allemagne, au Portugal et en Espagne.¦Ce n'était ni un poisson ni un dauphin : c'était un reptile qui respirait de l'air.
31¦Le ptérosaure le plus connu, avec une grande crête osseuse et sans dents. Il planait sur la mer de Niobrara pour pêcher, comme les frégates actuelles.¦Aile sans dents¦On en connaît environ 1 200 spécimens, plus que de tout autre ptérosaure.¦Les mâles étaient plus grands que les femelles et avaient une crête plus longue.¦Ce n'était pas un dinosaure, même si les ptérosaures en sont de proches parents.
32¦Le plus célèbre des félins à dents de sabre. Ses canines supérieures mesuraient jusqu'à 28 cm. Des milliers de spécimens viennent des puits de bitume de La Brea, à Los Angeles.¦Dent couteau¦Ce n'était pas un tigre : sa branche s'est séparée de celle des félins actuels il y a environ 20 millions d'années.¦Il y a eu trois espèces. La plus grande, S. populator, vivait en Amérique du Sud.¦Il était bien plus robuste qu'un lion et avait la queue courte.
33¦L'un des plus grands carnivores terrestres connus, comparable à T. rex. Un amateur de fossiles l'a trouvé près de Villa El Chocón.¦Lézard géant du sud¦Le premier squelette était complet à presque 70 %.¦Son crâne mesurait entre 1,5 et 1,8 m.¦On pensait qu'il vivait il y a 99 à 97 millions d'années, mais une étude de 2026 date ses roches d'environ 111 millions d'années.
34¦Son nom veut dire « lézard à dents de requin ». Son crâne dépassait 1,5 m et ses dents étaient tranchantes comme des lames.¦Lézard à dents de requin¦Le squelette trouvé en Égypte a été détruit pendant la Seconde Guerre mondiale.¦En 2025, grâce à d'anciennes photos, ce squelette a été reconnu comme un autre genre : Tameryraptor.¦Il partageait son territoire avec Spinosaurus en Afrique du Nord.
35¦L'un des plus grands dromaeosauridés connus. Sa griffe en faucille mesurait environ 24 cm et a confirmé que les « raptors » pouvaient être énormes.¦Prédateur de l'Utah¦C'est le plus grand dromaeosauridé connu.¦On a trouvé des restes d'individus d'âges différents.¦Il a vécu des dizaines de millions d'années avant Velociraptor.
36¦Son nom veut dire « voleur d'œufs » car on l'a trouvé près d'un nid. On a découvert ensuite que ces œufs étaient ceux d'un oviraptoridé et que ces dinosaures couvaient leurs nids.¦Voleur d'œufs¦Il n'avait pas de dents, mais un bec dur.¦On ne connaît avec certitude qu'un squelette partiel, trouvé près d'un nid d'une quinzaine d'œufs.¦Il portait sans doute une crête sur la tête.
37¦Petit cératopsien à collerette et sans cornes. Il est célèbre pour le fossile des « dinosaures combattants », où un Velociraptor l'attaque.¦Premier visage à cornes¦Les jeunes pouvaient marcher sur deux pattes ; les adultes allaient surtout à quatre pattes.¦Il y a deux espèces : une de Mongolie et une autre, plus grande, du nord de la Chine.¦La collerette servait sans doute à parader devant les autres.
38¦Théropode au museau allongé comme celui d'un crocodile, avec une grande griffe d'environ 30 cm au pouce. On a trouvé des écailles de poisson dans ses restes.¦Griffe lourde¦William Walker, un chercheur de fossiles amateur, l'a trouvé en 1983.¦Dans le squelette, il y avait des écailles de poisson et des os d'un jeune iguanodontidé.¦Le premier spécimen n'avait peut-être pas fini de grandir.
39¦Dinosaure léger et agile, aux os creux. À Ghost Ranch, on a trouvé un dépôt avec des centaines de squelettes réunis.¦Forme creuse¦C'est l'un des dinosaures dont on connaît le plus de spécimens.¦Un crâne a voyagé dans l'espace en 1998, à bord de la navette Endeavour.¦C'est le fossile officiel de l'État du Nouveau-Mexique.
40¦L'un des premiers dinosaures prédateurs. Il porte le nom du paysan qui l'a trouvé, Victorino Herrera.¦Lézard de Herrera¦En 1988, on a trouvé un squelette presque complet avec son crâne.¦Les scientifiques ont longtemps discuté : théropode, autre type de dinosaure, ou même pas un dinosaure ?¦Il vivait avec Eoraptor dans la Vallée de la Lune.
41¦Petit et agile, c'est l'un des plus anciens dinosaures connus. Son nom veut dire « voleur de l'aube » et il vient de la Vallée de la Lune.¦Voleur de l'aube¦Ses dents avaient plusieurs formes : on pense qu'il mangeait de tout.¦On le considère aujourd'hui comme un cousin ancien des sauropodes géants.¦Le nom de l'espèce, lunensis, vient de la Vallée de la Lune.
42¦Un mélange de dinosaure et d'oiseau : des plumes, des ailes, des dents et une longue queue osseuse. Sa découverte, deux ans après « L'Origine des espèces », a soutenu l'évolution.¦Aile ancienne¦Il vivait quand l'Europe était un archipel dans une mer chaude et peu profonde.¦En 2025, on a décrit le spécimen numéro 14, très complet, conservé à Chicago.¦Ce n'est plus le plus ancien parent des oiseaux que l'on connaisse.
43¦Dinosaure avec de longues plumes aux bras et aux pattes, comme s'il avait quatre ailes. L'analyse de ses plumes suggère un plumage noir irisé.¦Petit voleur¦Dans le ventre de plusieurs spécimens, il y a des restes d'oiseaux, de poissons, de lézards et de mammifères.¦On a nommé trois espèces, mais il pourrait n'y en avoir qu'une.¦C'est l'un des fossiles qui montrent le mieux le lien entre dinosaures et oiseaux.
44¦Son nom veut dire « bonne mère lézard ». Ses nids avec des petits ont montré que certains dinosaures s'occupaient de leur progéniture.¦Bonne mère lézard¦Elle apportait à manger aux petits tant qu'ils restaient au nid.¦En 1985, un morceau d'os et un autre de coquille ont voyagé dans l'espace.¦C'est le fossile officiel de l'État du Montana.
45¦Tyrannosauridé plus léger que T. rex, aux pattes longues pour sa taille. Un gisement avec beaucoup d'individus suggère qu'il vivait peut-être en groupe.¦Lézard de l'Alberta¦Il avait deux doigts à chaque main, un bon odorat et une vision de face.¦Barnum Brown a découvert en 1910 le gisement avec beaucoup d'individus réunis.¦Il était nettement plus petit que T. rex.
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
68¦Sirénien géant et sans dents, mangeur d'algues. Découvert en 1741, il a été exterminé par les chasseurs en moins de 30 ans.¦Hydrodamalis gigas : « vache d'eau géante »¦Presque tout ce que l'on sait de son comportement a été écrit par Steller, naufragé sur l'île Béring.¦Elle a disparu environ 27 ans après sa découverte par les Européens.¦C'était une cousine du dugong, qui mesure environ 3 m.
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
48¦Des empreintes australiennes font reculer l'origine des animaux terrestres¦Ce sont des pas avec griffes d'un animal proche d'un reptile, du début du Carbonifère. Ils font reculer de 35 à 40 millions d'années l'origine du groupe qui réunit reptiles, oiseaux et mammifères.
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
`,
/* id¦nombre¦país¦descripción¦hallazgo·hallazgo·hallazgo */
yacimientos: `
1¦Formation de Hell Creek¦Montana, États-Unis¦L'un des gisements les plus célèbres du monde. Daté de 66 à 68 Ma, il conserve la faune de la fin du Crétacé, juste avant l'impact de l'astéroïde.¦Tyrannosaurus rex : plusieurs spécimens très complets·Triceratops horridus : crâne et squelette·Edmontosaurus : hadrosaure géant·Ankylosaurus magniventris
2¦Calcaires de Solnhofen¦Bavière, Allemagne¦Calcaires d'eaux peu profondes du Jurassique supérieur (~150 Ma). La conservation exceptionnelle montre des empreintes de plumes et de tissus mous.¦Archaeopteryx lithographica : l'un des fossiles les plus célèbres du monde·Rhamphorhynchus : ptérosaure à longue queue·Poissons et méduses conservés en détail·Compsognathus longipes : petit dinosaure
3¦Schistes de Burgess¦Colombie-Britannique, Canada¦Patrimoine mondial de l'UNESCO. Schistes du Cambrien moyen (~508 Ma) qui conservent les tissus mous. Une fenêtre unique sur l'explosion cambrienne.¦Anomalocaris : grand prédateur du Cambrien·Hallucigenia : créature au dos épineux·Opabinia : 5 yeux et une pince à l'avant·Marrella splendens : le fossile le plus abondant du site
4¦Désert de Gobi : falaises flamboyantes¦Ömnögovi, Mongolie¦Bayanzag, les « falaises flamboyantes ». L'équipe de Roy Chapman Andrews y a découvert en 1923 les premiers nids d'œufs de dinosaures reconnus. Formation Djadokhta, 75 Ma.¦Premiers nids d'œufs de dinosaures reconnus·Velociraptor mongoliensis : spécimen original·Protoceratops : cératopsien primitif abondant·Oviraptor philoceratops
5¦Liaoning (biote de Jehol)¦Liaoning, Chine¦Gisements du Crétacé inférieur (~130 Ma) où les plumes se sont très bien conservées. Ils ont bouleversé ce que l'on savait du passage des dinosaures aux oiseaux.¦Microraptor gui : dinosaure à 4 ailes emplumées·Sinosauropteryx : premier dinosaure à plumes confirmé·Archaefructus : l'une des premières plantes à fleurs·Psittacosaurus : cératopsien primitif
6¦Formation de Morrison¦Wyoming/Colorado, États-Unis¦La formation jurassique la plus riche d'Amérique du Nord : 150 Ma, étendue sur 13 États. Ce fut le centre de la « guerre des os » entre Cope et Marsh au XIXe siècle.¦Diplodocus : sauropode à la queue immense·Brachiosaurus altithorax : cou de 9 m de haut·Allosaurus fragilis : grand prédateur du Jurassique·Stegosaurus
7¦Tendaguru¦Lindi, Tanzanie¦Le gisement jurassique le plus important d'Afrique. Des expéditions allemandes (1909-1913) en ont rapporté 225 tonnes de fossiles. Le Giraffatitan du musée de Berlin vient d'ici.¦Giraffatitan brancai : squelette monté au Museum für Naturkunde·Dicraeosaurus hansemanni : sauropode à épines·Elaphrosaurus bambergi : théropode élancé·Kentrosaurus aethiopicus : stégosaure africain
8¦Ischigualasto (Vallée de la Lune)¦San Juan, Argentine¦Patrimoine mondial de l'UNESCO. Formation du Trias supérieur (~231 Ma) avec certains des dinosaures les plus primitifs connus.¦Eoraptor lunensis : l'un des premiers dinosaures connus·Herrerasaurus ischigualastensis : dinosaure carnivore primitif·Eodromaeus murphi : petit théropode·Pisanosaurus mertii : possible ornithischien primitif
9¦Site de Messel¦Hesse, Allemagne¦Patrimoine mondial de l'UNESCO. Ancien lac volcanique de l'Éocène (~47 Ma) à la conservation exceptionnelle : on y voit la peau, les poils et même le contenu de l'estomac.¦Propalaeotherium : cheval primitif de la taille d'un renard·Eoconstrictor : serpent qui détectait la chaleur·Gastornis : oiseau géant, sans doute herbivore·Darwinius masillae : primate primitif surnommé « Ida »
10¦Collines d'Ediacara¦Australie-Méridionale, Australie¦Le gisement qui a donné son nom à l'Édiacarien (~550 Ma). On y a trouvé certains des premiers organismes complexes connus, le biote d'Ediacara.¦Dickinsonia costata : organisme énigmatique de plus de 1 m·Charniodiscus : organisme en forme de feuille·Spriggina floundersi : possible parent des arthropodes·Tribrachidium : organisme à symétrie triple
11¦La Brea Tar Pits¦Californie, États-Unis¦Puits de bitume du Pléistocène (10 000 à 50 000 ans) en plein Los Angeles. Plus de 3,5 millions de fossiles en ont été extraits, dont une énorme collection de mégafaune.¦Smilodon fatalis : des milliers de félins à dents de sabre·Panthera atrox : lion américain disparu·Mammuthus columbi : mammouth de Colomb·Teratornis merriami : oiseau de 3,5 m d'envergure
12¦Parc provincial Dinosaur¦Alberta, Canada¦Patrimoine mondial de l'UNESCO. Les badlands de l'Alberta concentrent énormément de fossiles du Crétacé supérieur (~75 Ma). Plus de 40 espèces de dinosaures identifiées.¦Centrosaurus apertus : cératopsien vivant en troupeau·Gorgosaurus libratus : tyrannosauridé·Corythosaurus casuarius : hadrosauridé à crête·Styracosaurus albertensis
13¦Biote de Chengjiang¦Yunnan, Chine¦Patrimoine mondial de l'UNESCO. Schistes du Cambrien inférieur (~520 Ma), environ 10 Ma plus anciens que Burgess. Ils montrent les débuts de la diversité animale.¦Myllokunmingia : l'un des poissons les plus primitifs·Amplectobelua : cousin d'Anomalocaris·Fuxianhuia : arthropode au cerveau conservé·Haikouichthys : l'un des plus anciens vertébrés connus
14¦Falaises de Joggins¦Nouvelle-Écosse, Canada¦Patrimoine mondial de l'UNESCO. Falaises du Carbonifère (~310 Ma), avec des troncs fossiles encore debout. Le géologue Charles Lyell les citait comme le meilleur exemple au monde de roches de cette époque, et Darwin en parle dans « L'Origine des espèces ».¦Lepidodendron : troncs conservés debout·Hylonomus lyelli : l'un des plus anciens reptiles connus·Arthropleura : traces d'un mille-pattes géant·Forêt carbonifère complète sur place
15¦Patagonie : Neuquén¦Neuquén, Argentine¦La région du monde la plus riche en sauropodes géants. Le Crétacé de Neuquén a livré certains des plus grands animaux ayant marché sur Terre.¦Argentinosaurus huinculensis : l'un des plus grands animaux terrestres·Giganotosaurus carolinii : l'un des plus grands carnivores terrestres·Neuquensaurus : titanosaure cuirassé·Auca Mahuevo : des milliers d'œufs de sauropodes, certains avec embryons
16¦Gorges d'Olduvai¦Arusha, Tanzanie¦Le « berceau de l'humanité ». Les Leakey y ont découvert des fossiles d'homininés de 1,8 Ma qui ont changé notre vision de l'évolution humaine.¦Homo habilis : l'une des premières espèces du genre Homo·Paranthropus boisei : australopithèque robuste·Industrie oldowayenne : outils de 1,8 Ma·Homo erectus : plusieurs spécimens
17¦Ghost Ranch¦Nouveau-Mexique, États-Unis¦Formation Chinle du Trias supérieur (~210 Ma). En 1947, on y a découvert une énorme accumulation de squelettes de Coelophysis.¦Coelophysis bauri : des centaines de squelettes dans un seul dépôt·Hesperosuchus agilis : crocodylomorphe primitif·Chindesaurus bryansmalli : dinosaure primitif·Flore du Trias supérieur
18¦Riversleigh¦Queensland, Australie¦Patrimoine mondial de l'UNESCO. Fossiles de l'Oligocène au Pléistocène (~25-0 Ma), qui racontent l'évolution des marsupiaux australiens.¦Ekaltadeta : kangourou mangeur de viande·Wakaleo : lion marsupial de la taille d'un chien·Obdurodon dicksoni : ornithorynque avec des dents·Barawertornis : oiseau coureur de la taille d'un casoar
19¦Lyme Regis¦Dorset, Royaume-Uni¦Il fait partie de la Côte jurassique, patrimoine mondial de l'UNESCO. Ses falaises gardent des reptiles marins du Jurassique inférieur (~195 Ma), et Mary Anning y a fait ses découvertes au XIXe siècle.¦Ichthyosaurus : squelettes complets·Plesiosaurus : reptile marin du Jurassique·Scelidosaurus : dinosaure ancien·Ammonites : fossiles marins abondants
24¦Formation de Bahariya¦Oasis de Bahariya, Égypte¦Formation du Crétacé (~95 Ma) dans le Sahara. On y a trouvé en 1912 les premiers restes de Spinosaurus, étudiés par Stromer et détruits pendant la Seconde Guerre mondiale.¦Spinosaurus aegyptiacus : découvert ici·Carcharodontosaure trouvé par Stromer, aujourd'hui Tameryraptor·Paralititan stromeri : sauropode géant·Stomatosuchus inermis : crocodile de 10 m
20¦Formation de Nemegt¦Ömnögovi, Mongolie¦Formation du Crétacé supérieur (~75-70 Ma) dans le Gobi. L'une des plus riches d'Asie, avec des prédateurs géants et d'énormes herbivores.¦Tarbosaurus bataar : le T. rex asiatique·Therizinosaurus cheloniformis : griffes de plus de 50 cm·Nemegtosaurus mongoliensis : sauropode connu par son crâne·Deinocheirus mirificus : bras de 2,4 m
21¦Dashanpu (Zigong)¦Sichuan, Chine¦Gisement jurassique de Zigong, l'un des plus riches d'Asie, avec des milliers d'os dans une seule carrière. Son âge est discuté : entre 170 et 159 Ma environ. Un musée a été construit au-dessus.¦Shunosaurus lii : sauropode avec une massue au bout de la queue·Omeisaurus tianfuensis : sauropode au cou très long·Huayangosaurus taibaii : l'un des premiers stégosaures·Gasosaurus constructus : trouvé par une entreprise de gaz·Poissons et tortues du Jurassique
22¦Dinosaur Ridge¦Colorado, États-Unis¦Crête rocheuse près de Denver. D'un côté, des empreintes du Crétacé (~100 Ma) ; de l'autre, des os du Jurassique (~150 Ma), le tout visible à l'œil nu.¦Plus de 300 empreintes, presque toutes de cousins d'Iguanodon·Pas de sauropodes vus de profil dans la roche·Empreintes de théropodes et de crocodiles·Les premiers os de Stegosaurus, trouvés tout près en 1877
23¦Bassin du Karoo¦Cap-Occidental, Afrique du Sud¦Bassin sédimentaire du Permien et du Trias (~260-240 Ma). Il enregistre la plus grande extinction de l'histoire et la reprise qui a suivi, avec une faune de synapsides exceptionnelle.¦Lystrosaurus : l'animal qui a survécu à la grande extinction·Gorgonops : prédateur à longs crocs·Dicynodon : herbivore dominant du Permien·Enregistrement complet de l'extinction Permien-Trias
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
38¦Dinosaur Cove¦Victoria, Australie¦Côte du Crétacé inférieur (~106 Ma). L'Australie était alors près du pôle Sud : ses dinosaures supportaient des mois de nuit hivernale.¦Leaellynasaura amicagraphica·Qantassaurus intrepidus·Atlascopcosaurus loadsi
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
`,
/* id¦descripción¦título pág. 1¦texto pág. 1¦título pág. 2¦texto pág. 2... */
libros: `
1¦L'histoire de l'ascension et de la chute des dinosaures, racontée par l'un des paléontologues les plus connus.¦Prologue : le monde des dinosaures¦<p class='drop-cap'>Pendant plus de 130 millions d'années, les dinosaures ont dominé la terre ferme. Puis, en un instant géologique, presque tous ont disparu.</p><p>Mais leur histoire n'est pas seulement celle d'une extinction. C'est celle d'un groupe de reptiles peu prometteurs du Trias qui a fini par dominer le monde.</p>¦Chapitre 1 : les origines¦<h3>Le monde du Trias</h3><p class='drop-cap'>Il y a 250 millions d'années, la vie a failli disparaître. La grande extinction du Permien a éliminé environ 81 % des espèces marines et 70 % des vertébrés terrestres.</p><p>C'est dans ce monde dévasté qu'apparaissent les dinosaures : pas encore des géants, mais de petits animaux agiles qui couraient sur deux pattes en Pangée.</p>¦Chapitre 2 : la conquête du monde¦<h3>La révolution jurassique</h3><p class='drop-cap'>Le Jurassique fut la période des géants. Les sauropodes ont atteint des tailles difficiles à imaginer : Brachiosaurus pouvait lever la tête à 13 mètres de haut.</p>
2¦Encyclopédie visuelle de l'évolution de la vie sur Terre, des premiers microbes aux humains modernes.¦Introduction : une très longue histoire¦<p class='drop-cap'>L'histoire de la vie a commencé il y a environ 3 800 millions d'années, avec des organismes d'une seule cellule, invisibles à l'œil nu.</p><p>Cette encyclopédie est une fenêtre sur ce passé : fossiles, reconstructions et travail de générations de paléontologues montrent comment la vie a changé.</p>¦Ère paléozoïque : l'aube des animaux¦<h3>L'explosion cambrienne</h3><p class='drop-cap'>Il y a environ 540 millions d'années, presque tous les grands groupes d'animaux que nous connaissons sont apparus en peu de temps.</p><p>Les mers du Cambrien ressemblaient à un autre monde : trilobites, Anomalocaris et des formes de vie sans équivalent actuel.</p>
3¦Le géologue qui a trouvé la preuve de l'impact raconte une découverte qui a changé la paléontologie.¦Le jour qui a changé le monde¦<p class='drop-cap'>Il y a 66 millions d'années, un astéroïde d'environ 10 kilomètres est tombé sur l'actuelle péninsule du Yucatán. En quelques heures, le monde des dinosaures a cessé d'exister.</p><p>Ce livre raconte comment un géologue et son père, prix Nobel de physique, ont trouvé la preuve de cet impact dans une fine couche d'argile des Apennins, en Italie.</p>¦La couche d'iridium¦<h3>Un indice dans la roche</h3><p class='drop-cap'>L'iridium est très rare dans la croûte terrestre, mais abondant dans les météorites. Quand on en a trouvé trop, exactement à la limite entre le Crétacé et le Paléogène et dans le monde entier, la conclusion s'est imposée.</p>
4¦L'incroyable histoire du trafic de fossiles et du combat pour protéger le patrimoine du Gobi.¦Le marché noir des fossiles¦<p class='drop-cap'>En 2012, un squelette presque complet de Tarbosaurus bataar a été vendu aux enchères à New York pour environ un million de dollars. Le problème : il était illégal. La Mongolie interdit l'exportation de ses fossiles depuis 1924.</p><p>Le livre suit Eric Prokopi, qui a préparé et vendu le squelette, et la bataille juridique qui a suivi.</p>¦La Mongolie récupère son patrimoine¦<h3>Le retour du prédateur</h3><p class='drop-cap'>En 2013, le squelette est rentré à Oulan-Bator. Pour beaucoup de Mongols, ce n'était pas qu'un fossile : il faisait partie de leur identité.</p>
5¦Guide scientifique complet de la faune de la formation de Morrison, la plus riche du Jurassique nord-américain.¦La formation de Morrison¦<p class='drop-cap'>Il y a 150 millions d'années, l'ouest de l'Amérique du Nord était un paysage de plaines inondables, de rivières et de forêts de conifères, peuplé de dinosaures géants.</p><p>La formation s'étend sur plus d'un million de kilomètres carrés et a livré plus de squelettes de dinosaures jurassiques qu'aucune autre en Amérique du Nord.</p>
6¦Le classique de Gould sur les schistes de Burgess et la part du hasard dans l'évolution.¦Les schistes de Burgess¦<p class='drop-cap'>En 1909, Charles Doolittle Walcott a découvert dans les Rocheuses canadiennes des roches qui allaient changer notre vision de la vie : elles contenaient des animaux du Cambrien conservés dans les moindres détails.</p><p>Gould s'en sert pour défendre une idée forte : l'évolution n'avance pas forcément vers plus de complexité. Elle dépend aussi du hasard.</p>
7¦Un panorama complet des dinosaures sud-américains, par l'un des paléontologues argentins les plus connus.¦À propos de ce livre¦<p class='drop-cap'>Fernando Novas parcourt les dinosaures trouvés de la Patagonie au Pérou : leur apparence, leurs liens de parenté et leur évolution.</p><p>C'est un livre technique, pour ceux qui connaissent déjà les noms de base. Il aide à comprendre pourquoi l'Amérique du Sud a eu des dinosaures si différents de ceux du Nord.</p>
8¦Comment le corps humain garde des traces de poissons, de reptiles et de mammifères primitifs.¦Chapitre 1 : trouver ton poisson intérieur¦<p class='drop-cap'>Regarde ta main : cinq doigts, une paume, un poignet. Regarde maintenant la nageoire d'un poisson. Elle semble très différente, mais les os racontent une histoire surprenante : vous partagez le même plan de base, hérité d'un ancêtre commun d'il y a environ 375 millions d'années.</p><p>En 2004, l'équipe de l'auteur a trouvé dans l'Arctique canadien un fossile qui a changé ce que l'on savait de la conquête de la terre par les vertébrés : Tiktaalik roseae.</p>¦Chapitre 2 : les gènes que nous partageons¦<h3>Construire une tête</h3><p class='drop-cap'>L'une des grandes surprises de la biologie moderne est que tous les animaux à tête, du requin à l'humain, la construisent avec presque les mêmes gènes.</p>
9¦L'avis contraire : un ornithologue qui n'accepte pas que les oiseaux descendent des dinosaures. Utile pour voir comment on débat en science.¦À propos de ce livre¦<p class='drop-cap'>Alan Feduccia soutient que beaucoup de « dinosaures à plumes » de Chine étaient en fait des oiseaux, dont certains incapables de voler.</p><p>Presque tous les paléontologues sont en désaccord : les preuves que les oiseaux sont des dinosaures théropodes sont très nombreuses. Il faut le lire en sachant qu'il défend une position minoritaire.</p>
10¦Un grand livre sur l'art paléontologique, des premières reconstructions du XIXe siècle aux illustrations du XXe.¦L'art de reconstruire le passé¦<p class='drop-cap'>Avant le cinéma et les musées modernes, les artistes du XIXe siècle ont relevé un défi impossible : donner vie à des créatures que personne n'avait jamais vues, avec quelques os et beaucoup d'imagination.</p><p>Ce livre réunit de nombreuses œuvres, dont les premières scènes préhistoriques comme Duria Antiquior.</p>
11¦Les dinosaures vus comme une partie d'écosystèmes complexes, et non comme des monstres isolés.¦Les dinosaures dans leur écosystème¦<p class='drop-cap'>On a trop longtemps imaginé les dinosaures isolés : T. rex ici, Triceratops là. Mais aucun animal ne vit dans le vide : il dépend des plantes, des insectes, du climat.</p><p>Ce livre reconstruit les écosystèmes entiers du Mésozoïque.</p>
12¦Guide illustré des dinosaures, avec silhouettes et données de plus de 700 espèces.¦Un guide de référence¦<p class='drop-cap'>Gregory S. Paul dessine depuis des décennies des squelettes de dinosaures très soignés, souvent utilisés pour comparer les tailles.</p><p>Ce guide couvre plus de 700 espèces, avec leur taille, leur poids, leur période et leur lieu de découverte.</p>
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
La Brea, California, EE.UU.¦La Brea, Californie, États-Unis
Neuquén, Argentina¦Neuquén, Argentine
Marruecos, Argelia y Egipto¦Maroc, Algérie et Égypte
Surrey, Inglaterra¦Surrey, Angleterre
Nuevo México, EE.UU.¦Nouveau-Mexique, États-Unis
San Juan, Argentina¦San Juan, Argentine
Liaoning, China¦Liaoning, Chine
Baja Sajonia, Alemania¦Basse-Saxe, Allemagne
Chubut, Argentina¦Chubut, Argentine
Lyme Regis, Inglaterra¦Lyme Regis, Angleterre
Inglaterra y Francia¦Angleterre et France
Queensland, Australia¦Queensland, Australie
Isla Ellesmere, Canadá¦Île d'Ellesmere, Canada
EE.UU. y Egipto (Wadi Al-Hitan)¦États-Unis et Égypte (Wadi Al-Hitan)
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
Formación Morrison, Colorado, EE.UU.¦Formation de Morrison, Colorado, États-Unis
Heroldsberg, Alemania¦Heroldsberg, Allemagne
Alberta, Canadá, y Wyoming, EE.UU.¦Alberta, Canada, et Wyoming, États-Unis
Las Hoyas, Cuenca, España¦Las Hoyas, Cuenca, Espagne
Riodeva, Teruel, España¦Riodeva, Teruel, Espagne
Mongolia¦Mongolie
La Amarga, Neuquén, Argentina¦La Amarga, Neuquén, Argentine
Gadoufaoua, Níger¦Gadoufaoua, Niger
Fort McMurray, Alberta, Canadá¦Fort McMurray, Alberta, Canada
Alberta, Canadá¦Alberta, Canada
Formación Luning, Nevada, EE.UU.¦Formation Luning, Nevada, États-Unis
Dakota del Sur, EE.UU.¦Dakota du Sud, États-Unis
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
Paleozoico¦Paléozoïque
Cenozoico¦Cénozoïque
`;
var FR_REGLAS = [
  [/ y colegas/g, ' et ses collègues'], [/EE\.UU\./g, 'États-Unis'],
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
    var h = f[3].split('·');
    return Object.assign({}, y, { nombre: f[0], pais: f[1], desc: f[2], era: trCorto(y.era), hallazgos: y.hallazgos.map(function (x, i) { return { e: x.e, t: h[i] || x.t }; }) });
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
