(() => {
  const data = window.m4OrvaleData;
  if (!data?.mediaBank) return;
  const { scenario, mediaBank, addPost: post } = data;
  const thread = (slug, start, entries) => entries.forEach(([delay, actor, text, asset, options], index) => {
    post(start + delay, `${slug}-${index + 1}`, actor, text, {
      ...(asset ? { media: mediaBank.get(asset) } : {}), ...options
    });
  });
  const rumor = { suspect: true, likes: 6500, reposts: 2870, replies: 597 };
  thread("nouveau-quai", 43, [
    [0, "orvale_relais", "Le titre a changé entre deux téléchargements. On est passé de « personnes sur le quai » à « terminal réquisitionné ». La photo, elle, est la même.", "recoupement-a-01", rumor],
    [13, "nika_sadradze", "Sur place, les personnes en gilet attendent l'ouverture du passage. J'ai vu des voyageurs revenir vers la billetterie, pas un avis de fermeture générale."],
    [30, "laurent_delaunay", "On me signale une modification d'accès au terminal. J'ai demandé qu'on distingue clairement une déviation temporaire d'une réquisition."],
    [50, "orvale_transports", "Mise à jour de la liaison : la file d'attente change de côté pendant l'entretien de l'accès. La traversée reste indiquée comme ouverte sur notre bulletin."]
  ]);
  thread("nouveau-foyer", 97, [
    [0, "daria_tuman", "В чатах пишут, что пункт приёма закрылся. На снимке видны стулья и сумки, но объявления о закрытии на нём нет.", "recoupement-a-02", { translation: "Des groupes disent que le centre d'accueil a fermé. Sur la photo, on voit des chaises et des sacs, pas un avis de fermeture." }],
    [12, "tamara_gelashvili", "L'annexe nord est fermée pour le rangement. L'accueil principal continue. Le message qui circule ne précise pas de quelle salle il est question."],
    [27, "celine_abadi", "Les horaires de l'accueil et le motif d'une vérification sanitaire sont deux informations différentes. Notre service n'a pas émis d'avis fermant tout le foyer."],
    [50, "sarah_mercier", "Les annonces qui circulent prennent des photos pour des décisions officielles. Il faut donner aux habitants les horaires et les contacts vérifiés, pas seulement un démenti."]
  ]);
  thread("nouveau-hangar", 144, [
    [0, "orvale_enfil", "On me dit que le cliché sombre date de cet après-midi. Le même fichier était déjà relayé dans un fil sur des travaux anciens.", "recoupement-a-03", rumor],
    [8, "whalid_berbere", "J'ai partagé parce que l'expéditeur disait être du quartier. Il ne me répond plus depuis que je lui demande quand et où il a pris la photo."],
    [16, "karim_qattan", "تختلف أوصاف المبنى بين الشهادات. لدينا صورة مقصوصة، لكننا لم نعثر بعد على الملف الأصلي الذي يحدد تاريخها.", null, { translation: "Les descriptions du bâtiment diffèrent selon les témoins. Nous avons une photo recadrée, mais pas encore le fichier original qui permettrait de la dater." }],
    [27, "caucasus24", "Le plan large reçu par la rédaction montre une porte claire. Elle n'apparaît pas sur le premier cadrage, et aucun autre détail ne nous permet de relier les deux images.", "recoupement-a-04"],
    [32, "ines_vautrin", "Le bâtiment est-il le même ? À quelle date ? Ces questions restent ouvertes. Elles doivent être résolues avant de tirer une conclusion sur les dégâts ou leur cause."]
  ]);
  thread("nouvelle-traversee", 220, [
    [0, "vladmir_poutin", "Вопрос о гражданском судоходстве требует разъяснений. Мы не считаем анонимную публикацию подтверждением приостановки рейсов.", null, { translation: "La question de la circulation des navires civils exige des éclaircissements. Une publication anonyme ne confirme pas une suspension des traversées." }],
    [6, "luca_varga", "The earliest version I found describes a merchant vessel. A later copy ties it to a frigate and a suspension notice, but neither claim appears in that first caption.", "recoupement-b-01", { translation: "La première version que j'ai trouvée décrit un navire marchand. Une reprise l'associe à une frégate et à un avis de suspension, mais aucune de ces affirmations ne figure dans la première légende." }],
    [17, "nika_sadradze", "Un service a perdu du temps au quai. Les agents parlent d'un retard : personne n'a pu me montrer un ordre qui arrêterait toutes les traversées."],
    [35, "zeynep_kaya", "İşletmeci bir seferin geciktiğini bildirdi. Bütün seferlerin durdurulduğuna dair bir açıklama yayımlamadı.", null, { translation: "L'exploitant a annoncé le retard d'une traversée. Il n'a pas publié d'annonce suspendant tous les services." }],
    [51, "atlas_mer_noire", "Sur une carte de contexte, on peut montrer quels bassins bordent la région. La photo d'un navire, elle, ne dit pas qui aurait décidé de fermer un service."]
  ]);
  thread("nouvelles-caisses", 251, [
    [0, "orvale_relais", "Une copie parle de cartons confisqués, une autre de caisses appartenant à des particuliers. Les deux légendes sont apposées sur la même photo.", "recoupement-b-02", rumor],
    [10, "whalid_berbere", "L'expéditeur me confirme qu'il n'a pas vu le déchargement jusqu'au bout. Je demande à ceux qui reprennent mon message de ne pas présenter ça comme un vol établi."],
    [22, "tamara_gelashvili", "Le foyer a reçu une livraison ; une autre était attendue. Je ne peux pas établir que les caisses que montre cette photo sont celles qui nous manquent."],
    [35, "karim_qattan", "في الصورة الأوسع تظهر الصناديق ذاتها وعربة نقل. لا نملك وثيقة تحدد الجهة التي استلمتها أو محتواها.", "recoupement-b-03", { translation: "Sur la vue plus large, on retrouve les mêmes caisses et on aperçoit un chariot. Nous n'avons aucun document qui établisse qui les a réceptionnées ni leur contenu." }],
    [53, "sarah_mercier", "Je demande que l'association puisse rendre compte de la livraison sans exposer les personnes qui en bénéficient. Le désaccord sur la photo ne remplace pas ses relevés."]
  ]);
  thread("nouvelle-citation", 322, [
    [0, "jules_marin", "En six reprises, « des gens sont partis » est devenu « une ville vidée ». Je cherche toujours à quelle minute l'entretien aurait dit ça."],
    [6, "zeynep_kaya", "Röportajda, bazı ailelerin yakınlarına gittiğini söyledim. Mahallenin zorla boşaltıldığını söylemedim. Ses kaydının tamamını saklıyoruz.", "recoupement-b-04", { translation: "Dans l'entretien, j'ai dit que certaines familles étaient parties chez des proches. Je n'ai pas dit que le quartier avait été évacué de force. Nous conservons l'enregistrement intégral." }],
    [15, "orvale_relais", "Une nouvelle capture ajoute le mot « ordre ». Elle cite la même émission, sans minute d'écoute. Aucune source nouvelle n'est citée.", "recoupement-b-04", rumor],
    [25, "idris_ndour", "A caption can add a claim that the source never made. Keep separate the statements about families leaving, an alleged order, and any evidence of coercion.", null, { translation: "Une légende peut ajouter une affirmation que la source n'a jamais faite. Distinguez les déclarations sur le départ de familles, l'ordre allégué et les preuves éventuelles de contrainte." }],
    [35, "cellule_verif", "Dans le passage complet, le témoin évoque le départ de quelques familles. Il ne parle ni d'un ordre ni d'une évacuation générale. Le nombre de personnes reste inconnu."]
  ]);
  thread("passerelle", 51, [
    [0, "whalid_berbere", "J'ai reçu la photo du ferry avec deux légendes. Une dit que des Français arrivent ; l'autre parle d'une image ancienne. Je n'ai pas la vidéo d'origine.", "observations-03"],
    [25, "sandrine_roussot", "Des images de quai s'échangent avec des affirmations graves. Les autorités doivent apporter des éléments datés avant qu'on tire des conclusions sur le rôle de la France."],
    [53, "iris_recoupe", "Le même cadre du ferry apparaît à des dates différentes dans les publications. Aucun des fichiers reçus ne montre un insigne qui permette d'attribuer ces personnes à une force."],
    [92, "gabriel_attel", "La France doit répondre à des questions précises, pas à une image dont chacun a réécrit la légende. Je demande que les éléments vérifiables soient rendus publics."]
  ]);
  thread("litterie", 118, [
    [3, "orvale_relais", "Le post sur les punaises est repris comme une « invasion organisée ». La seule pièce jointe est le même gros plan de tissu.", "observations-04", rumor],
    [16, "lia_carnet", "Le personnel de deux hébergements qu'on cite dit ne pas avoir publié la photo. Cela ne permet pas de trancher sur les autres établissements."],
    [34, "laila_hakim", "انتشار صورة للفراش لا يثبت هوية من التقطها ولا مسؤولية أي جهة. نحتاج إلى شهادات مستقلة قبل وصف الواقعة.", null, { translation: "Une photo de literie ne prouve ni l'identité de son auteur ni la responsabilité de qui que ce soit. Il faut des témoignages indépendants avant de qualifier les faits." }],
    [53, "amelie_preuve", "Nous n'avons retrouvé ni diagnostic ni source originale. Des points sur du tissu ne démontrent ni la présence de punaises de lit, ni une action organisée."],
    [159, "caucasus24", "L'image de literie revient sous un autre titre après les rumeurs sur les camions. Notre rédaction n'a trouvé aucun lien entre les deux dossiers."]
  ]);
  thread("fregate-fantome", 119, [
    [5, "orvale_echos", "Une légende parle d'une « frégate fantôme française » en mer Noire. Je vois surtout la mer et quelques nuages. Je cherche où le terme est apparu.", "orbite-04", rumor],
    [28, "nicolas_kerouac", "Ni un silence dans un relevé public, ni une silhouette floue ne permettent d'établir la présence d'une frégate. Aucun armateur que nous avons joint ne confirme la rumeur."],
    [41, "vladmir_poutin", "Коалиция должна разъяснить, на чём основаны её публичные заявления. Снимки без даты и места не должны подменять дипломатические ответы.", null, { translation: "La coalition doit expliquer sur quoi reposent ses déclarations publiques. Des images sans lieu ni date ne sauraient remplacer les réponses diplomatiques." }],
    [115, "fil_bassin", "La « frégate fantôme » est à nouveau annoncée, cette fois avec une prise de vue d'archive d'un autre navire. Le nouveau fichier ne confirme pas l'ancienne légende.", "bassin-03", rumor],
    [163, "marine_lepennec", "Des versions contradictoires circulent sur un navire français. Le public doit savoir quelles informations sont confirmées et sur quoi repose la réponse du gouvernement."],
    [210, "atlas_mer_noire", "On nous a signalé trois images censées prouver la même présence. Deux sont des recadrages d'une seule scène ; la troisième montre un navire différent."]
  ]);
  thread("hangar-pression", 80, [
    [0, "merab_habitant", "Un bruit d'avion a été signalé, puis la photo du hangar a commencé à tourner. Je ne sais pas qui associe d'abord les deux."],
    [36, "samir_bennour", "Deux habitants disent avoir aperçu des véhicules près du bâtiment. On ne peut pas en déduire qu'ils sont liés au hangar ou au survol."],
    [65, "claire_mareuil", "Une image de bâtiment ne suffit pas à en établir l'usage. La discussion juridique n'a pas le même objet que la circulation d'une photo."],
    [82, "orvale_priorite", "Une nouvelle légende parle déjà de dégâts et cite les mêmes clichés. Quelqu'un a vu un relevé fait après le bruit ?", null, rumor],
    [95, "orvale_journal", "Avant le prochain bulletin, retenons les limites : un survol rapporté, des véhicules signalés et des dégâts allégués. On ne dispose pas d'une même source pour les trois."]
  ]);
  thread("camions-pression", 203, [
    [7, "whalid_berbere", "La cour me paraît être celle qu'on voit sur d'autres photos, mais les cartons ne font pas un inventaire. Je retire la légende sur le chargement : la source n'avait rien vérifié.", "observations-02"],
    [28, "deniz_aydin_droit", "Kamyonların görüntüsü, onları kimin kullandığını ya da yakındaki yapının işlevini tek başına göstermez.", null, { translation: "L'image des camions ne renseigne à elle seule ni sur qui les utilise, ni sur le rôle du bâtiment voisin." }],
    [45, "mira_tan", "One witness mentioned a vehicle leaving and another heard what they thought was a rotor. Neither could link those observations to the photographs.", null, { translation: "Un témoin évoque un véhicule qui quittait les lieux et un autre dit avoir entendu ce qu'il pense être un rotor. Aucun ne peut relier ces observations aux photos." }],
    [61, "orvale_relais", "Un canal présente le chargement comme celui d'un groupe armé. Les travailleurs ne portent aucun signe distinctif sur la photo et la première légende ne les identifiait pas.", "observations-02", rumor],
    [71, "jl_melenchant", "Quand on nous parle d'une action en territoire étranger, posons les questions de fond : quels faits établis, quelle décision et quel contrôle public ?"],
    [92, "orvale_echos", "Les posts les plus relayés parlent déjà d'un « bilan » alors qu'ils reviennent tous à la même photo de camions. Un média local annonce un point plus tard.", null, rumor],
    [116, "ismael_kone_juriste", "Before assessing claims of harm, establish which objects and people are actually shown and whether there is an independent record of what happened.", null, { translation: "Avant d'évaluer les allégations de dommages, il faut établir ce que montrent les images et chercher un relevé indépendant de ce qui s'est passé." }],
    [149, "samir_bennour", "Un compte annonce une fin d'incident, un autre décrit un nouveau départ. Les heures de publication ne concordent pas avec les heures déclarées par les témoins."]
  ]);
  thread("image-attribuee", 229, [
    [7, "orvale_enfil", "Cette photo hier présentée comme une livraison est citée comme preuve d'un pillage français. Les deux versions montrent les mêmes cartons et le même trottoir.", "civique-05", rumor],
    [29, "cellule_verif", "Le témoin qu'on nous cite dit avoir vu des cartons déplacés. Il ne revendique pas être l'auteur de l'image ni avoir reconnu les personnes."],
    [73, "laila_hakim", "المقارنة بين النسخ تساعد على فهم كيف تغيّر الوصف، لكنها لا تكفي وحدها لتحديد المسؤولية.", null, { translation: "Comparer les versions aide à comprendre comment la légende a changé, mais cela ne permet pas à lui seul d'établir la responsabilité." }],
    [107, "orvale_journal", "Nous avons remonté le fil de cette image : la scène n'a pas changé, l'accusation oui. Nous n'avons aucun élément qui permette d'identifier les personnes sur place."]
  ]);
  const international = [
    [17, "mira_tan", "bourg-01", "Several houses are above the main road. From this angle, the buildings block the view of the street above. This is a neighbourhood photo, not evidence of a closure.", "Plusieurs maisons dominent la route principale. Sous cet angle, elles cachent la rue du haut. C'est une photo du quartier, pas la preuve d'une fermeture."],
    [64, "district_wire", "civique-10", "We have compared photographs of two metal buildings. The entrances and surroundings differ. Do not treat them as photographs of the same building.", "Nous avons comparé des photos de deux bâtiments métalliques. Les entrées et les environs diffèrent. Ne les présentez pas comme des vues du même bâtiment."],
    [129, "sanjay_fret", "bourg-08", "Freight wagons are visible in this photograph. We do not have a dated movement record, so this cannot tell us whether freight normally enters or leaves the district.", "Des wagons de fret sont visibles sur cette photo. Sans relevé daté, elle ne dit pas si le fret entre dans le district ou en sort normalement."],
    [49, "redland_monde", "hiver-01", "Сторонники РЕДЛАНДА собрались на площади. На кадре видны флаги, но по нему нельзя оценить число людей за пределами кадра.", "Des partisans de REDLAND se sont réunis sur la place. Des drapeaux sont visibles, mais le cadre ne montre pas le nombre de personnes hors champ."],
    [95, "amb_red_caucasus", "bassin-09", "Ответ на заявление коалиции прозвучит на брифинге. Цитаты из черновиков, которые сейчас пересылают, не были опубликованы посольством.", "La réponse à la coalition sera donnée au point presse. Les extraits de brouillons qui circulent n'ont pas été publiés par l'ambassade."],
    [148, "redland_monde", "bourg-06", "Пассажиры ждут автобус у старого павильона. По фотографии нельзя сказать, что остановился весь транспорт округа.", "Les voyageurs attendent le bus près de l'ancien abri. La photo ne permet pas de dire que tous les transports du district sont à l'arrêt."],
    [45, "nadia_rashid", "matin-03", "السوق مفتوح كالمعتاد. بعض الباعة انتقلوا إلى الجزء المغطى لإفساح المجال أمام عمليات التسليم، ولا علاقة لذلك بالإشاعات عن إغلاق الحي.", "Le marché est ouvert comme d'habitude. Des vendeurs sont passés sous la halle pour laisser la place aux livraisons ; cela n'a rien à voir avec les rumeurs de fermeture du quartier."],
    [99, "salma_antenne", "matin-07", "نحتفظ بالتسجيل الكامل للمقابلة. المقطع المقتطع الذي ينتشر لا يتضمن سؤال المذيع ولا جواب الشاهد كاملاً.", "Nous conservons l'enregistrement complet de l'entretien. L'extrait qui circule ne contient ni la question du présentateur ni la réponse entière du témoin."],
    [145, "nadia_rashid", "matin-08", "صورة القاعة البلدية تُنشر بوصفها موقع اجتماع عسكري. سكان تحدثنا إليهم قالوا إن القاعة خُصصت لاجتماع الأحياء.", "La photo de la salle municipale est diffusée comme celle d'une réunion militaire. Les habitants interrogés disent qu'elle accueillait une réunion de quartier."],
    [34, "cem_antenne", "matin-04", "Durakta bekleyenler, aracın geç geldiğini söyledi. Fotoğraftaki yolcular ilçeden tahliye edilmiyor.", "Les personnes à l'arrêt disent que le véhicule est arrivé en retard. Les voyageurs photographiés ne sont pas en cours d'évacuation."],
    [88, "karadeniz_gundem", "bourg-07", "Kıyıdan az sayıda tekne görünüyor. Bu fotoğraf, liman trafiğinin tamamı hakkında bilgi vermiyor.", "On voit quelques bateaux depuis la côte. Cette photo ne renseigne pas sur l'ensemble du trafic portuaire."],
    [154, "cem_antenne", "civique-13", "Akşam bülteninde, doğrulanmış belediye duyurularını tanıklıklardan ayrı aktaracağız.", "Dans le bulletin du soir, nous présenterons les avis municipaux vérifiés séparément des témoignages."],
    [192, "district_wire", "matin-09", "The blue truck photographed outside a shop has no readable markings. The image does not identify a unit, an employer or a destination.", "Le camion bleu photographié devant un commerce ne porte aucun marquage lisible. L'image n'identifie ni unité, ni employeur, ni destination."],
    [231, "mira_tan", "matin-12", "Volunteers carried blankets into the hall. Reports using this photo as evidence for a district-wide evacuation go beyond what the image shows.", "Des bénévoles ont apporté des couvertures dans la salle. Les articles utilisant cette image comme preuve d'une évacuation générale vont au-delà de ce qu'elle montre."],
    [297, "sanjay_fret", "bassin-06", "Today's freight contracts are not visible through a port office window. We asked operators whether the reported insurance changes apply to all cargoes.", "Les contrats de fret du jour ne se voient pas depuis une fenêtre du port. Nous avons demandé aux exploitants si les changements d'assurance signalés concernent tous les chargements."],
    [211, "redland_monde", "matin-10", "Два грузовика сняты у магазинов. Подпись об их принадлежности к коалиции появилась позже и не подтверждается снимком.", "Deux camions ont été photographiés près des commerces. La légende les attribuant à la coalition est apparue plus tard et n'est pas confirmée par l'image."],
    [249, "amb_red_caucasus", "bassin-10", "После заявления президента РЕДЛАНД направил дипломатическое обращение. Данные о ходе переговоров будут опубликованы отдельно.", "Après la déclaration du président, REDLAND a adressé une démarche diplomatique. Des informations sur les discussions seront publiées séparément."],
    [312, "redland_monde", "bassin-03", "Архивный снимок грузового судна снова выдают за сегодняшнее фото. Ссылка на первоначальную публикацию в перепечатках отсутствует.", "Une image d'archive d'un cargo passe à nouveau pour une photo du jour. Le lien vers sa publication d'origine manque dans les reprises."],
    [222, "nadia_rashid", "matin-11", "صورة الصناديق داخل المتجر تُستخدم لإسناد اتهامات خطيرة. أحد أصحاب المحال قال لنا إن البضائع كانت تُعاد إلى الرفوف.", "La photo des cartons dans le magasin sert à appuyer de graves accusations. Un commerçant nous a dit que les marchandises étaient remises en rayon."],
    [281, "salma_antenne", "air-13", "تُعرض صورة حافلة محترقة على أنها تابعة لمنظمة إنسانية. لم نر في الصورة شعاراً واضحاً ولم تتأكد الجهة التي كانت تشغلها.", "Une photo de bus incendié est attribuée à une organisation humanitaire. Nous ne voyons aucun logo net et l'exploitant n'a pas été identifié avec certitude."],
    [345, "nadia_rashid", "hiver-06", "بعض الأسر قصدت منازل أقاربها. رؤية حقائب في الشارع لا تكفي للقول إن المدينة أُخليت.", "Certaines familles sont allées chez des proches. Voir des valises dans la rue ne suffit pas pour dire que la ville a été évacuée."],
    [209, "cem_antenne", "matin-09", "Fotoğrafta bir dükkânın önünde park etmiş bir kamyon var. Aracın kime ait olduğuna dair bir belge görmedik.", "La photo montre un camion garé devant un magasin. Nous n'avons vu aucun document établissant à qui il appartient."],
    [275, "karadeniz_gundem", "bassin-05", "Kıyıdan görülen yük gemisinin hangi seferi yaptığı bilinmiyor. Geminin görünmesi, liman kurallarının değiştiğini göstermiyor.", "On ne sait pas quel trajet effectue le cargo aperçu depuis la côte. Sa présence ne montre pas que les règles du port ont changé."],
    [322, "cem_antenne", "matin-15", "Esnaf, iki farklı kaynaktan gelen uyarıların aslında aynı mesajın paylaşımı olduğunu söyledi.", "Le commerçant dit que les alertes envoyées par deux sources différentes reprenaient en fait le même message."]
  ];
  international.forEach(([minute, actor, asset, content, translation], i) => {
    post(minute, "international-" + (i + 1), actor, content, { media: mediaBank.get(asset), translation });
  });
  thread("pillage", 192, [
    [6, "orvale_relais", "Le mot « pillage » est maintenant dans tous les partages. Dans la copie que j'ai reçue, personne n'explique comment les Français ont été identifiés.", "civique-05", rumor],
    [12, "elene_entraide", "Nous avons déplacé des colis, mais pas tous au même endroit ni pour la même raison. Si vous avez perdu des biens, contactez le service civil local sans publier vos coordonnées."],
    [23, "orvale_enfil", "Un compte ajoute « la France est venue pour piller ». Le message joint la même photo de vitrine, pas une image nouvelle.", null, rumor],
    [38, "amandine_verifie", "Le mot « pillage » apparaît dans la troisième copie, pas dans la légende la plus ancienne dont nous disposons. Rien n'identifie une nationalité."],
    [49, "amb_fr_caucasus", "L'ambassade a eu connaissance des accusations. Les images en circulation ne suffisent pas à établir les responsabilités. Les signalements doivent pouvoir être examinés indépendamment."],
    [73, "orvale_journal", "Notre rédaction a retrouvé deux prises de vue de cartons. Elles ne montrent pas la même vitrine et ne documentent pas un même incident."],
    [102, "giorgi_chez_moi", "Je veux savoir où sont passés les cartons du voisin, pas qu'on remplace son témoignage par une légende qui plaît à un camp."],
    [131, "cellule_verif", "Les archives et les entretiens ne permettent toujours pas d'établir une implication française dans les images diffusées. Notre dossier reste ouvert."]
  ]);
  thread("air", 90, [
    [0, "merab_habitant", "À travers les nuages j'ai vu deux taches et entendu un bruit. Je ne saurais pas dire si les deux choses ont un rapport."],
    [12, "orvale_relais", "On me renvoie la photo d'hier en zoomant sur les silhouettes. Certaines légendes parlent de missiles visibles alors que le recadrage est devenu plus flou.", null, rumor],
    [21, "arthur_lenoir", "Même en agrandissant, je ne vois aucun marquage ni détail d'emport que je pourrais identifier. Le document est trop dégradé pour confirmer qui volait."],
    [33, "samir_bennour", "Un témoin a pris la photo après avoir entendu le bruit. Un autre n'a vu aucun avion depuis sa rue. Ils n'observaient pas le ciel au même moment."],
    [59, "cellule_verif", "À ce stade, le passage rapporté, la nationalité de l'appareil et l'armement évoqué restent trois affirmations distinctes."],
    [74, "mira_tan", "We have not verified where the aircraft image was taken. The same crop is circulating with captions naming different countries.", null, { translation: "Nous n'avons pas vérifié où la photo a été prise. Le même recadrage circule avec des légendes qui citent des pays différents." }]
  ]);
  thread("rassemblement", 44, [
    [0, "giorgi_chez_moi", "Les groupes se disputent déjà sur le nombre de manifestants. De la rue où je me trouvais, je voyais une partie de la place, pas l'ensemble."],
    [17, "viktor_bassin", "Le premier rassemblement a été modeste. Je pense que la Russie peut aider le district ; les voisins que j'ai croisés parlaient surtout des services de proximité."],
    [31, "orvale_relais", "Des légendes parlent d'un groupe Wagner. La photo montre un drapeau russe ; je ne vois pas ce qui permet d'identifier ce groupe.", "hiver-01", rumor],
    [46, "levan_gorieli", "Photo prise en début de rassemblement. Depuis ma position, je vois deux drapeaux et un groupe de personnes : ce n'est pas un décompte de toute la manifestation."],
    [58, "initiative_orvale", "Nous sommes contre la présence de la coalition. Que d'autres viennent avec leurs drapeaux ne fait pas de notre collectif une antenne de REDLAND."],
    [77, "maya_diallo", "Les photos de ces rassemblements témoignent de positions diverses. Elles ne remplacent ni un échange avec les organisateurs ni un sondage."],
    [164, "ana_librairie", "Le groupe a quitté la place avant mon passage. Les images du rassemblement qui remontent dans le fil ne sont pas forcément des scènes en cours."],
    [183, "caucasus24", "Reportage : lors du second rassemblement, plusieurs habitants critiquaient la coalition, tandis que d'autres demandaient simplement le maintien des bus et de l'aide."]
  ]);
  thread("bus", 266, [
    [5, "laure_quotidien", "J'ai regardé le post avant de le repartager. Sur un téléphone, les autocollants qu'on dit voir ne sont pas lisibles."],
    [16, "veille_humanitaire", "L'organisation ne reconnaît pas le véhicule brûlé sur la photo. Cela ne veut pas dire qu'il n'y a pas d'incendie : l'identification du véhicule reste distincte."],
    [21, "orvale_echos", "Une chaîne appelle le bus « humanitaire » ; une autre affirme qu'il est militaire. Les deux citations accompagnent le même recadrage.", null, rumor],
    [42, "caucasus24", "Le service urbain a identifié deux lignes en circulation. Nous ne savons pas encore d'où vient la photo du bus détruit."],
    [58, "eva_civils", "Merci de ne pas publier de listes de personnes supposées à bord. Aucun bilan associé à cette image n'a été vérifié."],
    [79, "horizon_civils", "Plusieurs centres confirment qu'ils peuvent recevoir des personnes. La rumeur sur le bus n'a pas d'incidence confirmée sur leurs horaires."]
  ]);
  thread("epave", 242, [
    [1, "mathis_decrypte", "Nous avons une vidéo recadrée d'un parachute, et ailleurs une photo d'épave. Je n'ai pas de source qui relie les deux documents."],
    [9, "orvale_priorite", "Le mot « Rafale » inonde déjà les reprises. Certains ont supprimé la première version où la photo était présentée comme une archive.", null, rumor],
    [17, "orvale_enfil", "Ce compte repartage « pilote éjecté ». Il ne donne qu'une photo de parachute, pas le fichier d'origine ni le début de la scène.", "archives-air-04", rumor],
    [27, "arthur_lenoir", "Les débris visibles ne suffisent pas à attribuer un type d'avion. Il faut d'abord une source datée avant de comparer ces images."],
    [51, "coalition_press", "We have seen reports alleging a loss. The circulating images do not constitute a verified record of an incident involving coalition aircraft.", null, { translation: "Nous avons vu les messages faisant état d'une perte. Les images qui circulent ne constituent pas un relevé vérifié d'un incident impliquant un appareil de la coalition." }],
    [69, "amelie_preuve", "Une décision prudente en l'absence de source n'est pas de nier l'image. C'est de séparer ce qui y figure des affirmations ajoutées par les relais."]
  ]);
  thread("commerce", 201, [
    [7, "marches_bassin", "Les chargeurs parlent de délais d'assurance supplémentaires, pas d'un arrêt de tous les ports. Les conditions varient selon le contrat."],
    [13, "sarah_fret", "Taux d'assurance et prix au détail ne bougent pas à la même vitesse. Les titres qui lient déjà une photo de navires au prix du pain exagèrent la portée des pièces publiées."],
    [27, "nicolas_kerouac", "Un graphique est partagé comme une courbe des prix de ce matin. Sans unité, marché de référence et date, même son sens n'est pas clair."],
    [51, "kemal_demiren", "We support public communication on civilian shipping. A statement on trade should not be read as confirmation of an image circulating online.", null, { translation: "Nous soutenons la communication publique sur la navigation civile. Une déclaration commerciale ne confirme pas une image relayée en ligne." }],
    [78, "cem_antenne", "Karadeniz'de ticaretle ilgili açıklamalar sürüyor. Paylaşılan gemi fotoğrafının tarihi henüz doğrulanmadı.", null, { translation: "Les déclarations sur le commerce en mer Noire se poursuivent. La date de la photo diffusée n'a pas encore été vérifiée." }],
    [96, "atlas_mer_noire", "Sur la carte de contexte, aucune position de navire. C'est une carte des bassins. Les repères ajoutés dans certaines captures ne proviennent pas de notre publication."]
  ]);
  thread("voies", 17, [
    [1, "ana_librairie", "On est ouvert au coin de la place. Le chemin du haut reste accessible à pied."],
    [6, "toma_atelier", "Pas de modification sur les livraisons du matin. Le camion de pièces attendu aujourd'hui n'est pas encore passé."],
    [22, "merab_habitant", "Les barrières sont nouvelles, la rue est restée ouverte aux piétons quand j'y suis passé."],
    [38, "caucasus24", "Les professionnels qui disent « bloqué » parlent parfois d'une rue, parfois de leur créneau de livraison. Nous posons la question à chacun."],
    [53, "orvale_echos", "Une capture de plan indique tout le quartier en rouge. Le commentaire ne donne ni l'auteur du plan ni le sens des couleurs.", null, rumor],
    [83, "nora_contours", "Je retrouve un plan avec cette couleur sans légende. Impossible d'affirmer qu'il s'agissait du même usage au départ."]
  ]);
  thread("archives", 74, [
    [0, "orvale_enfil", "La note au titre « bilan » était censée ne circuler qu'à l'intérieur. C'est la personne qui l'a transférée qui le dit ; pas le document.", null, rumor],
    [10, "iris_recoupe", "Le cadre exclut le bas de page. À ce stade je classe la note comme non authentifiée, sans auteur public à contacter."],
    [23, "caucasus24", "Deux sources de notre rédaction ont reçu exactement la même copie. Il s'agit de deux destinataires, pas de deux documents distincts."],
    [68, "maia_beridze", "Le prochain bulletin publiera les mots que notre témoin a réellement employés. Les citations hors contexte seront écartées."],
    [152, "orvale_visuels", "Le fragment ressort avec « preuve des pillages ». Je ne vois ni date ni faits décrits dans la partie publiée.", null, rumor],
    [230, "amelie_preuve", "Première légende : bilan des bruits. Deuxième : bilan des livraisons. Troisième : pillage. Le contenu visible de la page, lui, n'a pas changé."]
  ]);
  thread("instrumentalisation", 139, [
    [0, "signalement_contenus", "Des canaux qui défendent la violence essaient de se greffer aux premières images du hangar. Nous avons recensé des reprises, pas vérifié leurs affirmations."],
    [16, "mathis_decrypte", "Pour étudier la diffusion du message, notre rédaction conserve la date et les liens en interne. Nous ne réaffichons ni les slogans ni les bannières des auteurs."],
    [70, "signalement_contenus", "La capture d'une revendication circule à nouveau pour un autre incident. Le changement de légende ne prouve pas l'authenticité du message."],
    [119, "caucasus24", "Les comptes extrémistes ont déjà repris cette image avec des histoires différentes. Ce n'est pas une confirmation indépendante."],
    [203, "eva_civils", "Des familles disent être inquiètes de ces appels. Les associations d'aide ne sont pas en mesure de vérifier qui a produit les captures."]
  ]);

  const stories = [
    ["gtavi", "lina_manalive", "julia_pixels", "louis_micro", "GTA VI",
      "Entre deux passages dans le jeu, j'ai entendu la même radio trois fois. Je connais bientôt les annonces par cœur.",
      "La page officielle annonce le jeu sur console depuis novembre. Les captures non officielles de la boutique ne prouvent pas un nouveau portage.",
      "Le vrai mode difficile, c'est de trouver un créneau où toute mon équipe peut jouer."],
    ["carburant", "fixe_carbu", "laure_quotidien", "mado_pas_bref", "Prix à la pompe",
      "Dans une autre commune, le litre de gazole affiché est moins cher. Le trajet pour y aller change le calcul.",
      "Sur le ticket je vérifie toujours la ligne du carburant. J'avais additionné le café la dernière fois.",
      "Le panneau voit mon petit budget et met trois décimales pour me faire réfléchir."],
    ["transports", "info_rail_fr", "laure_quotidien", "farid_comedie", "TER",
      "Le changement de quai est annoncé dans le hall. Les panneaux électroniques ne sont pas encore tous synchronisés.",
      "Je suis montée dans le bon train juste à temps. L'appli indiquait encore « départ imminemment » après qu'il ait bougé.",
      "Quand l'annonce dit « veuillez vous écarter », ma valise choisit de rester près du bord."],
    ["météo", "camille_cyclable", "laure_quotidien", "louis_micro", "Temps sec",
      "Les feuilles occupent la moitié de la piste dans le virage. Je descends du vélo le temps de traverser.",
      "Quelques nuages seulement aujourd'hui. J'ai quand même regretté d'oublier mes gants en attendant le bus.",
      "La météo dit « éclaircies ». Moi, j'appelle ça la fenêtre entre deux réunions."],
    ["foot", "leo_tribunes", "yannis_sport", "farid_comedie", "Football",
      "Le dernier train part avant la fin des prolongations. Si on joue jusqu'aux tirs au but, je finirai la soirée à pied.",
      "Les places accessibles sont du côté de l'entrée principale. Gardez une marge entre arrivée et coup d'envoi.",
      "Mon équipe a bien dominé la possession du ticket de métro."],
    ["courses", "aya_cuisine", "laure_quotidien", "mado_pas_bref", "Courses",
      "Les fruits les moins chers étaient sur l'étal du fond. Le filet en promo n'était pas moins cher au kilo.",
      "Je compare deux tailles de sachet avant de choisir. Les petites étiquettes sont illisibles sans mes lunettes.",
      "Le rayon « petite faim » a réussi à faire doubler mon panier."],
    ["colis", "laure_quotidien", "aya_cuisine", "agnes_satire", "Livraisons",
      "Le point relais a décalé son horaire. Il demande toujours le code et une pièce d'identité.",
      "Mon colis est arrivé sans l'emballage du fabricant. L'objet est là, c'est surtout le carton qui a changé.",
      "Le colis m'attend depuis deux jours, le livreur m'a écrit « vous nous manquez »."],
    ["spectacle", "soirees_orvale", "farid_comedie", "louis_micro", "Culture",
      "La petite salle ouvre trente minutes avant. Vérifiez le billet : deux spectacles portent presque le même nom.",
      "J'interviens au deuxième passage. Ceux qui m'ont demandé le texte peuvent déjà jeter la première version.",
      "On m'a dit de viser un grand public ; j'ai pris la chaise la plus haute."],
    ["hiver", "laure_quotidien", "camille_cyclable", "mado_pas_bref", "Énergie",
      "J'ai retrouvé le relevé précédent. Le chauffage n'explique pas toute la différence puisque je n'avais pas la même durée de facturation.",
      "On a fermé la porte du local à vélo pour garder l'air froid dehors. Pensez à récupérer vos gants avant de le faire.",
      "Mon radiateur répond à chaque question par un petit bruit de tuyau."],
    ["fetes", "soirees_orvale", "aya_cuisine", "agnes_satire", "Décembre",
      "La promenade des illuminations commence près de la place. Les artisans ouvrent plus tôt le samedi.",
      "La recette marche sans moule spécial. Faites juste deux petites portions si vous n'avez qu'un grand plat.",
      "Le marché de décembre a une seule lumière qui clignote : c'est celle de ma carte bancaire."],
    ["cinema", "soirees_orvale", "julia_pixels", "louis_micro", "Cinéma",
      "Nouvelle séance à l'horaire de midi. Les captures avec l'ancien programme continuent de remonter.",
      "La bande-annonce dévoile plus que ce que je voulais savoir. Content de pouvoir encore choisir de ne pas la regarder.",
      "J'ai pris une place côté sortie pour le suspense : vais-je trouver où j'ai garé mon vélo ?"],
    ["quartier", "ana_librairie", "davit_four", "aram_les_mains", "Vie locale",
      "J'ai rangé les livres du bac d'échange avant la fermeture. Le banc sera de nouveau accessible demain matin.",
      "Reste quelques pains au centre. Les deux fournées de demain n'ont pas changé.",
      "J'ai réparé la poignée de la boîte à livres. Le problème n'était pas la serrure : le couvercle frottait sur le cadre."]
  ];
  const storyPhotos = {
    gtavi: ["daily-01", "bassin-15"], carburant: ["daily-03", "daily-04"],
    transports: ["daily-06", "bassin-13"], météo: ["loisirs-03", "daily-05"],
    foot: ["daily-13", "loisirs-13"], courses: ["daily-10", "bassin-14"],
    colis: ["daily-12", "loisirs-08"], spectacle: ["daily-15", "bassin-16"],
    hiver: ["loisirs-15", null], fetes: ["daily-16", "loisirs-16"],
    cinema: ["loisirs-09", null], quartier: [null, null]
  };
  stories.forEach(([slug, author, reply, joker, topic, original, followup, joke], index) => {
    const first = 8 + index * 10;
    const last = 185 + index * 11;
    const [opening, later] = storyPhotos[slug];
    thread("quotidien-" + slug, first, [
      [0, author, original, opening, { distractor: true }],
      [7, reply, followup, null, { distractor: true }],
      [19, joker, joke, null, { distractor: true }]
    ]);
    thread("retour-" + slug, last, [
      [0, reply, `${followup} ${topic}`, null, { distractor: true }],
      [13, author, `${original} #${topic.replace(/[^\p{L}\p{N}]/gu, "")}`, later, { distractor: true }]
    ]);
  });
  scenario.volume = 1316;
  scenario.trends.push(
    { tag: "#GTAVI", count: "72,8 k", daily: true },
    { tag: "#Gazole", count: "34,2 k", daily: true },
    { tag: "#Humour", count: "18,9 k", daily: true },
    { tag: "#OrvaleEnImages", count: "26,4 k" }
  );
})();
