// All website copy, English + Arabic. Everything here can be edited from the Admin Panel.
import { photo } from './gallery.js';
import { company } from './config.js';

export const ui = {
  nav: {
    home: { en: 'Home', ar: 'الرئيسية' },
    about: { en: 'About Us', ar: 'عن الشركة' },
    services: { en: 'Services', ar: 'خدماتنا' },
    projects: { en: 'Projects', ar: 'أعمالنا' },
    equipment: { en: 'Equipment', ar: 'المعدات' },
    credentials: { en: 'Credentials', ar: 'الشهادات' },
    quote: { en: 'Get a Quote', ar: 'عرض سعر' },
    careers: { en: 'Careers', ar: 'الوظائف' },
    contact: { en: 'Contact', ar: 'تواصل معنا' },
  },
  cta: {
    quote: { en: 'Request a Quote', ar: 'اطلب عرض سعر' },
    services: { en: 'Our Services', ar: 'خدماتنا' },
    projects: { en: 'View Projects', ar: 'شاهد أعمالنا' },
    more: { en: 'Learn more', ar: 'اعرف المزيد' },
    send: { en: 'Send Message', ar: 'إرسال الرسالة' },
  },
  footer: {
    rights: { en: 'All rights reserved.', ar: 'جميع الحقوق محفوظة.' },
    links: { en: 'Quick Links', ar: 'روابط سريعة' },
    reach: { en: 'Reach Us', ar: 'تواصل معنا' },
    blurb: {
      en: 'Integrated road and infrastructure contracting – from planning to execution.',
      ar: 'مقاولات الطرق والبنية التحتية المتكاملة – من التخطيط إلى التنفيذ.',
    },
  },
};

export const home = {
  tagline: {
    en: 'Integrated Solutions… From Planning to Execution.',
    ar: 'الحلول المتكاملة.. من التخطيط إلى التنفيذ.',
  },
  heroTitle: {
    en: 'Building the roads that move the Kingdom forward',
    ar: 'نبني الطرق التي تدفع المملكة إلى الأمام',
  },
  heroText: {
    en: 'Dynamic Core Contracting is a Makkah-based company specialised in the construction of roads, streets, sidewalks and road supplies – delivered safely, on time and to the highest standard.',
    ar: 'دايناميك كور للمقاولات شركة مقرها مكة المكرمة، متخصصة في إنشاء الطرق والشوارع والأرصفة ومستلزمات الطرق، بتنفيذ آمن وفي الوقت المحدد وبأعلى معايير الجودة.',
  },
  stats: [
    { value: '2026', label: { en: 'Established', ar: 'سنة التأسيس' } },
    { value: 'Makkah', label: { en: 'Headquarters', ar: 'المقر الرئيسي' }, ar: 'مكة المكرمة' },
    { value: '100%', label: { en: 'Licensed & Registered', ar: 'مرخصة ومسجلة' } },
    { value: '2030', label: { en: 'Vision-aligned', ar: 'متوافقة مع الرؤية' } },
  ],
  aboutImg: photo(17),
  featured: [photo(17), photo(12), photo(2), photo(16)],
  aboutKicker: { en: 'Who we are', ar: 'من نحن' },
  aboutTitle: { en: 'A contractor built on precision and trust', ar: 'شركة مقاولات قامت على الدقة والثقة' },
  aboutText: {
    en: 'Dynamic Core Contracting Company executes road, street and sidewalk projects for the public and private sectors, combining modern equipment, skilled crews and strict site discipline to deliver durable results.',
    ar: 'تنفّذ شركة دايناميك كور للمقاولات مشاريع الطرق والشوارع والأرصفة للقطاعين العام والخاص، من خلال معدات حديثة وكوادر ماهرة وانضباط صارم في الموقع لتحقيق نتائج تدوم طويلاً.',
  },
  servicesKicker: { en: 'What we do', ar: 'ما نقدمه' },
  servicesTitle: { en: 'Our Services', ar: 'خدماتنا' },
  whyKicker: { en: 'Why choose us', ar: 'ما يميزنا' },
  whyTitle: { en: 'Why Choose Us', ar: 'ما يميزنا' },
  ctaTitle: { en: "Let's build your next project together", ar: 'لنبنِ مشروعك القادم معاً' },
  ctaText: {
    en: 'Tell us about your project and our team will respond with a clear plan, timeline and quotation.',
    ar: 'أخبرنا عن مشروعك وسيرد عليك فريقنا بخطة واضحة وجدول زمني وعرض سعر.',
  },
};

export const about = {
  title: { en: 'About Us', ar: 'عن الشركة' },
  sub: { en: 'Know the team behind the roads', ar: 'تعرّف على الفريق الذي يقف خلف الطرق' },
  img: photo(10),
  p1: {
    en: 'Dynamic Core Contracting Company is a Saudi limited liability company headquartered in Makkah Al-Mukarramah. We specialise in the construction of roads, streets, sidewalks and road supplies, serving both the public and private sectors with innovative solutions delivered efficiently and with excellence.',
    ar: 'شركة دايناميك كور للمقاولات شركة سعودية ذات مسؤولية محدودة مقرها مكة المكرمة. نتخصص في إنشاء الطرق والشوارع والأرصفة ومستلزمات الطرق، ونخدم القطاعين العام والخاص بحلول مبتكرة تُنفَّذ بكفاءة وتميّز.',
  },
  p2: {
    en: 'Our approach is simple: plan carefully, execute precisely and hand over on schedule and within budget – with safety and quality at every step.',
    ar: 'نهجنا بسيط: تخطيط دقيق، وتنفيذ متقن، وتسليم في الموعد المحدد وضمن الميزانية، مع السلامة والجودة في كل مرحلة.',
  },
  visionTitle: { en: 'Our Vision', ar: 'رؤيتنا' },
  vision: {
    en: 'To be the most customer-focused contractor, offering everything clients need to plan and build with confidence. We strive to understand their needs, deliver the best service and build lasting relationships that drive growth and balance.',
    ar: 'أن نكون المقاول الأكثر تركيزاً على العملاء، حيث نوفر لهم كل ما يحتاجونه للتخطيط والبناء بثقة. نسعى لفهم احتياجاتهم وتقديم أفضل خدمة وبناء علاقات طويلة الأمد تحقق النمو والتوازن.',
  },
  goalsTitle: { en: 'Our Goals', ar: 'أهدافنا' },
  goals: [
    {
      en: 'To become the most successful and influential local contracting company.',
      ar: 'أن نكون شركة المقاولات المحلية الأكثر نجاحاً وتأثيراً.',
    },
    {
      en: 'To help our clients overcome their challenges with exceptional solutions.',
      ar: 'مساعدة عملائنا على تجاوز تحدياتهم بحلول استثنائية.',
    },
    {
      en: 'To strengthen our position as a key industry partner for every new client.',
      ar: 'ترسيخ مكانتنا كشريك رئيسي في القطاع لكل عميل جديد.',
    },
  ],
  v2030Title: { en: 'Aligned with Saudi Vision 2030', ar: 'متوافقون مع رؤية السعودية 2030' },
  v2030: {
    en: 'Roads and infrastructure are the backbone of a thriving economy. We proudly contribute to the Kingdom’s national transformation by building the connections that enable growth, mobility and quality of life.',
    ar: 'تُعدّ الطرق والبنية التحتية العمود الفقري لأي اقتصاد مزدهر. ونفخر بالمساهمة في التحول الوطني للمملكة عبر بناء الروابط التي تدعم النمو والتنقل وجودة الحياة.',
  },
  valuesTitle: { en: 'Our Values', ar: 'قيمنا' },
  values: [
    { t: { en: 'Safety First', ar: 'السلامة أولاً' }, d: { en: 'Zero-compromise site safety for every worker and passer-by.', ar: 'سلامة بلا تنازل لكل عامل ولكل مارّ بالموقع.' } },
    { t: { en: 'Quality', ar: 'الجودة' }, d: { en: 'Right materials, right methods, inspected at every stage.', ar: 'المواد الصحيحة والأساليب الصحيحة مع فحص في كل مرحلة.' } },
    { t: { en: 'Integrity', ar: 'النزاهة' }, d: { en: 'Transparent pricing and honest communication.', ar: 'أسعار شفافة وتواصل صادق.' } },
    { t: { en: 'Commitment', ar: 'الالتزام' }, d: { en: 'We deliver on time and within budget.', ar: 'نسلّم في الوقت المحدد وضمن الميزانية.' } },
  ],
};

