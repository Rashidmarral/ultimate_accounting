import { useParams } from 'react-router-dom';
import { SCENES } from '../components/RoadScenes.jsx';
import { scenes, site } from '../content.js';

// Bare, branded frame of one animated scene (used to render the MP4 videos – see scripts/render-scenes.cjs).
export default function SceneRender() {
  const { n } = useParams();
  const i = Math.max(0, Math.min(SCENES.length - 1, Number(n) - 1 || 0));
  const Scene = SCENES[i];
  const it = scenes.items[i];
  return (
    <div className="render-frame">
      <Scene />
      <div className="scene-vig" />
      <div className="render-logo"><img src={site.logo} alt="" /></div>
      <div className="render-cap"><b>{it.t.en}</b><span dir="rtl">{it.t.ar}</span></div>
    </div>
  );
}
