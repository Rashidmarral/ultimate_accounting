import { useLang } from '../lang.jsx';
import { faq } from '../content.js';
import Reveal from './Reveal.jsx';
import SectionTitle from './SectionTitle.jsx';

export default function Faq() {
  const { t } = useLang();
  return (
    <section className="section faq">
      <div className="container faq-in">
        <Reveal><SectionTitle data={faq.title} light={false} /></Reveal>
        <div className="faq-list">
          {faq.items.map((f, i) => (
            <Reveal key={i} delay={i * 60}>
              <details className="faq-item">
                <summary>{t(f.q)}</summary>
                <p>{t(f.a)}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
