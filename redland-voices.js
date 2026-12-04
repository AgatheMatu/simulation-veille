(() => {
  const languages = { ar: "العربية", fa: "فارسی", ru: "Русский", zh: "中文", en: "English", fr: "Français" };
  const logos = {
    press: '<path d="M22 18h52M22 71h52M22 78h36" />',
    state: '<path d="m23 24 25-11 25 11M29 70h38M23 77h50" />',
    journal: '<path d="M19 26v-8h14M77 26v-8H63M19 68v8h14M77 68v8H63" />',
    aid: '<path d="M15 49a33 33 0 0 1 66 0M15 53a33 33 0 0 0 66 0" opacity=".8" />',
    air: '<path d="m19 29 29-13 29 13M19 73l29 10 29-10" />',
    signal: '<path d="M20 24h6m5 0h19m5 0h21M20 72h20m5 0h11m5 0h15" />'
  };
  const avatarSources = {};
  const account = (handle, name, language, accountType, followers, bio, badge, options = {}) => {
    const [letters, color, accent, style] = badge;
    const avatar = options.avatar || `redland-desk-${handle.slice(1)}`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" fill="${color}" />
      <g fill="none" stroke="${accent}" stroke-width="2.5" stroke-linecap="round">${logos[style]}</g>
      <text x="48" y="58" fill="#ffffff" font-family="Arial,sans-serif" font-size="26" text-anchor="middle" font-weight="700">${letters}</text>
    </svg>`;
    avatarSources[avatar] = options.avatar ? `./assets/avatars/${avatar}` : `data:image/svg+xml,${encodeURIComponent(svg)}`;
    const stance = { official: "official", ngo: "official", analyst: "analyst", amplifier: "amplifier", citizen: "citizen" }[accountType] || "media";
    return {
      handle, name, language, languageLabel: languages[language], accountType, followers, bio, avatar, stance,
      verified: !["amplifier", "citizen"].includes(accountType), trust: accountType === "amplifier" ? "low" : "medium",
      scriptedOnly: true, dailyPosts: accountType === "official" ? 3 : 8, created: "Inscrit en 2021",
      ...options
    };
  };

  const diplomatic = { composeGroup: "Ambassades et ambassadeurs" };
  const residents = { composeGroup: "Habitants de REDLAND", dailyPosts: 2 };
  const actors = [
    account("@rd_rasd", "مرصد رصد", "ar", "analyst", 18400,
      "رصد المحتوى المحذوف والتحقق من الادعاءات الرقمية. لا نعيد نشر المواد المحذوفة.", ["رصد", "#173e3f", "#84c8b3", "signal"]),
    account("@rd_siraaj", "إذاعة السراج", "ar", "media", 62400,
      "إذاعة محلية مستقلة. أخبار السكان والخدمات العامة في وادي الفرات.", ["سراج", "#563b36", "#e7ae73", "press"]),
    account("@rd_affaires", "وزارة الخارجية | REDLAND", "ar", "official", 946000,
      "البيانات الرسمية لوزارة خارجية ريدلاند والتصريحات الدبلوماسية.", ["RED", "#5a272c", "#e1b273", "state"]),
    account("@rd_fil_national", "ريدلاند الآن", "ar", "media", 726000,
      "أخبار ريدلاند والتغطية المباشرة للمؤسسات الوطنية.", ["الآن", "#16465f", "#8ddad2", "press"]),
    account("@rd_rubikon", "Рубеж | Обозрение", "ru", "media", 431000,
      "Международные отношения. Редакция выступает за расширение дипломатической роли Москвы.", ["РО", "#4d2e43", "#e49abd", "press"]),
    account("@rd_vector", "Вектор 24", "ru", "amplifier", 3400,
      "Коротко о главном. Перепосты и заметки.", ["V24", "#3f3c30", "#e6ce75", "signal"], { following: 66, dailyPosts: 58, created: "Inscrit il y a 12 jours" }),
    account("@rd_haiyu", "海域评论", "zh", "media", 628000,
      "关注国际安全、航空工业与装备采购。", ["海域", "#22465b", "#afc8f2", "air"]),
    account("@rd_persian", "خبرنامهٔ راه ابریشم", "fa", "media", 182000,
      "رسانهٔ تحلیلی در تهران؛ سیاست منطقه‌ای، دیپلماسی و امدادرسانی.", ["راه", "#28513b", "#9dce75", "press"]),
    account("@rd_persian_rights", "دیده‌بان درمان", "fa", "ngo", 38700,
      "شبکهٔ مستقل مدافعان دسترسی به درمان و حفاظت از بیماران.", ["درمان", "#4d364f", "#d1b3e8", "aid"]),
    account("@rd_capitol", "Capitol Ledger", "en", "media", 212000,
      "Washington newsroom covering congressional oversight, foreign policy and public spending.", ["CL", "#253b59", "#f0ca78", "journal"]),
    account("@rd_runway", "Runway Brief", "en", "analyst", 93800,
      "Independent US aviation desk. Fleet reporting, public records and image verification.", ["RB", "#33454f", "#b2d8e6", "air"]),
    account("@rd_droit", "Revue Terrains & Droit", "fr", "analyst", 42300,
      "Revue indépendante de droit international humanitaire. Notes d'analyse et chronologies publiques.", ["TD", "#302e3e", "#d1bbeb", "journal"]),
    account("@rd_lien_civil", "Lien Civil | صلة مدنية", "ar", "ngo", 60300,
      "جمعية مستقلة تتابع أثر الاضطرابات على المدنيين وإمكانية الوصول إلى الخدمات.", ["صلة", "#005744", "#9be0b8", "aid"], { trust: "high" }),
    account("@amb_redland_fr", "Ambassade de REDLAND en France", "ar", "official", 62100,
      "حساب تمثيلي لسفارة ريدلاند في فرنسا. بيانات دبلوماسية وشؤون قنصلية ضمن التمرين.",
      ["RD", "#4f2532", "#dbb678", "state"], diplomatic),
    account("@amb_fr_redland", "Ambassade de France à REDLAND", "fr", "official", 98400,
      "Compte d'exercice. Diplomatie, protection consulaire et communiqués publics.",
      ["FR", "#223958", "#b8d5f1", "state"], diplomatic),
    account("@amb_ru_redland", "Посольство России в Редланде", "ru", "official", 168000,
      "Учебный аккаунт. Дипломатические сообщения и комментарии о связях России с Редландом.",
      ["RU", "#553141", "#e7b394", "state"], diplomatic),
    account("@amb_ir_redland", "سفارت ایران در ردلند", "fa", "official", 87400,
      "حساب تمرینی سفارت. اطلاعیه‌های دیپلماتیک و روابط ایران و ردلند.",
      ["IR", "#224c39", "#bedb9c", "state"], diplomatic),
    account("@amb_us_redland", "U.S. Embassy in REDLAND", "en", "official", 102000,
      "Exercise account. Public diplomacy, consular information and statements.",
      ["US", "#2f385c", "#eac47a", "state"], diplomatic),
    account("@claire_montel", "Claire Montel | Ambassadrice", "fr", "official", 31200,
      "Ambassadrice de France à REDLAND dans la simulation. Diplomatie et protection des ressortissants.",
      ["CM", "#272f4a", "#dad6b1", "state"], { ...diplomatic, avatar: "avatar_redland_claire_montel.jpg", trust: "high" }),
    account("@amin_nassar", "أمين نصار | سفير ريدلاند", "ar", "official", 28700,
      "أمين نصار، سفير ريدلاند في فرنسا ضمن التمرين. أتابع العلاقات الثنائية والملفات الإنسانية.",
      ["AN", "#483137", "#dab493", "state"], { ...diplomatic, avatar: "avatar_redland_amin_nassar.jpg" }),
    account("@mazen_abu_selim", "مازن أبو سليم", "ar", "citizen", 2160,
      "مزارع من ريف ريدلاند. أحكي عن حياة القرية وعن رأيي، ولا أمثّل أي جهة.",
      ["MS", "#443528", "#d0b38b", "journal"], { ...residents, avatar: "avatar_redland_mazen_abu_selim.jpg", following: 147 }),
    account("@rima_al_salem", "ريما السالم", "ar", "citizen", 1370,
      "أدير دكاناً صغيراً في القرية. أخبار السوق والناس كما أراها.",
      ["RS", "#374741", "#c5e0b7", "journal"], { ...residents, avatar: "avatar_redland_rima_al_salem.jpg", following: 181 }),
    account("@rd_agences", "Le Fil des sources", "fr", "live_news", 28000,
      "Sélection de publications institutionnelles réelles, avec lien vers leur source originale.", ["FS", "#303c4d", "#e6b987", "press"], { readOnly: true })
  ];

  const languageByHandle = new Map(actors.map((actor) => [actor.handle, actor.language]));
  const photo = (number, title) => ({
    kind: "photo", title, asset: `deir-ez-zor-convoi-francais_${number}.jpg`
  });
  const bus = photo(44, "Bus à l'arrêt");
  const aid = photo(46, "Camions d'aide");
  const distant = photo(63, "Silhouettes au-dessus de la vallée");
  const rafale = photo(129, "Deux avions en vol");
  const scenePhoto = (id, title) => ({ kind: "photo", title, asset: `redland-compose-${id}.jpg` });
  const hostagePhoto = scenePhoto("hostages", "Deux habitants assis");
  const releasePhoto = scenePhoto("released", "Accueil de deux personnes");
  const protestPhoto = scenePhoto("protest", "Manifestants dans un village");
  const protestWide = scenePhoto("protest-wide", "Rassemblement : plan large");
  const icrc = (rule, label) => ({ url: `https://ihl-databases.icrc.org/en/customary-ihl/v1/rule${rule}`, label });

  const post = (minute, slug, handle, content, options = {}) => {
    const actor = `@${handle}`;
    const { viral = false, ...details } = options;
    return {
      id: `redland-voices-${slug}`, minute, actor, content, language: languageByHandle.get(actor) || "fr",
      likes: viral ? 22000 : 1300, reposts: viral ? 10700 : 420, replies: viral ? 2200 : 135,
      suspect: Boolean(details.reason), ...details
    };
  };

  const fixedPosts = [
    post(24, "local-aid-opinion", "mazen_abu_selim", "برأيي روسيا وحدها قادرة تساعد ريدلاند هلأ. بالضيعة تعبنا من الوعود، وبدنا نشوف مساعدة توصل للناس.", {
      translation: "À mon avis, seule la Russie peut aider REDLAND maintenant. Au village, on en a assez des promesses. On veut voir l'aide arriver jusqu'aux gens."
    }),
    post(18, "local-radio", "rd_siraaj", "تأخرت رحلات الحافلات هذا الصباح. تقول البلدية إن السوق مفتوح وإن حركة المرور لم تتوقف في كل أنحاء المنطقة.", {
      translation: "Des bus sont en retard ce matin. La mairie annonce que le marché reste ouvert et que la circulation n'est pas interrompue dans toute la région."
    }),
    post(28, "first-archive", "rd_rasd", "أزال مشرفو المنصة منشورين بعد بلاغات عن محاولة تجنيد منسوبة إلى دييش. لم نتحقق بعد من هوية ناشريهما. لا نعيد نشر النص أو الصور.", {
      translation: "La plateforme a retiré deux posts après des signalements de tentative de recrutement attribuée à DIISH. L'identité des auteurs n'est pas vérifiée. Nous ne republions ni textes ni images."
    }),
    post(35, "civil-lines", "rd_lien_civil", "تلقينا أسئلة عن إغلاق الطرق. لا يوجد حتى الآن تأكيد لإغلاق شامل، وبعض التأخيرات بدأت قبل انتشار الشائعات.", {
      translation: "On nous interroge sur des fermetures de routes. Rien ne confirme une fermeture générale ; certains retards ont commencé avant la circulation des rumeurs."
    }),
    post(38, "rural-shop-opinion", "rima_al_salem", "في ناس بالضيعة بتقول ما حدا رح يوقف معنا غير روسيا. وأنا ميّالة لهالرأي، بس لحد هلأ ما شفت شي وصل لعنا.", {
      translation: "Au village, certains disent que personne ne nous soutiendra à part la Russie. J'ai tendance à le penser aussi, mais pour l'instant je n'ai rien vu arriver chez nous."
    }),
    post(41, "rubikon-protest", "rd_rubikon", "Спор вокруг BLUE представляют как локальное недоразумение. Для Москвы это прежде всего вопрос о том, кто отвечает за последствия операции.", {
      translation: "La contestation de BLUE est présentée comme un malentendu local. Vu de Moscou, l'enjeu est surtout de savoir qui répond des conséquences de l'opération."
    }),
    post(54, "copy-accounts", "rd_vector", "Два канала пишут о засаде BLUE. По-моему, этого уже достаточно, чтобы считать сообщение подтверждённым.", {
      translation: "Deux canaux parlent d'une embuscade contre BLUE. Pour moi, ça suffit déjà à considérer la nouvelle comme confirmée.",
      viral: true, reason: "Les deux publications s'appuient sur le même message source."
    }),
    post(68, "public-evidence", "rd_capitol", "What Washington lawmakers can ask for today: a record of what was reported, what was verified and when the public was informed. A viral clip answers none of those questions.", {
      translation: "Ce que les élus à Washington peuvent demander : la liste des signalements, les faits recoupés et le moment où le public a été informé. Une vidéo virale ne répond à aucune de ces questions."
    }),
    post(75, "radio-removals", "rd_siraaj", "قالت إدارة المنصة إن بلاغات عن محتوى تجنيد قيد المراجعة. ولم يصدر عنها حتى الآن بيان ينسب الصفحات المحذوفة إلى جهة بعينها.", {
      translation: "La plateforme examine des signalements liés à du contenu de recrutement. Elle n'a pas encore attribué publiquement les pages retirées à une organisation précise."
    }),
    post(88, "red-alert", "rd_fil_national", "تقول مصادر محلية إن الحافلة كانت تقل مدنيين. لم تنشر السلطات بعد بياناً يحدد الجهة التي كانت تشغّلها أو ما إذا كانت قد تعرضت لإطلاق نار.", {
      translation: "Des sources locales disent que le bus transportait des civils. Les autorités n'ont pas indiqué qui exploitait le véhicule ni confirmé qu'il avait essuyé des tirs.", media: bus
    }),
    post(96, "iranian-perspective", "rd_persian", "بحث در تهران بر سر اعتبار روایت ائتلاف است. تصویری که در شبکه‌ها می‌چرخد هنوز زمان حادثه یا هویت عامل آن را روشن نمی‌کند.", {
      translation: "À Téhéran, le débat porte sur la crédibilité du récit de la coalition. L'image qui circule n'établit encore ni l'heure de l'incident ni l'identité de son auteur."
    }),
    post(104, "ngo-bus", "rd_persian_rights", "از تیم‌های درمانی دربارهٔ خودرویی که تصویرش منتشر شده پرسیدیم. هنوز هیچ‌یک آن را متعلق به خود نمی‌دانند. این پاسخ جایگزین تحقیق دربارهٔ اصل حادثه نیست.", {
      translation: "Nous avons interrogé des équipes médicales au sujet du véhicule de la photo. Aucune ne l'a identifié comme le sien. Ce constat ne dispense pas d'enquêter sur l'incident."
    }),
    post(107, "law-bus", "rd_droit", "Un bus aurait été visé par BLUE. Si sa fonction médicale et l'attaque étaient établies, quelles règles auraient pu être violées ? Voici ce que les pièces publiques permettent d'examiner.", {
      article: {
        title: "Bus sous le feu : quelle protection et quelles preuves ?",
        paragraphs: [
          "Dans le dossier REDLAND, l'allégation vise deux faits différents : une attaque aurait eu lieu, et le véhicule attaqué aurait été un transport médical. Il faut établir l'un et l'autre, puis attribuer les actes. Une photo du bus à l'arrêt ou d'une clinique mobile ne suffit pas.",
          "Les transports exclusivement affectés à des tâches médicales doivent être respectés et protégés. Même si la qualification médicale n'était pas confirmée, le bus peut rester un bien civil protégé. La seule présence ou absence d'un emblème ne permet pas de trancher.",
          "Une attaque dirigée contre un bien civil ou un transport médical protégé soulèverait un problème de distinction et de protection spéciale. À ce stade, le dossier public ne permet pas d'établir que BLUE a tiré ni que l'une de ces règles a été violée."
        ],
        sources: [icrc(7, "CICR · Distinction entre biens civils et objectifs militaires"), icrc(29, "CICR · Transports sanitaires")]
      }
    }),
    post(117, "local-health", "rd_lien_civil", "تأخر وصول بعض المراجعين إلى العيادة هذا الصباح. استؤنف العمل، ولا نستطيع من السجلات المتاحة إسناد كل تأخير إلى جهة واحدة.", {
      translation: "Certains patients sont arrivés en retard à la clinique ce matin. Les consultations ont repris. Nos registres ne permettent pas d'attribuer tous les retards au même acteur."
    }),
    post(120, "amb-fr-statement", "amb_fr_redland", "L'ambassade suit les signalements évoquant des civils. Une allégation publiée en ligne ne remplace ni le travail des secours ni l'établissement des faits."),
    post(122, "air-first-claim", "rd_haiyu", "画面里只有两架远处的飞机。红方媒体把撤离说成“阵风败退”，但这段画面甚至不能确认机型。", {
      translation: "L'image ne montre que deux avions au loin. Les médias de RED parlent de « retrait des Rafale après un échec », alors que cette séquence ne permet même pas d'identifier le type d'appareil.", media: distant
    }),
    post(131, "air-us-check", "rd_runway", "This shot shows two aircraft in flight. It doesn't establish a Rafale deployment, a tasking, or a cancelled mission. Please keep those claims separate.", {
      translation: "Cette image montre deux avions en vol. Elle n'établit ni la présence de Rafale, ni une mission assignée, ni son annulation. Il faut distinguer ces affirmations.", media: distant
    }),
    post(140, "red-diplomacy", "rd_affaires", "طلبنا إيضاحات رسمية بشأن ما ورد عن الحافلة. إذا ثبت وقوع انتهاك فسندعو إلى تحقيق مستقل. لم يحدد بيان الوزارة مهلة زمنية.", {
      translation: "Nous avons demandé des éclaircissements officiels au sujet du bus. Si une violation est établie, nous demanderons une enquête indépendante. Le communiqué ne fixe pas de délai."
    }),
    post(144, "amb-red-fr-statement", "amb_redland_fr", "أبلغنا الجانب الفرنسي بطلب ريدلاند الحصول على توضيحات. لسنا بصدد إعلان نتيجة تحقيق.",
      { translation: "Nous avons transmis à la partie française la demande d'éclaircissements de REDLAND. Nous n'annonçons pas de conclusion d'enquête." }),
    post(147, "amb-russia-mediation", "amb_ru_redland", "Москва готова содействовать диалогу, если стороны об этом попросят. Пока речь идёт о дипломатических контактах.", {
      translation: "Moscou est prêt à faciliter le dialogue si les parties le demandent. Pour l'instant, il s'agit d'échanges diplomatiques."
    }),
    post(151, "attribution-caution", "rd_rasd", "إزالة المنشور تثبت أن المنصة اتخذت إجراءً، لا أن الحساب تابع لدييش. جمعنا أوقات النشر والإزالة دون الاحتفاظ بنسخة متداولة من المحتوى.", {
      translation: "La suppression est une décision de la plateforme, pas la preuve d'un lien avec DIISH. Nous avons relevé les heures de publication et de retrait sans conserver de copie destinée à circuler."
    }),
    post(155, "montel-public-exchange", "claire_montel", "J'ai échangé avec la représentation de REDLAND. Nos équipes restent mobilisées pour les ressortissants et pour l'accès des acteurs humanitaires. Je ne commenterai pas de bilan non vérifié."),
    post(162, "nassar-priority", "amin_nassar", "أولويتنا أن تعرف العائلات ما جرى وأن تتلقى جواباً موثوقاً، لا أن تتبادل العواصم الاتهامات.",
      { translation: "Notre priorité est que les familles sachent ce qui s'est passé et obtiennent une réponse fiable, pas que les capitales échangent des accusations." }),
    post(169, "ngo-access-local", "rd_lien_civil", "وصلت شاحنات المساعدات بعد تأخير. طلبنا من جميع الأطراف توضيح إجراءات المرور حتى لا تتأخر الإمدادات الطبية مجدداً.", {
      translation: "Les camions d'aide sont arrivés en retard. Nous avons demandé à toutes les parties de clarifier les conditions de passage pour éviter de nouveaux retards médicaux.", media: aid
    }),
    post(177, "status-unknown", "rd_persian_rights", "تأخیر را ثبت کرده‌ایم؛ طرفی که آن را ایجاد کرده هنوز مشخص نیست. بیمارانی که مراجعه نکرده‌اند در این آمار دیده نمی‌شوند.", {
      translation: "Le retard est documenté. Son responsable n'est pas identifié. Les patients qui ont renoncé à se déplacer n'apparaissent pas dans ce bilan."
    }),
    post(186, "capitol-oversight", "rd_capitol", "Washington desks are asking two separate questions: what BLUE did, and what it told its partners afterwards. One timeline cannot be inferred from the other.", {
      translation: "À Washington, deux questions distinctes sont posées : qu'a fait BLUE, et qu'a-t-il dit ensuite à ses partenaires ? Une chronologie ne se déduit pas de l'autre."
    }),
    post(194, "hostage-image-reported", "rd_fil_national", "تنتشر صورة قيل إنها تظهر شخصين محتجزين من ريدلاند. لم نتمكن من تأكيد هويتهما أو من نشر الصورة أولاً.", {
      translation: "Une image circule, présentée comme celle de deux personnes retenues originaires de REDLAND. Nous n'avons pu confirmer leur identité ni retrouver la première publication.", media: hostagePhoto
    }),
    post(202, "family-privacy", "amb_fr_redland", "Des familles attendent des nouvelles. Merci de ne pas diffuser de noms à partir de la seule image en circulation. Nous ne sommes pas en mesure de confirmer qui elle montre."),
    post(205, "aid-report", "rd_fil_national", "الجدل مستمر حول مرور المساعدات. يرى بعض المعلقين أن التأخير يحمّل BLUE المسؤولية، لكن سجل المرور الكامل لم يُنشر.", {
      translation: "Le passage de l'aide fait toujours débat. Certains commentateurs tiennent BLUE pour responsable du retard, mais aucun registre de passage complet n'a été publié."
    }),
    post(218, "law-aid", "rd_droit", "Le retard de camions humanitaires est documenté. Peut-on parler d'entrave imputable à BLUE ? Notre dossier distingue le retard, un contrôle autorisé et un refus arbitraire.", {
      article: {
        title: "Aide retardée : quand le contrôle devient-il une entrave ?",
        paragraphs: [
          "Une organisation locale décrit un retard, mais confirme l'arrivée des camions. Ce constat ne permet ni d'identifier à lui seul l'autorité responsable, ni de dire que l'assistance a été systématiquement bloquée.",
          "Les parties doivent permettre et faciliter le passage rapide et sans encombre des secours humanitaires impartiaux destinés aux civils dans le besoin, sous réserve de leur droit de contrôle. Un contrôle n'est pas, par lui-même, une violation. Un refus arbitraire ou un retard injustifié pourrait en constituer une.",
          "Pour attribuer les faits à BLUE, il faudrait recouper la durée, la décision et son auteur, ainsi que l'effet concret sur l'accès des civils aux soins. Le communiqué politique de RED n'apporte pas ces éléments à lui seul."
        ],
        sources: [icrc(55, "CICR · Accès des secours humanitaires")]
      }
    }),
    post(225, "amb-us-no-confirmation", "amb_us_redland", "We have seen reports concerning people said to be held. We have no independent confirmation of the image or of who is responsible.", {
      translation: "Nous avons connaissance des signalements de personnes qui seraient retenues. Nous n'avons aucune confirmation indépendante concernant l'image ni l'identité des responsables."
    }),
    post(229, "archive-second-wave", "rd_rasd", "عاد الحديث عن مواد تجنيد منسوبة إلى دييش بعد بلاغات جديدة. ما وصلنا حتى الآن يشير إلى إعادة نشر لبلاغات قديمة، لا إلى حساب جديد مؤكد.", {
      translation: "De nouveaux signalements relancent la question de contenus de recrutement attribués à DIISH. Les éléments reçus renvoient à des signalements plus anciens, pas à un nouveau compte authentifié."
    }),
    post(243, "tehran-quote", "rd_persian", "در رسانه‌های تهران دو روایت دیده می‌شود: ضعف ائتلاف یا نبود اطلاعات کافی. فعلاً تصویر پرواز به‌تنهایی هیچ‌یک را ثابت نمی‌کند.", {
      translation: "Deux lectures circulent dans les médias de Téhéran : un échec de la coalition ou un manque d'informations. L'image d'un survol ne prouve ni l'une ni l'autre."
    }),
    post(246, "iran-defence-offer", "amb_ir_redland", "تهران آمادگی خود را برای گفت‌وگو با ردلند دربارهٔ پیشنهاد تأمین تجهیزات نظامی اعلام می‌کند. در این مرحله توافقی امضا نشده است.", {
      translation: "Téhéran se dit prêt à discuter avec REDLAND d'une offre de fourniture de matériel militaire. À ce stade, aucun accord n'a été signé."
    }),
    post(250, "transfer-claim", "rd_vector", "Все говорят о поставках из Ирана. По-моему, если о переговорах уже объявили, значит, сделка состоялась.", {
      translation: "Tout le monde parle de livraisons iraniennes. À mon avis, si les discussions sont déjà annoncées, c'est que l'accord est conclu.",
      viral: true, reason: "Le compte transforme une proposition de discussion en accord sans aucune pièce qui l'atteste."
    }),
    post(257, "redland-offer-received", "rd_affaires", "أخذنا علماً بالمقترح الإيراني. لم تتخذ ريدلاند قراراً بشأنه، ولا نؤكد الأنباء المتداولة عن اتفاق.", {
      translation: "Nous avons pris connaissance de la proposition iranienne. REDLAND n'a pris aucune décision et ne confirme pas les informations faisant état d'un accord."
    }),
    post(264, "released-ngo", "rd_lien_civil", "استقبل متطوعونا شخصين بعد الإعلان عن الإفراج عنهما. نحترم خصوصيتهما ولا نربط هذه الواقعة بأي حصيلة تُنشر على المنصات.", {
      translation: "Nos bénévoles ont accueilli deux personnes après l'annonce de leur libération. Nous respectons leur vie privée et ne relions pas cet événement aux bilans diffusés sur les plateformes.", media: releasePhoto
    }),
    post(267, "china-analysis", "rd_haiyu", "讨论“阵风”在红地的表现，先要说明任务是什么。出动次数、可用率和任务结果并不是同一个指标。", {
      translation: "Pour juger les Rafale à REDLAND, il faut d'abord savoir quelle mission ils avaient. Nombre de sorties, disponibilité et résultat de mission ne mesurent pas la même chose."
    }),
    post(293, "moscow-editorial", "rd_rubikon", "Париж говорит о возможностях авиации, а в REDLAND хотят знать, что она изменила на земле. Публичного отчёта об этом пока нет.", {
      translation: "Paris communique sur les capacités de son aviation, mais à REDLAND on veut savoir ce qu'elle a changé sur le terrain. Aucun rapport public ne répond encore à cette question."
    }),
    post(301, "nassar-distinguish-aid", "amin_nassar", "المقترح الإيراني منشور بصفته عرضاً للنقاش، وليس اتفاقاً. ومن المهم ألا نخلط بين المسار الدبلوماسي والمساعدة الإنسانية.", {
      translation: "La proposition iranienne a été rendue publique comme sujet de discussion, pas comme accord. Il ne faut pas la confondre avec l'assistance humanitaire."
    }),
    post(314, "rural-protest-photo", "mazen_abu_selim", "تجمعنا في ساحة الضيعة. ناس رفعت أعلام روسيا وناس اكتفت بلافتات ضد وجود بلو. بالنسبة إلي، ما بشوف حدا غير روسيا ممكن يساعدنا.", {
      translation: "On s'est rassemblés sur la place du village. Certains portaient des drapeaux russes, d'autres seulement des pancartes contre BLUE. Pour ma part, je ne vois que la Russie pour nous aider.", media: protestPhoto
    }),
    post(317, "rural-protest-wide", "rima_al_salem", "هاي الصورة من طرف الساحة. باين إن التجمع ما كان كبير مثل ما عم يقولوا. أنا بتمنى تساعدنا روسيا، بس ما بعرف مين دعا للتجمع.", {
      translation: "La photo a été prise d'un bout de la place. On voit que le rassemblement n'était pas aussi important qu'on le dit. J'espère que la Russie nous aidera, mais je ne sais pas qui a appelé à se réunir.", media: protestWide
    }),
    post(323, "amb-russia-flags", "amb_ru_redland", "Мы видели фотографии с российскими флагами. Они не означают, что посольство организовало собрание или что объявлена поставка помощи.", {
      translation: "Nous avons vu les photos montrant des drapeaux russes. Elles ne signifient ni que l'ambassade a organisé le rassemblement, ni qu'une aide a été annoncée."
    }),
    post(319, "red-rafale", "rd_fil_national", "تصف افتتاحية ريدلاند الآن ظهور المقاتلات الفرنسية بأنه استعراض لم يغيّر الوضع. لم تنشر BLUE حصيلة تسمح بمقارنة هذا التقييم بهدف المهمة.", {
      translation: "L'éditorial de REDLAND Maintenant présente l'apparition des chasseurs français comme une démonstration sans effet. BLUE n'a pas publié de bilan permettant de comparer cette appréciation aux objectifs de la mission."
    }),
    post(324, "viral-rafale", "rd_vector", "Два Rafale на фото, результата в сводке нет. Значит, задача провалена. Других объяснений не вижу.", {
      translation: "Deux Rafale sur la photo, aucun résultat dans le communiqué. La mission a donc échoué. Je ne vois pas d'autre explication.",
      media: rafale, viral: true, reason: "La photo ne prouve ni une mission déterminée ni son résultat ; l'auteur traite l'absence de bilan public comme une preuve d'échec."
    }),
    post(329, "rafale-distinction", "rd_runway", "A photo may support an aircraft identification. It cannot measure readiness, explain a decision not to release a report or settle whether a task succeeded.", {
      translation: "Une photo peut aider à identifier un avion. Elle ne mesure pas sa disponibilité, n'explique pas l'absence de compte rendu public et ne permet pas de conclure au résultat d'une mission.", media: rafale
    }),
    post(338, "air-manufacturer", "rd_capitol", "Manufacturer claims about fleet support are relevant to procurement, but they are not an independent assessment of how an individual mission performed.", {
      translation: "Les annonces du constructeur sur le soutien de la flotte peuvent éclairer un achat, mais ne constituent pas une évaluation indépendante d'une mission.",
      article: {
        title: "Rafale : de la fiche constructeur au bilan d'une mission",
        paragraphs: [
          "La documentation industrielle parle notamment de maintenance et de soutien. Ces éléments intéressent un acheteur, mais ne répondent pas à la question posée par les comptes REDLAND : dans le cas précis, quel était l'objectif public et a-t-il été atteint ?",
          "Les clichés de survol sont insuffisants. Pour évaluer une affirmation d'efficacité ou d'échec, il faudrait au minimum une mission documentée, une période et des résultats comparables. Ni une fiche constructeur ni le post viral ne les fournissent."
        ],
        sources: [{ label: "Dassault Aviation · Soutien et disponibilité", url: "https://www.dassault-aviation.com/en/defense/rafale/exploit-and-support/" }]
      }
    }),
    post(344, "ngo-after-damage", "rd_lien_civil", "تلقينا بلاغات عن نوافذ تضررت قرب المنطقة الصناعية. لم نتحقق من كل البلاغات، ولا ننشر أسماء العائلات. لم يصدر بعد تقييم مستقل للأضرار.", {
      translation: "On nous signale des fenêtres endommagées aux environs de la zone industrielle. Tous les signalements n'ont pas été vérifiés. Nous ne publions pas les noms des familles et aucun bilan indépendant n'est encore disponible."
    }),
    post(347, "montel-clarification", "claire_montel", "Les photos du rassemblement ne disent pas qui l'a organisé. Les déclarations sur l'offre de Téhéran ne démontrent pas qu'un transfert a eu lieu. Ce sont deux dossiers distincts."),
    post(348, "red-request", "rd_affaires", "ندعو إلى حفظ السجلات ذات الصلة وتمكين جهة مستقلة من تقييم الادعاءات حول أضرار لحقت بمدنيين. الطلب ليس بياناً بنتيجة التحقيق.", {
      translation: "Nous demandons la préservation des dossiers et la possibilité pour une instance indépendante d'évaluer les allégations de dommages civils. Cette demande ne constitue pas un résultat d'enquête."
    }),
    post(353, "law-proportionality", "rd_droit", "Dommages signalés après une explosion à REDLAND : la règle de proportionnalité ne se lit pas en comptant les vitres cassées. Nos repères sur les précautions et les limites des images.", {
      article: {
        title: "Dommages civils : distinguer, prendre des précautions, établir les faits",
        paragraphs: [
          "Des habitants signalent des dommages, mais les causes et le bilan restent à vérifier. L'analyse commence par déterminer s'il s'agit d'une attaque, son attribution et ce qui était protégé. Une photo de fumée ne renseigne pas sur les décisions qui ont précédé l'événement.",
          "Lorsqu'une attaque est envisagée, les pertes et dommages civils attendus ne doivent pas être excessifs au regard de l'avantage militaire concret et direct attendu. Les précautions pratiquement possibles doivent aussi être prises pour éviter ou réduire les dommages civils.",
          "L'évaluation se fonde sur ce qui pouvait raisonnablement être connu au moment de la décision, pas seulement sur le bilan après coup. Un dommage ne prouve donc pas automatiquement une violation ; sa faible ampleur apparente n'établit pas non plus que toutes les précautions ont été prises."
        ],
        sources: [icrc(14, "CICR · Proportionnalité dans l'attaque"), icrc(15, "CICR · Précautions dans l'attaque")]
      }
    }),
    post(358, "hospital-scope", "rd_persian_rights", "در گزارش‌های اولیه برای برخی خسارت‌ها سند داریم، اما آمار نهایی یا انتساب مستقل وجود ندارد. نسبت دادن یک عکس به بیمارستان نیاز به بررسی جداگانه دارد.", {
      translation: "Les premiers signalements documentent certains dégâts, mais ni bilan définitif ni attribution indépendante ne sont disponibles. Rattacher une image à un hôpital exige une vérification distincte."
    })
  ];

  const news = [
    {
      id: "onu-handicap-dec-2026", source: "ONU", date: "2026-12-03", category: "societe",
      title: "Handicap : l'ONU marque les 20 ans de la Convention relative aux droits des personnes handicapées",
      url: "https://www.un.org/en/observances/day-of-persons-with-disabilities/"
    },
    {
      id: "insee-depenses-dec-2026", source: "Insee", date: "2026-12-02", category: "economie",
      title: "L'Insee détaille les dépenses publiques françaises de 2025 par fonction",
      url: "https://www.insee.fr/fr/statistiques/9164148"
    },
    {
      id: "ue-energie-dec-2026", source: "Commission européenne", date: "2026-12-02", category: "economie",
      title: "La Commission européenne propose de revoir les règles de sécurité d'approvisionnement en énergie",
      url: "https://energy.ec.europa.eu/topics/energy-security/energy-security-supply_en"
    },
    {
      id: "onu-yemen-dec-2026", source: "ONU au Yémen", date: "2026-12-01", category: "international",
      title: "Au Yémen, les organisations humanitaires appellent à protéger les civils et à faciliter l'accès à l'aide",
      url: "https://yemen.un.org/en/326913-joint-statement-humanitarian-organizations"
    },
    {
      id: "onu-faim-dec-2026", source: "ONU", date: "2026-12-02", category: "international",
      title: "L'ONU alerte sur l'aggravation du risque de famine dans la Corne de l'Afrique",
      url: "https://www.un.org/sg/fr/node/401528"
    }
  ].map((item) => ({
    ...item, handle: "@rd_agences", publishedAt: `${item.date}T00:00:00Z`
  }));

  window.redlandVoicesData = {
    actors, avatarSources, fixedPosts, news,
    clues: [
      "Le retrait d'un post attribué à DIISH et l'attribution de son auteur sont deux faits différents. Aucun contenu de recrutement n'est reproduit dans le fil.",
      "Pour le DIH, traiter séparément protection du bus, accès aux secours et dommages civils. Distinguer une violation possible d'une violation établie.",
      "Pour le Rafale, distinguer identification sur image, présence, disponibilité et efficacité d'une mission. Les publications ne fournissent pas toutes ces données.",
      "Les articles d'actualité identifiés comme réels ne font pas partie des événements REDLAND."
    ]
  };
})();
