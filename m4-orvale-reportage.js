(() => {
  const data = window.m4OrvaleData;
  if (!data?.mediaBank) return;
  const { scenario, mediaBank, addPost } = data;
  const initialPostCount = scenario.fixedPosts.length;
  const byId = new Map(scenario.fixedPosts.map((post) => [post.id, post]));
  const attach = (key, title, group, id, options = {}) => {
    const post = byId.get("m4-orvale-" + id) || byId.get("m4-chronique-" + id);
    if (!post || post.media) throw new Error("Illustration M4 sans publication cible : " + id);
    const media = {
      asset: `m4-reportage-${key}.${options.map ? "svg" : "jpg"}`, title, group,
      kind: options.map ? "map" : "photo", fixedOnly: true,
      fromMinute: post.minute, repostFromMinute: post.minute,
      repostUntilMinute: post.minute < 180 ? 180 : 360, repostBy: post.actor,
      keywords: (options.keywords || "").split(" ").filter(Boolean)
    };
    post.media = media;
    scenario.mediaLabels.push(media);
    mediaBank.set("reportage-" + key, media);
  };
  const report = (key, title, group, minute, author, content, options = {}) => {
    const id = "reportage-" + key;
    addPost(minute, id, author, content, options.translation ? { translation: options.translation } : {});
    byId.set("m4-chronique-" + id, scenario.fixedPosts.at(-1));
    attach(key, title, group, id, options);
  };

  const relief = "CAUCASIANLAND · Littoral et vie civile";
  [
    ["relief-01", "Littoral et collines vus d'un belvédère", "regional-context"],
    ["relief-02", "Barrières mobiles dans une rue commerçante", "disruption"],
    ["relief-03", "Tableau municipal des avis publics", "official-first"],
    ["relief-04", "Console de la radio locale", "radio-check"],
    ["relief-05", "Stands ouverts sous la halle", "market-update"],
    ["relief-07", "Minibus à l'arrêt", "network"],
    ["relief-08", "Entretien de commerçants devant la boutique", "samir-check"],
    ["carte-relief", "Du littoral aux contreforts : carte de contexte", "gazeli-services", { map: true, keywords: "carte relief côte Orvale" }]
  ].forEach(([key, title, id, options]) => attach(key, title, relief, id, options));
  report("relief-09", "Survol de parcelles au pied des collines", relief, 59, "atelier_sat",
    "Cette vue montre des parcelles, le relief et un cours d'eau. Elle donne une idée du paysage ; elle ne permet pas de confirmer l'origine du bruit dont parlent les témoins.",
    { keywords: "aérien satellite paysage parcelles" });
  report("relief-06", "Travaux de voirie sur une chaussée sèche", relief, 79, "iris_recoupe",
    "Un autre cliché montre des cônes et une bande d'asphalte neuve. Je le partage pour distinguer les travaux visibles ici du recadrage que certains associent aux bruits de ce matin.",
    { keywords: "travaux chaussée cônes archive" });

  const hangar = "CAUCASIANLAND · Hangars et archives";
  [
    ["hangar-04", "Tirages d'archives comparés sur un bureau", "before-second"],
    ["hangar-05", "Silhouette lointaine dans un ciel dégagé", "airborne-check"],
    ["hangar-06", "Point presse sur les avis municipaux", "redland-briefing"],
    ["hangar-07", "Rue avec plusieurs commerces ouverts", "training-note"],
    ["hangar-08", "Feuille recadrée et marques de pli", "paper-origin"]
  ].forEach(([key, title, id]) => attach(key, title, hangar, id));
  report("hangar-01", "Hangar gris derrière des arbustes", hangar, 114, "baran_image",
    "Vu depuis un lieu public, le long mur du hangar ressemble à celui qui circule dans les groupes. Je ne vois ni inscription lisible, ni détail qui suffise à reconnaître le bâtiment.",
    { keywords: "hangar entrepôt tôle buissons" });
  report("hangar-02", "Photographie d'archive d'une façade en tôle", hangar, 131, "nora_kader",
    "Une façade de tôle photographiée pour un dossier ancien sur les locaux vacants. La marque sombre est déjà là. Je n'ai pas de quoi rattacher cette archive au bâtiment dont parle la dernière capture.",
    { keywords: "hangar archive ombre tôle façade" });
  report("hangar-03", "Rideau beige et palettes devant un hangar", hangar, 154, "noe_orvale",
    "Le hangar de cette photo a une grande porte beige. Sur l'autre image, on ne voit que la tôle. Je ne sais pas si on compare deux angles d'un bâtiment ou deux endroits.",
    { keywords: "hangar porte beige palettes" });
  report("hangar-09", "Cour d'atelier avec bobines et volets ouverts", hangar, 178, "lina_orvale",
    "La photo de cette cour remonte dans le fil. L'atelier y est ouvert ; c'est tout ce que je peux dire sur ce cadre. Je n'en déduis pas les horaires des autres locaux.",
    { keywords: "atelier cour bobines hangar" });

  const freight = "CAUCASIANLAND · Camions et livraisons";
  [
    ["camions-04", "Bénévoles dans une salle de distribution", "association"],
    ["camions-05", "Réception de cartons devant un commerce", "receipt"],
    ["camions-07", "Dépôt avec bacs et fournitures", "countercheck"],
    ["camions-08", "Barrière mobile et voitures sur une route", "second-confirmation"],
    ["camions-09", "Comparaison de photos de livraison à la rédaction", "separate"]
  ].forEach(([key, title, id]) => attach(key, title, freight, id));
  report("camions-01", "Deux camions bâchés dans une cour", freight, 185, "orvale_visuels",
    "On distingue deux bâches et l'arrière des véhicules, pas ce qu'ils transportent. Les trois légendes qui accompagnent l'image donnent pourtant trois chargements différents.",
    { keywords: "camions bâche véhicules cour" });
  report("camions-02", "Un camion blanc au hayon ouvert", freight, 200, "samir_bennour",
    "Le cadrage montre un camion de profil, pas deux. Nous n'avons aucun élément qui permette d'en faire la suite de la première photo.",
    { keywords: "camion blanc livraison hayon" });
  report("camions-03", "Colis sans marquage sur une table de distribution", freight, 230, "horizon_civils",
    "Des colis attendent au point de distribution. Aucun destinataire n'est indiqué sur ce plan ; il ne documente pas le chargement que plusieurs comptes associent aux camions.",
    { keywords: "colis distribution aide cartons" });
  report("camions-06", "Cour de livraison vue en hauteur", freight, 260, "atelier_sat",
    "Comparaison de formes et d'échelles : on distingue des silhouettes de poids lourds. Sur cette vue de contexte, ni l'identité des véhicules ni la nature du fret ne sont lisibles.",
    { keywords: "aérien satellite camions fret véhicules" });

  const coast = "CAUCASIANLAND · Mer Noire et services";
  [
    ["littoral-01", "Deux sillages sur une vue aérienne recadrée", "frigate-check"],
    ["littoral-02", "Vue oblique de la silhouette d'un cargo", "two-ship-images"],
    ["littoral-05", "Des habitants au guichet des services publics", "briefing-point"],
    ["littoral-06", "Navire marchand à quai et grues de fret", "regional-outlook"],
    ["littoral-07", "Distribution de cartons dans une cour d'école", "tidy-update"]
  ].forEach(([key, title, id]) => attach(key, title, coast, id));
  report("littoral-03", "Voyageurs sur un quai de gare", coast, 272, "orvale_transports",
    "Les voyageurs attendent sur le quai. Un retard sur cette liaison ne vaut pas avis d'interruption pour les transports du district.",
    { keywords: "train gare quai passagers retard" });
  report("littoral-04", "Studio radio et piste sonore", coast, 343, "radio_orvale",
    "On remet en ligne l'entretien complet. La citation qui tourne depuis cet après-midi n'inclut ni la question posée ni la phrase qui suit.",
    { keywords: "radio entretien son rédaction" });
  report("littoral-08", "Avis de transport sur une table", coast, 333, "nika_sadradze",
    "Deux photos de l'avis circulent, mais elles ne montrent pas toutes la date. La rédaction appelle l'exploitant avant d'annoncer un changement d'horaires.",
    { keywords: "avis transport horaires document" });
  report("littoral-09", "Promenade du littoral en fin de journée", coast, 349, "giorgi_chez_moi",
    "En rentrant, j'ai vu les terrasses ouvertes sur la promenade. Ce n'est pas un relevé de toute la côte, juste ce que j'ai sous les yeux.",
    { keywords: "littoral promenade cafés vie quotidienne" });
  report("carte-services", "Services civils du district : carte de contexte", coast, 205, "bassin_observatoire",
    "Cette carte schématique distingue les services du littoral et ceux de l'intérieur. Elle ne montre ni les véhicules du fil, ni une fermeture confirmée.",
    { map: true, keywords: "carte services transports littoral" });

  const dailyMedia = [
    ["Station-service de quartier", "carbu_minute marches_energie eco_matin", "carburant gazole station"],
    ["File d'attente dans un foyer de cinéma", "sorties_ecrans agenda_municipal soirees_orvale", "cinéma sortie film"],
    ["Pesée des légumes sur un marché", "panier_conso cuisine_du_jour vie_locale aya_cuisine", "marché courses prix"],
    ["Piste cyclable séparée et vélo de ville", "velo_ville camille_cyclable", "vélo piste mobilité"],
    ["Entrée d'une pharmacie de quartier", "sante_pratique", "santé pharmacie"],
    ["Échauffement sur un terrain amateur", "stade_direct yannis_sport leo_tribunes", "football match stade"],
    ["Petit comptoir de retrait de colis", "colis_services laure_quotidien", "livraison colis relais"],
    ["Cartables dans un couloir d'école", "classe_connectee fil_des_parents laure_quotidien", "école collège rentrée"],
    ["Joueur devant un écran dans son salon", "sorties_ecrans conso_numerique julia_pixels lina_manalive", "GTA VI jeux vidéo console"]
  ];
  dailyMedia.forEach(([title, handles, keywords], index) => {
    const id = `reportage-vie-locale-0${index + 1}`;
    const media = {
      asset: `m4-${id}.jpg`, title, group: "Actualité quotidienne · Culture, transport et consommation",
      kind: "photo", fixedOnly: true, daily: true,
      handles: handles.split(" ").map((handle) => "@" + handle),
      keywords: keywords.split(" ")
    };
    if (index === 8) media.feedText = { normal: ["GTA VI : entre les clips de jeu et les images sorties de leur contexte, je préfère vérifier l'origine avant de repartir avec une théorie."] };
    scenario.mediaLabels.push(media);
    mediaBank.set(id, media);
  });
  scenario.volume += scenario.fixedPosts.length - initialPostCount;
})();