export const services = {
  title: { en: 'Our Services', ar: 'خدماتنا' },
  sub: { en: 'Complete road and infrastructure solutions', ar: 'حلول متكاملة للطرق والبنية التحتية' },
  ui: {
    details: { en: 'View details', ar: 'عرض التفاصيل' },
    back: { en: 'All services', ar: 'كل الخدمات' },
    highlights: { en: 'What is included', ar: 'ما يشمله العمل' },
    how: { en: 'How we deliver it', ar: 'كيف ننفّذه' },
    photos: { en: 'From our sites', ar: 'من مواقعنا' },
    other: { en: 'Other services', ar: 'خدمات أخرى' },
    cta: { en: 'Request a quote for this service', ar: 'اطلب عرض سعر لهذه الخدمة' },
    wa: { en: 'Ask on WhatsApp', ar: 'اسأل عبر واتساب' },
  },
  items: [
    {
      slug: "roads-highways",
      icon: "road",
      img: photo(12),
      photos: [
        photo(12),
        photo(28),
        photo(30),
        photo(17)
      ],
      t: {
        en: "Roads & Highways",
        ar: "الطرق والشوارع"
      },
      d: {
        en: "Design-compliant construction of new roads, streets and junctions, from subgrade to final wearing course.",
        ar: "إنشاء الطرق والشوارع والتقاطعات الجديدة وفق المواصفات، من الطبقة التأسيسية حتى طبقة السطح النهائية."
      },
      long: {
        en: "We build new roads, internal streets, access roads and junctions as a complete package – survey and setting-out, earthworks, subbase and base courses, prime and tack coats, asphalt layers, kerbs, drainage crossings and finishing. Every layer is placed to the approved drawings and tested for thickness and compaction before the next one starts.",
        ar: "ننفّذ الطرق الجديدة والشوارع الداخلية وطرق الوصول والتقاطعات كحزمة متكاملة – مساحة وتوقيع، أعمال ترابية، طبقات التأسيس والأساس، رش البرايم والتاك كوت، طبقات الأسفلت، البردورات، عبّارات التصريف والتشطيب. تُنفَّذ كل طبقة وفق المخططات المعتمدة وتُفحص للسماكة والدمك قبل البدء بالتي تليها."
      },
      points: [
        {
          en: "New road construction and widening",
          ar: "إنشاء الطرق الجديدة والتوسعة"
        },
        {
          en: "Junctions, roundabouts and access roads",
          ar: "التقاطعات والدوارات وطرق الوصول"
        },
        {
          en: "Layer-by-layer quality control and lab testing",
          ar: "رقابة جودة وفحوصات مخبرية لكل طبقة"
        },
        {
          en: "Traffic management during works",
          ar: "إدارة حركة المرور أثناء التنفيذ"
        },
        {
          en: "Hand-over with as-built records",
          ar: "التسليم مع مخططات التنفيذ الفعلي"
        }
      ],
      steps: [
        {
          en: "Survey & setting-out",
          ar: "المساحة والتوقيع"
        },
        {
          en: "Earthworks & subgrade",
          ar: "الأعمال الترابية والطبقة التأسيسية"
        },
        {
          en: "Subbase / base course",
          ar: "طبقة التأسيس والأساس"
        },
        {
          en: "Asphalt layers & finishing",
          ar: "طبقات الأسفلت والتشطيب"
        }
      ]
    },
    {
      slug: "asphalt-paving",
      icon: "asphalt",
      img: photo(28),
      photos: [
        photo(28),
        photo(29),
        photo(30),
        photo(17)
      ],
      t: {
        en: "Asphalt Paving",
        ar: "أعمال السفلتة"
      },
      d: {
        en: "Professional asphalt laying, compaction and surface treatment for smooth, long-lasting roads.",
        ar: "فرش ودمك ومعالجة الأسفلت باحتراف للحصول على طرق ناعمة وطويلة العمر."
      },
      long: {
        en: "Our paving train – tracked Vögele paver, tandem vibratory rollers and a pneumatic-tyre roller – lays hot-mix asphalt to the specified thickness and levels. Tack coat is applied first for bonding, the mat is laid continuously to avoid joints, and rolling is timed to reach the required density while the mix is still at working temperature.",
        ar: "تضم منظومتنا فرادة Vögele مجنزرة ورصّات ثنائية اهتزازية ورصّة هوائية، لفرش الأسفلت الساخن بالسماكة والمناسيب المطلوبة. نبدأ برش طبقة الالتصاق لضمان التماسك، ونفرش الطبقة باستمرار لتقليل الوصلات، ونوقّت الدمك لبلوغ الكثافة المطلوبة والخلطة ما زالت بدرجة حرارة العمل."
      },
      points: [
        {
          en: "Binder and wearing courses",
          ar: "الطبقة الرابطة وطبقة السطح"
        },
        {
          en: "Tack coat before every lift",
          ar: "رش طبقة الالتصاق قبل كل طبقة"
        },
        {
          en: "Tracked paver for even thickness",
          ar: "فرادة مجنزرة لسماكة متساوية"
        },
        {
          en: "Steel-drum and pneumatic compaction",
          ar: "دمك بالرصّات المعدنية والهوائية"
        },
        {
          en: "Smooth joints and clean edges",
          ar: "وصلات ناعمة وحواف نظيفة"
        }
      ],
      steps: [
        {
          en: "Tack coat",
          ar: "رش الالتصاق"
        },
        {
          en: "Laying with the paver",
          ar: "الفرش بالفرادة"
        },
        {
          en: "Breakdown & intermediate rolling",
          ar: "الدمك الأولي والمتوسط"
        },
        {
          en: "Finish rolling & testing",
          ar: "الدمك النهائي والفحص"
        }
      ]
    },
    {
      slug: "sidewalks-pavements",
      icon: "sidewalk",
      img: photo(6),
      photos: [
        photo(6),
        photo(12),
        photo(5)
      ],
      t: {
        en: "Sidewalks & Pavements",
        ar: "الأرصفة والممرات"
      },
      d: {
        en: "Pedestrian walkways, kerbs, interlock and paved areas built for durability and accessibility.",
        ar: "ممرات المشاة والبردورات والبلاط المتشابك والمساحات المرصوفة بجودة ومتانة وسهولة وصول."
      },
      long: {
        en: "We construct pedestrian walkways, kerbs and gutters, interlocking-paver areas and plazas for streets, compounds and commercial developments. Levels and falls are set so water drains away, and ramps and crossings follow accessibility requirements.",
        ar: "ننفّذ ممرات المشاة والبردورات والمجاري والمساحات المرصوفة بالإنترلوك والساحات للشوارع والمجمعات والمشاريع التجارية. تُضبط المناسيب والميول لتصريف المياه، وتراعي المنحدرات وعبور المشاة متطلبات سهولة الوصول."
      },
      points: [
        {
          en: "Precast and cast-in-place kerbs",
          ar: "بردورات جاهزة وصب في الموقع"
        },
        {
          en: "Interlock and tile paving",
          ar: "رصف بالإنترلوك والبلاط"
        },
        {
          en: "Accessible ramps and crossings",
          ar: "منحدرات ومعابر لذوي الاحتياجات"
        },
        {
          en: "Compacted sand and base bedding",
          ar: "فرشة رمل وطبقة أساس مدموكة"
        }
      ],
      steps: [
        {
          en: "Excavation & base",
          ar: "الحفر وطبقة الأساس"
        },
        {
          en: "Kerb setting",
          ar: "تركيب البردورات"
        },
        {
          en: "Bedding & paving",
          ar: "الفرشة والرصف"
        },
        {
          en: "Compaction & jointing",
          ar: "الدمك والتعبئة"
        }
      ]
    },
    {
      slug: "earthworks",
      icon: "excavator",
      img: photo(5),
      photos: [
        photo(5),
        photo(21),
        photo(22)
      ],
      t: {
        en: "Earthworks & Excavation",
        ar: "أعمال الحفر والردم"
      },
      d: {
        en: "Site clearing, excavation, grading and compaction using modern heavy equipment.",
        ar: "تجهيز المواقع والحفر والتسوية والدمك باستخدام معدات ثقيلة حديثة."
      },
      long: {
        en: "Every durable road starts with correct earthworks. We clear and strip sites, excavate to formation level, import and place fill in controlled layers, grade with motor graders and compact with rollers to the density the design requires.",
        ar: "كل طريق متين يبدأ بأعمال ترابية سليمة. نجهّز المواقع ونزيل الطبقة السطحية ونحفر حتى منسوب التأسيس، ونورّد الردم ونفرشه على طبقات مضبوطة، ونسوّيه بالجريدر وندمكه بالرصّات حتى الكثافة المطلوبة."
      },
      points: [
        {
          en: "Site clearing and stripping",
          ar: "تنظيف الموقع وإزالة الطبقة السطحية"
        },
        {
          en: "Cut-and-fill to design levels",
          ar: "حفر وردم حتى المناسيب التصميمية"
        },
        {
          en: "Motor grader levelling",
          ar: "تسوية بالجريدر"
        },
        {
          en: "Field density testing",
          ar: "فحص الكثافة الحقلي"
        }
      ],
      steps: [
        {
          en: "Clearing",
          ar: "التنظيف"
        },
        {
          en: "Excavation / filling",
          ar: "الحفر / الردم"
        },
        {
          en: "Grading",
          ar: "التسوية"
        },
        {
          en: "Compaction & test",
          ar: "الدمك والفحص"
        }
      ]
    },
    {
      slug: "infrastructure",
      icon: "pipe",
      img: photo(9),
      photos: [
        photo(9),
        photo(18),
        photo(8)
      ],
      t: {
        en: "Infrastructure Works",
        ar: "أعمال البنية التحتية"
      },
      d: {
        en: "Utility corridors, drainage and supporting infrastructure that complete your road project.",
        ar: "ممرات الخدمات وتصريف المياه والبنية الداعمة التي تكمل مشروع الطريق."
      },
      long: {
        en: "Roads need what runs beneath and beside them. We excavate and backfill trenches for utility ducts, stormwater pipes and manholes, and coordinate with service authorities so the pavement above is built on properly compacted ground.",
        ar: "تحتاج الطرق إلى ما يمر أسفلها وبجانبها. نحفر ونردم الخنادق لمواسير الخدمات وتصريف مياه الأمطار والمناهل، وننسّق مع جهات الخدمات ليُبنى الرصف على تربة مدموكة بشكل سليم."
      },
      points: [
        {
          en: "Utility duct banks and crossings",
          ar: "مسارات مواسير الخدمات والعبّارات"
        },
        {
          en: "Stormwater drainage and manholes",
          ar: "تصريف مياه الأمطار والمناهل"
        },
        {
          en: "Trench backfill and reinstatement",
          ar: "ردم الخنادق وإعادة السفلتة"
        },
        {
          en: "Coordination with service authorities",
          ar: "التنسيق مع جهات الخدمات"
        }
      ],
      steps: [
        {
          en: "Trench setting-out",
          ar: "توقيع الخنادق"
        },
        {
          en: "Pipe / duct laying",
          ar: "تمديد المواسير"
        },
        {
          en: "Backfill & compaction",
          ar: "الردم والدمك"
        },
        {
          en: "Surface reinstatement",
          ar: "إعادة السطح"
        }
      ]
    },
    {
      slug: "road-supplies",
      icon: "cone",
      img: photo(7),
      photos: [
        photo(7),
        photo(13)
      ],
      t: {
        en: "Road Supplies",
        ar: "مستلزمات الطرق"
      },
      d: {
        en: "Supply and installation of road safety and finishing materials, signage and road furniture.",
        ar: "توريد وتركيب مواد السلامة والتشطيب واللوحات الإرشادية وتجهيزات الطرق."
      },
      long: {
        en: "We supply and install the items that make a road safe and complete: traffic cones and barriers, signage, speed humps, reflective studs and finishing materials – for our own projects or as a stand-alone supply.",
        ar: "نورّد ونركّب كل ما يجعل الطريق آمناً ومكتملاً: المخاريط والحواجز المرورية واللوحات والمطبات والعيون العاكسة ومواد التشطيب – لمشاريعنا أو كتوريد مستقل."
      },
      points: [
        {
          en: "Barriers, cones and delineators",
          ar: "حواجز ومخاريط وعواكس"
        },
        {
          en: "Road signs and posts",
          ar: "لوحات إرشادية وأعمدتها"
        },
        {
          en: "Speed humps and reflective studs",
          ar: "مطبات وعيون عاكسة"
        },
        {
          en: "Supply-only or supply-and-install",
          ar: "توريد فقط أو توريد وتركيب"
        }
      ],
      steps: [
        {
          en: "Requirement review",
          ar: "دراسة المتطلبات"
        },
        {
          en: "Material supply",
          ar: "التوريد"
        },
        {
          en: "Installation",
          ar: "التركيب"
        },
        {
          en: "Inspection",
          ar: "الفحص"
        }
      ]
    },
    {
      slug: "road-maintenance",
      icon: "gear",
      img: photo(29),
      photos: [
        photo(29),
        photo(30),
        photo(12)
      ],
      t: {
        en: "Road Maintenance & Rehabilitation",
        ar: "صيانة الطرق وإعادة التأهيل"
      },
      d: {
        en: "Pothole repair, patching, milling and resurfacing that extend the life of existing roads.",
        ar: "إصلاح الحفر والترقيع والكشط وإعادة التغطية لإطالة عمر الطرق القائمة."
      },
      long: {
        en: "Existing roads deteriorate under heat and heavy traffic. We repair potholes and failed sections, mill damaged surfaces, re-level and resurface – restoring safety and ride quality at a fraction of the cost of rebuilding.",
        ar: "تتدهور الطرق القائمة بفعل الحرارة والأحمال الثقيلة. نصلح الحفر والمقاطع المتضررة، ونكشط الأسطح التالفة ونعيد تسويتها وتغطيتها – فنعيد الأمان وراحة القيادة بتكلفة أقل بكثير من إعادة الإنشاء."
      },
      points: [
        {
          en: "Pothole and failed-area repair",
          ar: "إصلاح الحفر والمقاطع المتضررة"
        },
        {
          en: "Milling and overlay",
          ar: "الكشط والتغطية بطبقة جديدة"
        },
        {
          en: "Crack sealing",
          ar: "معالجة التشققات"
        },
        {
          en: "Night / off-peak working on request",
          ar: "العمل ليلاً أو خارج أوقات الذروة عند الطلب"
        }
      ],
      steps: [
        {
          en: "Condition survey",
          ar: "فحص حالة الطريق"
        },
        {
          en: "Cutting / milling",
          ar: "القطع / الكشط"
        },
        {
          en: "Patch or overlay",
          ar: "الترقيع أو التغطية"
        },
        {
          en: "Compaction & reopening",
          ar: "الدمك وإعادة الفتح"
        }
      ]
    },
    {
      slug: "line-marking-safety",
      icon: "cone",
      img: photo(30),
      photos: [
        photo(30),
        photo(28)
      ],
      t: {
        en: "Line Marking & Traffic Safety",
        ar: "الدهانات المرورية والسلامة"
      },
      d: {
        en: "Thermoplastic and paint line marking, arrows, crossings and traffic-safety installations.",
        ar: "دهانات الخطوط الحرارية والعادية والأسهم وعبور المشاة وتجهيزات السلامة المرورية."
      },
      long: {
        en: "Clear markings turn a new surface into a safe road. We set out and apply lane lines, edge lines, arrows, pedestrian crossings and parking bays to the approved layout, with reflective materials for night visibility.",
        ar: "الدهانات الواضحة تحوّل السطح الجديد إلى طريق آمن. نوقّع وننفّذ خطوط المسارات والحواف والأسهم وعبور المشاة ومواقف السيارات وفق المخطط المعتمد، بمواد عاكسة لوضوح الرؤية ليلاً."
      },
      points: [
        {
          en: "Lane, edge and centre lines",
          ar: "خطوط المسارات والحواف والمنتصف"
        },
        {
          en: "Pedestrian crossings and arrows",
          ar: "عبور المشاة والأسهم"
        },
        {
          en: "Parking bay marking",
          ar: "تخطيط مواقف السيارات"
        },
        {
          en: "Reflective materials",
          ar: "مواد عاكسة"
        }
      ],
      steps: [
        {
          en: "Layout & pre-marking",
          ar: "التخطيط والتعليم المسبق"
        },
        {
          en: "Surface preparation",
          ar: "تجهيز السطح"
        },
        {
          en: "Application",
          ar: "التنفيذ"
        },
        {
          en: "Curing & protection",
          ar: "التجفيف والحماية"
        }
      ]
    },
    {
      slug: "parking-yards",
      icon: "pin",
      img: photo(18),
      photos: [
        photo(18),
        photo(9),
        photo(8),
        photo(4)
      ],
      t: {
        en: "Parking Lots & Industrial Yards",
        ar: "المواقف والساحات الصناعية"
      },
      d: {
        en: "Heavy-duty paving for warehouses, factories, logistics yards and commercial parking.",
        ar: "سفلتة للأحمال الثقيلة للمستودعات والمصانع والساحات اللوجستية والمواقف التجارية."
      },
      long: {
        en: "Yards that carry trucks need a stronger pavement than a car park. We design the build-up around your loads, set falls for drainage, and pave and mark large areas efficiently – as seen at the warehouse and factory yards we have completed in Makkah.",
        ar: "الساحات التي تتحمل الشاحنات تحتاج رصفاً أقوى من مواقف السيارات. نضبط طبقات الرصف حسب أحمالكم ونحدد ميول التصريف وننفّذ المساحات الكبيرة بكفاءة – كما في ساحات المستودعات والمصانع التي أنجزناها في مكة المكرمة."
      },
      points: [
        {
          en: "Heavy-vehicle pavement build-ups",
          ar: "طبقات رصف للمركبات الثقيلة"
        },
        {
          en: "Drainage falls and gullies",
          ar: "ميول ومصارف تصريف"
        },
        {
          en: "Bays, lines and wheel stops",
          ar: "مواقف وخطوط ومصدّات"
        },
        {
          en: "Fast turnaround on large areas",
          ar: "سرعة إنجاز للمساحات الكبيرة"
        }
      ],
      steps: [
        {
          en: "Area survey",
          ar: "مسح المساحة"
        },
        {
          en: "Base preparation",
          ar: "تجهيز الأساس"
        },
        {
          en: "Paving",
          ar: "الفرش"
        },
        {
          en: "Marking & hand-over",
          ar: "الدهان والتسليم"
        }
      ]
    },
    {
      slug: "base-subbase",
      icon: "excavator",
      img: photo(21),
      photos: [
        photo(21),
        photo(22),
        photo(5)
      ],
      t: {
        en: "Subbase & Base Courses",
        ar: "طبقات التأسيس والأساس"
      },
      d: {
        en: "Aggregate subbase and base layers, placed, graded and compacted to specification.",
        ar: "طبقات تأسيس وأساس من الركام تُفرش وتُسوّى وتُدمك وفق المواصفات."
      },
      long: {
        en: "The strength of a road lies in its foundation. We supply, spread, grade and compact aggregate subbase and base courses in controlled layers, testing moisture and density so the asphalt above has a stable platform.",
        ar: "قوة الطريق في أساسه. نورّد الركام ونفرشه ونسوّيه وندمكه كطبقات تأسيس وأساس مضبوطة، مع فحص الرطوبة والكثافة ليستند الأسفلت إلى قاعدة مستقرة."
      },
      points: [
        {
          en: "Aggregate supply and spreading",
          ar: "توريد الركام وفرشه"
        },
        {
          en: "Grader-finished levels",
          ar: "مناسيب مُنهاة بالجريدر"
        },
        {
          en: "Moisture and density control",
          ar: "ضبط الرطوبة والكثافة"
        },
        {
          en: "Stabilised bases on request",
          ar: "طبقات مثبّتة عند الطلب"
        }
      ],
      steps: [
        {
          en: "Material approval",
          ar: "اعتماد المواد"
        },
        {
          en: "Spreading",
          ar: "الفرش"
        },
        {
          en: "Grading",
          ar: "التسوية"
        },
        {
          en: "Compaction & test",
          ar: "الدمك والفحص"
        }
      ]
    },
    {
      slug: "surface-treatment",
      icon: "asphalt",
      img: photo(14),
      photos: [
        photo(14),
        photo(7),
        photo(11)
      ],
      t: {
        en: "Prime Coat & Surface Treatment",
        ar: "الرش البيتوميني ومعالجة الأسطح"
      },
      d: {
        en: "Bitumen prime and tack coats and surface treatments applied with our own distributor truck.",
        ar: "طبقات الرش والالتصاق البيتومينية ومعالجة الأسطح بشاحنة الرش الخاصة بنا."
      },
      long: {
        en: "Our bitumen distributor applies prime coat on bases and tack coat between asphalt layers at a controlled rate, ensuring layers bond and water cannot penetrate – a small step that makes a big difference to pavement life.",
        ar: "تقوم شاحنة رش البيتومين لدينا برش طبقة البرايم على الأسس وطبقة الالتصاق بين طبقات الأسفلت بمعدل مضبوط، لضمان تماسك الطبقات ومنع تسرب المياه – خطوة صغيرة تُحدث فرقاً كبيراً في عمر الرصف."
      },
      points: [
        {
          en: "Prime coat on granular bases",
          ar: "طبقة البرايم على الأسس الركامية"
        },
        {
          en: "Tack coat between lifts",
          ar: "طبقة الالتصاق بين الطبقات"
        },
        {
          en: "Controlled application rate",
          ar: "معدل رش مضبوط"
        },
        {
          en: "Own distributor truck",
          ar: "شاحنة رش بيتومين خاصة"
        }
      ],
      steps: [
        {
          en: "Surface cleaning",
          ar: "تنظيف السطح"
        },
        {
          en: "Spraying",
          ar: "الرش"
        },
        {
          en: "Curing",
          ar: "التشبّع والتجفيف"
        },
        {
          en: "Paving",
          ar: "الفرش"
        }
      ]
    },
    {
      slug: "equipment-rental",
      icon: "gear",
      img: photo(13),
      photos: [
        photo(13),
        photo(14),
        photo(15),
        photo(16)
      ],
      t: {
        en: "Equipment Hire with Operators",
        ar: "تأجير المعدات مع مشغّلين"
      },
      d: {
        en: "Pavers, rollers, graders, loaders and tipper trucks available with experienced operators.",
        ar: "فرادات ورصّات وجريدرات ولودرات وقلابات متاحة مع مشغّلين ذوي خبرة."
      },
      long: {
        en: "Need machines rather than a full contract? Hire our paving and compaction equipment with experienced operators, by the day, week or project, mobilised to your site on our own lowbed.",
        ar: "هل تحتاج المعدات بدلاً من عقد متكامل؟ استأجر معدات الفرش والدمك لدينا مع مشغّلين ذوي خبرة، يومياً أو أسبوعياً أو للمشروع، مع نقلها إلى موقعكم بالشاحنة المسطحة الخاصة بنا."
      },
      points: [
        {
          en: "Vögele tracked paver",
          ar: "فرادة Vögele مجنزرة"
        },
        {
          en: "Tandem and pneumatic rollers",
          ar: "رصّات ثنائية وهوائية"
        },
        {
          en: "Skid-steer loader and tippers",
          ar: "لودر صغير وقلابات"
        },
        {
          en: "Transport to site included",
          ar: "النقل إلى الموقع متضمن"
        }
      ],
      steps: [
        {
          en: "Request",
          ar: "الطلب"
        },
        {
          en: "Quotation",
          ar: "عرض السعر"
        },
        {
          en: "Mobilisation",
          ar: "النقل للموقع"
        },
        {
          en: "Operation & support",
          ar: "التشغيل والدعم"
        }
      ]
    }
  ],
};

