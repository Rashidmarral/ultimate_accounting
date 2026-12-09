import { useRef, useState } from 'react';
import { useLang } from '../lang.jsx';
import { video } from '../content.js';
import Reveal from './Reveal.jsx';

export default function VideoBlock() {
  const { t } = useLang();
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };
  return (
    <section className="section dark video-band">
      <div className="container vb">
        <Reveal className="vb-text">
          <span className="kicker light">{t(video.kicker)}</span>
          <h2>{t(video.title)}</h2>
          <p>{t(video.text)}</p>
        </Reveal>
        <Reveal delay={120} className="vb-frame">
          <div className="vb-3d">
            <video ref={ref} src="/video/site-work.mp4" poster="/video/site-work.jpg" playsInline loop controls preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
            {!playing && (
              <button className="vb-play" onClick={toggle} aria-label="Play video">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
