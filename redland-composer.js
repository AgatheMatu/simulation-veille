(() => {
  const pair = (content, translation) => ({ content, translation });
  const drafts = {
    ar: [
      pair("تتداول الحسابات صورة واحدة بصيغ مختلفة. النسخة الأقدم لا تتضمن الوصف الذي أضيف إليها هذا الصباح.", "Des comptes partagent la même photo avec des légendes différentes. La version la plus ancienne ne contient pas la description ajoutée ce matin."),
      pair("تأخر وصول بعض الحافلات، لكن ما زال من المبكر ربط هذا التأخير بالحادث المتداول.", "Certains bus sont arrivés en retard, mais il est trop tôt pour relier ces retards à l'incident évoqué en ligne."),
      pair("تقول العيادة إنها واصلت استقبال المرضى. لم تصدر عنها حصيلة مستقلة عن الحادث.", "La clinique dit avoir continué à recevoir les patients. Elle n'a pas publié de bilan indépendant de l'incident."),
      pair("لم نستطع التحقق من توقيت الصورة. وجود المركبات في اللقطة لا يكفي لتحديد الجهة التي تتبع لها.", "Nous n'avons pas pu vérifier l'heure de la photo. La présence des véhicules ne suffit pas à établir à qui ils appartiennent."),
      pair("البيان يطلب فتح تحقيق إذا ثبتت الوقائع. لا يتضمن نتيجة للتحقيق أو موعداً نهائياً.", "Le communiqué demande une enquête si les faits sont établis. Il ne contient ni conclusion ni échéance."),
      pair("شاهدت أشخاصاً ينتظرون أمام الموقف. لا أعرف إن كانوا هناك بسبب الاحتجاج أو بسبب تأخر وسائل النقل.", "J'ai vu des gens attendre devant l'arrêt. Je ne sais pas s'ils étaient là pour la manifestation ou parce que les transports avaient du retard."),
      pair("وصلتنا شهادتان عن أصوات قوية، لكن الشاهدين لا يصفان المشهد نفسه.", "Nous avons reçu deux témoignages sur des bruits forts, mais les témoins ne décrivent pas la même scène."),
      pair("هذه الأرقام من منشور غير موقع. حتى الآن لا توجد حصيلة يمكن نسبها إلى جهة معروفة.", "Ces chiffres proviennent d'un post non signé. Pour l'instant, aucun bilan n'est attribuable à une source identifiée."),
      pair("بدأت بعض المحال تفتح من جديد. وفي الساحة، ينتظر السكان في الظل بسبب الحر.", "Certains commerces rouvrent. Sur la place, les habitants attendent à l'ombre à cause de la chaleur."),
      pair("عادت الكهرباء إلى بعض الشوارع. لا نعرف إن كان الانقطاع مرتبطاً بما حدث في المنطقة الصناعية.", "Le courant est revenu dans certaines rues. On ne sait pas si la coupure est liée à ce qui s'est passé dans la zone industrielle.")
    ],
    en: [
      pair("Two headlines, one source. The second headline should not be counted as independent confirmation.", "Deux titres, une seule source. Le second titre ne doit pas compter comme une confirmation indépendante."),
      pair("The published statement calls for a review. It does not say the allegation has been verified.", "Le communiqué publié demande un examen. Il ne dit pas que l'allégation a été vérifiée."),
      pair("People here are asking about buses, not casualty figures. We still have no reliable update on either.", "Ici, les gens posent des questions sur les bus, pas sur le nombre de victimes. Nous n'avons toujours pas d'information fiable sur l'un ou l'autre."),
      pair("The footage is clear. The date and the claim attached to it are not.", "La vidéo est nette. Sa date et l'affirmation qui l'accompagne le sont beaucoup moins."),
      pair("We have asked for the original file and a response from the organisations named in the post.", "Nous avons demandé le fichier d'origine et une réponse aux organisations nommées dans la publication."),
      pair("No independent tally has been published. Treat the number in the screenshot as a claim, not a count.", "Aucun bilan indépendant n'a été publié. Le chiffre de la capture est une affirmation, pas un décompte.")
    ],
    ru: [
      pair("Несколько каналов ссылаются на один и тот же снимок. Новых независимых свидетельств пока нет.", "Plusieurs canaux citent la même photo. Aucun nouveau témoignage indépendant n'est disponible."),
      pair("В заявлении говорится о возможной проверке, а не об уже установленном нарушении.", "Le communiqué évoque une enquête éventuelle, pas une violation déjà établie."),
      pair("На видео виден дым, но по этому кадру нельзя установить его причину.", "On voit de la fumée dans la vidéo, mais cette image ne permet pas d'en déterminer la cause."),
      pair("Заголовки пишут о провале операции. Публичных данных, позволяющих проверить этот вывод, пока нет.", "Les titres parlent d'un échec de l'opération. Il n'existe pas encore de données publiques permettant de vérifier cette conclusion."),
      pair("Очередь на остановке видна на снимке. Из одного кадра нельзя понять, почему люди там собрались.", "La file à l'arrêt est visible. Une seule image ne dit pas pourquoi les gens se sont rassemblés.")
    ],
    zh: [
      pair("多家账号引用的是同一段画面，不能算作相互独立的证据。", "Plusieurs comptes citent la même séquence ; ce ne sont pas des preuves indépendantes."),
      pair("这张照片能说明飞机出现过，但不能说明何时拍摄，也不能证明任务结果。", "La photo montre que des avions étaient présents, mais ne donne ni la date de prise de vue ni le résultat d'une mission."),
      pair("画面中的浓烟值得核实。起火原因和受损范围目前都不清楚。", "La fumée mérite d'être examinée. La cause du feu et l'étendue des dégâts ne sont pas connues."),
      pair("公开声明里没有最后期限。把它说成最后通牒，是标题的解读。", "Le communiqué public ne donne pas de délai. Le présenter comme un ultimatum relève de l'interprétation du titre.")
    ],
    fa: [
      pair("چند حساب به یک تصویر استناد کرده‌اند. این بازنشرها منبع مستقل به شمار نمی‌آیند.", "Plusieurs comptes citent la même image. Leurs reprises ne sont pas des sources indépendantes."),
      pair("تأخیر در رسیدن کمک‌ها گزارش شده، اما هنوز روشن نیست چه کسی مسئول آن بوده است.", "L'arrivée tardive de l'aide a été signalée, mais on ignore encore qui en est responsable."),
      pair("عکس منتشرشده دود را نشان می‌دهد، نه علت آتش‌سوزی را.", "La photo publiée montre la fumée, pas la cause de l'incendie."),
      pair("بیانیه خواستار بررسی مستقل است. هنوز نتیجه‌ای اعلام نشده است.", "Le communiqué demande un examen indépendant. Aucune conclusion n'a encore été annoncée.")
    ],
    de: [
      pair("Die Aufnahme zeigt eine Menschenmenge. Warum sich die Menschen versammelt haben, bleibt offen.", "L'image montre une foule. La raison de ce rassemblement reste incertaine."),
      pair("Die Meldungen gehen auf dieselbe Quelle zurück. Eine unabhängige Bestätigung liegt noch nicht vor.", "Les publications remontent à la même source. Aucune confirmation indépendante n'est disponible."),
      pair("Die Erklärung fordert eine Untersuchung, sie legt aber keinen Untersuchungsbefund vor.", "La déclaration demande une enquête, mais n'en présente aucune conclusion.")
    ],
    es: [
      pair("El vídeo circula con dos fechas distintas. Todavía no hemos localizado el archivo original.", "La vidéo circule avec deux dates différentes. Nous n'avons pas encore retrouvé le fichier original."),
      pair("El retraso está documentado. Eso no basta para atribuir lo ocurrido a una de las partes.", "Le retard est documenté. Cela ne suffit pas à attribuer l'incident à l'une des parties."),
      pair("La imagen muestra humo, pero por sí sola no identifica su origen.", "L'image montre de la fumée, mais ne permet pas à elle seule d'en identifier l'origine.")
    ],
    az: [
      pair("Bir neçə hesab eyni görüntünü paylaşıb. Hələ müstəqil təsdiq yoxdur.", "Plusieurs comptes ont partagé la même image. Rien ne la confirme encore de manière indépendante."),
      pair("Açıqlamada araşdırma tələb olunur; hadisənin səbəbi hələ müəyyən edilməyib.", "Le communiqué demande une enquête ; la cause de l'incident n'a pas encore été établie.")
    ]
  };

  const actorDrafts = {
    "@rd_samir_osint": [
      pair("قارنت نسختين من الصورة. يظهر نفس الغبار على حافة الطريق في النسختين، لكن التعليق المرفق مختلف.", "J'ai comparé deux versions de l'image. Le même nuage de poussière apparaît au bord de la route, mais la légende a changé."),
      pair("الحساب الذي نشر الصورة أولاً لم يحدد تاريخها. التاريخ الذي نراه في المنشورات اللاحقة ليس جزءاً من الملف الأصلي.", "Le premier compte à avoir publié l'image ne l'a pas datée. La date donnée par les publications suivantes ne vient pas du fichier d'origine."),
      pair("هذه الصورة تُظهر طائرة في الجو، لكنها لا تحدد مسارها أو نتيجة مهمتها.", "Cette image montre un avion en vol, mais pas son itinéraire ni le résultat de sa mission.")
    ],
    "@nora_bellamy": [
      pair("La première personne que j'ai jointe décrit l'attente, pas l'incident. La seconde n'est pas témoin direct. Il faut garder leurs récits séparés.", ""),
      pair("Le compte rendu que nous avons consulté confirme un retard. Il ne dit pas qui a pris la décision. Nous avons demandé leur version aux deux parties.", ""),
      pair("Nous n'avons pas repris le bilan de la capture : personne n'a pu identifier son auteur. Notre enquête continue sur les éléments recoupés.", "")
    ],
    "@donald_tromp": [
      pair("Everyone has a theory. I'm still waiting for the original file. Our partners should send the facts, not a stack of screenshots.", "Tout le monde a sa théorie. J'attends toujours le fichier d'origine. Nos partenaires devraient nous envoyer des faits, pas une pile de captures."),
      pair("A hundred headlines and still no reliable report. Washington wants the report.", "Cent titres et toujours aucun rapport fiable. Washington veut le rapport."),
      pair("I've heard three different versions. Let's see which one survives a few questions.", "J'ai entendu trois versions différentes. Voyons laquelle tient encore après quelques questions.")
    ],
    "@maya_caldwell": [
      pair("We're in touch with humanitarian partners. Access to care must be maintained while the reports are reviewed.", "Nous sommes en contact avec les partenaires humanitaires. L'accès aux soins doit être maintenu pendant l'examen des signalements."),
      pair("We support an independent review. An allegation is not a finding, and a denial is not an investigation.", "Nous soutenons un examen indépendant. Une allégation n'est pas un constat, et un démenti n'est pas une enquête.")
    ],
    "@gen_adrian_mercer": [
      pair("Civilian protection remains our priority. We will publish further information once it has been verified.", "La protection des civils reste notre priorité. Nous publierons des informations supplémentaires une fois qu'elles auront été vérifiées."),
      pair("We are aware of the image circulating online. We cannot confirm that it depicts the reported incident.", "Nous avons connaissance de l'image qui circule en ligne. Nous ne pouvons pas confirmer qu'elle montre l'incident signalé.")
    ],
    "@rd_affaires": [
      pair("طلبنا إيضاحات رسمية بشأن ما ورد هذا الصباح. سندعو إلى تحقيق مستقل إذا ثبت وقوع انتهاك.", "Nous avons demandé des éclaircissements officiels sur les faits signalés ce matin. Nous demanderons une enquête indépendante si une violation est établie."),
      pair("تجري اتصالات مع الشركاء المعنيين. لا تتضمن هذه الاتصالات إعلاناً عن نتيجة التحقيق.", "Des échanges sont en cours avec les partenaires concernés. Ils ne constituent pas une annonce de conclusion d'enquête.")
    ]
  };

  const subjects = {
    rafale: ["Rafale en vol", ["rafale", "chasseur", "avions", "阵风", "رافال", "رافائل", "истребител"],
      "Deux appareils sont visibles en vol. L'image ne permet pas d'établir la date, le lieu ni l'objet du survol.",
      "تظهر طائرتان في الجو. لا تكفي الصورة لتحديد تاريخ التحليق أو مكانه أو الغرض منه.",
      "Two aircraft are visible in flight. The image does not establish when or where it was taken or why they were there."],
    reaper: ["Reaper en vol", ["reaper", "drone", "mq-9", "مسيّرة", "طائرة مسيرة", "پهپاد", "无人机", "беспилот"],
      "Un drone est visible sur la photo. La date du survol et l'identité de son opérateur restent à vérifier.",
      "تُظهر الصورة طائرة مسيّرة. لم نتأكد من تاريخ التحليق أو الجهة التي تشغّلها.",
      "The photo shows a drone in flight. The date and the operator have not been verified."],
    pickups: ["File de pick-up", ["pick-up", "pickup", "camionnet", "vehicles", "شاحنات صغيرة", "بيك أب", "خودرو", "皮卡", "пикап"],
      "Plusieurs pick-up sont visibles derrière la poussière. Rien sur ce cliché ne permet de les rattacher à DIISH.",
      "تظهر عدة شاحنات صغيرة وسط الغبار. لا يوجد في الصورة ما يثبت ارتباطها بدييش.",
      "Several pickup trucks are visible through the dust. Nothing in the image ties them to DIISH."],
    population: ["Habitants inquiets sur une place", ["habitants", "attente", "inquiets", "familles", "residents", "سكان", "عائلات", "families", "居民", "жители"],
      "Des habitants attendent à l'ombre des arcades. La photo ne montre pas pourquoi ils se sont rassemblés, ni s'ils ont évacué leur quartier.",
      "ينتظر بعض السكان في ظل الأروقة. لا تُظهر الصورة سبب تجمعهم أو ما إذا كانوا قد أخلوا حيهم.",
      "Residents are waiting in the shade of the arcade. The photo does not show why they gathered or whether they left their neighborhood."],
    chaos: ["Marché perturbé", ["chaos", "marché", "market", "étals", "commerçants", "سوق", "بازار", "市场", "рынок"],
      "Des caisses sont renversées et plusieurs boutiques sont fermées. La photo ne montre pas ce qui a provoqué la fermeture.",
      "تظهر في الصورة صناديق مقلوبة وعدة محال مغلقة. لا يتضح ما أدى إلى الإغلاق.",
      "Crates are overturned and several shops are closed. The image does not show what led to the closure."],
    satellite: ["Vue satellite : fumée sur un site industriel", ["satellite", "usine", "incendie", "indust", "factory", "fire", "مصنع", "حريق", "ماهواره", "卫星", "завод"],
      "Une vue présentée comme une image satellite montre de la fumée près de bâtiments industriels. La cause de l'incendie reste inconnue.",
      "تُظهر لقطة قيل إنها من قمر صناعي دخاناً قرب مبانٍ صناعية. ما زال سبب الحريق مجهولاً.",
      "An image described as satellite imagery shows smoke near industrial buildings. The cause of the fire remains unknown."],
    crash: ["Rafale au sol : épave", ["épave", "crash", "rafale crash", "crash de rafale", "rafale au sol", "rafale abattu", "accident", "abattu", "wreck", "downed", "تحطم", "تحطم طائرة", "سقوط", "سقوط جنگنده", "坠毁", "крушени"],
      "L'image montre un appareil endommagé au sol. Elle ne permet pas de confirmer le modèle, la date ou la cause de l'accident.",
      "تُظهر الصورة طائرة متضررة على الأرض. لا تكفي لتأكيد طرازها أو تاريخ الحادث أو سببه.",
      "The image shows a damaged aircraft on the ground. It does not establish its model, the date or the cause."],
    hostages: ["Deux habitants présentés comme des otages", ["photo des otages", "personnes retenues", "otage", "hostage", "رهائن", "رهينة", "заложник", "گروگان", "人质"],
      "Cette image est présentée comme celle de deux otages de REDLAND. Elle ne permet de vérifier ni leur identité, ni les conditions dans lesquelles elle a été prise.",
      "تُقدَّم هذه الصورة على أنها لرهينتين من ريدلاند. لا يمكن منها التحقق من هويتهما أو ظروف التقاطها.",
      "The image is presented as showing two hostages from REDLAND. It cannot verify their identities or the circumstances in which it was taken."],
    released: ["Accueil de civils annoncés libérés", ["otages libérés", "otages liberes", "libération des otages", "libération de deux", "accueil de civils", "released hostages", "إطلاق سراح", "إفراج", "освобожд", "آزاد شده"],
      "Des bénévoles accueillent deux personnes annoncées libérées. L'image ne permet pas de dire qui les retenait ni de confirmer les autres bilans en circulation.",
      "يستقبل متطوعون شخصين أُعلن عن الإفراج عنهما. لا تُبيّن الصورة من كان يحتجزهما ولا تؤكد الأعداد الأخرى المتداولة.",
      "Volunteers welcome two people reported released. The image does not establish who held them or confirm other figures circulating online."],
    protest: ["Manifestation contre BLUE, avec drapeaux russes", ["manifestation contre blue", "manifestants contre blue", "contre la présence de blue", "drapeaux russes", "russian flags", "أعلام روسية", "أعلام روسيا", "российские флаги", "پرچم روسیه", "俄罗斯国旗"],
      "Des pancartes demandent le départ de BLUE. On distingue aussi des drapeaux russes, mais ils ne suffisent pas à établir qui a organisé le rassemblement.",
      "تطالب لافتات برحيل بلو، وتظهر أيضاً أعلام روسية. لا تكفي الأعلام لتحديد الجهة التي نظّمت التجمع.",
      "Placards call for BLUE to leave, and Russian flags are visible. The flags do not establish who organised the gathering."],
    "protest-wide": ["Manifestation à REDLAND : plan large de la place", ["plan large", "taille du rassemblement", "ampleur de la manifestation", "wide shot of the protest", "لقطة واسعة", "общий план", "نمای باز"],
      "Le plan large montre la place et les espaces restés vides. Le cadrage serré diffusé plus tôt ne permettait pas d'évaluer la taille du rassemblement.",
      "تُظهر اللقطة الواسعة الساحة والمساحات الخالية. لم يكن بالإمكان تقدير حجم التجمع من اللقطة الضيقة التي نُشرت سابقاً.",
      "The wide shot shows the square and the areas that remained empty. The closer image shared earlier did not show the size of the gathering."],
    bombardement: ["Bombardement : panache vu de loin", ["bombardement", "panache", "قصف", "bombing"],
      "Plusieurs comptes attribuent ce panache à un bombardement à REDLAND. La photo montre la fumée, mais pas la cause du sinistre ni son auteur.",
      "تنسب عدة حسابات هذا الدخان إلى قصف في ريدلاند. تُظهر الصورة الدخان فقط، ولا تُبيّن سبب الحادث أو الجهة المسؤولة عنه.",
      "Several accounts attribute the plume to a bombardment in REDLAND. The image shows smoke, but not its cause or who was responsible."],
    fuite: ["Civils qui courent pour fuir", ["civils en fuite", "evacuation", "fleeing", "فرار"],
      "Des habitants courent dans une rue et de la fumée est visible derrière les bâtiments. Cette image ne permet pas de confirmer l'ampleur de la fuite ni l'origine de la fumée.",
      "يركض سكان في الشارع ويظهر دخان خلف المباني. لا تسمح الصورة بتحديد حجم الفرار أو مصدر الدخان.",
      "Residents are running down a street with smoke visible behind the buildings. The image does not establish how many fled or what caused the smoke."],
    "mains-tete": ["Personnes présentées comme otages : mains sur la tête", ["mains sur la tête", "mains derrière la tête", "hands on head", "رهائن"],
      "Deux personnes vues de dos ont les mains sur la tête. Des comptes les présentent comme des otages, mais leur geste ne suffit pas à établir leur identité ou les circonstances de la prise de vue.",
      "يظهر شخصان من الخلف وأيديهما فوق رأسيهما. تصفهما بعض الحسابات بأنهما رهينتان، لكن وضعية الجسد لا تثبت هويتهما أو ظروف التقاط الصورة.",
      "Two people are pictured from behind with their hands on their heads. Some accounts describe them as hostages, but the posture does not establish their identities or the circumstances."],
    "archive-diish": ["DIISH : archive de signalement masquée", ["diish", "contenu retiré", "propagande", "دييش"],
      "Une fiche de veille signale le retrait d'une publication attribuée à DIISH. Le contenu a été masqué et l'identité de son auteur n'est pas établie.",
      "تشير بطاقة رصد إلى إزالة منشور نُسب إلى دييش. حُجب المحتوى ولم تُثبت هوية ناشره.",
      "A monitoring record notes the removal of a post attributed to DIISH. The content is redacted and the author has not been identified."]
  };

  const visuals = Object.entries(subjects).map(([id, [title, keywords, fr, ar, en]]) => ({
    media: {
      kind: id === "archive-diish" ? "document" : id === "satellite" ? "satellite" : "photo", title, caption: "",
      group: "REDLAND · Visuels enseignant", asset: `redland-compose-${id}.${id === "archive-diish" ? "svg" : "jpg"}`, composeOnly: true
    },
    keywords,
    drafts: { fr: pair(fr, ""), ar: pair(ar, fr), en: pair(en, fr) }
  }));
  const reviewedImageNumbers = [
    2, 3, 18, 19, 20, 24, 27, 28, 30, 36, 39, 44, 45, 46, 47, 48, 50, 53,
    54, 55, 56, 57, 59, 60, 63, 65, 70, 72, 75, 77, 80, 81, 82, 90, 91, 93,
    98, 102, 103, 106, 127, 129, 130, 131, 134, 135, 136
  ];
  const bankAssets = new Set([
    ...visuals.map(({ media }) => media.asset),
    ...reviewedImageNumbers.map((number) => `deir-ez-zor-convoi-francais_${String(number).padStart(2, "0")}.jpg`)
  ]);
  const extraBankMedia = [
    [130, "Fumée au loin près d'habitations"], [131, "Bus en feu sur une route"]
  ].map(([number, title]) => ({
    asset: `deir-ez-zor-convoi-francais_${number}.jpg`, title,
    kind: "photo", group: "Incidents ambigus", composeOnly: true
  }));
  const actors = [
    {
      name: "Samir Haddad | OSINT", handle: "@rd_samir_osint", language: "ar", languageLabel: "العربية",
      bio: "باحث مستقل في المصادر المفتوحة. أقارن الصور المتداولة وأفصل ما يظهر في الصورة عما يقوله التعليق.",
      stance: "analyst", accountType: "analyst", verified: false, trust: "high", scriptedOnly: true,
      followers: 19400, following: 370, dailyPosts: 5, created: "Inscrit en 2019",
      avatar: "avatar_redland_samir_osint.jpg"
    },
    {
      name: "Nora Bellamy", handle: "@nora_bellamy", language: "fr", languageLabel: "Français",
      bio: "Journaliste d'investigation indépendante. Témoignages de terrain, documents publics et droit de réponse.",
      stance: "media", accountType: "media", verified: true, trust: "high", scriptedOnly: true,
      followers: 71600, following: 542, dailyPosts: 3, created: "Inscrite en 2016",
      avatar: "avatar_redland_nora_bellamy.jpg"
    }
  ];
  const fixedPosts = [
    [61, actors[0], actorDrafts["@rd_samir_osint"][0]],
    [111, actors[1], actorDrafts["@nora_bellamy"][1]],
    [238, actors[1], actorDrafts["@nora_bellamy"][0]],
    [332, actors[0], actorDrafts["@rd_samir_osint"][2]]
  ].map(([minute, actor, draft]) => ({
    ...draft, id: `redland-composer-${minute}`, minute, actor: actor.handle, language: actor.language,
    suspect: false, likes: 1260, reposts: 390, replies: 132
  }));
  window.redlandComposerData = { drafts, actorDrafts, visuals, actors, fixedPosts, bankAssets, extraBankMedia };
})();
