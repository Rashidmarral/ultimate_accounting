import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { seo, services } from '../content.js';
import { company } from '../config.js';
import { trackPage } from '../consent.js';

const KEY = { '/': 'home', '/about': 'about', '/services': 'services', '/projects': 'projects', '/equipment': 'equipment', '/credentials': 'credentials', '/quote': 'quote', '/contact': 'contact', '/careers': 'careers', '/review': 'review', '/privacy': 'privacy', '/terms': 'terms' };
const setMeta = (sel, attr, val) => { let el = document.head.querySelector(sel); if (!el) { el = document.createElement(sel.startsWith('link') ? 'link' : 'meta'); const m = sel.match(/\[(\w+)="([^"]+)"\]/); el.setAttribute(m[1], m[2]); document.head.appendChild(el); } el.setAttribute(attr, val); };

// Per-page <title>, description, canonical and social tags (texts editable in admin → SEO).
export default function Seo() {
  const { pathname } = useLocation();
  const { t, lang } = useLang();
  useEffect(() => {
    let title, desc;
    const sv = pathname.match(/^\/services\/(.+)$/);
    if (sv) {
      const it = services.items.find((s, i) => (s.slug || `service-${i + 1}`) === sv[1]);
      if (it) { title = t(it.t) + t(seo.suffix); desc = t(it.d) + ' ' + t(company.short); }
    }
    const p = seo.pages[KEY[pathname]];
    if (!title && p) { title = pathname === '/' ? t(company.name) + (lang === 'en' ? ' | ' + company.name.ar : ' | ' + company.name.en) : t(p.title) + t(seo.suffix); desc = t(p.desc); }
    if (!title) { title = t(company.name); desc = t(seo.pages.home.desc); }
    document.title = title;
    setMeta('meta[name="description"]', 'content', desc);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', desc);
    setMeta('meta[property="og:locale"]', 'content', lang === 'ar' ? 'ar_SA' : 'en_US');
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('link[rel="canonical"]', 'href', location.origin + pathname);
    setMeta('meta[property="og:url"]', 'content', location.origin + pathname);
    trackPage(pathname);
  }, [pathname, lang, t]);
  // Structured data for Google, built from the details saved in the admin (phone, email, social links).
  useEffect(() => {
    const sameAs = Object.values(company.social || {}).filter(Boolean);
    const ld = { '@context': 'https://schema.org', '@type': 'GeneralContractor', name: company.name.en, alternateName: company.name.ar, url: location.origin + '/', logo: location.origin + '/images/logo.webp', image: location.origin + '/images/og.jpg',
      telephone: company.phone || undefined, email: company.email || undefined, sameAs: sameAs.length ? sameAs : undefined,
      address: { '@type': 'PostalAddress', streetAddress: company.address?.en, addressLocality: 'Makkah', postalCode: company.postalCode, addressCountry: 'SA' }, areaServed: 'SA' };
    let el = document.getElementById('ld-company');
    if (!el) { el = document.createElement('script'); el.id = 'ld-company'; el.type = 'application/ld+json'; document.head.appendChild(el); }
    el.textContent = JSON.stringify(ld);
  }, []);
  return null;
}
