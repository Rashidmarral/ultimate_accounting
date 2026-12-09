import { Link } from 'react-router-dom';
import { useLang } from '../lang.jsx';
import { cases, ui } from '../content.js';
import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';

export default function Cases({ link = false }) {
  const { t } = useLang();
  const items = cases.items.filter((c) => c.t.en || c.t.ar);
  if (!items.length) return null;
  return (
    <section className="section cases-sec">
      <div className="container">
        <Reveal><SectionTitle data={cases.title} sub={cases.sub} light={false} /></Reveal>
        <div className="cases">
          {items.map((c, i) => (
            <Reveal key={i} delay={i * 90} className="case">
              <div className="case-photos">
                {c.photos.filter(Boolean).slice(0, 3).map((p, n) => <div key={n} className={`cp cp${n}`} style={{ backgroundImage: `url(${p})` }} />)}
                <span className="case-type">{t(c.type)}</span>
              </div>
              <div className="case-body">
                <h3>{t(c.t)}</h3>
                <div className="case-loc"><Icon name="pin" size={16} /> {t(c.loc)}</div>
                <p>{t(c.d)}</p>
                <ul>{c.scope.filter((s) => s.en || s.ar).map((s, n) => <li key={n}><Icon name="check" size={14} /> {t(s)}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
        {link && <div className="center-btn"><Link to="/projects" className="btn btn-navy">{t(cases.ui.more)} <Icon name="arrow" size={18} className="flip" /></Link></div>}
      </div>
    </section>
  );
}
