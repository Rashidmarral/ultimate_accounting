import { useEffect, useMemo, useState } from 'react';
import { useLang } from '../lang.jsx';
import { projects } from '../content.js';
import { gallery } from '../gallery.js';
import VideoBlock from '../components/VideoBlock.jsx';
import Cases from '../components/Cases.jsx';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';

export default function Projects() {
  const { t } = useLang();
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);

  const cats = useMemo(() => ['all', ...new Set(gallery.map((g) => g.cat))], []);
  const shown = useMemo(() => (filter === 'all' ? gallery : gallery.filter((g) => g.cat === filter)), [filter]);

  useEffect(() => {
    if (open === null) return;
    const key = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % shown.length);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + shown.length) % shown.length);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open, shown.length]);

  return (
    <>
      <PageHero data={projects.title} sub={projects.sub} />
      <Cases />
      <section className="section">
        <div className="container">
          {gallery.length === 0 ? (
            <div className="empty">
              <Icon name="image" size={54} />
              <p>{t(projects.empty)}</p>
              <div className="ph-grid" aria-hidden="true">{Array.from({ length: 6 }).map((_, i) => <i key={i} />)}</div>
            </div>
          ) : (
            <>
              {cats.length > 2 && (
                <div className="filters">
                  {cats.map((c) => (
                    <button key={c} className={filter === c ? 'on' : ''} onClick={() => setFilter(c)}>{t(projects.filters[c])}</button>
                  ))}
                </div>
              )}
              <div className="masonry">
                {shown.map((g, i) => (
                  <Reveal key={g.id} delay={(i % 6) * 60} className="m-item">
                    <button onClick={() => setOpen(i)} aria-label={g.name}>
                      <img src={g.src} alt={g.caption ? t(g.caption) : g.name} loading="lazy" />
                      <span className="m-zoom"><Icon name="arrow" size={22} />{g.caption && <em>{t(g.caption)}</em>}</span>
                    </button>
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <VideoBlock />

      {open !== null && shown[open] && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <button className="lb-close" aria-label="Close"><Icon name="close" /></button>
          <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + shown.length) % shown.length); }} aria-label="Previous"><Icon name="arrow" className="flip-rev" /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={shown[open].src} alt={shown[open].name} />
            {shown[open].caption && <figcaption dir="auto">{t(shown[open].caption)}</figcaption>}
          </figure>
          <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % shown.length); }} aria-label="Next"><Icon name="arrow" className="flip" /></button>
        </div>
      )}
    </>
  );
}
