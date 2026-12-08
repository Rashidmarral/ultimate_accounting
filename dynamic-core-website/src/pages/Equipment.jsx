import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { equipment, home, ui } from '../content.js';
import { photo } from '../gallery.js';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Tilt from '../components/Tilt.jsx';
import Icon from '../components/Icon.jsx';

export default function Equipment() {
  const { t } = useLang();
  return (
    <>
      <PageHero data={equipment.title} sub={equipment.sub} />
      <section className="section">
        <div className="container">
          <Reveal><p className="eq-intro">{t(equipment.intro)}</p></Reveal>
          <div className="eq-grid">
            {equipment.items.map((e, i) => (
              <Reveal key={i} delay={(i % 3) * 80}>
                <Tilt className="eq-card">
                  <div className="eq-img"><img src={photo(e.n)} alt={t(e.t)} loading="lazy" style={{ objectPosition: e.pos }} /></div>
                  <div className="eq-body">
                    <h3>{t(e.t)}</h3>
                    <p>{t(e.d)}</p>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="container cta-in">
          <div><h2>{t(home.ctaTitle)}</h2><p>{t(home.ctaText)}</p></div>
          <Link to="/contact" className="btn btn-red btn-lg">{t(ui.cta.quote)} <Icon name="arrow" size={20} className="flip" /></Link>
        </div>
      </section>
    </>
  );
}
