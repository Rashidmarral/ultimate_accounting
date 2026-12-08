import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { services, ui, home } from '../content.js';
import RoadScenes from '../components/RoadScenes.jsx';
import Layers3D from '../components/Layers3D.jsx';
import Faq from '../components/Faq.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';

export default function Services() {
  const { t } = useLang();
  return (
    <>
      <PageHero data={services.title} sub={services.sub} />
      <section className="section">
        <div className="container svc-rows">
          {services.items.map((s, i) => (
            <Reveal key={i} className={`svc-row ${i % 2 ? 'alt' : ''}`}>
              <div className="svc-visual">
                <div className="orb photo" style={{ backgroundImage: `url(${s.img})` }}><span className="orb-ic"><Icon name={s.icon} size={26} /></span></div>
                <span className="svc-bignum">0{i + 1}</span>
              </div>
              <div className="svc-body">
                <h3>{t(s.t)}</h3>
                <p>{t(s.d)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <RoadScenes />
      <Layers3D />
      <Faq />
      <section className="cta-band">
        <div className="container cta-in">
          <div><h2>{t(home.ctaTitle)}</h2><p>{t(home.ctaText)}</p></div>
          <Link to="/quote" className="btn btn-red btn-lg">{t(ui.cta.quote)} <Icon name="arrow" size={20} className="flip" /></Link>
        </div>
      </section>
    </>
  );
}
