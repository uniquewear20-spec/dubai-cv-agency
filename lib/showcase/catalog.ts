// The concept-website gallery at /showcase/. Every business listed here is fictional: each entry is a
// working website Zenith Dubai designed and built as a concept. This catalog is separate from the
// personal portfolio sites in lib/portfolios.ts.

export type GalleryLang = "en" | "fr" | "ar";
export type T = Record<GalleryLang, string>;

export type CategoryId =
  | "real-estate" | "beauty" | "hotels" | "restaurants" | "ecommerce" | "architecture"
  | "healthcare" | "automotive" | "professional" | "fitness" | "travel" | "events";

/** `planned` is the size of each series in the 100-site plan; the page only ever counts what is built. */
export const CATEGORIES: { id: CategoryId; name: T; planned: number }[] = [
  { id: "real-estate", name: { en: "Real estate", fr: "Immobilier", ar: "العقارات" }, planned: 20 },
  { id: "beauty", name: { en: "Beauty", fr: "Beauté", ar: "التجميل" }, planned: 12 },
  { id: "hotels", name: { en: "Hotels", fr: "Hôtels", ar: "الفنادق" }, planned: 10 },
  { id: "restaurants", name: { en: "Restaurants", fr: "Restaurants", ar: "المطاعم" }, planned: 8 },
  { id: "ecommerce", name: { en: "Online shops", fr: "Boutiques en ligne", ar: "المتاجر الإلكترونية" }, planned: 8 },
  { id: "architecture", name: { en: "Architecture and interiors", fr: "Architecture et intérieurs", ar: "العمارة والتصميم الداخلي" }, planned: 8 },
  { id: "healthcare", name: { en: "Healthcare", fr: "Santé", ar: "الرعاية الصحية" }, planned: 7 },
  { id: "automotive", name: { en: "Automotive", fr: "Automobile", ar: "السيارات" }, planned: 7 },
  { id: "professional", name: { en: "Finance, law and consulting", fr: "Finance, droit et conseil", ar: "المال والقانون والاستشارات" }, planned: 5 },
  { id: "fitness", name: { en: "Fitness", fr: "Sport et bien-être", ar: "اللياقة" }, planned: 5 },
  { id: "travel", name: { en: "Travel", fr: "Voyage", ar: "السفر" }, planned: 5 },
  { id: "events", name: { en: "Events, education and creative", fr: "Événements, éducation et création", ar: "الفعاليات والتعليم والإبداع" }, planned: 5 },
];

export interface Concept {
  slug: string;
  name: string;
  category: CategoryId;
  /** What the site does, in one line. */
  line: T;
  /** The one thing to try on the site. */
  feature: T;
  /** Generated cover image (16:9). */
  image: string;
  focus?: string;
}

