import { Link, Navigate, useParams } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { services, ui } from '../content.js';
import { company as cfg } from '../config.js';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import { svcSlug } from './Services.jsx';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { t } = useLang();
  const idx = services.items.findIndex((s, i) => svcSlug(s, i) === slug);
  if (idx < 0) return <Navigate to="/services" replace />;
  const s = services.items[idx];
  const U = services.ui;
  const others = services.items.map((x, i) => [x, i]).filter(([, i]) => i !== idx);
  const next = services.items[(idx + 1) % services.items.length];
  const wa = cfg.whatsapp ? `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(`${t(s.t)} – `)}` : '/contact';

  return (
    <>
      <section className="sd-hero" style={{ backgroundImage: `url(${s.img})` }}>
        <div className="sd-shade" />
        <div className="container sd-hero-in">
          <nav className="crumbs"><Link to="/">{t(ui.nav.home)}</Link><span>/</span><Link to="/services">{t(ui.nav.services)}</Link><span>/</span><b>{t(s.t)}</b></nav>
          <span className="sd-ic"><Icon name={s.icon} size={34} /></span>
          <h1>{t(s.t)}</h1>
          <p>{t(s.d)}</p>
        </div>
      </section>

      <section className="section sd-main">
        <div className="container sd-grid">
          <div className="sd-content">
            <Reveal><p className="sd-lead">{t(s.long)}</p></Reveal>

            <Reveal><h2 className="sd-h">{t(U.highlights)}</h2>
              <ul className="sd-points">
                {s.points.map((p, i) => <li key={i}><span><Icon name="check" size={16} /></span>{t(p)}</li>)}
              </ul>
            </Reveal>

            <Reveal><h2 className="sd-h">{t(U.how)}</h2>
              <ol className="sd-steps">
                {s.steps.map((p, i) => <li key={i}><b>{i + 1}</b><span>{t(p)}</span></li>)}
              </ol>
            </Reveal>

            {s.photos?.length > 0 && (
              <Reveal><h2 className="sd-h">{t(U.photos)}</h2>
                <div className="sd-photos">
                  {s.photos.filter(Boolean).map((p, i) => <div key={i} style={{ backgroundImage: `url(${p})` }} />)}
                </div>
              </Reveal>
            )}
          </div>

          <aside className="sd-side">
            <div className="sd-card cta">
              <b>{t(U.cta)}</b>
              <p>{t(cfg.activity)}</p>
              <Link to="/quote" className="btn btn-red">{t(ui.cta.quote)} <Icon name="arrow" size={18} className="flip" /></Link>
              <a href={wa} target={cfg.whatsapp ? '_blank' : undefined} rel="noreferrer" className="btn btn-wa"><Icon name="whatsapp" size={18} /> {t(U.wa)}</a>
            </div>
            <div className="sd-card">
              <b>{t(U.other)}</b>
              <ul className="sd-links">
                {others.map(([x, i]) => <li key={i}><Link to={`/services/${svcSlug(x, i)}`}><Icon name={x.icon} size={16} /> {t(x.t)}</Link></li>)}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-in">
          <div><h2>{t(next.t)}</h2><p>{t(next.d)}</p></div>
          <Link to={`/services/${svcSlug(next, (idx + 1) % services.items.length)}`} className="btn btn-red btn-lg">{t(U.details)} <Icon name="arrow" size={20} className="flip" /></Link>
        </div>
      </section>
    </>
  );
}