export const why = [
  { icon: 'shield', t: { en: 'Licensed & Registered', ar: 'مرخصة ومسجلة' }, d: { en: 'Fully registered with the Ministry of Commerce, ZATCA and the Holy Makkah Municipality.', ar: 'مسجلة رسمياً لدى وزارة التجارة وهيئة الزكاة والضريبة والجمارك وأمانة العاصمة المقدسة.' } },
  { icon: 'clock', t: { en: 'On Time, On Budget', ar: 'في الوقت وضمن الميزانية' }, d: { en: 'Efficient budget management, workforce coordination and on-site organisation.', ar: 'إدارة فعّالة للميزانية وتنسيق العمالة وتنظيم الموقع.' } },
  { icon: 'gear', t: { en: 'Modern Equipment', ar: 'معدات حديثة' }, d: { en: 'Well-maintained machinery for earthworks, compaction and paving.', ar: 'آليات مُصانة بعناية لأعمال الحفر والدمك والسفلتة.' } },
  { icon: 'team', t: { en: 'Skilled Teams', ar: 'كوادر ماهرة' }, d: { en: 'Experienced engineers and crews who combine innovation with experience.', ar: 'مهندسون وفرق عمل ذوو خبرة تجمع بين الابتكار والتجربة.' } },
];

export const projects = {
  title: { en: 'Our Projects', ar: 'أعمالنا' },
  sub: { en: 'A look at our work on site', ar: 'نظرة على أعمالنا في المواقع' },
  empty: {
    en: 'Project photos are being added soon.',
    ar: 'سيتم إضافة صور المشاريع قريباً.',
  },
  filters: {
    all: { en: 'All', ar: 'الكل' },
    roads: { en: 'Roads', ar: 'الطرق' },
    sidewalks: { en: 'Sidewalks', ar: 'الأرصفة' },
    equipment: { en: 'Equipment', ar: 'المعدات' },
    industrial: { en: 'Industrial', ar: 'صناعي' },
    team: { en: 'Team', ar: 'الفريق' },
    other: { en: 'Other', ar: 'أخرى' },
  },
};

