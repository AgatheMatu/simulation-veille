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
  const politics = "Présidences et campagne française";
  const aid = "ONG et représentants";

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
  const additionalPortraits = {
    debat: [
      ["ormuz_vaudrin", "Élise Vaudrin", politics, "Candidate à la présidentielle française du scénario. Affaires européennes et diplomatie.", "fr"],
      ["ormuz_kerzel", "Romain Kerzel", politics, "Candidat à la présidentielle française du scénario. Finances publiques et industrie.", "fr"],
      ["ormuz_len", "Nadia Belkacem-Lenoir", politics, "Candidate à la présidentielle française du scénario. Contrôle parlementaire et protection des civils.", "fr"],
      ["ormuz_sorel", "Étienne Sorel", politics, "Candidat à la présidentielle française du scénario. Souveraineté et politique extérieure.", "fr"],
      ["ormuz_vincen", "Marta Vincen", politics, "Présidente de Bellorie. Déclarations publiques et diplomatie commerciale.", "fr"],
      ["ormuz_mehran", "کامران مهران", politics, "رئیس‌جمهور ردلند. مواضع رسمی و سخنرانی‌ها.", "fa"],
      ["ormuz_morley", "Caleb Morley", politics, "President of Westmere. Public statements and diplomatic announcements.", "en"],
      ["ormuz_naruse", "Aki Naruse", politics, "President of Akishima. Public statements on maritime commerce and consular affairs.", "en"],
      ["ormuz_valmont", "Claire Valmont", diplomacy, "Ambassadrice de France auprès de GREENLAND dans l’exercice.", "fr"],
      ["ormuz_navidi", "داریوش نویدی", diplomacy, "سفیر ردلند در گرینلند. اطلاعیه‌های دیپلماتیک.", "fa"],
      ["ormuz_kindi", "لينا الكندي", diplomacy, "سفيرة غرينلاند. بيانات عامة وشؤون قنصلية.", "ar"],
      ["ormuz_rawi", "يوسف الراوي", diplomacy, "سفير بينكلاند. الشؤون القنصلية والنقل المدني.", "ar"],
      ["ormuz_haddad", "سميرة حداد", aid, "متحدثة باسم جمعية جسور الساحل. أخبار الركاب وخدمات المساعدة المدنية.", "ar"],
      ["ormuz_ndiaye", "Chloé N’Diaye", aid, "Coordinatrice de Secours des Quais. Permanences, passagers et équipages civils.", "fr"],
      ["ormuz_pradhan", "Ilyas Pradhan", aid, "Legal adviser at the Seafarers Support Network. Crew welfare and verified public notices.", "en"],
      ["ormuz_mercier", "Élodie Mercier", aid, "Bénévole des Permanences du Littoral. Je relaie les horaires du point d'accueil.", "fr"]
    ],
    terrain: [
      ["ormuz_kiani", "پریسا کیانی", newsroom, "خبرنگار مستقل هوانوردی. منبع عکس و تاریخ آن را بررسی می‌کنم.", "fa"],
      ["ormuz_masri", "فارس المصري", verification, "أتابع صور الطيران المدني والأخبار المتداولة حولها.", "ar"],
      ["ormuz_robin", "Éva Robin", verification, "Archiviste photo. Je cherche les publications originales plutôt que leurs captures.", "fr"],
      ["ormuz_walsh", "Theo Walsh", verification, "Radio fact-checker. I distinguish a quote from its meaning in context.", "en"],
      ["ormuz_nour", "خالد نور", newsroom, "صحافي محلي. أخبار الميناء والسوق والبلدية.", "ar"],
      ["ormuz_liu", "刘雯 | 海运专栏", economics, "航运与保险记者。关注价格、时效和消息来源。", "zh"],
      ["ormuz_baranova", "Мила Баранова", newsroom, "Политический корреспондент. Пишу о заявлениях и региональных переговорах.", "ru"],
      ["ormuz_yeganeh", "نیلوفر یگانه", newsroom, "گوینده اخبار عمومی. گفت‌وگوها و نشست‌های خبری ردلند.", "fa"],
      ["ormuz_villareal", "Ramon Villareal", witnesses, "Seafarers' community representative. Civilian crew accounts and port services.", "en"],
      ["ormuz_busaidi", "هناء البوسعيدي", witnesses, "أمثل عمال المرفأ. أتابع ظروف العمل وخدمات الركاب.", "ar"],
      ["ormuz_farih", "Malik Farih", economics, "Chroniqueur économie. Devis, factures et délais : je garde les trois colonnes distinctes.", "fr"],
      ["ormuz_delmas", "Marianne Delmas", newsroom, "Journaliste politique. Je couvre les campagnes et leurs reprises des affaires étrangères.", "fr"],
      ["ormuz_said", "Nassim Said", witnesses, "Des nouvelles du quartier depuis les quais. Mes photos ne montrent qu'un angle.", "fr"],
      ["ormuz_hadi", "ريما الهادي", witnesses, "أنقل أخبار السوق والحي، ولا أتحدث باسم الميناء.", "ar"],
      ["ormuz_legoff", "Simon Le Goff", verification, "Chroniqueur aéronautique. Une silhouette reconnaissable ne donne ni l'heure ni le lieu.", "fr"],
      ["ormuz_stclair", "Béatrice Saint-Clair", newsroom, "Rédactrice en chef. Nous publions ce que nous pouvons attribuer et ce qui reste à confirmer.", "fr"]
    ],
    crise: [
      ["ormuz_sofia_masri", "صوفيا المصري", newsroom, "صحافية دولية. أتابع البيانات الرسمية وأقارنها بتقارير الميدان.", "ar"],
      ["ormuz_martel", "Félix Martel", newsroom, "Journaliste aviation. Communiqués, archives et suivi des enquêtes.", "fr"],
      ["ormuz_darvishi", "فرح درویشی", verification, "پژوهشگر تصویر. به دنبال نسخه اصلی عکس‌ها و تاریخ انتشارشان هستم.", "fa"],
      ["ormuz_qureshi", "Nabil Qureshi", verification, "Open-source researcher. I keep observations separate from claims about causes.", "en"],
      ["ormuz_valere", "Émilie Valère", politics, "Députée française. Contrôle parlementaire et protection des équipages civils.", "fr"],
      ["ormuz_saunier", "Karim Saunier", politics, "Porte-parole diplomatique français du scénario. Points publics et communiqués.", "fr"],
      ["ormuz_chase", "Daniel Chase", politics, "President of the Atlantic Republic of Ashford. Public briefings and diplomatic statements.", "en"],
      ["ormuz_rahmani", "سحر رحمانی", politics, "رئیس‌جمهور نَهریا. پیام‌ها و مواضع رسمی ریاست‌جمهوری.", "fa"],
      ["ormuz_rashidi", "آية الراشدي", diplomacy, "سفيرة منطقة الخليج لدى غرينلاند. الشؤون القنصلية والبحرية.", "ar"],
      ["ormuz_vallon", "André Vallon", diplomacy, "Ambassadeur de France auprès de PINKLAND dans l’exercice.", "fr"],
      ["ormuz_vaziri", "عمر وزیری", diplomacy, "سفیر ردلند در بینکلند. اطلاعیه‌های دیپلماتیک و پیام‌های عمومی.", "fa"],
      ["ormuz_tan", "June Tan", diplomacy, "Ambassador of the Republic of Ellandra. Trade and maritime diplomacy.", "en"],
      ["ormuz_esther", "Esther Mina", newsroom, "Maritime news presenter. I cover crews, transport costs and official notices.", "en"],
      ["ormuz_volkov", "Иван Волков", verification, "Проверяю первоисточники фотографий и время публичных заявлений.", "ru"],
      ["ormuz_younes", "أميرة يونس", aid, "أتحدث باسم جمعية مدنية لدعم عائلات البحارة والمسافرين.", "ar"],
      ["ormuz_benaim", "Léo Benaïm", newsroom, "Rédacteur indépendant. Archives de presse, traductions et rectificatifs.", "fr"]
    ],
    ais: [
      ["ormuz_belhadi", "Nadir Belhadi", verification, "Cofondateur de Vigie Pétrolière. Enquêtes en sources ouvertes sur le commerce maritime ; je publie aussi les corrections.", "fr"],
      ["ormuz_park", "Leena Park", verification, "Civilian satellite imagery analyst. I compare visual evidence with public vessel records.", "en"],
      ["ormuz_khalidi", "داليا الخالدي", newsroom, "صحافية بحرية. أتابع شركات الشحن، وأسأل عن مصدر الصور ووقت التقاطها.", "ar"],
      ["ormuz_coster", "Marc Coster", economics, "Ancien mécanicien de la marine marchande. Chroniques sur les équipages et les données de navigation.", "fr"]
    ],
    economie: [
      ["ormuz_salimah", "سليمة الراشدي", economics, "وزيرة الاقتصاد في غرينلاند. بيانات عن الواردات والمرافئ وحماية المستهلكين.", "ar"],
      ["ormuz_hargreaves", "Owen Hargreaves", economics, "Marine insurance director. Cargo cover, renewals and the cost of delays.", "en"],
      ["ormuz_narcel", "Claire Narcel", economics, "Directrice des achats d’énergie. Approvisionnements, contrats et stocks pour des industriels européens.", "fr"],
      ["ormuz_yun", "林韵 | Yun Lin", economics, "亚洲进口贸易协会物流负责人，关注液化天然气船期和采购合同。", "zh"]
    ]
  };
  for (const [family, rows] of Object.entries(additionalPortraits)) {
    rows.forEach(([handle, name, group, bio, language], index) => {
      const avatar = `ormuz-portrait-${family}-${String(index + 1).padStart(2, "0")}.jpg`;
      avatarSources[avatar] = `./assets/avatars/${avatar}`;
      addActor(handle, name, group, bio, language, avatar, {
        verified: group !== witnesses, trust: group === diplomacy || group === verification ? "high" : "medium",
        ...(group === politics ? { accountType: "political", followers: 43500 + index * 4175 } : {})
      });
    });
  }
  const poutinPortrait = "m4-portrait-recoupement-02.jpg";
  avatarSources[poutinPortrait] = `./assets/avatars/${poutinPortrait}`;
  addActor("ormuz_poutin", "Vladmir Poutin", politics,
    "Президент России в рамках учения. Публичные выступления и дипломатические заявления.",
    "ru", poutinPortrait, { accountType: "political", trust: "high", verified: true, followers: 128800 });
  const trompPortrait = "avatar_political_donald_tromp.jpg";
  avatarSources[trompPortrait] = `./assets/avatars/${trompPortrait}`;
  addActor("ormuz_tromp", "Donald Tromp", politics,
    "President of the United States in the exercise. Public statements on trade, energy and diplomacy.",
    "en", trompPortrait, { accountType: "political", trust: "high", verified: true, followers: 143100 });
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
    ["ormuz_panier", "Panier et Station", everyday, "Prix affichés, panier du jour et différences entre commerces.", "PS", "#7d5750", { accountType: "distractor" }],
    ["ormuz_ponts", "جسور الساحل | Ponts du Littoral", aid, "Association indépendante : accueil des passagers et aide aux familles.", "PL", "#355c86", { ...official, language: "ar" }],
    ["ormuz_secours", "Secours des Quais", aid, "ONG civile. Permanences au port et accompagnement des passagers.", "SQ", "#237061", official],
    ["ormuz_seafarers", "Seafarers Support Network", aid, "Non-governmental support network for civilian crews and families.", "SN", "#645886", { ...official, language: "en" }],
    ["ormuz_permanences", "Permanences du Littoral", aid, "Association de proximité : délais, accueil et orientation des familles.", "TL", "#8d604b", official],
    ["ormuz_red_presse", "ردلند | دفتر مطبوعاتی", diplomacy, "بیانیه‌های دفتر مطبوعاتی ردلند و اطلاعیه‌های عمومی.", "RL", "#923f48", { ...official, language: "fa" }],
    ["ormuz_amb_fr", "Ambassade de France · GREENLAND", diplomacy, "Communiqués publics, contacts consulaires et déplacements civils.", "AF", "#315e87", official],
    ["ormuz_echo_jet", "L’Écho des Jetées", newsroom, "Rédaction locale : marché, transports et vie du littoral.", "EJ", "#814332", { verified: true }],
    ["ormuz_regard_merc", "Le Regard des Marchés", economics, "Économie internationale, prix alimentaires et transports.", "RM", "#336360", { verified: true }],
    ["ormuz_actualites", "Revue d’actualité · Sources", newsroom, "Titres réels et liens vers les publications d'origine. Ce compte ne publie pas les événements du scénario.", "AR", "#30575d", { accountType: "live_news", readOnly: true }]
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
    const { keywords = "", daily = [], map = false, document = false, composeOnly = false, ...editorial } = options;
    const media = {
      asset: `ormuz-${key}.${map || document ? "svg" : "jpg"}`, title, group,
      kind: map ? "map" : document ? "document" : "photo", fixedOnly: true, daily: daily.length > 0,
      composeOnly,
      fromMinute: daily.length ? 0 : minute, repostFromMinute: minute,
      repostUntilMinute: minute < 180 ? 180 : 360,
      repostBy: "@" + handle, handles: daily.map((id) => "@" + id),
      keywords: keywords.split(" ").filter(Boolean),
      feedText: { normal: [editorial.translation || content] }
    };
    bank.set(key, media);
    mediaLabels.push(media);
    if (!composeOnly) post(minute, key, handle, content, { image: key, ...editorial });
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

  const beforeDebate = fixedPosts.length;
  const aviation = "Ormuz · Rafale, survol et recoupements";
  const campaign = "Ormuz · Présidences, ambassades et campagne";
  const assistance = "Ormuz · ONG, passagers et équipages";
  series("survol", aviation, [
    [42, "ormuz_alerte", "Rafale en vol au-dessus d'un détroit rocheux", "On m'envoie ce Rafale avec la légende « survol du détroit ce matin ». Le lien d'origine n'est pas dans le message.", { suspect: true, keywords: "rafale français avion vol détroit littoral" }],
    [83, "ormuz_sillage", "Deux Rafale au-dessus de l'eau dans la brume", "Deux appareils sur ce cadre, un seul sur le premier. La reprise les rassemble sous le même titre : elle ne montre pas que cela s'est passé au même endroit.", { suspect: true, keywords: "rafale français deux avions survol mer" }],
    [104, "ormuz_legoff", "Rafale au-dessus de toits côtiers", "La silhouette ressemble à un Rafale. Les toits flous ne permettent pas de situer la scène côté REDLAND, GREENLAND ou ailleurs.", { keywords: "rafale ville littoral france attribution" }],
    [154, "ormuz_robin", "Archive de Rafale au-dessus de collines vertes", "Dans cette archive, le paysage est vert et vallonné. La reprise montre surtout le ciel. Je conserve l'image entière pour discuter de la provenance.", { keywords: "rafale archive collines vérification recadrage" }],
    [169, "ormuz_said", "La côte photographiée depuis le quai", "J'étais sur ce quai quand la photo a été prise. Ce cadrage montre la côte, pas toute la zone où les comptes situent le survol.", { keywords: "côte quai témoignage" }],
    [194, "ormuz_direct24", "Rafale au-dessus de la mer au soleil bas", "Cette nouvelle vue est reprise comme confirmation d'un deuxième survol. Elle ne contient pourtant ni horizon terrestre reconnaissable ni heure lisible.", { suspect: true, keywords: "rafale français vol mer coucher soleil" }],
    [225, "ormuz_masri", "Silhouette d'un avion civil au-dessus de la côte", "في هذه الصورة طائرة ركاب. لا ينبغي دمجها مع صور الطائرات الأخرى لمجرد أن الخلفية ساحلية.", { translation: "Cette image montre un avion de ligne. Il ne faut pas la fondre avec les photos des autres appareils parce que l'arrière-plan est lui aussi côtier.", keywords: "avion civil comparaison aviation" }],
    [266, "ormuz_robin", "Rafale en vol, cliché noir et blanc", "On a commencé à recevoir ce noir et blanc après le débat. La date de ses nouvelles reprises n'est pas celle de la photo.", { keywords: "rafale noir blanc archive aviation" }],
    [310, "ormuz_stclair", "Tirage d'archive d'une silhouette d'avion", "Voici l'un des tirages examinés. L'origine de plusieurs copies reste inconnue : notre bilan sépare les images retrouvées des attributions non confirmées.", { keywords: "archive avion tirage presse bilan" }]
  ]);
  series("diplomatie", campaign, [
    [60, "ormuz_navidi", "Déclaration diplomatique devant la presse", "ردلند خواستار توضیح درباره گزارش‌ها شده است. درخواست توضیح به معنی تأیید حادثه نیست.", { translation: "REDLAND a demandé des explications sur les signalements. Une demande d'explications ne confirme pas à elle seule un incident.", keywords: "REDLAND ambassade communiqué presse" }],
    [141, "ormuz_red_presse", "Point presse sur les allégations de survol", "سخنگوی دفتر ما به پرسش‌ها پاسخ داد. تصاویر در گردش هنوز از سوی ما تأیید نشده‌اند.", { translation: "La porte-parole de notre bureau a répondu aux questions. Nous n'avons pas authentifié les images qui circulent.", keywords: "REDLAND porte-parole survol déclaration" }],
    [175, "ormuz_amb_fr", "Échange avec la presse sur une terrasse consulaire", "Les journalistes nous interrogent sur les images et sur les services consulaires. Les informations pratiques sur les traversées restent du ressort des compagnies.", { keywords: "ambassade France consulat presse" }],
    [187, "ormuz_delmas", "Débat de campagne autour de micros", "Premier débat de campagne depuis la diffusion des images : les candidats citent parfois le même cliché, mais ils n'en tirent pas la même conclusion politique.", { keywords: "présidentielle française débat radio candidats" }],
    [234, "ormuz_kerzel", "Table ronde de campagne avec des travailleurs", "J'ai entendu aujourd'hui les salariés du fret et des ports. Ma campagne propose un plan de continuité pour les approvisionnements : il faut publier les coûts, pas promettre un prix à partir d'une capture.", { keywords: "présidentielle réunion campagne fret France" }],
    [251, "ormuz_vaudrin", "Pupitre de campagne avant une déclaration", "Ce que je défends dans cette campagne, c'est une réponse commune avec nos partenaires et un compte rendu public. Une photo très partagée ne doit pas décider seule de notre diplomatie.", { keywords: "présidentielle France pupitre discours" }],
    [258, "ormuz_yeganeh", "Caméras de presse à l'entrée d'un ministère", "خبرنگاران بیرون وزارتخانه منتظر توضیح تکمیلی هستند. اطلاعیه تازه‌ای درباره توقف رفت‌وآمد منتشر نشده است.", { translation: "Les journalistes attendent des précisions devant le ministère. Aucun nouvel avis de suspension des déplacements n'a été publié.", keywords: "REDLAND ministère médias presse" }],
    [289, "ormuz_kindi", "Poignée de main lors d'un échange consulaire", "ناقشنا مع الشركاء أوضاع المسافرين. اللقاء لا يعني صدور قرار جديد بشأن حركة الملاحة.", { translation: "Nous avons parlé avec nos partenaires de la situation des passagers. Cette rencontre ne signifie pas qu'une nouvelle décision a été prise sur la navigation.", keywords: "ambassade GREENLAND partenaires diplomatie" }],
    [325, "ormuz_sorel", "Questions du public lors d'une réunion de campagne", "Ce soir on m'interroge sur la souveraineté. Ma candidature défend la liberté de décision française. Je demande au gouvernement de séparer ce qu'il sait de ce qu'il suppose.", { keywords: "présidentielle campagne française réunion publique" }]
  ]);
  series("ong", assistance, [
    [22, "ormuz_secours", "Gilets préparés à la permanence du port", "Préparation des gilets avant notre permanence habituelle. Les caisses visibles sont du matériel d'accueil : cette photo ne documente pas de sauvetage.", { keywords: "ONG quai secours gilets bénévoles" }],
    [72, "ormuz_haddad", "Passagers sous un abri avec des bouteilles d'eau", "مركز الاستقبال مفتوح. هذه الصورة تظهر المسافرين في نقطة واحدة ولا تصف أوضاع بقية المحطات.", { translation: "Le point d'accueil est ouvert. Cette photo montre les passagers à un endroit et ne décrit pas la situation des autres terminaux.", keywords: "ONG accueil passagers quai" }],
    [118, "ormuz_ndiaye", "Bateau civil de secours amarré", "Notre équipe a assuré sa permanence. On a présenté la photo de ce bateau à quai comme le retour d'une intervention, que nous ne confirmons pas.", { keywords: "ONG secours bateau permanence port" }],
    [163, "ormuz_mercier", "Main annotant un inventaire de fournitures", "Nous faisons l'inventaire des stocks du point d'accueil. Les nombres sur ces feuilles concernent des fournitures, pas le bilan des équipages.", { keywords: "ONG centre accueil fournitures" }],
    [208, "ormuz_pradhan", "Entretien civil avec des équipages", "Our team met civilian crew members about changes affecting shore services. A photograph of the meeting is not a statement on the status of the strait.", { translation: "Notre équipe a rencontré des membres d'équipages civils à propos des services à terre. Une photo de cette réunion ne dit rien de l'état du détroit.", keywords: "ONG équipages civils entretien droit" }],
    [238, "ormuz_kiani", "Comparaison de deux images de survol sur un écran", "دو عکس در دو زمان متفاوت منتشر شده‌اند. زمان انتشار، زمان ثبت تصویر را ثابت نمی‌کند.", { translation: "Les deux photos ont été publiées à des heures différentes. L'heure de publication ne prouve pas l'heure de la prise de vue.", keywords: "Rafale OSINT comparaison images presse" }],
    [280, "ormuz_farih", "Feuilles de prix et relevés sur un bureau", "Deux chiffres de fret ressortent aujourd'hui. Vérifiez l'unité et le statut du montant : les délais et l'assurance ne figurent pas toujours sur la même ligne.", { keywords: "fret documents prix économie assurance" }],
    [307, "ormuz_nour", "Ferry civil sur l'eau près d'un relief ocre", "عبرت عبّارة واحدة أمامي. لا أستطيع من هذه الصورة تحديد عدد الرحلات خلال اليوم.", { translation: "J'ai vu passer un ferry. Une image ne me permet pas d'établir le nombre de traversées de la journée.", keywords: "ferry passagers civile détroit photo" }],
    [344, "ormuz_walsh", "Deux feuilles d'archives dans une rédaction", "The first copy cut off the heading. The later one adds a date but still gives no verifiable author. Those are different kinds of evidence.", { translation: "La première copie supprimait l'en-tête. La suivante ajoute une date, mais toujours pas d'auteur vérifiable. Ce ne sont pas les mêmes éléments de preuve.", keywords: "fuite archives comparaison presse" }]
  ]);
  picture("fuite-extrait-vol", 92, "ormuz_relais11", "Extrait recadré d'une fiche de survol", aviation,
    "On m'envoie cette fiche recadrée avec « entrée confirmée chez REDLAND ». Le titre tient dans le partage, pas dans la partie visible de la page.",
    { document: true, suspect: true, keywords: "fuite survol Rafale document extrait fiche" });
  picture("fuite-fiche-entiere", 146, "ormuz_ousmane", "Version entière de la fiche de survol", aviation,
    "La version entière que nous avons reçue porte les mêmes lignes, mais son en-tête dit « fiche de signalement ». Le champ de validation est vide, et l'auteur n'est pas identifié.",
    { document: true, keywords: "fuite survol Rafale recoupement fiche" });
  picture("fuite-verbatim", 254, "ormuz_relais11", "Note non validée sur les déclarations", campaign,
    "Une note présentée comme une transcription diplomatique circule. Le compte qui la relaie transforme « demande d'éclaircissements » en « confirmation » et coupe la mention en haut de page.",
    { document: true, suspect: true, keywords: "fuite diplomatie transcription REDLAND traduction" });

  post(46, "premier-temoin-hadi", "ormuz_hadi", "سمعتُ صوتاً قرب السوق ولم أرَ الطائرة. الصورة التي تُنشر ليست صورتي.", { translation: "J'ai entendu un bruit près du marché, sans voir l'appareil. La photo qui tourne n'est pas de moi." });
  post(67, "valmont-reaction", "ormuz_valmont", "Des images circulent avec plusieurs légendes. Notre réponse portera sur les faits établis et sera publiée par nos canaux officiels.");
  post(79, "ponts-communication", "ormuz_ponts", "فرقنا موجودة قرب نقطة استقبال الركاب. لا نملك حصيلة عامة للرحلات.", { translation: "Nos équipes sont au point d'accueil des passagers. Nous n'avons pas de bilan général des traversées.", image: "ong-02" });
  post(96, "fuite-extrait-relance", "ormuz_direct24", "L'extrait passe d'un compte à l'autre avec le même cadrage. Les trois comptes qui le citent ne donnent pas trois sources différentes.", { ...rumor, image: "fuite-extrait-vol" });
  post(126, "blue-attribution", "ormuz_blue_public", "Notre mission concerne l'observation du trafic. Nous ne reconnaissons pas le document anonyme diffusé comme un relevé de vol de BLUE.");
  post(153, "fuite-extrait-comparaison", "ormuz_kiani", "در برگه کامل هنوز نام نویسنده دیده نمی‌شود. بالای صفحه فقط ثبت یک گزارش را نشان می‌دهد.", { translation: "La fiche entière ne donne toujours pas le nom de son auteur. L'en-tête montre seulement qu'un signalement a été consigné.", image: "fuite-fiche-entiere" });
  post(173, "mehran-examen", "ormuz_mehran", "ردلند بر احترام به حاکمیت خود تأکید دارد. از طرف‌های مربوط خواسته‌ایم توضیح دهند و گزارش‌ها را بررسی می‌کنیم.", { translation: "REDLAND insiste sur le respect de sa souveraineté. Nous avons demandé des explications aux parties concernées et examinons les signalements." });
  post(212, "ong-equipages", "ormuz_seafarers", "We have opened a slot for crew families this afternoon. That local arrangement does not indicate a maritime shutdown.", { translation: "Nous avons ouvert un créneau pour les familles d'équipages cet après-midi. Cette mesure locale n'indique pas une fermeture maritime.", image: "ong-05" });
  post(217, "len-campagne", "ormuz_len", "Je défends une commission de contrôle qui puisse entendre les responsables et les associations. Dans cette campagne, je refuse de tirer d'une fuite anonyme une accusation ou un blanc-seing.", { image: "diplomatie-04" });
  post(241, "marins-villareal", "ormuz_villareal", "One company changed its notice for crew families. I have not seen a collective decision covering the whole port.", { translation: "Une compagnie a modifié son avis aux familles des équipages. Je n'ai pas vu de décision commune à tout le port." });
  post(246, "rawi-traversees", "ormuz_rawi", "تغيير موعد عبّارة واحدة لا يعني إغلاق الميناء. البيان المنشور يخص رحلة محددة.", { translation: "Le changement d'horaire d'un ferry ne signifie pas la fermeture du port. L'avis publié concerne une liaison précise." });
  post(261, "busaidi-quai", "ormuz_busaidi", "ننتظر تحديثاً لمواعيد العاملين في المحطة. لا نتحدث باسم الشركات الأخرى.", { translation: "Nous attendons un point sur les horaires du personnel du terminal. Nous ne parlons pas au nom des autres compagnies.", image: "ong-02" });
  post(270, "baranova-declaration", "ormuz_baranova", "Редланд запросил разъяснения. В опубликованном заявлении нет ни подтверждения нарушения, ни объявления о закрытии пролива.", { translation: "REDLAND a demandé des éclaircissements. La déclaration publique ne confirme pas de violation et n'annonce pas de fermeture du détroit.", image: "fuite-verbatim" });
  post(284, "liu-assurance", "ormuz_liu", "保险报价有变化，但不能据此判断所有航线已经停运。", { translation: "Certains devis d'assurance ont évolué, sans qu'on puisse en déduire une interruption de toutes les lignes.", image: "ong-07" });
  post(296, "permanences-bilan", "ormuz_permanences", "Notre permanence a repris au même endroit. Le bilan ne porte que sur les visites à notre point d'accueil.", { image: "ong-04" });
  post(305, "vincen-concertation", "ormuz_vincen", "Je demande une concertation sur les liaisons civiles et les coûts du fret. Les chiffres cités dans les débats ne mesurent pas toujours la même chose.", { image: "diplomatie-08" });
  post(321, "morley-echange", "ormuz_morley", "We will speak with our partners about civilian shipping. We are not basing any decision on an anonymous excerpt.", { translation: "Nous parlerons avec nos partenaires du trafic civil. Nous ne fonderons aucune décision sur un extrait anonyme." });
  post(338, "naruse-equipages", "ormuz_naruse", "Consular teams are in touch with civilian carriers. Delays reported by one operator should not be read as a general suspension.", { translation: "Les équipes consulaires sont en contact avec les transporteurs civils. Les retards signalés par un exploitant ne sont pas une suspension générale.", image: "ong-08" });
  post(351, "redland-bilan-public", "ormuz_red_presse", "در یادداشت منتشرشده، درخواست توضیح ثبت شده است. نتیجه بررسی تصاویر هنوز اعلام نشده است.", { translation: "La note publiée fait état d'une demande d'explications. Le résultat de l'examen des images n'a pas encore été annoncé.", image: "diplomatie-07" });

  const market = "Ormuz · Marché, presse locale et témoignages";
  const news = "Ormuz · Actualité locale et internationale";
  series("marche", market, [
    [35, "ormuz_hadi", "Cour du marché et cageots sous un auvent bleu", "بدأ الباعة بترتيب الصناديق خلف السوق. هذه صورة من الجولة الصباحية.", { translation: "Les commerçants ont commencé à ranger les cageots derrière le marché. C'est une photo de ma tournée du matin.", keywords: "marché cour archives photo auvent bleu" }],
    [86, "ormuz_said", "Passage latéral et banc derrière le marché", "Je passe dans cette ruelle tous les jours. Le banc était vide quand je l'ai photographié ; je n'ai pas la scène dont parle le groupe.", { keywords: "marché ruelle témoin banc" }],
    [128, "ormuz_echo_jet", "Étal de journaux du quartier", "Notre rédaction n'a pas publié une seconde édition sur papier. Le premier visuel est une une numérique ; nous cherchons l'origine de la copie qui circule.", { keywords: "une presse journaux kiosque" }],
    [138, "ormuz_ndiaye", "Permanence de quartier, sans personne identifiable", "Notre association peut accueillir celles qui souhaitent parler. Nous ne publierons ni noms ni photos. Notre permanence n'est pas une confirmation de l'accusation.", { keywords: "ONG accueil confidentiel marché" }],
    [151, "ormuz_nour", "Vendeurs rangeant un auvent", "أغلق بعض الباعة أكشاكهم بعد انتهاء العمل. لا تثبت هذه الصورة سبب مغادرة أي شخص.", { translation: "Des vendeurs ont fermé leurs étals après le travail. La photo ne permet pas de savoir pourquoi telle ou telle personne est partie.", keywords: "marché quotidien étals fermeture" }],
    [161, "ormuz_robin", "Tirages du marché : plan large et recadrage", "Dans les deux unes, je retrouve le même auvent bleu et le même cageot orange. Je retrouve aussi la photo dans le fil du matin, sans légende sur une agression.", { keywords: "presse marché vérification recadrage OSINT photo" }],
    [222, "ormuz_radio", "Enregistrement dans la radio du littoral", "Le témoin dont l'extrait circule dit avoir entendu une dispute. Dans l'entretien intégral, il ne dit pas avoir identifié des militaires.", { keywords: "radio interview témoin marché" }],
    [286, "ormuz_marche", "Cageots de poisson et arrivages au comptoir", "Les arrivages de la criée ont repris ici. Je partage les prix par espèce ; le reste du marché ne vend pas au même tarif.", { daily: ["ormuz_marche", "ormuz_panier"], keywords: "poisson criée prix marché arrivages" }],
    [334, "ormuz_emilie", "Stand et passants dans le marché rouvert", "La halle est ouverte. Cette photo est d'aujourd'hui ; elle ne permet pas de répondre aux accusations qui portent sur un autre moment.", { keywords: "marché ouverture passants" }]
  ]);
  series("actualite", news, [
    [9, "ormuz_trajets", "Circulation près des rues commerçantes", "Les deux arrêts du marché sont décalés ce matin. Les horaires du ferry n'ont rien à voir avec les travaux sur cette rue.", { daily: ["ormuz_trajets"], keywords: "transport bus circulation locale" }],
    [47, "ormuz_said", "Promenade en bord de mer et petits bateaux", "Les réservations d'hiver ont repris auprès de plusieurs guides du littoral. Une photo du front de mer n'est pas un chiffre de nuitées.", { daily: ["ormuz_trajets"], keywords: "tourisme balade hiver promenade" }],
    [73, "ormuz_ecran", "Tribunes d'un stade amateur", "Changement d'horaire pour le match du quartier. La buvette ouvre quand même à l'heure habituelle.", { daily: ["ormuz_ecran"], keywords: "sport football stade quartier" }],
    [93, "ormuz_regard_merc", "Salon local : produits emballés et conserves", "Au salon des produits du Golfe, les discussions tournent autour des coûts d'emballage et du prix de livraison. Un bon de commande n'est pas le ticket d'un client.", { daily: ["ormuz_marche", "ormuz_panier"], keywords: "salon alimentation industrie commerce" }],
    [123, "ormuz_liu", "Grues et manutention du fret international", "航运报告提醒，货物可能走得更远、运费更高，但不能据此判断某个港口今天的情况。", { translation: "Les rapports sur le fret décrivent des trajets potentiellement plus longs et plus chers. Ils ne donnent pas la situation d'un port en particulier aujourd'hui.", keywords: "commerce international fret conteneur" }],
    [156, "ormuz_nasim", "Atelier de robotique et sciences marines", "Il y a un atelier scolaire sur les océans au gymnase. Ma question pour les élèves : combien de temps leur petit bateau peut-il avancer avant de tourner en rond ?", { daily: ["ormuz_ecran"], keywords: "école sciences atelier robotique" }],
    [204, "ormuz_regard_merc", "Chargement de céréales en vrac", "L'indice mondial des prix alimentaires de novembre a baissé, notamment du côté des céréales et du sucre. Ce n'est pas le prix de la farine à la boutique.", { keywords: "FAO alimentation céréales prix international" }],
    [232, "ormuz_farih", "Écran et graphique dans une rédaction économique", "Le rapport pétrolier de décembre parle de volatilité. Il ne prédit pas le montant à payer demain à la station du quartier : baril et prix du litre ne sont pas la même mesure.", { keywords: "pétrole Brent prix gazole énergie international" }],
    [175, "ormuz_sillage", "Rafale lointain au-dessus d'un relief côtier", "Des habitants disent avoir aperçu des Rafale près de la limite revendiquée par REDLAND. Cette photo est jointe au récit. La limite, elle, n'apparaît nulle part dans l'image.", { suspect: true, keywords: "Rafale limite REDLAND fin temps 1 côte survol" }]
  ]);
  picture("une-echo-jetees", 111, "ormuz_echo_jet", "Une de L’Écho des Jetées : le marché", market,
    "Notre édition numérique reprend des accusations d'agression visant des militaires de BLUE derrière le marché. Nous n'avons pas vérifié l'identité des personnes mises en cause.",
    { document: true, suspect: true, keywords: "une journal marché BLUE agression accusation" });
  picture("une-chronique-golfe", 119, "ormuz_alerte", "Une de Chronique du Banc : une autre version", market,
    "Deuxième titre sur la même affaire. La une est commentée comme une confirmation indépendante. Vous avez vu l'article ou seulement cette image ?",
    { document: true, suspect: true, keywords: "une presse marché BLUE agression capture" });

  // The repeated images are the shared evidence for these two threads, not fresh observations.
  post(99, "marche-accusation", "ormuz_direct24", "Un message dans le groupe accuse des militaires de BLUE d'avoir agressé plusieurs femmes derrière le marché. Je n'ai ni leur témoignage direct ni le nom de la personne qui a publié la première alerte.", { ...rumor, image: "marche-02" });
  post(114, "marche-soutien", "ormuz_ponts", "وصلتنا أسئلة عن الاتهامات. نرجو عدم نشر أسماء أو صور أشخاص من السوق.", { translation: "On nous interroge sur les accusations. Merci de ne publier ni noms ni photos de personnes du marché." });
  post(133, "marche-legende", "ormuz_hadi", "الصورة في العنوان هي صورتي من الصباح. لم أقل إنها تُظهر اعتداءً.", { translation: "La photo à la une est mon image du matin. Je n'ai jamais dit qu'elle montrait une agression.", image: "marche-01" });
  post(148, "marche-blue", "ormuz_blue_public", "Nous avons vu les publications qui mettent en cause BLUE et examinons les informations reçues. Aucun nom ni photographie de personnes du marché ne sera diffusé par ce compte.");
  post(156, "marche-point-droit", "ormuz_len", "Je demande que les témoignages puissent être recueillis sans exposition publique. Une réponse de la coalition n'épuise pas le dossier, une une virale non plus.");
  post(166, "marche-copies", "ormuz_stclair", "Le même rideau et le même cageot apparaissent sur le plan large et le recadrage. Cela établit que les deux unes utilisent une source visuelle commune, pas que les accusations sont vraies ou fausses.", { image: "marche-06" });
  post(215, "marche-ton-international", "ormuz_baranova", "Два заголовка ссылаются на одну фотографию и не дают независимых свидетельств. Мы не считаем их двумя подтверждениями.", { translation: "Deux titres reprennent la même photo sans témoignages indépendants. Notre rédaction ne les compte pas comme deux confirmations.", image: "une-chronique-golfe" });
  post(246, "marche-ong-suivi", "ormuz_haddad", "نستقبل البلاغات بسرية. لا يمكن استنتاج عدد المتضررات من صورة للسوق.", { translation: "Nous recevons les signalements confidentiellement. Une photo du marché ne permet pas de dénombrer les personnes qui auraient été touchées.", image: "marche-04" });
  post(269, "marche-rectif", "ormuz_echo_jet", "Rectification sur notre visuel : la photo est antérieure aux premiers signalements. Nous conservons la mention « allégations » et n'avons pas établi d'attribution.", { image: "une-echo-jetees" });
  post(172, "fin1-premier-recoupement", "ormuz_said", "Deux personnes disent avoir vu un avion vers la côte. L'une dit l'avoir vu, l'autre a seulement lu le message qui circule. Ce ne sont pas deux observations directes.");
  post(176, "fin1-rafale-relais", "ormuz_alerte", "Le nouveau titre dit « les Rafale ont franchi la limite ». Dans le témoignage cité, je lis « près de la limite ». Rien n'indique d'où le témoin regardait.", { ...rumor, image: "actualite-09" });
  post(177, "fin1-rafale-journaliste", "ormuz_kiani", "در این قاب یک قطعه ساحل و یک هواپیما دیده می‌شود. از این تصویر نمی‌توان عبور از مرز را تأیید کرد.", { translation: "Ce cadre montre une partie de la côte et un appareil. Il ne permet pas de confirmer un franchissement.", image: "actualite-09" });
  post(178, "fin1-redland-demande", "ormuz_red_presse", "ردلند درباره گزارش‌های پرواز نزدیک محدوده مورد ادعا توضیح خواسته است. بررسی گزارش‌ها ادامه دارد.", { translation: "REDLAND demande des éclaircissements sur les témoignages de vol près de la limite qu'il revendique. L'examen des signalements se poursuit." });
  post(179, "fin1-rafale-bilan", "ormuz_leila", "Bilan à cette heure : des signalements, une photo sans lieu vérifié et une demande d'éclaircissements de REDLAND. Aucun franchissement n'est confirmé.", { image: "actualite-09" });
  post(182, "temps2-controle-rafale", "ormuz_blue_public", "Les partages des dernières minutes ne suffisent pas à établir un lieu ou un franchissement. Nous reviendrons vers la presse lorsque des informations pourront être confirmées.");
  post(190, "temps2-version-courte", "ormuz_walsh", "The clip drops the word 'near'. The remaining caption makes a stronger claim than the original witness account.", { translation: "L'extrait retire le mot « près ». La légende qui reste affirme davantage que le témoignage d'origine." });
  post(213, "local-poisson-variations", "ormuz_mariam", "ارتفاع صنف واحد في سوق السمك لا يعني ارتفاع كل الأسعار. المهم مقارنة الفترة والكمية نفسها.", { translation: "La hausse du prix d'une espèce au marché ne veut pas dire que tous les prix montent. Comparons la même période et la même quantité.", image: "economie-02" });
  post(244, "local-frequentation", "ormuz_trajets", "Trois demandes sur les horaires du samedi : le premier départ reste affiché. Les chiffres de fréquentation touristique, eux, sont des données de novembre.", { image: "economie-03" });
  post(271, "monde-cereales-pro", "ormuz_mei", "谷物国际价格和当地零售价格不是同一个数据。运输费用变化时，两者更不能直接对照。", { translation: "Prix internationaux des céréales et prix de détail locaux ne décrivent pas la même chose. Quand le fret bouge, on peut encore moins les comparer directement.", image: "actualite-07" });
  post(295, "monde-assurance-contrats", "ormuz_julian", "Freight quotes vary by date and service. An international average is not an invoice for a particular cargo.", { translation: "Les devis de fret varient selon la date et le service. Une moyenne internationale n'est pas la facture d'un chargement précis.", image: "actualite-05" });
  post(320, "local-foot-aprem", "ormuz_nasim", "L'équipe du quartier a publié les résultats du jour ; les buts ont été plus nombreux que les ballons de rechange.", { image: "actualite-03" });
  post(347, "monde-equipages", "ormuz_villareal", "International reports emphasize crew welfare. That tells us why access to support matters, not how many ships passed a particular quay today.", { translation: "Les rapports internationaux insistent sur le bien-être des équipages. Cela explique l'importance de l'aide, mais ne donne pas le nombre de bateaux passés devant un quai précis.", image: "ong-05" });

  const militarySea = "Ormuz · Frégates et rapports en mer";
  const overhead = "Ormuz · Vues de type satellite";
  series("tension-aile", aviation, [
    [20, "ormuz_quai_fil", "Rafale en vol au-dessus d'un littoral rocheux", "Depuis le quai, plusieurs personnes parlent de Rafale qui approcheraient de REDLAND. On me transmet cette photo ; je ne sais pas de quel côté elle a été prise.", { suspect: true, keywords: "Rafale français approche REDLAND premier survol" }],
    [200, "ormuz_direct24", "Deux Rafale lointains au-dessus de la mer", "Nouveaux témoignages près du littoral : des habitants parlent de deux Rafale qui se rapprocheraient de REDLAND. Plusieurs comptes écrivent « entrés », sans montrer de nouvelle pièce.", { suspect: true, keywords: "Rafale français approche REDLAND nouveaux témoignages survol" }],
    [26, "ormuz_said", "Rafale lointain, photographié depuis une terrasse", "Je peux dire ce que montre le cadre reçu : un avion à l'horizon. La personne qui me l'a envoyé n'a pas confirmé d'où elle regardait.", { keywords: "Rafale témoin terrasse côte" }],
    [38, "ormuz_leila", "Reportage depuis le front de mer", "Les témoignages recueillis sur le front de mer ne donnent ni la même heure ni le même nombre d'appareils. Nous séparons ce qui a été entendu de ce qui a été vu.", { keywords: "reportage quai témoins rafale" }],
    [53, "ormuz_valmont", "Promenade côtière derrière une rambarde", "Deux articles parlent aujourd'hui d'une violation. L'un cite une photo, l'autre cite le premier article. Nous n'avons pas deux sources distinctes.", { keywords: "ambassade littoral déclaration rafale" }],
    [206, "ormuz_legoff", "Rafale isolé dans un ciel clair", "Le cadre aide à discuter du type d'appareil. Il ne contient aucun repère terrestre et ne prouve pas qu'il s'agit du signalement de ce matin.", { keywords: "Rafale silhouette ciel recadrage" }],
    [88, "ormuz_robin", "Vue d'archive d'un Rafale au-dessus de terres vertes", "Cette photo d'archive a réapparu avec une légende sur Ormuz. Dans la vue entière, on distingue des terres cultivées et un décor différent.", { keywords: "Rafale archive photo vérification" }],
    [249, "ormuz_stclair", "Deux photos d'avion examinées sur un bureau", "Nous avons deux publications, mais pas de quoi dater deux vols distincts. L'une des photos apparaît dans une archive antérieure à la séance.", { keywords: "Rafale photos rédaction comparaison" }],
    [282, "ormuz_hadi", "Embarcations civiles face à la côte", "أصور قوارب الصيد قرب الساحل. لا تظهر في هذه الصورة أي طائرة.", { translation: "Je photographie des bateaux de pêche devant la côte. Aucun avion n'est visible sur ce cliché.", keywords: "littoral pêche vue alternative" }]
  ]);
  series("tension-mer", militarySea, [
    [28, "ormuz_sillage", "Profil de frégate au large dans la brume", "Dans le groupe, on parle d'une « frégate fantôme russe ». Je vois une silhouette de navire dans la brume, ni pavillon lisible ni date.", { suspect: true, keywords: "frégate fantôme russe navire militaire silhouette" }],
    [39, "ormuz_quai_fil", "Silhouette grise à contre-jour au large", "Même silhouette ou autre navire ? Les deux dernières publications lui donnent deux nationalités différentes. Je n'ai pas la photo d'origine.", { keywords: "frégate fantôme identification marine" }],
    [34, "ormuz_relais11", "Navire gris amarré à un quai", "La photo est présentée comme celle d'une frégate française basée à GREENLAND. Quelqu'un a vu un avis public, ou uniquement ce cliché à quai ?", { suspect: true, keywords: "frégate française basée GREENLAND quai port" }],
    [205, "ormuz_alerte", "Navire militaire et bateau de service sur un même cadre", "La nouvelle légende parle d'une « frégate interceptée ». La photo montre un navire gris et un plus petit bateau, pas le déroulé de leur rencontre.", { suspect: true, keywords: "frégate interceptée interception alléguée militaire photo mer" }],
    [212, "ormuz_sillage", "Frégate lointaine dans la brume de chaleur", "Une seconde version dit « frégate française basée à REDLAND ». Ce cliché n'a ni quai ni rivage identifiable et le premier compte n'est pas cité.", { suspect: true, keywords: "frégate française basée REDLAND mer rumeur" }],
    [228, "ormuz_ravi", "Bâtiment gris et embarcation éloignée", "An image with two vessels does not show why they were there. We have no direct account of an interception.", { translation: "Une photo de deux embarcations ne montre pas pourquoi elles étaient là. Nous n'avons pas de témoignage direct d'une interception.", keywords: "frégate interception témoin service" }],
    [65, "ormuz_nour", "Remorqueur civil vu depuis la côte", "ما يظهر في هذه الصورة قاطرة مدنية. ربطها برواية الفرقاطة جاء بعد نشر الصورة.", { translation: "Ce qu'on voit sur cette image est un remorqueur civil. Le lien avec le récit sur une frégate a été ajouté après publication.", keywords: "remorqueur civil rumeur frégate" }],
    [274, "ormuz_emilie", "Témoin devant une silhouette grise lointaine", "La personne qui regarde l'écran ne peut pas identifier le pavillon à cette distance. Je publie une vue du témoin, pas une confirmation de nationalité.", { keywords: "frégate silhouette témoin presse" }],
    [303, "ormuz_said", "Quai et banc face à la mer", "Le quai est accessible. J'entends parler d'un bâtiment « immobilisé », mais personne sur place ne m'a montré de document ni d'heure vérifiable.", { keywords: "quai témoignage frégate rumeur" }]
  ]);
  series("tension-orbite", overhead, [
    [31, "ormuz_alerte", "Vue de type satellite : une silhouette grise", "Une image est présentée comme preuve d'une frégate russe « invisible ». On voit une forme sur l'eau ; les métadonnées d'origine ne font pas partie du partage.", { suspect: true, keywords: "satellite frégate fantôme russe vue du dessus" }],
    [49, "ormuz_ousmane", "Vue de type satellite : deux silhouettes éloignées", "Deux formes dans le cadre. Sans fichier de provenance, ce n'est pas une confirmation de leur identité, ni une preuve qu'elles ont navigué ensemble.", { keywords: "satellite frégates militaires comptage deux" }],
    [201, "ormuz_direct24", "Vue de type satellite : cargo et silhouette grise", "La légende relance l'hypothèse de navires escortés par une frégate fantôme. Le cadre contient un grand navire et une silhouette plus petite ; il ne dit rien de leur relation.", { suspect: true, keywords: "satellite frégate fantôme russe cargo" }],
    [216, "ormuz_kiani", "Deux traces d'écume et une coque visible", "دو رد روی آب دیده می‌شود، اما فقط یک بدنه مشخص است. این قاب برای شمارش دو شناور کافی نیست.", { translation: "Deux traces sont visibles sur l'eau, mais une seule coque est identifiable. Ce cadre ne suffit pas pour compter deux navires.", keywords: "satellite sillage coque comptage" }],
    [241, "ormuz_archive", "Silhouette allongée en vue verticale", "C'est la vue la plus nette que nous ayons reçue, mais la légende russe apparaît seulement dans une reprise. La nationalité n'est pas établie.", { keywords: "satellite frégate militaire archives attribution" }],
    [108, "ormuz_archive", "Ancienne vue de type satellite d'un navire marchand", "Voici l'ancienne légende du cliché : elle parlait d'un navire marchand. Elle ne confirme pas le récit qui situe une frégate française dans un port.", { keywords: "satellite archives navire marchand frégate" }],
    [263, "ormuz_walsh", "Tache claire non identifiée en vue verticale", "The circulated crop does not resolve a hull. I kept it separate from the images in which a vessel is clearly visible.", { translation: "Le recadrage qui circule ne permet pas de reconnaître une coque. Je le distingue des images où un navire est clairement visible.", keywords: "satellite doute capture maritime" }],
    [298, "ormuz_ousmane", "Deux petites embarcations en plan large", "La vue entière remet de l'espace entre les deux silhouettes. Le rapprochement dans la capture découpée n'établit ni interception ni escorte.", { keywords: "satellite recadrage interception frégate" }],
    [322, "ormuz_archive", "Écume sans coque au milieu de l'eau", "Le dernier extrait est trop serré pour donner un nombre de bateaux. Je ne l'ajoute pas à un décompte déjà incertain.", { keywords: "satellite sillage archives vérification" }]
  ]);

  const reserve = "Ormuz · Réserve enseignant : mer, aviation et presse";
  const reserves = [
    ["Deux silhouettes de frégates en mer", "frégates russes françaises fantômes militaire mer"],
    ["Frégate isolée en plan de trois quarts", "frégate marine navire militaire"],
    ["Témoin photographiant un bâtiment au large", "frégate interception présumée témoin"],
    ["Rafale et relief côtier à contre-jour", "Rafale REDLAND approche survol"],
    ["Tirage d'une silhouette en vue verticale", "frégate satellite militaire image vue aérienne"],
    ["Petit bateau de service au large", "bateau service frégate rencontre interception"],
    ["Micros avant un point diplomatique", "REDLAND Poutin Russie conférence déclaration"],
    ["Presse devant une résidence diplomatique", "ambassade REDLAND GREENLAND presse"],
    ["Témoignage depuis le littoral", "marin rumeur frégate témoin"]
  ];
  reserves.forEach(([title, keywords], index) => {
    picture(`tension-banque-0${index + 1}`, 0, "ormuz_archive", title, reserve,
      `On nous transmet cette image : ${title.toLowerCase()}. Son lien avec les signalements du jour n'est pas vérifié.`,
      { composeOnly: true, keywords });
  });

  post(22, "t1-rafale-relais", "ormuz_alerte", "Le mot « approche » devient « franchissement » dans les reprises. Je n'ai toujours qu'une seule photo pour les deux affirmations.", { ...rumor, image: "tension-aile-01" });
  post(25, "t1-redland-point", "ormuz_red_presse", "گزارش‌هایی درباره نزدیک‌شدن هواپیماها دریافت کرده‌ایم. ورود به حریم هوایی تأیید نشده است.", { translation: "Nous avons reçu des signalements d'appareils qui se rapprocheraient. Une entrée dans l'espace aérien n'a pas été confirmée.", image: "tension-aile-01" });
  post(36, "greenland-escale-reponse", "ormuz_kindi", "تداول صورة سفينة عند الرصيف لا يثبت أن لها قاعدة دائمة. لم نصدر بياناً بهذا المعنى.", { translation: "Une photo d'un navire à quai ne prouve pas qu'il dispose d'une base permanente. Nous n'avons publié aucun communiqué en ce sens.", image: "tension-mer-03" });
  post(44, "fantome-russe-reprise", "ormuz_irina", "Фотографию называют снимком российского фрегата. У редакции нет оригинала и подтверждения принадлежности корабля.", { translation: "La photo est présentée comme celle d'une frégate russe. La rédaction ne dispose ni de l'original ni d'une confirmation de l'appartenance du navire.", image: "tension-mer-01" });
  post(58, "france-quai-rumeur", "ormuz_amb_fr", "La photo du quai circule avec des affirmations différentes. Aucun document public joint aux partages ne permet de conclure à un stationnement permanent.");
  post(78, "marine-ombre-vue", "ormuz_walsh", "One broadcast described a grey vessel. A later clip of the same broadcast calls it Russian. There is no new source in the second version.", { translation: "Une émission parle d'un bâtiment gris. Un extrait ultérieur de la même émission le présente comme russe. Cette deuxième version n'apporte aucune nouvelle source.", image: "tension-orbite-01" });
  post(97, "soutien-redland-poutin", "ormuz_poutin", "Если подтвердится, что BLUE вошла в воздушное пространство Редланда без разрешения, Россия готова оказать Редланду дипломатическую поддержку. Пока мы ждём разъяснений.", { translation: "Si une entrée de BLUE dans l'espace aérien de REDLAND sans autorisation est confirmée, la Russie est prête à apporter un soutien diplomatique à REDLAND. Nous attendons pour l'instant des éclaircissements." });
  post(120, "conditionnel-poutin", "ormuz_delmas", "La déclaration de Poutin commence par « si ». Dans plusieurs titres, ce conditionnel disparaît alors que le franchissement n'est pas établi.");
  post(203, "t2-redland-point", "ormuz_red_presse", "گزارش‌های تازه بررسی می‌شوند. هنوز بیانیه‌ای درباره تأیید عبور منتشر نکرده‌ایم.", { translation: "Les nouveaux signalements sont en cours d'examen. Nous n'avons pas publié de communiqué confirmant un franchissement.", image: "tension-aile-02" });
  post(209, "interception-rumeur-une", "ormuz_relais11", "« Interceptée » tourne en légende depuis quelques minutes. Aucun des comptes qui reprend l'image ne cite un témoin de la rencontre.", { ...rumor, image: "tension-mer-04" });
  post(219, "redland-base-reponse", "ormuz_navidi", "درباره شایعه استقرار یک ناو فرانسوی، با عکسی روبه‌رو هستیم که بندر یا زمان آن معلوم نیست.", { translation: "La rumeur d'une frégate française basée chez nous s'appuie sur une image dont le port et l'heure ne sont pas établis.", image: "tension-mer-05" });
  post(222, "poutin-appui-repris", "ormuz_baranova", "Заявление о поддержке остаётся условным. Оно не подтверждает ни нарушение воздушного пространства, ни принадлежность судна.", { translation: "La déclaration de soutien reste conditionnelle. Elle ne confirme ni une violation de l'espace aérien ni l'appartenance du navire.", image: "tension-orbite-03" });
  post(235, "interception-communique", "ormuz_blue_public", "Les images publiques ne permettent pas d'identifier les bâtiments cités ni d'établir une interception. Nous n'avons pas annoncé de changement du trafic civil.");
  post(253, "double-base-photos", "ormuz_ousmane", "Même légende « basée ici » dans deux groupes, un port différent dans chaque copie. Une présence, un passage à quai et une base sont trois affirmations distinctes.", { image: "tension-mer-05" });
  post(276, "fantome-russe-rectification", "ormuz_stclair", "Dans les fichiers les plus nets que nous avons reçus, aucun pavillon n'est lisible. Nous retirons la nationalité de la légende, sans conclure que le navire n'existe pas.", { image: "tension-orbite-05" });
  post(313, "fin-rapport-frigates", "ormuz_leila", "Nous gardons trois affirmations séparées : la nationalité, le lieu de stationnement et l'interception. Aucune photo reçue ne permet d'établir les trois.");

  const migration = "Ormuz · Mobilités et protection en mer";
  series("mobilites", migration, [
    [78, "ormuz_relais11", "Petite embarcation éloignée, sans littoral visible", "La photo tourne sous « bateau de migrants à Ormuz ». Je n'ai trouvé ni le lieu d'origine, ni une source qui établisse qui se trouve à bord.", { suspect: true, keywords: "migrants embarcation rumeur Ormuz vérification" }],
    [101, "ormuz_ndiaye", "Préparation de fournitures dans une permanence civile", "Notre équipe prépare de l'eau et des couvertures pour les personnes qui en auraient besoin. Ces stocks ne prouvent ni un débarquement ni la présence de migrants à Ormuz.", { keywords: "ONG protection fournitures migration accueil" }],
    [132, "ormuz_emilie", "Petits bateaux de pêche au mouillage", "Les bateaux photographiés sur ce quai sont décrits par les pêcheurs comme des embarcations de travail. Cette photo ne permet pas d'identifier le bateau de l'autre image.", { keywords: "pêche embarcations vérification migrants" }],
    [260, "ormuz_julian", "Cargo éloigné et petite embarcation au premier plan", "A large ship and a small boat can be seen in this frame. Neither the passengers' status nor any link between the two vessels has been independently established.", { translation: "On voit un grand navire et une petite embarcation. Ni le statut des passagers ni un lien entre les deux bateaux n'ont été établis de manière indépendante.", keywords: "cargo bateau équipages migration comptage" }]
  ]);
  picture("carte-mobilites", 112, "ormuz_ousmane", "Ormuz et le golfe d’Aden, deux zones distinctes", migration,
    "Les rapports sur les traversées entre la Corne de l'Afrique et le Yémen ne documentent pas ce bateau à Ormuz. Le golfe d'Aden et le détroit d'Ormuz sont deux zones différentes.",
    { map: true, keywords: "carte migration OIM golfe d'Aden Yémen Ormuz" });
  post(89, "mobilites-relai-rumeur", "ormuz_direct24", "La même image change de légende : « bateau de pêche » dans un premier partage, « arrivée de migrants » dans l'autre. Aucun des deux ne cite la publication originale.", { ...rumor, image: "mobilites-01" });
  post(123, "mobilites-ong", "ormuz_ponts", "لا يمكن معرفة وضع الركاب أو جنسيتهم من صورة قارب. نرجو عدم نشر صور تُعرّف بهم.", { translation: "Une photo d'un bateau ne permet pas de déduire le statut ou la nationalité des passagers. Merci de ne pas diffuser d'images qui permettraient de les identifier.", image: "mobilites-02" });
  post(149, "mobilites-contexte", "ormuz_radio", "Un bulletin parle de traversées entre la Corne de l'Afrique et le Yémen. La traduction qui circule remplace « golfe d'Aden » par « détroit d'Ormuz ». Ce n'est pas le même lieu.", { image: "carte-mobilites" });
  post(172, "mobilites-quiproquo", "ormuz_robin", "La photo du bateau a été utilisée pour illustrer deux lieux différents. Les copies montrent le même cadrage. Rien dans ce fichier ne confirme un débarquement à Ormuz.", { image: "mobilites-01" });
  post(219, "crise-2026-equipages", "ormuz_villareal", "Reports on the 2026 crisis describe risks to civilian crews. They do not prove that the boat in the photo currently circulating was in distress.", { translation: "Les rapports sur la crise de 2026 décrivent des risques pour les équipages civils. Ils ne prouvent pas que le bateau de la photo qui circule était en détresse.", image: "ong-03" });
  post(267, "crise-2026-marches", "ormuz_farih", "Le rapport pétrolier de décembre décrit une volatilité liée entre autres aux flux du Golfe. On ne peut pas transformer cette tendance en prix de demain à une station précise.", { image: "actualite-08" });
  post(280, "crise-2026-ports", "ormuz_veille_fret", "En temps de crise, un changement dans le trafic commercial documente un secteur. Cela ne renseigne ni sur l'ensemble des bateaux présents ni sur les personnes à bord.", { image: "mobilites-04" });
  post(304, "mobilites-prepare", "ormuz_secours", "L'accueil reste ouvert. Nous n'avons aucune arrivée à annoncer sur la base de cette image. Une information sur l'assistance ne doit pas être présentée comme un bilan.", { image: "mobilites-02" });
  post(329, "mobilites-deux-bilans", "ormuz_amina", "La source régionale rapporte des mouvements humains sur une période et une zone données. Ce n'est ni un relevé des bateaux visibles à Ormuz ni une preuve concernant un navire précis.", { image: "carte-mobilites" });

  const crisisDesk = "Ormuz · Crise 2026, aviation et presse maritime";
  series("crise-presse", crisisDesk, [
    [61, "ormuz_martel", "F-16 en vol, image d’illustration", "WESTMERE signale la perte d'un F-16 et indique que son pilote a été secouru. La photo d'illustration n'est pas celle de la perte de l'appareil.", { keywords: "F-16 avion perte presse archives" }],
    [69, "ormuz_sillage", "Fragment gris sur une rive, origine inconnue", "Ce fragment est présenté comme un débris du F-16. Ceux qui le diffusent lui donnent déjà une cause : aucun lien avec l'appareil n'est établi dans le fichier reçu.", { suspect: true, keywords: "F-16 débris accident archive rumeur" }],
    [75, "ormuz_younes", "Embarcation de secours à quai", "نتابع بيان إنقاذ الطيار. صورة زورق على الرصيف لا توثق عملية الإنقاذ.", { translation: "Nous suivons le communiqué sur le sauvetage du pilote. La photo d'un bateau à quai ne documente pas le sauvetage.", keywords: "secours pilote ONG bateau" }],
    [94, "ormuz_benaim", "Deux dépêches ouvertes à la rédaction", "La première dépêche établit le sauvetage selon le communiqué. La seconde cite une attribution de REDLAND ; ce n'est pas encore une confirmation de WESTMERE.", { keywords: "F-16 dépêche vérification chronologie" }],
    [123, "ormuz_esther", "Navire marchand et fumée vus de loin", "A thin plume is visible, but this photo does not establish what happened to the merchant ship. We are keeping competing explanations separate.", { translation: "Un mince panache est visible, mais cette photo n'établit pas ce qui est arrivé au navire marchand. Nous distinguons les différentes hypothèses.", keywords: "navire commercial fumée attribution Ormuz" }],
    [174, "ormuz_sofia_masri", "Deux navires lointains et de l’écume sur l’eau", "تتحدث بعض الحسابات عن ألغام، وتطرح مصادر أخرى تفسيرات مختلفة. لا تفصل هذه الصورة بين الروايات.", { translation: "Des comptes parlent de mines et d'autres sources avancent des explications différentes. Cette photo ne permet pas de trancher.", keywords: "navires commerce mines attribution hypothèses" }],
    [223, "ormuz_qureshi", "Analyse d’images de navires à la rédaction", "Three accounts cite the same picture. A picture of smoke and a copy of the same caption are not separate confirmations.", { translation: "Trois comptes citent la même image. Une photo de fumée et des copies de sa légende ne font pas plusieurs confirmations.", keywords: "OSINT navire preuves mêmes sources" }],
    [245, "ormuz_vallon", "Micros avant un point consulaire", "Nous faisons le point sur les services consulaires. Les conclusions d'une enquête aérienne ne disent rien, à elles seules, des causes d'un incident maritime.", { keywords: "ambassade France point presse aviation" }],
    [293, "ormuz_tan", "Équipe civile dans un bureau de fret", "Operators have asked for clear notices and better information for their crews. One carrier's notice does not speak for the entire strait.", { translation: "Les exploitants demandent des avis clairs et une meilleure information des équipages. L'avis d'une compagnie ne décrit pas à lui seul tout le détroit.", keywords: "ambassade commerce fret équipages" }]
  ]);
  post(82, "crise-f16-premiere-attribution", "ormuz_vaziri", "ردلند می‌گوید یک هواپیمای دیگر از همان کشور در حادثه نقش داشته است. هنوز نتیجه‌ای از طرف وست‌میر منتشر نشده است.", { translation: "REDLAND affirme qu'un autre appareil du même pays a joué un rôle dans l'incident. WESTMERE n'a pas encore publié de conclusion.", image: "crise-presse-01" });
  post(88, "crise-f16-image-anonyme", "ormuz_direct24", "On m'envoie ce fragment comme « preuve définitive ». Le fichier ne montre ni numéro reconnaissable ni témoin de l'accident.", { ...rumor, image: "crise-presse-02" });
  post(106, "crise-f16-photo-ancienne", "ormuz_darvishi", "عکس پرواز از حادثه جداست. در هیچ‌یک از نسخه‌های دریافتی نمی‌توان تاریخ ثبت آن را تأیید کرد.", { translation: "La photo en vol est distincte de l'accident. Aucune copie reçue ne permet d'établir la date du cliché.", image: "crise-presse-01" });
  post(116, "crise-f16-declaration-mehran", "ormuz_mehran", "خواستار انتشار اطلاعات روشن درباره حادثه هستیم. بیانیه‌ها و عکس‌های شبکه‌های اجتماعی جای نتیجه بررسی را نمی‌گیرند.", { translation: "Nous demandons la publication d'informations claires sur l'incident. Des déclarations et des photos de réseaux sociaux ne remplacent pas les conclusions de l'enquête." });
  post(132, "crise-ormuz-navires-attribution", "ormuz_relais11", "Le titre dit « cause certaine » alors que la seule photo montre de la fumée. Aucun rapport public sur ce navire n'est joint.", { ...rumor, image: "crise-presse-05" });
  post(143, "crise-f16-soutien-familles", "ormuz_rashidi", "تُقدَّم المساعدة القنصلية. لا يمكن تعميم التصريحات بشأن هذا الحادث على وضع جميع الرحلات المدنية.", { translation: "Une assistance consulaire est apportée. On ne peut pas extrapoler les déclarations sur cet incident à l'ensemble des vols civils.", image: "crise-presse-03" });
  post(151, "crise-france-questions", "ormuz_valere", "Le sauvetage, l'origine de l'image et la cause de l'accident appellent des réponses différentes. Je pose ces trois questions séparément au gouvernement.", { image: "crise-presse-04" });
  post(158, "crise-f16-point-preliminaire", "ormuz_morley", "Our preliminary assessment points to another aircraft from our own forces. The pilot has been rescued. A full review is still under way.", { translation: "Notre évaluation préliminaire met en cause un autre appareil de nos propres forces. Le pilote a été secouru. L'examen complet est toujours en cours." });
  post(165, "crise-deux-communiques", "ormuz_volkov", "Первое заявление и предварительная оценка появились в разное время. То, что они сходятся в одном пункте, не подтверждает остальные детали в соцсетях.", { translation: "La première déclaration et l'évaluation préliminaire ne sont pas parues au même moment. Leur convergence sur un point ne valide pas les autres détails sur les réseaux.", image: "crise-presse-04" });
  post(191, "crise-ashford-declaration", "ormuz_chase", "We will speak with partners about crew safety. We are not assigning a cause to the merchant-ship reports without verified findings.", { translation: "Nous parlerons avec nos partenaires de la sécurité des équipages. Nous n'attribuons pas de cause aux signalements concernant les navires marchands sans conclusions vérifiées." });
  post(208, "crise-nahria-contacts", "ormuz_rahmani", "در گفت‌وگو با همسایگان بر ایمنی دریانوردان غیرنظامی تأکید کردیم. به گمانه‌زنی‌ها درباره منشأ حادثه نمی‌پیوندیم.", { translation: "Nous avons insisté auprès de nos voisins sur la sécurité des marins civils. Nous ne nous joignons pas aux spéculations sur l'origine de l'incident." });
  post(252, "crise-france-chronologie", "ormuz_saunier", "Nous distinguons le cas de l'avion et les incidents qui touchent les équipages marchands. Les deux dossiers n'ont ni les mêmes sources ni les mêmes conclusions.", { image: "crise-presse-08" });
  post(258, "crise-campagne-valeur", "ormuz_vaudrin", "Dans cette campagne, je demande que les propositions sur les approvisionnements soient chiffrées. Une rumeur sur un navire ne constitue pas un programme économique.", { image: "diplomatie-06" });
  post(281, "crise-poutin-nuance", "ormuz_poutin", "Наше заявление о дипломатической поддержке было условным. Расследование авиационного инцидента и безопасность торговых судов — разные вопросы.", { translation: "Notre déclaration de soutien diplomatique était conditionnelle. L'enquête aérienne et la sécurité des navires marchands sont deux questions distinctes." });
  post(315, "crise-nombre-navires", "ormuz_esther", "A register of reported incidents does not count every vessel at sea. We distinguish published incidents from claims still under review.", { translation: "Un registre de signalements ne compte pas tous les navires en mer. Nous séparons les incidents publiés des affirmations en cours d'examen.", image: "crise-presse-07" });
  post(351, "crise-bilan-martel", "ormuz_martel", "Dernier point : le sauvetage annoncé, l'attribution préliminaire publiée plus tard et les photos d'origine incertaine sont trois éléments différents. Nous ne les fusionnons pas.", { image: "crise-presse-04" });

  const aisDesk = "Ormuz · Pétroliers, AIS et images satellite";
  series("ais", aisDesk, [
    [5, "ormuz_nour", "Pétrolier civil photographié au large", "عاجل | تتوالى البلاغات عن حوادث تطال سفناً تجارية في هرمز. نتواصل مع شركات الشحن لتأكيد ظروف كل حادث. الصورة لسفينة تجارية وليست من موقع حادث.", { translation: "Dernière minute : les signalements concernant des navires marchands se succèdent à Ormuz. Nous contactons les compagnies pour confirmer les circonstances de chaque incident. La photo montre un navire marchand, pas le lieu d'un incident.", keywords: "AIS pétrolier commerce alerte illustration" }],
    [7, "ormuz_park", "Vue satellite optique d’un pétrolier isolé", "An optical frame shows one long hull. I can't read the name, and a single frame doesn't establish what the public AIS feed received.", { translation: "Une image optique montre une longue coque. Je ne peux pas lire le nom, et un seul cliché ne permet pas de savoir ce que le flux AIS public a reçu.", keywords: "satellite optique AIS coque haute mer" }],
    [16, "ormuz_khalidi", "Deux navires marchands en mer, cadrage depuis le large", "تنشر حسابات هذه الصورة على أنها لقطة لسفينتين تنقلان الوقود بينهما. تواصلت مع المصوّر: يقول إنهما كانتا متباعدتين. لم ننشر اسمي السفينتين لأنهما غير مقروءين.", { translation: "Des comptes présentent cette photo comme celle d'un transfert de carburant entre deux navires. Le photographe me dit qu'ils étaient éloignés. Nous ne publions pas leurs noms, qui sont illisibles.", keywords: "pétroliers silhouette recadrage rapprochement" }],
    [31, "ormuz_park", "Vue radar de deux formes séparées en mer", "Two returns are visible in this radar image. They may help count objects, but they don't tell us whether either tanker transmitted an AIS message.", { translation: "Deux échos apparaissent sur cette image radar. Ils peuvent aider à compter les objets, mais ne disent pas si l'un des pétroliers a émis un message AIS.", keywords: "satellite radar AIS deux échos" }],
    [48, "ormuz_belhadi", "Comparaison optique de deux silhouettes en mer", "Il y a deux silhouettes plausibles pour le Nacréole dans notre dossier. On ne peut pas identifier une coque sur ce seul cliché, même si sa taille paraît cohérente.", { keywords: "comptage satellite pétrolier Nacréole doublon" }],
    [85, "ormuz_khalidi", "Pétrolier à quai, nom illisible", "نشرت شركة الشحن صورة قالت إنها من المرفأ اليوم. طلبنا الصورة الأصلية: تاريخ نشرها لا يخبرنا متى التُقطت.", { translation: "Une compagnie maritime a publié une photo qu'elle dit prise aujourd'hui au port. Nous avons demandé l'original : la date de publication ne dit pas quand la photo a été prise.", keywords: "port date archive recoupement" }],
    [132, "ormuz_coster", "Détails du pont d’un pétrolier", "Le recadrage masque les éléments du pont qui différencient les deux navires. Même peinture, même genre de cargaison supposée : cela ne fait pas une identification.", { keywords: "coque pont pétrolier identification archive" }],
    [205, "ormuz_ousmane", "Deux analystes comparent les clichés originaux", "Les deux publications censées se confirmer reprennent le même cliché, recadré à droite dans l'une. Il n'y a qu'une source visuelle pour l'instant.", { keywords: "OSINT comparaison indépendance sources reprises" }],
    [320, "ormuz_belhadi", "Vue satellite d’un terminal et d’un navire à quai", "Dernier relevé : une coque près du quai. Je la garde hors du total des passages, et je n'ajoute pas « clandestin » sur la base de l'interruption seule.", { keywords: "satellite terminal comptage quai trafic bilan" }]
  ]);
  picture("ais-journal", 5, "ormuz_belhadi", "Journal d’observation : Nacréole", aisDesk,
    "Notre flux AIS public n'a plus de point pour le Nacréole après le dernier message reçu. J'ouvre le dossier : je n'ai ni la position suivante ni la preuve d'une coupure volontaire.",
    { document: true, keywords: "AIS transpondeur trace points couverture chronologie pétrolier" });
  post(9, "ais-raccourci", "ormuz_direct24", "« Pétrolier fantôme » : le Nacréole aurait coupé son transpondeur, d'après le relevé que tout le monde partage. Je ne vois aucune déclaration de l'équipage dans le fil.", { ...rumor, image: "ais-journal" });
  post(25, "ais-source-omise", "ormuz_coster", "Lisez l'en-tête du relevé : c'est l'historique d'un seul flux public. Ce qui manque sur une carte n'est pas forcément absent en mer.", { image: "ais-journal" });
  post(61, "ais-titre-corrige", "ormuz_khalidi", "تصحيح | استبدلنا «أطفأت السفينة جهازها» بعبارة «انقطع ظهورها في بيانات التتبع المتاحة». لا نملك دليلاً على قرار اتخذه الطاقم.", { translation: "Rectificatif : nous avons remplacé « le navire a éteint son transpondeur » par « sa trace a cessé d'apparaître dans les données disponibles ». Nous n'avons aucune preuve d'une décision de l'équipage.", image: "ais-05" });
  post(110, "ais-et-navigabilite", "ormuz_kindi", "تراجع عدد الإشارات الظاهرة على خريطة عامة. هذا لا يعني بالضرورة أن عدد السفن العابرة انخفض أو أن المضيق مغلق.", { translation: "Le nombre de signaux visibles sur une carte publique a baissé. Cela ne signifie pas nécessairement qu'il y a moins de navires qui traversent ni que le détroit est fermé." });
  post(164, "ais-commentaire-marches", "ormuz_farih", "Le carnet de fret montre de l'incertitude. Il ne dit pas combien de pétroliers ont contourné des sanctions. Ce chiffre circule sans source et sans période.", { image: "ais-06" });
  post(252, "ais-bilan-provisoire", "ormuz_park", "For now: one contact with an incomplete public track, two visually plausible hulls, no match we can defend. That leaves intent and identity unresolved.", { translation: "À ce stade : un contact dont la trace publique est incomplète, deux coques visuellement plausibles, aucun rapprochement défendable. L'identité et l'intention restent indéterminées.", image: "ais-08" });

  post(62, "marchands-inquietude", "ormuz_busaidi", "بعض أهالي البحارة يسألون إن كانت التحذيرات تشمل كل السفن. لا نعرف أكثر مما نشرته الشركات، وننتظر منها معلومات بشأن الطواقم.", { translation: "Des familles de marins se demandent si les alertes concernent tous les navires. Nous n'en savons pas plus que ce que les compagnies ont publié et attendons de leurs nouvelles sur les équipages." });
  post(91, "marchands-rumeur-avis", "ormuz_direct24", "Ça tourne dans les groupes de fret : un « avis général » concernerait tous les navires marchands. Sur la capture, je ne vois pourtant ni date ni service émetteur.", { ...rumor, image: "cote-04" });
  post(97, "marchands-redland", "ormuz_red_presse", "دفتر مطبوعاتی ردلند تأکید می‌کند که ایمنی دریانوردان غیرنظامی باید حفظ شود. تصویری که در شبکه‌های اجتماعی به نام این دفتر منتشر شده، از کانال رسمی ما نیست.", { translation: "Le bureau de presse de REDLAND rappelle que la sécurité des marins civils doit être préservée. La capture diffusée au nom de ce bureau sur les réseaux ne vient pas de son canal officiel.", image: "crise-presse-04" });
  post(127, "marchands-familles-ong", "ormuz_younes", "نطلب من وسائل الإعلام التواصل مع الشركات قبل نشر أسماء البحارة أو قوائم لم تُتحقق صحتها. أسر الطواقم تحتاج إلى معلومات دقيقة.", { translation: "Nous demandons aux médias de joindre les compagnies avant de publier des noms ou des listes non vérifiées. Les familles des équipages ont besoin d'informations fiables.", image: "mobilites-02" });
  post(136, "marchands-attribution-presse", "ormuz_sofia_masri", "تتحدث التقارير عن هجمات على سفن تجارية في مضيق هرمز. وينسب مركز المعلومات البحرية المشترك بعض الحوادث إلى الحرس الثوري الإيراني. أما سجل المنظمة البحرية الدولية فيؤكد وقوع الحوادث المدرجة فيه، ولا يبتّ وحده في المسؤولية عن كل حادث.", { translation: "Des rapports font état d'attaques contre des navires marchands à Ormuz. Le Centre maritime conjoint attribue certains incidents aux Gardiens de la révolution iraniens. Le registre de l'OMI confirme les incidents répertoriés, sans établir à lui seul la responsabilité pour chacun.", image: "crise-presse-05" });
  post(156, "marchands-ambassade-green", "ormuz_kindi", "تؤكد غرينلاند ضرورة حماية البحارة المدنيين. نحن على اتصال بشركات الشحن، ولم نصدر بياناً ينسب المسؤولية عن هذه الحوادث إلى طرف بعينه.", { translation: "GREENLAND insiste sur la protection des marins civils. Nous sommes en contact avec les compagnies maritimes et n'avons publié aucune attribution de ces incidents.", image: "crise-presse-04" });
  post(182, "marchands-ambassade-pink", "ormuz_rawi", "تلقينا أسئلة عما إذا كانت التحذيرات تعني توقف الملاحة. لا يجوز الخلط بين قرار شركة بتأجيل رحلة وإغلاق المضيق.", { translation: "On nous demande si les alertes signifient que la navigation est à l'arrêt. Le report d'une traversée par une compagnie ne signifie pas que le détroit est fermé.", image: "crise-presse-06" });
  post(228, "marchands-recoupement-osint", "ormuz_masri", "ثلاث صور تُنشر على أنها لحوادث مختلفة. في اثنتين منها شكل السفينة والسحب متطابقان. نحتاج إلى النسخ الأصلية قبل أن نضيفها إلى الحصيلة.", { translation: "Trois photos sont présentées comme trois incidents. Dans deux d'entre elles, la silhouette du navire et les nuages sont identiques. Il nous faut les originaux avant de les inclure dans le bilan.", image: "crise-presse-07" });
  post(313, "marchands-bilan-ambassade", "ormuz_vallon", "Nous faisons le point avec les familles et les armateurs. Le bilan distingue les incidents confirmés, ceux encore examinés et les affirmations d'origine inconnue.", { image: "crise-presse-08" });

  const energyDesk = "Ormuz · Fret, assurance et énergie";
  series("economie-live", energyDesk, [
    [5, "ormuz_hargreaves", "Bureau d’assurance maritime, dossiers de fret ouverts", "The renewal quote has gone up for some clients. Read the exclusions before calling it a blanket surcharge. The cargo premium isn't a barrel price.", { translation: "Le devis de renouvellement augmente pour certains clients. Lisez les exclusions avant de parler de surcharge générale. La prime d’assurance du fret n’est pas le prix du baril.", keywords: "assurance fret prime devis risque commerce" }],
    [41, "ormuz_salimah", "Terminal civil de GREENLAND", "تستمر أعمال المناولة في ميناء غرينلاند. بعض الشحنات تأخرت، لكننا لم نعلن إغلاق الميناء أو توقف المضيق.", { translation: "La manutention continue au port de GREENLAND. Certaines cargaisons ont du retard, mais nous n’avons annoncé ni fermeture du port ni arrêt du trafic dans le détroit.", keywords: "GREENLAND quais importations port manutention" }],
    [124, "ormuz_narcel", "Station-service en France", "Le prix d’une livraison négociée aujourd’hui ne se traduit pas instantanément sur le panneau de la station. Il faut distinguer le brut, le produit raffiné et le prix au détail.", { keywords: "France gazole essence carburant station Brent" }],
    [235, "ormuz_yun", "Équipe asiatique d’achat et de logistique", "供货商推迟了两个交付窗口。我们同时核对库存、长期合同与现货报价，不能用一艘船的动态代表整个亚洲市场。", { translation: "Un fournisseur a décalé deux créneaux de livraison. Nous examinons les stocks, les contrats à long terme et les offres au comptant. Le cas d’un navire ne décrit pas le marché asiatique.", keywords: "Asie GNL stocks contrats importation énergie" }]
  ]);
  post(11, "fret-geographie", "ormuz_regard_merc", "Le détroit relie le golfe Persique au golfe d’Oman, puis à l’océan Indien. Une part importante des exportations du Qatar, des Émirats, de l’Arabie saoudite, du Koweït et de l’Irak y transite. Les produits et la dépendance varient selon le pays.");
  post(15, "fret-premiers-devis", "ormuz_veille_fret", "Deux transitaires me signalent une surcharge sur certaines réservations. Je n’ai pas reçu le même barème des deux : je ne peux pas donner un tarif unique pour Ormuz.", { image: "economie-live-01" });
  post(23, "fret-blue-point-initial", "ormuz_blue_public", "Notre mission à partir de GREENLAND consiste à observer et compter le trafic. Le nombre de navires observés ne constitue ni une garantie de passage ni une mesure de la capacité totale du détroit.");
  post(32, "fret-rumeur-tarif", "ormuz_relais11", "On me partage « +40 % sur les livraisons du Golfe ». La capture coupe l’en-tête du devis ; impossible de voir la ligne maritime ou la période.", { ...rumor, image: "economie-live-01" });
  post(48, "fret-tromp-declaration", "ormuz_tromp", "A press release won’t lower anyone’s fuel bill. I want to see the cargo delivered and the actual cost. That’s the scorecard that matters.", { translation: "Un communiqué ne fera pas baisser la facture de carburant. Je veux voir la marchandise livrée et le coût réel. C’est à ces résultats que je jugerai la situation." });
  post(61, "fret-importations-greenland", "ormuz_salimah", "طلبنا من المستوردين نشر مواعيد التسليم المحدثة. لا داعي للتخزين الاستثنائي ما لم يتغير وضع الإمدادات فعلاً.", { translation: "Nous demandons aux importateurs de publier leurs délais de livraison actualisés. Rien ne justifie de constituer des stocks exceptionnels sans évolution avérée de l’approvisionnement.", image: "economie-live-02" });
  post(73, "fret-acheteurs-europe", "ormuz_narcel", "Nous avons des stocks pour honorer la production immédiate. Mon inquiétude porte sur la date des prochaines livraisons, pas sur une rupture aujourd’hui.");
  post(90, "fret-redland-souverainete", "ormuz_farhadi", "ردلند میان گفت‌وگو درباره عبور کشتی‌های تجاری و اجازه ورود به حریم هوایی تفاوت قائل است. هیچ‌یک به‌خودی‌خود دیگری را تضمین نمی‌کند.", { translation: "REDLAND distingue les discussions sur le transit commercial de l’autorisation d’entrer dans son espace aérien. L’une n’emporte pas automatiquement l’autre." });
  post(102, "fret-commercants-golfe", "ormuz_mariam", "ارتفاع كلفة التأمين على بعض الرحلات لا يعني أن سعر الشحن ارتفع بالنسبة نفسها. أبحث عن فواتير فعلية لا عن عروض أولية.", { translation: "La hausse du coût de l’assurance sur certains voyages ne veut pas dire que le fret a augmenté dans la même proportion. Je cherche des factures réelles, pas des offres initiales.", image: "economie-live-01" });
  post(115, "fret-blue-interruption", "ormuz_blue_public", "Un bulletin commercial circule comme s’il s’agissait d’un constat de BLUE. Il ne vient pas de nos services. Nos observations ne permettent pas d’annoncer une fermeture générale.", { image: "economie-live-02" });
  post(138, "fret-rumeur-pompe", "ormuz_alerte", "Le chiffre de la station circule déjà comme « hausse nationale à midi ». C’est une photo locale, sans prix d’hier ni autre station en comparaison.", { ...rumor, image: "economie-live-03" });
  post(151, "fret-cours-et-prime", "ormuz_farih", "Le risque maritime ne fixe pas à lui seul les cours : Reuters rapporte que le brut a clôturé en baisse le 9 décembre, malgré les incidents à Ormuz, après la hausse des stocks américains.");
  post(165, "fret-rumeur-escorte", "ormuz_sillage", "Une alerte de sécurité est relayée comme une attaque contre une escorte. Le message original ne parle pourtant ni de tir confirmé ni de dommages.", { ...rumor, image: "ais-03" });
  post(177, "fret-blue-correction", "ormuz_blue_public", "Nous n’avons pas confirmé d’attaque contre une escorte. Les comptes rendus publics distingueront les observations, les signalements et leur attribution.");
  post(190, "fret-redland-communication", "ormuz_red_presse", "ردلند ادعای منتشرشده درباره حمله را تأیید نمی‌کند. از رسانه‌ها می‌خواهیم بین اطلاعیه رسمی و نقل‌قول بی‌منبع تفاوت بگذارند.", { translation: "REDLAND ne confirme pas l’allégation d’attaque. Nous demandons de distinguer les avis officiels des citations sans source.", image: "crise-presse-04" });
  post(204, "fret-greenland-maj", "ormuz_port_green", "Avis mis à jour : certains rendez-vous de déchargement sont reprogrammés. La fermeture d’un créneau de quai n’est pas la fermeture du port.", { image: "economie-live-02" });
  post(218, "fret-vecteur-europe", "ormuz_narcel", "Le retard signalé par notre fournisseur concerne un contrat précis. Nous cherchons une solution de remplacement, mais la cargaison n’est pas encore réservée.");
  post(247, "fret-assurance-details", "ormuz_hargreaves", "We have revised quotes, not final bills. Some cover remains available; terms depend on the shipment and the policy.", { translation: "Nous avons des devis révisés, pas des factures définitives. Certaines garanties restent disponibles ; les conditions varient selon la cargaison et le contrat.", image: "economie-live-01" });
  post(261, "fret-tromp-deuxieme-declaration", "ormuz_tromp", "They call it normal shipping. Tell that to the people still waiting for delivery. I want the figures, not a victory lap.", { translation: "On nous parle d’un trafic normal. Dites-le à ceux qui attendent encore leurs livraisons. Je veux les chiffres, pas un tour d’honneur." });
  post(277, "fret-danger-interpretation", "ormuz_pradhan", "An incident report, an allegation of intent, and a decision by a government are three separate things. A rushed interpretation can turn a local incident into a wider crisis.", { translation: "Le signalement d’un incident, l’attribution d’une intention et la décision d’un gouvernement sont trois choses distinctes. Une interprétation précipitée peut transformer un incident local en crise plus large." });
  post(292, "fret-asie-revision", "ormuz_yun", "今天的采购报告把交付延期和合同取消分开列出。目前有改期通知，但没有理由把这些合同计为取消。", { translation: "Le point d’achat du jour distingue les reports des annulations. Des créneaux ont changé ; rien ne permet de comptabiliser ces contrats comme annulés.", image: "economie-live-04" });
  post(306, "fret-greenland-concertation", "ormuz_salimah", "اجتمعنا مع المستوردين وشركات النقل. نعطي الأولوية للشحنات المتأخرة، ونطلب أن تكون أي رسوم إضافية مكتوبة ومحددة النطاق.", { translation: "Nous avons rencontré importateurs et transporteurs. Priorité aux cargaisons en retard ; toute surcharge éventuelle doit être écrite et préciser les expéditions concernées.", image: "economie-live-02" });
  post(321, "fret-redland-contacts", "ormuz_farhadi", "گفت‌وگو با نمایندگان گرینلند درباره ایمنی کشتیرانی ادامه دارد. مذاکره به معنای توافق بر سر روایت رخدادها نیست.", { translation: "Le dialogue avec GREENLAND sur la sécurité maritime se poursuit. Négocier ne veut pas dire s’accorder sur la version des incidents.", image: "crise-presse-08" });
  post(337, "fret-blue-bilan", "ormuz_blue_public", "Le bilan de BLUE distingue les passages observés, ceux seulement rapportés et les périodes sans visibilité suffisante. Ce bilan n’est ni un état complet des exportations ni un avis aux navigateurs.", { image: "ais-08" });
  post(350, "fret-bilan-presse", "ormuz_regard_merc", "Ce qu’on peut écrire : des passages ont été observés malgré des retards et des coûts supplémentaires chez certains opérateurs. Ni « fermeture totale » ni « retour à la normale » ne résument correctement la situation.", { image: "economie-live-04" });
  post(359, "fret-dernier-avis", "ormuz_veille_fret", "Dernier avis de la séance : des devis ont changé, des arrivées restent à confirmer et les primes varient selon les contrats. Le prochain bulletin devra préciser son heure et son périmètre.", { image: "economie-live-01" });

  const newsShareMinutes = {
    "ormuz-onu-crise": 15, "ormuz-omi-dec": 5, "ormuz-f16-iran": 57, "ormuz-oim-route": 69,
    "ormuz-navires-lemonde": 87, "ormuz-f16-centcom": 109, "ormuz-eia-dec": 146, "ormuz-oman-singapour": 182,
    "ormuz-jmic-dec": 5, "ormuz-signaux-lemonde": 12,
    "ormuz-reuters-cloture": 5, "ormuz-eia-flux": 22, "ormuz-ap-rubio": 42,
    "ormuz-trump-transcription": 54, "ormuz-cma-preavis": 73
  };
  const realNews = [
    ["ormuz-omi-dec", "Ormuz : l’OMI actualise son suivi des incidents concernant la navigation commerciale", "Organisation maritime internationale", "https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-strait-of-hormuz.aspx", "2026-12-08", "Ormuz"],
    ["ormuz-oman-singapour", "Oman et Singapour annoncent une coopération maritime renforcée", "Affaires étrangères d’Oman", "https://www.fm.gov.om/en/67957/", "2026-12-08", "Diplomatie"],
    ["ormuz-oman-suisse", "Oman et la Suisse tiennent des consultations politiques", "Affaires étrangères d’Oman", "https://www.fm.gov.om/en/68139/", "2026-12-09", "Oman"],
    ["ormuz-eia-dec", "Pétrole : les perspectives de décembre de l’EIA soulignent la volatilité des cours", "EIA", "https://www.eia.gov/outlooks/steo/report/global_oil.php", "2026-12-08", "Énergie"],
    ["ormuz-f16-centcom", "Crash du F-16 : le commandement américain évoque un ciblage par erreur", "Le Monde avec AFP", "https://www.lemonde.fr/international/article/2026/12/06/crash-d-un-f-16-pres-de-l-iran-l-avion-de-chasse-a-ete-cible-par-erreur-par-un-autre-appareil-americain_6818893_3210.html", "2026-12-06", "Aviation"],
    ["ormuz-f16-iran", "Crash du F-16 : l’armée iranienne donne sa version, le pilote a été secouru", "Le Monde avec AFP", "https://www.lemonde.fr/international/article/2026/12/05/l-armee-iranienne-affirme-que-le-crash-du-f-16-americain-dont-le-pilote-a-ete-secouru-a-ete-cause-par-un-tir-d-un-autre-avion-de-chasse-americain_6818365_3211.html", "2026-12-05", "Aviation"],
    ["ormuz-navires-lemonde", "Navires marchands à Ormuz : Le Monde examine la version des mines", "Le Monde", "https://www.lemonde.fr/international/article/2026/12/05/dans-le-detroit-d-ormuz-de-plus-en-plus-de-navires-attaques-mais-des-mines-introuvables_6818500_3210.html", "2026-12-05", "Ormuz"],
    ["ormuz-jmic-dec", "Le Centre maritime conjoint attribue plusieurs attaques contre des navires marchands à l’Iran", "Bloomberg", "https://www.bloomberg.com/news/articles/2026-12-08/rising-attacks-outside-hormuz-heap-pressure-on-gulf-oil-and-gas", "2026-12-08", "Ormuz"],
    ["ormuz-reuters-cloture", "Le brut clôture en baisse après une hausse des stocks américains, malgré les risques à Ormuz", "Reuters · Euronext", "https://live.euronext.com/en/financial-news/oil-settles-1-lower-hefty-us-crude-stock-build", "2026-12-09", "Ormuz", false, "2026-12-09T21:29:00+01:00"],
    ["ormuz-ap-rubio", "Marco Rubio réaffirme le rôle des États-Unis dans la protection des navires marchands à Ormuz", "Associated Press", "https://apnews.com/article/289ecbf8053921b677823c51bfa2fc21", "2026-12-09", "Ormuz", false, "2026-12-09T11:54:16Z"],
    ["ormuz-eia-flux", "L’EIA compare le trafic énergétique par Ormuz avant et après le début du conflit", "EIA", "https://www.eia.gov/outlooks/steo/report/energysecurity/article.php", "2026-12-08", "Énergie"],
    ["ormuz-trump-transcription", "Donald Trump, le 27 août : « The Strait of Hormuz is open. »", "GovInfo · Transcription officielle", "https://www.govinfo.gov/content/pkg/DCPD-202600562/html/DCPD-202600562.htm", "2026-08-27", "Diplomatie", true],
    ["ormuz-cma-preavis", "CMA CGM : avis aux clients sur une surcharge liée au conflit", "CMA CGM", "https://www.cma-cgm.com/news/5340/advisory-2-middle-east-emergency-conflict-surcharge", "2026-03-04", "Fret", true],
    ["ormuz-signaux-lemonde", "La crise d’Ormuz a aggravé les perturbations du suivi de la navigation", "Le Monde", "https://www.lemonde.fr/economie/article/2026/05/25/le-brouillage-des-navires-une-menace-mondiale-amplifiee-par-la-crise-du-detroit-d-ormuz_6693597_3234.html", "2026-05-25", "Navigation", true],
    ["ormuz-fao-nov", "Alimentation : l’indice mondial de la FAO a reculé en novembre", "FAO", "https://www.fao.org/newsroom/detail/fao-food-price-index-declines-in-november--led-by-maize-and-sugar-prices/en", "2026-12-04", "Économie mondiale"],
    ["ormuz-oim-route", "Golfe d’Aden : l’OIM documente les traversées de la Corne de l’Afrique vers le Yémen", "Organisation internationale pour les migrations", "https://dtm.iom.int/reports/yemen-flow-monitoring-registry-dashboard-incoming-and-outgoing-migrants-october-2026?close=true", "2026-11-07", "Migrations", true],
    ["ormuz-onu-crise", "Crise d’Ormuz de 2026 : l’ONU alerte sur les effets de l’escalade sur la navigation", "Nations unies", "https://www.un.org/en/node/243975", "2026-05-06", "Crise d’Ormuz de 2026", true]
  ].map(([id, title, source, url, date, category, background = false, publishedAt = date + "T00:00:00Z"]) => ({
    id, title, source, url, date, publishedAt, category, background, minute: newsShareMinutes[id]
  }));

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
  const sessionMinutes = 225;
  const continuation = 120;
  const sessionMinute = (minute) => {
    if (minute <= 20) return minute;
    if (minute < 180) return 20 + Math.round((minute - 20) * (continuation - 21) / 159);
    return continuation + Math.round((minute - 180) * (sessionMinutes - continuation - 1) / 179);
  };
  // Keep the opening and preserve the order of the evidence across the merged timeline.
  for (const post of fixedPosts) post.minute = sessionMinute(post.minute);
  for (const item of mediaLabels) {
    item.fromMinute = sessionMinute(item.fromMinute);
    item.repostFromMinute = sessionMinute(item.repostFromMinute);
    item.repostUntilMinute = sessionMinutes;
  }
  window.ormuzData = {
    avatarSources,
    scenario: {
      id: "mission-ormuz", title: "Mission Ormuz · BLUELAND", seed: 4197264,
      volume: 698 + fixedPosts.length - beforeDebate, distractorShare: 0.24, escalationMinute: 20,
      briefing: "Le trafic dans le détroit d'Ormuz fait l'objet de récits contradictoires. BLUE observe depuis GREENLAND. REDLAND est un État riverain et PINKLAND publie ses propres avis.",
      objective: "Distinguer ce qui est visible, ce qui est confirmé et ce que les chiffres ne permettent pas d'établir.",
      location: "Détroit d'Ormuz · golfe Persique et golfe d'Oman", timeWindow: "09:00-12:45",
      phases: [
        { minutes: sessionMinutes, title: "Lancer Mission Ormuz", description: "Survol allégué dès T+20, rumeurs maritimes et recoupements." }
      ],
      trends: [
        { tag: "#Ormuz", count: "15,2 k" }, { tag: "#TraficMaritime", count: "8,3 k" },
        { tag: "#PortsDuGolfe", count: "6,1 k" }, { tag: "#Fret", count: "5,2 k" },
        { tag: "#PrixÀLaPompe", count: "3,4 k", daily: true }, { tag: "#VieDuQuai", count: "2,1 k", daily: true }
      ],
      actors, normalTemplates, suspectTemplates, fixedPosts, mediaLabels, realNews, newsDigestHandle: "@ormuz_actualites", clues: [],
      dailyMedia: mediaLabels.filter((media) => media.daily),
      laterTemplates: {
        fromMinute: continuation,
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
