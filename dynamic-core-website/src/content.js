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
  items: [
    {
      icon: 'road',
      img: photo(12),
      t: { en: 'Roads & Highways', ar: 'الطرق والشوارع' },
      d: { en: 'Design-compliant construction of new roads, streets and junctions, from subgrade to final wearing course.', ar: 'إنشاء الطرق والشوارع والتقاطعات الجديدة وفق المواصفات، من الطبقة التأسيسية حتى طبقة السطح النهائية.' },
    },
    {
      icon: 'sidewalk',
      img: photo(6),
      t: { en: 'Sidewalks & Pavements', ar: 'الأرصفة والممرات' },
      d: { en: 'Pedestrian walkways, kerbs, interlock and paved areas built for durability and accessibility.', ar: 'ممرات المشاة والبردورات والبلاط المتشابك والمساحات المرصوفة بجودة ومتانة وسهولة وصول.' },
    },
    {
      icon: 'cone',
      img: photo(7),
      t: { en: 'Road Supplies', ar: 'مستلزمات الطرق' },
      d: { en: 'Supply and installation of road safety and finishing materials, signage and road furniture.', ar: 'توريد وتركيب مواد السلامة والتشطيب واللوحات الإرشادية وتجهيزات الطرق.' },
    },
    {
      icon: 'asphalt',
      img: photo(17),
      t: { en: 'Asphalt Paving', ar: 'أعمال السفلتة' },
      d: { en: 'Professional asphalt laying, compaction and surface treatment for smooth, long-lasting roads.', ar: 'فرش ودمك ومعالجة الأسفلت باحتراف للحصول على طرق ناعمة وطويلة العمر.' },
    },
    {
      icon: 'excavator',
      img: photo(5),
      t: { en: 'Earthworks & Excavation', ar: 'أعمال الحفر والردم' },
      d: { en: 'Site clearing, excavation, grading and compaction using modern heavy equipment.', ar: 'تجهيز المواقع والحفر والتسوية والدمك باستخدام معدات ثقيلة حديثة.' },
    },
    {
      icon: 'pipe',
      img: photo(9),
      t: { en: 'Infrastructure Works', ar: 'أعمال البنية التحتية' },
      d: { en: 'Utility corridors, drainage and supporting infrastructure that complete your road project.', ar: 'ممرات الخدمات وتصريف المياه والبنية الداعمة التي تكمل مشروع الطريق.' },
    },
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
    { t: { en: 'Asphalt Paving', ar: 'فرش الأسفلت' }, d: { en: 'The paver lays a smooth, even mat of hot asphalt while trucks feed it and rollers compact behind.', ar: 'تفرش الفرادة طبقة أسفلت ساخنة ناعمة ومتساوية بينما تغذيها الشاحنات وتدمكها الحدلات خلفها.' } },
    { t: { en: 'Excavation & Earthworks', ar: 'الحفر والتسوية' }, d: { en: 'Excavators cut to level and load tipper trucks – the foundation of every durable road.', ar: 'تحفر الحفارات حتى المنسوب المطلوب وتحمّل القلابات – أساس كل طريق متين.' } },
    { t: { en: 'Finishing & Line Marking', ar: 'التشطيب والدهانات المرورية' }, d: { en: 'Signs, lighting and crisp lane markings complete a safe road ready for traffic.', ar: 'اللوحات والإنارة وخطوط المسارات الواضحة تكمل طريقاً آمناً جاهزاً للمرور.' } },
  ],
};

export const C = { company, site, ui, hero, home, about, safety, services, layers, faq, why: { items: why }, projects, projectsPreview, video, process, sectors, equipment, credentials, contact, quote, scenes };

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
