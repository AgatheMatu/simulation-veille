(() => {
  const data = window.m4OrvaleData;
  if (!data?.addPost) return;
  const { scenario, addPost } = data;
  const bank = new Map();
  const dailyTopics = {
    "daily-01": ["actu_flash_fr", "conso_numerique", "sorties_ecrans"],
    "daily-02": ["conso_numerique", "sorties_ecrans"],
    "daily-03": ["carbu_minute", "marches_energie", "eco_matin"],
    "daily-04": ["carbu_minute", "marches_energie", "eco_matin"],
    "daily-05": ["meteo_fil", "vie_locale", "trajet_bus"],
    "daily-06": ["trafic_rail_idf", "actu_flash_fr", "emploi_regions"],
    "daily-07": ["velo_ville", "vie_locale"],
    "daily-08": ["route_bouchons", "meteo_fil"],
    "daily-09": ["cuisine_du_jour", "vie_locale", "panier_conso"],
    "daily-10": ["panier_conso", "cuisine_du_jour"],
    "daily-11": ["panier_conso", "cuisine_du_jour", "eco_matin"],
    "daily-12": ["colis_services", "conso_numerique"],
    "daily-13": ["stade_direct", "sorties_ecrans"],
    "daily-14": ["meteo_fil", "agenda_municipal", "vie_locale"],
    "daily-15": ["sorties_ecrans", "agenda_municipal"],
    "daily-16": ["agenda_municipal", "vie_locale"],
    "loisirs-01": ["trafic_rail_idf", "vie_locale"],
    "loisirs-02": ["meteo_fil", "route_bouchons"],
    "loisirs-03": ["velo_ville", "meteo_fil"],
    "loisirs-04": ["trafic_rail_idf", "emploi_regions"],
    "loisirs-05": ["panier_conso", "cuisine_du_jour"],
    "loisirs-06": ["sorties_ecrans", "vie_locale"],
    "loisirs-07": ["panier_conso", "eco_matin"],
    "loisirs-08": ["colis_services", "conso_numerique"],
    "loisirs-09": ["sorties_ecrans", "agenda_municipal"],
    "loisirs-10": ["sorties_ecrans", "agenda_municipal"],
    "loisirs-11": ["sorties_ecrans", "conso_numerique"],
    "loisirs-12": ["sorties_ecrans", "conso_numerique"],
    "loisirs-13": ["stade_direct", "agenda_municipal"],
    "loisirs-14": ["route_bouchons", "meteo_fil", "vie_locale"],
    "loisirs-15": ["logement_clair", "meteo_fil", "fil_des_parents"],
    "loisirs-16": ["panier_conso", "cuisine_du_jour", "agenda_municipal"],
    "bassin-13": ["trafic_rail_idf", "actu_flash_fr", "emploi_regions"],
    "bassin-14": ["panier_conso", "eco_matin", "cuisine_du_jour"],
    "bassin-15": ["sorties_ecrans", "conso_numerique"],
    "bassin-16": ["sorties_ecrans", "agenda_municipal"],
    "sec-08": ["vie_locale", "meteo_fil"],
    "sec-09": ["sante_pratique"],
    "sec-10": ["classe_connectee", "fil_des_parents"],
    "sec-11": ["agenda_municipal", "actu_flash_fr"],
    "sec-12": ["logement_clair", "marches_energie", "eco_matin"],
    "sec-13": ["colis_services"],
    "sec-14": ["trafic_rail_idf", "emploi_regions"],
    "sec-15": ["maison_travaux", "emploi_regions"],
    "sec-16": ["agenda_municipal", "classe_connectee"]
  };
  const sheet = (prefix, group, records, daily = false) => records.forEach((row, index) => {
    if (!row) return;
    const [minute, actor, title, caption, keys = "", suspect = false, translation = ""] = row;
    const id = `${prefix}-${String(index + 1).padStart(2, "0")}`;
    const everyday = daily || Boolean(dailyTopics[id]);
    const media = {
      asset: `m4-${id}.jpg`, title, group: everyday ? "Actualité quotidienne · Culture, transport et consommation" : group,
      kind: "photo", fixedOnly: true, daily: everyday,
      fromMinute: everyday || minute < 180 ? 0 : 180, keywords: keys.split(" ").filter(Boolean),
      ...(everyday ? { handles: dailyTopics[id]?.map((handle) => "@" + handle) || [] } : {
        repostFromMinute: minute, repostUntilMinute: minute < 180 ? 180 : 360,
        repostBy: "@" + actor
      }),
      feedText: { normal: [translation || caption], suspect: [translation || caption] }
    };
    bank.set(id, media);
    scenario.mediaLabels.push(media);
    addPost(minute, id, actor, caption, {
      media, suspect, distractor: everyday, ...(translation ? { translation } : { language: "fr" }),
      ...(suspect ? { likes: 3200 + minute % 35 * 170, reposts: 1270 + minute % 15 * 140, replies: 290 + minute % 13 * 34 } : {})
    });
  });

  sheet("air", "CAUCASIANLAND · Aviation et incidents", [
    [78, "orvale_echos", "Plusieurs silhouettes dans le ciel", "On me transfère cette photo avec « chasseurs de REDLAND en vol ». On voit trois formes au loin, mais la légende donne plus de détails que l'image.", "chasseur avion missile", true],
    [91, "arthur_lenoir", "Avion gris en vol, vue de profil", "Une rédaction utilise cette vue de profil en illustration de l'aviation française. La publier aujourd'hui ne date pas la photo.", "rafale avion france archives"],
    [106, "fil_bassin", "Avion gris vu par-dessous", "L'image est passée de « photo d'illustration » à « ce matin au-dessus d'Orvale » à force de recopiages. Quelqu'un a vu l'original ?", "avion chasseur redland", true],
    [126, "amandine_verifie", "Avion de transport au-dessus du relief", "Ce vol n'a pas la même silhouette que les avions cités dans les autres posts. Les messages qui collent les deux images ensemble ne documentent pas un même passage.", "avion transport"],
    [239, "orvale_enfil", "Parachute lointain, relief sec", "Un parachute dans le ciel. Dans trois groupes, trois identités différentes pour la personne. Personne ne donne l'heure du fichier.", "pilote ejecte parachute", true],
    [255, "mathis_decrypte", "Débris d'appareil au loin", "Cette photo de débris circule avec le mot Rafale. Aucune cellule identifiable sur l'image transmise et personne n'a fourni le fichier d'origine.", "crash avion rafale epave", true],
    [124, "toma_atelier", "Pickup avec bâche devant un commerce", "On a rentré quelques bidons d'eau et une bâche. La camionnette devant l'épicerie n'a rien de mystérieux, elle est là tous les samedis.", "pick-up camionnette civil"],
    [184, "orvale_priorite", "Deux pick-up au bord d'une chaussée", "Une autre photo des véhicules arrive. Le compte qui parle d'un convoi ne précise pas ce qu'il a vu avant ni après ce cadre.", "pickup convoi camion", true],
    [49, "baran_image", "Bâtiment industriel depuis une rue", "Photo prise depuis la rue, où la circulation était normale quand je suis passé. La vue ne montre rien de ce qui se passe à l'intérieur du bâtiment.", "hangar usine entrepot"],
    [244, "caucasus24", "Fumée sombre derrière un site industriel", "Des habitants signalent une fumée visible depuis les collines. Pas de confirmation indépendante sur la cause au moment de publier.", "usine incendie fumee frappe"],
    [284, "orvale_relais", "Panache de fumée au crépuscule", "« Deuxième explosion » disent les reprises. Le ciel de la photo est déjà au crépuscule alors qu'on nous la présente comme une image de la matinée.", "usine fumee incendie", true],
    [266, "orvale_enfil", "Camion de livraison incendié", "Cette épave est désormais présentée comme celle des camions aperçus plus tôt. Aucune plaque lisible, aucun témoignage commun aux deux publications.", "camion brule incendie frappe", true],
    [278, "fil_bassin", "Épave d'un bus blanc sans marquage lisible", "Les reprises parlent d'un bus de la Croix-Rouge. D'où vient cette identification ? Sur la photo que j'ai reçue, l'emblème n'est pas visible.", "bus croix-rouge brule incendie", true],
    [196, "horizon_civils", "Habitants attendant devant un centre", "On ouvre le centre plus tôt. Les personnes sur place attendent l'accueil, pas une évacuation générale du district.", "population accueil civils"],
    [302, "elene_entraide", "Déchargement civil d'eau et de sacs", "Des packs d'eau arrivent au centre. Les vêtements chauds sont la priorité ce soir : le stock de boissons est suffisant pour l'instant.", "secours livraison cartons"],
    [318, "samir_bennour", "Habitants avec des bagages dans une rue en pente", "Deux personnes rencontrées disent aller chez des proches. L'image ne permet pas de dire combien d'habitants ont quitté le quartier.", "civils familles deplacement"]
  ]);
  sheet("archives-air", "CAUCASIANLAND · Aviation et incidents", [
    [137, "arthur_lenoir", "Rafale en vol, image d'illustration", "Photo de référence pour reconnaître l'allure générale d'un Rafale. Elle ne documente pas son passage aujourd'hui.", "rafale avion chasse france"],
    [149, "orvale_visuels", "Chasseur gris au-dessus de nuages roses", "Certains utilisent ce cliché pour parler de la chasse de REDLAND. Sans date ni contexte de prise de vue, il est impossible de le relier au signalement.", "chasseur avion ennemi redland", true],
    [272, "orvale_relais", "Épave aérienne dans un champ", "Un second cadre de débris circule. S'agit-il du même incident ? Les deux personnes qui l'ont posté ont supprimé leur première légende.", "rafale crash avion abattu", true],
    [288, "cellule_verif", "Personne sous un parachute éloigné", "Un des plans ne montre que le parachute. L'image ne confirme ni l'identité de la personne ni le type de vol qui a précédé.", "pilote ejecte parachute avion"]
  ]);

  sheet("civique", "CAUCASIANLAND · Manifestations et vie locale", [
    [222, "viktor_bassin", "Rassemblement avec drapeaux russes dans une petite ville", "Je vois des drapeaux russes sur la place. Pour moi, le rapprochement avec REDLAND est une meilleure option que la coalition. Dans mon quartier, tout le monde ne partage pas cet avis.", "manifestation drapeau russie redland"],
    [212, "levan_gorieli", "Habitants en manteau dans une rue de village", "Le groupe a traversé la rue à pied. Au moins deux banderoles ont été retirées avant le rassemblement. Le cadre que j'ai pris ne montre pas toute la place.", "manifestation village population russie"],
    [153, "initiative_orvale", "Placards devant un bâtiment communal", "On demande que les habitants puissent parler de l'avenir de leur ville sans être enrôlés dans l'un ou l'autre camp.", "manifestation coalition pancartes"],
    [122, "maia_beridze", "Micro devant la salle communale", "Micro installé dehors, mais la rencontre n'est pas un point militaire. Nous y serons pour les sujets de transports, de marché et d'accès aux services.", "communique rassemblement micro"],
    [191, "orvale_priorite", "Cartons empilés devant une vitrine", "Une photo circule avec l'accusation que des Français auraient pillé une boutique. On voit des cartons sur le trottoir. Le compte qui l'affirme n'identifie personne sur le cliché.", "pillage cartons accusation france", true],
    [210, "giorgi_chez_moi", "Utilitaire ouvert et cagettes devant un commerce", "Dans le dernier partage, on parle de nourriture emportée. À cette adresse, je connais des livraisons qui arrivent dans ces mêmes cagettes depuis des années.", "pillage cartons chargement france"],
    [225, "lina_orvale", "Rayon d'épicerie en cours de réassort", "Je publie cette image pour les clients qui demandent si le magasin ouvre. Les étagères sont réapprovisionnées, pas vidées.", "magasin vivres stocks"],
    [236, "orvale_solidaire", "Palettes de bouteilles à l'abri", "Nos palettes sont réceptionnées. Si vous avez vu passer un avis disant que tout le stock a disparu, nous ne l'avons pas publié.", "eau secours palettes"],
    [7, "lia_carnet", "Arbre devant la tôle d'un hangar", "La photo a été prise depuis la rue. Dans les commentaires, on décrit un intérieur qu'on ne peut pas voir depuis cet angle.", "hangar arbre"],
    [62, "baran_image", "Rideau métallique d'un hangar", "Un autre hangar dans le district, avec un rideau et un toit presque semblables. Ce ne sont pas forcément des photos du même bâtiment.", "hangar atelier porte"],
    [72, "aram_les_mains", "Commerçant devant une vitrine de village", "Le haut de la rue est resté accessible. Le commerçant que j'ai vu n'a pas entendu les bruits dont parlent les premiers posts.", "temoin commerce"],
    [82, "orvale_enfil", "Avis au mur, texte illisible", "Le message est relayé comme un ordre général de fermeture. Quelqu'un a photographié le texte en entier et à une résolution lisible ?", "avis fermeture fuite note", true],
    [109, "caucasus24", "Plateau de télévision locale", "Au prochain bulletin : ce que les témoins ont vu, et ce qui a seulement été repris à l'antenne. Envoyez vos corrections à la rédaction.", "tv journal plateau"],
    [132, "ilyas_sources", "Planche de photos examinée au bureau", "Deux photos d'une même rue publiées la même minute peuvent venir de journées différentes. Comparez les versions, pas seulement la légende la plus virale.", "photo archives osint"],
    [246, "maya_diallo", "Pupitre vide en salle de presse", "Notre prochain point portera sur l'accès des secours et les questions consulaires. Les déclarations circulant sous forme de cartons anonymes ne viennent pas de mon cabinet.", "presse diplomatie annonce"],
    [331, "vera_gazeli", "Réunion associative dans une salle communale", "Échange avec des commerçants et des bénévoles. Les témoignages sur des biens déplacés ont été notés séparément des accusations visant la coalition.", "population reunion"]
  ]);

  sheet("orbite", "CAUCASIANLAND · Satellite et mer Noire", [
    [234, "atelier_sat", "Deux sillages sur une mer ouverte", "Deux lignes blanches, aucune côte. La capture ne suffit pas à décider de quel bassin ni de quel jour il s'agit.", "navire fregate satellite mer"],
    [259, "atlas_mer_noire", "Navire marchand à coque sombre", "Une vue d'archive d'un cargo peut expliquer pourquoi une silhouette seule ne distingue pas un navire militaire d'un navire marchand.", "cargo mer navire satellite"],
    [282, "fil_bassin", "Deux navires très différents vus de dessus", "La photo arrive avec « deuxième angle des frégates ». Les formes sont différentes et rien n'établit que cette vue ait été prise le même jour.", "fregate navire mer noire satellite", true],
    [119, "nora_contours", "Ombres de nuages sur l'eau", "La zone sombre n'est pas forcément un objet à la surface. Sur cette archive, une partie de l'image est couverte par un nuage.", "nuage satellite mer"],
    [13, "nora_contours", "Relief et côte vus de haut", "Repère de paysage : les reliefs s'avancent vers la côte. Ce cadrage régional n'indique ni un événement ni la position d'un acteur.", "carte relief caucase satellite"],
    [25, "pavel_atlas", "Delta vu de haut", "Sur une vue de delta, la couleur de l'eau varie avec les sédiments et la lumière. Une tache sombre ne suffit pas à identifier une pollution.", "delta fleuve satellite carte"],
    [37, "atlas_mer_noire", "Massif rocheux vu de haut", "Repère de relief pour les lecteurs qui découvrent la région. Ce panorama ne représente aucun quartier précis d'Orvale.", "caucase montagnes relief"],
    [51, "atelier_sat", "Parcelles de vergers vues de dessus", "Les rangées régulières qu'on distingue sont des plantations. La comparaison d'une seule vignette avec une carte simplifiée peut tromper.", "champs verger satellite"],
    [69, "orvale_visuels", "Toiture d'un entrepôt vue de dessus", "On me présente le toit comme celui du hangar. La vignette ne montre pas les environs et la légende n'indique pas d'où elle vient.", "hangar entrepot satellite", true],
    [163, "pavel_atlas", "Hameau à flanc de colline", "La forme d'un hameau se retrouve sur beaucoup de vues du bassin. Évitez de prendre une ressemblance entre toits pour une localisation.", "village satellite carte"],
    [207, "sarah_fret", "Piles de conteneurs dans un port", "Piles de conteneurs vues de haut. Cette photo ne permet ni de compter les arrivées du jour ni de conclure à l'interruption des livraisons.", "port commerce conteneurs satellite"],
    [289, "amandine_verifie", "Réparations visibles sur un toit plat", "Certains agrandissements interprètent les zones sombres comme des traces d'incendie. Sur le fichier complet, elles peuvent aussi correspondre à des reprises anciennes du revêtement.", "batiment toit fumee satellite"],
    [94, "nora_contours", "Parcelles rurales en saison froide", "Je remets un fond de contexte pour les lecteurs de la carte. Ces rectangles sont des cultures, pas des zones opérationnelles.", "parcelles campagne carte satellite"],
    [315, "atelier_sat", "Réservoir et forêt", "Sur cette autre image, le bord de l'eau est très découpé. Les partages qui l'appellent mer Noire confondent peut-être une réserve d'eau et la côte.", "eau reservoir satellite"],
    [325, "atlas_mer_noire", "Côte lointaine sous des nuages épars", "On distingue la côte et quelques nuages. L'angle de prise de vue ne permet pas de comparer directement ce fichier à une carte.", "mer noire nuage satellite"],
    [335, "atelier_sat", "Lointaine fumée sur des terres agricoles", "On voit une fumée à l'extrémité du cadre. La cause, le lieu et la date ne se lisent pas dans un recadrage de cette taille.", "fumee incendie satellite"]
  ]);

  sheet("entraide", "CAUCASIANLAND · Civils, secours et logistique", [
    [23, "lia_carnet", "Habitants consultant leurs téléphones au marché", "Les gens regardent beaucoup leur téléphone sur la place. Impossible de savoir ce que chacun a reçu ou lu.", "population marche"],
    [30, "maia_beridze", "Conducteur devant un minibus blanc", "Le conducteur précise que sa ligne fonctionne. Les photos où l'on voit un bus arrêté ne sont pas toutes des annonces de service suspendu.", "bus transport population"],
    [55, "radio_orvale", "Journaliste locale à l'antenne", "Bulletin de Radio Orvale : des accès modifiés, des témoins à joindre, et l'origine du bruit toujours incertaine.", "radio journaliste"],
    [68, "davit_four", "Sacs de farine à l'épicerie", "Arrivage de farine arrivé avec retard. Four allumé, les pains seront disponibles dans la matinée.", "farine epicerie boulanger"],
    [118, "ana_librairie", "Marché abrité au pied des collines", "Les stands du bas ont déménagé sous les bâches pour laisser la place aux livraisons. Les habitués les retrouvent de l'autre côté du marché.", "marche population colline"],
    [152, "elene_entraide", "Tri de vêtements au centre", "On répond aux questions sur les dons : trions les manteaux avant d'apporter d'autres cartons. On a encore de la place pour les couvertures.", "aide vetements refuge"],
    [202, "eva_civils", "Accueil de familles au centre municipal", "L'accueil a lieu dans la salle chauffée. La photo montre quelques arrivées au centre, pas un chiffre de départs du district.", "familles civils refuge"],
    [219, "horizon_civils", "Salle avec couvertures prêtes", "Des places ont été préparées. Ce n'est pas la même chose qu'un décompte de familles déplacées.", "abri refuge couvertures"],
    [228, "elene_entraide", "Distribution de bouteilles d'eau", "Le point d'eau est ouvert. Nous répondons sur ce compte pour les demandes de transport des personnes qui ne peuvent pas venir à pied.", "humanitaire eau civils"],
    [242, "lia_carnet", "Famille dans une ruelle pavée", "Des voisins rentrent avec les enfants. La légende « fuite de toute la ville » sous cette photo ne correspond pas à ce que j'ai vu.", "population civils evacuation"],
    [252, "toma_atelier", "Fourgon sur une route au petit matin", "Tournée retardée, pas annulée. La lumière sur la photo est celle d'avant l'ouverture du dépôt.", "fourgon camion livraison"],
    [273, "giorgi_chez_moi", "Habitants transportant des fournitures", "Sur ma photo, on emporte des tuyaux et des câbles pour une réparation civile. Les légendes sur un pillage ne sont pas les miennes.", "population pillage fournitures"],
    [291, "caucasus24", "Habitante intervenant devant du public", "Plusieurs habitants ont déposé des témoignages contradictoires. Nous publierons ce que chacun a vu, sans ajouter les interprétations de son voisin.", "reunion politique locale"],
    [305, "initiative_orvale", "Petit public réuni sous un auvent", "Un débat de quartier et non une annonce de REDLAND. L'organisation de la vie civile mérite d'être discutée publiquement.", "reunion habitants politique"],
    [317, "veille_humanitaire", "Secouristes près d'un véhicule sans marquage", "Ne pas déduire d'un gilet ou d'une camionnette l'organisation qui est sur place. Nous attendons son communiqué.", "secours ambulance croix-rouge"],
    [351, "baran_image", "Ancien bâtiment derrière des arbres", "L'ancienne cheminée se voit très bien depuis le parc. Ce cadre ne montre ni les véhicules du début de journée ni ce qui a produit la fumée.", "usine ancien site industriel"]
  ]);

  sheet("hiver", "CAUCASIANLAND · Rues et rassemblements", [
    [41, "levan_gorieli", "Place de village avec drapeaux russes", "Petit rassemblement sur la place. Les drapeaux russes sont visibles, mais les personnes que j'ai interrogées ne disent pas venir toutes pour le même motif.", "manifestation russie village"],
    [215, "viktor_bassin", "Drapeau russe devant un bâtiment municipal", "La place a été occupée une partie de l'après-midi. Je soutiens le rapprochement avec REDLAND, mais une photo de place ne mesure pas l'opinion de toute la ville.", "manifestation russie drapeau"],
    [156, "initiative_orvale", "Manifestants dans une rue en pente", "Le rassemblement porte sur la présence de la coalition. Ce n'est pas un appel à s'en prendre à ses personnels.", "manifestation coalition habitants"],
    [32, "lia_carnet", "Voisins devant un commerce", "Les rideaux sont remontés au marché. Beaucoup de gens regardaient les posts sur la fermeture au lieu d'appeler les commerces.", "habitants rue village"],
    [102, "aram_les_mains", "Voyageurs avec des sacs près d'un minibus", "Nous attendions le minibus quand une photo nous a présentés comme une foule partie précipitamment. Le chauffeur était en retard.", "bus voyageurs population"],
    [293, "baran_image", "Habitants avec valises dans une ruelle", "Les personnes photographiées vont vers un hébergement de proches. Personne ne m'a autorisé à donner leur adresse.", "population deplacement civils"],
    [199, "eva_civils", "Couvertures dans une salle municipale", "Les bénévoles préparent des couvertures dans la salle. Des personnes sont attendues : aucun bilan global n'est disponible.", "refuge civils secours"],
    [70, "ana_librairie", "Épicier devant une boutique en pierre", "L'épicerie vient d'ouvrir. Le dossier des accès concerne une autre rue ; vérifiez avant de relayer votre capture de carte.", "boutique population village"],
    [175, "merab_habitant", "Voisins près d'une porte de cour", "On a pris ce cliché sous mon porche. Les bruits entendus ne sont pas visibles sur la photo, évidemment.", "temoin bruit habitants"]
  ]);

  sheet("daily", "Actualité quotidienne · Culture, transport et consommation", [
    [3, "lina_manalive", "Manette devant un écran de jeu", "GTA VI est sorti depuis quelques semaines et je passe toujours plus de temps à choisir la radio qu'à suivre l'histoire. Votre station préférée ?", "gtavi jeu console"],
    [185, "julia_pixels", "Deux manettes avant une soirée jeux", "Notre deuxième chronique GTA VI parle de l'ambiance et des radios, pas de la rumeur de portage qui circule avec une fausse capture de menu.", "gtavi console jeux"],
    [11, "fixe_carbu", "Pistolet de pompe à carburant", "Deux stations à dix kilomètres l'une de l'autre, deux prix de gazole. Notez le carburant et l'heure avant de comparer.", "gazole carburant prix"],
    [198, "fixe_carbu", "Ticket de caisse près d'une station", "Le ticket de ce matin inclut un café et le plein. Il ne faut pas diviser le montant total par les litres affichés.", "prix diesel essence ticket"],
    [20, "laure_quotidien", "Voyageurs à l'arrêt de bus", "Le panneau annonce encore deux minutes. À l'arrêt, on a eu le temps de discuter et de voir passer deux autres bus.", "bus arret transport"],
    [36, "info_rail_fr", "Train régional à quai", "Le train est à quai, changement de voie annoncé. Les applis qui affichent encore l'ancienne voie n'ont pas toutes reçu la mise à jour.", "train ter quai"],
    [59, "camille_cyclable", "Vélo attaché en ville", "J'ai enfin trouvé un arceau libre. À l'aller, les feuilles sur les bandes cyclables collaient plus que les autocollants sur le cadre.", "velo piste hiver"],
    [204, "laure_quotidien", "Circulation urbaine en fin de journée", "Les feux passent au vert aussi vite que d'habitude. Ce qui rallonge le trajet, c'est le rond-point qui avale trois files.", "trafic route bouchons"],
    [42, "laure_quotidien", "Viennoiseries dans une vitrine", "J'ai fait un détour à la boulangerie. Quand la file sort sur le trottoir, on sait qu'ils viennent de remettre des croissants.", "boulangerie croissant quotidien"],
    [57, "aya_cuisine", "Clémentines sur l'étal", "C'est le prix au kilo que je compare, pas le prix du filet. La prochaine recette utilise les zestes.", "marche clementines fruits"],
    [218, "aya_cuisine", "Courses à la caisse", "Mon panier de soupe en décembre : poireaux, pommes de terre, c'est tout. Selon le magasin, le ticket n'est pas le même.", "courses inflation caisse"],
    [243, "laure_quotidien", "Colis au comptoir d'un point relais", "Deux cartons identiques, deux codes différents. Prenez la pièce d'identité si vous récupérez le colis pour quelqu'un.", "colis livraison relais"],
    [256, "leo_tribunes", "Supporters entrant au stade", "On a les billets, pas encore le plan du retour. Regardez les horaires des trains avant les éventuelles prolongations.", "foot stade sport"],
    [270, "mado_pas_bref", "Chaises pliées sur une terrasse", "La terrasse réclame des jours de congé. Elle vient de rentrer toutes ses chaises sans me demander mon avis.", "humour cafe meteo"],
    [287, "farid_comedie", "Scène de stand-up avant le spectacle", "Pas de prompteur, juste un micro qui marche et des gens qui ont quitté leur canapé. Ça change de mes réunions du mardi.", "humour stand-up spectacle"],
    [301, "soirees_orvale", "Rue piétonne et lumières de décembre", "La balade des illuminations commence sur la place. Les étals autour de la rue piétonne restent ouverts le soir.", "decembre culture fetes"]
  ], true);

  sheet("chronique", "CAUCASIANLAND · Médias et archives", [
    [8, "agnes_satire", "Journal et café au petit matin", "J'ai commencé la journée par lire le journal sur papier. Le café a réussi à publier un démenti en pleine page deux.", "cafe humour journal"],
    [44, "caucasus24", "Entretien en studio", "Pour l'entretien de ce matin : les commerçants décrivent des retards et des rues modifiées. Les mots « ordre » et « fermeture » ne sont pas interchangeables.", "radio journaliste studio"],
    [58, "archives_caucase", "Enveloppes de tirages photographiques", "Petite visite aux archives. Un tirage sans date peut avoir été ressorti quinze ans après, avec une légende qui n'était pas la sienne.", "archives osint photos"],
    [66, "radio_orvale", "Micro et enregistreur sur une table", "On garde l'enregistrement original avant montage. Si vous avez entendu un extrait recoupé, attendez aussi l'émission complète.", "radio micro reportage"],
    [203, "viktor_bassin", "Commerçant portant un carton", "Cette photo est présentée comme un pillage d'un commerce d'Orvale. Personne ne joint de témoignage du gérant. Je cherche aussi où se trouve la version entière.", "pillage france commerce cartons", true],
    [223, "horizon_civils", "Équipe déchargeant des colis d'aide", "Notre équipe charge et décharge des colis. L'image est reprise par des gens qui la présentent comme un transfert forcé. Nous ne reconnaissons pas leur légende.", "humanitaire livraison pillage"],
    [240, "elene_entraide", "Équipe préparant une distribution alimentaire", "Les produits sont séparés par famille, pas par organisation politique. On attend une seconde livraison de conserves.", "humanitaire association alimentation"],
    [264, "archives_caucase", "Fourgon devant un entrepôt à Nordvik", "Ce fichier, ressorti pour parler du convoi, fait partie de nos archives de Nordvik. Il ne documente pas un départ d'Orvale.", "archives camion vehicule nordvik"],
    [144, "pavel_atlas", "Promenade en bord d'eau", "Parmi les archives qu'on nous demande : cette promenade ne donne pas sur la mer Noire. L'édition papier indique « Nordvik ».", "archive comparaison lac"],
    [178, "amandine_verifie", "Place municipale de Nordvik", "La photo d'archive utilisée sous « place d'Orvale fermée » n'a pas la même mairie ni le même relief. On en publie un extrait pour comparaison.", "archive ville verification"],
    [233, "cellule_verif", "Petit rassemblement hivernal de Nordvik", "La photo de ce petit rassemblement est ressortie avec une nouvelle légende sur la coalition. La série d'origine était liée à un dossier municipal de Nordvik.", "archive manifestation verification"],
    [291, "elena_morovan", "Réunion publique dans une salle de bois", "Nous tenons une séance d'information publique, distincte des échanges diplomatiques. Les comptes rendus seront disponibles après relecture.", "diplomatie mairie reunion"],
    [254, "orvale_journal", "Salle de presse avant un point", "Le pupitre est prêt, le bilan n'est pas sorti. Trois captures de prétendues déclarations circulent déjà et ne correspondent à aucun enregistrement.", "communique presse salle"],
    [310, "sarah_fret", "Tableaux de cours du fret et tasse", "Les données sur les prix du fret et les photos de navires répondent à deux questions différentes. Un graphique ne date aucun cliché.", "economie fret assurance"],
    [168, "pavel_atlas", "Station météo sur une crête", "Les mesures d'une station en altitude ne sont pas celles du centre-ville. Ici, les observations signalent un temps sec et quelques nuages.", "meteo relief capteur"],
    [321, "laure_quotidien", "Arrêt de bus, image d'archive", "Cette vieille photo de l'arrêt circule avec le nouvel horaire. L'illustration n'a pas changé, l'heure de départ si.", "bus horaire archive"]
  ]);

  sheet("bourg", "CAUCASIANLAND · Rues et rassemblements", [
    [17, "lia_carnet", "Balcon fermé au-dessus d'un mur de pierre", "Depuis le deuxième étage, on voit bien les collines. En bas de la rue, les toits cachent toujours la place.", "village maison balcon caucase"],
    [29, "aram_les_mains", "Pont sur un ruisseau boisé", "Le petit chemin est ouvert. L'alerte sur les accès dont on parle au café concernait une autre rue.", "pont chemin vie-locale"],
    [47, "ana_librairie", "Rue pavée et maisons enduites", "J'ouvre à l'heure. Dans la montée, l'entrée de la librairie est du côté des maisons jaunes.", "rue maisons librairie"],
    [64, "baran_image", "Toitures en pierre sous des collines côtières", "Au téléobjectif, les maisons paraissent collées à la côte. Ne tirez pas une distance d'une vue écrasée comme celle-ci.", "cote relief ville"],
    [76, "giorgi_chez_moi", "Devanture avec légumes sous l'auvent", "Le magasin est bien ouvert. Merci à ceux qui sont venus poser la question directement plutôt que relayer la fermeture.", "commerce marche vitrine"],
    [105, "maia_beridze", "Petit terminus de bus par temps froid", "Le terminus fonctionne. Il y a eu des retards ; le service n'est ni suspendu ni remplacé par des départs d'urgence.", "bus transport terminal"],
    [136, "atlas_mer_noire", "Littoral hivernal avec petites embarcations", "Des bateaux de pêche au large de la côte. Cette vue d'illustration n'est pas celle que les groupes partagent comme une image de navires militaires.", "mer noire bateaux peche"],
    [147, "sarah_fret", "Wagons vus depuis un local", "Les wagons visibles sur la photo ne disent rien des volumes livrés. On attend les données de l'exploitant avant d'écrire sur les arrivages.", "rail fret wagons"],
    [189, "lia_carnet", "Habitante avec un cabas, près d'un muret", "On continue de faire nos courses. Beaucoup d'habitants ont changé leurs trajets, pas forcément quitté leur quartier.", "habitants course village"],
    [211, "louis_micro", "Clients derrière la fenêtre d'un café", "Le groupe de quartier veut des images nettes. Je viens de prendre ma tasse en photo et c'est la table d'à côté qui est nette.", "humour cafe photo"],
    [235, "eva_civils", "Habitants ouvrant une salle de quartier", "La salle est à nouveau accessible. Les bénévoles accueillent les gens qui veulent se réchauffer ou s'informer.", "accueil refuge ouverture"],
    [257, "aram_les_mains", "Bûches empilées sous un auvent", "Le bois est rangé dans la cour. Si le quartier bas cherche du chauffage d'appoint, demandez à l'accueil plutôt que de poster vos adresses.", "bois chauffage cour"],
    [279, "levan_gorieli", "Petite construction en pierre sous les collines", "Cette photo de paysage me sert à présenter le reportage de demain. Pas de changement annoncé aujourd'hui à cet endroit.", "paysage caucase pierre"],
    [313, "toma_atelier", "Équipe de voirie sur une chaussée", "Réparation d'un trou sur la chaussée : c'est bien l'intervention que plusieurs voisins ont remarquée. Rien à voir avec les captures sur les convois.", "voirie route travaux"],
    [330, "caucasus24", "Imprimeur local et feuilles de bulletin", "Avis au format papier pour ceux qui n'ont pas suivi toutes les mises à jour en ligne. L'édition indique la date et l'auteur sur la première page.", "avis imprimerie papier"],
    [352, "samir_bennour", "Journaliste et trépied sur une petite place", "Dernier reportage avant la fermeture du marché. Nous avons publié les corrections du jour dans le même fil que les premiers extraits.", "reportage journaliste marche"]
  ]);
  sheet("loisirs", "Actualité quotidienne · Culture, transport et consommation", [
    [15, "laure_quotidien", "Entrée du métro", "Un escalier fermé, deux personnes qui s'énervent, et le train qui finit par arriver : matin ordinaire.", "metro transport"],
    [27, "fixe_carbu", "Pare-brise d'une voiture stationnée", "La station voisine a mis à jour son panneau pendant mon arrêt. J'ai regardé le prix au moment de repartir, pas celui d'une photo ancienne.", "prix voiture station"],
    [46, "camille_cyclable", "Cycliste à côté d'une bordure", "J'ai mis pied à terre pour traverser le carrefour. La piste s'arrête juste avant le passage piéton.", "velo piste carrefour"],
    [60, "info_rail_fr", "Fenêtres d'un train interurbain", "Le train affiché complet ne l'est pas toujours sur toutes les sections. Regardez aussi les places avec correspondance.", "train voyage"],
    [84, "aya_cuisine", "Étal de légumes sous une halle", "Les pommes de terre que j'ai prises au marché tiennent mieux au four. Pour le potage, n'importe quelle variété marche.", "cuisine marche"],
    [101, "louis_micro", "Café et carnet ouvert", "Je rédige le sketch dans un café. La table d'à côté a déjà trouvé un futur titre : « le gars qui fait semblant de travailler ».", "humour cafe"],
    [125, "aya_cuisine", "Sachet de café et reçu", "On compare le prix de deux paquets, mais l'un fait 250 grammes et l'autre 400. La différence au kilo est moins spectaculaire.", "prix cafe"],
    [157, "laure_quotidien", "Colis ouvert sur une table de cuisine", "Le colis est arrivé en entier. Je laisse ici un mot d'amour à la personne qui a inventé le papier d'emballage réutilisable.", "colis emballage"],
    [177, "soirees_orvale", "Siège de cinéma vide", "La séance de reprise est bien maintenue. Un abonnement de cinéma est parfois le seul moyen d'échapper à la météo.", "cinema culture"],
    [188, "farid_comedie", "File devant un théâtre de quartier", "Premier spectacle de la semaine. Le groupe devant la salle m'a demandé si c'était la queue du bar. Un peu les deux.", "spectacle humour"],
    [217, "julia_pixels", "Rayon d'accessoires de jeux vidéo", "Pour GTA VI, gardez la différence en tête entre le jeu et les accessoires vendus séparément. Le visuel de rayon n'est pas une annonce de contenu.", "gtavi jeux console"],
    [245, "lina_manalive", "Casque près d'une console", "J'ai débranché le casque pour profiter de la radio de GTA VI sur les enceintes. Réponse de mes voisins : non.", "gtavi radio jeu"],
    [269, "yannis_sport", "Staff après un match amateur", "Bon match même si le score ne le montre pas. À la prochaine rencontre, on attend du public et des thermos de café.", "football foot amateur"],
    [293, "laure_quotidien", "Siège de bus près d'une vitre", "J'ai enfin trouvé une place assise. Évidemment, mon arrêt est le prochain.", "bus transport trajet"],
    [314, "agnes_satire", "Manteaux et bottes à l'entrée d'un logement", "L'enfant a pris mes bottes, l'adulte mon écharpe. Je sors donc en baskets et col roulé, très couture.", "humour vetements"],
    [339, "aya_cuisine", "Pâtisseries sur un marché de décembre", "Je ne prends qu'une part au marché. Sauf que c'est une part de chaque pâtisserie, c'est normal.", "marche fetes patisserie"]
  ], true);

  sheet("diplomatie", "CAUCASIANLAND · Diplomatie et prises de parole", [
    [35, "alexei_korvin", "Alexei Korvin lors d'une conférence de presse", "Коалиция говорит о стабильности, но её заявления только усиливают напряжённость. Если она продолжит действовать без согласия местных властей, РЕДЛАНД приостановит контакты с её представителями и потребует международного обсуждения.", "redland korvin coalition president declaration", false,
      "La coalition parle de stabilité, mais ses déclarations ne font qu'accroître les tensions. Si elle continue d'agir sans l'accord des autorités locales, REDLAND suspendra ses contacts avec ses représentants et demandera un débat international."],
    [208, "alexei_korvin", "Alexei Korvin en entretien", "Коалиция не представила убедительных объяснений. Если она проигнорирует наше предупреждение, РЕДЛАНД пересмотрит действующие договорённости и вынесет вопрос на международное обсуждение. Обвинения следует проверять по доказательствам, а не по заголовкам.", "redland korvin coalition president avertissement", false,
      "La coalition n'a pas fourni d'explication convaincante. Si elle ignore notre avertissement, REDLAND réexaminera les accords en vigueur et portera la question devant la communauté internationale. Les accusations doivent être examinées à partir des preuves, pas des titres."],
    [59, "bureau_damas_presse", "Porte-parole diplomatique à Damas", "نحذر باريس من إدخال أي قوة فرنسية إلى الأراضي السورية دون موافقة مسبقة. إذا حدث ذلك، سنستدعي الممثل الدبلوماسي الفرنسي ونطرح المسألة أمام الأمم المتحدة.", "damas syrie france souverainete avertissement", false,
      "Nous avertissons Paris de ne déployer aucune force française sur le territoire syrien sans accord préalable. Dans le cas contraire, nous convoquerons le représentant diplomatique français et porterons la question devant les Nations unies."],
    [234, "bureau_damas_presse", "Porte-parole diplomatique lors d'un second point presse", "نجدد تحذيرنا: أي دخول لقوات فرنسية إلى سوريا من دون موافقة سيؤدي إلى تعليق المشاورات الثنائية وتقديم احتجاج رسمي. هذا تحذير، وليس إعلاناً عن وقوع دخول.", "damas syrie france diplomatie avertissement", false,
      "Nous renouvelons notre avertissement : toute entrée de forces françaises en Syrie sans accord entraînera la suspension des consultations bilatérales et un dépôt de protestation officielle. Il s'agit d'un avertissement, pas de l'annonce d'une entrée sur le territoire."]
  ]);
  sheet("matin", "CAUCASIANLAND · Terrain et correspondants", [
    [2, "mira_tan", "Hangar derrière un rideau d'arbres à l'aube", "This is the exterior of a building discussed in local reports. The photograph shows the facade, not what is inside.", "hangar rue archive", false,
      "C'est l'extérieur d'un bâtiment évoqué dans les nouvelles locales. La photo montre la façade, pas ce qu'il y a à l'intérieur."],
    [9, "nadia_rashid", "Voisins réunis sous un auvent en bois", "تجمّع الجيران أمام المتجر للحديث عمّا سمعوه. قال اثنان إنهما سمعا ضجيجاً في وقتين مختلفين، ولم يريا مصدره.", "habitants commerce bruit", false,
      "Les voisins se retrouvent devant le magasin pour parler de ce qu'ils ont entendu. Deux disent avoir entendu un bruit à des moments différents, sans en voir la source."],
    [14, "lia_carnet", "Marchands sous la halle", "Le marché fonctionne. Les paniers restent sous la halle, et les commerçants n'ont reçu aucun avis d'évacuation.", "marche population"],
    [22, "cem_antenne", "Minibus et voyageurs à l'arrêt", "Sabah otobüsü gecikti ama sefer iptal edilmedi. Fotoğraftaki yolcular her zamanki durakta bekliyor.", "bus voyageurs habitants", false,
      "Le bus du matin est arrivé en retard, mais la course n'a pas été annulée. Les voyageurs de la photo attendent à leur arrêt habituel."],
    [43, "redland_monde", "Rassemblement avec drapeaux russes devant une mairie", "На площади видны российские флаги. Организаторы называют акцию выражением поддержки РЕДЛАНДУ, но не все опрошенные участники объясняют своё присутствие одинаково.", "manifestation russie mairie redland", false,
      "Des drapeaux russes sont visibles sur la place. Les organisateurs parlent d'un soutien à REDLAND, mais les personnes interrogées ne donnent pas toutes la même raison pour leur présence."],
    [67, "mira_tan", "Groupe portant des pancartes dans une rue en pente", "Some demonstrators objected to the coalition. Several people I spoke to said they came to ask about bus services. The photograph captures only part of the gathering.", "manifestation coalition village", false,
      "Des manifestants s'opposaient à la coalition. Plusieurs personnes disent être venues demander des comptes sur les bus. La photographie ne montre qu'une partie du rassemblement."],
    [74, "salma_antenne", "Console et micro d'une radio", "في نشرة الصباح نستمع إلى روايتين متعارضتين عن الضجيج قرب المبنى. لم نحصل على تسجيل أصلي للحادثة.", "radio reportage temoin", false,
      "Au bulletin du matin, nous écoutons deux récits contradictoires sur le bruit près du bâtiment. Nous n'avons pas obtenu d'enregistrement original de l'événement."],
    [97, "noe_orvale", "Salle municipale aux premières heures du jour", "La salle où les habitants se réunissent est ouverte. Ceux qui disent qu'il s'agit d'un point presse militaire se trompent de bâtiment.", "salle mairie ville"],
    [181, "mira_tan", "Camion bleu garé devant un commerce", "A resident sent this image of a parked delivery truck. There is nothing in the frame that identifies its operator or shows what it carried.", "camion vehicule livraison", false,
      "Un riverain nous a envoyé cette image d'un camion de livraison à l'arrêt. Rien dans le cadre n'identifie son exploitant ni ne montre son chargement."],
    [187, "redland_monde", "Deux véhicules de livraison sous des auvents", "Снимок двух грузовиков распространяют с разными подписями. Мы не подтвердили, что они ехали вместе или принадлежали одной организации.", "camions route convoi", false,
      "La photo de deux camions circule avec des légendes différentes. Nous n'avons pas confirmé qu'ils roulaient ensemble ni qu'ils appartenaient à la même organisation."],
    [196, "nadia_rashid", "Cartons en cours de rangement dans une épicerie", "تظهر الصورة صناديق تُرتب داخل متجر. التعليق المتداول يتحدث عن نهب، لكن المصدر الأصلي للصورة لم يذكر ذلك.", "cartons commerce pillage", false,
      "La photo montre des cartons rangés dans un magasin. La légende relayée parle de pillage, mais la source originale de l'image ne le mentionnait pas."],
    [218, "salma_antenne", "Bénévoles apportant des couvertures", "وصلت بطانيات إلى قاعة الاستقبال. يقول المتطوعون إنهم يسجلون الوافدين، لكن الصورة وحدها لا تعطي حصيلة للنزوح.", "aide civils couvertures", false,
      "Des couvertures sont arrivées à la salle d'accueil. Les bénévoles enregistrent les arrivées, mais la photo ne donne à elle seule aucun bilan des déplacements."],
    [251, "baran_image", "Rue vide après la fermeture des commerces", "Voici la même rue après la fermeture des commerces. Le vide ne dit rien du nombre d'habitants partis ni de l'origine du bruit.", "rue civils commerces"],
    [277, "toma_atelier", "Habitante balayant devant une porte", "On balaie les feuilles devant les commerces. Une photo prise à la fermeture ne prouve pas qu'on a évacué la rue.", "quotidien habitants maison"],
    [305, "cem_antenne", "Interview d'un commerçant sous son auvent", "Dükkân sahibi iki teslimatın geciktiğini söylüyor. İlçenin tamamı için aynı durumun geçerli olduğunu söylemiyor.", "journaliste commerce retard livraison", false,
      "Le commerçant dit que deux livraisons ont été retardées. Il ne dit pas que c'est le cas dans tout le district."],
    [328, "nadia_rashid", "Habitants avec des bagages dans une rue en pente", "رأينا أشخاصاً يحملون حقائب في الشارع. قال بعضهم إنهم ذاهبون إلى أقاربهم. لا نعرف عدد من غادر الحي.", "population bagages civils", false,
      "Nous avons vu des personnes avec des bagages. Certaines disent se rendre chez des proches. Nous ne savons pas combien de personnes ont quitté le quartier."]
  ]);
  sheet("bassin", "CAUCASIANLAND · Presse, côte et aviation de contexte", [
    [5, "atlas_mer_noire", "Contreforts boisés au-dessus d'un bassin côtier", "Ce panorama aérien illustre le rapport entre le relief et la mer. Aucun point ou mouvement n'est indiqué.", "satellite relief caucase mer noire"],
    [28, "cem_antenne", "Vignobles en pente sous quelques nuages", "Bu arşiv görüntüsünde yamaçlardaki bağlar açıkça görülüyor. Paylaşım saati, görüntünün çekildiği saati göstermiyor.", "vignes relief satellite", false,
      "Sur cette archive, les vignes sur les pentes sont bien visibles. L'heure du partage n'est pas celle de la prise de vue."],
    [199, "sanjay_fret", "Navire marchand isolé vu de haut", "A merchant ship in an archive image. It illustrates the type of traffic in the discussion; it does not identify a ship in today's reports.", "satellite cargo mer", false,
      "Un navire marchand sur une image d'archive. Elle illustre le type de trafic dont on parle ; elle n'identifie pas un navire dans les signalements du jour."],
    [211, "redland_monde", "Petite silhouette de navire à l'horizon", "В публикациях эту тень называют фрегатом. По одному кадру без даты и береговых ориентиров это не подтверждается.", "satellite navire fregate russie", false,
      "Des publications présentent cette silhouette comme une frégate. Un seul cadre, sans date ni repère côtier, ne permet pas de confirmer l'identification."],
    [229, "mira_tan", "Côte sous les nuages avec un cargo distant", "The coast was visible from the promenade. A ship far offshore is not proof of a change in port rules.", "mer cargo contexte", false,
      "La côte était visible depuis la promenade. Un navire lointain ne prouve pas une modification des règles portuaires."],
    [254, "sanjay_fret", "Grues portuaires vues d'un bureau", "The port remains a subject of debate among shippers. This view cannot tell us whether any shipment has been delayed.", "port fret assurance", false,
      "Le port continue de faire débat chez les chargeurs. Cette vue ne nous dit pas si une livraison a été retardée."],
    [38, "sarah_fret", "Cagettes sous une bâche orange au marché couvert", "Les commerçants du marché parlent surtout du prix de l'acheminement. Pas de preuve d'une interruption générale de l'approvisionnement.", "marche fret paniers"],
    [88, "nadia_rashid", "Sacs sans logo dans un entrepôt de céréales", "يقول التجار إن تكاليف النقل تغيرت. صورة الأكياس لا تحدد كمية المخزون ولا وجهته.", "cereales fret entrepot", false,
      "Des commerçants évoquent une variation du coût du transport. La photo des sacs ne dit ni combien il reste en stock, ni où il doit partir."],
    [46, "coalition_press", "Micros disposés avant un point presse civil", "We reject the claim that the coalition speaks for every local authority. We are asking for civilian services to remain accessible while the public reports are checked.", "coalition point presse", false,
      "Nous contestons l'affirmation selon laquelle la coalition parlerait au nom de toutes les autorités locales. Nous demandons de maintenir l'accès aux services civils pendant la vérification des informations publiques."],
    [220, "amb_us_caucasus", "Délégués assis en réunion civile", "We have heard REDLAND's statement. We are asking all parties to keep their diplomatic channels open and not turn unrelated images into evidence.", "ambassade diplomatie coalition", false,
      "Nous avons entendu la déclaration de REDLAND. Nous demandons de maintenir les canaux diplomatiques et de ne pas présenter des images sans lien établi comme des preuves."],
    [61, "district_wire", "Journaliste devant un bâtiment administratif anonyme", "The warning from Damascus refers to Syrian territory and is conditional. It is not a report of French personnel entering Syria.", "damas syrie journaliste france", false,
      "L'avertissement de Damas vise le territoire syrien et reste conditionnel. Il n'annonce pas d'entrée de personnels français en Syrie."],
    [239, "salma_antenne", "Régie de télévision", "قالت دمشق إنها ستتخذ إجراءات دبلوماسية إذا دخلت قوة فرنسية سوريا من دون موافقة. لم يتضمن البيان تأكيداً لحصول ذلك.", "damas syrie presse verification", false,
      "Damas indique qu'elle prendra des mesures diplomatiques si une force française entre en Syrie sans accord. Le communiqué ne confirme pas que cela s'est produit."],
    [18, "info_rail_fr", "Quai ferroviaire fréquenté par temps froid", "Temps d'attente rallongé sur le quai. Regardez la voie affichée dans le hall si votre appli n'a pas encore changé.", "transport train quai"],
    [117, "aya_cuisine", "Ticket de caisse à côté d'un sac de courses", "Même taille du cabas, mais un ticket très différent selon le marché. Il faut regarder la quantité et pas uniquement l'étiquette de promo.", "prix courses inflation"],
    [262, "lina_manalive", "Manette et casque de jeu sur un bureau", "Débat de joueurs : rouler en écoutant la radio dans GTA VI ou se téléporter à la mission ? Ma manette a déjà choisi.", "gta vi jeu console"],
    [300, "farid_comedie", "Public devant une petite salle de spectacle", "Guichet ouvert. Le spectacle commencera dès que les manteaux auront trouvé une place.", "culture humour stand-up"]
  ]);
  sheet("observations", "CAUCASIANLAND · Hangar, camions et images contestées", [
    [107, "whalid_berbere", "Hangar de tôle derrière des peupliers", "On m'a envoyé ce cliché du hangar. La toiture se distingue, mais la photo ne montre ni ce qui est à l'intérieur ni pourquoi elle a été prise. Je n'ai pas encore retrouvé son auteur.", "hangar observation archives whalid"],
    [198, "caucasus24", "Camions bâchés et manutention de cartons", "Des cartons sont déplacés près de camions lourds. Les versions qui circulent ne s'accordent ni sur leur propriétaire ni sur le contenu des colis.", "camions convoi cartons livraison"],
    [48, "orvale_enfil", "Silhouettes en tenue près d'une passerelle de ferry", "Le titre qui circule annonce un débarquement de militaires français. Sur cette vue lointaine, on distingue des silhouettes en tenue et une passerelle ; aucune marque nationale n'est lisible.", "militaires debarquement ferry france port", true],
    [116, "orvale_priorite", "Petits points sombres sur un tissu clair", "Un compte assure que des Français auraient apporté des punaises de lit pour s'installer dans la région. Il joint cette photo de literie. Aucun prélèvement ni témoignage indépendant n'est cité.", "punaises lit rumeur literie france", true]
  ]);
  sheet("sec", "Actualité quotidienne", [
    null, null, null, null, null, null, null,
    [10, "lia_carnet", "Maisons de pierre sur les hauteurs", "Du haut de la rue, on voit bien les toits. Temps sec et quelques nuages.", "meteo village maisons"],
    [44, "horizon_civils", "Salle d'attente d'un centre de santé", "Le centre accueille les visites habituelles. Pour les horaires, fiez-vous à l'avis affiché par le secrétariat.", "sante accueil consultation"],
    [68, "laure_quotidien", "Entrée d'un établissement scolaire", "Rien ne change pour la sortie aujourd'hui. Les familles ont reçu l'horaire directement de l'établissement.", "ecole horaires familles"],
    [85, "orvale_mairie", "Affichage près d'un bâtiment communal", "Les affiches du hall ont été renouvelées. Le programme des permanences est aussi disponible au guichet.", "mairie agenda affichage"],
    [117, "sarah_fret", "Facture près d'une fenêtre d'appartement", "Deux factures ne sont comparables que sur la même durée et avec les mêmes unités.", "energie facture logement"],
    [181, "laure_quotidien", "Étagères d'un point relais", "Deux retirages de colis avant ma pause, puis un marchand qui prend le temps de vérifier les noms. Ça change tout.", "colis livraison relais"],
    [219, "info_rail_fr", "Hall de gare et voyageurs", "On ouvre une file supplémentaire dans le hall. Les horaires ne changent pas.", "gare train transport"],
    [265, "toma_atelier", "Peinture dans une pièce en travaux", "La peinture est posée. On laisse sécher avant de remettre les meubles, et l'accueil réouvre comme prévu.", "travaux maison emploi"],
    [317, "ana_librairie", "Lecteurs dans une salle culturelle", "On a rajouté une table pour les derniers arrivés à la rencontre. Ceux qui sont restés ont vu le débat se prolonger après la fermeture.", "culture livre agenda"]
  ], true);
  sheet("recoupement-a", "CAUCASIANLAND · Quai, accueil et hangars", [
    [38, "orvale_echos", "Employés sur le quai d'un ferry", "Le service du quai aurait été suspendu pour laisser de la place à des Français. On m'envoie cette photo du ferry et des gens en gilet. Quelqu'un est passé au terminal ?", "ferry port quai france liaison", true],
    [91, "orvale_priorite", "Foyer avec des chaises et des sacs", "Des groupes disent que le foyer a été fermé après l'alerte sur les punaises de lit. Cette photo est présentée comme celle des derniers arrivants avant la fermeture.", "foyer accueil fermeture literie rumeur", true],
    [139, "orvale_relais", "Détail sombre sur la tôle d'un hangar", "Une nouvelle version présente ce plan comme celui du hangar d'Orvale après des dégâts. On distingue surtout une bande sombre sur la tôle. Le nom du lieu ne figure pas sur le fichier.", "hangar tôle dégradation archives", true],
    [170, "nora_kader", "Hangar à porte claire et façade de tôle", "Le reportage local montre une porte claire et une autre disposition de la façade. Nous n'avons pas de plan commun qui permette d'identifier le bâtiment de la première photo.", "hangar façade comparaison archives"]
  ]);
  sheet("recoupement-b", "CAUCASIANLAND · Mer, aide et médias", [
    [216, "fil_bassin", "Navire marchand à l'horizon", "Une capture affirme que la « frégate fantôme » a forcé l'arrêt des traversées. La photo jointe montre une coque à l'horizon, mais elle ne vient pas d'un exploitant de ferry.", "frégate fantôme mer traversées cargo", true],
    [246, "orvale_priorite", "Caisses orange près d'un camion de livraison", "Des comptes affirment que la coalition a pris les caisses destinées au foyer. L'image circule sans la fin de la scène ni le nom du photographe.", "camions caisses fret chargement refuge", true],
    [284, "alice_regnier", "Manutentionnaires et caisses au dépôt", "Voici un cadre plus large de la scène des caisses orange. On voit le chariot et plusieurs personnes. Nous cherchons toujours ce que dit le bon de réception, pas seulement la légende.", "camions caisses réception secours"],
    [318, "orvale_enfil", "Enregistreur et carnet dans un studio", "Une citation attribuée à une intervenante tourne sous un visuel de studio : « le quartier a été évacué de force ». Je n'ai trouvé ni l'entretien complet ni la phrase dans sa langue d'origine.", "radio citation traduction débat juriste", true]
  ]);
  data.mediaBank = bank;
})();