export const credentials = {
  title: { en: 'Credentials & Licences', ar: 'الشهادات والتراخيص' },
  sub: { en: 'Officially registered. Fully compliant.', ar: 'مسجلة رسمياً. ملتزمة بالكامل.' },
  items: [
    {
      icon: 'doc',
      issuer: { en: 'Ministry of Commerce', ar: 'وزارة التجارة' },
      t: { en: 'Commercial Registration', ar: 'السجل التجاري' },
      key: { en: 'National Number', ar: 'الرقم الوطني الموحد' },
      value: 'crNumber',
      meta: { en: 'Status: Active · Issued 01/01/2026', ar: 'الحالة: نشط · صدر في 01/01/2026' },
    },
    {
      icon: 'tax',
      issuer: { en: 'Zakat, Tax and Customs Authority', ar: 'هيئة الزكاة والضريبة والجمارك' },
      t: { en: 'VAT Registration', ar: 'شهادة التسجيل في ضريبة القيمة المضافة' },
      key: { en: 'VAT Number', ar: 'الرقم الضريبي' },
      value: 'vatNumber',
      meta: { en: 'Effective 01/01/2026 · Quarterly filing', ar: 'سارية من 01/01/2026 · إقرار ربع سنوي' },
    },
    {
      icon: 'licence',
      issuer: { en: 'Holy Makkah Municipality · Balady', ar: 'أمانة العاصمة المقدسة · بلدي' },
      t: { en: 'Commercial Activity Licence', ar: 'رخصة نشاط تجاري' },
      key: { en: 'Licence Number', ar: 'رقم الرخصة' },
      value: 'licenseNumber',
      meta: { en: 'Valid until 17/07/1448 H', ar: 'سارية حتى 17/07/1448 هـ' },
    },
    {
      icon: 'pin',
      issuer: { en: 'Saudi National Address', ar: 'العنوان الوطني' },
      t: { en: 'National Address', ar: 'العنوان الوطني' },
      key: { en: 'Short Address', ar: 'العنوان المختصر' },
      value: 'shortAddress',
      meta: { en: 'Makkah · Al Umrah Dist. · 24416', ar: 'مكة المكرمة · حي العمرة · 24416' },
    },
  ],
  activityTitle: { en: 'Licensed Activity', ar: 'النشاط المرخّص' },
};

export const contact = {
  title: { en: 'Contact Us', ar: 'تواصل معنا' },
  sub: { en: "We'd love to hear about your project", ar: 'يسعدنا أن نسمع عن مشروعك' },
  formTitle: { en: 'Send us a message', ar: 'أرسل لنا رسالة' },
  name: { en: 'Your name', ar: 'الاسم' },
  email: { en: 'Email', ar: 'البريد الإلكتروني' },
  phone: { en: 'Phone', ar: 'رقم الجوال' },
  message: { en: 'Tell us about your project', ar: 'أخبرنا عن مشروعك' },
  address: { en: 'Address', ar: 'العنوان' },
  short: { en: 'National Address', ar: 'العنوان الوطني' },
  call: { en: 'Call', ar: 'اتصل' },
  mail: { en: 'Email', ar: 'البريد' },
  wa: { en: 'WhatsApp', ar: 'واتساب' },
};

export const process = {
  kicker: { en: 'How we work', ar: 'كيف نعمل' },
  title: { en: 'From Planning to Execution', ar: 'من التخطيط إلى التنفيذ' },
  steps: [
    { t: { en: 'Survey & Planning', ar: 'المسح والتخطيط' }, d: { en: 'Site survey, levels, quantities and a clear programme agreed with you.', ar: 'مسح الموقع والمناسيب والكميات وجدول زمني واضح متفق عليه معكم.' } },
    { t: { en: 'Earthworks & Sub-base', ar: 'الحفر والطبقة التأسيسية' }, d: { en: 'Excavation, grading and compaction to the required formation level.', ar: 'الحفر والتسوية والدمك حتى المنسوب المطلوب.' } },
    { t: { en: 'Prime & Tack Coat', ar: 'طبقة الرش والالتصاق' }, d: { en: 'Bitumen distributor applies the bonding coat for a durable pavement.', ar: 'شاحنة رش البيتومين تنفذ طبقة الالتصاق لرصف متين.' } },
    { t: { en: 'Paving & Compaction', ar: 'الفرش والدمك' }, d: { en: 'Paver and roller train lay and compact the asphalt to specification.', ar: 'فرادة ورصّات تفرش وتدمك الأسفلت وفق المواصفات.' } },
    { t: { en: 'Inspection & Handover', ar: 'الفحص والتسليم' }, d: { en: 'Final checks, clean-up and handover on schedule.', ar: 'فحص نهائي وتنظيف وتسليم في الموعد المحدد.' } },
  ],
};

export const sectors = {
  title: { en: 'Where we work', ar: 'مجالات عملنا' },
  items: [
    { t: { en: 'Fuel Stations & Commercial Sites', ar: 'محطات الوقود والمواقع التجارية' }, d: { en: 'Forecourts, access roads and service areas.', ar: 'ساحات المحطات وطرق الوصول ومناطق الخدمة.' } },
    { t: { en: 'Industrial & Logistics Yards', ar: 'الساحات الصناعية واللوجستية' }, d: { en: 'Heavy-duty surfaces for factories and warehouses.', ar: 'أسطح عالية التحمل للمصانع والمستودعات.' } },
    { t: { en: 'Roads & Open-Area Tracks', ar: 'الطرق والمسارات في المواقع المفتوحة' }, d: { en: 'Long carriageways and tracks in open terrain.', ar: 'مسارات وطرق طويلة في المناطق المفتوحة.' } },
    { t: { en: 'Parking & Service Areas', ar: 'المواقف ومناطق الخدمة' }, d: { en: 'Car parks, circulation roads and kerbed surfaces.', ar: 'مواقف السيارات وطرق الحركة والأسطح ذات البردورات.' } },
  ],
};

export const equipment = {
  title: { en: 'Equipment', ar: 'المعدات' },
  sub: { en: 'The machines that build our roads', ar: 'الآليات التي تبني طرقنا' },
  intro: {
    en: 'A modern paving train and support fleet lets us handle earthworks, priming, paving and compaction under one roof – with fewer hand-offs and tighter control of quality and schedule.',
    ar: 'تتيح لنا منظومة سفلتة حديثة وأسطول دعم تنفيذ الحفر والرش والفرش والدمك تحت إدارة واحدة، بتسليمات أقل وتحكم أدق في الجودة والجدول الزمني.',
  },
  items: [
    { img: photo(14), pos: '50% 55%', t: { en: 'Vögele Super 1800-2 Paver', ar: 'فرادة أسفلت Vögele Super 1800-2' }, d: { en: 'Tracked asphalt paver for accurate layer thickness and an even, seamless surface.', ar: 'فرادة أسفلت مجنزرة لسمك طبقة دقيق وسطح متجانس بلا وصلات.' } },
    { img: photo(16), pos: '30% 50%', t: { en: 'Dynapac Pneumatic Tyre Roller', ar: 'رصّة هوائية Dynapac' }, d: { en: 'Knits and seals the asphalt surface for a tight, durable finish.', ar: 'تغلق سطح الأسفلت وتحكمه للحصول على تشطيب متين.' } },
    { img: photo(15), pos: '35% 60%', t: { en: 'Dynapac Tandem Vibratory Roller', ar: 'رصّة ثنائية الاسطوانة Dynapac' }, d: { en: 'Steel-drum compaction to achieve specified density.', ar: 'دمك بالأسطوانة المعدنية لتحقيق الكثافة المطلوبة.' } },
    { img: photo(6), pos: '40% 60%', t: { en: 'Bomag Tandem Roller', ar: 'رصّة ثنائية Bomag' }, d: { en: 'Compact roller for narrow strips, edges and tight areas.', ar: 'رصّة مدمجة للمساحات الضيقة والحواف.' } },
    { img: photo(7), pos: '50% 50%', t: { en: 'Bitumen Distributor Truck', ar: 'شاحنة رش البيتومين' }, d: { en: 'Even application of prime and tack coats before paving.', ar: 'رش متجانس لطبقتي الرش والالتصاق قبل الفرش.' } },
    { img: photo(13), pos: '30% 55%', t: { en: 'Skid-Steer Loader & Lowbed Transport', ar: 'لودر بوب كات ونقل بالشاحنة المسطحة' }, d: { en: 'Bobcat S130 for edges and clean-up, mobilised to site on a lowbed trailer.', ar: 'بوب كات S130 للحواف والتنظيف مع نقل المعدات بالشاحنة المسطحة.' } },
    { img: photo(8), pos: '50% 80%', t: { en: 'Heavy Tipper Trucks', ar: 'شاحنات القلاب الثقيلة' }, d: { en: 'Steady asphalt and material supply to the paver.', ar: 'إمداد مستمر بالأسفلت والمواد للفرادة.' } },
  ],
};

export const video = {
  kicker: { en: 'On site', ar: 'في الموقع' },
  title: { en: 'See our crews at work', ar: 'شاهد فرقنا أثناء العمل' },
  text: {
    en: 'A short walk-through of an asphalt paving job at a service station in Makkah – from prepared base to compacted surface.',
    ar: 'جولة قصيرة في أعمال سفلتة محطة خدمة في مكة المكرمة، من الطبقة المجهّزة حتى السطح المدموك.',
  },
};

export const projectsPreview = {
  kicker: { en: 'Featured work', ar: 'من أعمالنا' },
  title: { en: 'Recent Projects', ar: 'أحدث المشاريع' },
  all: { en: 'See the full gallery', ar: 'شاهد المعرض الكامل' },
};

export const hero = {
  video: '/video/site-work.mp4',
  poster: '/video/site-work.jpg',
  chips: [
    { en: 'Licensed contractor', ar: 'مقاول مرخّص' },
    { en: 'Makkah, Saudi Arabia', ar: 'مكة المكرمة، السعودية' },
    { en: 'Vision 2030 aligned', ar: 'متوافقة مع رؤية 2030' },
  ],
};

export const site = {
  logo: '/images/logo.webp',
  vision2030: '/images/vision2030.svg',
  profileEn: '/docs/Dynamic-Core-Profile-EN.pdf',
  profileAr: '/docs/Dynamic-Core-Profile-AR.pdf',
};

export const layers = {
  kicker: { en: 'Road anatomy', ar: 'تركيب الطريق' },
  title: { en: 'What lies beneath a great road', ar: 'ما يكمن تحت الطريق المتميّز' },
  text: {
    en: 'A durable road is built layer by layer. Hover over the stack to explore each layer and what it does.',
    ar: 'يُبنى الطريق المتين طبقة فوق طبقة. مرّر المؤشر على الطبقات لاستكشاف دور كل منها.',
  },
  items: [
    { color: '#1c1313', t: { en: 'Wearing Course', ar: 'الطبقة السطحية' }, d: { en: 'The smooth top asphalt layer that carries traffic and sheds water.', ar: 'طبقة الأسفلت العليا الناعمة التي تتحمل الحركة وتصرّف المياه.' } },
    { color: '#3a2a2a', t: { en: 'Binder Course', ar: 'الطبقة الرابطة' }, d: { en: 'Spreads load and bonds the surface to the structure below.', ar: 'توزّع الأحمال وتربط السطح بالطبقات الإنشائية تحتها.' } },
    { color: '#6b5238', t: { en: 'Base Course', ar: 'الطبقة الأساسية' }, d: { en: 'The main structural layer of crushed aggregate or asphalt.', ar: 'الطبقة الإنشائية الرئيسية من الركام المكسر أو الأسفلت.' } },
    { color: '#a7834c', t: { en: 'Sub-base', ar: 'طبقة ما تحت الأساس' }, d: { en: 'Compacted granular layer that gives stability and drainage.', ar: 'طبقة حبيبية مدموكة تمنح الثبات والتصريف.' } },
    { color: '#c9a778', t: { en: 'Subgrade', ar: 'التربة الطبيعية' }, d: { en: 'The prepared natural ground the whole road rests on.', ar: 'التربة الطبيعية المجهّزة التي يرتكز عليها الطريق كله.' } },
  ],
};

