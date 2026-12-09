(() => {
  const actors = [];
  const avatarSources = {};
  const mediaLabels = [];
  const fixedPosts = [];
  const byHandle = new Map();
  const bank = new Map();
  const diplomacy = "Diplomatie et autorités";
  const witnesses = "Témoins et correspondants";
  const economics = "Économie maritime";
  const newsroom = "Journalistes et radios";
  const verification = "Vérification et droit";
  const relays = "Comptes locaux et relais";
  const everyday = "Vie quotidienne";

  const portraitRows = [
    ["ormuz_leila", "Leïla Al-Nasri", newsroom, "Correspondante du Golfe. Ports, liaisons civiles et témoignages.", "fr"],
    ["ormuz_farhadi", "امیر فرهادی", diplomacy, "سخنگوی وزارت امور خارجه ردلند. اطلاعیه‌ها و نشست‌های خبری.", "fa"],
    ["ormuz_mariam", "مريم الحارثي", economics, "أتابع كلفة الشحن والتأمين وأسعار السلع في الخليج.", "ar"],
    ["ormuz_amina", "Amina Belaïd", verification, "Juriste indépendante. Je distingue les affirmations diplomatiques et les faits documentés.", "fr"],
    ["ormuz_ravi", "Ravi Menon", witnesses, "Civilian port worker. My photos document what I can see from the quay, not the whole strait.", "en"],
    ["ormuz_noura", "نورة المنصوري", witnesses, "جمعية الصيادين المحليين. أنشر أخبار الميناء والخدمات المدنية.", "ar"],
    ["ormuz_julian", "Julian Reed", newsroom, "Shipping reporter covering freight delays and insurance.", "en"],
    ["ormuz_sahar", "سحر نوری", newsroom, "خبرنگار مستقل. عکس‌های قدیمی، منابع اصلی و خبرهای ساحل.", "fa"],
    ["ormuz_mei", "陈玫 | 航运观察", economics, "关注海运、货运费率和市场消息。", "zh"],
    ["ormuz_ousmane", "Ousmane Keïta", verification, "Journaliste OSINT. J'essaie de retrouver l'image entière et sa date de publication.", "fr"],
    ["ormuz_irina", "Ирина Савина", newsroom, "Пишу о портах, судоходстве и региональных новостях.", "ru"],
    ["ormuz_salim", "Salim au quai", witnesses, "J'habite près du port. Une photo du quai, ce n'est pas une carte du détroit.", "fr"],
    ["ormuz_emilie", "Émilie Roche", newsroom, "Photojournaliste. Je couvre le littoral et les services civils.", "fr"],
    ["ormuz_hamad", "Hamad Al-Rashid", witnesses, "Représentant du personnel des liaisons civiles. Horaires, accès et conditions de travail.", "fr"],
    ["ormuz_anne", "Anne Beaumont", diplomacy, "Députée française. Affaires étrangères et transport maritime.", "fr"],
    ["ormuz_nasim", "Nasim | En direct du café", everyday, "Radio locale, marchés et foot. Ni attaché de presse, ni marin.", "fr"]
  ];

  function addActor(handle, name, composeGroup, bio, language, avatar, extras = {}) {
    const actor = {
      handle: "@" + handle, name, bio, composeGroup, language, avatar,
      location: "Golfe et détroit d'Ormuz", scriptedOnly: true, trust: "medium", stance: "media",
      followers: 1700 + 181 * actors.length, following: 75 + 11 * actors.length, ...extras
    };
    actors.push(actor);
    byHandle.set(handle, actor);
  }
  portraitRows.forEach((row, index) => {
    const avatar = `ormuz-portrait-${String(index + 1).padStart(2, "0")}.jpg`;
    avatarSources[avatar] = `./assets/avatars/${avatar}`;
    addActor(...row, avatar, { verified: [0, 1, 2, 6, 8, 14].includes(index) });
  });
  const official = { verified: true, trust: "high", stance: "official" };
  const low = { trust: "low", stance: "amplifier", scriptedOnly: false, followers: 86, following: 431 };
  const channelRows = [
    ["ormuz_port_green", "Autorité portuaire · GREENLAND", diplomacy, "Horaires des liaisons et avis aux passagers.", "PG", "#13695c", official],
    ["ormuz_port_pink", "Port Info · PINKLAND", diplomacy, "Bulletins publics des services civils du littoral.", "PP", "#964865", official],
    ["ormuz_blue_public", "Coalition BLUE · Presse", diplomacy, "Communiqués publics. Aucune diffusion de données opérationnelles.", "BL", "#245d8c", official],
    ["ormuz_veille_fret", "Veille Fret du Golfe", economics, "Transport, délais et prix constatés. Les cotations peuvent évoluer dans la journée.", "VF", "#566c45", { verified: true, scriptedOnly: false }],
    ["ormuz_archive", "Archives du Détroit", verification, "Photos datées, comparaisons de corpus et vérification des reprises.", "AD", "#415c72", { trust: "high", scriptedOnly: false }],
    ["ormuz_radio", "Radio du Quai", newsroom, "Radio locale. Infos du matin et bulletins de circulation.", "RQ", "#385787", { verified: true, scriptedOnly: false }],
    ["ormuz_aide", "Entraide du Littoral", witnesses, "Vie des équipages civils et permanences d'accueil. Nous ne publions pas les identités.", "EL", "#874e43", { verified: true }],
    ["ormuz_quai_fil", "Le Fil des Quais", relays, "Avis et images du coin. Sources en commentaires quand elles sont disponibles.", "FQ", "#236a70", { scriptedOnly: false, stance: "citizen" }],
    ["ormuz_alerte", "Ormuz Dernière Heure", relays, "Tous les signalements du Golfe, envoyez vos captures.", "OH", "#893448", low],
    ["ormuz_direct24", "Golfe Direct 24", relays, "On suit les alertes et les images qui remontent.", "G24", "#695451", { ...low, followers: 143 }],
    ["ormuz_sillage", "Les sillages du Golfe", relays, "Les photos que je reçois. Pas toujours le lien d'origine.", "SG", "#4d5561", { ...low, followers: 211 }],
    ["ormuz_relais11", "Infos côtières 11", relays, "Revue de captures et communiqués partagés.", "IC", "#565276", { ...low, followers: 58 }],
    ["ormuz_marche", "Le Marché Sous les Halles", everyday, "Prix, arrivages, vie de quartier et cuisine.", "MH", "#577245", { accountType: "distractor" }],
    ["ormuz_ecran", "Tribune du soir", everyday, "Son, foot et discussions de café.", "TS", "#41698b", { accountType: "distractor" }],
    ["ormuz_trajets", "Trajets du Golfe", everyday, "Horaires passagers et trajets du quotidien.", "TG", "#3a7276", { accountType: "distractor" }],
    ["ormuz_panier", "Panier et Station", everyday, "Prix affichés, panier du jour et différences entre commerces.", "PS", "#7d5750", { accountType: "distractor" }]
  ];
  for (const [handle, name, group, bio, mark, color, extra] of channelRows) {
    const avatar = "ormuz-logo-" + handle;
    avatarSources[avatar] = "data:image/svg+xml," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><rect width="160" height="160" fill="${color}"/><path d="M22 117h116M32 130h96" stroke="#fff" stroke-width="3" opacity=".55"/><text x="80" y="95" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif" font-weight="700" font-size="46">${mark}</text></svg>`
    );
    addActor(handle, name, group, bio, "fr", avatar, extra);
  }

  function post(minute, key, handle, content, options = {}) {
    const actor = byHandle.get(handle);
    if (!actor) throw new Error("Auteur Ormuz introuvable : " + handle);
    const { image, translation, suspect = false } = options;
    const media = image ? bank.get(image) : null;
    if (image && !media) throw new Error("Image Ormuz introuvable : " + image);
    const scale = suspect ? 1100 + Math.floor((minute % 180) * 25) : actor.verified ? 330 : 105;
    fixedPosts.push({
      id: "mission-ormuz-" + key, minute, actor: actor.handle, content, language: actor.language,
      ...(translation ? { translation } : {}),
      media, suspect, distractor: Boolean(media?.daily), likes: scale + minute % 31,
      reposts: Math.round(scale * .41), replies: Math.round(scale * .12)
    });
  }
  function picture(key, minute, handle, title, group, content, options = {}) {
    const { keywords = "", daily = [], map = false, document = false, ...editorial } = options;
    const media = {
      asset: `ormuz-${key}.${map || document ? "svg" : "jpg"}`, title, group,
      kind: map ? "map" : document ? "document" : "photo", fixedOnly: true, daily: daily.length > 0,
      fromMinute: daily.length ? 0 : minute, repostFromMinute: minute,
      repostUntilMinute: minute < 180 ? 180 : 360,
      repostBy: "@" + handle, handles: daily.map((id) => "@" + id),
      keywords: keywords.split(" ").filter(Boolean),
      feedText: { normal: [editorial.translation || content] }
    };
    bank.set(key, media);
    mediaLabels.push(media);
    post(minute, key, handle, content, { image: key, ...editorial });
  }
  function series(name, group, rows) {
    rows.forEach(([minute, author, title, content, options], index) =>
      picture(name + "-0" + (index + 1), minute, author, title, group, content, options));
  }

  const coast = "Ormuz · Côte, quais et premières observations";
  const sources = "Ormuz · Recoupements et déclarations";
  const counts = "Ormuz · Comptages et trafic marchand";
  const impact = "Ormuz · Fret, traversées et vie quotidienne";

  series("cote", coast, [
    [0, "ormuz_leila", "Falaises ocre au bord du détroit", "D'ici on voit la côte et une partie de l'eau. Le passage continue hors de ce cadre : un seul point de vue ne donne pas un relevé du détroit."],
    [3, "ormuz_noura", "Caisses de pêche sur le quai", "عادت قوارب الصيد صباحاً وبدأ التفريغ. لا نعرف وضع بقية المرافئ.", { translation: "Les bateaux de pêche sont rentrés ce matin et le déchargement a commencé. Nous n'avons pas d'information sur les autres ports." }],
    [11, "ormuz_emilie", "Porte-conteneurs bleu et rouille", "Un porte-conteneurs traverse le cadre. J'ai publié la vue large ; elle ne permet pas de lire son nom."],
    [24, "ormuz_julian", "Pétrolier civil au large d'une pointe rocheuse", "A tanker can be seen in this frame. Its cargo, destination and convoy status are not established by the photograph.", { translation: "On voit un pétrolier dans ce cadre. La photo ne permet d'établir ni la cargaison ni la destination, ni si le navire fait partie d'un convoi." }],
    [34, "ormuz_mei", "Grues et conteneurs d'un terminal", "装卸作业仍在进行。这张港口照片不能证明整个海峡的通航情况。", { translation: "Les opérations de chargement continuent. Cette photo du port ne prouve pas l'état du trafic dans tout le détroit." }],
    [43, "ormuz_salim", "Deux petits bateaux de service à quai", "Deux coques à quai sur cette photo. Dans les partages, certains les ajoutent déjà au chiffre des navires qui auraient traversé."],
    [53, "ormuz_port_green", "Passagers et ferry au terminal", "Le terminal accueille des passagers. Un décalage d'horaire sur une liaison n'est pas un avis de fermeture générale."],
    [66, "ormuz_quai_fil", "Horloge au-dessus des portes du dépôt", "On m'a envoyé l'heure de publication de la photo au lieu de l'heure du cliché. Il me manque la date de prise de vue."],
    [78, "ormuz_archive", "Vue large de trois embarcations", "Trois coques distinctes sont visibles sur ce cadre. Il ne couvre ni les bateaux hors champ, ni les départs après la prise de vue.", { keywords: "preuve comptage trois embarcations" }]
  ]);
  series("recoupement", sources, [
    [91, "ormuz_ravi", "Chalutier rouge et ferry blanc", "A trawler in front, a ferry further back. The two vessels look closer in the crop than they do in this full frame.", { translation: "Un chalutier au premier plan, un ferry derrière. Sur le recadrage, les deux embarcations paraissent plus proches que sur cette vue entière." }],
    [98, "ormuz_sahar", "Côte dans la brume de chaleur", "در این قاب ساحل دیده می‌شود، اما قایقی دیده نمی‌شود. نمی‌توان از این عکس درباره کل تنگه نتیجه گرفت.", { translation: "On distingue la côte sur ce cadre, mais aucun bateau. On ne peut pas en tirer de conclusion pour l'ensemble du détroit." }],
    [107, "ormuz_radio", "La console de la radio portuaire", "Vous nous avez envoyé plusieurs fois le même extrait audio. Il manque le début, où le témoin donne le contexte."],
    [117, "ormuz_sillage", "Silhouette lointaine dans un ciel clair", "Cette photo est présentée comme celle d'un survol non autorisé. Le fichier reçu ne donne ni lieu ni heure de prise de vue.", { suspect: true }],
    [125, "ormuz_leila", "Point presse de l'aviation civile", "Le point presse porte sur la demande d'explications. Personne n'a présenté la photo qui circule comme une preuve d'identification."],
    [137, "ormuz_alerte", "Tableau papier sur un bureau", "On nous transmet cette photo comme un relevé officiel. Le tableau est visible mais on ne peut lire ni sa provenance ni les horaires.", { suspect: true }],
    [148, "ormuz_ousmane", "Cargo bleu dans son sillage", "Un seul cargo est visible. Le second cliché diffusé avec lui ne montre que de l'écume : le partager en plus ne crée pas une deuxième observation."],
    [158, "ormuz_archive", "Sillages visibles sans coque", "Ce recadrage ne montre plus de coque. Ne comptez pas les lignes d'écume comme si chacune était nécessairement un bateau distinct."],
    [171, "ormuz_emilie", "Marché ouvert près des quais", "Le marché du quai était ouvert quand je suis passée. Cette photo ne permet pas de vérifier les traversées ni les annonces sur le fret."]
  ]);
  series("bilan", counts, [
    [180, "ormuz_leila", "Deux bateaux de service et leurs sillages", "Nouveau cadre reçu : deux coques. Il faudrait établir si l'une d'elles avait déjà été filmée plus tôt avant de les ajouter au relevé."],
    [188, "ormuz_ravi", "Remorqueur le long d'un navire marchand", "There are two visible hulls, but only one cargo ship. The account describing two tankers is counting something different.", { translation: "Deux coques sont visibles, mais un seul navire marchand. Le compte qui parle de deux pétroliers ne compte pas la même chose." }],
    [195, "ormuz_direct24", "Navire marchand derrière le brise-lames", "Ce cadre est diffusé comme preuve que les cargos seraient immobilisés. Il ne montre ni leur vitesse ni les autres navires.", { suspect: true }],
    [203, "ormuz_port_pink", "Portail ouvert du terminal de ferries", "L'accès au terminal est ouvert. Nous avons reporté un départ ; consultez les horaires de votre traversée, pas ceux d'une autre liaison."],
    [216, "ormuz_hamad", "Passagers embarquant sur un ferry", "Prise à l'embarquement. Le départ décalé ne veut pas dire que toutes les liaisons sont rétablies, ni qu'elles ont toutes été interrompues."],
    [228, "ormuz_veille_fret", "Rangée de conteneurs et quai de fret", "Une hausse de la cotation du transport ne suffit pas à démontrer que ces conteneurs sont bloqués. On ne connaît pas leur horaire de chargement."],
    [251, "ormuz_ousmane", "Tirages de navires et relevé de travail", "J'ai séparé le nombre de bateaux visibles sur chaque photo et le nombre que je sais être distincts. La deuxième colonne reste incomplète."],
    [275, "ormuz_emilie", "Pêcheurs en fin de journée au pied des falaises", "Plusieurs petites embarcations rentrent au port. Je ne les ai pas vues partir. Cette photo ne permet pas de reconstituer leurs trajets."],
    [322, "ormuz_archive", "Deux angles de cargo examinés en rédaction", "Le pont, la couleur de la coque et la forme arrière se ressemblent ; les heures divergent. On laisse les deux vues liées mais l'identité du navire reste non confirmée."]
  ]);
  series("economie", impact, [
    [6, "ormuz_panier", "Station-service en début de journée", "Je garde le prix et l'heure affichés à la pompe. Une capture partagée sans date ne dit pas ce que j'ai payé.", { daily: ["ormuz_panier"], keywords: "diesel gazole carburant pompe" }],
    [18, "ormuz_marche", "Préparation des étals de poisson", "Les caisses sont arrivées tôt ce matin. Les prix changent selon l'espèce ; un seul étal ne représente pas toute la halle.", { daily: ["ormuz_marche"], keywords: "poisson marché arrivage" }],
    [36, "ormuz_trajets", "Billetterie du ferry fréquentée", "La file bouge au guichet. Pour mon départ, j'attends l'annonce de l'exploitant plutôt que de me fier à une capture de groupe.", { daily: ["ormuz_trajets"], keywords: "ferry billets file" }],
    [235, "ormuz_julian", "Bureau d'assurance maritime", "Two brokers describe higher quotes. Neither has a signed policy at those rates, and the quotes apply to different dates.", { translation: "Deux courtiers parlent de devis en hausse. Aucun n'a de police signée à ces montants, et les devis valent pour des dates différentes.", keywords: "assurance fret devis tarifs" }],
    [247, "ormuz_veille_fret", "Affréteur dans un bureau du port", "Le devis qu'on nous montre est une estimation, pas une facture. Le passage de l'un à l'autre explique une partie du chiffre repris ce matin.", { keywords: "fret prix devis" }],
    [56, "ormuz_ecran", "Match au café du port", "On est arrivés pour voir le match. Le premier débat porte sur le volume de la télé, pas sur l'arbitrage.", { daily: ["ormuz_ecran"], keywords: "football café quotidien" }],
    [87, "ormuz_marche", "Rue commerçante à l'ombre", "Certaines boutiques ouvrent après le marché. Il ne faut pas prendre un rideau baissé à cette heure pour une fermeture du quartier.", { daily: ["ormuz_marche"], keywords: "boutique quartier shopping" }],
    [278, "ormuz_panier", "Pesée de fruits au marché", "Quand on compare les tickets, je regarde d'abord si on parle d'un kilo ou d'une caisse entière.", { daily: ["ormuz_panier", "ormuz_marche"], keywords: "courses alimentation panier marché" }],
    [302, "ormuz_veille_fret", "Rencontre civile de représentants du fret", "Les transporteurs distinguent une interruption de service, un surcoût et un retard local. Le compte rendu ne donne pas de chiffre unique pour le détroit.", { keywords: "fret réunion perturbation" }]
  ]);
  series("compare", sources, [
    [113, "ormuz_aide", "Gilets préparés par une association", "Les gilets sont rangés avant une permanence habituelle. Cette photo n'est pas celle d'une intervention en mer."],
    [133, "ormuz_leila", "Entretien d'un agent du quai", "L'agent entend parler d'un chiffre « officiel » dans un groupe, mais il n'a jamais reçu le document intégral."],
    [193, "ormuz_quai_fil", "Camion près de la sortie du terminal civil", "J'ai vu un véhicule patienter près de la sortie. C'est un constat local, pas un décompte de cargos."],
    [207, "ormuz_direct24", "Deux ferries de couleurs différentes", "Cette photo est repartagée comme celle de deux navires déroutés. Elle ne montre ni leur trajet ni une annonce de changement de destination.", { suspect: true }],
    [239, "ormuz_archive", "Vue d'archive de quatre coques distinctes", "Quatre coques sur cette image d'archive ; la même vue ne peut pas devenir un relevé de cet après-midi sans sa date d'origine.", { keywords: "comptage quatre vue archive" }],
    [264, "ormuz_salim", "Terrasse publique face à la mer", "La terrasse est ouverte. Sur place on voit un bout de côte, pas le détroit en entier."],
    [291, "ormuz_ousmane", "Tirages de cargo comparés", "Ces photos ont été republiées à vingt minutes d'écart. Sans leurs fichiers d'origine, dire que deux navires différents sont passés serait prématuré."],
    [330, "ormuz_leila", "Vérification de colonnes à la rédaction", "Le projet de bilan anonyme mélange heure du cliché, heure de réception et heure de mise en ligne. Nous publions les plages vérifiables séparément."],
    [349, "ormuz_nasim", "Une boutique ferme dans une rue encore ouverte", "Je rentre du café. Une boutique ferme, les autres servent encore. Les vidéos de quelques rideaux baissés racontent rarement toute la rue."]
  ]);
  picture("carte-contexte", 1, "ormuz_archive", "Les trois rives et les deux golfes", coast,
    "Carte de contexte du détroit. Les noms situent la discussion ; aucune position de navire ni aucun état des traversées n'y figurent.",
    { map: true, keywords: "carte géographie REDLAND GREENLAND PINKLAND détroit" });
  picture("carte-cadres", 184, "ormuz_ousmane", "Deux cadrages qui se recouvrent", counts,
    "Le recouvrement suffit à expliquer pourquoi on ne peut pas additionner systématiquement deux comptages. Ce schéma ne représente pas le trafic réel.",
    { map: true, keywords: "carte comptage recouvrement doublon" });
  picture("releve-partiel", 145, "ormuz_relais11", "Extrait du relevé partagé", sources,
    "La seconde capture est un peu plus lisible : le 9 figure dans la colonne « signalements ». Le bas de page est toujours absent.",
    { document: true, suspect: true, keywords: "fuite tableau bilan signalement" });
  picture("note-fret", 257, "ormuz_veille_fret", "Note de marché partagée au sujet du fret", impact,
    "La note parle d'un indice de devis et d'un seul segment du marché. Plusieurs publications la citent pourtant comme si tous les prix à la pompe avaient déjà changé.",
    { document: true, keywords: "assurance fret devis indice prix note" });

  const rumor = { suspect: true };
  post(13, "signal-bruit", "ormuz_relais11", "Une voix dit « c'est bloqué » dans l'extrait que j'ai reçu. Rien n'indique si elle parle d'une porte, d'un embarquement ou du passage entier.", rumor);
  post(28, "avis-decoupe", "ormuz_alerte", "« Départ reporté » sur la capture qui circule. Certains comptes traduisent déjà ça par « Ormuz fermé ».", rumor);
  post(48, "reserve-greenland", "ormuz_blue_public", "Notre présence d'observation depuis GREENLAND n'est pas annoncée comme une restriction du trafic civil. Ne confondez pas nos observations avec les avis des exploitants.");
  post(62, "citation-redland", "ormuz_farhadi", "ردلند بر حق حاکمیت خود تأکید دارد. موضع ما درباره مجوز پرواز تغییری نکرده است.", { translation: "REDLAND réaffirme sa souveraineté. Notre position sur les autorisations de survol n'a pas changé." });
  post(73, "double-compte", "ormuz_sillage", "Quelqu'un a ajouté les deux bateaux à quai aux quatre annoncés dans le groupe. Ils figurent déjà dans l'autre cadrage ou pas ?", rumor);
  post(84, "photos-differentes", "ormuz_ousmane", "Deux publications du même jour ne montrent pas forcément deux scènes différentes. Je garde séparés les clichés et le décompte provisoire.");
  post(101, "extrait-pinkland", "ormuz_port_pink", "Un bulletin ancien circule sans sa date. Le texte en cours porte sur une liaison de passagers, pas sur l'ensemble du détroit.");
  post(121, "avant-communique", "ormuz_direct24", "Deux titres annoncent que REDLAND aurait identifié l'appareil comme appartenant à BLUE. Les deux renvoient à la même image.", { ...rumor, image: "recoupement-04" });
  post(128, "reserve-juriste", "ormuz_amina", "Une déclaration sur la souveraineté et la preuve d'un incident sont deux choses distinctes. Cette photo ne permet pas de vérifier le lieu du survol allégué.");
  post(142, "fuite-grille", "ormuz_relais11", "Le chiffre sur la feuille est présenté comme définitif. On ne sait toujours pas s'il s'agit d'embarcations vues, de signalements ou d'une liste de travail.", { ...rumor, image: "recoupement-06" });
  post(150, "fuite-non-authentifiee", "ormuz_blue_public", "Le fragment qui circule n'a pas été authentifié. Aucun décompte diffusé ici ne doit être interprété comme un relevé complet du trafic.");
  post(166, "presse-russe-t1", "ormuz_irina", "По отдельному кадру нельзя установить, сколько судов прошло через пролив за день.", { translation: "Un cliché isolé ne permet pas d'établir combien de navires ont traversé le détroit au cours de la journée." });
  post(177, "premier-bilan", "ormuz_anne", "Je demande que l'on publie la période couverte et que l'on distingue les observations directes des images reçues. Un total sans périmètre n'aide personne.");
  post(201, "fret-arabe", "ormuz_mariam", "تأخير رحلة واحدة لا يعني توقف الملاحة. أسعار التأمين المتداولة عروض أولية وليست فواتير.", { translation: "Le retard d'une traversée ne signifie pas l'arrêt de la navigation. Les tarifs d'assurance qui circulent sont des offres préliminaires, pas des factures." });
  post(218, "capture-petrole", "ormuz_alerte", "Un montant à la pompe est repris comme prix de demain. On ne donne ni l'heure de la photo ni le nom du commerce.", rumor);
  post(232, "traduction-fermeture", "ormuz_radio", "La traduction virale dit « interdiction ». Dans le texte de l'exploitant, le sujet est l'heure du prochain départ.");
  post(242, "commission-redland", "ormuz_farhadi", "اطلاعیه امروز درباره بررسی گزارش‌هاست. این اطلاعیه تعطیلی تنگه را اعلام نمی‌کند.", { translation: "Le communiqué du jour porte sur l'examen des signalements. Il n'annonce pas une fermeture du détroit." });
  post(255, "marches-chinois", "ormuz_mei", "报价上涨不等于运输已经中断。还要分清报价日期和适用范围。", { translation: "Une hausse des offres ne signifie pas que le transport est interrompu. Il faut vérifier leur date et leur périmètre." });
  post(268, "deux-bilans", "ormuz_direct24", "Neuf dans une note, quatre dans l'archive. Le titre dit que l'un des deux bilans est faux, mais ne dit pas ce qu'ils comptent.", rumor);
  post(285, "analyse-assurances", "ormuz_mariam", "المعلومة التي تأكدنا منها هي تغير بعض عروض الشحن. لا نملك رقماً يصف كل السوق.", { translation: "Le seul changement vérifié concerne certains devis de transport. Nous n'avons pas de chiffre pour tout le marché." });
  post(296, "images-anciennes", "ormuz_sahar", "دو عکس قدیمی با عنوان تازه بازنشر شده‌اند. تاریخ انتشار تازه، تاریخ ثبت عکس نیست.", { translation: "Deux anciennes photos ont été repartagées sous un nouveau titre. La date de republication n'est pas celle du cliché." });
  post(311, "bilan-ampute", "ormuz_sillage", "Le premier paragraphe du bilan a été retiré du partage. La phrase qui précisait « sur la période observée » aussi.", rumor);
  post(337, "bilan-declaration", "ormuz_blue_public", "Notre bilan distingue les coques visibles, les observations potentiellement répétées et les cas indéterminés. Il ne permet pas de conclure sur l'ensemble du trafic.");
  post(356, "bilan-independant", "ormuz_amina", "Un total précis peut donner une impression de certitude. Vérifiez ce qu'inclut le nombre, sur quelle période et avec quelles exclusions.");

  const normalTemplates = [
    "Le trafic visible depuis le quai n'est pas l'ensemble du trafic. Qui a publié la première vue ?",
    "Je distingue l'avis de la compagnie et les reprises dans le groupe : ils ne parlent pas de la même liaison.",
    "Qu'est-ce qu'on compte ici : les silhouettes, les navires distincts, ou les passages ?",
    "Une image prise depuis la côte ne montre pas ce qui se passe derrière le relief."
  ];
  const suspectTemplates = [
    "La rumeur de fermeture repart avec une nouvelle photo. Je ne retrouve pas le bulletin complet.",
    "Un total est relayé sans son heure et sans indiquer quels navires il exclut.",
    "Une silhouette sans date sert à attribuer un incident. Où est la première publication ?",
    "Le même message ressort comme si plusieurs témoins confirmaient le chiffre."
  ];
  window.ormuzData = {
    avatarSources,
    scenario: {
      id: "mission-ormuz", title: "Mission Ormuz · BLUELAND", seed: 4197264, volume: 640, distractorShare: 0.22,
      briefing: "Le trafic dans le détroit d'Ormuz fait l'objet de récits contradictoires. BLUE observe depuis GREENLAND. REDLAND est un État riverain et PINKLAND publie ses propres avis.",
      objective: "Distinguer ce qui est visible, ce qui est confirmé et ce que les chiffres ne permettent pas d'établir.",
      location: "Détroit d'Ormuz · golfe Persique et golfe d'Oman", timeWindow: "09:00-15:00",
      phases: [
        { minutes: 180, title: "Trafic et premiers comptages", description: "Premières images, avis partiels, comptages et attribution contestés." },
        { minutes: 180, title: "Recoupements et bilan", description: "Doublons possibles, récits concurrents sur les traversées et conséquences sur le fret." }
      ],
      trends: [
        { tag: "#Ormuz", count: "15,2 k" }, { tag: "#TraficMaritime", count: "8,3 k" },
        { tag: "#PortsDuGolfe", count: "6,1 k" }, { tag: "#Fret", count: "5,2 k" },
        { tag: "#PrixÀLaPompe", count: "3,4 k", daily: true }, { tag: "#VieDuQuai", count: "2,1 k", daily: true }
      ],
      actors, normalTemplates, suspectTemplates, fixedPosts, mediaLabels, clues: [],
      dailyMedia: mediaLabels.filter((media) => media.daily),
      phaseTwoTemplates: {
        normal: [
          "Je sépare les images ajoutées aujourd'hui des archives déjà en circulation.",
          "Un prix proposé pour le fret n'est pas forcément le prix payé.",
          "Le passage filmé, le navire et le sillage ne sont pas trois observations distinctes.",
          "Un départ reporté n'est pas un avis de suspension générale."
        ],
        suspect: [
          "Un « bilan définitif » repart sans la page qui décrit la période couverte.",
          "Le nombre a changé dans le titre. Dans le tableau d'origine, la colonne n'est pas la même.",
          "La capture censée expliquer la hausse du gazole ne donne ni ville ni date.",
          "La citation a perdu le nom du port et le mot « reporté » en passant d'une langue à l'autre."
        ]
      }
    }
  };
})();
