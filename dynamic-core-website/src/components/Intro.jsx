import { useEffect, useState } from 'react';
import { site } from '../content.js';

// Animated logo intro shown while the site loads (min ~2.2s), then fades away.
export default function Intro({ ready, skip, onDone }) {
  const [minDone, setMin] = useState(!!skip);
  const [leave, setLeave] = useState(false);
  useEffect(() => { if (skip) return; const id = setTimeout(() => setMin(true), 2300); return () => clearTimeout(id); }, [skip]);
  useEffect(() => {
    if (ready && minDone) { setLeave(true); const id = setTimeout(onDone, 700); return () => clearTimeout(id); }
  }, [ready, minDone, onDone]);

  return (
    <div className={`intro ${leave ? 'leave' : ''}`} aria-hidden="true">
      <div className="intro-bg" />
      <div className="intro-stage">
        <svg className="intro-ring" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="92" className="r1" />
          <circle cx="100" cy="100" r="80" className="r2" />
        </svg>
        <div className="intro-logo"><img src={site.logo} alt="" /><i className="shine" /></div>
        <div className="intro-cubes"><b /><b /><b /></div>
      </div>
      <div className="intro-name"><span>DYNAMIC CORE</span><small>CONTRACTING COMPANY · شركة دايناميك كور للمقاولات</small></div>
      <div className="intro-road"><i /></div>
    </div>
  );
}