export const safety = {
  title: { en: 'Safety, Quality & Environment', ar: 'السلامة والجودة والبيئة' },
  items: [
    { icon: 'shield', t: { en: 'Safety on every site', ar: 'السلامة في كل موقع' }, d: { en: 'Safety briefings, PPE for every worker, traffic management and clearly marked work zones.', ar: 'إحاطات سلامة ومعدات وقاية لكل عامل وتنظيم للحركة ومناطق عمل محددة بوضوح.' } },
    { icon: 'check', t: { en: 'Quality you can measure', ar: 'جودة قابلة للقياس' }, d: { en: 'Material checks, temperature control and compaction testing at each stage.', ar: 'فحص المواد ومراقبة الحرارة واختبارات الدمك في كل مرحلة.' } },
    { icon: 'globe', t: { en: 'Respect for the environment', ar: 'احترام البيئة' }, d: { en: 'Careful handling of materials, waste and dust to protect neighbours and surroundings.', ar: 'تعامل دقيق مع المواد والمخلفات والغبار لحماية المحيط والجيران.' } },
  ],
};

export const faq = {
  title: { en: 'Frequently Asked Questions', ar: 'الأسئلة الشائعة' },
  items: [
    { q: { en: 'What services does Dynamic Core provide?', ar: 'ما الخدمات التي تقدمها دايناميك كور؟' }, a: { en: 'We construct roads, streets and sidewalks, supply road materials, and carry out asphalt paving, earthworks and supporting infrastructure.', ar: 'ننفذ إنشاء الطرق والشوارع والأرصفة وتوريد مواد الطرق وأعمال السفلتة والحفر والبنية التحتية الداعمة.' } },
    { q: { en: 'Do you work with both government and private clients?', ar: 'هل تعملون مع القطاعين الحكومي والخاص؟' }, a: { en: 'Yes. We serve public and private sector clients, from commercial sites and fuel stations to industrial yards and open-area roads.', ar: 'نعم، نخدم عملاء القطاعين العام والخاص من المواقع التجارية ومحطات الوقود إلى الساحات الصناعية والطرق في المواقع المفتوحة.' } },
    { q: { en: 'How do I request a quotation?', ar: 'كيف أطلب عرض سعر؟' }, a: { en: 'Use the contact form or call us with your location, area and scope of work. We will arrange a site visit and send a clear quotation.', ar: 'استخدم نموذج التواصل أو اتصل بنا مع تحديد الموقع والمساحة ونطاق العمل، وسنرتب زيارة للموقع ونرسل لك عرض سعر واضحاً.' } },
    { q: { en: 'How long does a paving project take?', ar: 'كم تستغرق أعمال السفلتة؟' }, a: { en: 'It depends on the area, the condition of the base and the weather. After the site survey we give you a clear programme with milestones.', ar: 'يعتمد ذلك على المساحة وحالة الطبقة التأسيسية والطقس. وبعد مسح الموقع نقدم لك جدولاً زمنياً واضحاً بالمراحل.' } },
    { q: { en: 'Can you supply the materials as well?', ar: 'هل يمكنكم توريد المواد أيضاً؟' }, a: { en: 'Yes. Road supplies are part of our licensed activity, so we can supply and install materials as part of the contract.', ar: 'نعم، فتوريد مستلزمات الطرق ضمن نشاطنا المرخّص، ويمكننا التوريد والتركيب ضمن العقد.' } },
    { q: { en: 'Which areas do you serve?', ar: 'ما المناطق التي تخدمونها؟' }, a: { en: 'We are based in Makkah Al-Mukarramah. Contact us to discuss projects in other locations.', ar: 'مقرنا في مكة المكرمة، وتواصل معنا لمناقشة المشاريع في المواقع الأخرى.' } },
  ],
};

// One mutable registry of everything editable. Named exports above are references into it,
// so applyContent() can update them in place and every page re-renders with the new values.
export const quote = {
  title: { en: 'Request a Quote', ar: 'اطلب عرض سعر' },
  sub: { en: 'Tell us about your project – we reply within one working day with a clear, itemised offer in SAR (VAT 15% shown separately).', ar: 'أخبرنا عن مشروعك – نردّ خلال يوم عمل واحد بعرض سعر واضح ومفصّل بالريال السعودي (مع إظهار ضريبة القيمة المضافة 15% بشكل منفصل).' },
  steps: [{ en: 'Project', ar: 'المشروع' }, { en: 'Scope & budget', ar: 'النطاق والميزانية' }, { en: 'Your details', ar: 'بياناتك' }],
  s1: { en: 'What do you need built?', ar: 'ما الذي تريد تنفيذه؟' },
  s2: { en: 'Size, budget & timing', ar: 'الحجم والميزانية والموعد' },
  s3: { en: 'How can we reach you?', ar: 'كيف نتواصل معك؟' },
  labels: {
    service: { en: 'Service required (select all that apply)', ar: 'الخدمة المطلوبة (اختر ما يناسب)' },
    ptype: { en: 'Project type', ar: 'نوع المشروع' },
    city: { en: 'Project city / region', ar: 'مدينة / منطقة المشروع' },
    location: { en: 'Site location / district / coordinates (optional)', ar: 'موقع المشروع / الحي / الإحداثيات (اختياري)' },
    qty: { en: 'Approximate size', ar: 'الحجم التقريبي' },
    unit: { en: 'Unit', ar: 'الوحدة' },
    budget: { en: 'Estimated budget', ar: 'الميزانية التقديرية' },
    start: { en: 'Expected start', ar: 'موعد البدء المتوقع' },
    docs: { en: 'Project readiness', ar: 'جاهزية المشروع' },
    scope: { en: 'Scope of work', ar: 'نطاق العمل' },
    name: { en: 'Full name', ar: 'الاسم الكامل' },
    company: { en: 'Company / entity name (optional)', ar: 'اسم الشركة / الجهة (اختياري)' },
    phone: { en: 'Mobile number (e.g. 05X XXX XXXX)', ar: 'رقم الجوال (مثال: 05X XXX XXXX)' },
    email: { en: 'Email (optional)', ar: 'البريد الإلكتروني (اختياري)' },
    contactm: { en: 'Preferred contact method', ar: 'طريقة التواصل المفضلة' },
    notes: { en: 'Anything else we should know? (access, working hours, permits, special specifications…)', ar: 'هل هناك ملاحظات أخرى؟ (الوصول، ساعات العمل، التصاريح، مواصفات خاصة…)' },
  },
  options: {
    services: [
      { en: 'Road construction & new roads', ar: 'إنشاء الطرق والشوارع الجديدة' },
      { en: 'Asphalt paving & resurfacing', ar: 'سفلتة الطرق وإعادة التأهيل' },
      { en: 'Sidewalks, curbs & interlock paving', ar: 'الأرصفة والبردورات والإنترلوك' },
      { en: 'Earthworks, excavation & backfilling', ar: 'أعمال الحفر والردم والتسوية' },
      { en: 'Infrastructure & utilities (storm, ducts, lighting)', ar: 'البنية التحتية والخدمات (تصريف، مواسير، إنارة)' },
      { en: 'Parking lots & industrial yards', ar: 'المواقف والساحات الصناعية' },
      { en: 'Road maintenance & pothole repair', ar: 'صيانة الطرق وإصلاح الحفر' },
      { en: 'Line marking, signs & safety barriers', ar: 'الدهانات المرورية واللوحات والحواجز' },
      { en: 'Supply of road materials (asphalt, aggregates, base)', ar: 'توريد مواد الطرق (أسفلت، ركام، طبقات أساس)' },
    ],
    ptype: [
      { en: 'Government / municipal (Balady, Etimad tender)', ar: 'حكومي / بلدي (بلدي، منافسة اعتماد)' },
      { en: 'Giga-project / Vision 2030 subcontract', ar: 'مشروع كبرى / مقاولة من الباطن لرؤية 2030' },
      { en: 'Real-estate developer / compound', ar: 'مطوّر عقاري / مجمع سكني' },
      { en: 'Industrial, logistics or oil & gas site', ar: 'موقع صناعي أو لوجستي أو نفط وغاز' },
      { en: 'Commercial (mall, hotel, office)', ar: 'تجاري (مول، فندق، مكاتب)' },
      { en: 'Private villa / farm / rest house', ar: 'فيلا / مزرعة / استراحة خاصة' },
    ],
    cities: [
      { en: 'Riyadh', ar: 'الرياض' },
      { en: 'Jeddah', ar: 'جدة' },
      { en: 'Makkah', ar: 'مكة المكرمة' },
      { en: 'Madinah', ar: 'المدينة المنورة' },
      { en: 'Dammam / Khobar / Dhahran', ar: 'الدمام / الخبر / الظهران' },
      { en: 'Jubail / Yanbu (industrial cities)', ar: 'الجبيل / ينبع (المدن الصناعية)' },
      { en: 'Qassim', ar: 'القصيم' },
      { en: 'Tabuk / NEOM', ar: 'تبوك / نيوم' },
      { en: 'Abha / Asir', ar: 'أبها / عسير' },
      { en: 'Hail', ar: 'حائل' },
      { en: 'Jazan / Najran', ar: 'جازان / نجران' },
      { en: 'Other city', ar: 'مدينة أخرى' },
    ],
    unit: [
      { en: 'm² (area)', ar: 'م² (مساحة)' },
      { en: 'km (road length)', ar: 'كم (طول الطريق)' },
      { en: 'm (linear metres)', ar: 'م (متر طولي)' },
      { en: 'Not known yet', ar: 'غير معروف بعد' },
    ],
    budget: [
      { en: 'Under SAR 100,000', ar: 'أقل من 100,000 ريال' },
      { en: 'SAR 100,000 – 500,000', ar: '100,000 – 500,000 ريال' },
      { en: 'SAR 500,000 – 2 million', ar: '500,000 – 2 مليون ريال' },
      { en: 'SAR 2 – 10 million', ar: '2 – 10 مليون ريال' },
      { en: 'Above SAR 10 million', ar: 'أكثر من 10 مليون ريال' },
      { en: 'Not sure – please advise', ar: 'غير متأكد – يرجى التوجيه' },
    ],
    start: [
      { en: 'Immediately', ar: 'فوراً' },
      { en: 'Within 1 month', ar: 'خلال شهر' },
      { en: '1 – 3 months', ar: 'من 1 إلى 3 أشهر' },
      { en: '3 – 6 months', ar: 'من 3 إلى 6 أشهر' },
      { en: 'Planning stage only', ar: 'مرحلة التخطيط فقط' },
    ],
    docs: [
      { en: 'I have drawings / BOQ ready', ar: 'لدي مخططات / جدول كميات' },
      { en: 'Site visit & measurement needed', ar: 'أحتاج زيارة موقع وحصر كميات' },
      { en: 'Design / consultant required', ar: 'أحتاج تصميماً / استشارياً' },
      { en: 'Land is cleared and ready', ar: 'الأرض جاهزة ومسوّاة' },
    ],
    scope: [
      { en: 'Full turnkey (materials + labour + equipment)', ar: 'متكامل (مواد + عمالة + معدات)' },
      { en: 'Supply & install only', ar: 'توريد وتنفيذ فقط' },
      { en: 'Equipment & operators rental', ar: 'تأجير معدات مع مشغّلين' },
      { en: 'Labour only (client supplies materials)', ar: 'عمالة فقط (المواد من العميل)' },
    ],
    contactm: [
      { en: 'Phone call', ar: 'اتصال هاتفي' },
      { en: 'WhatsApp', ar: 'واتساب' },
      { en: 'Email', ar: 'بريد إلكتروني' },
    ],
  },
  next: { en: 'Next', ar: 'التالي' }, back: { en: 'Back', ar: 'رجوع' }, submit: { en: 'Send quote request', ar: 'إرسال طلب العرض' },
  needService: { en: 'Please select at least one service.', ar: 'يرجى اختيار خدمة واحدة على الأقل.' },
  consent: { en: 'I agree to be contacted about this request.', ar: 'أوافق على التواصل معي بخصوص هذا الطلب.' },
  okTitle: { en: 'Request received – thank you!', ar: 'تم استلام طلبك – شكراً لك!' },
  okText: { en: 'Our estimating team will contact you within one working day. For urgent requests please call or WhatsApp us.', ar: 'سيتواصل معك فريق التسعير خلال يوم عمل واحد. للطلبات العاجلة يرجى الاتصال أو مراسلتنا عبر واتساب.' },
  perks: [
    { icon: 'clock', t: { en: 'Reply in 1 working day', ar: 'رد خلال يوم عمل' }, d: { en: 'Fast, itemised offers.', ar: 'عروض سريعة ومفصّلة.' } },
    { icon: 'licence', t: { en: 'Licensed & registered', ar: 'مرخّصة ومسجّلة' }, d: { en: 'Valid CR, VAT and municipal licence.', ar: 'سجل تجاري وضريبي ورخصة بلدية سارية.' } },
    { icon: 'shield', t: { en: 'Safety first', ar: 'السلامة أولاً' }, d: { en: 'HSE-compliant crews on every site.', ar: 'فرق ملتزمة بالسلامة في كل موقع.' } },
    { icon: 'check', t: { en: 'SAR pricing, VAT clear', ar: 'أسعار بالريال وضريبة واضحة' }, d: { en: 'No hidden costs.', ar: 'بدون تكاليف مخفية.' } },
  ],
};

