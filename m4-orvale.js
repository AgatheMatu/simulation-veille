(() => {
  const photo = (asset, title) => ({ asset, title, kind: "photo", fixedOnly: true, group: "Orvale" });
  const media = {
    road: photo("daily_roadworks.jpg", "Travaux sur une chaussée"),
    rain: photo("daily_storm.jpg", "Orage au-dessus de la ville"),
    parcels: photo("daily_parcels.jpg", "Colis en attente au dépôt"),
    market: photo("daily_market.jpg", "Étal du marché couvert"),
    radio: photo("deir-ez-zor-convoi-francais_92.jpg", "Entretien à la radio locale"),
    press: photo("deir-ez-zor-convoi-francais_103.jpg", "Salle de conférence de presse"),
    train: photo("daily_train.jpg", "Quai de gare")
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
    actor("district_wire", "District Wire", "media", "medium", "Regional reporting and public records. News and verified updates.", { language: "en", scriptedOnly: true })
  ];
  const logos = [
    ["VO", "#23534b"], ["RO", "#243d63"], ["QO", "#65402c"], ["IR", "#405066"],
    null, null, ["OS", "#48633c"], ["TO", "#30516a"], ["OP", "#7d3035"],
    ["IO", "#325260"], ["24", "#3c4353"], ["DW", "#33313b"]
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
  const post = (minute, slug, handle, content, options = {}) => ({
    id: `m4-orvale-${slug}`, minute, actor: `@${handle}`, content,
    likes: options.suspect ? 3900 : 210, reposts: options.suspect ? 1780 : 68,
    replies: options.suspect ? 420 : 25, ...options
  });
  const fixedPosts = [
    post(0, "market", "lina_orvale", "Marché couvert ouvert ce matin. Les exposants qui viennent de l'ouest signalent un peu de retard.", { media: media.market }),
    post(8, "disruption", "noe_orvale", "En allant au travail j'ai vu deux rues barrées près de la zone d'activité. Je n'ai pas pu voir pourquoi."),
    post(16, "first-visual", "orvale_visuels", "La photo qu'on me transmet serait de ce matin. Impossible de joindre la personne qui l'a prise. #Orvale", { media: media.road }),
    post(25, "viral-closure", "orvale_priorite", "L'accès à tout le district serait fermé. Plusieurs captures circulent déjà.", { suspect: true }),
    post(33, "radio-check", "radio_orvale", "Nos auditeurs ne décrivent pas tous le même secteur. Pour l'instant, on ne parle pas de fermeture générale."),
    post(41, "old-post", "orvale_relais", "La photo de la chaussée se retrouve partout depuis ce matin. Beaucoup de comptes la reprennent mot pour mot.", { media: media.road, suspect: true }),
    post(49, "official-first", "orvale_mairie", "Une perturbation localisée est confirmée. Les services municipaux restent ouverts. La prochaine mise à jour sera publiée ici."),
    post(57, "weather", "noe_orvale", "L'averse vient de passer dans mon quartier. Ici le bruit dont tout le monde parle n'a été entendu par personne.", { media: media.rain }),
    post(65, "radio-interview", "radio_orvale", "En direct : un témoin décrit un accès fermé mais n'a pas vu l'événement. Deux informations à ne pas confondre.", { media: media.radio }),
    post(74, "archive-trace", "iris_recoupe", "Je retrouve une version de la photo de la chaussée dans une publication plus ancienne sur des travaux. Même angle, même marquage. L'utilisation de ce matin reste à vérifier."),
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
    post(180, "parcel-rumor", "orvale_priorite", "Une image de colis s'accumule dans les partages. Elle montrerait que les livraisons civiles auraient été interrompues dans tout le district. #LivraisonsOrvale", { media: media.parcels, suspect: true }),
    post(186, "repetition", "orvale_relais", "On retrouve la même image sous deux légendes opposées. Certains comptes l'attribuent déjà à un arrêt généralisé.", { suspect: true }),
    post(193, "association", "orvale_solidaire", "Notre distribution est maintenue. Un créneau a été décalé, les personnes inscrites ont été contactées. Merci de vérifier avant de transmettre une annulation."),
    post(199, "receipt", "lina_orvale", "Nous avons bien reçu une partie des marchandises. Retard chez certains fournisseurs, oui. Arrêt des livraisons, je ne peux pas le confirmer."),
    post(212, "press-image", "orvale_journal", "Nous avons reçu un avis de point presse. Il ne contient aucun bilan ni annonce de fermeture. Les captures qui en montrent un sont à vérifier.", { media: media.press }),
    post(225, "correlation", "orvale_visuels", "Deux images, deux moments, un même mot-clé. Les commentaires commencent à raconter un seul événement.", { suspect: true }),
    post(238, "countercheck", "iris_recoupe", "La photo du dépôt ne montre ni bon de livraison ni horaire. Elle ne permet pas de trancher entre retard ponctuel et interruption."),
    post(251, "coalition-claim", "orvale_priorite", "La fermeture des rues et les colis montreraient qu'une seule décision a tout déclenché. C'est l'hypothèse qui circule dans les groupes ce soir.", { suspect: true }),
    post(264, "station", "orvale_transports", "Le quai et les services régionaux restent accessibles. Les retards affichés sur la photo de gare ne concernent pas les distributions d'aide.", { media: media.train }),
    post(276, "second-confirmation", "district_wire", "Two independent reports describe a limited delay. Neither establishes that the street closures caused it.", {
      language: "en", translation: "Deux sources indépendantes décrivent un retard limité. Aucune n'établit que la fermeture de rues en est la cause."
    }),
    post(296, "briefing-point", "orvale_mairie", "Point de situation : un accès reste aménagé. Il n'y a pas d'ordre de fermeture générale ni d'annulation de toutes les livraisons."),
    post(309, "original-source", "radio_orvale", "La rédaction a retrouvé la publication initiale de l'image du dépôt. Elle illustrait une journée ordinaire de préparation. La légende sur la suspension a été ajoutée lors d'un relais."),
    post(328, "tidy-update", "orvale_solidaire", "La distribution décalée a repris. Nous n'avons pas de confirmation indépendante sur les autres organisations et ne parlons pas à leur place."),
    post(341, "separate", "orvale_journal", "À distinguer : une perturbation routière confirmée, un retard limité confirmé, et un lien de cause à effet qui n'est pas établi."),
    post(354, "last-review", "iris_recoupe", "Pour notre mise à jour, les messages repris sans source sont listés séparément des observations datées. De nouvelles preuves peuvent encore changer le tableau.")
  ];
  const normalTemplates = [
    "Je vois surtout des informations reprises, pas des observations séparées.",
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
    "Cette photo serait le même endroit que dans la publication précédente. Je n'ai pas retrouvé la source.",
    "On parle d'une fermeture beaucoup plus large que ce qui figure dans les avis publics.",
    "Plusieurs messages disent que tout a été interrompu. Les témoignages ne donnent pas la même heure.",
    "Je vois une capture d'avis et pas le document entier. Elle est partout depuis quelques minutes.",
    "Toujours aucun lien original dans le partage qu'on m'a envoyé."
  ];

  window.m4OrvaleData = {
    avatarSources,
    scenario: {
      id: "m4-orvale", title: "M4 · Orvale",
      briefing: "Deux récits circulent dans le district d'Orvale : des accès perturbés, puis des livraisons annoncées comme interrompues.",
      objective: "Distinguer ce qui est confirmé, ce qui reste incertain et ce que les images permettent réellement d'établir.",
      location: "District d'Orvale", timeWindow: "09:00-15:00", volume: 900, seed: 42050517,
      phases: [
        { minutes: 180, title: "Premières alertes", description: "Accès perturbés et images sans contexte" },
        { minutes: 180, title: "Recoupements", description: "Nouveau récit sur les livraisons et mises au point" }
      ],
      trends: [
        { tag: "#Orvale", count: "18,3 k" }, { tag: "#InfoLocale", count: "7,6 k" },
        { tag: "#AccèsOrvale", count: "4,2 k" }, { tag: "#VieLocale", count: "3,1 k" }
      ],
      actors, normalTemplates, suspectTemplates, fixedPosts, mediaLabels: Object.values(media), clues: [],
      phaseTwoTemplates: {
        normal: [
          "Retard provisoire ne veut pas dire annulation. Il faut vérifier organisation par organisation.",
          "Plusieurs images n'ont ni date d'origine ni lieu confirmé.",
          "Le récit sur les livraisons et la perturbation des accès demandent des vérifications séparées."
        ],
        suspect: [
          "La même photo est jointe à plusieurs annonces différentes sur les livraisons.",
          "On attribue tous les retards au même événement. Je ne trouve pas le premier message qui fait le lien.",
          "On lit annulation dans les partages, décalage dans le seul avis daté."
        ]
      }
    }
  };
})();
