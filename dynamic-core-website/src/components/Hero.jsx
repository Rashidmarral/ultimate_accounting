import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { home, ui } from '../content.js';
import { company } from '../config.js';
import Icon from './Icon.jsx';
import Hero3D from './Hero3D.jsx';

function Skyline() {
  // Decorative crane + city silhouette
  return (
    <svg className="skyline" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="rgba(234,223,210,.10)">
        <rect x="20" y="150" width="60" height="110" /><rect x="90" y="110" width="50" height="150" /><rect x="150" y="170" width="70" height="90" />
        <rect x="260" y="90" width="55" height="170" /><rect x="325" y="140" width="45" height="120" /><rect x="420" y="120" width="65" height="140" />
        <rect x="700" y="130" width="60" height="130" /><rect x="770" y="80" width="48" height="180" /><rect x="830" y="150" width="70" height="110" />
        <rect x="950" y="100" width="60" height="160" /><rect x="1020" y="160" width="50" height="100" /><rect x="1090" y="120" width="70" height="140" />
      </g>
      <g stroke="rgba(234,223,210,.38)" strokeWidth="3" fill="none" className="crane">
        <path d="M560 260V40M560 40h210M560 40 640 12M560 40 480 12M480 12h160" />
        <path d="M720 40v60" /><rect x="706" y="100" width="28" height="18" />
        <path d="M570 60l-10 20 20 0-10 20 20 0-10 20" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export default function Hero() {
  const { t, lang } = useLang();
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-diag" />
      <div className="container hero-in">
        <div className="hero-copy">
          <span className="eyebrow"><i /> {t(company.short)} · {t({ en: 'Makkah, Saudi Arabia', ar: 'مكة المكرمة، المملكة العربية السعودية' })}</span>
          <h1>{t(home.heroTitle)}</h1>
          <p className="hero-tag" lang={lang === 'en' ? 'ar' : 'en'}>{lang === 'en' ? home.tagline.ar : home.tagline.en}</p>
          <p className="hero-text">{t(home.heroText)}</p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-red">{t(ui.cta.quote)} <Icon name="arrow" size={18} className="flip" /></Link>
            <Link to="/projects" className="btn btn-ghost">{t(ui.cta.projects)}</Link>
          </div>
        </div>

        <div className="hero-visual">
        <Hero3D />
        <aside className="hero-card glass">
          <div className="hc-top">
            <span className="pulse" /> {t({ en: 'Licensed & Active', ar: 'مرخصة ونشطة' })}
          </div>
          <h3>{t(company.name)}</h3>
          <p className="hc-act">{t(company.activity)}</p>
          <dl>
            <div><dt>{t({ en: 'Commercial Reg.', ar: 'السجل التجاري' })}</dt><dd dir="ltr">{company.crNumber}</dd></div>
            <div><dt>{t({ en: 'VAT No.', ar: 'الرقم الضريبي' })}</dt><dd dir="ltr">{company.vatNumber}</dd></div>
            <div><dt>{t({ en: 'Licence No.', ar: 'رقم الرخصة' })}</dt><dd dir="ltr">{company.licenseNumber}</dd></div>
          </dl>
        </aside>
        </div>
      </div>

      <Skyline />
      <div className="road" aria-hidden="true"><span /></div>
    </section>
  );
}