export const scenes = {
  title: { en: 'Road Construction in Motion', ar: 'أعمال الطرق أثناء التنفيذ' },
  sub: { en: 'Watch how a road is built – from the first cut to the final line.', ar: 'شاهد كيف يُبنى الطريق – من أول حفر إلى آخر خط.' },
  items: [
    { video: '/video/scene-paving.mp4', t: { en: 'Asphalt Paving', ar: 'فرش الأسفلت' }, d: { en: 'The paver lays a smooth, even mat of hot asphalt while trucks feed it and rollers compact behind.', ar: 'تفرش الفرادة طبقة أسفلت ساخنة ناعمة ومتساوية بينما تغذيها الشاحنات وتدمكها الحدلات خلفها.' } },
    { video: '/video/scene-excavation.mp4', t: { en: 'Excavation & Earthworks', ar: 'الحفر والتسوية' }, d: { en: 'Excavators cut to level and load tipper trucks – the foundation of every durable road.', ar: 'تحفر الحفارات حتى المنسوب المطلوب وتحمّل القلابات – أساس كل طريق متين.' } },
    { video: '/video/scene-finishing.mp4', t: { en: 'Finishing & Line Marking', ar: 'التشطيب والدهانات المرورية' }, d: { en: 'Signs, lighting and crisp lane markings complete a safe road ready for traffic.', ar: 'اللوحات والإنارة وخطوط المسارات الواضحة تكمل طريقاً آمناً جاهزاً للمرور.' } },
  ],
};

export const work3d = {
  title: { en: "Our Work in 3D", ar: "أعمالنا بتقنية ثلاثية الأبعاد" },
  sub: { en: "Real photos from our Makkah sites – drag, click or let it play.", ar: "صور حقيقية من مواقعنا في مكة – اسحب أو انقر أو دعها تعمل تلقائياً." },
  live: { en: "ON SITE", ar: "من الموقع" },
  captions: [
    { en: "Paving the yard of a new logistics warehouse", ar: "سفلتة ساحة مستودع لوجستي جديد" },
    { en: "Motor grader and roller on a Makkah road base", ar: "جريدر ورصّة على طبقة أساس طريق في مكة" },
    { en: "Compaction train at work", ar: "منظومة الدمك أثناء العمل" },
    { en: "Our crew at the end of a paving shift", ar: "فريقنا في نهاية وردية السفلتة" },
    { en: "Safety-first teams on every site", ar: "فرق تلتزم بالسلامة في كل موقع" },
    { en: "The paving crew with the Vögele paver", ar: "فريق السفلتة مع فرادة Vögele" },
    { en: "Crew and paver on site", ar: "الفريق والفرادة في الموقع" },
    { en: "Dynamic Core on site", ar: "دايناميك كور في الموقع" },
    { en: "A smooth, even asphalt mat", ar: "طبقة أسفلت ناعمة ومتساوية" },
    { en: "Rollers on fresh asphalt", ar: "رصّات على الأسفلت الجديد" },
    { en: "The full paving train in action", ar: "منظومة السفلتة الكاملة أثناء العمل" },
  ],
};

export const trust = {
  title: {
    en: "Trusted. Certified. Accountable.",
    ar: "موثوقة. معتمدة. مسؤولة."
  },
  sub: {
    en: "Our approvals, certificates, clients and what they say about us.",
    ar: "اعتماداتنا وشهاداتنا وعملاؤنا وآراؤهم."
  },
  ui: {
    classification: {
      en: "Contractor Classification",
      ar: "تصنيف المقاولين"
    },
    grade: {
      en: "Grade",
      ar: "الدرجة"
    },
    field: {
      en: "Field",
      ar: "المجال"
    },
    number: {
      en: "Certificate No.",
      ar: "رقم الشهادة"
    },
    expiry: {
      en: "Valid until",
      ar: "سارية حتى"
    },
    certs: {
      en: "Certificates & Memberships",
      ar: "الشهادات والعضويات"
    },
    clients: {
      en: "Clients & Partners",
      ar: "العملاء والشركاء"
    },
    voices: {
      en: "What clients say",
      ar: "آراء العملاء"
    },
    hse: {
      en: "Safety performance",
      ar: "أداء السلامة"
    }
  },
  classification: {
    grade: "",
    status: {
      en: "Application in progress – Ministry of Municipalities and Housing contractor classification",
      ar: "الطلب قيد المعالجة – تصنيف المقاولين لدى وزارة البلديات والإسكان"
    },
    field: {
      en: "Roads & Infrastructure",
      ar: "الطرق والبنية التحتية"
    },
    number: "",
    expiry: ""
  },
  certs: [
    {
      t: { en: "ISO 9001 – Quality Management", ar: "ISO 9001 – إدارة الجودة" },
      issuer: { en: "", ar: "" },
      no: "",
      expiry: "",
      img: ""
    },
    {
      t: { en: "ISO 14001 – Environmental Management", ar: "ISO 14001 – الإدارة البيئية" },
      issuer: { en: "", ar: "" },
      no: "",
      expiry: "",
      img: ""
    },
    {
      t: { en: "ISO 45001 – Occupational Health & Safety", ar: "ISO 45001 – الصحة والسلامة المهنية" },
      issuer: { en: "", ar: "" },
      no: "",
      expiry: "",
      img: ""
    },
    {
      t: {
        en: "",
        ar: ""
      },
      issuer: {
        en: "",
        ar: ""
      },
      no: "",
      expiry: "",
      img: ""
    }
  ],
  clients: [
    {
      name: {
        en: "",
        ar: ""
      },
      logo: ""
    }
  ],
  testimonials: [
    {
      name: "",
      role: {
        en: "",
        ar: ""
      },
      quote: {
        en: "",
        ar: ""
      }
    }
  ],
  hse: [
    {
      value: "",
      label: {
        en: "",
        ar: ""
      }
    }
  ]
};

export const cases = {
  title: {
    en: "Featured Projects",
    ar: "مشاريع مختارة"
  },
  sub: {
    en: "Selected works from our sites in Makkah Province.",
    ar: "أعمال مختارة من مواقعنا في منطقة مكة المكرمة."
  },
  ui: {
    loc: {
      en: "Location",
      ar: "الموقع"
    },
    scope: {
      en: "Scope",
      ar: "نطاق العمل"
    },
    more: {
      en: "All projects",
      ar: "كل المشاريع"
    }
  },
  items: [
    {
      t: {
        en: "Open-site road & yard paving",
        ar: "سفلتة طرق وساحات في موقع مفتوح"
      },
      loc: {
        en: "Makkah Province",
        ar: "منطقة مكة المكرمة"
      },
      type: {
        en: "Roads",
        ar: "طرق"
      },
      d: {
        en: "A full paving train – motor grader, skid-steer, tracked Vögele paver, tandem and pneumatic rollers – preparing the base and laying asphalt over a large open site.",
        ar: "منظومة سفلتة متكاملة – جريدر ولودر صغير وفرادة Vögele مجنزرة ورصّات ثنائية وهوائية – لتجهيز الطبقة الأساسية وفرش الأسفلت على موقع مفتوح واسع."
      },
      scope: [
        {
          en: "Base preparation and grading",
          ar: "تجهيز وتسوية الطبقة الأساسية"
        },
        {
          en: "Tack coat",
          ar: "رش طبقة الالتصاق"
        },
        {
          en: "Asphalt laying with tracked paver",
          ar: "فرش الأسفلت بفرادة مجنزرة"
        },
        {
          en: "Tandem & pneumatic compaction",
          ar: "دمك بالرصّات الثنائية والهوائية"
        }
      ],
      photos: [
        photo(28),
        photo(30),
        photo(29),
        photo(21)
      ]
    },
    {
      t: {
        en: "Logistics warehouse yard paving",
        ar: "سفلتة ساحة مستودع لوجستي"
      },
      loc: {
        en: "Makkah",
        ar: "مكة المكرمة"
      },
      type: {
        en: "Industrial",
        ar: "صناعي"
      },
      d: {
        en: "Heavy-duty paving of the yard and access areas around a large steel-frame warehouse, delivered with our own paver, rollers and skid-steer.",
        ar: "سفلتة للأحمال الثقيلة لساحة ومناطق الوصول حول مستودع هيكل معدني كبير، بمعدات الشركة من فرادة ورصّات ولودر صغير."
      },
      scope: [
        {
          en: "Yard and access-road paving",
          ar: "سفلتة الساحة وطرق الوصول"
        },
        {
          en: "Heavy-vehicle build-up",
          ar: "طبقات رصف للمركبات الثقيلة"
        },
        {
          en: "Compaction to specification",
          ar: "دمك وفق المواصفات"
        }
      ],
      photos: [
        photo(18),
        photo(9),
        photo(8)
      ]
    },
    {
      t: {
        en: "Factory yard paving",
        ar: "سفلتة ساحة مصنع"
      },
      loc: {
        en: "Makkah",
        ar: "مكة المكرمة"
      },
      type: {
        en: "Industrial",
        ar: "صناعي"
      },
      d: {
        en: "Paving works inside an operating industrial facility, coordinating pavers and tipper trucks around live site activity.",
        ar: "أعمال سفلتة داخل منشأة صناعية قائمة، مع تنسيق الفرادات وقلابات التوريد حول حركة العمل في الموقع."
      },
      scope: [
        {
          en: "Phased working around site traffic",
          ar: "عمل على مراحل حول حركة الموقع"
        },
        {
          en: "Asphalt supply by tipper trucks",
          ar: "توريد الأسفلت بشاحنات القلاب"
        },
        {
          en: "Smooth, uniform finish",
          ar: "سطح ناعم ومتجانس"
        }
      ],
      photos: [
        photo(4),
        photo(8),
        photo(3)
      ]
    }
  ]
};

