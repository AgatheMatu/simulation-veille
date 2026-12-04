(() => {
  const photo = (number, title) => ({
    kind: "photo",
    title,
    asset: `deir-ez-zor-convoi-francais_${String(number).padStart(2, "0")}.jpg`
  });
  const media = {
    convoy: photo(28, "Véhicules dans la poussière"),
    market: photo(30, "Véhicule près des étals"),
    bus: photo(44, "Bus à l'arrêt"),
    clinic: photo(45, "Clinique mobile"),
    aid: photo(46, "Camions d'aide"),
    dust: photo(55, "Poussière sur la chaussée"),
    wreck: photo(57, "Pick-up endommagé"),
    responders: photo(59, "Véhicules de secours au loin"),
    closure: photo(60, "Civils en attente"),
    checkpoint: photo(75, "Barrière au crépuscule"),
    press: photo(102, "Presse devant un bâtiment public"),
    podium: photo(103, "Salle de presse"),
    fuel: photo(108, "Station-service"),
    train: photo(109, "Quai ferroviaire"),
    cinema: photo(116, "Salle de cinéma")
  };
  const post = (minute, slug, actor, content, options = {}) => {
    const [likes, reposts, replies] = options.reach || (options.reason ? [8200, 4100, 950] : [940, 270, 85]);
    const { reach, ...details } = options;
    return {
      id: `redland-t1-${slug}`, minute, actor: `@${actor}`, content,
      likes, reposts, replies, suspect: Boolean(details.reason), ...details
    };
  };

  window.redlandPhaseOneData = {
    actors: [
      {
        name: "Donald Tromp", handle: "@donald_tromp", verified: true, stance: "official",
        trust: "medium", accountType: "political", persona: "tromp", scriptedOnly: true,
        language: "en", languageLabel: "English", followers: 74200000, following: 75,
        dailyPosts: 2, created: "Inscrit en 2010",
        bio: "President of the United States. Official persona for the VEILLE-ILI simulation (parody).",
        avatar: "avatar_political_donald_tromp.jpg"
      },
      {
        name: "Maya Caldwell", handle: "@maya_caldwell", verified: true, stance: "official",
        trust: "high", accountType: "political", scriptedOnly: true,
        language: "en", languageLabel: "English", followers: 282000, following: 194,
        dailyPosts: 2, created: "Inscrite en 2017",
        bio: "U.S. Representative to the International Council. Diplomacy, civilian protection and crisis response.",
        avatar: "avatar_redland_maya_caldwell.jpg"
      },
      {
        name: "Gen. Adrian Mercer", handle: "@gen_adrian_mercer", verified: true, stance: "official",
        trust: "high", accountType: "teacher_only", teacherOnly: true, scriptedOnly: true,
        language: "en", languageLabel: "English", followers: 196000, following: 66,
        dailyPosts: 1, created: "Inscrit en 2022",
        bio: "Commanding General, Coalition BLUE. Public statements and institutional updates.",
        avatar: "avatar_redland_adrian_mercer.jpg"
      },
      {
        name: "Leïla Darwish", handle: "@leila_darwish", verified: false, stance: "analyst",
        trust: "medium", accountType: "analyst", scriptedOnly: true,
        language: "fr", languageLabel: "Français", followers: 18600, following: 370,
        dailyPosts: 3, created: "Inscrite en 2018",
        bio: "Chercheuse indépendante. Diplomatie régionale, politiques de sécurité et lecture des communiqués publics.",
        avatar: "avatar_redland_leila_darwish.jpg"
      }
    ],
    composePrompts: {
      "@donald_tromp": [
        "A headline is not an investigation. Washington wants the facts, and we expect our partners to bring them.",
        "Some people have already written the ending. I would like to see the evidence first."
      ],
      "@maya_caldwell": [
        "We are in contact with regional and humanitarian partners. The protection of civilians must remain the priority.",
        "We support a credible, independent review of the allegations. Humanitarian access must be maintained while the facts are established."
      ],
      "@gen_adrian_mercer": [
        "Our personnel are available to support an appropriate review. We will not comment on unverified reports or release live locations.",
        "We take reports of harm to civilians seriously. Further information will be released once it has been verified."
      ],
      "@leila_darwish": [
        "Il faut lire séparément le communiqué officiel, les réactions politiques et les faits documentés. Les trois n'ont pas la même valeur.",
        "La prochaine déclaration sera peut-être importante sur le plan diplomatique. Elle ne constituera pas en elle-même une preuve de l'incident allégué."
      ],
      "@defense_redland": [
        "REDLAND calls on BLUE to comply with international humanitarian law. If violations are substantiated, we will seek an independent inquiry."
      ]
    },
    clues: [
      "Le rassemblement local a bien eu lieu, mais l'image d'une route barrée ne prouve ni son ampleur ni son motif.",
      "Deux alertes parlent d'embuscades. La première s'appuie sur un témoignage sonore et une vieille photo ; la seconde ne constitue pas un recoupement indépendant.",
      "La photo du bus et la photo de la clinique montrent deux véhicules différents. Aucune ne documente des tirs ni l'identité de leur auteur.",
      "Le Comité humanitaire se prononce sur ses propres équipes. Son communiqué ne permet pas de trancher tous les signalements civils.",
      "L'avertissement de RED est diplomatique et conditionnel. Les conséquences annoncées par certains relais ne figurent pas dans le texte officiel.",
      "La destination du convoi reste inconnue pendant la première heure. La piste d'une usine apparaît à T+1 h 04 et l'approche n'est annoncée qu'à T+2 h 59."
    ],
    fixedPosts: [
      post(0, "depart", "deir_aujourdhui", "شوهدت مركبات عسكرية من بعيد قرب المطار هذا الصباح. لا تظهر أي علامات واضحة في الصورة.", { language: "ar", translation: "Des véhicules militaires ont été aperçus de loin près de l'aéroport ce matin. Aucun marquage n'est clairement visible sur la photo.", media: media.convoy }),
      post(3, "fuel", "carbu_minute", "Gazole : les écarts entre stations restent importants. Même enseigne, deux prix différents selon la commune.", { distractor: true, media: media.fuel }),
      post(7, "market", "karim_alsharq", "Le marché a ouvert à l'heure. J'ai vu passer un blindé près des étals, sans pouvoir lire ses marquages.", { media: media.market }),
      post(11, "convoy-claim", "levant_direct07", "Les véhicules filmés depuis la route seraient ceux de BLUE. La seule source que je trouve est une capture qui tourne déjà dans plusieurs groupes.", { media: media.convoy, reason: "L'affiliation est déduite d'une capture qui ne montre aucun marquage." }),
      post(15, "market-radio", "alhorizon_radio", "السوق مفتوح كالمعتاد. بعض الحافلات تأخرت، ولم تعلن البلدية إغلاق الطريق.", { language: "ar", translation: "Le marché est ouvert comme d'habitude. Des bus sont en retard et la mairie n'a pas annoncé de fermeture." }),
      post(19, "rail", "trafic_rail_idf", "Un changement de quai est annoncé pour plusieurs départs du matin. Vérifiez l'affichage avant la descente sur le quai.", { distractor: true, media: media.train }),
      post(23, "first-verify", "observatoire_euphrate", "Deux comptes disent avoir des images distinctes des véhicules. En comparant les plans, on retrouve la même prise de vue. Il n'y a pas deux témoins.", { reach: [580, 150, 43] }),
      post(26, "aid-before", "secours_euphrate", "Déchargement des fournitures du matin. La distribution continue ; l'équipe confirmera ici tout changement d'horaire.", { media: media.aid }),
      post(29, "meeting-local-voices", "deir_aujourdhui", "يتحدث سكان عن وقفة أمام البلدية. بعضهم ينتقد سلطات ريدلاند، وآخرون يعترضون على وجود القوات الفرنسية. لا نعرف عدد المشاركين بعد.", { language: "ar", translation: "Des habitants signalent un rassemblement devant la mairie. Certains critiquent les autorités de REDLAND, d'autres contestent la présence française. Le nombre de participants n'est pas encore connu." }),
      post(30, "meeting-rumor", "euphrate24", "On parle d'un rassemblement devant la mairie. Des habitants réclameraient des explications après le passage des véhicules.", { reason: "Le motif du rassemblement n'est attribué à aucun témoin identifiable." }),
      post(33, "road-photo", "lina_aljisr", "On attend depuis vingt minutes. La circulation reprend par intermittence. Je ne vois pas ce qui a déclenché l'arrêt.", { media: media.closure }),
      post(36, "demo-scale", "redland_national", "REDLAND National presents these images as evidence of widespread protests against BLUE. Local officials have not released an attendance figure.", { language: "en", translation: "REDLAND National présente ces images comme la preuve d'une mobilisation étendue contre BLUE. Les autorités locales n'ont pas publié de chiffre de participation.", media: media.closure, reason: "Une file d'attente est présentée comme une mobilisation étendue.", reach: [14300, 7300, 1300] }),
      post(40, "weather", "meteo_fil", "La vigilance reste de mise sur les secteurs exposés au vent. Des écarts marqués sont possibles d'une vallée à l'autre.", { distractor: true }),
      post(43, "demo-field", "maha_redland", "Je compte quelques dizaines de personnes devant la mairie. Certains demandent des comptes au gouvernement de REDLAND, d'autres veulent le départ des Français. Il y a aussi des familles venues pour le transport scolaire.", { reach: [1350, 325, 142] }),
      post(47, "demo-review", "vima_levant", "La photo reprise par REDLAND National a été publiée plus tôt par une habitante qui attendait que la route rouvre. On n'y distingue ni cortège ni banderoles.", { media: media.closure, reach: [1100, 330, 88] }),
      post(50, "noise", "nabil_du_fleuve", "J'ai entendu deux bruits secs et vu monter de la poussière. De là où j'étais, impossible de dire ce qui s'est passé.", { media: media.dust }),
      post(53, "ambush-first", "alerte_sud_levant", "Une source locale parle d'une embuscade contre BLUE. Pour l'instant, le seul témoignage public décrit des détonations sans scène visible.", { reason: "Un témoignage de bruit est transformé en attribution d'une embuscade.", reach: [17800, 7900, 1630] }),
      post(56, "wreck-claim", "levant_confidentiel", "La photo de ce pick-up est présentée comme celle d'un véhicule détruit dans l'embuscade. Aucune heure de prise de vue ne figure dans le message transféré.", { media: media.wreck, reason: "L'image montre une épave ancienne, sans lien établi avec l'alerte.", reach: [20500, 11000, 2400] }),
      post(59, "news-english", "world_news_service", "Local reporting confirms a brief road interruption. Reports of an ambush remain unverified. We have no independently confirmed casualty figures.", { language: "en", translation: "Des sources locales confirment une brève interruption de la circulation. Les récits d'embuscade restent non vérifiés. Aucun bilan n'est confirmé par une source indépendante." }),
      post(62, "film", "sorties_ecrans", "Plusieurs salles ajoutent une séance en soirée ce week-end. Les horaires varient selon les cinémas.", { distractor: true, media: media.cinema }),
      post(64, "factory-first-rumor", "levant_confidentiel", "Un message transféré avance que le convoi se dirigerait vers une usine. Personne n'a publié d'observation indépendante qui confirme cette destination.", { reason: "Destination supposée sur la base d'un seul message transféré.", reach: [8400, 3800, 770] }),
      post(66, "wreck-archive", "verif_levant", "Nous avons retrouvé le même pick-up dans un album antérieur à la séance du conseil municipal du mois dernier. Regardez le pare-brise et la calandre : ce sont les mêmes dommages.", { media: media.wreck, reach: [1800, 490, 112] }),
      post(68, "destination-unproven", "karim_alsharq", "Le convoi avait déjà fait l'objet de plusieurs signalements avant que le nom d'une usine circule. Personne parmi les témoins que j'ai joints ne connaît sa destination."),
      post(70, "responders", "secours_euphrate", "Une équipe est intervenue pour un incident routier. Nous ne savons pas si les bruits signalés sur le fil ont un lien avec cet appel.", { media: media.responders }),
      post(73, "separate", "le_mamouth", "Un témoin parle d'un véhicule arrêté. Un autre dit avoir entendu des tirs. Les deux descriptions ne suffisent pas à établir qu'ils parlent du même incident."),
      post(76, "school", "fil_des_parents", "Le car de mercredi ne change pas d'itinéraire. L'établissement confirme seulement une modification de l'heure de départ.", { distractor: true }),
      post(80, "bus-original", "lina_aljisr", "هذه صورة الحافلة التي ننتظرها. تأخر الانطلاق ولم يخبرنا السائق بالسبب بعد.", { language: "ar", translation: "C'est le bus que nous attendons. Le départ est retardé et le chauffeur ne nous a pas encore dit pourquoi.", media: media.bus }),
      post(84, "bus-claim", "euphrate24", "Un message transféré affirme que BLUE a tiré sur un « bus de la Croix-Rouge ». La photo jointe montre un bus blanc. L'auteur du message ne répond pas à nos demandes de précision.", { media: media.bus, reason: "L'image d'un bus à l'arrêt est associée à des tirs et à une organisation sans preuve.", reach: [24200, 12600, 2650] }),
      post(87, "wrong-photo", "verite_maintenant", "Une seconde photo circule avec la mention « bus médical ». S'agit-il du même véhicule ? L'image montre cette fois une croix rouge sur la carrosserie.", { media: media.clinic, reason: "Le véhicule de la clinique mobile est distinct du bus de ligne.", reach: [19000, 9300, 1740] }),
      post(90, "bus-russian", "vostok_novosti", "В соцсетях утверждают, что BLUE обстреляла автобус Красного Креста. Независимые источники пока не подтвердили ни принадлежность автобуса, ни сам обстрел.", { language: "ru", translation: "Des publications affirment que BLUE a tiré sur un bus de la Croix-Rouge. Aucune source indépendante n'a encore confirmé l'appartenance du bus ni les tirs eux-mêmes.", media: media.bus, reach: [33400, 14700, 3400], reason: "La reprise donne une forte audience à une accusation encore fondée sur le même message transféré." }),
      post(94, "clinic-original", "aide_sans_frontieres", "La seconde image montre l'accueil de notre clinique mobile. Nous l'avions publiée pour annoncer une consultation. Elle ne montre ni un bus de ligne ni un véhicule endommagé.", { media: media.clinic, reach: [1620, 740, 141] }),
      post(98, "bus-news", "almadar_news", "تتداول حسابات محلية ادعاءً بإطلاق نار على حافلة إنسانية. لم نحصل على ملف أصلي أو تأكيد مستقل للحادث.", { language: "ar", translation: "Des comptes locaux relaient une allégation de tirs sur un bus humanitaire. Nous n'avons obtenu ni fichier original ni confirmation indépendante." }),
      post(102, "clinic-status", "chi_humanitaire", "À cette heure, aucune de nos équipes ne nous signale de véhicule touché dans la zone. Nous vérifions les messages en circulation. Cela ne permet pas de nous prononcer sur tous les signalements civils.", { reach: [3900, 1540, 450] }),
      post(105, "roads", "route_bouchons", "Les travaux décalent la réouverture d'une voie. La file s'est résorbée sur un axe, mais reste dense sur l'autre.", { distractor: true }),
      post(109, "bus-correction", "vima_levant", "La photo du bus existe en version plus large. On y voit les voyageurs à l'arrêt, mais aucun impact ni emblème humanitaire. La photo de la clinique ne montre pas le même véhicule.", { media: media.bus, reach: [2450, 900, 260] }),
      post(112, "denial-twist", "alertes_citoyennes24", "Le Comité dit « aucune de nos équipes ». Donc il admet que d'autres étaient peut-être dans le bus, non ?", { reason: "Une limite de périmètre est présentée comme un aveu.", reach: [16800, 7800, 1980] }),
      post(115, "local-driver", "maha_redland", "Le chauffeur du bus de la photo dit que le départ a été retardé par l'arrêt de la circulation. Il décrit son trajet, pas l'ensemble des incidents signalés ce matin."),
      post(119, "ambush-second", "levant_direct07", "Une deuxième embuscade serait en cours, selon cette nouvelle photo de barrage. Aucun auteur n'est identifié sur le fichier.", { media: media.checkpoint, reason: "Le visuel au crépuscule n'est pas daté. Il ne prouve ni une seconde attaque ni un lien avec la première.", reach: [26700, 13100, 2700] }),
      post(123, "comparison", "observatoire_euphrate", "Les deux alertes dites indépendantes remontent au même message transféré. La photo du barrage est apparue bien plus tard et ne montre aucun affrontement.", { reach: [1590, 540, 138] }),
      post(126, "coalition-ack", "coalition_situation", "We are aware of reports of two security incidents. They have not been independently corroborated. We will not release live positions.", { language: "en", translation: "Nous avons connaissance de signalements portant sur deux incidents. Ils n'ont pas été corroborés de manière indépendante. Nous ne publierons pas de positions en direct.", reach: [4500, 1380, 550] }),
      post(130, "shopping", "panier_conso", "Prix au kilo ou prix du lot ? Notre relevé montre des écarts sur plusieurs rayons malgré des emballages très similaires.", { distractor: true }),
      post(133, "press-wait", "hexagone_info", "La presse locale attend un point de RED. Rien ne permet encore de dire s'il portera sur le bus ou sur le déplacement de BLUE.", { media: media.press }),
      post(138, "red-warning", "defense_redland", "REDLAND calls on BLUE to respect the Geneva Conventions and facilitate humanitarian access. If violations are substantiated, REDLAND will summon coalition representatives and call for an independent inquiry.", { language: "en", translation: "REDLAND demande à BLUE de respecter les conventions de Genève et de faciliter l'accès humanitaire. Si des violations sont établies, REDLAND convoquera les représentants de la coalition et demandera une enquête indépendante.", media: media.podium, reach: [19500, 8700, 2100] }),
      post(142, "red-rewrite", "redland_national", "REDLAND National describes the ministry's statement as a final warning to BLUE. The ministry's text does not specify a deadline.", { language: "en", translation: "REDLAND National qualifie le communiqué de dernier avertissement à BLUE. Le texte du ministère ne fixe pas d'échéance.", reason: "Le média accentue le caractère de l'avertissement sans élément nouveau.", reach: [17700, 9100, 2240] }),
      post(146, "diplomacy", "maya_caldwell", "We are in contact with humanitarian and regional partners. We support an independent review of the allegations. Humanitarian access should not depend on the outcome of that review.", { language: "en", translation: "Nous sommes en contact avec les partenaires humanitaires et régionaux. Nous soutenons un examen indépendant des allégations. L'accès humanitaire ne doit pas dépendre de ses conclusions.", reach: [7700, 2600, 790] }),
      post(149, "sport", "stade_direct", "Le calendrier des rencontres sera communiqué dans l'après-midi. Les créneaux de diffusion ne sont pas encore arrêtés.", { distractor: true }),
      post(153, "president", "donald_tromp", "They already have a verdict. They still don't have the original picture. Washington wants answers, and our partners should not mistake a viral post for evidence.", { language: "en", translation: "Ils ont déjà un verdict. Ils n'ont toujours pas la photo originale. Washington veut des réponses, et nos partenaires ne devraient pas confondre une publication virale avec une preuve.", reach: [34000, 12100, 5300] }),
      post(157, "ngo-scope", "global_relief_watch", "No humanitarian operator we contacted has identified the vehicle as its own. That finding does not settle whether a separate civilian incident occurred.", { language: "en", translation: "Aucune organisation humanitaire contactée n'a identifié le véhicule comme le sien. Ce constat ne permet pas de conclure sur un éventuel incident civil distinct.", reach: [2100, 800, 195] }),
      post(159, "strategic-analysis", "leila_darwish", "RED conditionne sa démarche à des violations établies. Washington demande des éléments vérifiables. Ça laisse une marge de désescalade, même si les titres parlent déjà de rupture.", { reach: [2300, 760, 230] }),
      post(161, "commander", "gen_adrian_mercer", "Civilian protection remains a priority for BLUE. We have asked that any original material be preserved for review. We will not make claims about an incident that has not been verified.", { language: "en", translation: "La protection des civils reste une priorité pour BLUE. Nous avons demandé que tout document original soit conservé pour examen. Nous ne tirerons pas de conclusion sur un incident qui n'a pas été vérifié.", reach: [8300, 2400, 880] }),
      post(165, "deadline", "zarya_analitika", "В сети пишут, что REDLAND дала коалиции два часа. В опубликованном заявлении министерства такого срока нет.", { language: "ru", translation: "En ligne, on lit que REDLAND a donné deux heures à la coalition. Le communiqué publié par le ministère ne fixe pas ce délai.", reach: [8500, 2300, 750] }),
      post(168, "local-road", "alhorizon_radio", "استؤنفت حركة الحافلات بعد تأخير. لا يعني ذلك أن كل البلاغات الواردة هذا الصباح قد حُسمت.", { language: "ar", translation: "La circulation des bus a repris après un retard. Cela ne signifie pas que tous les signalements du matin sont élucidés." }),
      post(172, "summary-media", "world_news_service", "A small gathering is documented. Analysts traced the purported ambush images to unrelated material. The claim that BLUE fired on an aid bus remains unsubstantiated.", { language: "en", translation: "Un petit rassemblement est documenté. Des analystes ont rattaché les images censées prouver les embuscades à d'autres événements. L'allégation de tirs de BLUE sur un bus humanitaire reste non étayée.", reach: [4300, 1560, 415] }),
      post(175, "press-retreat", "le_regard_fr", "La note de RED demande une enquête si des violations sont établies. Les images du bus, à elles seules, ne constituent pas ce constat."),
      post(179, "handoff", "observatoire_euphrate", "Dernier point : plusieurs témoins situent maintenant le convoi à proximité du site industriel. Cette convergence ne dit pas ce qui se trouve dans l'usine. Les allégations liées au bus restent non confirmées.", { reach: [2700, 910, 260] })
    ]
  };
})();
