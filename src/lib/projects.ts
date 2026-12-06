export type Category = "residential" | "commercial" | "hospitality"
type L = { en: string; ar: string }

export interface Swatch {
  name: L
  hex: string
  note: L
}

export interface Project {
  slug: string
  title: L
  category: Category
  location: L
  sizeM2: number
  year: number
  scope: L
  summary: L
  brief: L
  approach: L
  hero: string
  images: { src: string; alt: L }[]
  beforeAfter?: { before: string; after: string }
  palette: Swatch[]
}

const sw = (en: string, ar: string, hex: string, noteEn: string, noteAr: string): Swatch => ({ name: { en, ar }, hex, note: { en: noteEn, ar: noteAr } })

export const projects: Project[] = [
  {
    slug: "palm-jumeirah-villa",
    title: { en: "Palm Jumeirah Villa", ar: "فيلا نخلة جميرا" },
    category: "residential",
    location: { en: "Palm Jumeirah, Dubai", ar: "نخلة جميرا، دبي" },
    sizeM2: 640,
    year: 2025,
    scope: { en: "Interior architecture, furniture, lighting", ar: "عمارة داخلية، أثاث، إضاءة" },
    summary: { en: "A family villa reworked around one long, filtered view of the sea.", ar: "فيلا عائلية أُعيد تصميمها حول إطلالة واحدة طويلة ومُصفّاة على البحر." },
    brief: {
      en: "A family of five wanted the ground floor to stop feeling like a showroom. The rooms faced the water but the glare kept every blind closed until sunset, so the view everyone paid for was rarely seen.",
      ar: "أرادت عائلة من خمسة أفراد ألّا يبدو الطابق الأرضي كصالة عرض. كانت الغرف تطل على الماء، لكن الوهج أبقى الستائر مغلقة حتى الغروب، فنادرًا ما رأت العائلة الإطلالة التي دفعت ثمنها.",
    },
    approach: {
      en: "We set the living spaces a metre back behind a deep limewashed reveal, added sheer linen on motorised tracks and chose matte, warm materials that soften reflected light. The sofa wraps the room so the view, not the television, is the focal point.",
      ar: "أرجعنا مساحات المعيشة مترًا إلى الخلف خلف إطار عميق مطليّ بالجير، وأضفنا ستائر كتان خفيفة على مسارات آلية، واخترنا خامات دافئة غير لامعة تخفّف الضوء المنعكس. يلتفّ الكنب حول الغرفة لتكون الإطلالة، لا التلفاز، محور المكان.",
    },
    hero: "/images/palm-living.jpg",
    images: [
      { src: "/images/palm-living.jpg", alt: { en: "Living room with a wraparound sofa and warm lighting", ar: "غرفة معيشة بكنب ملتف وإضاءة دافئة" } },
      { src: "/images/palm-lounge.jpg", alt: { en: "Lounge corner with a beige sofa and woven rug", ar: "زاوية جلوس بكنب بيج وسجادة منسوجة" } },
      { src: "/images/palm-kitchen.jpg", alt: { en: "Kitchen with dark timber cabinetry and a pale island", ar: "مطبخ بخزائن خشبية داكنة وجزيرة فاتحة" } },
      { src: "/images/palm-marble.jpg", alt: { en: "Marble kitchen with integrated lighting", ar: "مطبخ رخامي بإضاءة مدمجة" } },
      { src: "/images/palm-bedroom.jpg", alt: { en: "Bedroom with an upholstered headboard and soft wall lights", ar: "غرفة نوم بلوح رأس منجّد وإضاءة جدارية ناعمة" } },
    ],
    beforeAfter: { before: "/images/palm-living-sketch.jpg", after: "/images/palm-living.jpg" },
    palette: [
      sw("Travertine", "ترافرتين", "#d9c8ad", "Honed, unfilled", "مصقول غير معبّأ"),
      sw("Limewash", "طلاء جيري", "#e8dfd1", "Hand-applied, two coats", "يدوي، طبقتان"),
      sw("Smoked oak", "بلوط مُدخّن", "#6b4f37", "Oiled, wide plank", "مزيّت، ألواح عريضة"),
      sw("Bouclé", "بوكليه", "#efe9df", "Performance wool blend", "مزيج صوف عالي التحمل"),
      sw("Brushed brass", "نحاس مصقول", "#b08d57", "Unlacquered, ages in", "غير مطليّ، يتعتّق مع الوقت"),
    ],
  },
  {
    slug: "marylebone-townhouse",
    title: { en: "Marylebone Townhouse", ar: "منزل ماريلبون" },
    category: "residential",
    location: { en: "Marylebone, London", ar: "ماريلبون، لندن" },
    sizeM2: 310,
    year: 2024,
    scope: { en: "Full renovation, joinery, styling", ar: "تجديد كامل، نجارة، تنسيق" },
    summary: { en: "A narrow Georgian house opened up to catch every hour of northern light.", ar: "منزل جورجي ضيق فُتح ليلتقط كل ساعة من ضوء الشمال." },
    brief: {
      en: "Five storeys, one room deep, and north-facing at the back. The owners loved the proportions but the house felt dim from October to March.",
      ar: "خمسة طوابق بعمق غرفة واحدة، والواجهة الخلفية نحو الشمال. أحبّ المالكان النِّسب لكن المنزل بدا معتمًا من أكتوبر حتى مارس.",
    },
    approach: {
      en: "Pale oak floors run through every level, walls are a warm white with a touch of ochre, and mirrored joinery sits opposite each window. Bedrooms use layered linen and low lamps instead of ceiling light.",
      ar: "تمتد أرضيات البلوط الفاتح عبر كل الطوابق، والجدران بلون أبيض دافئ بلمسة مغرة، وتقابل كل نافذة قطعة نجارة بمرايا. تعتمد غرف النوم على طبقات الكتان والمصابيح المنخفضة بدل إضاءة السقف.",
    },
    hero: "/images/marylebone-living.jpg",
    images: [
      { src: "/images/marylebone-living.jpg", alt: { en: "Bright living room with neutral furniture", ar: "غرفة معيشة مشرقة بأثاث محايد" } },
      { src: "/images/marylebone-bedroom.jpg", alt: { en: "Bedroom in soft beige tones", ar: "غرفة نوم بدرجات البيج الهادئة" } },
      { src: "/images/marylebone-alcove.jpg", alt: { en: "Minimal alcove with a curved wall and chair", ar: "تجويف بسيط بجدار منحنٍ وكرسي" } },
      { src: "/images/marylebone-detail.jpg", alt: { en: "Bedside detail with a plant and panelled wall", ar: "تفصيل بجانب السرير بنبتة وجدار مكسو بالألواح" } },
    ],
    palette: [
      sw("Pale oak", "بلوط فاتح", "#cdb28c", "Herringbone, matt lacquer", "نقشة متعرّجة، ورنيش مطفأ"),
      sw("Warm white", "أبيض دافئ", "#f1ebe0", "Ochre undertone", "بلمسة مغرة"),
      sw("Washed linen", "كتان مغسول", "#ddd3c3", "Belgian, stonewashed", "بلجيكي، مغسول بالحجر"),
      sw("Carrara", "كرارا", "#e9e7e3", "Honed", "مصقول"),
    ],
  },
  {
    slug: "al-seef-hotel-lounge",
    title: { en: "Al Seef Hotel Lounge", ar: "صالة فندق السيف" },
    category: "hospitality",
    location: { en: "Al Seef, Dubai", ar: "السيف، دبي" },
    sizeM2: 420,
    year: 2025,
    scope: { en: "Lobby lounge, library bar, lighting", ar: "صالة الردهة، مكتبة وبار، إضاءة" },
    summary: { en: "A boutique hotel lounge that works as a café by day and a quiet bar at night.", ar: "صالة فندق بوتيك تعمل مقهى في النهار وبارًا هادئًا في المساء." },
    brief: {
      en: "The lounge was used for check-in and little else. The operator wanted guests and neighbours to stay for hours, with the same room shifting mood from morning to night.",
      ar: "كانت الصالة تُستخدم لتسجيل الوصول فقط تقريبًا. أراد المشغّل أن يبقى الضيوف والجيران فيها لساعات، وأن تتغيّر أجواء المكان نفسه من الصباح إلى المساء.",
    },
    approach: {
      en: "Vertical timber slats filter light from the creek and hide acoustic panels. Seating is grouped in low, intimate clusters, and a lighting scene for each part of the day is set on a timer.",
      ar: "تُصفّي شرائح خشبية عمودية ضوء الخور وتُخفي ألواح العزل الصوتي. جُمعت المقاعد في مجموعات منخفضة حميمة، وضُبطت لكل وقت من اليوم إضاءة خاصة بمؤقّت.",
    },
    hero: "/images/seef-lounge.jpg",
    images: [
      { src: "/images/seef-lounge.jpg", alt: { en: "Hotel lounge with timber slats and low armchairs", ar: "صالة فندق بشرائح خشبية ومقاعد منخفضة" } },
      { src: "/images/seef-library.jpg", alt: { en: "Library corner with bookshelves and warm lighting", ar: "ركن مكتبة برفوف كتب وإضاءة دافئة" } },
      { src: "/images/seef-wall.jpg", alt: { en: "Backlit wall panel glowing amber", ar: "لوح جداري مضاء من الخلف بلون كهرماني" } },
    ],
    beforeAfter: { before: "/images/seef-lounge-sketch.jpg", after: "/images/seef-lounge.jpg" },
    palette: [
      sw("Iroko slats", "شرائح إيروكو", "#8a5f3c", "Oiled, acoustic backing", "مزيّت بطبقة عزل صوتي"),
      sw("Sand plaster", "جصّ رملي", "#d8c6a8", "Tadelakt finish", "تشطيب تادلاكت"),
      sw("Amber glass", "زجاج كهرماني", "#d79a4c", "Backlit, warm 2700K", "مضاء من الخلف، 2700 كلفن"),
      sw("Olive velvet", "مخمل زيتوني", "#5d5a3a", "Contract grade", "درجة تجارية"),
    ],
  },
  {
    slug: "difc-advisory-floor",
    title: { en: "DIFC Advisory Floor", ar: "طابق استشاري في مركز دبي المالي" },
    category: "commercial",
    location: { en: "DIFC, Dubai", ar: "مركز دبي المالي العالمي، دبي" },
    sizeM2: 900,
    year: 2025,
    scope: { en: "Workplace strategy, interior fit-out", ar: "استراتيجية مكان العمل، التشطيب الداخلي" },
    summary: { en: "A full office floor for a 60-person advisory firm, built around a double-height atrium.", ar: "طابق مكتبي كامل لشركة استشارات من 60 شخصًا، حول ردهة بارتفاع مزدوج." },
    brief: {
      en: "The firm wanted clients to feel calm on arrival and staff to have real quiet for deep work, on a floor with one large atrium and very little natural light at the core.",
      ar: "أرادت الشركة أن يشعر العملاء بالهدوء عند الوصول، وأن يحظى الموظفون بهدوء حقيقي للعمل المركّز، في طابق فيه ردهة كبيرة واحدة وضوء طبيعي قليل جدًا في الوسط.",
    },
    approach: {
      en: "Warm timber wraps the atrium and reception, meeting rooms sit along the glass, and quiet rooms are placed deep inside with circadian lighting. Planting softens every corner.",
      ar: "يلفّ الخشب الدافئ الردهة والاستقبال، وتصطف غرف الاجتماعات على الواجهة الزجاجية، بينما وُضعت غرف الهدوء في العمق بإضاءة تحاكي إيقاع النهار. والنباتات تليّن كل زاوية.",
    },
    hero: "/images/difc-atrium.jpg",
    images: [
      { src: "/images/difc-atrium.jpg", alt: { en: "Office atrium lined with timber panels", ar: "ردهة مكتبية مكسوّة بألواح خشبية" } },
      { src: "/images/difc-reception.jpg", alt: { en: "Reception desk in wood and glass", ar: "مكتب استقبال من الخشب والزجاج" } },
      { src: "/images/difc-office.jpg", alt: { en: "Office lounge with a green feature wall", ar: "صالة مكتبية بجدار أخضر مميز" } },
    ],
    beforeAfter: { before: "/images/difc-atrium-sketch.jpg", after: "/images/difc-atrium.jpg" },
    palette: [
      sw("American walnut", "جوز أمريكي", "#6e4b32", "Rift cut veneer", "قشرة مقطوعة طوليًا"),
      sw("Fluted glass", "زجاج مضلّع", "#c9d0cc", "Low-iron", "منخفض الحديد"),
      sw("Felt", "لبّاد", "#7d7b6c", "Acoustic, recycled PET", "عازل صوتي، معاد التدوير"),
      sw("Forest green", "أخضر غابي", "#3e5142", "Feature walls", "للجدران المميزة"),
    ],
  },
  {
    slug: "soho-dining-room",
    title: { en: "Soho Dining Room", ar: "غرفة طعام في سوهو" },
    category: "hospitality",
    location: { en: "Soho, London", ar: "سوهو، لندن" },
    sizeM2: 260,
    year: 2023,
    scope: { en: "Restaurant interior, bar, lighting", ar: "تصميم داخلي لمطعم، بار، إضاءة" },
    summary: { en: "An 80-cover restaurant where every table feels like the good table.", ar: "مطعم بثمانين مقعدًا تبدو فيه كل طاولة وكأنها الطاولة الأفضل." },
    brief: {
      en: "A deep, windowless room on a busy street. The chef wanted warmth and theatre without the noise that usually comes with both.",
      ar: "غرفة عميقة بلا نوافذ على شارع مزدحم. أراد الطاهي الدفء والحضور المسرحي دون الضجيج الذي يرافقهما عادة.",
    },
    approach: {
      en: "Banquettes break the room into smaller bays, a dark green palette makes the ceiling disappear, and each table has its own pool of light. Hidden acoustic ceiling panels keep conversation easy at full capacity.",
      ar: "تقسّم المقاعد الطويلة الغرفة إلى أجنحة أصغر، وتجعل لوحة الأخضر الداكن السقف يختفي، ولكل طاولة دائرة ضوئها الخاصة. وتبقي ألواح السقف الصوتية المخفية الحديث سهلًا حتى مع امتلاء المطعم.",
    },
    hero: "/images/ember-dining.jpg",
    images: [
      { src: "/images/ember-dining.jpg", alt: { en: "Restaurant dining room with chandeliers and booths", ar: "صالة مطعم بثريات ومقاعد منفصلة" } },
      { src: "/images/ember-bar.jpg", alt: { en: "Restaurant with dark green chairs and pendant lights", ar: "مطعم بمقاعد خضراء داكنة وإضاءة معلّقة" } },
    ],
    palette: [
      sw("Bottle green", "أخضر زجاجي", "#24372f", "Eggshell, walls and ceiling", "نصف لامع، للجدران والسقف"),
      sw("Oxblood leather", "جلد عنابي", "#5b2a24", "Banquettes", "للمقاعد الطويلة"),
      sw("Aged brass", "نحاس معتّق", "#9c7a45", "Rails and lamps", "للدرابزين والمصابيح"),
    ],
  },
  {
    slug: "leith-harbour-lobby",
    title: { en: "Leith Harbour Lobby", ar: "ردهة ميناء ليث" },
    category: "hospitality",
    location: { en: "Leith, Edinburgh", ar: "ليث، إدنبرة" },
    sizeM2: 380,
    year: 2024,
    scope: { en: "Hotel lobby and lounge", ar: "ردهة وصالة فندق" },
    summary: { en: "A hotel lobby in a former warehouse, curved to slow people down.", ar: "ردهة فندق في مستودع سابق، بانحناءات تدعو الزوّار للتمهّل." },
    brief: {
      en: "A long, hard-edged warehouse with guests rushing straight from the door to the lifts. The owners wanted the lobby to earn its square metres.",
      ar: "مستودع طويل بحواف حادة، يندفع فيه الضيوف من الباب إلى المصاعد مباشرة. أراد المالكون أن تستحق الردهة كل متر من مساحتها.",
    },
    approach: {
      en: "A curved ceiling raft and a long, low sofa bend the route through the room. Grey stone from the harbour wall is used for the reception desk.",
      ar: "يغيّر سقف معلّق منحنٍ وكنب طويل منخفض مسار الحركة داخل الغرفة. واستُخدم الحجر الرمادي من جدار الميناء لمكتب الاستقبال.",
    },
    hero: "/images/harbour-lobby.jpg",
    images: [
      { src: "/images/harbour-lobby.jpg", alt: { en: "Hotel lobby with a curved ceiling and long sofa", ar: "ردهة فندق بسقف منحنٍ وكنب طويل" } },
      { src: "/images/seef-wall.jpg", alt: { en: "Backlit feature wall in warm light", ar: "جدار مميز مضاء من الخلف بضوء دافئ" } },
    ],
    palette: [
      sw("Harbour granite", "غرانيت الميناء", "#8d8a84", "Flamed finish", "تشطيب محروق"),
      sw("Wool felt", "لبّاد صوفي", "#a8a397", "Ceiling raft", "للسقف المعلّق"),
      sw("Rust", "صدئي", "#9a5a3a", "Accent upholstery", "تنجيد مميز"),
    ],
  },
]

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug)

