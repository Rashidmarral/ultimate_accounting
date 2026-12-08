import { useEffect, useRef, useState } from 'react';

// 3D brand scene: extruded "D" mark in logo red, gold crescent + orbit rings, floating asphalt chunks.
// three.js is loaded lazily so the page paints instantly; falls back to the flat logo without WebGL.
export default function Hero3D() {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      try {
        const THREE = await import('three');
        const el = ref.current;
        if (disposed || !el) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
        camera.position.set(0, 0, 11);

        // Lights
        scene.add(new THREE.AmbientLight(0xffffff, 0.75));
        const key = new THREE.DirectionalLight(0xffffff, 2.2);
        key.position.set(4, 5, 6);
        scene.add(key);
        const gold = new THREE.PointLight(0xd9b062, 60, 30);
        gold.position.set(-5, -2, 4);
        scene.add(gold);
        const red = new THREE.PointLight(0xff3a4a, 50, 30);
        red.position.set(5, -3, 3);
        scene.add(red);

        const group = new THREE.Group();
        scene.add(group);

        // ── The "D" block
        const R = 1.7;
        const outer = new THREE.Shape();
        outer.moveTo(-1.3, -R);
        outer.lineTo(-1.3, R);
        outer.lineTo(0.1, R);
        outer.absarc(0.1, 0, R, Math.PI / 2, -Math.PI / 2, true);
        outer.lineTo(-1.3, -R);
        const r2 = 1.05;
        const hole = new THREE.Path();
        hole.moveTo(-0.7, -r2);
        hole.lineTo(-0.7, r2);
        hole.lineTo(0.1, r2);
        hole.absarc(0.1, 0, r2, Math.PI / 2, -Math.PI / 2, true);
        hole.lineTo(-0.7, -r2);
        outer.holes.push(hole);

        const dGeo = new THREE.ExtrudeGeometry(outer, { depth: 0.7, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 6, curveSegments: 48 });
        dGeo.center();
        const dMat = new THREE.MeshStandardMaterial({ color: 0xc61a28, metalness: 0.45, roughness: 0.32 });
        const d = new THREE.Mesh(dGeo, dMat);
        d.position.x = -0.35;
        group.add(d);

        // ── Gold crescent (partial torus) + thin charcoal ring
        const crescent = new THREE.Mesh(
          new THREE.TorusGeometry(2.65, 0.11, 24, 120, Math.PI * 1.25),
          new THREE.MeshStandardMaterial({ color: 0xd9b062, metalness: 0.8, roughness: 0.25 })
        );
        crescent.rotation.set(0.2, 0, Math.PI * 0.62);
        group.add(crescent);

        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(3.15, 0.045, 16, 140),
          new THREE.MeshStandardMaterial({ color: 0x4a3a3a, metalness: 0.6, roughness: 0.4 })
        );
        ring.rotation.x = Math.PI / 2.6;
        group.add(ring);

        // ── Floating "asphalt chunks"
        const chunks = [];
        const cGeo = new THREE.DodecahedronGeometry(0.16, 0);
        for (let i = 0; i < 26; i++) {
          const m = new THREE.Mesh(
            cGeo,
            new THREE.MeshStandardMaterial({ color: i % 4 === 0 ? 0xd9b062 : i % 7 === 0 ? 0xc61a28 : 0x2a2020, metalness: 0.3, roughness: 0.7 })
          );
          const a = Math.random() * Math.PI * 2;
          const rad = 3.0 + Math.random() * 1.1;
          m.userData = { a, rad, y: (Math.random() - 0.5) * 4, sp: 0.15 + Math.random() * 0.3, s: 0.6 + Math.random() * 1.2 };
          m.scale.setScalar(m.userData.s);
          chunks.push(m);
          group.add(m);
        }

        // ── Sizing
        const resize = () => {
          const w = el.clientWidth || 400;
          const h = el.clientHeight || 400;
          renderer.setSize(w, h, false);
          renderer.domElement.style.width = '100%';
          renderer.domElement.style.height = '100%';
          camera.aspect = w / h;
          camera.position.z = w / h < 0.9 ? 14 : 12.5;
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(el);

        // ── Input (pointer parallax)
        const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
        const onMove = (e) => {
          const r = el.getBoundingClientRect();
          mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
        };
        window.addEventListener('pointermove', onMove, { passive: true });

        // ── Loop
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let visible = true;
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.05 });
        io.observe(el);
        const clock = new THREE.Clock();
        let raf;
        const frame = () => {
          raf = requestAnimationFrame(frame);
          if (!visible) return;
          const t = clock.getElapsedTime();
          mouse.x += (mouse.tx - mouse.x) * 0.05;
          mouse.y += (mouse.ty - mouse.y) * 0.05;
          group.rotation.y = Math.sin(t * 0.55) * 0.55 + mouse.x * 0.45;
          group.rotation.x = Math.sin(t * 0.4) * 0.1 + mouse.y * 0.22;
          group.position.y = Math.sin(t * 0.9) * 0.15;
          crescent.rotation.z = Math.PI * 0.62 + t * 0.25;
          ring.rotation.z = t * 0.18;
          chunks.forEach((c) => {
            const u = c.userData;
            const a = u.a + t * u.sp;
            c.position.set(Math.cos(a) * u.rad, u.y + Math.sin(t + u.a) * 0.2, Math.sin(a) * u.rad * 0.6);
            c.rotation.x = t * u.sp * 2;
            c.rotation.y = t * u.sp * 1.5;
          });
          renderer.render(scene, camera);
        };
        if (reduce) renderer.render(scene, camera);
        else frame();

        cleanup = () => {
          cancelAnimationFrame(raf);
          io.disconnect();
          ro.disconnect();
          window.removeEventListener('pointermove', onMove);
          scene.traverse((o) => {
            o.geometry?.dispose?.();
            o.material?.dispose?.();
          });
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch (err) {
        console.warn('3D scene unavailable', err);
        setFailed(true);
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div className="hero3d" ref={ref} aria-hidden="true">
      {failed && <img className="hero3d-fallback" src="/images/logo.webp" alt="" />}
    </div>
  );
}
