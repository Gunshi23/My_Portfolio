// Interactive Three.js 3D floating cherries & sparkles with mouse parallax + SVG fallback
(function () {
  const { useEffect, useRef, useState } = window.React;
  const html = window.html;

  function CherryFallbackSVG() {
    return html`
      <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
        <!-- Glossy SVG 3D-shaded Cherry Pair Bottom Right -->
        <svg className="absolute -bottom-5 -right-3 w-32 h-32 md:w-40 md:h-40 drop-shadow-[0_18px_24px_rgba(57,0,15,0.4)] float-badge-2" viewBox="0 0 180 180" fill="none">
          <defs>
            <radialGradient id="c1" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#F25C78" />
              <stop offset="35%" stopColor="#A80020" />
              <stop offset="100%" stopColor="#420010" />
            </radialGradient>
            <radialGradient id="c2" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#E63956" />
              <stop offset="40%" stopColor="#8A001B" />
              <stop offset="100%" stopColor="#32000B" />
            </radialGradient>
          </defs>
          <path d="M58 98 C66 56, 84 30, 106 16 C100 42, 114 74, 128 108" stroke="#4D6E48" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <path d="M106 16 C126 10, 144 20, 146 34 C130 40, 112 32, 106 16 Z" fill="#4D6E48" />
          <circle cx="56" cy="118" r="32" fill="url(#c1)" />
          <ellipse cx="44" cy="104" rx="8" ry="4.5" transform="rotate(-25 44 104)" fill="rgba(255,249,242,0.72)" />
          <circle cx="122" cy="128" r="34" fill="url(#c2)" />
          <ellipse cx="109" cy="113" rx="9" ry="5" transform="rotate(-25 109 113)" fill="rgba(255,249,242,0.72)" />
        </svg>

        <!-- Small Top-Left Cherry Accent -->
        <svg className="absolute -top-4 right-8 w-20 h-20 drop-shadow-[0_12px_18px_rgba(57,0,15,0.3)] float-badge-1" viewBox="0 0 120 120" fill="none">
          <path d="M40 70 C48 40, 62 22, 76 14 C72 34, 80 54, 88 76" stroke="#4D6E48" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <circle cx="38" cy="82" r="20" fill="url(#c1)" />
          <circle cx="84" cy="88" r="21" fill="url(#c2)" />
        </svg>
      </div>
    `;
  }

  function CherryScene3D({ mouseOffset }) {
    const mountRef = useRef(null);
    const mouseRef = useRef({ x: 0, y: 0 });
    const [webglFailed, setWebglFailed] = useState(false);

    useEffect(() => {
      mouseRef.current = mouseOffset || { x: 0, y: 0 };
    }, [mouseOffset]);

    useEffect(() => {
      const container = mountRef.current;
      const THREE = window.THREE;
      if (!container || !THREE) {
        setWebglFailed(true);
        return;
      }

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      } catch (err) {
        setWebglFailed(true);
        return;
      }

      const width = container.clientWidth || 520;
      const height = container.clientHeight || 560;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.set(0, 0, 9.5);

      // Warm editorial lighting
      const ambient = new THREE.AmbientLight(0xfff5ee, 1.35);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xfff9f2, 2.6);
      keyLight.position.set(4, 6, 7);
      scene.add(keyLight);

      const cherryRim = new THREE.PointLight(0xff4769, 3.2, 18);
      cherryRim.position.set(-4.5, -2.5, 5);
      scene.add(cherryRim);

      const fillLight = new THREE.DirectionalLight(0xfcecef, 1.1);
      fillLight.position.set(-5, 3, 4);
      scene.add(fillLight);

      // Materials
      const cherryMatBright = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#A80020'),
        roughness: 0.14,
        metalness: 0.06,
        clearcoat: 1.0,
        clearcoatRoughness: 0.07,
        reflectivity: 0.95,
      });

      const cherryMatDeep = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#6D0018'),
        roughness: 0.16,
        metalness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.09,
        reflectivity: 0.9,
      });

      const stemMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#476A42'),
        roughness: 0.52,
        metalness: 0.05,
      });

      const leafMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#3C5E3A'),
        roughness: 0.42,
        metalness: 0.04,
        side: THREE.DoubleSide,
      });

      const starMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#FFF9F2'),
        emissive: new THREE.Color('#FCECEF'),
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.35,
      });

      // Build sculpted cherry berry geometry with subtle top dimple
      const berryGeom = new THREE.SphereGeometry(0.46, 36, 28);
      const posAttr = berryGeom.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vy = posAttr.getY(i);
        const vz = posAttr.getZ(i);
        const radial = Math.sqrt(vx * vx + vz * vz);
        let newY = vy * 0.94;
        if (vy > 0.15) {
          newY -= Math.exp(-radial * 7.5) * 0.11;
        }
        posAttr.setXYZ(i, vx * 1.04, newY, vz * 1.04);
      }
      berryGeom.computeVertexNormals();

      function createCherryPair(scale) {
        const group = new THREE.Group();

        const leftBerry = new THREE.Mesh(berryGeom, cherryMatBright);
        leftBerry.position.set(-0.46, -0.45, 0.08);
        group.add(leftBerry);

        const rightBerry = new THREE.Mesh(berryGeom, cherryMatDeep);
        rightBerry.position.set(0.42, -0.58, -0.06);
        rightBerry.scale.setScalar(1.06);
        group.add(rightBerry);

        const curve1 = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.45, -0.1, 0.08),
          new THREE.Vector3(-0.34, 0.48, 0.04),
          new THREE.Vector3(-0.02, 1.02, 0.0),
        ]);
        const stem1 = new THREE.Mesh(new THREE.TubeGeometry(curve1, 18, 0.036, 10, false), stemMat);
        group.add(stem1);

        const curve2 = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0.4, -0.2, -0.06),
          new THREE.Vector3(0.28, 0.44, -0.03),
          new THREE.Vector3(-0.02, 1.02, 0.0),
        ]);
        const stem2 = new THREE.Mesh(new THREE.TubeGeometry(curve2, 18, 0.036, 10, false), stemMat);
        group.add(stem2);

        // Leaf
        const leafShape = new THREE.Shape();
        leafShape.moveTo(0, 0);
        leafShape.quadraticCurveTo(0.28, 0.25, 0.58, 0.05);
        leafShape.quadraticCurveTo(0.28, -0.16, 0, 0);
        const leafGeom = new THREE.ShapeGeometry(leafShape, 12);
        const leaf = new THREE.Mesh(leafGeom, leafMat);
        leaf.position.set(-0.02, 1.0, 0.02);
        leaf.rotation.set(0.2, 0.15, 0.28);
        group.add(leaf);

        group.scale.setScalar(scale);
        return group;
      }

      // Position cherry pairs around the portrait corners without obscuring Gunshika's face
      const clusters = [
        { mesh: createCherryPair(0.92), base: [1.75, -1.72, 0.6], rot: [0.14, -0.35, -0.14], speed: 1.0, phase: 0.0 },
        { mesh: createCherryPair(0.62), base: [-1.88, 1.68, 0.25], rot: [0.1, 0.42, 0.22], speed: 1.18, phase: 2.1 },
        { mesh: createCherryPair(0.54), base: [1.98, 1.48, -0.1], rot: [-0.08, -0.4, 0.18], speed: 0.92, phase: 4.0 },
      ];

      clusters.forEach((c) => {
        c.mesh.position.set(...c.base);
        c.mesh.rotation.set(...c.rot);
        scene.add(c.mesh);
      });

      // Small floating 3D star sparkles
      const starGeom = new THREE.OctahedronGeometry(0.11, 0);
      const stars = [
        { base: [-2.15, -0.65, 0.4], speed: 1.4, phase: 0.5, scale: 1.15 },
        { base: [2.25, 0.15, 0.3], speed: 1.1, phase: 1.7, scale: 0.95 },
        { base: [-1.15, 2.35, -0.2], speed: 1.3, phase: 3.1, scale: 0.85 },
        { base: [0.85, -2.35, 0.4], speed: 1.25, phase: 4.4, scale: 1.05 },
      ].map((cfg) => {
        const m = new THREE.Mesh(starGeom, starMat);
        m.position.set(...cfg.base);
        m.scale.set(cfg.scale, cfg.scale * 1.45, cfg.scale);
        scene.add(m);
        return { ...cfg, mesh: m };
      });

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let rafId = null;
      const clock = new THREE.Clock();

      const renderFrame = () => {
        const t = reducedMotion ? 0 : clock.getElapsedTime();
        const mx = mouseRef.current.x || 0;
        const my = mouseRef.current.y || 0;

        clusters.forEach((c) => {
          c.mesh.position.x = c.base[0] + mx * 0.24;
          c.mesh.position.y = c.base[1] + Math.sin(t * c.speed + c.phase) * 0.14 - my * 0.22;
          c.mesh.rotation.y = c.rot[1] + Math.sin(t * 0.65 + c.phase) * 0.22 + mx * 0.28;
          c.mesh.rotation.x = c.rot[0] + Math.cos(t * 0.5 + c.phase) * 0.08 + my * 0.18;
        });

        stars.forEach((s) => {
          s.mesh.position.y = s.base[1] + Math.sin(t * s.speed + s.phase) * 0.12 - my * 0.14;
          s.mesh.position.x = s.base[0] + mx * 0.16;
          s.mesh.rotation.y = t * 0.9 + s.phase;
        });

        renderer.render(scene, camera);
        if (!reducedMotion) {
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      renderFrame();

      const onResize = () => {
        if (!container) return;
        const nw = container.clientWidth || 520;
        const nh = container.clientHeight || 560;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
        if (reducedMotion) renderFrame();
      };

      window.addEventListener('resize', onResize);

      return () => {
        window.removeEventListener('resize', onResize);
        if (rafId) cancelAnimationFrame(rafId);
        berryGeom.dispose();
        starGeom.dispose();
        cherryMatBright.dispose();
        cherryMatDeep.dispose();
        stemMat.dispose();
        leafMat.dispose();
        starMat.dispose();
        renderer.dispose();
      };
    }, []);

    if (webglFailed) {
      return html`<${CherryFallbackSVG} />`;
    }

    return html`
      <div
        ref=${mountRef}
        className="pointer-events-none absolute -inset-6 sm:-inset-10 z-30"
        aria-hidden="true"
      />
    `;
  }

  window.PortfolioComponents.CherryScene3D = CherryScene3D;
})();
