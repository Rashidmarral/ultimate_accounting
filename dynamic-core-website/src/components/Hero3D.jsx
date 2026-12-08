import { useEffect, useRef, useState } from 'react';

// 3D hero: the site video plays on a floating 3D screen with a gold frame; the extruded "D" mark,
// orbit rings and asphalt chunks float in front. three.js loads lazily; falls back to a flat video card.
export default function Hero3D({ video, poster }) {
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
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
        camera.position.set(0, 0, 12);

        scene.add(new THREE.AmbientLight(0xffffff, 0.8));
        const key = new THREE.DirectionalLight(0xffffff, 2.0);
        key.position.set(4, 5, 7);
        scene.add(key);
        const gold = new THREE.PointLight(0xd9b062, 70, 30);
        gold.position.set(-6, -2, 5);
        scene.add(gold);
        const red = new THREE.PointLight(0xff3a4a, 60, 30);
        red.position.set(6, -3, 4);
        scene.add(red);

        const group = new THREE.Group();
        scene.add(group);

        // ── Video screen
        const vid = document.createElement('video');
        vid.src = video;
        vid.crossOrigin = 'anonymous';
        vid.muted = true;
        vid.loop = true;
        vid.playsInline = true;
        vid.setAttribute('playsinline', '');
        vid.preload = 'auto';
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const loader = new THREE.TextureLoader();
        let tex = poster ? loader.load(poster) : null;
        const vtex = new THREE.VideoTexture(vid);
        vtex.colorSpace = THREE.SRGBColorSpace;
        vtex.generateMipmaps = false;
        vtex.minFilter = THREE.LinearFilter;
        vtex.magFilter = THREE.LinearFilter;
        const useVideo = () => { vtex.needsUpdate = true; screenMat.map = vtex; screenMat.needsUpdate = true; };
        const SW = 6.4, SH = 3.6;
        const screenMat = new THREE.MeshBasicMaterial({ map: tex || vtex, toneMapped: false });
        const screen = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), screenMat);
        screen.position.z = 0.06;
        const frame = new THREE.Mesh(
          new THREE.BoxGeometry(SW + 0.32, SH + 0.32, 0.12),
          new THREE.MeshStandardMaterial({ color: 0xd9b062, metalness: 0.85, roughness: 0.28 })
        );
        const back = new THREE.Mesh(
          new THREE.BoxGeometry(SW + 0.9, SH + 0.9, 0.05),
          new THREE.MeshStandardMaterial({ color: 0x241818, metalness: 0.4, roughness: 0.6, transparent: true, opacity: 0.85 })
        );
        back.position.z = -0.12;
        const screenGroup = new THREE.Group();
        screenGroup.add(back, frame, screen);
        screenGroup.position.set(0.9, 0.5, 0);
        group.add(screenGroup);
        if (!reduce) vid.play().then(useVideo).catch(() => {});
        else if (!tex) vid.addEventListener('loadeddata', useVideo, { once: true });

        // ── D mark (front-left)
        const R = 1.7;
        const outer = new THREE.Shape();
        outer.moveTo(-1.3, -R); outer.lineTo(-1.3, R); outer.lineTo(0.1, R);
        outer.absarc(0.1, 0, R, Math.PI / 2, -Math.PI / 2, true); outer.lineTo(-1.3, -R);
        const r2 = 1.05;
        const hole = new THREE.Path();
        hole.moveTo(-0.7, -r2); hole.lineTo(-0.7, r2); hole.lineTo(0.1, r2);
        hole.absarc(0.1, 0, r2, Math.PI / 2, -Math.PI / 2, true); hole.lineTo(-0.7, -r2);
        outer.holes.push(hole);
        const dGeo = new THREE.ExtrudeGeometry(outer, { depth: 0.7, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 6, curveSegments: 48 });
        dGeo.center();
        const dMark = new THREE.Mesh(dGeo, new THREE.MeshStandardMaterial({ color: 0xc61a28, metalness: 0.45, roughness: 0.32 }));
        dMark.scale.setScalar(0.62);
        dMark.position.set(-2.9, -1.35, 2.2);
        group.add(dMark);

        // ── Rings
        const crescent = new THREE.Mesh(
          new THREE.TorusGeometry(2.0, 0.08, 20, 100, Math.PI * 1.25),
          new THREE.MeshStandardMaterial({ color: 0xd9b062, metalness: 0.8, roughness: 0.25 })
        );
        crescent.position.copy(dMark.position);
        group.add(crescent);
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(5.0, 0.04, 14, 160),
          new THREE.MeshStandardMaterial({ color: 0x6b5238, metalness: 0.6, roughness: 0.4 })
        );
        ring.position.set(0.6, 0.35, 0);
        ring.rotation.x = Math.PI / 2.35;
        group.add(ring);

        // ── Chunks
        const chunks = [];
        const cGeo = new THREE.DodecahedronGeometry(0.15, 0);
        for (let i = 0; i < 30; i++) {
          const m = new THREE.Mesh(cGeo, new THREE.MeshStandardMaterial({ color: i % 4 === 0 ? 0xd9b062 : i % 7 === 0 ? 0xc61a28 : 0x2a2020, metalness: 0.3, roughness: 0.7 }));
          m.userData = { a: Math.random() * Math.PI * 2, rad: 4.2 + Math.random() * 1.0, y: (Math.random() - 0.5) * 3.6, sp: 0.12 + Math.random() * 0.25, s: 0.6 + Math.random() * 1.3 };
          m.scale.setScalar(m.userData.s);
          chunks.push(m);
          group.add(m);
        }

        const resize = () => {
          const w = el.clientWidth || 600, h = el.clientHeight || 500;
          renderer.setSize(w, h, false);
          renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';
          camera.aspect = w / h;
          // keep the whole screen in view on narrow containers
          camera.position.z = Math.max(14.5, 13 / (0.65 * camera.aspect));
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(el);

        const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
        const onMove = (e) => {
          const r = el.getBoundingClientRect();
          mouse.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
          mouse.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
        };
        window.addEventListener('pointermove', onMove, { passive: true });

        let visible = true;
        const io = new IntersectionObserver(([e]) => {
          visible = e.isIntersecting;
          if (!reduce) visible ? vid.play().catch(() => {}) : vid.pause();
        }, { threshold: 0.05 });
        io.observe(el);

        const clock = new THREE.Clock();
        let raf;
        const frame2 = () => {
          raf = requestAnimationFrame(frame2);
          if (!visible) return;
          const t = clock.getElapsedTime();
          mouse.x += (mouse.tx - mouse.x) * 0.05;
          mouse.y += (mouse.ty - mouse.y) * 0.05;
          group.rotation.y = -0.28 + Math.sin(t * 0.5) * 0.12 + mouse.x * 0.35;
          group.rotation.x = 0.05 + Math.sin(t * 0.4) * 0.04 + mouse.y * 0.14;
          group.position.y = Math.sin(t * 0.9) * 0.12;
          dMark.rotation.y = Math.sin(t * 0.8) * 0.5;
          crescent.rotation.z = t * 0.35;
          crescent.rotation.y = dMark.rotation.y;
          ring.rotation.z = t * 0.12;
          chunks.forEach((c) => {
            const u = c.userData, a = u.a + t * u.sp;
            c.position.set(0.6 + Math.cos(a) * u.rad, u.y + Math.sin(t + u.a) * 0.2, Math.sin(a) * u.rad * 0.55);
            c.rotation.x = t * u.sp * 2; c.rotation.y = t * u.sp * 1.5;
          });
          renderer.render(scene, camera);
        };
        if (reduce) renderer.render(scene, camera); else frame2();

        cleanup = () => {
          cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
          window.removeEventListener('pointermove', onMove);
          vid.pause(); vid.removeAttribute('src'); vid.load();
          scene.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
          vtex.dispose(); tex?.dispose?.();
          renderer.dispose(); renderer.domElement.remove();
        };
      } catch (err) {
        console.warn('3D scene unavailable', err);
        setFailed(true);
      }
    })();

    return () => { disposed = true; cleanup(); };
  }, [video, poster]);

  return (
    <div className="hero3d" ref={ref} aria-hidden="true">
      {failed && <video className="hero3d-fallback" src={video} poster={poster} autoPlay muted loop playsInline />}
    </div>
  );
}
