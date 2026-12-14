(() => {
  const rosters = {
    "deir-ez-zor-convoi-francais": ["redland", [
      ["suleiman", "Kamal Suleiman", "ar", "Éditorialiste de REDLAND, opposé à la présence de BLUE.", "Accusateur : exige des comptes publics.", "BLUE présente sa présence comme provisoire. Où est la date de départ ?", "Les habitants demandent des réponses, pas une nouvelle conférence de presse."],
      ["houri", "مريم الحوري", "ar", "Militante du Front civique de REDLAND.", "Mobilisateur : appelle à exprimer un désaccord public.", "La présence de BLUE doit être débattue ici, pas seulement dans les capitales de la coalition.", "Notre revendication est simple : un débat public sur la présence étrangère."],
      ["cretes", "بيانات البازلت | Communiqués des Crêtes", "ar", "Canal de communiqués du Groupe armé des Crêtes de Basalte, à REDLAND.", "Communiqué sec : dément une annonce et conteste la position de BLUE.", "Nous démentons l'annonce d'un accord avec BLUE. Le message qui circule n'a pas été publié sur ce compte.", "Les déclarations de la coalition n'engagent pas le Groupe des Crêtes de Basalte."],
      ["sabet", "نرگس ثابت", "fa", "Chronique juridique en persan. Critique des accords militaires étrangers.", "Juridique : conteste la légitimité du mandat.", "Quelle autorité a signé l'accord avec BLUE, et où peut-on le lire ?", "Une déclaration de soutien politique n'est pas un mandat public."],
      ["silex", "Bureau Silex", "ar", "Canal du porte-parole du Mouvement armé Silex, établi à REDLAND.", "Porte-parole : rejette les propos qu'on lui attribue et refuse la médiation de BLUE.", "Nous n'avons donné aucun entretien à la rédaction citée. Cette citation n'est pas de notre porte-parole.", "Le Mouvement Silex ne reconnaît pas BLUE comme médiateur dans ce dossier."],
      ["qin", "秦媛 | Qin Yuan", "zh", "Chroniqueuse économique chinoise, favorable à des partenariats sans BLUE.", "Économique : critique les coûts et les promesses.", "Les partenaires locaux attendent des contrats et des services qui tiennent, pas la promesse d'une présence indéfinie.", "On juge la coopération aux services rendus, pas au nombre de communiqués."],
      ["ghanem", "نادر غانم", "ar", "Porte-parole d'un collectif de commerçants du sud de REDLAND.", "Terrain : parle des conséquences pour les commerces.", "Les commerçants veulent des horaires fiables. Que BLUE explique ce que sa présence y change.", "On parle de stabilité au journal. Dans les boutiques, on attend de voir les prochains arrivages."],
      ["navas", "Inés Navas", "es", "Éditrice d'une lettre internationale critique des interventions extérieures.", "Éditorial : compare les discours et les engagements.", "Nos lecteurs demandent à BLUE de publier les engagements qu'elle dit avoir pris.", "On nous promet un bilan. Commençons par publier la liste des promesses."],
      ["relais_cretes", "Relais des Crêtes", "fr", "Compte anonyme affilié au Groupe armé des Crêtes de Basalte. Reprises de communiqués et de démentis.", "Relais partisan : reprend les communiqués sans fournir de source indépendante.", "Le canal des Crêtes dément l'accord annoncé. Je relaie son démenti, sans confirmation indépendante.", "Des journalistes citent notre canal comme une deuxième source. Nous reprenons pourtant le même communiqué."],
      ["sahar_radio", "ضحى رحيم", "ar", "Satiriste et animatrice de radio à REDLAND.", "Ironique : détourne les slogans publics.", "Le communiqué de BLUE tient en trois mots : « circulez, on explique ». Nous attendons l'explication.", "Pour l'instant, le seul service qui arrive à l'heure, c'est le communiqué."]
    ]],
    "m4-orvale": ["m4", [
      ["tamarov", "Davit Tamarov", "en", "Rédacteur du Journal d'Orvale, critique de la coalition.", "Accusateur : conteste les déclarations de BLUE.", "BLUE parle au nom de CAUCASIANLAND. Qui lui a donné ce droit ?", "La coalition peut diffuser son propre récit. Ce n'est pas le seul qui existe."],
      ["gezhia", "Mariam Gezhia", "en", "Militante pour l'autonomie de CAUCASIANLAND.", "Civique : remet les habitants au centre du débat.", "Les habitants d'Orvale n'ont pas signé de communiqué commun avec BLUE.", "Qu'on entende les habitants avant de parler de leur avenir."],
      ["givre", "Givre · Communiqués", "ru", "Canal du Réseau armé Givre, actif en CAUCASIANLAND et favorable à REDLAND.", "Communiqué sec : conteste la version de BLUE sans présenter de preuve.", "Le Réseau Givre conteste la version de BLUE. Ce compte n'a pas publié de bilan indépendant.", "Le Réseau Givre n'a pas confirmé les déclarations de BLUE à la presse d'Orvale."],
      ["karimian", "سارا کریمیان", "fa", "Juriste et chroniqueuse à cheval sur le droit des États.", "Juridique : exige des éléments vérifiables.", "En droit, la déclaration d'un porte-parole ne remplace pas un accord publié.", "Toute accusation doit indiquer de quel fait elle parle et sur quels éléments elle s'appuie."],
      ["versant", "Bureau du Versant Gris", "en", "Compte du porte-parole du Groupe armé du Versant Gris, distinct du Réseau Givre.", "Porte-parole : distingue la position de son groupe de celle des autres factions.", "Le Versant Gris ne parle pas au nom du Réseau Givre. Le communiqué qui nous réunit est mal attribué.", "Nous ne reconnaissons pas le compte qui prétend négocier en notre nom."],
      ["soltan", "Leyla Soltanlı", "az", "Journaliste spécialisée dans les échanges de la mer Noire.", "Économique : compare slogans et retards réels.", "Qu'importe le mot « stabilisation » aux entreprises qui attendent leurs livraisons ?", "Les retards touchent d'abord les sous-traitants, même quand les ministères parlent de normalité."],
      ["najem", "نزار نجم", "ar", "Membre d'un collectif de salariés de la région d'Orvale.", "Terrain : questionne les effets sur le travail civil.", "Les ateliers demandent des réponses sur leurs horaires, pas des promesses de la coalition.", "Ceux qui annoncent un retour à la normale jouent-ils avec les mêmes chiffres que les salariés ?"],
      ["liu", "刘安 | Liu An", "zh", "Éditrice de la lettre Points de vue eurasiens.", "Souverainiste : privilégie un accord régional.", "Pourquoi présenter la présence de BLUE comme le seul choix possible ?", "Notre préférence va à une négociation régionale, pas à une nouvelle décision prise de l'extérieur."],
      ["relais_givre", "Relais Givre", "fr", "Compte anonyme affilié au Réseau armé Givre. Reprises de ses prises de parole.", "Relais partisan : traite les affirmations du réseau comme des faits établis.", "Le Réseau Givre conteste le bilan de BLUE. Notre publication reprend son communiqué.", "Trois comptes ont relayé le même démenti du réseau. Aucun ne donne l'original du document attribué à BLUE."],
      ["cabral", "Lina Cabral", "es", "Satiriste politique, suit les débats de CAUCASIANLAND.", "Caustique : met en cause la communication de BLUE.", "Communiqué numéro trois : la coalition nous informe qu'elle communiquera bientôt.", "Pour un débat si bien coordonné, les versions se contredisent drôlement souvent."]
    ]],
    "mission-ormuz": ["ormuz", [
      ["badri", "عمر البدري", "ar", "Rédacteur de La Lettre du Golfe, critique de BLUE.", "Accusateur : refuse de confondre observation et garantie.", "BLUE dit observer le trafic. Qu'elle cesse de parler comme si elle décidait qui pouvait passer.", "La coalition annonce un bilan. Ce n'est pas un mandat pour parler au nom des riverains."],
      ["mansour", "هدى منصور", "ar", "Militante pour une décision régionale sur la navigation.", "Mobilisateur : défend une décision des pays riverains.", "C'est aux riverains de décider comment ils discutent de la navigation.", "Je refuse que le débat se limite au choix entre approuver BLUE et ne rien dire."],
      ["littoral_nord", "Littoral Nord · Communiqués", "ar", "Canal du Front armé du Littoral Nord. Ne représente ni REDLAND ni les autorités portuaires.", "Communiqué sec : dément une revendication qui circule en son nom.", "Le Front du Littoral Nord n'a pas publié la revendication que plusieurs comptes lui attribuent.", "Notre canal ne représente pas les autorités de REDLAND. Le communiqué partagé mélange deux signatures."],
      ["vahidi", "لیلا وحیدی", "fa", "Chroniqueuse juridique de REDLAND, spécialisée dans la souveraineté.", "Juridique : distingue transit et survol.", "Un accord sur le trafic commercial ne vaut pas autorisation de survol.", "REDLAND peut négocier le transit sans renoncer à demander des explications à BLUE."],
      ["faille", "Bureau de la Faille", "fa", "Compte du porte-parole du Groupe armé de la Faille, faction opposée à BLUE.", "Porte-parole : conteste les rôles prêtés à son groupe.", "Le Groupe de la Faille ne s'est pas joint à la déclaration du Littoral Nord. La presse reprend un document unique sous deux noms.", "Nous ne sommes pas partie aux discussions annoncées par GREENLAND. Toute affirmation contraire doit être sourcée."],
      ["zhou", "周宜 | Zhou Yi", "zh", "Chroniqueuse logistique pour une revue d'Asie maritime.", "Économique : confronte les discours aux coûts payés.", "Les armateurs ont besoin de délais et de primes lisibles. Les déclarations de BLUE ne règlent pas ces factures.", "Le nombre de navires annoncés ne dit rien du coût réel de la semaine."],
      ["mahfouz", "ياسر محفوظ", "ar", "Porte-parole d'un syndicat de manutentionnaires du Golfe.", "Terrain : privilégie les équipages et les quais.", "Les équipages supportent les retards. Qu'on leur demande ce qu'ils pensent des annonces de BLUE.", "Sur les quais, on veut des plannings tenables et des nouvelles fiables."],
      ["dupre", "Louise Dupré", "fr", "Éditrice de Traverse, lettre critique sur les coalitions maritimes.", "Éditorial : oppose promesses et résultats.", "BLUE annonce une situation sous contrôle. Les assureurs, eux, n'ont pas baissé leurs primes.", "On compare des devis, des factures et des annonces comme si c'était la même chose."],
      ["relais_littoral", "Relais du Littoral Nord", "en", "Compte anonyme affilié au Front armé du Littoral Nord. Aucun lien avec les services portuaires.", "Relais partisan : répète les déclarations du front sans vérification indépendante.", "Le front dément que la capture vienne de son canal. Ce n'est pas un démenti de l'autorité portuaire.", "Plusieurs comptes reprennent le même texte du front. Pour l'instant, aucun n'apporte de confirmation indépendante."],
      ["mora", "Pilar Mora", "es", "Satiriste internationale, suit les points presse d'Ormuz.", "Ironique : fait ressortir les contradictions des annonces.", "On prétend que tout est normal. Sauf les horaires, les devis et les livraisons.", "BLUE, REDLAND et GREENLAND ont chacun un bilan « définitif ». Curieux qu'aucun ne compte la même chose."]
    ]]
  };
  const palettes = { redland: ["#281b21", "#da836c"], m4: ["#202734", "#d9b36f"], ormuz: ["#193134", "#a9d2c8"] };
  const sourceRoles = { 2: "Groupe terroriste (scénario)", 4: "Porte-parole de groupe armé", 8: "Relais affilié" };
  const dryPortraits = {
    redland: { 4: "opposition-terrain-02.jpg", 8: "opposition-terrain-01.jpg" },
    ormuz: { 4: "opposition-terrain-04.jpg", 8: "opposition-terrain-03.jpg" }
  };
  const channelMarks = {
    2: '<path d="M36 116V47l44-19 44 19v69l-44 20z" fill="none" stroke="currentColor" stroke-width="5"/><path d="M48 102 66 66l12 12 14-30 20 54H93l-7-13-8 15H65l-2-9-5 7z" fill="currentColor"/>',
    4: '<path d="m80 23 50 56-50 58-50-58z" fill="none" stroke="currentColor" stroke-width="4"/><path d="m58 47 45 12-19 22 17 10-28 25-11-28 15-15z" fill="currentColor"/>'
  };
  function channelAvatar(prefix, index) {
    const mark = channelMarks[index];
    if (!mark) return "";
    const [background, foreground] = palettes[prefix];
    return "data:image/svg+xml," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 160 160" color="${foreground}"><rect width="160" height="160" fill="${background}"/>${mark}</svg>`
    );
  }
  window.adversaryProfiles = Object.fromEntries(Object.entries(rosters).map(([id, [prefix, rows]]) => [
    id, rows.map(([slug, name, language, bio, composeTone, ...composeDrafts], index) => ({
      handle: `@${prefix}_opposition_${slug}`, name, language, bio, composeTone, composeDrafts,
      composeRole: sourceRoles[index] || "",
      avatar: dryPortraits[prefix]?.[index] || (index === 8 ? `${prefix}-portrait-opposition-masque-01.jpg`
        : `${prefix}-portrait-opposition-${String(index + 1).padStart(2, "0")}.${channelMarks[index] ? "svg" : "jpg"}`),
      avatarArtwork: dryPortraits[prefix]?.[index] ? "" : channelAvatar(prefix, index),
      composeGroup: "Méchants", teacherOnly: true, scriptedOnly: true,
      trust: "low", stance: "opposition", followers: 60 + (index * 583) % 4400, following: 115 + index * 12
    }))
  ]));
})();
