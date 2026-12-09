import { legal } from '../content.js';
import { useLang } from '../lang.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Legal({ kind }) {
  const { t } = useLang();
  const d = legal[kind];
  return (
    <>
      <PageHero data={d.title} sub={d.updated} />
      <section className="section">
        <div className="container legal">
          {d.sections.map((s, i) => <Reveal key={i}><h2><b>{i + 1}</b>{t(s.h)}</h2><p>{t(s.p)}</p></Reveal>)}
        </div>
      </section>
    </>
  );
}
