import { useEffect, useState } from 'react';
import { useLang } from '../lang.jsx';
import { scenes } from '../content.js';
import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';

const GOLD = '#d9b062', RED = '#c61a28', DARK = '#2a1c1c', ASPH = '#2b2222';

function Backdrop({ id }) {
  return (
    <>
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6d9a6" /><stop offset="0.6" stopColor="#fbeacb" /><stop offset="1" stopColor="#fff6e6" />
        </linearGradient>
      </defs>
      <rect width="960" height="380" fill={`url(#sky${id})`} />
      <circle className="sun" cx="780" cy="95" r="46" fill="#fff2cf" opacity="0.95" />
      <circle cx="780" cy="95" r="74" fill="#fff2cf" opacity="0.35" />
      <g className="dunes far"><path d="M0 235 Q120 180 260 225 T520 215 T780 222 T960 200 V270 H0Z" fill="#e8c88c" /></g>
      <g className="dunes near"><path d="M0 255 Q160 215 320 250 T640 245 T960 240 V290 H0Z" fill="#d9b478" /></g>
    </>
  );
}

function Wheel({ cx, cy, r = 14 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#1a1212" />
      <circle cx={cx} cy={cy} r={r * 0.5} fill="#8a8a8a" />
      <line className="spin" style={{ transformOrigin: `${cx}px ${cy}px` }} x1={cx - r * 0.5} y1={cy} x2={cx + r * 0.5} y2={cy} stroke="#444" strokeWidth="2" />
    </g>
  );
}

/* Scene 1 – paver + dump truck + roller ------------------------------------------------ */
function Paving() {
  return (
    <svg viewBox="0 0 960 380" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Asphalt paving animation">
      <Backdrop id="p" />
      <rect x="0" y="268" width="960" height="112" fill="#8d7a63" />
      <g className="paver-run">
        <rect x="-1200" y="266" width="1260" height="34" fill={ASPH} />
        <rect x="-1200" y="266" width="1260" height="5" fill="#473a3a" />
        {/* steam */}
        {[0, 1, 2, 3].map((i) => <circle key={i} className="steam" style={{ animationDelay: `${i * 0.7}s` }} cx={-20 - i * 34} cy="262" r="9" fill="#fff" />)}

        {/* roller (behind the paver) */}
        <g className="roller">
          <rect x="-300" y="236" width="86" height="30" rx="6" fill={GOLD} />
          <rect x="-282" y="210" width="44" height="26" rx="4" fill="#3a2a2a" opacity="0.9" />
          <rect x="-290" y="204" width="60" height="6" fill={RED} />
          <g><circle cx="-282" cy="276" r="20" fill="#555" /><circle cx="-282" cy="276" r="12" fill="#777" /><line className="spin" style={{ transformOrigin: '-282px 276px' }} x1="-294" y1="276" x2="-270" y2="276" stroke="#333" strokeWidth="3" /></g>
          <g><circle cx="-232" cy="276" r="20" fill="#555" /><circle cx="-232" cy="276" r="12" fill="#777" /><line className="spin" style={{ transformOrigin: '-232px 276px' }} x1="-244" y1="276" x2="-220" y2="276" stroke="#333" strokeWidth="3" /></g>
        </g>

        {/* paver */}
        <g>
          <rect x="62" y="272" width="26" height="14" rx="3" fill="#555" />
          <rect x="70" y="284" width="130" height="22" rx="11" fill="#1f1717" />
          {[88, 112, 136, 160, 184].map((x) => <circle key={x} cx={x} cy="295" r="6" fill="#6b5a5a" />)}
          <rect x="84" y="238" width="104" height="46" rx="6" fill={GOLD} />
          <rect x="84" y="262" width="104" height="8" fill={RED} />
          <rect x="94" y="204" width="64" height="6" fill={RED} />
          <line x1="100" y1="210" x2="100" y2="238" stroke="#3a2a2a" strokeWidth="3" /><line x1="152" y1="210" x2="152" y2="238" stroke="#3a2a2a" strokeWidth="3" />
          <rect x="118" y="222" width="18" height="16" rx="3" fill="#3a2a2a" />
          <polygon points="188,236 240,214 240,284 188,284" fill="#a7834c" />
          <rect x="188" y="284" width="52" height="6" fill="#3a2a2a" />
        </g>

        {/* tipper truck feeding the hopper */}
        <g>
          <rect x="246" y="268" width="170" height="12" fill="#1f1717" />
          <g className="bed"><rect x="246" y="224" width="112" height="44" rx="4" fill="#4d3636" /><rect x="246" y="244" width="112" height="6" fill={GOLD} /><rect x="252" y="214" width="100" height="14" rx="6" fill="#171010" className="load" /></g>
          <path d="M362 268 V236 Q362 226 372 226 H398 L416 250 V268 Z" fill={RED} />
          <path d="M376 232 H394 L406 248 H376Z" fill="#cfe3ee" opacity="0.85" />
          <Wheel cx="278" cy="280" r="17" /><Wheel cx="316" cy="280" r="17" /><Wheel cx="388" cy="280" r="17" />
        </g>
      </g>
    </svg>
  );
}

