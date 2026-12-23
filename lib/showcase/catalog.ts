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
      en: "Fly through the front door and from room to room, then open the house book and change floors with its 1920s lift dial",
      fr: "Passez la porte d'entrée et volez de pièce en pièce, puis ouvrez le livre de la maison et changez d'étage avec son cadran d'ascenseur des années 1920",
      ar: "حلّق عبر الباب الأمامي من غرفة إلى أخرى، ثم افتح كتاب البيت وتنقّل بين الطوابق بمؤشر مصعد من عشرينيات القرن الماضي",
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
      en: "Fly from the sky to the front door, then choose a villa whose floors lift apart and a plot on the crescent",
      fr: "Volez du ciel jusqu'à la porte, puis choisissez une villa dont les étages se soulèvent et une parcelle sur le croissant",
      ar: "حلّق من السماء إلى الباب، ثم اختر فيلا ترتفع طوابقها وتنفصل، وقطعة أرض على الهلال",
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
      en: "Scroll a tasting menu at each course's heat, then seat your guests round the fire for a private evening",
      fr: "Faites défiler un menu à la chaleur de chaque plat, puis placez vos invités autour du feu pour une soirée privée",
      ar: "مرّر قائمة التذوق بحرارة كل طبق، ثم وزّع ضيوفك حول النار لأمسية خاصة",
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
      en: "Every building is cut in half: drag the day along and the real sun, the air and the heat move through it",
      fr: "Chaque bâtiment est coupé en deux : faites avancer la journée, et le vrai soleil, l'air et la chaleur le traversent",
      ar: "كل مبنى مقطوع إلى نصفين: حرّك اليوم فتتحرك الشمس الحقيقية والهواء والحرارة داخله",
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
      en: "Ride the lift past eighty-eight floors, then tap any home on the floor plan for its rooms, price and buying costs",
      fr: "Montez les quatre-vingt-huit étages en ascenseur, puis touchez un appartement pour ses pièces, son prix et les frais d'achat",
      ar: "اصعد ثمانية وثمانين طابقاً بالمصعد، ثم المس أي منزل لترى غرفه وسعره وتكاليف شرائه",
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
      en: "Read the specification on a night drive, as road signs in the headlights, then check that the car fits your garage",
      fr: "Lisez la fiche technique de nuit, en panneaux routiers dans les phares, puis vérifiez que la voiture tient dans votre garage",
      ar: "اقرأ المواصفات في رحلة ليلية كلافتات طرق تحت الأضواء، ثم تأكد أن السيارة تتسع في مرآبك",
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
      en: "Follow a scent hour by hour on its own page, layer it with another, then build your own bottle",
      fr: "Suivez un parfum heure par heure sur sa page, superposez-le à un autre, puis composez votre flacon",
      ar: "تتبّع العطر ساعة بساعة في صفحته، وامزجه مع آخر، ثم ركّب زجاجتك",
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
      en: "Play a dental visit minute by minute and hear the room before you go; raise your hand and everything stops",
      fr: "Vivez une visite chez le dentiste minute par minute et écoutez la salle avant d'y aller ; levez la main et tout s'arrête",
      ar: "عش زيارة طبيب الأسنان دقيقة بدقيقة واسمع الغرفة قبل أن تأتي، وارفع يدك فيتوقف كل شيء",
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
      en: "Walk from the gate to the sea through a house cut open from side to side, then request a private viewing",
      fr: "Marchez du portail à la mer à travers une maison ouverte en coupe, puis demandez une visite privée",
      ar: "امشِ من البوابة إلى البحر عبر بيت مفتوح في مقطع كامل، ثم اطلب معاينة خاصة",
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
      en: "Bring the evening down over a tent until the stars come out, and plan your nights by the real moon",
      fr: "Faites tomber le soir sur une tente jusqu'aux étoiles, et choisissez vos nuits selon la vraie lune",
      ar: "أنزل المساء على الخيمة حتى تظهر النجوم، وخطّط لياليك وفق القمر الحقيقي",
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
      en: "Knock at twenty-nine blue doors: each home opens on its own plan, its place on the hill and its view",
      fr: "Frappez à vingt-neuf portes bleues : chaque maison s'ouvre sur son plan, sa place sur la colline et sa vue",
      ar: "اطرق تسعة وعشرين باباً أزرق: ينفتح كل بيت على مخططه وموقعه على التلة وإطلالته",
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
      en: "Turn the wooden plaques month by month to see what the sea gives, then choose your seat at the counter",
      fr: "Retournez les plaques de bois mois par mois pour voir ce que donne la mer, puis choisissez votre place au comptoir",
      ar: "اقلب الألواح الخشبية شهراً بعد شهر لترى ما يجود به البحر، ثم اختر مقعدك عند الكاونتر",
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
      en: "Lay the table dish by dish from the full menu, then book it for the real sunset in Dubai",
      fr: "Dressez la table plat par plat avec la carte complète, puis réservez-la pour le vrai coucher du soleil à Dubaï",
      ar: "افرش المائدة طبقاً بعد طبق من القائمة الكاملة، ثم احجزها على موعد الغروب الحقيقي في دبي",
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
      en: "Move the sun over the ridge and watch each villa's real shadow, then book a viewing of that plot",
      fr: "Déplacez le soleil au-dessus de la crête et observez l'ombre réelle de chaque villa, puis réservez une visite",
      ar: "حرّك الشمس فوق الحافة وشاهد ظل كل فيلا الحقيقي، ثم احجز معاينة لتلك القطعة",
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
      en: "Unfold the estate agent's card in three dimensions, switch between metres and feet, and print it",
      fr: "Dépliez la fiche de l'agent en trois dimensions, passez des mètres aux pieds, et imprimez-la",
      ar: "افتح بطاقة الوسيط العقاري بثلاثة أبعاد، وبدّل بين المتر والقدم، ثم اطبعها",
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
      en: "Slide the length until it is yours on each garment's page, then fill the bag and go through checkout",
      fr: "Réglez la longueur jusqu'à la vôtre sur la page de chaque pièce, puis remplissez le panier et passez commande",
      ar: "حرّك الطول حتى يناسبك في صفحة كل قطعة، ثم املأ الحقيبة وأتمّ الطلب",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261127_001548_c6f2078f-2200-487f-a494-522cd21b6f98_min.webp",
    focus: "55% 45%",
  },
  {
    slug: "ophrys",
    name: "Ophrys",
    category: "ecommerce",
    line: {
      en: "A couture house named after the orchid that dresses as a bee, with twenty-seven gowns drawn from nature.",
      fr: "Une maison de couture qui porte le nom de l'orchidée déguisée en abeille, et vingt-sept robes nées de la nature.",
      ar: "دار أزياء راقية تحمل اسم الأوركيد التي تتنكّر في هيئة نحلة، وسبعة وعشرون فستاناً مستوحى من الطبيعة.",
    },
    feature: {
      en: "Filter the gowns by colour, shape or the creature behind them, look into the cloth up close, then order one to your own measurements",
      fr: "Filtrez les robes par couleur, par forme ou par espèce, regardez l'étoffe de tout près, puis commandez-en une à vos mesures",
      ar: "صفِّ الفساتين حسب اللون أو القَصّة أو الكائن الذي ألهمها، وتأمّل القماش عن قرب، ثم اطلب فستاناً على مقاسك",
    },
    image: "/showcase/ophrys/stage/still-wide.webp",
    focus: "50% 50%",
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
      en: "Weigh each piece on a balance that shows what you pay for, then engrave it and add it to the bag",
      fr: "Pesez chaque bijou sur une balance qui montre ce que vous payez, puis gravez-le et ajoutez-le au panier",
      ar: "زِن كل قطعة على ميزان يُريك ما تدفع ثمنه، ثم انقش عليها وأضفها إلى الحقيبة",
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
      en: "Look through each lens at the desert, the sea and the city before you choose the tint",
      fr: "Regardez le désert, la mer et la ville à travers chaque verre avant de choisir la teinte",
      ar: "انظر عبر كل عدسة إلى الصحراء والبحر والمدينة قبل أن تختار اللون",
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
      en: "Cut, dry, paint and braid a head of hair drawn strand by strand, then book that look with a stylist",
      fr: "Coupez, séchez, colorez et tressez une chevelure dessinée mèche par mèche, puis réservez ce style",
      ar: "قصّ وجفّف ولوّن وجدّل شعراً مرسوماً خصلة خصلة، ثم احجز الإطلالة مع مصففة",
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
      en: "Put your own horses in the twelve boxes and see a day's hay, water and work, then plan a visit",
      fr: "Installez vos chevaux dans les douze boxes et voyez une journée de foin, d'eau et de travail, puis planifiez une visite",
      ar: "ضع خيولك في الاثني عشر مربطاً وشاهد علف اليوم وماءه وعمله، ثم خطّط لزيارة",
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
      en: "Take the yacht Lulu from afternoon into night at the real hour of sunset, then plan a charter on a sea chart",
      fr: "Emmenez le yacht Lulu de l'après-midi à la nuit à la vraie heure du coucher du soleil, puis planifiez votre croisière",
      ar: "انتقل بيخت لولو من العصر إلى الليل على موعد الغروب الحقيقي، ثم خطّط رحلتك على خريطة بحرية",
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
      en: "Grind and polish a fresh terrazzo floor by hand, change the mix, and start a project with it",
      fr: "Poncez et polissez un sol en terrazzo à la main, changez le mélange, et lancez un projet avec",
      ar: "اطحن أرضية تيرازو جديدة ولمّعها بيدك، وغيّر الخلطة، وابدأ بها مشروعاً",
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
      en: "Bend the joint on a physio's protractor to where yours stops, and take the angle to your first visit",
      fr: "Pliez l'articulation sur un rapporteur de kiné jusqu'où va la vôtre, et emportez l'angle à votre première visite",
      ar: "اثنِ المفصل على منقلة أخصائي العلاج الطبيعي حتى حيث يتوقف مفصلك، وخذ الزاوية إلى زيارتك الأولى",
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
      en: "Carry a lantern over a dark desk and read a family's charter, plan and papers by its light",
      fr: "Promenez une lanterne au-dessus d'un bureau sombre et lisez à sa lumière la charte, le plan et les papiers d'une famille",
      ar: "احمل فانوساً فوق مكتب مظلم واقرأ على ضوئه ميثاق العائلة وخطتها وأوراقها",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261129_160802_0481758e-1b54-4e02-87ce-9978bd721697_min.webp",
    focus: "50% 45%",
  },
{
    slug: "nomad",
    name: "NOMAD",
    category: "ecommerce",
    line: {
      en: "Outdoor fashion from the desert: twenty-six pieces for one whole day, in a complete online store.",
      fr: "Une mode outdoor née du désert : vingt-six pièces pour une journée entière, dans une boutique en ligne complète.",
      ar: "أزياء للهواء الطلق من قلب الصحراء: ست وعشرون قطعة ليوم كامل، في متجر إلكتروني متكامل.",
    },
    feature: {
      en: "Scroll and a whole day passes: the sun inside the O goes into eclipse, a caravan walks on, and the camera flies through the letter into the night",
      fr: "Faites défiler et une journée entière passe : le soleil dans le O s'éclipse, une caravane avance et la caméra traverse la lettre vers la nuit",
      ar: "مرّر فيمضي يوم كامل: تنكسف الشمس داخل حرف O، وتمضي القافلة، ثم تعبر الكاميرا الحرف إلى الليل",
    },
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3MQDgHvQJDdXT6IO2Dd583p7SEq/hf_20261223_000005_3a6d3ff7-5fd8-4018-96ee-cd1b023344e9_min.webp",
    focus: "56% 72%",
  },
  {
    slug: "vivagno",
    name: "Vivagno",
    category: "ecommerce",
    line: {
      en: "Quiet luxury for men: forty-one pieces in wool, linen, cashmere and suede, in the colours of the land.",
      fr: "Un luxe discret pour hommes : quarante et une pièces en laine, lin, cachemire et daim, aux couleurs de la terre.",
      ar: "فخامة هادئة للرجال: إحدى وأربعون قطعة من الصوف والكتان والكشمير والشمواه، بألوان الأرض.",
    },
    feature: {
      en: "Pull the thread between a landscape and the outfit drawn from it, turn a piece from flat to worn, then fill the bag and go through checkout",
      fr: "Déplacez le fil entre un paysage et la tenue qui en est née, voyez chaque pièce à plat puis portée, remplissez le panier et passez commande",
      ar: "اسحب الخيط بين منظر طبيعي والإطلالة المستوحاة منه، وشاهد القطعة مفردة ثم ملبوسة، ثم املأ الحقيبة وأتمّ الطلب",
    },
    image: "/showcase/vivagno/images/editorial/day-shore-1800.webp",
    focus: "80% 50%",
  },
];
