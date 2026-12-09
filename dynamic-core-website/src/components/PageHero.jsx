import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import Cube3D from './Cube3D.jsx';

export default function PageHero({ data, sub }) {
  return (
    <section className="page-hero">
      <div className="ph-diag" />
      <Cube3D size={64} className="ph-cube a" /><Cube3D size={38} className="ph-cube b" />
      <div className="container">
        <Reveal><SectionTitle data={data} sub={sub} /></Reveal>
      </div>
    </section>
  );
}
