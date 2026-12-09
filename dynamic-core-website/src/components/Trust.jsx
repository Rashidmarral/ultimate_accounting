import { useLang } from '../lang.jsx';
import { trust } from '../content.js';
import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';

const has = (o) => o && (o.en || o.ar);
// Shows only what has been filled in the admin panel (Home → Trust). Nothing is invented.
export default function Trust({ only }) {
  const { t, isAr } = useLang();
  const U = trust.ui, k = trust.classification;
  const certs = trust.certs.filter((c) => has(c.t));
  const clients = trust.clients.filter((c) => has(c.name) || c.logo);
  const voices = trust.testimonials.filter((v) => has(v.quote));
  const hse = trust.hse.filter((h) => h.value);
  const showClass = !!(k.grade || k.number || has(k.status));
  const show = (n) => !only || only === n;
  if (!(showClass || certs.length || clients.length || voices.length || hse.length)) return null;

  return (
    <section className="section trust-sec">
      <div className="container">
        <Reveal><SectionTitle data={trust.title} sub={trust.sub} light={false} /></Reveal>

        {show('class') && (showClass || hse.length > 0) && (
          <div className="trust-row">
            {showClass && (
              <Reveal className="trust-class">
                <span className="tc-ic"><Icon name="licence" size={30} /></span>
                <div>
                  <b>{t(U.classification)}</b>
                  {!k.grade && !k.number && has(k.status) && <p className="tc-status">{t(k.status)}</p>}
                  <div className="tc-grid">
                    {k.grade && <span><small>{t(U.grade)}</small>{k.grade}</span>}
                    {has(k.field) && <span><small>{t(U.field)}</small>{t(k.field)}</span>}
                    {k.number && <span><small>{t(U.number)}</small><bdi dir="ltr">{k.number}</bdi></span>}
                    {k.expiry && <span><small>{t(U.expiry)}</small><bdi dir="ltr">{k.expiry}</bdi></span>}
                  </div>
                </div>
              </Reveal>
            )}
            {hse.length > 0 && (
              <Reveal className="trust-hse">
                <b>{t(U.hse)}</b>
                <div>{hse.map((h, i) => <span key={i}><em>{h.value}</em>{t(h.label)}</span>)}</div>
              </Reveal>
            )}
          </div>
        )}

        {show('certs') && certs.length > 0 && (
          <>
            <h3 className="trust-h">{t(U.certs)}</h3>
            <div className="trust-certs">
              {certs.map((c, i) => (
                <Reveal key={i} delay={i * 60} className="trust-cert">
                  {c.img ? <img src={c.img} alt={t(c.t)} loading="lazy" /> : <span className="tc-ic sm"><Icon name="check" size={20} /></span>}
                  <div><b>{t(c.t)}</b>{has(c.issuer) && <small>{t(c.issuer)}</small>}{(c.no || c.expiry) && <small dir="ltr">{[c.no, c.expiry].filter(Boolean).join(' · ')}</small>}</div>
                </Reveal>
              ))}
            </div>
          </>
        )}

        {show('clients') && clients.length > 0 && (
          <>
            <h3 className="trust-h">{t(U.clients)}</h3>
            <div className="trust-clients">
              {clients.map((c, i) => <Reveal key={i} delay={i * 50} className="trust-client">{c.logo ? <img src={c.logo} alt={t(c.name)} loading="lazy" /> : <span>{t(c.name)}</span>}</Reveal>)}
            </div>
          </>
        )}

        {show('voices') && voices.length > 0 && (
          <>
            <h3 className="trust-h">{t(U.voices)}</h3>
            <div className="trust-voices">
              {voices.map((v, i) => (
                <Reveal key={i} delay={i * 80} className="trust-voice">
                  <span className="q" aria-hidden="true">“</span>
                  <p>{t(v.quote)}</p>
                  <footer><b>{v.name}</b>{has(v.role) && <small>{t(v.role)}</small>}</footer>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