export const CONCEPTS: Concept[] = [
  {
    slug: "villa-eclat",
    name: "Villa Éclat",
    category: "real-estate",
    line: {
      en: "One very private villa on the Dubai coast, shown as a film you drive with your scroll.",
      fr: "Une villa très privée sur la côte de Dubaï, présentée comme un film que l'on pilote au défilement.",
      ar: "فيلا خاصة جداً على ساحل دبي، تُعرض كفيلم تقوده بالتمرير.",
    },
    feature: {
      en: "Fly in over the lawn and through the front door, whip from room to room, then explore the plans and request a viewing",
      fr: "Survolez la pelouse et franchissez la porte, passez d'une pièce à l'autre, puis explorez les plans et demandez une visite",
      ar: "حلّق فوق العشب وعبر الباب الأمامي، وانتقل من غرفة إلى أخرى، ثم استكشف المخططات واطلب زيارة",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_141600_73d0920d-47ee-4d84-9bc3-cef72e01efe2.png",
    focus: "50% 55%",
  },
  {
    slug: "halo-ridge",
    name: "Halo Ridge",
    category: "real-estate",
    line: {
      en: "A villa community on the edge of the desert, sold through a flight you control with your scroll.",
      fr: "Une communauté de villas aux portes du désert, présentée par un vol que l'on pilote au défilement.",
      ar: "مجتمع فلل على حافة الصحراء، يُعرض عبر رحلة جوية تتحكم بها بالتمرير.",
    },
    feature: {
      en: "Scroll-controlled flight from the sky to the front door, then floor plans you can walk",
      fr: "Vol piloté au défilement, du ciel jusqu'à la porte, puis des plans à parcourir",
      ar: "رحلة بالتمرير من السماء حتى الباب، ثم مخططات طوابق يمكن التجول فيها",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261126_001957_11af7275-f38e-44b7-95e1-c0ac392e3b20_min.webp",
    focus: "50% 55%",
  },
  {
    slug: "tifawt",
    name: "TIFAWT",
    category: "beauty",
    line: {
      en: "A Moroccan argan beauty house where every product is a sculpted object, from a horseshoe-arch flask to a tajine jar.",
      fr: "Une maison de beauté marocaine à l'argan où chaque produit est un objet sculpté, du flacon en arc outrepassé au pot en tajine.",
      ar: "دار تجميل مغربية بالأركان، كل منتج فيها قطعة منحوتة، من قارورة القوس إلى برطمان الطاجين.",
    },
    feature: {
      en: "A split-screen opening you scroll through, then a full shop: bag, rituals, a product finder and nine product pages",
      fr: "Une ouverture en écran partagé pilotée au défilement, puis une boutique complète : panier, rituels, diagnostic et neuf fiches produit",
      ar: "افتتاحية بشاشة مقسومة تتنقل فيها بالتمرير، ثم متجر كامل: سلة وطقوس ومساعد اختيار وتسع صفحات منتجات",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261126_051546_454b796d-6f42-466e-980a-a04c8ec37468_min.webp",
    focus: "50% 45%",
  },
  {
    slug: "hayrat",
    name: "HAYRAT",
    category: "hotels",
    line: {
      en: "Eighteen rooms on an old pearl-diving island in the Gulf, forty minutes from shore by dhow.",
      fr: "Dix-huit chambres sur une ancienne île de pêcheurs de perles du Golfe, à quarante minutes du rivage en boutre.",
      ar: "ثماني عشرة غرفة على جزيرة قديمة لصيد اللؤلؤ في الخليج، على بُعد أربعين دقيقة من الشاطئ بالسفينة الشراعية.",
    },
    feature: {
      en: "A dive you scroll, from the dhow down to the oyster banks at twelve metres, then a booking engine with live rates",
      fr: "Une plongée au défilement, du boutre jusqu'aux bancs d'huîtres à douze mètres, puis un moteur de réservation avec tarifs en direct",
      ar: "غوص بالتمرير من السفينة حتى هيرات المحار على عمق اثني عشر متراً، ثم محرك حجز بأسعار مباشرة",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261126_123629_c59c7157-18d8-4950-b9d4-379fe802c80e_min.webp",
    focus: "40% 55%",
  },
  {
    slug: "mawqid",
    name: "MAWQID",
    category: "restaurants",
    line: {
      en: "Fourteen seats around one open fire in Al Quoz, cooked over oak, olive and date palm.",
      fr: "Quatorze places autour d'un seul feu à Al Quoz, une cuisine au chêne, à l'olivier et au palmier dattier.",
      ar: "أربعة عشر مقعداً حول نار واحدة في القوز، والطهي على البلوط والزيتون وسعف النخيل.",
    },
    feature: {
      en: "A tasting menu you scroll at each course's heat, then a reservation where you pick your seat at the counter",
      fr: "Un menu dégustation qui défile à la chaleur de chaque plat, puis une réservation où l'on choisit sa place au comptoir",
      ar: "قائمة تذوّق تتنقّل فيها بالتمرير على حرارة كل طبق، ثم حجز تختار فيه مقعدك على الكاونتر",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261126_145705_4cca2547-5048-49bb-bbb3-a648b2f5a4e3_min.webp",
    focus: "50% 60%",
  },
  {
    slug: "zill",
    name: "ZILL",
    category: "architecture",
    line: {
      en: "An architecture and interiors studio for hot climates: courtyards, thick earth walls and wind towers.",
      fr: "Un studio d'architecture et d'intérieurs pour les climats chauds : patios, murs de terre épais et tours à vent.",
      ar: "استوديو للعمارة والتصميم الداخلي في المناخات الحارة: أفنية وجدران سميكة من التراب وأبراج رياح.",
    },
    feature: {
      en: "A courtyard house that puts itself together as you scroll, and a sun study that measures its shade hour by hour",
      fr: "Une maison à patio qui se monte au fil du défilement, et une étude solaire qui mesure son ombre heure par heure",
      ar: "بيت بفناء يتركّب كلما مرّرت، ودراسة شمس تقيس ظلّه ساعة بساعة",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261126_153253_673f7f5e-f3ca-47b3-ab4b-ab8b209aa248_min.webp",
    focus: "60% 55%",
  },
  {
    slug: "oriel-88",
    name: "ORIEL 88",
    category: "real-estate",
    line: {
      en: "Eighty-eight floors of residences in a bronze-finned tower on the Dubai Water Canal.",
      fr: "Quatre-vingt-huit étages de résidences dans une tour aux ailettes de bronze, sur le Dubai Water Canal.",
      ar: "ثمانية وثمانون طابقاً من المساكن في برج بزعانف برونزية على قناة دبي المائية.",
    },
    feature: {
      en: "Pick a floor on the tower's elevation to see its homes, prices and the view from that height",
      fr: "Choisissez un étage sur la façade de la tour pour voir ses logements, leurs prix et la vue depuis cette hauteur",
      ar: "اختر طابقاً على واجهة البرج لترى منازله وأسعارها والمنظر من ذلك الارتفاع",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261126_160324_6edfd8c4-6034-4e45-8a9e-9d185965814f_min.webp",
    focus: "50% 50%",
  },
  {
    slug: "khayyal",
    name: "KHAYYAL",
    category: "automotive",
    line: {
      en: "A Gulf grand-tourer marque: one long, low coupé built by hand, ninety-nine a year.",
      fr: "Une marque de grand tourisme du Golfe : un seul coupé long et bas, fait main, quatre-vingt-dix-neuf par an.",
      ar: "علامة سيارات جي تي خليجية: كوبيه واحدة طويلة ومنخفضة تُصنع يدوياً، تسع وتسعون في السنة.",
    },
    feature: {
      en: "Move the studio light along the car, build yours with a live price, then book a test drive",
      fr: "Déplacez la lumière du studio le long de la voiture, configurez la vôtre avec le prix en direct, puis réservez un essai",
      ar: "حرّك ضوء الاستوديو على السيارة، وصمّم سيارتك بسعر مباشر، ثم احجز تجربة قيادة",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261126_162629_d523d832-6dcf-4cf8-bdbe-d78602c53839_min.webp",
    focus: "50% 55%",
  },
  {
    slug: "muskana",
    name: "MUSKANA",
    category: "ecommerce",
    line: {
      en: "An oud house in Dubai: oils, attars and bakhoor, made to be worn one over the other.",
      fr: "Une maison de oud à Dubaï : huiles, attars et bakhoor, faits pour se porter les uns sur les autres.",
      ar: "دار عود في دبي: دهون وعطور زيتية وبخور، صُنعت لتُلبس الواحدة فوق الأخرى.",
    },
    feature: {
      en: "Build a layered scent in a bottle that fills as you choose, then shop with a working bag",
      fr: "Composez un parfum en couches dans un flacon qui se remplit à chaque choix, puis faites vos achats avec un panier qui fonctionne",
      ar: "اصنع عطراً من طبقات في زجاجة تمتلئ مع كل اختيار، ثم تسوّق بحقيبة تعمل",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261126_165152_2e7cf649-5da6-451b-b851-548c08ff1074_min.webp",
    focus: "50% 50%",
  },
  {
    slug: "mabsam",
    name: "MABSAM",
    category: "healthcare",
    line: {
      en: "A small dental clinic in Jumeirah: four rooms, olive trees at every window, and time.",
      fr: "Une petite clinique dentaire à Jumeirah : quatre salles, des oliviers à chaque fenêtre, et du temps.",
      ar: "عيادة أسنان صغيرة في جميرا: أربع غرف، وأشجار زيتون عند كل نافذة، ووقت كافٍ.",
    },
    feature: {
      en: "A calm treatment finder that also asks how you feel about dentists, then a first-visit booking",
      fr: "Un outil apaisant pour trouver un soin, qui demande aussi ce que vous ressentez chez le dentiste, puis la réservation d'un premier rendez-vous",
      ar: "أداة هادئة لاختيار العلاج تسألك أيضاً عن شعورك تجاه طبيب الأسنان، ثم حجز زيارة أولى",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261126_172908_062cde89-7357-495e-aca2-fe370a4ae34e_min.webp",
    focus: "50% 50%",
  },
  {
    slug: "shoreline-9",
    name: "SHORELINE NO. 9",
    category: "real-estate",
    line: {
      en: "One beachfront house for sale on Palm Jumeirah: forty-six metres of private beach and seven bedrooms.",
      fr: "Une seule maison en front de mer à vendre sur Palm Jumeirah : quarante-six mètres de plage privée et sept chambres.",
      ar: "منزل واحد على الشاطئ للبيع في نخلة جميرا: ستة وأربعون متراً من الشاطئ الخاص وسبع غرف نوم.",
    },
    feature: {
      en: "Walk the plan room by room across three levels, pan the terrace view, then request a private viewing",
      fr: "Parcourez le plan pièce par pièce sur trois niveaux, faites défiler la vue de la terrasse, puis demandez une visite privée",
      ar: "تجوّل في المخطط غرفة غرفة على ثلاثة مستويات، ومرّر منظر الشرفة، ثم اطلب معاينة خاصة",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261126_191823_ae8207fa-3da4-48cf-bea6-8f8315c0a940_min.webp",
    focus: "50% 55%",
  },
  {
    slug: "thahab",
    name: "THAHAB",
    category: "hotels",
    line: {
      en: "Twelve canvas tents on a dune ridge in the Empty Quarter, and nights dark enough for the Milky Way.",
      fr: "Douze tentes de toile sur une crête de dunes dans le Quart Vide, et des nuits assez noires pour la Voie lactée.",
      ar: "اثنتا عشرة خيمة على قمة كثيب في الربع الخالي، وليالٍ مظلمة بما يكفي لرؤية درب التبانة.",
    },
    feature: {
      en: "Plan your nights by the real phase of the moon, and follow a day in the dunes from first light",
      fr: "Choisissez vos nuits selon la vraie phase de la lune, et suivez une journée dans les dunes dès l'aube",
      ar: "اختر لياليك حسب طور القمر الحقيقي، وتابع يوماً في الكثبان من أول الضوء",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261126_204232_82f576cb-b046-4bca-a3d7-7031f74a1ee2_min.webp",
    focus: "50% 60%",
  },
  {
    slug: "albora",
    name: "ALBORA Residences",
    category: "real-estate",
    line: {
      en: "Twenty-nine white homes in a gated village above Tamuda Bay, on Morocco's Mediterranean coast.",
      fr: "Vingt-neuf maisons blanches dans un village fermé au-dessus de la baie de Tamuda, sur la côte méditerranéenne du Maroc.",
      ar: "تسعة وعشرون منزلاً أبيض في قرية مسوّرة فوق خليج تمودة، على ساحل المغرب المتوسطي.",
    },
    feature: {
      en: "Scroll the coast as it draws itself, choose a home on the hill plan, then book a call for a chosen day and time",
      fr: "Faites défiler la côte qui se dessine, choisissez une maison sur le plan de la colline, puis réservez un appel à la date et l'heure choisies",
      ar: "مرّر الساحل وهو يرسم نفسه، واختر منزلاً على مخطط التلة، ثم احجز مكالمة في اليوم والوقت الذي تختاره",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_072712_085b6447-f8fd-4b1c-99dc-40cabde678d9_min.webp",
    focus: "50% 55%",
  },
  {
    slug: "kai-8",
    name: "KAI 8",
    category: "restaurants",
    line: {
      en: "An eight-seat omakase counter in a side lane of DIFC, two sittings a night.",
      fr: "Un comptoir omakase de huit places dans une ruelle du DIFC, deux services par soir.",
      ar: "كاونتر أوماكاسي من ثمانية مقاعد في زقاق جانبي في مركز دبي المالي العالمي، بجلستين كل ليلة.",
    },
    feature: {
      en: "Watch the sequence arrive course by course as you scroll, then choose your own seat on a plan of the counter",
      fr: "Regardez les plats arriver un à un au fil du défilement, puis choisissez votre place sur le plan du comptoir",
      ar: "شاهد الأطباق تصل طبقاً بعد طبق مع التمرير، ثم اختر مقعدك على مخطط الكاونتر",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_100649_149a1211-b56a-45c7-81fe-e097f7d2b011_min.webp",
    focus: "40% 55%",
  },
  {
    slug: "the-tide-table",
    name: "The Tide Table",
    category: "restaurants",
    line: {
      en: "A seafood restaurant at the end of a pier in Umm Suqeim fishing harbour.",
      fr: "Un restaurant de fruits de mer au bout d'une jetée, dans le port de pêche d'Umm Suqeim.",
      ar: "مطعم مأكولات بحرية في نهاية رصيف في ميناء الصيد بأم سقيم.",
    },
    feature: {
      en: "Reserve a whole fish from the day's catch, then book a table timed to the real sunset in Dubai",
      fr: "Réservez un poisson entier de la pêche du jour, puis une table calée sur le vrai coucher du soleil à Dubaï",
      ar: "احجز سمكة كاملة من صيد اليوم، ثم احجز طاولة على موعد الغروب الحقيقي في دبي",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261129_175650_15e55e59-2f1c-4ef9-83f2-6746e89100d5_min.webp",
    focus: "50% 60%",
  },
  {
    slug: "cloudline",
    name: "CLOUDLINE",
    category: "real-estate",
    line: {
      en: "Five villas of basalt and glass on a ridge of Jebel Jais, above the clouds.",
      fr: "Cinq villas de basalte et de verre sur une crête du Jebel Jais, au-dessus des nuages.",
      ar: "خمس فلل من البازلت والزجاج على قمة جبل جيس، فوق السحاب.",
    },
    feature: {
      en: "Pick a plot on the ridge photograph, open each room on the two-level plan, and read the altimeter as you scroll down",
      fr: "Choisissez une parcelle sur la photo de la crête, ouvrez chaque pièce sur le plan à deux niveaux, et suivez l'altimètre en défilant",
      ar: "اختر قطعة على صورة القمة، وافتح كل غرفة على مخطط الطابقين، وتابع مقياس الارتفاع أثناء التمرير",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261129_143934_8767b6ed-6dee-4cde-914f-280923c435ec_min.webp",
    focus: "50% 50%",
  },
  {
    slug: "mews-22",
    name: "Mews 22",
    category: "real-estate",
    line: {
      en: "One cream mews house for sale on a cobbled lane in Mayfair, London.",
      fr: "Une maison de mews crème à vendre dans une ruelle pavée de Mayfair, à Londres.",
      ar: "منزل ميوز كريمي للبيع في زقاق مرصوف في مايفير، لندن.",
    },
    feature: {
      en: "Open each room from a drawing of the front of the house, then test an offer on a real stamp duty calculator",
      fr: "Ouvrez chaque pièce depuis un dessin de la façade, puis testez une offre avec un vrai calcul des droits de mutation",
      ar: "افتح كل غرفة من رسم واجهة المنزل، ثم جرّب عرضاً على حاسبة حقيقية لضريبة الدمغة",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261129_151832_ceeec9db-15b3-4806-8c45-4ac5285a6089_min.webp",
    focus: "50% 50%",
  },
  {
    slug: "house-of-sadu",
    name: "House of Sadu",
    category: "ecommerce",
    line: {
      en: "A modern abaya house: every abaya edged with a band of hand-woven Sadu.",
      fr: "Une maison d'abayas moderne : chaque abaya bordée d'une bande de Sadu tissée à la main.",
      ar: "دار عبايات عصرية: كل عباية مزيّنة بشريط من السدو المنسوج يدوياً.",
    },
    feature: {
      en: "Choose a fit and a length, fill the bag, apply an offer and pick delivery, then find your length with the size guide",
      fr: "Choisissez une taille et une longueur, remplissez le panier, appliquez une offre et la livraison, puis trouvez votre longueur",
      ar: "اختر المقاس والطول، واملأ الحقيبة، وطبّق العرض واختر التوصيل، ثم اعرف طولك من دليل المقاسات",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_001548_c6f2078f-2200-487f-a494-522cd21b6f98_min.webp",
    focus: "55% 45%",
  },
  {
    slug: "luma-gold",
    name: "LUMA GOLD",
    category: "ecommerce",
    line: {
      en: "Fine jewellery in 22k gold and Gulf pearls, priced by weight like the gold souk.",
      fr: "Bijoux en or 22 carats et perles du Golfe, vendus au poids comme au souk de l'or.",
      ar: "مجوهرات راقية من الذهب عيار 22 ولؤلؤ الخليج، تُسعَّر بالوزن كما في سوق الذهب.",
    },
    feature: {
      en: "Build a ring that is drawn and priced as you choose its form, gold, stone, size and engraving",
      fr: "Composez une bague dessinée et chiffrée à mesure que vous choisissez forme, or, pierre, taille et gravure",
      ar: "صمّم خاتماً يُرسم ويُسعَّر وأنت تختار شكله وذهبه وحجره ومقاسه ونقشه",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261129_171621_d7c0851a-82a4-4c95-bf98-6b7d94b9012a_min.webp",
    focus: "55% 55%",
  },
  {
    slug: "mirage-optics",
    name: "MIRAGE OPTICS",
    category: "ecommerce",
    line: {
      en: "Sunglasses in tortoiseshell and gold, made by hand for desert light.",
      fr: "Lunettes de soleil en écaille et or, faites main pour la lumière du désert.",
      ar: "نظارات شمسية من صدف السلحفاة والذهب، مصنوعة يدوياً لضوء الصحراء.",
    },
    feature: {
      en: "Try four lens tints on the model in the hero, then scroll into her lens; build your own pair in the lens studio",
      fr: "Essayez quatre teintes de verres sur le mannequin, puis plongez dans son verre ; composez votre paire dans l'atelier des verres",
      ar: "جرّب أربعة ألوان للعدسات على العارضة، ثم انزل داخل عدستها؛ وصمّم نظارتك في استوديو العدسات",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261129_170735_b28313ac-3f16-4183-9001-b5a8a65a9b6e_min.webp",
    focus: "45% 30%",
  },
  {
    slug: "salon-hala",
    name: "SALON HALA",
    category: "beauty",
    line: {
      en: "A five-chair hair salon in Jumeirah, booked an hour at a time.",
      fr: "Un salon de coiffure de cinq fauteuils à Jumeirah, réservé une heure à la fois.",
      ar: "صالون شعر من خمسة كراسٍ في جميرا، يُحجز ساعةً كاملة في كل مرة.",
    },
    feature: {
      en: "Book by service, hair length and stylist, see the free times in that diary, and set products aside to collect",
      fr: "Réservez par prestation, longueur et coiffeuse, voyez les créneaux libres et mettez des produits de côté",
      ar: "احجز حسب الخدمة وطول الشعر والمصففة، وشاهد الأوقات المتاحة، واحجز منتجات لتستلمها",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261129_193442_1b07420d-05b7-4b4b-9eff-e4fba871e51f_min.webp",
    focus: "50% 35%",
  },
  {
    slug: "sahra-stables",
    name: "SAHRA STABLES ESTATE",
    category: "real-estate",
    line: {
      en: "A private equestrian estate where the paddocks meet the dunes, offered for sale.",
      fr: "Un domaine équestre privé où les paddocks rejoignent les dunes, à vendre.",
      ar: "عزبة خيول خاصة حيث تلتقي المراعي بالكثبان، معروضة للبيع.",
    },
    feature: {
      en: "Explore the estate from the air, open the rooms on the house plan, then plan a visit with a ride on the dunes",
      fr: "Explorez le domaine vu du ciel, ouvrez les pièces du plan, puis organisez une visite à cheval dans les dunes",
      ar: "استكشف العزبة من الجو، وافتح الغرف على مخطط المنزل، ثم خطط لزيارة مع ركوب الخيل في الكثبان",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_181534_3f8d98a8-5b05-4a13-a9ba-c14d7956a74c_min.webp",
    focus: "50% 60%",
  },
  {
    slug: "seven-knots",
    name: "SEVEN KNOTS",
    category: "travel",
    line: {
      en: "Day and overnight yacht charters in the islands off Abu Dhabi.",
      fr: "Location de yachts à la journée ou pour la nuit, dans les îles au large d'Abou Dhabi.",
      ar: "رحلات يخوت ليوم أو لليلة بين الجزر قبالة أبوظبي.",
    },
    feature: {
      en: "Tap stops on a sea chart and the planner works out distance, time at seven knots and a quote with fuel, extras and VAT",
      fr: "Touchez les escales sur une carte marine : distance, durée à sept nœuds et devis avec carburant, options et TVA",
      ar: "اختر محطات على خريطة بحرية فيحسب المخطط المسافة والوقت بسرعة سبع عقد وعرض سعر يشمل الوقود والإضافات والضريبة",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261130_002146_e0eeaa81-ae8d-44eb-a708-96c340a1180d_min.webp",
    focus: "60% 60%",
  },
  {
    slug: "terrazzo-teak",
    name: "TERRAZZO & TEAK",
    category: "architecture",
    line: {
      en: "An interior design studio in Al Quoz, working in terrazzo, teak and the colours of the coast.",
      fr: "Un studio d'architecture intérieure à Al Quoz, en terrazzo, teck et couleurs de la côte.",
      ar: "استوديو تصميم داخلي في القوز، يعمل بالتيرازو وخشب الساج وألوان الساحل.",
    },
    feature: {
      en: "A three-question style quiz composes a material board and palette, then a budget estimate carries into the enquiry",
      fr: "Un quiz de style en trois questions compose une planche de matières, puis une estimation de budget rejoint la demande",
      ar: "اختبار أسلوب من ثلاثة أسئلة يركّب لوحة خامات وألوان، ثم ينتقل تقدير الميزانية إلى طلب المشروع",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_005717_9447f5ee-aa30-48c0-87a1-ed24d702f45b_min.webp",
    focus: "50% 55%",
  },
  {
    slug: "align",
    name: "ALIGN",
    category: "healthcare",
    line: {
      en: "Physiotherapy and sports rehab in a converted warehouse in Al Quoz.",
      fr: "Kinésithérapie et rééducation sportive dans un entrepôt rénové d'Al Quoz.",
      ar: "علاج طبيعي وإعادة تأهيل رياضي في مستودع مُحوَّل في القوز.",
    },
    feature: {
      en: "Tap where it hurts on a body map; it suggests the first appointment and physio, lists when to see a doctor first, and shows free times",
      fr: "Touchez la zone douloureuse : la première séance et le kiné suggérés, quand voir un médecin d'abord, et les créneaux libres",
      ar: "اضغط على موضع الألم في خريطة الجسم فتقترح الموعد الأول والمعالج، وتوضح متى تزور الطبيب أولاً، وتعرض الأوقات المتاحة",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_014246_15d174ca-6533-43ad-a734-d4ac08f53733_min.webp",
    focus: "50% 55%",
  },
  {
    slug: "lantern-capital",
    name: "LANTERN CAPITAL",
    category: "professional",
    line: {
      en: "A family office in the DIFC for families whose wealth crosses borders.",
      fr: "Un family office au DIFC pour les familles dont le patrimoine traverse les frontières.",
      ar: "مكتب عائلي في مركز دبي المالي العالمي للعائلات التي تمتد ثرواتها عبر الحدود.",
    },
    feature: {
      en: "A five-question risk profile lights a lantern as you answer and shows an illustrative allocation that carries into the meeting request",
      fr: "Un profil de risque en cinq questions allume une lanterne et montre une allocation indicative reprise dans la demande de rendez-vous",
      ar: "ملف للمخاطر من خمسة أسئلة يضيء فانوساً مع كل إجابة ويعرض توزيعاً توضيحياً ينتقل إلى طلب الاجتماع",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261129_160802_0481758e-1b54-4e02-87ce-9978bd721697_min.webp",
    focus: "50% 45%",
  },
{
    slug: "nomad",
    name: "NOMAD",
    category: "ecommerce",
    line: {
      en: "A performance-luxury clothing label from the desert, with a full online store.",
      fr: "Une marque de vêtements performance et luxe née du désert, avec une boutique en ligne complète.",
      ar: "علامة ملابس فاخرة للأداء مستوحاة من الصحراء، مع متجر إلكتروني كامل.",
    },
    feature: {
      en: "A scroll-driven WebGL film opens the site: NOMAD rises behind the dunes like the sun, then the shop, bag, wishlist and checkout all work in the browser",
      fr: "Un film WebGL piloté par le défilement ouvre le site : NOMAD se lève derrière les dunes comme le soleil, puis boutique, panier, favoris et paiement fonctionnent dans le navigateur",
      ar: "فيلم WebGL يتحرك مع التمرير يفتتح الموقع: تشرق NOMAD خلف الكثبان كالشمس، ثم يعمل المتجر والسلة والمفضلة والدفع في المتصفح",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261211_225824_ec7d2120-f7bd-47d6-b639-dc995fbd9fc3_min.webp",
    focus: "50% 40%",
  },
];
