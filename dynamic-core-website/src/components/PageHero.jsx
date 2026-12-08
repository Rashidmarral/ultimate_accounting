import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';

export default function PageHero({ data, sub }) {
  return (
    <section className="page-hero">
      <div className="ph-diag" />
      <div className="container">
        <Reveal><SectionTitle data={data} sub={sub} /></Reveal>
      </div>
    </section>
  );
}