/** Photo credits (Pexels licence). Shown in the README. */
export const credits: Record<string, { by: string; url: string }> = {
  "palm-living": { by: "shaza jocarlos", url: "https://www.pexels.com/photo/modern-living-room-interior-with-cozy-decor-39733025/" },
  "palm-lounge": { by: "Cemrecan Yurtman", url: "https://www.pexels.com/photo/cozy-minimalist-interior-with-beige-sofa-30243611/" },
  "palm-kitchen": { by: "Ahmed Khaled", url: "https://www.pexels.com/photo/interior-design-of-kitchen-20036481/" },
  "palm-bedroom": { by: "Alley Chien", url: "https://www.pexels.com/photo/cozy-modern-bedroom-interior-with-soft-lighting-35747339/" },
  "palm-marble": { by: "Rana Matloob Hussain", url: "https://www.pexels.com/photo/modern-luxury-kitchen-interior-design-with-marble-35189706/" },
  "marylebone-living": { by: "Hello Pipcke", url: "https://www.pexels.com/photo/interior-design-of-living-room-20285350/" },
  "marylebone-bedroom": { by: "dada _design", url: "https://www.pexels.com/photo/a-cozy-bedroom-12277956/" },
  "marylebone-alcove": { by: "Ksenia Chernaya", url: "https://www.pexels.com/photo/minimalistic-interior-design-6615806/" },
  "marylebone-detail": { by: "Max Vakhtbovych", url: "https://www.pexels.com/photo/stylish-interior-of-bedroom-in-modern-apartment-6636262/" },
  "seef-lounge": { by: "Quang Nguyen Vinh", url: "https://www.pexels.com/photo/interior-of-a-modern-room-in-a-luxury-hotel-26729545/" },
  "seef-library": { by: "Musa Ortaç", url: "https://www.pexels.com/photo/elegant-luxury-hotel-lobby-with-warm-ambiance-31080809/" },
  "seef-wall": { by: "Szymon Shields", url: "https://www.pexels.com/photo/modern-luxury-hotel-lobby-in-tokyo-japan-29870243/" },
  "harbour-lobby": { by: "eran design", url: "https://www.pexels.com/photo/modern-and-elegant-luxury-hotel-lobby-design-35215413/" },
  "ember-dining": { by: "Mustafa Fatemi", url: "https://www.pexels.com/photo/elegant-restaurant-interior-with-chandelier-lighting-39472550/" },
  "ember-bar": { by: "Sylwester Ficek", url: "https://www.pexels.com/photo/modern-restaurant-interior-with-warm-lighting-37737840/" },
  "difc-atrium": { by: "Josh Hild", url: "https://www.pexels.com/photo/elegant-modern-office-atrium-with-wood-panels-36684788/" },
  "difc-reception": { by: "Rana Matloob Hussain", url: "https://www.pexels.com/photo/modern-reception-area-in-office-interior-design-34823913/" },
  "difc-office": { by: "achraf borkadi", url: "https://www.pexels.com/photo/interior-design-in-modern-office-19893586/" },
}
