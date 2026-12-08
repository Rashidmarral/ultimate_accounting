import { useState } from 'react';
import { useLang } from '../lang.jsx';
import { layers } from '../content.js';
import Reveal from './Reveal.jsx';

// Interactive exploded 3D cross-section of a road (CSS 3D).
export default function Layers3D() {
  const { t } = useLang();
  const [active, setActive] = useState(null);
  const n = layers.items.length;
  return (
    <section className="section dark layers-band">
      <div className="container layers">
        <Reveal className="layers-text">
          <span className="kicker light">{t(layers.kicker)}</span>
          <h2>{t(layers.title)}</h2>
          <p>{t(layers.text)}</p>
          <ul className="layer-list">
            {layers.items.map((l, i) => (
              <li key={i} className={active === i ? 'on' : ''} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onClick={() => setActive(active === i ? null : i)}>
                <span className="dot" style={{ background: l.color }} />
                <div><b>{t(l.t)}</b><small>{t(l.d)}</small></div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120} className="layers-stage" onMouseLeave={() => setActive(null)}>
          <div className={`stack ${active !== null ? 'explode' : ''}`}>
            {layers.items.map((l, i) => (
              <div
                key={i}
                className={`slab ${active === i ? 'hit' : ''}`}
                style={{ '--i': n - 1 - i, '--c': l.color }}
                onMouseEnter={() => setActive(i)}
              >
                <span>{t(l.t)}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
