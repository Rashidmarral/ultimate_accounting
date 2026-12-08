// Stylised Saudi Vision 2030 badge.
// To use the OFFICIAL artwork, drop the file at public/images/vision2030.svg (or .png)
// and it will be used automatically instead of this drawing.
import { useState } from 'react';
import { site } from '../content.js';

export default function Vision2030({ height = 56, light = false }) {
  const [useFile, setUseFile] = useState(true);
  const ink = light ? '#ffffff' : '#231818';

  if (useFile) {
    return (
      <img
        src={site.vision2030}
        alt="Saudi Vision 2030 | رؤية السعودية 2030"
        height={height}
        style={{ height, width: 'auto' }}
        onError={() => setUseFile(false)}
      />
    );
  }

  const dots = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 - Math.PI / 2;
    return { x: 150 + Math.cos(a) * 24, y: 56 + Math.sin(a) * 24, c: i < 5 ? '#1fa971' : i < 10 ? '#2a8fd6' : '#7cc576' };
  });

  return (
    <svg viewBox="0 0 260 120" height={height} style={{ direction: 'ltr', unicodeBidi: 'isolate', height, width: 'auto' }} role="img" aria-label="Saudi Vision 2030 | رؤية السعودية 2030">
      <text x="10" y="20" fill={ink} fontFamily="Montserrat, sans-serif" fontSize="13" fontWeight="700" letterSpacing="2">VISION</text>
      <text x="250" y="20" fill={ink} fontFamily="'Noto Kufi Arabic', sans-serif" fontSize="15" fontWeight="700" textAnchor="end">رؤية</text>
      <text x="10" y="84" fill={ink} fontFamily="Montserrat, sans-serif" fontSize="62" fontWeight="800">2</text>
      {dots.map((d, i) => <circle key={i} cx={d.x - 62} cy={d.y} r="4.2" fill={d.c} />)}
      <text x="124" y="84" fill={ink} fontFamily="Montserrat, sans-serif" fontSize="62" fontWeight="800">30</text>
      <text x="10" y="108" fill={ink} fontFamily="'Noto Kufi Arabic', sans-serif" fontSize="9" opacity=".85">المملكة العربية السعودية</text>
      <text x="250" y="108" fill={ink} fontFamily="Montserrat, sans-serif" fontSize="7.500" textAnchor="end" opacity=".85" letterSpacing="1">KINGDOM OF SAUDI ARABIA</text>
    </svg>
  );
}
