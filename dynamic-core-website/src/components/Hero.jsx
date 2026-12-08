import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { home, ui, hero } from '../content.js';
import { company } from '../config.js';
import Icon from './Icon.jsx';
import Hero3D from './Hero3D.jsx';

export default function Hero() {
  const { t, lang } = useLang();
  return (
    <section className="hero">
      <div className="hero-bg" />
      <video className="hero-bgvideo" src={hero.video} poster={hero.poster} autoPlay muted loop playsInline aria-hidden="true" />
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
          <ul className="hero-chips">
            {hero.chips.map((c, i) => <li key={i}><Icon name="check" size={15} /> {t(c)}</li>)}
          </ul>
        </div>
        <div className="hero-visual">
          <Hero3D video={hero.video} poster={hero.poster} />
        </div>
      </div>
      <div className="road" aria-hidden="true"><span /></div>
    </section>
  );
}
