import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { home, services, why, ui } from '../content.js';
import Hero from '../components/Hero.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import Icon from '../components/Icon.jsx';
import Vision2030 from '../components/Vision2030.jsx';

export default function Home() {
  const { t, lang } = useLang();
  return (
    <>
      <Hero />

      <section className="stats">
        <div className="container stats-grid">
          {home.stats.map((s, i) => (
            <Reveal key={i} delay={i * 80} className="stat">
              <b>{lang === 'ar' && s.ar ? s.ar : s.value}</b>
              <span>{t(s.label)}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section about-teaser">
        <div className="container split">
          <Reveal className="split-media">
            <div className="ring-frame">
              <div className="ring-img art-roads" />
            </div>
            <div className="float-badge glass"><Vision2030 height={46} light /></div>
          </Reveal>
          <Reveal delay={120} className="split-text">
            <span className="kicker">{t(home.aboutKicker)}</span>
            <h2>{t(home.aboutTitle)}</h2>
            <p>{t(home.aboutText)}</p>
            <Link to="/about" className="btn btn-navy">{t(ui.cta.more)} <Icon name="arrow" size={18} className="flip" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section dark services-band">
        <div className="container">
          <Reveal><SectionTitle data={home.servicesTitle} /></Reveal>
          <div className="svc-grid">
            {services.items.map((s, i) => (
              <Reveal key={i} delay={i * 70} className="svc-card glass">
                <div className="svc-ic"><Icon name={s.icon} size={30} /></div>
                <h3>{t(s.t)}</h3>
                <p>{t(s.d)}</p>
              </Reveal>
            ))}
          </div>
          <div className="center-btn"><Link to="/services" className="btn btn-ghost">{t(ui.cta.services)} <Icon name="arrow" size={18} className="flip" /></Link></div>
        </div>
      </section>

      <section className="section why">
        <div className="container">
          <Reveal><SectionTitle data={home.whyTitle} light={false} /></Reveal>
          <div className="why-grid">
            {why.map((w, i) => (
              <Reveal key={i} delay={i * 80} className="why-item">
                <span className="why-num">0{i + 1}</span>
                <div className="why-ic"><Icon name={w.icon} size={28} /></div>
                <h3>{t(w.t)}</h3>
                <p>{t(w.d)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-in">
          <Reveal>
            <h2>{t(home.ctaTitle)}</h2>
            <p>{t(home.ctaText)}</p>
          </Reveal>
          <Reveal delay={120}><Link to="/contact" className="btn btn-red btn-lg">{t(ui.cta.quote)} <Icon name="arrow" size={20} className="flip" /></Link></Reveal>
        </div>
      </section>
    </>
  );
}
