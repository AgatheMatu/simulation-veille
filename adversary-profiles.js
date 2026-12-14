(() => {
  const rosters = {
    "deir-ez-zor-convoi-francais": ["redland", [
      ["suleiman", "Kamal Suleiman", "ar", "Éditorialiste de REDLAND, opposé à la présence de BLUE.", "Accusateur : exige des comptes publics.", "BLUE présente sa présence comme provisoire. Où est la date de départ ?", "Les habitants demandent des réponses, pas une nouvelle conférence de presse."],
      ["houri", "مريم الحوري", "ar", "Militante du Front civique de REDLAND.", "Mobilisateur : appelle à exprimer un désaccord public.", "La présence de BLUE doit être débattue ici, pas seulement dans les capitales de la coalition.", "Notre revendication est simple : un débat public sur la présence étrangère."],
      ["contrepoint", "Canal Contrepoint", "fr", "Chaîne anonyme anti-coalition. Reprises d'extraits de presse et d'avis locaux.", "Intransigeant : réclame la fin du mandat de BLUE.", "Nous demandons la fin du mandat de BLUE, pas un nouveau texte pour le prolonger autrement.", "Encore une présence « temporaire » sans date de fin. À force, le mot ne veut plus rien dire."],
      ["sabet", "نرگس ثابت", "fa", "Chronique juridique en persan. Critique des accords militaires étrangers.", "Juridique : conteste la légitimité du mandat.", "Quelle autorité a signé l'accord avec BLUE, et où peut-on le lire ?", "Une déclaration de soutien politique n'est pas un mandat public."],
      ["souverain", "Сигнал Суверенитета", "ru", "Réseau éditorial souverainiste favorable à un retrait complet de BLUE.", "Partisan : refuse toute prolongation de la présence étrangère.", "REDLAND n'a pas à demander à BLUE de définir ses priorités.", "Nous rejetons le renouvellement des accords avec la coalition. Publiez les textes en discussion."],
      ["qin", "秦媛 | Qin Yuan", "zh", "Chroniqueuse économique chinoise, favorable à des partenariats sans BLUE.", "Économique : critique les coûts et les promesses.", "Les partenaires locaux attendent des contrats et des services qui tiennent, pas la promesse d'une présence indéfinie.", "On juge la coopération aux services rendus, pas au nombre de communiqués."],
      ["ghanem", "نادر غانم", "ar", "Porte-parole d'un collectif de commerçants du sud de REDLAND.", "Terrain : parle des conséquences pour les commerces.", "Les commerçants veulent des horaires fiables. Que BLUE explique ce que sa présence y change.", "On parle de stabilité au journal. Dans les boutiques, on attend de voir les prochains arrivages."],
      ["navas", "Inés Navas", "es", "Éditrice d'une lettre internationale critique des interventions extérieures.", "Éditorial : compare les discours et les engagements.", "Nos lecteurs demandent à BLUE de publier les engagements qu'elle dit avoir pris.", "On nous promet un bilan. Commençons par publier la liste des promesses."],
      ["carnet", "Carnet du Sud", "fr", "Compte anonyme qui relaie des critiques locales de BLUE.", "Soupçonneux : relaie des questions à vérifier.", "Ce communiqué dit « concertation locale ». Je cherche encore le nom des représentants qui y ont assisté.", "Plusieurs comptes reprennent exactement la même phrase. Quel est le premier qui l'a publiée ?"],
      ["sahar_radio", "ضحى رحيم", "ar", "Satiriste et animatrice de radio à REDLAND.", "Ironique : détourne les slogans publics.", "Le communiqué de BLUE tient en trois mots : « circulez, on explique ». Nous attendons l'explication.", "Pour l'instant, le seul service qui arrive à l'heure, c'est le communiqué."]
    ]],
    "m4-orvale": ["m4", [
      ["tamarov", "Davit Tamarov", "en", "Rédacteur du Journal d'Orvale, critique de la coalition.", "Accusateur : conteste les déclarations de BLUE.", "BLUE parle au nom de CAUCASIANLAND. Qui lui a donné ce droit ?", "La coalition peut diffuser son propre récit. Ce n'est pas le seul qui existe."],
      ["gezhia", "Mariam Gezhia", "en", "Militante pour l'autonomie de CAUCASIANLAND.", "Civique : remet les habitants au centre du débat.", "Les habitants d'Orvale n'ont pas signé de communiqué commun avec BLUE.", "Qu'on entende les habitants avant de parler de leur avenir."],
      ["signal", "Континентальный Сигнал", "ru", "Relais anonyme, partisan de REDLAND et opposé à tout mandat de BLUE.", "Accusateur : conteste la version de la coalition.", "BLUE réclame des comptes aux autres. Qu'elle publie d'abord la base de sa présence.", "Notre ligne ne change pas : aucun renouvellement du mandat de BLUE."],
      ["karimian", "سارا کریمیان", "fa", "Juriste et chroniqueuse à cheval sur le droit des États.", "Juridique : exige des éléments vérifiables.", "En droit, la déclaration d'un porte-parole ne remplace pas un accord publié.", "Toute accusation doit indiquer de quel fait elle parle et sur quels éléments elle s'appuie."],
      ["comite", "Comité d’Orvale", "fr", "Collectif sans porte-parole public opposé à la présence de BLUE.", "Intransigeant : réclame le retrait de la coalition.", "Nous réclamons le retrait de BLUE. Une nouvelle conférence ne change rien au fond.", "Un dialogue régional commence lorsque les habitants d'Orvale sont invités à la table."],
      ["soltan", "Leyla Soltanlı", "az", "Journaliste spécialisée dans les échanges de la mer Noire.", "Économique : compare slogans et retards réels.", "Qu'importe le mot « stabilisation » aux entreprises qui attendent leurs livraisons ?", "Les retards touchent d'abord les sous-traitants, même quand les ministères parlent de normalité."],
      ["najem", "نزار نجم", "ar", "Membre d'un collectif de salariés de la région d'Orvale.", "Terrain : questionne les effets sur le travail civil.", "Les ateliers demandent des réponses sur leurs horaires, pas des promesses de la coalition.", "Ceux qui annoncent un retour à la normale jouent-ils avec les mêmes chiffres que les salariés ?"],
      ["liu", "刘安 | Liu An", "zh", "Éditrice de la lettre Points de vue eurasiens.", "Souverainiste : privilégie un accord régional.", "Pourquoi présenter la présence de BLUE comme le seul choix possible ?", "Notre préférence va à une négociation régionale, pas à une nouvelle décision prise de l'extérieur."],
      ["archiviste", "L'Archiviste d'Orvale", "fr", "Compte anonyme qui compare les communiqués contradictoires.", "Soupçonneux : traque les changements de formulation.", "Hier, le communiqué parlait d'un fait observé. Aujourd'hui, il parle d'un signalement. Où est la version initiale ?", "Le même extrait est présenté comme trois sources. Avez-vous le communiqué complet ?"],
      ["cabral", "Lina Cabral", "es", "Satiriste politique, suit les débats de CAUCASIANLAND.", "Caustique : met en cause la communication de BLUE.", "Communiqué numéro trois : la coalition nous informe qu'elle communiquera bientôt.", "Pour un débat si bien coordonné, les versions se contredisent drôlement souvent."]
    ]],
    "mission-ormuz": ["ormuz", [
      ["badri", "عمر البدري", "ar", "Rédacteur de La Lettre du Golfe, critique de BLUE.", "Accusateur : refuse de confondre observation et garantie.", "BLUE dit observer le trafic. Qu'elle cesse de parler comme si elle décidait qui pouvait passer.", "La coalition annonce un bilan. Ce n'est pas un mandat pour parler au nom des riverains."],
      ["mansour", "هدى منصور", "ar", "Militante pour une décision régionale sur la navigation.", "Mobilisateur : défend une décision des pays riverains.", "C'est aux riverains de décider comment ils discutent de la navigation.", "Je refuse que le débat se limite au choix entre approuver BLUE et ne rien dire."],
      ["rives", "Голос Берегов", "ru", "Chaîne d'opinion anonyme, proche de la ligne diplomatique de REDLAND.", "Partisan : conteste les annonces de GREENLAND et de BLUE.", "L'accord de GREENLAND n'est pas l'accord de toute la région.", "BLUE prétend parler au nom des riverains. Nous demandons qu'elle renonce à ce rôle."],
      ["vahidi", "لیلا وحیدی", "fa", "Chroniqueuse juridique de REDLAND, spécialisée dans la souveraineté.", "Juridique : distingue transit et survol.", "Un accord sur le trafic commercial ne vaut pas autorisation de survol.", "REDLAND peut négocier le transit sans renoncer à demander des explications à BLUE."],
      ["front_rives", "Independent Shores", "en", "Collectif international opposé à la présence de la coalition dans le détroit.", "Intransigeant : défend une négociation sans BLUE.", "Nous demandons le retrait de la coalition et des négociations entre riverains.", "Soutenir le commerce ne signifie pas souscrire au discours de BLUE."],
      ["zhou", "周宜 | Zhou Yi", "zh", "Chroniqueuse logistique pour une revue d'Asie maritime.", "Économique : confronte les discours aux coûts payés.", "Les armateurs ont besoin de délais et de primes lisibles. Les déclarations de BLUE ne règlent pas ces factures.", "Le nombre de navires annoncés ne dit rien du coût réel de la semaine."],
      ["mahfouz", "ياسر محفوظ", "ar", "Porte-parole d'un syndicat de manutentionnaires du Golfe.", "Terrain : privilégie les équipages et les quais.", "Les équipages supportent les retards. Qu'on leur demande ce qu'ils pensent des annonces de BLUE.", "Sur les quais, on veut des plannings tenables et des nouvelles fiables."],
      ["dupre", "Louise Dupré", "fr", "Éditrice de Traverse, lettre critique sur les coalitions maritimes.", "Éditorial : oppose promesses et résultats.", "BLUE annonce une situation sous contrôle. Les assureurs, eux, n'ont pas baissé leurs primes.", "On compare des devis, des factures et des annonces comme si c'était la même chose."],
      ["quais", "Fil des Quais libres", "fr", "Compte anonyme qui reprend les controverses sur le détroit.", "Soupçonneux : demande d'où viennent les chiffres.", "Le total partagé au nom de BLUE n'a ni heure ni périmètre. Je ne retrouve pas la publication d'origine.", "Voilà une troisième capture, et elle coupe encore le même passage."],
      ["mora", "Pilar Mora", "es", "Satiriste internationale, suit les points presse d'Ormuz.", "Ironique : fait ressortir les contradictions des annonces.", "On prétend que tout est normal. Sauf les horaires, les devis et les livraisons.", "BLUE, REDLAND et GREENLAND ont chacun un bilan « définitif ». Curieux qu'aucun ne compte la même chose."]
    ]]
  };
  const palettes = { redland: ["#6e292c", "#e7b09a"], m4: ["#253743", "#e0bc71"], ormuz: ["#244442", "#d0e2d9"] };
  const channelMarks = {
    2: '<circle cx="80" cy="80" r="52" fill="none" stroke="currentColor" stroke-width="4"/><path d="M37 92h24l10-25 16 34 11-27h25" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>',
    4: '<path d="M28 52h104v14H28zm0 21h82v14H28zm0 21h104v14H28z" fill="currentColor"/><path d="M124 73h8v14h-8z" fill="currentColor"/>',
    8: '<circle cx="80" cy="62" r="23" fill="currentColor"/><path d="M32 126a48 48 0 0 1 96 0H32z" fill="currentColor"/><path d="m41 54 78 17-4 18-78-17z" fill="#141b24"/>'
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
      avatar: `${prefix}-portrait-opposition-${String(index + 1).padStart(2, "0")}.${channelMarks[index] ? "svg" : "jpg"}`,
      avatarArtwork: channelAvatar(prefix, index),
      composeGroup: "Méchants", teacherOnly: true, scriptedOnly: true,
      trust: "low", stance: "opposition", followers: 60 + (index * 583) % 4400, following: 115 + index * 12
    }))
  ]));
})();
