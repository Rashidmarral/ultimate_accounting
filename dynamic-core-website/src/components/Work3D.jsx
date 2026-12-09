import { useEffect, useRef, useState } from 'react';
import { useLang } from '../lang.jsx';
import { work3d } from '../content.js';
import SectionTitle from './SectionTitle.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';

const files = import.meta.glob('../assets/work/*.jpg', { eager: true, query: '?url', import: 'default' });
const SHOTS = Object.entries(files).sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([, u]) => u);

// A 3D "cover-flow" of real site photos with depth, reflections, gold dust and pointer parallax.
export default function Work3D() {
  const { t } = useLang();
  const host = useRef(null);
  const api = useRef({ go: () => {} });
  const [idx, setIdx] = useState(0);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const el = host.current;
    let disposed = false, raf = 0, cleanup = () => {};
    (async () => {
      let THREE;
      try { THREE = await import('three'); } catch { return setFallback(true); }
      if (disposed) return;
      let renderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return setFallback(true); }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0x140c0c, 9, 22);
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
      const root = new THREE.Group(); scene.add(root);
      const N = SHOTS.length;
      const loader = new THREE.TextureLoader();
      const cards = SHOTS.map((url) => {
        const g = new THREE.Group();
        const tex = loader.load(url, (tx) => { const r = tx.image.width / tx.image.height; g.userData.ar = r; g.scale.set(r / 1.3, 1, 1); });
        tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
        const W = 3.9, H = 3;
        const frame = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.16, H + 0.16), new THREE.MeshBasicMaterial({ color: 0xd9b062 }));
        frame.position.z = -0.01;
        const pic = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: tex, fog: false }));
        const refl = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.16, depthWrite: false }));
        refl.scale.y = -1; refl.position.y = -H - 0.18;
        g.add(frame, pic, refl); g.userData.pic = pic; root.add(g);
        return g;
      });

      // gold dust
      const P = 260, pos = new Float32Array(P * 3);
      for (let i = 0; i < P; i++) { pos[i * 3] = (Math.random() - 0.5) * 22; pos[i * 3 + 1] = (Math.random() - 0.3) * 8; pos[i * 3 + 2] = -Math.random() * 14 + 2; }
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const dust = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xd9b062, size: 0.05, transparent: true, opacity: 0.75, depthWrite: false }));
      scene.add(dust);

      let cur = 0, target = 0, px = 0, py = 0, visible = true, last = 0, auto = true, autoT = 0;
      const size = () => {
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h, false); camera.aspect = w / h;
        camera.position.set(0, 0.4, Math.max(9.5, 8.2 / (camera.aspect / 1.9)));
        camera.lookAt(0, -0.3, 0); camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size); ro.observe(el);
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.05 }); io.observe(el);

      const go = (n, manual) => { target = Math.round(target) + n; if (manual) { auto = false; autoT = 0; } };
      const to = (i) => { const k = ((Math.round(target) % N) + N) % N; let d = i - k; if (d > N / 2) d -= N; if (d < -N / 2) d += N; target = Math.round(target) + d; auto = false; autoT = 0; };
      api.current = { go, to };

      const onMove = (e) => { const r = el.getBoundingClientRect(); px = ((e.clientX - r.left) / r.width - 0.5) * 2; py = ((e.clientY - r.top) / r.height - 0.5) * 2; };
      let dragX = null;
      const down = (e) => { dragX = e.clientX; };
      const up = (e) => { if (dragX !== null && Math.abs(e.clientX - dragX) > 40) go(e.clientX < dragX ? 1 : -1, true); dragX = null; };
      el.addEventListener('pointermove', onMove); el.addEventListener('pointerdown', down); window.addEventListener('pointerup', up);
      const ray = new THREE.Raycaster(), m = new THREE.Vector2();
      const click = (e) => {
        if (Math.abs(e.clientX - (dragX ?? e.clientX)) > 6) return;
        const r = el.getBoundingClientRect(); m.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(m, camera);
        const hit = ray.intersectObjects(cards.map((c) => c.userData.pic))[0];
        if (hit) to(cards.findIndex((c) => c.userData.pic === hit.object));
      };
      el.addEventListener('click', click);

      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const tick = (now) => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
        autoT += dt;
        if (auto && !reduce && autoT > 3.4) { target += 1; autoT = 0; }
        else if (!auto && autoT > 9) { auto = true; autoT = 0; }
        cur += (target - cur) * Math.min(1, dt * 4.2);
        const k = ((Math.round(target) % N) + N) % N;
        setIdx((p) => (p === k ? p : k));
        cards.forEach((c, i) => {
          let d = i - cur; d = ((d + N / 2) % N + N) % N - N / 2;
          const a = Math.abs(d), s = Math.sign(d);
          c.position.x = s * (a < 1 ? a * 3.9 : 3.9 + (a - 1) * 1.55);
          c.position.z = -Math.min(a, 4) * 1.5 - (a < 0.5 ? 0 : 0.6);
          c.position.y = Math.sin(now / 1100 + i) * 0.08;
          c.rotation.y = -s * Math.min(a, 1) * 0.85;
          const vis = a > 3.6 ? 0 : 1; c.visible = vis > 0;
          const sc = (c.userData.ar ? c.userData.ar / 1.3 : 1);
          const f = a < 0.5 ? 1.06 : 0.92; c.scale.set(sc * f, f, 1);
        });
        root.rotation.y += ((px * 0.12) - root.rotation.y) * 0.05;
        root.rotation.x += ((py * 0.05) - root.rotation.x) * 0.05;
        dust.rotation.y = now / 60000; dust.position.y = Math.sin(now / 3000) * 0.2;
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(tick);

      cleanup = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
        el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerdown', down); el.removeEventListener('click', click); window.removeEventListener('pointerup', up);
        cards.forEach((c) => c.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); }));
        dust.geometry.dispose(); dust.material.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, []);

  if (!SHOTS.length) return null;
  const cap = work3d.captions[idx % work3d.captions.length];
  return (
    <section className="section work3d">
      <div className="container">
        <Reveal><SectionTitle data={work3d.title} sub={work3d.sub} light /></Reveal>
      </div>
      <div className="w3-stage">
        {fallback
          ? <div className="w3-fallback">{SHOTS.slice(0, 6).map((u) => <img key={u} src={u} alt="" loading="lazy" />)}</div>
          : <div className="w3-canvas" ref={host} />}
        <button className="w3-nav prev" aria-label="Previous" onClick={() => api.current.go(-1, true)}><Icon name="arrow" size={22} className="flip-rev" /></button>
        <button className="w3-nav next" aria-label="Next" onClick={() => api.current.go(1, true)}><Icon name="arrow" size={22} /></button>
        <div className="w3-hud"><span className="rec"><i /> {t(work3d.live)}</span><b key={idx}>{t(cap)}</b>
          <div className="w3-dots">{SHOTS.map((_, i) => <button key={i} aria-label={`Photo ${i + 1}`} className={i === idx ? 'on' : ''} onClick={() => api.current.to?.(i)} />)}</div>
        </div>
      </div>
    </section>
  );
}