/* Scene 2 – excavator loading a tipper -------------------------------------------------- */
function Excavation() {
  return (
    <svg viewBox="0 0 960 380" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Excavation animation">
      <Backdrop id="e" />
      <rect x="0" y="268" width="960" height="112" fill="#b69265" />
      <path d="M0 296 H330 L350 330 H520 V380 H0Z" fill="#9d7a50" opacity="0.7" />
      {/* dust */}
      {[0, 1, 2].map((i) => <circle key={i} className="dust" style={{ animationDelay: `${i * 0.9}s` }} cx={420 + i * 16} cy="300" r="10" fill="#e8d3a8" />)}
      {/* excavator */}
      <g>
        <rect x="90" y="282" width="150" height="26" rx="13" fill="#1f1717" />
        {[112, 140, 168, 196, 220].map((x) => <circle key={x} cx={x} cy="295" r="7" fill="#6b5a5a" />)}
        <rect x="110" y="256" width="110" height="28" rx="5" fill="#3a2a2a" />
        <g className="exc-house">
          <rect x="108" y="222" width="86" height="40" rx="6" fill={GOLD} />
          <rect x="108" y="248" width="86" height="7" fill={RED} />
          <path d="M150 224 H186 V246 H150 Z" fill="#cfe3ee" opacity="0.85" />
          <rect x="104" y="232" width="20" height="28" rx="3" fill="#a7834c" />
          {/* boom */}
          <g className="boom" style={{ transformOrigin: '186px 236px' }}>
            <line x1="186" y1="236" x2="300" y2="168" stroke={GOLD} strokeWidth="15" strokeLinecap="round" />
            <circle cx="186" cy="236" r="9" fill="#3a2a2a" />
            <g className="stick" style={{ transformOrigin: '300px 168px' }}>
              <line x1="300" y1="168" x2="372" y2="250" stroke="#a7834c" strokeWidth="12" strokeLinecap="round" />
              <circle cx="300" cy="168" r="8" fill="#3a2a2a" />
              <g className="bucket" style={{ transformOrigin: '372px 250px' }}>
                <path d="M366 244 L402 250 L394 282 L360 276 Z" fill="#4d3636" />
                <path d="M394 282 L404 284 L402 250" fill="#2a1c1c" />
                <circle className="dirt-in" cx="388" cy="258" r="9" fill="#9d7a50" />
              </g>
            </g>
          </g>
        </g>
      </g>
      {/* tipper truck */}
      <g>
        <rect x="560" y="268" width="250" height="12" fill="#1f1717" />
        <rect x="560" y="224" width="190" height="44" rx="4" fill="#4d3636" />
        <rect x="560" y="244" width="190" height="6" fill={GOLD} />
        <path className="soil" d="M566 224 Q620 190 660 200 Q710 186 744 224 Z" fill="#9d7a50" />
        <path d="M758 268 V236 Q758 226 768 226 H794 L812 250 V268 Z" fill={RED} />
        <path d="M772 232 H790 L802 248 H772Z" fill="#cfe3ee" opacity="0.85" />
        <Wheel cx="600" cy="280" r="17" /><Wheel cx="650" cy="280" r="17" /><Wheel cx="784" cy="280" r="17" />
      </g>
    </svg>
  );
}