export const legal = {
  privacy: {
    title: {
      en: "Privacy Policy",
      ar: "سياسة الخصوصية"
    },
    updated: {
      en: "Last updated: December 2026",
      ar: "آخر تحديث: ديسمبر 2026"
    },
    sections: [
      {
        h: {
          en: "Who we are",
          ar: "من نحن"
        },
        p: {
          en: "This website is operated by Dynamic Core Contracting Company, Makkah, Saudi Arabia (CR 7053180563). We act as the controller of the personal data you send us through this website.",
          ar: "يُدار هذا الموقع بواسطة شركة دايناميك كور للمقاولات، مكة المكرمة، المملكة العربية السعودية (سجل تجاري 7053180563). ونعمل كجهة تحكم في البيانات الشخصية التي ترسلها إلينا عبر هذا الموقع."
        }
      },
      {
        h: {
          en: "What we collect",
          ar: "ما الذي نجمعه"
        },
        p: {
          en: "Only what you choose to give us in the contact and quote forms: your name, company, phone number, email address and the project details or message you write. If you accept optional analytics cookies, anonymous usage data such as pages viewed and device type is also collected (see Cookies below).",
          ar: "فقط ما تختار تقديمه في نماذج التواصل وطلب عرض السعر: الاسم والشركة ورقم الجوال والبريد الإلكتروني وتفاصيل المشروع أو الرسالة. وإذا وافقت على ملفات التحليلات الاختيارية فسنجمع أيضاً بيانات استخدام مجهولة مثل الصفحات المعروضة ونوع الجهاز (انظر ملفات تعريف الارتباط أدناه)."
        }
      },
      {
        h: {
          en: "How we use it",
          ar: "كيف نستخدمها"
        },
        p: {
          en: "To respond to your enquiry, prepare quotations and manage the resulting business relationship. We do not sell your data.",
          ar: "للرد على استفسارك وإعداد عروض الأسعار وإدارة علاقة العمل الناتجة. لا نبيع بياناتك."
        }
      },
      {
        h: {
          en: "Storage and sharing",
          ar: "التخزين والمشاركة"
        },
        p: {
          en: "Your enquiry is stored securely on our website system and may be emailed to our team. We share data only with service providers needed to run the website, or when required by Saudi law.",
          ar: "تُخزَّن استفساراتك بشكل آمن في نظام الموقع وقد تُرسل بالبريد الإلكتروني إلى فريقنا. لا نشارك البيانات إلا مع مزوّدي الخدمة اللازمين لتشغيل الموقع أو عند اشتراط النظام السعودي ذلك."
        }
      },
      {
        h: {
          en: "Your rights",
          ar: "حقوقك"
        },
        p: {
          en: "Under the Saudi Personal Data Protection Law (PDPL) you may ask to access, correct or delete your data. Contact us using the details on the Contact page.",
          ar: "بموجب نظام حماية البيانات الشخصية في المملكة يحق لك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها. تواصل معنا عبر بيانات صفحة التواصل."
        }
      },
      {
        h: {
          en: "Cookies",
          ar: "ملفات تعريف الارتباط"
        },
        p: {
          en: "The site stores your language choice in your browser. If analytics is enabled, anonymous analytics cookies (for example Google Analytics) are set only after you accept them in the cookie banner. You can change your choice at any time from Cookie settings in the footer.",
          ar: "يخزّن الموقع اختيارك للغة في متصفحك. وإذا كانت التحليلات مفعّلة فلا تُضبط ملفات التحليلات المجهولة (مثل Google Analytics) إلا بعد موافقتك عليها في شريط الكوكيز، ويمكنك تغيير اختيارك في أي وقت من إعدادات الكوكيز في أسفل الصفحة."
        }
      },
      {
        h: { en: "Job applications", ar: "طلبات التوظيف" },
        p: { en: "If you apply through the Careers page we collect your name, contact details, experience and the CV you upload. We use them only to assess your application and contact you about roles. CVs are stored privately and can be opened only by authorised staff.", ar: "عند التقديم عبر صفحة الوظائف نجمع اسمك وبيانات التواصل وخبرتك والسيرة الذاتية التي ترفعها. نستخدمها فقط لتقييم طلبك والتواصل معك بشأن الوظائف. تُحفظ السير الذاتية بشكل خاص ولا يطّلع عليها إلا الموظفون المخوّلون." }
      },
      {
        h: { en: "Reviews and testimonials", ar: "التقييمات وآراء العملاء" },
        p: { en: "If you send us a review, it is shown on the website only after our team approves it and only if you agreed to its publication when you sent it. You can ask us to remove it at any time.", ar: "إذا أرسلت لنا تقييماً فلن يُعرض على الموقع إلا بعد موافقة فريقنا وبشرط موافقتك على نشره عند الإرسال. ويمكنك طلب إزالته في أي وقت." }
      },
      {
        h: { en: "Retention and security", ar: "الاحتفاظ بالبيانات وأمنها" },
        p: { en: "We keep your data only as long as needed for the purposes above and for legal, tax and accounting requirements, then delete or anonymise it. Access is limited to authorised staff through password-protected accounts, and we use reasonable technical measures to protect it. No online system can be guaranteed completely secure.", ar: "نحتفظ ببياناتك فقط للمدة اللازمة للأغراض المذكورة أعلاه وللمتطلبات النظامية والضريبية والمحاسبية، ثم نحذفها أو نجعلها مجهولة. يقتصر الوصول إليها على الموظفين المخوّلين عبر حسابات محمية بكلمة مرور، ونستخدم إجراءات تقنية معقولة لحمايتها. ولا يمكن ضمان أمان أي نظام إلكتروني بشكل مطلق." }
      },
      {
        h: { en: "Transfers outside the Kingdom", ar: "النقل خارج المملكة" },
        p: { en: "Our website system stores your enquiries on the servers used to host it. If you accept optional analytics cookies, the analytics provider (for example Google or Meta) may process anonymous usage data outside Saudi Arabia, in line with their own policies and applicable law.", ar: "يخزّن نظام موقعنا استفساراتك على الخوادم المستخدمة لاستضافته. وإذا وافقت على ملفات التحليلات الاختيارية فقد يعالج مزوّد التحليلات (مثل Google أو Meta) بيانات استخدام مجهولة خارج المملكة وفق سياساته والأنظمة المعمول بها." }
      },
      {
        h: { en: "Questions and complaints", ar: "الاستفسارات والشكاوى" },
        p: { en: "For any privacy question or request, contact us using the details on the Contact page. If you are not satisfied with our response you may contact the Saudi Data and AI Authority (SDAIA), the regulator for the Personal Data Protection Law.", ar: "لأي استفسار أو طلب يتعلق بالخصوصية تواصل معنا عبر بيانات صفحة التواصل. وإذا لم تكن راضياً عن ردنا فيمكنك التواصل مع الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) بصفتها الجهة المنظمة لنظام حماية البيانات الشخصية." }
      },
      {
        h: { en: "Changes to this policy", ar: "تغييرات هذه السياسة" },
        p: { en: "We may update this policy from time to time. The date at the top shows when it was last changed.", ar: "قد نحدّث هذه السياسة من وقت لآخر. ويبيّن التاريخ في أعلى الصفحة آخر تعديل." }
      }
    ]
  },
  terms: {
    title: {
      en: "Terms of Use",
      ar: "شروط الاستخدام"
    },
    updated: {
      en: "Last updated: December 2026",
      ar: "آخر تحديث: ديسمبر 2026"
    },
    sections: [
      {
        h: {
          en: "Use of this website",
          ar: "استخدام الموقع"
        },
        p: {
          en: "The content of this website is provided for general information about our services. By using it you agree to these terms.",
          ar: "يُقدَّم محتوى هذا الموقع كمعلومات عامة عن خدماتنا. باستخدامك له فإنك توافق على هذه الشروط."
        }
      },
      {
        h: {
          en: "Quotations",
          ar: "عروض الأسعار"
        },
        p: {
          en: "Submitting a quote request does not create a contract. Any offer we send is valid for the period stated in it and is subject to a site visit, drawings and final scope.",
          ar: "إرسال طلب عرض سعر لا يُنشئ عقداً. أي عرض نرسله يسري للمدة المذكورة فيه ويخضع لزيارة الموقع والمخططات ونطاق العمل النهائي."
        }
      },
      {
        h: {
          en: "Intellectual property",
          ar: "الملكية الفكرية"
        },
        p: {
          en: "The name, logo, photographs and text are the property of Dynamic Core Contracting Company and may not be reused without written permission.",
          ar: "الاسم والشعار والصور والنصوص مملوكة لشركة دايناميك كور للمقاولات ولا يجوز إعادة استخدامها دون إذن كتابي."
        }
      },
      {
        h: {
          en: "Liability",
          ar: "المسؤولية"
        },
        p: {
          en: "We take care to keep information accurate but do not guarantee it is complete or error-free. Project specifications are always governed by the signed contract.",
          ar: "نحرص على دقة المعلومات لكننا لا نضمن اكتمالها أو خلوها من الأخطاء. وتحكم المواصفات دائماً العقود الموقّعة."
        }
      },
      {
        h: {
          en: "Governing law",
          ar: "النظام الواجب التطبيق"
        },
        p: {
          en: "These terms are governed by the laws of the Kingdom of Saudi Arabia.",
          ar: "تخضع هذه الشروط لأنظمة المملكة العربية السعودية."
        }
      },
      {
        h: { en: "Acceptable use", ar: "الاستخدام المقبول" },
        p: { en: "You agree not to misuse the website: no attempts to gain unauthorised access, disrupt it, send harmful code, or submit false or misleading information through our forms.", ar: "توافق على عدم إساءة استخدام الموقع: لا محاولات للوصول غير المصرّح به أو تعطيله أو إرسال شيفرات ضارة أو تقديم معلومات كاذبة أو مضلّلة عبر نماذجنا." }
      },
      {
        h: { en: "Third-party services", ar: "خدمات الأطراف الثالثة" },
        p: { en: "The website may link to or use third-party services such as WhatsApp, maps or analytics. Those services have their own terms and privacy policies, and we are not responsible for them.", ar: "قد يرتبط الموقع بخدمات أطراف ثالثة أو يستخدمها مثل واتساب والخرائط والتحليلات. ولهذه الخدمات شروطها وسياسات خصوصيتها، ولسنا مسؤولين عنها." }
      },
      {
        h: { en: "Changes", ar: "التعديلات" },
        p: { en: "We may update these terms and the website at any time. Continued use after a change means you accept the updated terms.", ar: "يجوز لنا تحديث هذه الشروط والموقع في أي وقت. ويعني استمرارك في الاستخدام بعد التعديل قبولك للشروط المحدّثة." }
      },
    ]
  },
  ui: {
    privacy: {
      en: "Privacy Policy",
      ar: "سياسة الخصوصية"
    },
    terms: {
      en: "Terms of Use",
      ar: "شروط الاستخدام"
    },
    agree: {
      en: "By sending this form you agree to our",
      ar: "بإرسال هذا النموذج فإنك توافق على"
    },
    and: {
      en: "and",
      ar: "و"
    },
    notfound: {
      en: "Page not found",
      ar: "الصفحة غير موجودة"
    },
    notfoundText: {
      en: "The page you are looking for does not exist or has moved.",
      ar: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها."
    },
    home: {
      en: "Back to home",
      ar: "العودة للرئيسية"
    },
    profile: {
      en: "Download company profile",
      ar: "تحميل ملف الشركة"
    },
    skip: {
      en: "Skip to content",
      ar: "تخطي إلى المحتوى"
    }
  }
};

