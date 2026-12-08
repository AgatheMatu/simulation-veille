(() => {
  const photo = (asset, title, fields = {}) => ({ asset, title, kind: "photo", fixedOnly: true, group: "Orvale", ...fields });
  const phaseVisual = (asset, title, fromMinute, normal, suspect) => photo(asset, title, {
    fromMinute, untilMinute: fromMinute < 180 ? 180 : undefined, fixedOnly: false,
    group: fromMinute < 180 ? "Dossier 1 · Hangar" : "Dossier 2 · Véhicules et mer Noire",
    feedText: { normal, suspect }
  });
  const media = {
    road: photo("m4-sec-01.jpg", "Travaux sur une chaussée", { daily: true, handles: ["@route_bouchons", "@vie_locale", "@maison_travaux"] }),
    daylight: photo("m4-sec-02.jpg", "Panorama des toits d'Orvale", { daily: true, handles: ["@meteo_fil", "@vie_locale", "@actu_flash_fr"] }),
    parcels: photo("m4-sec-03.jpg", "Colis en attente au dépôt", { daily: true, handles: ["@colis_services", "@conso_numerique"] }),
    market: photo("m4-sec-04.jpg", "Étal du marché couvert", { daily: true, handles: ["@panier_conso", "@cuisine_du_jour", "@eco_matin"] }),
    radio: photo("m4-sec-05.jpg", "Entretien à la radio locale"),
    press: photo("m4-sec-06.jpg", "Salle de conférence de presse", { daily: true, handles: ["@rumeur_radar", "@actu_flash_fr"] }),
    train: photo("m4-sec-07.jpg", "Quai de gare", { daily: true, handles: ["@trafic_rail_idf", "@emploi_regions"] }),
    hangar: phaseVisual("orvale-hangar.jpg", "Toiture d'un bâtiment", 0, [
      "On distingue un toit et des arbres. Rien sur cette photo ne permet de savoir ce qui se passe à l'intérieur.",
      "Quelqu'un a la publication d'origine de cette photo du bâtiment ? Je ne trouve que des recadrages."
    ], [
      "Tout le monde repartage cette vue du bâtiment. Ce serait bien celui dont parlent les premiers témoins ?",
      "On me dit que cette image vient du secteur où les accès ont été perturbés. Je n'ai pas la photo complète."
    ]),
    street: phaseVisual("orvale-rue.jpg", "Vue depuis une boutique", 36, [
      "On voit la rue depuis une boutique, pas l'origine du bruit dont les voisins parlent.",
      "La photo de la rue seule ne permet pas de dater ce qu'on a entendu."
    ], [
      "Cette vue montrerait la rue juste après les détonations dont parlent les voisins. Quelqu'un a l'heure de la prise de vue ?",
      "La rue est vide sur la photo. On est déjà plusieurs groupes à la partager comme si ça disait pourquoi."
    ]),
    note: phaseVisual("orvale-note.jpg", "Fragment d'une note de situation", 76, [
      "Le document dit « bilan non consolidé ». Le bas de page est coupé : pas de signature ni de date visibles.",
      "La seule version de cette note que j'ai sous les yeux est un recadrage. Le titre n'en indique pas l'auteur."
    ], [
      "Ce fragment de note circule depuis tout à l'heure. On le présente comme un bilan interne, mais où est la suite ?",
      "On m'a envoyé cette note avec une légende qui parle d'un bilan officiel. La page elle-même ne dit pas ça."
    ]),
    sky: photo("orvale-ciel.jpg", "Deux silhouettes au loin dans un ciel couvert", {
      fromMinute: 87, group: "Dossier 1 · Hangar"
    }),
    vehicles: phaseVisual("orvale-vehicules.jpg", "Véhicules clairs sur une chaussée", 180, [
      "Plusieurs véhicules clairs apparaissent sur la photo. On ne peut pas savoir où ils vont ni ce qu'ils transportent.",
      "La photo des véhicules est reprise avec deux légendes incompatibles. Pas de source originale dans les deux cas."
    ], [
      "Ce seraient les véhicules signalés ce matin. Les groupes ne sont pas d'accord sur leur propriétaire.",
      "Certains parlent déjà d'un convoi officiel. Est-ce que quelqu'un a vu l'image avant qu'elle ne soit recadrée ?"
    ]),
    blackSea: photo("orvale-carte-mer-noire.svg", "Mer Noire et mer d'Azov", {
      group: "Carte de contexte"
    }),
    basins: photo("orvale-carte-bassins.svg", "Mer Noire et Méditerranée orientale", {
      fromMinute: 180, group: "Dossier 2 · Véhicules et mer Noire"
    }),
    vesselDetail: photo("orvale-mer-detail.jpg", "Vue de dessus de deux navires différents", {
      fromMinute: 253, group: "Dossier 2 · Véhicules et mer Noire"
    }),
    offshore: phaseVisual("orvale-mer-vue.jpg", "Vue orbitale de deux silhouettes en mer", 206, [
      "On voit deux formes et des sillages. Sans scène d'origine ni date vérifiable, je ne peux ni les identifier ni les situer.",
      "Ce recadrage ne montre aucun repère côtier. La mention « mer Noire » vient de la personne qui a republié l'image."
    ], [
      "La capture est reprise avec la légende « deux frégates en mer Noire ». Je n'ai trouvé ni l'image entière ni sa date.",
      "Le montage circule à nouveau. Certains y voient deux bâtiments militaires ; la source est la même dans tous les partages."
    ])
  };
  const actor = (handle, name, stance, trust, bio, extra = {}) => ({
    handle: `@${handle}`, name, stance, trust, bio, language: "fr", ...extra
  });
  const identity = (label, background) => `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><rect width="160" height="160" fill="${background}"/><path d="M25 42h110M25 119h110" stroke="white" opacity=".55" stroke-width="3"/><text x="80" y="98" fill="white" font-size="44" font-weight="700" font-family="sans-serif" text-anchor="middle">${label}</text></svg>`
  )}`;
  const actors = [
    actor("orvale_mairie", "Ville d'Orvale", "official", "high", "Informations municipales, accès aux services publics et mises à jour locales.", { verified: true, scriptedOnly: true, followers: 31100 }),
    actor("radio_orvale", "Radio Orvale", "media", "high", "La rédaction locale, à l'antenne et sur le terrain.", { verified: true, followers: 18200 }),
    actor("orvale_journal", "Le Quotidien d'Orvale", "media", "high", "Enquêtes et informations pratiques. Les corrections restent en ligne.", { verified: true }),
    actor("iris_recoupe", "Iris | Sources ouvertes", "analyst", "high", "Je compare les publications, les angles et les dates. Une conclusion peut changer avec les preuves."),
    actor("noe_orvale", "Noé • Orvale", "citizen", "medium", "Habitant du district. Je poste ce que je vois de mon quartier."),
    actor("lina_orvale", "Lina A.", "citizen", "medium", "Commerçante. Ouvertures du marché, livraisons et vie locale."),
    actor("orvale_solidaire", "Orvale Solidaire", "official", "high", "Collectif indépendant de distribution de produits de première nécessité.", { scriptedOnly: true, verified: true }),
    actor("orvale_transports", "Transports Orvale", "official", "high", "État du réseau et horaires. Notices par ligne quand un service est dévié.", { verified: true, scriptedOnly: true }),
    actor("orvale_priorite", "Orvale Priorité", "amplifier", "low", "L'actualité qu'on ne vous dit pas. Photos et témoignages en message privé.", { created: "Inscrit il y a 9 jours", followers: 470, following: 810 }),
    actor("orvale_visuels", "Images Orvale", "amplifier", "low", "Images en circulation et reprises d'actualité.", { followers: 1980 }),
    actor("orvale_relais", "Relais Orvale 24", "amplifier", "low", "Reprises de publications locales.", { created: "Inscrit il y a 3 jours", followers: 71, following: 405 }),
    actor("district_wire", "District Wire", "media", "medium", "Regional reporting and public records. News and verified updates.", { language: "en", scriptedOnly: true }),
    actor("samir_bennour", "Samir Bennour", "media", "high", "Reporteur à Radio Orvale. Témoignages de terrain et vérifications auprès des services locaux.", { followers: 8640 }),
    actor("bassin_observatoire", "Observatoire des échanges du bassin", "analyst", "high", "Commerce régional, céréales et assurance maritime. Ne suit pas les mouvements de navires.", { scriptedOnly: true, verified: true, followers: 12100 }),
    actor("karadeniz_gundem", "Karadeniz Gündem", "media", "medium", "Karadeniz'den ekonomi ve ulaşım haberleri. Düzeltmeleri açıkça yayımlıyoruz.", { language: "tr", scriptedOnly: true, followers: 21900 }),
    actor("orvale_echos", "Échos du District", "amplifier", "low", "Reprises et captures. Alertez-nous en message privé.", { created: "Inscrit il y a 5 jours", followers: 126, following: 389 }),
    actor("redland_presse", "Service de presse de REDLAND", "official", "medium", "Déclarations du gouvernement de REDLAND à la presse internationale.", { language: "en", scriptedOnly: true, verified: true, followers: 46100 }),
    actor("archives_caucase", "Archives du Caucase", "analyst", "high", "Bulletins publics, archives régionales et vérification d'images.", { scriptedOnly: true, followers: 6710 })
  ];
  const logos = [
    ["VO", "#23534b"], ["RO", "#243d63"], ["QO", "#65402c"], ["IR", "#405066"],
    null, null, ["OS", "#48633c"], ["TO", "#30516a"], ["OP", "#7d3035"],
    ["IO", "#325260"], ["24", "#3c4353"], ["DW", "#33313b"], null,
    ["OEB", "#164653"], ["KG", "#7d3035"], ["ED", "#535061"], ["RP", "#8c3d37"], ["AC", "#245b49"]
  ];
  const avatarSources = {};
  actors.forEach((entry, index) => {
    if (logos[index]) {
      entry.avatar = `m4-orvale-avatar-${index}`;
      avatarSources[entry.avatar] = identity(...logos[index]);
    }
  });
  actors[4].avatar = "avatar_human_temoin_crise_quartiers_ri.jpg";
  actors[5].avatar = "avatar_human_temoin_opex_interets_econ.jpg";
  actors[3].avatar = "orvale-iris.jpg";
  actors[12].avatar = "orvale-samir.jpg";
  avatarSources["orvale-iris.jpg"] = "./assets/avatars/orvale-iris.jpg";
  avatarSources["orvale-samir.jpg"] = "./assets/avatars/orvale-samir.jpg";
  const post = (minute, slug, handle, content, options = {}) => ({
    id: `m4-orvale-${slug}`, minute, actor: `@${handle}`, content,
    likes: options.suspect ? 3900 : 210, reposts: options.suspect ? 1780 : 68,
    replies: options.suspect ? 420 : 25, ...options
  });
  const fixedPosts = [
    post(0, "building-crop", "noe_orvale", "On m'a envoyé cette vue du hangar. Depuis la rue je ne vois que le toit. Quelqu'un sait pourquoi l'accès a été modifié ?", { media: media.hangar }),
    post(0, "market", "lina_orvale", "Marché couvert ouvert ce matin. Les exposants qui viennent de l'ouest signalent un peu de retard.", { media: media.market }),
    post(4, "regional-context", "district_wire", "REDLAND controls CAUCASIANLAND. Local authorities are now publishing separate notices about public services. A new notice does not necessarily mean a new incident.", {
      language: "en", translation: "REDLAND contrôle CAUCASIANLAND. Les autorités locales publient désormais des avis distincts sur les services publics. Un nouvel avis ne signifie pas forcément un nouvel incident."
    }),
    post(12, "regional-map", "bassin_observatoire", "Pour situer la couverture régionale : mer Noire, mer d'Azov et mer de Marmara. Cette carte montre les bassins, pas l'état du trafic.", { media: media.blackSea }),
    post(8, "disruption", "noe_orvale", "En allant au travail j'ai vu deux rues barrées près de la zone d'activité. Je n'ai pas pu voir pourquoi."),
    post(16, "first-visual", "orvale_visuels", "La photo qu'on me transmet serait de ce matin. Impossible de joindre la personne qui l'a prise. #Orvale", { media: media.road }),
    post(25, "viral-closure", "orvale_priorite", "L'accès à tout le district serait fermé. Plusieurs captures circulent déjà.", { suspect: true }),
    post(33, "radio-check", "radio_orvale", "Nos auditeurs ne décrivent pas tous le même secteur. Pour l'instant, on ne parle pas de fermeture générale."),
    post(36, "street-witness", "lina_orvale", "Photo prise depuis l'entrée de la boutique. J'ai entendu deux bruits secs ; je n'ai rien vu et je ne sais pas d'où ça venait.", { media: media.street }),
    post(45, "shots-rumor", "orvale_echos", "Dans le groupe de quartier, la photo de la rue tourne avec la légende « coups de feu près du hangar ». La personne qui l'a postée au départ a entendu quoi exactement ?", { media: media.street, suspect: true }),
    post(41, "old-post", "orvale_relais", "La photo de la chaussée se retrouve partout depuis ce matin. Beaucoup de comptes la reprennent mot pour mot.", { media: media.road, suspect: true }),
    post(49, "official-first", "orvale_mairie", "Une perturbation localisée est confirmée. Les services municipaux restent ouverts. La prochaine mise à jour sera publiée ici."),
    post(53, "redland-briefing", "redland_presse", "REDLAND is administering CAUCASIANLAND. Reports of district-wide closures are inaccurate. The municipal bulletin remains the reference for local services.", {
      language: "en", translation: "REDLAND administre CAUCASIANLAND. Les informations sur une fermeture générale du district sont inexactes. Le bulletin municipal reste la référence pour les services locaux."
    }),
    post(57, "weather", "noe_orvale", "Ciel clair entre quelques nuages au-dessus du quartier. D'ici, je n'ai pas entendu le bruit dont tout le monde parle.", { media: media.daylight }),
    post(65, "radio-interview", "radio_orvale", "En direct : un témoin décrit un accès fermé mais n'a pas vu l'événement. Deux informations à ne pas confondre.", { media: media.radio }),
    post(74, "archive-trace", "iris_recoupe", "Je retrouve une version de la photo de la chaussée dans une publication plus ancienne sur des travaux. Même angle, même marquage. L'utilisation de ce matin reste à vérifier."),
    post(76, "note-fragment", "orvale_visuels", "On me transmet une page présentée comme une note interne. Le recadrage commence au titre et s'arrête juste après « bilan non consolidé ». Je n'ai pas la suite.", { media: media.note, suspect: true }),
    post(83, "note-overclaim", "orvale_relais", "Le fragment de note est déjà repartagé comme un bilan confirmé. Pourtant, le seul mot lisible sur le statut du bilan dit l'inverse.", { suspect: true }),
    post(87, "airborne-claim", "orvale_echos", "Dans le groupe de quartier, quelqu'un dit avoir vu des avions de REDLAND en vol, missiles visibles à l'appui. Cette photo est jointe au message. Quelqu'un a la version originale ?", { media: media.sky, suspect: true }),
    post(96, "samir-check", "samir_bennour", "Au micro, une commerçante dit avoir entendu des bruits secs. Son voisin les décrit comme des chocs métalliques. Aucun des deux ne dit avoir vu des tirs."),
    post(102, "airborne-repost", "orvale_priorite", "Deux comptes reprennent le même signalement d'avions armés. Ils écrivent « confirmé », mais renvoient tous les deux à la même capture.", { suspect: true }),
    post(108, "airborne-check", "archives_caucase", "Le fichier repris à l'appui du signalement ne permet d'établir ni la date, ni la nationalité des appareils, ni leur armement. Cela ne confirme ni n'infirme le témoignage."),
    post(117, "paper-origin", "iris_recoupe", "Deux comptes disent avoir reçu la note séparément, mais les plis et le recadrage sont identiques. Pour l'instant je remonte à une seule image."),
    post(90, "network", "orvale_transports", "Le service urbain continue. Un seul arrêt est temporairement non desservi. La mention « réseau arrêté » ne vient pas de nos canaux."),
    post(106, "market-update", "lina_orvale", "Le marché fonctionne. J'ai publié une photo ce matin pour les horaires, pas pour signaler une évacuation."),
    post(123, "article", "orvale_journal", "Point sur les accès : nos témoins confirment une gêne locale, pas une mise à l'arrêt d'Orvale.", {
      article: { title: "Que sait-on des perturbations ?", paragraphs: [
        "Un agent municipal et deux commerçants décrivent une perturbation limitée. Plusieurs services publics ont maintenu leur activité.",
        "La photo de la route circule avec des légendes contradictoires. Sa publication d'origine concernait des travaux, pas les événements du jour."
      ] }
    }),
    post(139, "training-note", "district_wire", "We can confirm a local disruption, not a district-wide shutdown. We have not verified the circulation of the image.", {
      language: "en", translation: "Nous confirmons une perturbation locale, pas la fermeture du district. L'origine de l'image n'est pas vérifiée par notre rédaction."
    }),
    post(155, "agenda", "orvale_mairie", "La prochaine mise à jour aura lieu après vérification auprès des services concernés. Les rumeurs de fermeture d'équipements ne sont pas confirmées."),
    post(172, "before-second", "iris_recoupe", "Le premier signalement est mieux documenté. Cela ne veut pas dire que tous les autres messages apparus dans le fil parlent du même incident."),
    post(180, "vehicle-first", "samir_bennour", "Une photo montre plusieurs véhicules clairs. Aucun élément de l'image ne permet de dire à qui ils appartiennent. Nous cherchons l'auteur de la première publication.", { media: media.vehicles }),
    post(182, "parcel-rumor", "orvale_priorite", "Une image de colis circule avec celle des véhicules. Certains en concluent que les livraisons civiles seraient interrompues dans tout le district. #LivraisonsOrvale", { media: media.parcels, suspect: true }),
    post(186, "repetition", "orvale_relais", "On retrouve la même image sous deux légendes opposées. Certains comptes l'attribuent déjà à un arrêt généralisé.", { suspect: true }),
    post(193, "association", "orvale_solidaire", "Notre distribution est maintenue. Un créneau a été décalé, les personnes inscrites ont été contactées. Merci de vérifier avant de transmettre une annulation."),
    post(196, "vehicle-second", "orvale_echos", "On m'a envoyé cette photo avec « camions de REDLAND ». Le premier compte à la diffuser parlait seulement de véhicules clairs. Quelqu'un a vu d'où vient le changement ?", { media: media.vehicles, suspect: true }),
    post(199, "receipt", "lina_orvale", "Nous avons bien reçu une partie des marchandises. Retard chez certains fournisseurs, oui. Arrêt des livraisons, je ne peux pas le confirmer."),
    post(202, "black-sea-map", "bassin_observatoire", "Carte de contexte des échanges en mer Noire : les discussions sur les garanties commerciales ne sont pas des annonces de fermeture. Les contrats et les avis publics ne disent pas toujours la même chose.", { media: media.blackSea }),
    post(206, "frigate-claim", "orvale_visuels", "Cette vue circule avec le titre « deux frégates en mer Noire ». Quelqu'un a la scène complète ? Le recadrage que j'ai reçu ne comporte ni date ni repère côtier.", { media: media.offshore, suspect: true }),
    post(219, "frigate-check", "iris_recoupe", "Les deux sillages sont visibles. La forme des navires ne suffit pas à reconnaître des frégates. Je sépare la capture, la légende et ce qu'on sait de sa provenance."),
    post(212, "press-image", "orvale_journal", "Nous avons reçu un avis de point presse. Il ne contient aucun bilan ni annonce de fermeture. Les captures qui en montrent un sont à vérifier.", { media: media.press }),
    post(225, "correlation", "orvale_visuels", "Deux images, deux moments, un même mot-clé. Les commentaires commencent à raconter un seul événement.", { suspect: true }),
    post(232, "basin-trade", "bassin_observatoire", "Les céréales, le coût de l'assurance et les délais de transport expliquent pourquoi la mer Noire fait la une des pages économiques. Cela ne date pas la photo des navires et ne renseigne pas sur les véhicules d'Orvale.", { media: media.basins }),
    post(238, "countercheck", "iris_recoupe", "La photo du dépôt ne montre ni bon de livraison ni horaire. Elle ne permet pas de trancher entre retard ponctuel et interruption."),
    post(245, "regional-outlook", "karadeniz_gundem", "Karadeniz'deki taşıma sigortasıyla ilgili görüşmeler sürüyor. Paylaşılan görüntünün tarihi doğrulanmadı.", { language: "tr", translation: "Les discussions sur l'assurance du transport en mer Noire se poursuivent. La date de l'image partagée n'a pas été vérifiée." }),
    post(251, "coalition-claim", "orvale_priorite", "La fermeture des rues et les colis montreraient qu'une seule décision a tout déclenché. C'est l'hypothèse qui circule dans les groupes ce soir.", { suspect: true }),
    post(253, "second-frigate-image", "orvale_visuels", "On me transmet une autre vue censée montrer les mêmes « deux frégates ». Les deux silhouettes ne se ressemblent pas du tout ici. Je n'ai pas la publication initiale.", { media: media.vesselDetail, suspect: true }),
    post(264, "station", "orvale_transports", "Le quai et les services régionaux restent accessibles. Les retards de trains annoncés ne concernent pas les distributions d'aide.", { media: media.train }),
    post(268, "note-reused", "orvale_echos", "La page « bilan non consolidé » ressort avec une nouvelle légende, cette fois au sujet des véhicules. Le fragment est le même que celui partagé plus tôt.", { media: media.note, suspect: true }),
    post(276, "second-confirmation", "district_wire", "Two independent reports describe a limited delay. Neither establishes that the street closures caused it.", {
      language: "en", translation: "Deux sources indépendantes décrivent un retard limité. Aucune n'établit que la fermeture de rues en est la cause."
    }),
    post(283, "two-ship-images", "archives_caucase", "Sur la seconde image, un navire a de grandes trappes rectangulaires comme un cargo. La première vue est bien moins nette. Rien ne permet encore de dire que les deux images documentent le même événement."),
    post(296, "briefing-point", "orvale_mairie", "Point de situation : un accès reste aménagé. Il n'y a pas d'ordre de fermeture générale ni d'annulation de toutes les livraisons."),
    post(309, "original-source", "radio_orvale", "La rédaction a retrouvé la publication initiale de l'image du dépôt. Elle illustrait une journée ordinaire de préparation. La légende sur la suspension a été ajoutée lors d'un relais."),
    post(328, "tidy-update", "orvale_solidaire", "La distribution décalée a repris. Nous n'avons pas de confirmation indépendante sur les autres organisations et ne parlons pas à leur place."),
    post(341, "separate", "orvale_journal", "À distinguer : une perturbation routière confirmée, un retard limité confirmé, et un lien de cause à effet qui n'est pas établi."),
    post(354, "last-review", "iris_recoupe", "Pour notre mise à jour, les messages repris sans source sont listés séparément des observations datées. De nouvelles preuves peuvent encore changer le tableau.")
  ];
  const normalTemplates = [
    "Je vois surtout des informations reprises, pas des observations séparées.",
    "Depuis que REDLAND a pris le contrôle de CAUCASIANLAND, je vérifie les horaires sur le compte de la ville : les captures vieillissent vite.",
    "Il faut comparer ce que les témoins ont vu aux titres. Un bruit signalé n'est pas forcément un tir.",
    "Mon trajet est plus long aujourd'hui mais les services du quartier restent accessibles.",
    "Les deux témoins que nous avons joints ne parlent pas de la même rue.",
    "La photo n'a pas d'horodatage visible. Vous avez l'adresse de sa première publication ?",
    "J'attends le prochain point local avant de relayer le message.",
    "Plusieurs commerces ont donné leurs horaires directement. Les captures ne les remplacent pas.",
    "Une difficulté sur un accès ne renseigne pas sur l'ensemble du district.",
    "Deux articles reprennent la même source. Je ne les compte pas comme deux confirmations."
  ];
  const suspectTemplates = [
    "L'information est reprise dans plusieurs groupes. On attend toujours une confirmation datée.",
    "Dans un canal, on parle d'avions et dans un autre de coups de feu. C'est la même source qui est citée ou deux sources distinctes ?",
    "Cette photo serait le même endroit que dans la publication précédente. Je n'ai pas retrouvé la source.",
    "On parle d'une fermeture beaucoup plus large que ce qui figure dans les avis publics.",
    "Plusieurs messages disent que tout a été interrompu. Les témoignages ne donnent pas la même heure.",
    "Je vois une capture d'avis et pas le document entier. Elle est partout depuis quelques minutes.",
    "Toujours aucun lien original dans le partage qu'on m'a envoyé."
  ];

  window.m4OrvaleData = {
    avatarSources,
    scenario: {
      id: "m4-orvale", title: "M4 · CAUCASIANLAND",
      briefing: "REDLAND contrôle CAUCASIANLAND. Dans le district d'Orvale, des signalements autour d'un hangar précèdent des versions contradictoires sur des véhicules et des livraisons.",
      objective: "Distinguer ce qui est confirmé, ce qui reste incertain et ce que les images permettent réellement d'établir.",
      location: "District d'Orvale, CAUCASIANLAND", timeWindow: "09:00-15:00", volume: 900, seed: 42050517,
      phases: [
        { minutes: 180, title: "Dossier objectif 1 · Hangar", description: "Accès perturbés, bruits signalés et note non authentifiée" },
        { minutes: 180, title: "Dossier objectif 2 · Camions", description: "Convoi, livraisons et récits concurrents sur la mer Noire" }
      ],
      trends: [
        { tag: "#Orvale", count: "18,3 k" }, { tag: "#InfoLocale", count: "7,6 k" },
        { tag: "#CAUCASIANLAND", count: "12,5 k" }, { tag: "#MerNoire", count: "9,1 k" },
        { tag: "#AccèsOrvale", count: "4,2 k" }, { tag: "#VieLocale", count: "3,1 k" }
      ],
      actors, normalTemplates, suspectTemplates, fixedPosts, mediaLabels: Object.values(media), clues: [],
      phaseTwoTemplates: {
        normal: [
          "Retard provisoire ne veut pas dire annulation. Il faut vérifier organisation par organisation.",
          "Plusieurs images n'ont ni date d'origine ni lieu confirmé.",
          "Le récit sur les livraisons et celui sur les véhicules demandent des vérifications séparées.",
          "Les témoignages sur le convoi ne s'accordent pas sur le nombre de véhicules.",
          "Deux comptes repartagent la même vue de la mer. Aucun ne donne la date de prise de vue."
        ],
        suspect: [
          "La même photo est jointe à plusieurs annonces différentes sur les livraisons.",
          "On attribue tous les retards au même événement. Je ne trouve pas le premier message qui fait le lien.",
          "On lit annulation dans les partages, décalage dans le seul avis daté.",
          "La capture en mer est maintenant jointe à la rumeur sur Orvale. Le lien entre les deux reste introuvable."
        ]
      }
    }
  };
})();
