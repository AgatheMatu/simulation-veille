(() => {
  const data = window.m4OrvaleData;
  if (!data) return;
  const { scenario, avatarSources } = data;
  const politics = "Présidences et responsables politiques";
  const diplomacy = "Ambassades et diplomatie";
  const press = "Journalistes et correspondants";
  const verify = "OSINT, cartographie et vérification";
  const civic = "Voix de CAUCASIANLAND";
  const daily = "Actualité quotidienne et humour";
  const aid = "Secours et associations";
  const relays = "Relais et chaînes d'opinion";
  const biographies = [
    ["harold_brennan", "Harold Brennan", politics, "Former senator and foreign affairs committee chair in the exercise. Hearings and policy commentary.", "en"],
    ["elena_morovan", "Elena Morovan", politics, "Présidente de Danubia. Institutions civiles, commerce et sécurité en mer Noire."],
    ["alexei_korvin", "Alexei Korvin", politics, "Президент РЕДЛАНДА. Официальные заявления.", "ru"],
    ["maarja_vald", "Maarja Vald", diplomacy, "Envoyée de Danubia pour la coopération du bassin de la mer Noire."],
    ["kemal_demiren", "Kemal Demiren", diplomacy, "Diplomate turc auprès des organisations de coopération régionale.", "en"],
    ["joelle_kande", "Joëlle Kandé", diplomacy, "Ambassadrice de Belrive auprès des organisations internationales."],
    ["nicolas_kerouac", "Nicolas Kerouac", verify, "J'étudie les marchés des céréales et le coût de l'assurance maritime."],
    ["nikita_sorov", "Nikita Sorov", diplomacy, "Представитель посольства России. Пресс-релизы и публичные заявления.", "ru"],
    ["nadia_rashid", "Nadia Rashid", press, "مراسلة للشؤون الإقليمية. تغطية ميدانية ومراجعة المصادر.", "ar"],
    ["mira_tan", "Mira Tan", press, "Foreign correspondent. Black Sea region, trade and humanitarian affairs.", "en"],
    ["arthur_lenoir", "Arthur Lenoir", press, "Journaliste aviation. Archives et entretiens ; jamais de position d'appareil en direct."],
    ["maia_beridze", "Maïa Beridze", press, "Radio locale. Beaucoup d'appels à l'antenne, peu de certitudes entre deux bulletins."],
    ["levan_gorieli", "Levan Gorieli", press, "Photographe indépendant dans les petites villes de CAUCASIANLAND."],
    ["nora_contours", "Nora | Contours", verify, "Cartographe. Mes fonds de carte sont publics ; vérifiez toujours leur date et leur légende."],
    ["pavel_atlas", "Pavel Deren", verify, "Cartographie historique du bassin. Je collectionne les éditions et les légendes."],
    ["amandine_verifie", "Amandine Koffi", verify, "Journaliste de vérification. Rectificatifs publics à la suite de chaque article."],
    ["ilyas_sources", "Ilyas | Recoupements", verify, "Sources ouvertes, archives et comparaison de versions d'une même photo."],
    ["amelie_preuve", "Amélie Fraysse", verify, "Cellule de vérification. Des dates, des sources et parfois des dossiers sans conclusion."],
    ["louis_micro", "Louis au micro", daily, "Humoriste de scène. Mes blagues ne sont pas des dépêches."],
    ["mado_pas_bref", "Mado | Pas bref", daily, "Stand-up, chroniques de radio et mauvaises excuses de retard."],
    ["lina_manalive", "Lina ManaLive", daily, "Jeux vidéo, streams du soir et manettes qui ne chargent jamais."],
    ["davit_four", "Davit | La Fournée", civic, "Boulanger à Orvale. Horaires, arrivages de farine et nouvelles du quartier."],
    ["lia_carnet", "Lia | Carnet d'Orvale", civic, "J'habite dans les hautes rues d'Orvale. Photos, météo et vie du quartier."],
    ["sarah_fret", "Sarah Vigne", press, "Journaliste économie. Prix, importations et chaînes logistiques."],
    ["giorgi_chez_moi", "Giorgi | Chez moi", civic, "Commerçant. Je veux que les décisions sur Orvale se prennent à Orvale."],
    ["toma_atelier", "Toma | L'Atelier", civic, "Mécanicien à Orvale. Je publie parfois les retards de livraison et les photos des travaux."],
    ["ana_librairie", "Ana | Librairie des pentes", civic, "Librairie indépendante et boîte à livres. Fermetures signalées ici."],
    ["merab_habitant", "Merab | Quartier haut", civic, "Même quartier depuis trente ans. Je ne publie que ce que j'ai aperçu depuis chez moi."],
    ["elene_entraide", "Elene | Entraide", aid, "Bénévole dans le centre municipal. Besoins et horaires mis à jour sur ce compte."],
    ["aram_les_mains", "Aram | Savoir-faire", civic, "Réparations et vie de quartier. Les infos viennent d'abord du café et du marché."],
    ["yannis_sport", "Yannis Perrot", daily, "Foot amateur et accessibilité des équipements sportifs."],
    ["mei_lumiere", "Mei Lian", press, "Independent photographer. Culture, transport and everyday life.", "en"],
    ["mathis_decrypte", "Mathis Roux", press, "Reporter TV. Je couvre les rumeurs d'images et la façon dont elles se propagent."],
    ["eva_civils", "Eva Messier", aid, "Coordinatrice de l'association Horizon civils. Infos pratiques, pas de bilan sans confirmation."],
    ["sanjay_fret", "Sanjay Ravik", verify, "Freight analyst. Rail, ports and inland supply chains.", "en"],
    ["cem_antenne", "Cem Arslan", press, "Karadeniz'den yerel haberler ve radyo yayınları.", "tr"],
    ["agnes_satire", "Agnès Retard", daily, "Chronique satirique. Une annonce lundi peut être une blague mardi."],
    ["leo_tribunes", "Léo | Tribunes", daily, "Matchs et déplacements, même quand les prolongations me font rater le dernier train."],
    ["camille_cyclable", "Camille | Roue libre", daily, "Vie à vélo, signalements de piste et photos de stationnement."],
    ["farid_comedie", "Farid Lamri", daily, "Comedy-club et sketches du mercredi. Comptes de transport, je vous lis."],
    ["julia_pixels", "Julia Pixel", daily, "Journaliste jeux vidéo. Les captures non officielles ne sont pas des annonces."],
    ["salma_antenne", "Salma | Le journal du soir", press, "صحافية إذاعية. أخبار الناس والنقل والمساعدات.", "ar"],
    ["baran_image", "Baran Nouri", press, "Photographe indépendant. Ville, campagne et métiers du quotidien."],
    ["aya_cuisine", "Aya | La Table du jour", daily, "Cuisine de saison, marché et petits prix."],
    ["laure_quotidien", "Laure | Entre deux bus", daily, "École, transports et vie familiale. Escaliers évités quand je peux."],
    ["erik_halden", "Erik Halden", politics, "President of the Republic of Nordvik in the exercise. Official statements and interviews.", "en"],
    ["maya_diallo", "Maya Diallo", politics, "Ministre des Affaires européennes de Belrive. Intervient sur la diplomatie et les mesures civiles."],
    ["vera_gazeli", "Vera Gazeli", politics, "Ancienne cheffe du gouvernement de CAUCASIANLAND. Je relaie les questions des municipalités."],
    ["orvale_enfil", "Orvale en fil", relays, "On suit les alertes dans les groupes. Envoyez vos captures."],
    ["viktor_bassin", "Viktor | Chronique du bassin", relays, "Éditorialiste indépendant. Je défends le rapprochement avec REDLAND."]
  ];
  const organizations = [
    ["amb_fr_caucasus", "Ambassade de France · CAUCASIANLAND", diplomacy, "Services consulaires et communiqués publics.", "AF", "#24456a"],
    ["amb_red_caucasus", "Ambassade de REDLAND", diplomacy, "Дипломатические сообщения и публичные заявления.", "RD", "#853747", "ru"],
    ["amb_us_caucasus", "US Mission | CAUCASIANLAND", diplomacy, "Public statements and consular service information.", "US", "#2c4c62", "en"],
    ["bureau_damas_presse", "Bureau de presse · Damas", diplomacy, "تصريحات دبلوماسية وإحاطات للصحافة ضمن التمرين.", "DP", "#4b5c53", "ar"],
    ["coalition_press", "Coalition · Salle de presse", diplomacy, "Public statements, published records and press briefings.", "CP", "#35485e", "en"],
    ["horizon_civils", "Horizon civils", aid, "Association indépendante : accueil, vêtements et lien avec les services publics.", "HC", "#347262"],
    ["veille_humanitaire", "Veille Humanitaire", aid, "Observatoire indépendant des informations relatives aux secours.", "VH", "#a63542"],
    ["atlas_mer_noire", "Atlas Mer Noire", verify, "Géographie physique et cartes thématiques. Aucune localisation active de navires.", "AM", "#175e76"],
    ["atelier_sat", "Atelier image orbitale", verify, "Comparaison d'archives et d'images publiques. Une bonne légende n'est pas une preuve.", "AO", "#405852"],
    ["redland_monde", "REDLAND Monde", relays, "Публикуем российскую и региональную повестку.", "RM", "#a5394e", "ru"],
    ["initiative_orvale", "Initiative pour Orvale", civic, "Collectif opposé à la présence de la coalition. Notre priorité : la représentation des habitants.", "IO", "#496239"],
    ["caucasus24", "Caucase 24", press, "Le fil de la rédaction locale. Communiqués, terrain et courriers de lecteurs.", "C24", "#224c6f"],
    ["fil_bassin", "Fil du bassin", relays, "Reprises locales et internationales, sans accès indépendant aux sources.", "FB", "#50445f"],
    ["cellule_verif", "Les Recoupeurs", verify, "Vérifications signées et archives de corrections.", "LR", "#274e62"],
    ["signalement_contenus", "Observatoire des contenus violents", verify, "Suivi de la circulation des images violentes, sans rediffusion des appels ni de leurs auteurs.", "OC", "#37546c"],
    ["info_rail_fr", "Quai & Trafic", daily, "Le train du matin, les abonnements et la foule du vendredi.", "QT", "#1a6a55"],
    ["fixe_carbu", "Le plein d'abord", daily, "Prix affichés, écarts entre stations et tickets à garder.", "LP", "#60503d"],
    ["soirees_orvale", "Scènes d'Orvale", daily, "Petites salles, concerts, stand-up et les dernières places au balcon.", "SO", "#665079"],
    ["marches_bassin", "Marchés du bassin", press, "Économie maritime, céréales et distribution.", "MB", "#5a672e"]
  ];
  const icon = (mark, color, index) => {
    const framing = [
      '<circle cx="80" cy="80" r="63" stroke="#fff" opacity=".58" stroke-width="2" fill="none"/>',
      '<path d="M37 45h86M37 118h86" stroke="#fff" opacity=".7" stroke-width="4"/>',
      '<path d="M80 14l58 33v66l-58 33-58-33V47z" stroke="#fff" opacity=".52" stroke-width="2" fill="none"/>'
    ][index % 3];
    return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><rect width="160" height="160" fill="${color}"/>${framing}<text x="80" y="94" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-weight="800" font-size="41">${mark}</text></svg>`);
  };
  const add = (handle, name, composeGroup, bio, language = "fr", avatar, index) => {
    const low = composeGroup === relays;
    const verified = composeGroup === politics || composeGroup === diplomacy || composeGroup === press || composeGroup === aid;
    scenario.actors.push({
      handle: "@" + handle, name, bio, location: composeGroup === daily ? "France et CAUCASIANLAND" : "CAUCASIANLAND et mer Noire",
      language, avatar, composeGroup, scriptedOnly: true, verified: verified && !low,
      accountType: composeGroup === politics ? "political" : undefined,
      stance: low ? "amplifier" : composeGroup === civic || composeGroup === daily ? "citizen" : composeGroup === verify ? "analyst" : "media",
      trust: low ? "low" : verified || composeGroup === verify ? "high" : "medium",
      followers: low ? 71 + index * 23 : composeGroup === politics ? 74300 + index * 1901 : 820 + index * 137,
      following: low ? 308 + index * 11 : 37 + index * 7
    });
  };
  biographies.forEach(([handle, name, group, bio, language], index) => {
    const avatar = `m4-portrait-${String(index + 1).padStart(2, "0")}.jpg`;
    avatarSources[avatar] = `./assets/avatars/${avatar}`;
    add(handle, name, group, bio, language, avatar, index);
  });
  organizations.forEach(([handle, name, group, bio, mark, color, language], index) => {
    const avatar = "m4-sigle-" + handle;
    avatarSources[avatar] = icon(mark, color, index);
    add(handle, name, group, bio, language, avatar, index + biographies.length);
  });
  add("donald_tromp", "Donald Tromp", politics, "President of Ameria in the exercise. Official statements and policy announcements.", "en", "avatar_political_donald_tromp.jpg", 69);
  add("vladmir_poutin", "Vladmir Poutin", politics, "Президент России в рамках учения. Публичные выступления и заявления.", "ru", "avatar_political_vladmir_poutin.jpg", 70);
  add("gabriel_attel", "Gabriel Attel", politics, "Responsable politique français. Contrôle parlementaire et affaires européennes.", "fr", "avatar_political_gabriel_attel.jpg", 71);
  add("marine_lepennec", "Marine Le Pennec", politics, "Responsable politique française. Affaires étrangères et contrôle de l'action publique.", "fr", "avatar_political_marine_lepennec.jpg", 72);
  add("sandrine_roussot", "Sandrine Roussot", politics, "Députée française. Travail sur l'accès des secours et les questions internationales.", "fr", "avatar_political_sandrine_roussot.jpg", 73);
  add("jl_melenchant", "J.-L. Mélenchant", politics, "Responsable politique français. Diplomatie, rôle du Parlement et politique extérieure.", "fr", "avatar_political_jl_melenchant.jpg", 74);
  add("whalid_berbere", "Whalid le Berber", "Témoins et correspondants indépendants", "Chroniqueur malien. Je transmets parfois des images qu'on m'envoie ; les originaux ne sont pas toujours accessibles.", "fr", "avatar_human_whalid_berbere.jpg", 75);
  const lawyers = [
    ["claire_mareuil", "Claire Mareuil", "Professeure de droit international humanitaire. Je sépare les faits établis de leur qualification juridique.", "fr"],
    ["ismael_kone_juriste", "Ismaël Koné", "International law scholar. Civilian protection, public reporting and evidence.", "en"],
    ["deniz_aydin_droit", "Deniz Aydın", "Uluslararası hukuk araştırmacısı. Sivil koruma ve açık kaynaklar.", "tr"],
    ["laila_hakim", "Laila Hakim", "باحثة في القانون الدولي الإنساني وحماية المدنيين. أتابع كيفية توثيق الشهادات.", "ar"]
  ];
  lawyers.forEach(([handle, name, bio, language], index) => {
    const avatar = `m4-juriste-0${index + 1}.jpg`;
    avatarSources[avatar] = `./assets/avatars/${avatar}`;
    add(handle, name, "Droit international et protection des civils", bio, language, avatar, 76 + index);
  });

  const casePortrait = (index) => {
    const avatar = `m4-portrait-recoupement-${String(index).padStart(2, "0")}.jpg`;
    avatarSources[avatar] = `./assets/avatars/${avatar}`;
    return avatar;
  };
  for (const [handle, index] of [["@whalid_berbere", 1], ["@vladmir_poutin", 2]]) {
    scenario.actors.find((actor) => actor.handle === handle).avatar = casePortrait(index);
  }
  const additionalVoices = [
    ["sarah_mercier", "Sarah Mercier", politics, "Députée française. Membre de la commission des affaires étrangères dans le scénario.", "fr"],
    ["laurent_delaunay", "Laurent Delaunay", politics, "Sénateur français. Travaille sur les transports, les collectivités et le contrôle de l'action publique.", "fr"],
    ["ines_vautrin", "Inès Vautrin", "Droit international et protection des civils", "Avocate en droit international humanitaire. Chroniques sur la qualification des faits et la protection des civils.", "fr"],
    ["idris_ndour", "Idris N’Dour", "Droit international et protection des civils", "International law lecturer. Evidence and language in public reporting.", "en"],
    ["celine_abadi", "Céline Abadi", aid, "Médecin dans un centre de santé civil. Je relaie les horaires du centre et les avis publics locaux.", "fr"],
    ["daria_tuman", "Дарья Туман", press, "Корреспондент по делам Причерноморья. Местные новости и архивы.", "ru"],
    ["nika_sadradze", "Nika Sadradze", press, "Chroniqueur du littoral. Je couvre les transports civils et les informations du port.", "fr"],
    ["tamara_gelashvili", "Tamara Gelashvili", aid, "Accueil du foyer municipal d'Orvale. Pour les horaires, je renvoie toujours à notre publication datée.", "fr"],
    ["karim_qattan", "كريم قطان", press, "صحافي إقليمي يتابع أخبار القوقاز والتقارير الإنسانية.", "ar"],
    ["zeynep_kaya", "Zeynep Kaya", press, "Yerel radyo muhabiri. Karadeniz, ulaşım ve röportajlar.", "tr"],
    ["luca_varga", "Luca Varga | Mer Noire", verify, "Maritime archives and open sources. I compare published images, not current ship positions.", "en"],
    ["nora_kader", "Nora Kader | Archives visuelles", verify, "Je travaille sur les images de presse. Je garde le lien de la première publication au lieu de sa seule capture.", "fr"],
    ["alice_regnier", "Alice Régnier", aid, "Bénévole dans une association de soutien civil. Je ne publie pas les données des familles.", "fr"],
    ["jules_marin", "Jules Marin", daily, "Humour, radio locale et chroniques de la vie quotidienne. Mes chutes ne sont pas des dépêches.", "fr"]
  ];
  additionalVoices.forEach(([handle, name, group, bio, language], index) => {
    add(handle, name, group, bio, language, casePortrait(index + 3), 80 + index);
  });

  const byHandle = new Map(scenario.actors.map((actor) => [actor.handle.slice(1), actor]));
  data.addPost = (minute, slug, handle, content, options = {}) => {
    const actor = byHandle.get(handle);
    if (!actor) throw new Error("Auteur M4 introuvable : " + handle);
    const scale = options.suspect ? 990 : actor.verified ? 260 : 53;
    scenario.fixedPosts.push({
      id: "m4-chronique-" + slug, minute, actor: actor.handle, content,
      language: actor.language, likes: scale + 4 * (minute % 33),
      reposts: Math.round(scale * .41), replies: Math.round(scale * .09), ...options
    });
  };
  const p = data.addPost;
  p(18, "gazeli-services", "vera_gazeli", "Depuis la prise de contrôle par REDLAND, les communes reçoivent des consignes différentes. Une restriction d'accès ne veut pas dire que toute la vie du district s'arrête.");
  p(31, "consultation-ambassade", "amb_fr_caucasus", "Nos services consulaires répondent aux demandes des ressortissants. Les horaires et les contacts à jour sont publiés sur nos canaux officiels.");
  p(52, "korvin-communique", "alexei_korvin", "Гражданские службы КАУКАСИАНЛАНДА продолжают работу. За информацией обращайтесь к местным властям.", { translation: "Les services civils de CAUCASIANLAND continuent de fonctionner. Pour les informations, consultez les autorités locales." });
  p(73, "envoyee-mairies", "maarja_vald", "Les municipalités nous disent manquer de messages clairs sur la circulation et les livraisons. Une ligne d'information civile est utile ; une carte virale ne la remplace pas.");
  p(88, "nadia-temoins", "nadia_rashid", "تحدثنا إلى شاهدين. أحدهما سمع صوتا قويا، والآخر لم يشاهد أي إطلاق نار. لا يمكن تأكيد الرواية من هاتين الشهادتين.", { translation: "Nous avons parlé à deux témoins. L'un a entendu un bruit fort, l'autre n'a vu aucun tir. Ces témoignages ne confirment pas le récit qui circule." });
  p(111, "redland-avant", "amb_red_caucasus", "Посольство не подтверждает сведения о закрытии всех гражданских учреждений. Следите за объявлениями муниципалитетов.", { translation: "L'ambassade ne confirme pas la fermeture de tous les services civils. Consultez les avis des municipalités." });
  p(129, "tromp-brief", "donald_tromp", "Lots of dramatic maps, very few dates. I asked for a briefing on CAUCASIANLAND. Until then, a viral picture is not a foreign policy.", { translation: "Beaucoup de cartes spectaculaires, très peu de dates. J'ai demandé un point sur CAUCASIANLAND. D'ici là, une image virale n'est pas une politique étrangère." });
  p(145, "sorov-echanges", "nikita_sorov", "Вопросы гражданских поставок должны решаться с местными службами. Фотографии в соцсетях не заменяют официальных уведомлений.", { translation: "Les questions de livraisons civiles doivent être traitées avec les services locaux. Les photos sur les réseaux sociaux ne remplacent pas les avis officiels." });
  p(161, "morovan-navigation", "elena_morovan", "La circulation civile sur la mer Noire n'est pas un sujet de communication de crise. Nous demandons que les avis de navigation et les déclarations politiques restent distincts.");
  p(172, "brennan-declarations", "harold_brennan", "A press statement is not a finding of fact. Congress should distinguish eyewitness accounts from what gets added in reposts.", { translation: "Une déclaration à la presse ne vaut pas constat. Le Congrès devrait distinguer les témoignages directs de ce qui est ajouté dans les reprises." });
  p(190, "manifestation-civile", "initiative_orvale", "Nous contestons la présence de la coalition. Notre rassemblement porte sur le droit des habitants à être entendus ; les images de foule ne parlent pas au nom de tout le district.");
  p(204, "salma-vehicules", "salma_antenne", "تداولت حسابات محلية صورة لشاحنات بلا علامات واضحة. لم نتأكد من هوية الجهة التي تستخدمها.", { translation: "Des comptes locaux relaient une photo de camions sans signes distinctifs. Nous n'avons pas vérifié qui utilise ces véhicules." });
  p(214, "halden-info", "erik_halden", "Our priority is civilian access and reliable information. Nordvik has not endorsed claims based on the images circulating this morning.", { translation: "Notre priorité est l'accès civil et la fiabilité des informations. Nordvik n'a pas repris les affirmations fondées sur les images qui circulent." });
  p(218, "mei-reportage", "mei_lumiere", "Shop owners I met described different delays. The photo used by several accounts does not show the shops I visited.", { translation: "Les commerçants que j'ai rencontrés décrivent des retards différents. La photo utilisée par plusieurs comptes ne montre pas les boutiques que j'ai visitées." });
  p(227, "coalition-accusation", "coalition_press", "We are aware of allegations concerning missing property and French personnel. The images published so far do not establish who moved the items. Witness reports can be submitted separately.", { translation: "Nous avons connaissance des accusations concernant des biens disparus et des personnels français. Les images publiées jusqu'ici n'établissent pas qui a déplacé les biens. Les témoignages peuvent être transmis séparément." });
  p(251, "comparaison-cargo", "sanjay_fret", "A dark hull in a crop does not tell you what its owner does. The original acquisition and the caption are two separate records.", { translation: "Une coque sombre sur un recadrage ne renseigne pas sur son propriétaire. L'acquisition originale et la légende sont deux documents distincts." });
  p(260, "us-mission", "amb_us_caucasus", "We have requested additional information from local contacts. Embassy service notices are published separately from our public statements.", { translation: "Nous avons demandé des précisions à nos interlocuteurs locaux. Les avis de service consulaires sont publiés séparément de nos déclarations publiques." });
  p(277, "redland-monde-recadrage", "redland_monde", "Кадры с площади опубликованы без даты. В нескольких репостах фотографию назвали сегодняшней.", { translation: "Les images de la place ont été publiées sans date. Plusieurs reprises présentent la photo comme prise aujourd'hui." });
  p(293, "veille-violence", "signalement_contenus", "Une chaîne extrémiste a tenté de récupérer les images de l'incendie. Aucune source indépendante ne confirme sa revendication. Nous suivons la circulation de la capture sans relayer le message d'origine.");
  p(308, "diplomatie-kande", "joelle_kande", "Les interlocuteurs locaux demandent que les services d'aide puissent travailler sans être assimilés à un camp. Des garanties annoncées ne suffisent pas : nous attendons des informations vérifiables.");
  p(326, "belrive-civils", "maya_diallo", "Nous demandons une enquête indépendante sur les accusations de pillage, et le maintien de l'accès des secours. Une vidéo republiée par dix comptes n'est pas dix témoignages.");
  p(346, "samir-bilan", "samir_bennour", "En fin de journée, les deux commerçants que nous avons revus parlent bien d'un déplacement de cartons. Aucun n'a identifié de Français sur place. Notre reportage continue.");
})();