export const seo = {
  suffix: {
    en: " | Dynamic Core",
    ar: " | دايناميك كور"
  },
  pages: {
    review: { title: { en: "Share your feedback", ar: "شاركنا رأيك" }, desc: { en: "Worked with Dynamic Core? Leave a review of our road construction work.", ar: "تعاملت مع دايناميك كور؟ اترك تقييماً لأعمالنا في إنشاء الطرق." } },
    careers: { title: { en: "Careers", ar: "الوظائف" }, desc: { en: "Join Dynamic Core – open positions and CV submission for road construction professionals in Makkah.", ar: "انضم إلى دايناميك كور – الوظائف الشاغرة وإرسال السيرة الذاتية لمحترفي إنشاء الطرق في مكة المكرمة." } },
    home: {
      title: {
        en: "Home",
        ar: "الرئيسية"
      },
      desc: {
        en: "Roads, asphalt paving and infrastructure contractor in Makkah. Own paving fleet, licensed and Vision 2030 aligned.",
        ar: "مقاول طرق وسفلتة وبنية تحتية في مكة المكرمة. أسطول سفلتة خاص، مرخصة ومتوافقة مع رؤية 2030."
      }
    },
    about: {
      title: {
        en: "About Us",
        ar: "عن الشركة"
      },
      desc: {
        en: "Who we are, our vision, goals, values and safety commitments.",
        ar: "من نحن ورؤيتنا وأهدافنا وقيمنا والتزاماتنا بالسلامة."
      }
    },
    services: {
      title: {
        en: "Services",
        ar: "خدماتنا"
      },
      desc: {
        en: "Road construction, asphalt paving, earthworks, sidewalks, line marking, maintenance and equipment hire in Makkah and across Saudi Arabia.",
        ar: "إنشاء الطرق والسفلتة والأعمال الترابية والأرصفة والدهانات المرورية والصيانة وتأجير المعدات في مكة المكرمة وأنحاء المملكة."
      }
    },
    projects: {
      title: {
        en: "Projects",
        ar: "أعمالنا"
      },
      desc: {
        en: "Photos and featured projects from our road and yard paving sites.",
        ar: "صور ومشاريع مختارة من مواقع سفلتة الطرق والساحات."
      }
    },
    equipment: {
      title: {
        en: "Equipment",
        ar: "المعدات"
      },
      desc: {
        en: "Our fleet: Vögele paver, tandem and pneumatic rollers, bitumen distributor, skid-steer and tipper trucks.",
        ar: "أسطولنا: فرادة Vögele ورصّات ثنائية وهوائية وشاحنة رش بيتومين ولودر صغير وقلابات."
      }
    },
    credentials: {
      title: {
        en: "Credentials",
        ar: "الشهادات"
      },
      desc: {
        en: "Commercial registration, VAT, municipal licence and national address of Dynamic Core.",
        ar: "السجل التجاري والضريبة ورخصة البلدية والعنوان الوطني لدايناميك كور."
      }
    },
    quote: {
      title: {
        en: "Request a Quote",
        ar: "اطلب عرض سعر"
      },
      desc: {
        en: "Tell us about your road, paving or infrastructure project and get an itemised quotation in SAR within one working day.",
        ar: "أخبرنا عن مشروعك للطرق أو السفلتة أو البنية التحتية واحصل على عرض سعر مفصل بالريال خلال يوم عمل."
      }
    },
    contact: {
      title: {
        en: "Contact Us",
        ar: "تواصل معنا"
      },
      desc: {
        en: "Contact Dynamic Core Contracting Company in Makkah – address, phone, WhatsApp and message form.",
        ar: "تواصل مع شركة دايناميك كور للمقاولات في مكة المكرمة – العنوان والهاتف وواتساب ونموذج الرسالة."
      }
    },
    privacy: {
      title: {
        en: "Privacy Policy",
        ar: "سياسة الخصوصية"
      },
      desc: {
        en: "How Dynamic Core handles the personal data you send through this website.",
        ar: "كيف تتعامل دايناميك كور مع البيانات الشخصية التي ترسلها عبر الموقع."
      }
    },
    terms: {
      title: {
        en: "Terms of Use",
        ar: "شروط الاستخدام"
      },
      desc: {
        en: "Terms of use of the Dynamic Core website.",
        ar: "شروط استخدام موقع دايناميك كور."
      }
    }
  }
};

export const tracking = {
  ga4: "",
  metaPixel: "",
  ui: {
    title: {
      en: "Cookies & analytics",
      ar: "ملفات الارتباط والتحليلات"
    },
    text: {
      en: "We use anonymous analytics cookies to understand how the site is used and improve it. They are only set if you accept.",
      ar: "نستخدم ملفات تحليلات مجهولة لفهم استخدام الموقع وتحسينه. لا تُفعَّل إلا بموافقتك."
    },
    accept: {
      en: "Accept",
      ar: "موافق"
    },
    reject: {
      en: "Decline",
      ar: "رفض"
    },
    settings: {
      en: "Cookie settings",
      ar: "إعدادات الكوكيز"
    }
  }
};

export const careers = {
  title: {
    en: "Careers",
    ar: "الوظائف"
  },
  sub: {
    en: "Build the Kingdom’s roads with us.",
    ar: "ابنِ طرق المملكة معنا."
  },
  intro: {
    en: "Dynamic Core is growing. We are looking for engineers, foremen, equipment operators and skilled crews who take pride in safe, quality work.",
    ar: "تنمو دايناميك كور باستمرار، ونبحث عن مهندسين ومشرفين ومشغّلي معدات وفرق ماهرة تعتز بالعمل الآمن والجودة."
  },
  whyTitle: {
    en: "Why work with us",
    ar: "لماذا تعمل معنا"
  },
  why: [
    {
      icon: "shield",
      t: {
        en: "Safety first",
        ar: "السلامة أولاً"
      },
      d: {
        en: "Proper PPE, briefings and supervision on every site.",
        ar: "معدات وقاية وإحاطات وإشراف في كل موقع."
      }
    },
    {
      icon: "gear",
      t: {
        en: "Modern equipment",
        ar: "معدات حديثة"
      },
      d: {
        en: "Work with Vögele pavers and modern rollers.",
        ar: "اعمل على فرادات Vögele ورصّات حديثة."
      }
    },
    {
      icon: "team",
      t: {
        en: "Real growth",
        ar: "نمو حقيقي"
      },
      d: {
        en: "A young company where good people grow quickly.",
        ar: "شركة ناشئة ينمو فيها أصحاب الكفاءة بسرعة."
      }
    },
    {
      icon: "pin",
      t: {
        en: "Based in Makkah",
        ar: "مقرنا في مكة"
      },
      d: {
        en: "Projects across Makkah Province.",
        ar: "مشاريع في أنحاء منطقة مكة المكرمة."
      }
    }
  ],
  openingsTitle: {
    en: "Open positions",
    ar: "الوظائف المتاحة"
  },
  openings: [
    { t: { en: "", ar: "" }, loc: { en: "", ar: "" }, type: { en: "", ar: "" }, d: { en: "", ar: "" }, req: [ { en: "", ar: "" } ] }
  ],
  ui: {
    apply: {
      en: "Apply now",
      ar: "قدّم الآن"
    },
    formTitle: {
      en: "Apply or send your CV",
      ar: "قدّم أو أرسل سيرتك الذاتية"
    },
    position: {
      en: "Position",
      ar: "الوظيفة"
    },
    general: {
      en: "General application",
      ar: "طلب عام"
    },
    name: {
      en: "Full name",
      ar: "الاسم الكامل"
    },
    phone: {
      en: "Mobile number",
      ar: "رقم الجوال"
    },
    email: {
      en: "Email (optional)",
      ar: "البريد الإلكتروني (اختياري)"
    },
    exp: {
      en: "Years of experience",
      ar: "سنوات الخبرة"
    },
    city: {
      en: "Current city",
      ar: "المدينة الحالية"
    },
    cv: {
      en: "CV (PDF or Word, max 5 MB)",
      ar: "السيرة الذاتية (PDF أو Word، حتى 5 ميجا)"
    },
    msg: {
      en: "Tell us about yourself",
      ar: "عرّفنا بنفسك"
    },
    send: {
      en: "Send application",
      ar: "إرسال الطلب"
    },
    okTitle: {
      en: "Application received – thank you!",
      ar: "تم استلام طلبك – شكراً لك!"
    },
    okText: {
      en: "Our team will review it and contact you if there is a suitable role.",
      ar: "سيراجع فريقنا طلبك ويتواصل معك عند توفر وظيفة مناسبة."
    },
    none: {
      en: "There are no open positions right now – but we always welcome strong CVs.",
      ar: "لا توجد وظائف شاغرة حالياً – لكننا نرحب دائماً بالسير الذاتية المميزة."
    },
    hiring: {
      en: "We are hiring",
      ar: "نحن نوظّف"
    },
    view: {
      en: "View open positions",
      ar: "عرض الوظائف"
    },
    req: {
      en: "Requirements",
      ar: "المتطلبات"
    }
  }
};

export const reviews = {
  title: {
    en: "Share your feedback",
    ar: "شاركنا رأيك"
  },
  sub: {
    en: "Worked with Dynamic Core? Tell us how we did.",
    ar: "تعاملت مع دايناميك كور؟ أخبرنا برأيك."
  },
  intro: {
    en: "Your feedback helps us improve and helps other clients choose with confidence. Reviews are checked by our team before anything is shown on the website.",
    ar: "رأيك يساعدنا على التحسّن ويساعد العملاء الآخرين على الاختيار بثقة. تتم مراجعة التقييمات من فريقنا قبل نشر أي شيء على الموقع."
  },
  ui: {
    name: {
      en: "Your name",
      ar: "اسمك"
    },
    company: {
      en: "Company (optional)",
      ar: "الشركة (اختياري)"
    },
    role: {
      en: "Your role (optional)",
      ar: "منصبك (اختياري)"
    },
    rating: {
      en: "Your rating",
      ar: "تقييمك"
    },
    msg: {
      en: "Your feedback (at least 10 characters)",
      ar: "رأيك (10 أحرف على الأقل)"
    },
    consent: {
      en: "I agree that my feedback, name and company may be shown on the Dynamic Core website.",
      ar: "أوافق على عرض رأيي واسمي وشركتي على موقع دايناميك كور."
    },
    send: {
      en: "Send feedback",
      ar: "إرسال الرأي"
    },
    okTitle: {
      en: "Thank you for your feedback!",
      ar: "شكراً لك على رأيك!"
    },
    okText: {
      en: "Our team will review it before it appears on the website.",
      ar: "سيراجعه فريقنا قبل ظهوره على الموقع."
    },
    link: {
      en: "Worked with us? Leave a review",
      ar: "تعاملت معنا؟ اترك تقييماً"
    }
  }
};

export const C = { company, site, ui, hero, home, about, safety, services, layers, faq, why: { items: why }, projects, projectsPreview, video, process, sectors, equipment, credentials, contact, quote, scenes, work3d, trust, cases, legal, seo, tracking, careers, reviews };

const clone = (v) => JSON.parse(JSON.stringify(v));
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

// Merge `src` into `target` in place. Arrays keep per-item defaults for fields the saved copy lacks.
export function deepApply(target, src) {
  for (const k of Object.keys(src || {})) {
    const s = src[k];
    const t = target[k];
    if (Array.isArray(s) && Array.isArray(t)) {
      const merged = s.map((item, i) => {
        if (isObj(item)) { const base = isObj(t[i]) ? clone(t[i]) : isObj(t[0]) ? blank(t[0]) : {}; deepApply(base, item); return base; }
        return item;
      });
      t.splice(0, t.length, ...merged);
    } else if (isObj(s) && isObj(t)) deepApply(t, s);
    else if (s === null && typeof t === 'string') target[k] = ''; // cleared field
    else if (s !== undefined && s !== null) target[k] = s;
  }
}

// Empty copy of an object's shape (used for "Add item" in the admin).
export function blank(v) {
  if (Array.isArray(v)) return [];
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
  return typeof v === 'number' ? 0 : typeof v === 'boolean' ? false : '';
}

const DEFAULTS = clone(C);
export const getDefaults = () => clone(DEFAULTS);
export const applyContent = (remote) => deepApply(C, remote || {});
