import { useLang } from '../lang.jsx';
import { safety } from '../content.js';
import Reveal from './Reveal.jsx';
import Tilt from './Tilt.jsx';
import Icon from './Icon.jsx';

export default function Safety() {
  const { t } = useLang();
  return (
    <section className="section safety">
      <div className="container">
        <Reveal><h2 className="plain-h">{t(safety.title)}</h2></Reveal>
        <div className="safety-grid">
          {safety.items.map((s, i) => (
            <Reveal key={i} delay={i * 90}>
              <Tilt className="safety-card">
                <div className="safety-ic"><Icon name={s.icon} size={34} /></div>
                <h3>{t(s.t)}</h3>
                <p>{t(s.d)}</p>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
