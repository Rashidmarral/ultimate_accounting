// Which parts of the content each admin tab edits.
export const TABS = [
  { id: 'company', label: 'Company & Contact', icon: 'doc', keys: ['company', 'contact'], hint: 'Company numbers, address, phone, email, WhatsApp and social links. Phone / email / WhatsApp show on the website only when filled in.' },
  { id: 'home', label: 'Home Page', icon: 'road', keys: ['hero', 'home', 'process', 'sectors', 'why', 'layers', 'scenes', 'work3d', 'cases', 'faq'], hint: 'Hero video, headline, process steps, sectors, "why choose us", road-layers and FAQ.' },
  { id: 'quote', label: 'Quote Page', icon: 'tax', keys: ['quote'], hint: 'Texts and dropdown options of the Request-a-Quote form (services, cities, budgets, timelines…).' },
  { id: 'about', label: 'About Page', icon: 'team', keys: ['about', 'safety'], hint: 'Company story, vision, goals, values and safety commitments.' },
  { id: 'services', label: 'Services', icon: 'asphalt', keys: ['services'], hint: 'Each service with its photo, title and description.' },
  { id: 'equipment', label: 'Equipment', icon: 'excavator', keys: ['equipment'], hint: 'Machines with photo and description.' },
  { id: 'projects', label: 'Projects & Video', icon: 'image', keys: ['projects', 'projectsPreview', 'video'], hint: 'Titles of the projects page and the "see our crews at work" video block.' },
  { id: 'credentials', label: 'Credentials', icon: 'licence', keys: ['credentials'], hint: 'Registration / licence cards. The "value" field names a company number (crNumber, vatNumber, licenseNumber, shortAddress).' },
  { id: 'careers', label: 'Careers', icon: 'team', keys: ['careers'], hint: 'Job openings, benefits and form texts. Applications (with CVs) arrive in Messages. Leave openings empty to show a general CV invitation.' },
  { id: 'trust', label: 'Trust & Certificates', icon: 'licence', keys: ['trust', 'reviews'], hint: 'Contractor classification, ISO / other certificates, clients & logos, testimonials (client reviews sent through /review arrive in Messages – press Publish as testimonial) and safety figures. Each block appears on the website only after you fill it in – enter real data only.' },
  { id: 'legal', label: 'Privacy & Terms', icon: 'doc', keys: ['legal'], hint: 'Privacy policy, terms of use and the 404 page text. Have these reviewed by your legal adviser.' },
  { id: 'seo', label: 'SEO / Google', icon: 'globe', keys: ['seo', 'tracking'], hint: 'Page titles and descriptions for Google, plus analytics: paste your Google Analytics 4 ID (G-XXXXXXX) and/or Meta Pixel ID. A cookie banner appears automatically once an ID is set; scripts load only after the visitor accepts.' },
  { id: 'texts', label: 'Menus & Buttons', icon: 'menu', keys: ['ui'], hint: 'Menu labels, buttons and footer text.' },
  { id: 'branding', label: 'Logo & Branding', icon: 'pin', keys: ['site'], hint: 'Company logo and Vision 2030 logo. Use PNG / WEBP / JPG.' },
];