/* Scene 3 – finished highway streaming toward the viewer -------------------------------- */
function Finishing() {
  const VP = '480px 170px';
  const dash = (n) => (
    <g key={n} className="stream" style={{ transformOrigin: VP, animationDelay: `${-n * 0.8}s` }}>
      <rect x="470" y="330" width="20" height="62" fill="#fff" />
    </g>
  );
  const lamp = (side, n) => {
    const x = side === 'l' ? 120 : 840;
    return (
      <g key={side + n} className="stream" style={{ transformOrigin: VP, animationDelay: `${-n * 1.6}s` }}>
        <rect x={x - 5} y="90" width="10" height="290" fill="#3a2a2a" />
        <rect x={side === 'l' ? x : x - 70} y="90" width="70" height="8" fill="#3a2a2a" />
        <ellipse cx={side === 'l' ? x + 66 : x - 66} cy="104" rx="16" ry="6" fill="#ffe9a8" />
      </g>
    );
  };
  return (
    <svg viewBox="0 0 960 380" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Finished road animation">
      <Backdrop id="f" />
      <rect x="0" y="170" width="960" height="210" fill="#d9b478" />
      <polygon points="430,170 530,170 1160,380 -200,380" fill={ASPH} />
      <polygon points="430,170 436,170 -200,380 -230,380" fill="#fff" opacity="0.9" />
      <polygon points="524,170 530,170 1190,380 1160,380" fill="#fff" opacity="0.9" />
      {[0, 1, 2, 3, 4, 5].map(dash)}
      {[0, 1, 2, 3].map((n) => lamp('l', n))}
      {[0, 1, 2, 3].map((n) => lamp('r', n + 0.5))}
      {/* green motorway gantry sign */}
      <g className="stream sign" style={{ transformOrigin: VP }}>
        <rect x="250" y="40" width="460" height="130" rx="10" fill="#0b6b45" stroke="#fff" strokeWidth="6" />
        <text x="480" y="95" textAnchor="middle" fill="#fff" fontSize="44" fontWeight="700" fontFamily="Montserrat, sans-serif">Riyadh</text>
        <text x="480" y="148" textAnchor="middle" fill="#fff" fontSize="44" fontWeight="700" fontFamily="Cairo, sans-serif">الرياض</text>
        <rect x="262" y="170" width="12" height="210" fill="#555" /><rect x="686" y="170" width="12" height="210" fill="#555" />
      </g>
    </svg>
  );
}

export const SCENES = [Paving, Excavation, Finishing];

export default function RoadScenes() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setI((x) => (x + 1) % SCENES.length), 11000);
    return () => clearTimeout(id);
  }, [i, auto]);
  const Scene = SCENES[i];

  return (
    <section className="section scenes-sec">
      <div className="container">
        <Reveal><SectionTitle data={scenes.title} sub={scenes.sub} /></Reveal>
        <Reveal delay={100} className="scene-wrap">
          <div className="scene-stage" key={i}>
            {scenes.items[i].video ? <video className="scene-video" src={scenes.items[i].video} autoPlay muted loop playsInline preload="auto" aria-label={t(scenes.items[i].t)} /> : <Scene />}
            <div className="scene-vig" />
            <div className="scene-cap">
              <span className="rec"><i /> LIVE</span>
              <b>{t(scenes.items[i].t)}</b>
              <p>{t(scenes.items[i].d)}</p>
            </div>
            {auto && <div className="scene-bar"><i /></div>}
          </div>
          <div className="scene-tabs">
            {scenes.items.map((s, n) => (
              <button key={n} className={n === i ? 'on' : ''} onClick={() => { setI(n); setAuto(false); }}>
                <b>{n + 1}</b>{t(s.t)}
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
