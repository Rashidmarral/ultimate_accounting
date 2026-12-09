import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { services, ui, home } from '../content.js';
import RoadScenes from '../components/RoadScenes.jsx';
import Layers3D from '../components/Layers3D.jsx';
import Faq from '../components/Faq.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Tilt from '../components/Tilt.jsx';
import Icon from '../components/Icon.jsx';

export const svcSlug = (s, i) => s.slug || `service-${i + 1}`;

export default function Services() {
  const { t } = useLang();
  return (
    <>
      <PageHero data={services.title} sub={services.sub} />
      <section className="section">
        <div className="container svc-cards">
          {services.items.map((s, i) => (
            <Reveal key={i} delay={(i % 3) * 80}>
              <Tilt max={5} className="svc-tile">
                <Link to={`/services/${svcSlug(s, i)}`} className="svc-tile-in">
                  <div className="svc-tile-img" style={{ backgroundImage: `url(${s.img})` }}>
                    <span className="svc-tile-ic"><Icon name={s.icon} size={26} /></span>
                    <span className="svc-tile-no">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="svc-tile-body">
                    <h3>{t(s.t)}</h3>
                    <p>{t(s.d)}</p>
                    <span className="svc-more">{t(services.ui.details)} <Icon name="arrow" size={16} className="flip" /></span>
                  </div>
                </Link>
              </Tilt>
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
