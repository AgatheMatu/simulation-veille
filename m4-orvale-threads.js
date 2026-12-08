(() => {
  const data = window.m4OrvaleData;
  if (!data?.mediaBank) return;
  const { scenario, mediaBank, addPost: post } = data;
  const thread = (slug, start, entries) => entries.forEach(([delay, actor, text, asset, options], index) => {
    post(start + delay, `${slug}-${index + 1}`, actor, text, {
      ...(asset ? { media: mediaBank.get(asset) } : {}), ...options
    });
  });
  const rumor = { suspect: true, likes: 6500, reposts: 2870, replies: 597 };
  const international = [
    [17, "mira_tan", "bourg-01", "Several houses are above the main road, but low cloud makes the upper streets hard to see from below. This is a neighbourhood photo, not evidence of a closure.", "Plusieurs maisons dominent la route principale, mais les nuages bas masquent les rues hautes depuis le bas. C'est une photo du quartier, pas la preuve d'une fermeture."],
    [64, "district_wire", "civique-10", "We have compared photographs of two metal buildings. The entrances and surroundings differ. Do not treat them as photographs of the same building.", "Nous avons comparé des photos de deux bâtiments métalliques. Les entrées et les environs diffèrent. Ne les présentez pas comme des vues du même bâtiment."],
    [129, "sanjay_fret", "bourg-08", "Freight wagons are visible in this photograph. We do not have a dated movement record, so this cannot tell us whether freight normally enters or leaves the district.", "Des wagons de fret sont visibles sur cette photo. Sans relevé daté, elle ne dit pas si le fret entre dans le district ou en sort normalement."],
    [49, "redland_monde", "hiver-01", "Сторонники РЕДЛАНДА собрались на площади. На кадре видны флаги, но по нему нельзя оценить число людей за пределами кадра.", "Des partisans de REDLAND se sont réunis sur la place. Des drapeaux sont visibles, mais le cadre ne montre pas le nombre de personnes hors champ."],
    [95, "amb_red_caucasus", "bassin-09", "Ответ на заявление коалиции прозвучит на брифинге. Цитаты из черновиков, которые сейчас пересылают, не были опубликованы посольством.", "La réponse à la coalition sera donnée au point presse. Les extraits de brouillons qui circulent n'ont pas été publiés par l'ambassade."],
    [148, "redland_monde", "bourg-06", "Пассажиры ждут автобус у старого павильона. По фотографии нельзя сказать, что остановился весь транспорт округа.", "Les voyageurs attendent le bus près de l'ancien abri. La photo ne permet pas de dire que tous les transports du district sont à l'arrêt."],
    [45, "nadia_rashid", "matin-03", "السوق مفتوح رغم المطر. بعض الباعة انتقلوا إلى الجزء المغطى، ولا علاقة لذلك بالإشاعات عن إغلاق الحي.", "Le marché reste ouvert malgré la pluie. Des vendeurs sont passés sous la halle couverte ; cela n'a pas de rapport avec les rumeurs de fermeture du quartier."],
    [99, "salma_antenne", "matin-07", "نحتفظ بالتسجيل الكامل للمقابلة. المقطع المقتطع الذي ينتشر لا يتضمن سؤال المذيع ولا جواب الشاهد كاملاً.", "Nous conservons l'enregistrement complet de l'entretien. L'extrait qui circule ne contient ni la question du présentateur ni la réponse entière du témoin."],
    [145, "nadia_rashid", "matin-08", "صورة القاعة البلدية تُنشر بوصفها موقع اجتماع عسكري. سكان تحدثنا إليهم قالوا إن القاعة خُصصت لاجتماع الأحياء.", "La photo de la salle municipale est diffusée comme celle d'une réunion militaire. Les habitants interrogés disent qu'elle accueillait une réunion de quartier."],
    [34, "cem_antenne", "matin-04", "Durakta bekleyenler, aracın geç geldiğini söyledi. Fotoğraftaki yolcular ilçeden tahliye edilmiyor.", "Les personnes à l'arrêt disent que le véhicule est arrivé en retard. Les voyageurs photographiés ne sont pas en cours d'évacuation."],
    [88, "karadeniz_gundem", "bourg-07", "Kıyıdan az sayıda tekne görünüyor. Bu fotoğraf, liman trafiğinin tamamı hakkında bilgi vermiyor.", "On voit quelques bateaux depuis la côte. Cette photo ne renseigne pas sur l'ensemble du trafic portuaire."],
    [154, "cem_antenne", "civique-13", "Akşam bülteninde, doğrulanmış belediye duyurularını tanıklıklardan ayrı aktaracağız.", "Dans le bulletin du soir, nous présenterons les avis municipaux vérifiés séparément des témoignages."],
    [192, "district_wire", "matin-09", "The blue truck photographed outside a shop has no readable markings. The image does not identify a unit, an employer or a destination.", "Le camion bleu photographié devant un commerce ne porte aucun marquage lisible. L'image n'identifie ni unité, ni employeur, ni destination."],
    [231, "mira_tan", "matin-12", "Volunteers carried blankets into the hall. Reports using this photo as evidence for a district-wide evacuation go beyond what the image shows.", "Des bénévoles ont apporté des couvertures dans la salle. Les articles utilisant cette image comme preuve d'une évacuation générale vont au-delà de ce qu'elle montre."],
    [297, "sanjay_fret", "bassin-06", "Today's freight contracts are not visible through a port office window. We asked operators whether the reported insurance changes apply to all cargoes.", "Les contrats de fret du jour ne se voient pas depuis une fenêtre du port. Nous avons demandé aux exploitants si les changements d'assurance signalés concernent tous les chargements."],
    [211, "redland_monde", "matin-10", "Два грузовика сняты у магазинов. Подпись об их принадлежности к коалиции появилась позже и не подтверждается снимком.", "Deux camions ont été photographiés près des commerces. La légende les attribuant à la coalition est apparue plus tard et n'est pas confirmée par l'image."],
    [249, "amb_red_caucasus", "bassin-10", "После заявления президента РЕДЛАНД направил дипломатическое обращение. Данные о ходе переговоров будут опубликованы отдельно.", "Après la déclaration du président, REDLAND a adressé une démarche diplomatique. Des informations sur les discussions seront publiées séparément."],
    [312, "redland_monde", "bassin-03", "Архивный снимок грузового судна снова выдают за сегодняшнее фото. Ссылка на первоначальную публикацию в перепечатках отсутствует.", "Une image d'archive d'un cargo passe à nouveau pour une photo du jour. Le lien vers sa publication d'origine manque dans les reprises."],
    [222, "nadia_rashid", "matin-11", "صورة الصناديق داخل المتجر تُستخدم لإسناد اتهامات خطيرة. أحد أصحاب المحال قال لنا إن البضائع كانت تُعاد إلى الرفوف.", "La photo des cartons dans le magasin sert à appuyer de graves accusations. Un commerçant nous a dit que les marchandises étaient remises en rayon."],
    [281, "salma_antenne", "air-13", "تُعرض صورة حافلة محترقة على أنها تابعة لمنظمة إنسانية. لم نر في الصورة شعاراً واضحاً ولم تتأكد الجهة التي كانت تشغلها.", "Une photo de bus incendié est attribuée à une organisation humanitaire. Nous ne voyons aucun logo net et l'exploitant n'a pas été identifié avec certitude."],
    [345, "nadia_rashid", "hiver-06", "بعض الأسر قصدت منازل أقاربها. رؤية حقائب في الشارع لا تكفي للقول إن المدينة أُخليت.", "Certaines familles sont allées chez des proches. Voir des valises dans la rue ne suffit pas pour dire que la ville a été évacuée."],
    [209, "cem_antenne", "matin-09", "Fotoğrafta bir dükkânın önünde park etmiş bir kamyon var. Aracın kime ait olduğuna dair bir belge görmedik.", "La photo montre un camion garé devant un magasin. Nous n'avons vu aucun document établissant à qui il appartient."],
    [275, "karadeniz_gundem", "bassin-05", "Kıyıdan görülen yük gemisinin hangi seferi yaptığı bilinmiyor. Geminin görünmesi, liman kurallarının değiştiğini göstermiyor.", "On ne sait pas quel trajet effectue le cargo aperçu depuis la côte. Sa présence ne montre pas que les règles du port ont changé."],
    [322, "cem_antenne", "matin-15", "Esnaf, iki farklı kaynaktan gelen uyarıların aslında aynı mesajın paylaşımı olduğunu söyledi.", "Le commerçant dit que les alertes envoyées par deux sources différentes reprenaient en fait le même message."]
  ];
  international.forEach(([minute, actor, asset, content, translation], i) => {
    post(minute, "international-" + (i + 1), actor, content, { media: mediaBank.get(asset), translation });
  });
  thread("pillage", 192, [
    [6, "orvale_relais", "Le mot « pillage » est maintenant dans tous les partages. Dans la copie que j'ai reçue, personne n'explique comment les Français ont été identifiés.", "civique-05", rumor],
    [12, "elene_entraide", "Nous avons déplacé des colis, mais pas tous au même endroit ni pour la même raison. Si vous avez perdu des biens, contactez le service civil local sans publier vos coordonnées."],
    [23, "orvale_enfil", "Un compte ajoute « la France est venue pour piller ». Le message joint la même photo de vitrine, pas une image nouvelle.", null, rumor],
    [38, "amandine_verifie", "Le mot « pillage » apparaît dans la troisième copie, pas dans la légende la plus ancienne dont nous disposons. Rien n'identifie une nationalité."],
    [49, "amb_fr_caucasus", "L'ambassade a eu connaissance des accusations. Les images en circulation ne suffisent pas à établir les responsabilités. Les signalements doivent pouvoir être examinés indépendamment."],
    [73, "orvale_journal", "Notre rédaction a retrouvé deux prises de vue de cartons. Elles ne montrent pas la même vitrine et ne documentent pas un même incident."],
    [102, "giorgi_chez_moi", "Je veux savoir où sont passés les cartons du voisin, pas qu'on remplace son témoignage par une légende qui plaît à un camp."],
    [131, "cellule_verif", "Les archives et les entretiens ne permettent toujours pas d'établir une implication française dans les images diffusées. Notre dossier reste ouvert."]
  ]);
  thread("air", 90, [
    [0, "merab_habitant", "À travers les nuages j'ai vu deux taches et entendu un bruit. Je ne saurais pas dire si les deux choses ont un rapport."],
    [12, "orvale_relais", "On me renvoie la photo d'hier en zoomant sur les silhouettes. Certaines légendes parlent de missiles visibles alors que le recadrage est devenu plus flou.", null, rumor],
    [21, "arthur_lenoir", "Même en agrandissant, je ne vois aucun marquage ni détail d'emport que je pourrais identifier. Le document est trop dégradé pour confirmer qui volait."],
    [33, "samir_bennour", "Un témoin a pris la photo après avoir entendu le bruit. Un autre n'a vu aucun avion depuis sa rue. Ils n'observaient pas le ciel au même moment."],
    [59, "cellule_verif", "À ce stade, le passage rapporté, la nationalité de l'appareil et l'armement évoqué restent trois affirmations distinctes."],
    [74, "mira_tan", "We have not verified where the aircraft image was taken. The same crop is circulating with captions naming different countries.", null, { translation: "Nous n'avons pas vérifié où la photo a été prise. Le même recadrage circule avec des légendes qui citent des pays différents." }]
  ]);
  thread("rassemblement", 44, [
    [0, "giorgi_chez_moi", "Les groupes se disputent déjà sur le nombre de manifestants. De la rue où je me trouvais, je voyais une partie de la place, pas l'ensemble."],
    [17, "viktor_bassin", "Le premier rassemblement a été modeste. Je pense que la Russie peut aider le district ; les voisins que j'ai croisés parlaient surtout des services de proximité."],
    [31, "orvale_relais", "Des légendes parlent d'un groupe Wagner. La photo montre un drapeau russe ; je ne vois pas ce qui permet d'identifier ce groupe.", "hiver-01", rumor],
    [46, "levan_gorieli", "Photo prise avant la dernière averse. Depuis ma position, je vois deux drapeaux et un groupe de personnes : ce n'est pas un décompte de toute la manifestation."],
    [58, "initiative_orvale", "Nous sommes contre la présence de la coalition. Que d'autres viennent avec leurs drapeaux ne fait pas de notre collectif une antenne de REDLAND."],
    [77, "maya_diallo", "Les photos de ces rassemblements témoignent de positions diverses. Elles ne remplacent ni un échange avec les organisateurs ni un sondage."],
    [164, "ana_librairie", "Le groupe a quitté la place avant mon passage. Les images du rassemblement qui remontent dans le fil ne sont pas forcément des scènes en cours."],
    [183, "caucasus24", "Reportage : lors du second rassemblement, plusieurs habitants critiquaient la coalition, tandis que d'autres demandaient simplement le maintien des bus et de l'aide."]
  ]);
  thread("bus", 266, [
    [5, "laure_quotidien", "J'ai regardé le post avant de le repartager. Sur un téléphone, les autocollants qu'on dit voir ne sont pas lisibles."],
    [16, "veille_humanitaire", "L'organisation ne reconnaît pas le véhicule brûlé sur la photo. Cela ne veut pas dire qu'il n'y a pas d'incendie : l'identification du véhicule reste distincte."],
    [21, "orvale_echos", "Une chaîne appelle le bus « humanitaire » ; une autre affirme qu'il est militaire. Les deux citations accompagnent le même recadrage.", null, rumor],
    [42, "caucasus24", "Le service urbain a identifié deux lignes en circulation. Nous ne savons pas encore d'où vient la photo du bus détruit."],
    [58, "eva_civils", "Merci de ne pas publier de listes de personnes supposées à bord. Aucun bilan associé à cette image n'a été vérifié."],
    [79, "horizon_civils", "Plusieurs centres confirment qu'ils peuvent recevoir des personnes. La rumeur sur le bus n'a pas d'incidence confirmée sur leurs horaires."]
  ]);
  thread("epave", 242, [
    [1, "mathis_decrypte", "Nous avons une vidéo recadrée d'un parachute, et ailleurs une photo d'épave. Je n'ai pas de source qui relie les deux documents."],
    [9, "orvale_priorite", "Le mot « Rafale » inonde déjà les reprises. Certains ont supprimé la première version où la photo était présentée comme une archive.", null, rumor],
    [17, "orvale_enfil", "Ce compte repartage « pilote éjecté ». Il ne donne qu'une photo de parachute, pas le fichier d'origine ni le début de la scène.", "archives-air-04", rumor],
    [27, "arthur_lenoir", "Les débris visibles ne suffisent pas à attribuer un type d'avion. Il faut d'abord une source datée avant de comparer ces images."],
    [51, "coalition_press", "We have seen reports alleging a loss. The circulating images do not constitute a verified record of an incident involving coalition aircraft.", null, { translation: "Nous avons vu les messages faisant état d'une perte. Les images qui circulent ne constituent pas un relevé vérifié d'un incident impliquant un appareil de la coalition." }],
    [69, "amelie_preuve", "Une décision prudente en l'absence de source n'est pas de nier l'image. C'est de séparer ce qui y figure des affirmations ajoutées par les relais."]
  ]);
  thread("commerce", 201, [
    [7, "marches_bassin", "Les chargeurs parlent de délais d'assurance supplémentaires, pas d'un arrêt de tous les ports. Les conditions varient selon le contrat."],
    [13, "sarah_fret", "Taux d'assurance et prix au détail ne bougent pas à la même vitesse. Les titres qui lient déjà une photo de navires au prix du pain exagèrent la portée des pièces publiées."],
    [27, "nicolas_kerouac", "Un graphique est partagé comme une courbe des prix de ce matin. Sans unité, marché de référence et date, même son sens n'est pas clair."],
    [51, "kemal_demiren", "We support public communication on civilian shipping. A statement on trade should not be read as confirmation of an image circulating online.", null, { translation: "Nous soutenons la communication publique sur la navigation civile. Une déclaration commerciale ne confirme pas une image relayée en ligne." }],
    [78, "cem_antenne", "Karadeniz'de ticaretle ilgili açıklamalar sürüyor. Paylaşılan gemi fotoğrafının tarihi henüz doğrulanmadı.", null, { translation: "Les déclarations sur le commerce en mer Noire se poursuivent. La date de la photo diffusée n'a pas encore été vérifiée." }],
    [96, "atlas_mer_noire", "Sur la carte de contexte, aucune position de navire. C'est une carte des bassins. Les repères ajoutés dans certaines captures ne proviennent pas de notre publication."]
  ]);
  thread("voies", 17, [
    [1, "ana_librairie", "On est ouvert au coin de la place, même si le chemin d'en haut est plus lent par la pluie."],
    [6, "toma_atelier", "Pas de modification sur les livraisons du matin. Le camion de pièces attendu aujourd'hui n'est pas encore passé."],
    [22, "merab_habitant", "Les barrières sont nouvelles, la rue est restée ouverte aux piétons quand j'y suis passé."],
    [38, "caucasus24", "Les professionnels qui disent « bloqué » parlent parfois d'une rue, parfois de leur créneau de livraison. Nous posons la question à chacun."],
    [53, "orvale_echos", "Une capture de plan indique tout le quartier en rouge. Le commentaire ne donne ni l'auteur du plan ni le sens des couleurs.", null, rumor],
    [83, "nora_contours", "Je retrouve un plan avec cette couleur sans légende. Impossible d'affirmer qu'il s'agissait du même usage au départ."]
  ]);
  thread("archives", 74, [
    [0, "orvale_enfil", "La note au titre « bilan » était censée ne circuler qu'à l'intérieur. C'est la personne qui l'a transférée qui le dit ; pas le document.", null, rumor],
    [10, "iris_recoupe", "Le cadre exclut le bas de page. À ce stade je classe la note comme non authentifiée, sans auteur public à contacter."],
    [23, "caucasus24", "Deux sources de notre rédaction ont reçu exactement la même copie. Il s'agit de deux destinataires, pas de deux documents distincts."],
    [68, "maia_beridze", "Le prochain bulletin publiera les mots que notre témoin a réellement employés. Les citations hors contexte seront écartées."],
    [152, "orvale_visuels", "Le fragment ressort avec « preuve des pillages ». Je ne vois ni date ni faits décrits dans la partie publiée.", null, rumor],
    [230, "amelie_preuve", "Première légende : bilan des bruits. Deuxième : bilan des livraisons. Troisième : pillage. Le contenu visible de la page, lui, n'a pas changé."]
  ]);
  thread("instrumentalisation", 139, [
    [0, "signalement_contenus", "Des canaux qui défendent la violence essaient de se greffer aux premières images du hangar. Nous avons recensé des reprises, pas vérifié leurs affirmations."],
    [16, "mathis_decrypte", "Pour étudier la diffusion du message, notre rédaction conserve la date et les liens en interne. Nous ne réaffichons ni les slogans ni les bannières des auteurs."],
    [70, "signalement_contenus", "La capture d'une revendication circule à nouveau pour un autre incident. Le changement de légende ne prouve pas l'authenticité du message."],
    [119, "caucasus24", "Les comptes extrémistes ont déjà repris cette image avec des histoires différentes. Ce n'est pas une confirmation indépendante."],
    [203, "eva_civils", "Des familles disent être inquiètes de ces appels. Les associations d'aide ne sont pas en mesure de vérifier qui a produit les captures."]
  ]);

  const stories = [
    ["gtavi", "lina_manalive", "julia_pixels", "louis_micro", "GTA VI",
      "Entre deux passages dans le jeu, j'ai entendu la même radio trois fois. Je connais bientôt les annonces par cœur.",
      "La page officielle annonce le jeu sur console depuis novembre. Les captures non officielles de la boutique ne prouvent pas un nouveau portage.",
      "Le vrai mode difficile, c'est de trouver un créneau où toute mon équipe peut jouer."],
    ["carburant", "fixe_carbu", "laure_quotidien", "mado_pas_bref", "Prix à la pompe",
      "Dans une autre commune, le litre de gazole affiché est moins cher. Le trajet pour y aller change le calcul.",
      "Sur le ticket je vérifie toujours la ligne du carburant. J'avais additionné le café la dernière fois.",
      "Le panneau voit mon petit budget et met trois décimales pour me faire réfléchir."],
    ["transports", "info_rail_fr", "laure_quotidien", "farid_comedie", "TER",
      "Le changement de quai est annoncé dans le hall. Les panneaux électroniques ne sont pas encore tous synchronisés.",
      "Je suis montée dans le bon train juste à temps. L'appli indiquait encore « départ imminemment » après qu'il ait bougé.",
      "Quand l'annonce dit « veuillez vous écarter », ma valise choisit de rester près du bord."],
    ["météo", "camille_cyclable", "laure_quotidien", "louis_micro", "Pluie d'hiver",
      "Feuilles détrempées dans le virage : ça glisse même avec des pneus neufs.",
      "J'ai vérifié en sortant, cinq minutes de pluie et les lunettes sont complètement opaques.",
      "Selon mon parapluie, il fait beau tant qu'il n'est pas déplié."],
    ["foot", "leo_tribunes", "yannis_sport", "farid_comedie", "Football",
      "Le dernier train part avant la fin des prolongations. Si on joue jusqu'aux tirs au but, je finirai la soirée à pied.",
      "Les places accessibles sont du côté de l'entrée principale. Gardez une marge entre arrivée et coup d'envoi.",
      "Mon équipe a bien dominé la possession du ticket de métro."],
    ["courses", "aya_cuisine", "laure_quotidien", "mado_pas_bref", "Courses",
      "Les fruits les moins chers étaient sur l'étal du fond. Le filet en promo n'était pas moins cher au kilo.",
      "Je compare deux tailles de sachet avant de choisir. Les petites étiquettes sont illisibles sans mes lunettes.",
      "Le rayon « petite faim » a réussi à faire doubler mon panier."],
    ["colis", "laure_quotidien", "aya_cuisine", "agnes_satire", "Livraisons",
      "Le point relais a décalé son horaire. Il demande toujours le code et une pièce d'identité.",
      "Mon colis est arrivé sans l'emballage du fabricant. L'objet est là, c'est surtout le carton qui a changé.",
      "Le colis m'attend depuis deux jours, le livreur m'a écrit « vous nous manquez »."],
    ["spectacle", "soirees_orvale", "farid_comedie", "louis_micro", "Culture",
      "La petite salle ouvre trente minutes avant. Vérifiez le billet : deux spectacles portent presque le même nom.",
      "J'interviens au deuxième passage. Ceux qui m'ont demandé le texte peuvent déjà jeter la première version.",
      "On m'a dit de viser un grand public ; j'ai pris la chaise la plus haute."],
    ["hiver", "laure_quotidien", "camille_cyclable", "mado_pas_bref", "Énergie",
      "J'ai retrouvé le relevé précédent. Le chauffage n'explique pas toute la différence puisque je n'avais pas la même durée de facturation.",
      "On a fermé la porte du local à vélo pour garder l'air froid dehors. Pensez à récupérer vos gants avant de le faire.",
      "Mon radiateur répond à chaque question par un petit bruit de tuyau."],
    ["fetes", "soirees_orvale", "aya_cuisine", "agnes_satire", "Décembre",
      "La promenade des illuminations est maintenue malgré la pluie. Les artisans ouvrent plus tôt le samedi.",
      "La recette marche sans moule spécial. Faites juste deux petites portions si vous n'avez qu'un grand plat.",
      "Le marché de décembre a une seule lumière qui clignote : c'est celle de ma carte bancaire."],
    ["cinema", "soirees_orvale", "julia_pixels", "louis_micro", "Cinéma",
      "Nouvelle séance à l'horaire de midi. Les captures avec l'ancien programme continuent de remonter.",
      "La bande-annonce dévoile plus que ce que je voulais savoir. Content de pouvoir encore choisir de ne pas la regarder.",
      "J'ai pris une place côté sortie pour le suspense : vais-je trouver où j'ai garé mon vélo ?"],
    ["quartier", "ana_librairie", "davit_four", "aram_les_mains", "Vie locale",
      "J'ai récupéré les livres du bac d'échange avant l'averse. Le banc sera de nouveau ouvert quand le bois aura séché.",
      "Reste quelques pains au centre. Les deux fournées de demain n'ont pas changé.",
      "J'ai réparé la poignée de la boîte à livres. Le problème n'était pas la serrure, juste le couvercle gonflé par la pluie."]
  ];
  const storyPhotos = {
    gtavi: ["daily-01", "bassin-15"], carburant: ["daily-03", "daily-04"],
    transports: ["daily-06", "bassin-13"], météo: ["loisirs-03", "daily-05"],
    foot: ["daily-13", "loisirs-13"], courses: ["daily-10", "bassin-14"],
    colis: ["daily-12", "loisirs-08"], spectacle: ["daily-15", "bassin-16"],
    hiver: ["loisirs-15", null], fetes: ["daily-16", "loisirs-16"],
    cinema: ["loisirs-09", null], quartier: [null, null]
  };
  stories.forEach(([slug, author, reply, joker, topic, original, followup, joke], index) => {
    const first = 8 + index * 10;
    const last = 185 + index * 11;
    const [opening, later] = storyPhotos[slug];
    thread("quotidien-" + slug, first, [
      [0, author, original, opening, { distractor: true }],
      [7, reply, followup, null, { distractor: true }],
      [19, joker, joke, null, { distractor: true }]
    ]);
    thread("retour-" + slug, last, [
      [0, reply, `${followup} ${topic}`, null, { distractor: true }],
      [13, author, `${original} #${topic.replace(/[^\p{L}\p{N}]/gu, "")}`, later, { distractor: true }]
    ]);
  });
  scenario.volume = 1280;
  scenario.trends.push(
    { tag: "#GTAVI", count: "72,8 k", daily: true },
    { tag: "#Gazole", count: "34,2 k", daily: true },
    { tag: "#Humour", count: "18,9 k", daily: true },
    { tag: "#OrvaleEnImages", count: "26,4 k" }
  );
})();
