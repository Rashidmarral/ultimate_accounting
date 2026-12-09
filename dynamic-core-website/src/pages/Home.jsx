import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { home, services, why, ui, process, sectors, projectsPreview } from '../content.js';
import { svcSlug } from './Services.jsx';
import Tilt from '../components/Tilt.jsx';
import VideoBlock from '../components/VideoBlock.jsx';
import Layers3D from '../components/Layers3D.jsx';
import Cases from '../components/Cases.jsx';
import Trust from '../components/Trust.jsx';
import Work3D from '../components/Work3D.jsx';
import RoadScenes from '../components/RoadScenes.jsx';
import Faq from '../components/Faq.jsx';
import Cube3D from '../components/Cube3D.jsx';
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
              <div className="ring-img" style={{ backgroundImage: `url(${home.aboutImg})` }} />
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
            {services.items.slice(0, 6).map((s, i) => (
              <Reveal key={i} delay={i * 70}><Tilt className="svc-card glass"><Link to={`/services/${svcSlug(s, i)}`} className="svc-card-link">
                <div className="svc-ic"><Icon name={s.icon} size={30} /></div>
                <h3>{t(s.t)}</h3>
                <p>{t(s.d)}</p>
                <span className="svc-more light">{t(services.ui.details)} <Icon name="arrow" size={16} className="flip" /></span>
              </Link></Tilt></Reveal>
            ))}
          </div>
          <div className="center-btn"><Link to="/services" className="btn btn-ghost">{t(ui.cta.services)} <Icon name="arrow" size={18} className="flip" /></Link></div>
        </div>
      </section>

      <section className="section process">
        <div className="container">
          <Reveal className="center-head">
            <span className="kicker">{t(process.kicker)}</span>
            <h2 className="plain-h left">{t(process.title)}</h2>
          </Reveal>
          <ol className="steps">
            {process.steps.map((s, i) => (
              <Reveal as="li" key={i} delay={i * 90} className="step">
                <span className="step-n">{i + 1}</span>
                <h3>{t(s.t)}</h3>
                <p>{t(s.d)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section featured">
        <div className="container">
          <Reveal className="feat-head">
            <div>
              <span className="kicker">{t(projectsPreview.kicker)}</span>
              <h2 className="plain-h left">{t(projectsPreview.title)}</h2>
            </div>
            <Link to="/projects" className="btn btn-navy">{t(projectsPreview.all)} <Icon name="arrow" size={18} className="flip" /></Link>
          </Reveal>
          <div className="feat-grid">
            {home.featured.map((src, i) => (
              <Reveal key={i} delay={i * 80} className={`feat-item f${i}`}>
                <Tilt max={5}><Link to="/projects"><img src={src} alt="" loading="lazy" /></Link></Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Cases link />
      <Work3D />
      <RoadScenes />
      <VideoBlock />

      <Layers3D />

      <section className="section sectors">
        <div className="container">
          <Reveal><h2 className="plain-h">{t(sectors.title)}</h2></Reveal>
          <div className="sector-grid">
            {sectors.items.map((s, i) => (
              <Reveal key={i} delay={i * 80} className="sector">
                <b>{t(s.t)}</b>
                <span>{t(s.d)}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section why">
        <div className="container">
          <Reveal><SectionTitle data={home.whyTitle} light={false} /></Reveal>
          <div className="why-grid">
            {why.map((w, i) => (
              <Reveal key={i} delay={i * 80}><Tilt className="why-item">
                <span className="why-num">0{i + 1}</span>
                <div className="why-ic"><Icon name={w.icon} size={28} /></div>
                <h3>{t(w.t)}</h3>
                <p>{t(w.d)}</p>
              </Tilt></Reveal>
            ))}
          </div>
        </div>
      </section>

      <Trust />
      <Faq />

      <section className="cta-band">
        <Cube3D size={54} className="c1" /><Cube3D size={34} className="c2" />
        <div className="container cta-in">
          <Reveal>
            <h2>{t(home.ctaTitle)}</h2>
            <p>{t(home.ctaText)}</p>
          </Reveal>
          <Reveal delay={120}><Link to="/quote" className="btn btn-red btn-lg">{t(ui.cta.quote)} <Icon name="arrow" size={20} className="flip" /></Link></Reveal>
        </div>
      </section>
    </>
  );
}
