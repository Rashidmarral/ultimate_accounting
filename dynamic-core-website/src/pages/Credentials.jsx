import { useLang } from '../lang.jsx';
import { credentials } from '../content.js';
import { company } from '../config.js';
import Trust from '../components/Trust.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';

export default function Credentials() {
  const { t } = useLang();
  return (
    <>
      <PageHero data={credentials.title} sub={credentials.sub} />
      <section className="section">
        <div className="container cred-grid">
          {credentials.items.map((c, i) => (
            <Reveal key={i} delay={i * 80} className="cred">
              <div className="cred-top">
                <div className="cred-ic"><Icon name={c.icon} size={28} /></div>
                <span className="cred-issuer">{t(c.issuer)}</span>
              </div>
              <h3>{t(c.t)}</h3>
              <div className="cred-key">{t(c.key)}</div>
              <div className="cred-val" dir="ltr">{company[c.value]}</div>
              <div className="cred-meta"><Icon name="check" size={16} /> {t(c.meta)}</div>
            </Reveal>
          ))}
        </div>

        <div className="container">
          <Reveal className="activity glass-dark">
            <h3>{t(credentials.activityTitle)}</h3>
            <p>{t(company.activity)}</p>
            <small>{t({ en: 'ISIC classification: Construction of roads, streets, sidewalks and road supplies', ar: 'التصنيف الصناعي الدولي: إنشاء الطرق والشوارع والأرصفة ومستلزمات الطرق' })}</small>
          </Reveal>
        </div>
      </section>
      <Trust />
    </>
  );
}
