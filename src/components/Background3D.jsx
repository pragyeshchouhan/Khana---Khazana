import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function makeCanvasTexture(size, drawFn, maxAnisotropy = 8) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function createBunTexture(maxAnisotropy) {
  return makeCanvasTexture(512, (ctx, s) => {
    const grad = ctx.createRadialGradient(s * 0.5, s * 0.45, s * 0.08, s * 0.5, s * 0.5, s * 0.55);
    grad.addColorStop(0, '#f3b352');
    grad.addColorStop(0.7, '#d9862b');
    grad.addColorStop(1, '#a95814');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    // Subtle baked grain speckles
    for (let i = 0; i < 600; i++) {
      const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * s;
      const y = (Math.cos(i * 78.233) * 0.5 + 0.5) * s;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(120,55,10,0.14)' : 'rgba(255,220,160,0.14)';
      ctx.beginPath();
      ctx.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }

    // Sesame seeds
    ctx.fillStyle = '#fff3d6';
    for (let i = 0; i < 75; i++) {
      const a = (i * 137.5 * Math.PI) / 180;
      const r = Math.sqrt(i / 75) * s * 0.42;
      const x = s * 0.5 + Math.cos(a) * r;
      const y = s * 0.5 + Math.sin(a) * r;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a + i);
      ctx.beginPath();
      ctx.ellipse(0, 0, 6, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }, maxAnisotropy);
}

function createTomatoTexture(maxAnisotropy) {
  return makeCanvasTexture(512, (ctx, s) => {
    const c = s / 2;
    const grad = ctx.createRadialGradient(c, c, s * 0.05, c, c, s * 0.48);
    grad.addColorStop(0, '#ff6b57');
    grad.addColorStop(0.55, '#e63928');
    grad.addColorStop(0.85, '#c81d11');
    grad.addColorStop(1, '#9e1108');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    // Radial seed chambers
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      ctx.save();
      ctx.translate(c, c);
      ctx.rotate(angle);
      ctx.fillStyle = '#b91c12';
      ctx.beginPath();
      ctx.ellipse(s * 0.21, 0, s * 0.11, s * 0.065, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fde68a';
      for (let j = -2; j <= 2; j++) {
        ctx.beginPath();
        ctx.ellipse(s * 0.2 + j * 11, (j % 2) * 8, 5, 3, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }, maxAnisotropy);
}

function createPizzaTexture(maxAnisotropy) {
  return makeCanvasTexture(512, (ctx, s) => {
    // Melted mozzarella base with tomato sauce pockets
    ctx.fillStyle = '#f8d57e';
    ctx.fillRect(0, 0, s, s);

    for (let i = 0; i < 28; i++) {
      const x = (Math.sin(i * 45.1) * 0.5 + 0.5) * s;
      const y = (Math.cos(i * 91.7) * 0.5 + 0.5) * s;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(215, 55, 30, 0.7)' : 'rgba(255, 245, 200, 0.8)';
      ctx.beginPath();
      ctx.arc(x, y, 22 + (i % 18), 0, Math.PI * 2);
      ctx.fill();
    }
    // Charred cheese blisters
    for (let i = 0; i < 40; i++) {
      const x = (Math.sin(i * 19.3) * 0.5 + 0.5) * s;
      const y = (Math.cos(i * 63.7) * 0.5 + 0.5) * s;
      ctx.fillStyle = 'rgba(180, 95, 25, 0.28)';
      ctx.beginPath();
      ctx.arc(x, y, 6 + (i % 8), 0, Math.PI * 2);
      ctx.fill();
    }
  }, maxAnisotropy);
}

function createBambooTexture(maxAnisotropy) {
  return makeCanvasTexture(512, (ctx, s) => {
    ctx.fillStyle = '#cfa062';
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 16) {
      ctx.fillStyle = y % 32 === 0 ? 'rgba(130, 82, 32, 0.28)' : 'rgba(245, 210, 155, 0.24)';
      ctx.fillRect(0, y, s, 8);
    }
    for (let x = 0; x < s; x += 24) {
      ctx.fillStyle = 'rgba(110, 68, 24, 0.16)';
      ctx.fillRect(x, 0, 4, s);
    }
  }, maxAnisotropy);
}

function createLeafTexture(maxAnisotropy) {
  return makeCanvasTexture(256, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, s, s);
    grad.addColorStop(0, '#57b847');
    grad.addColorStop(0.5, '#3b9a2f');
    grad.addColorStop(1, '#256d1d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    ctx.strokeStyle = 'rgba(190, 245, 160, 0.45)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(s * 0.5, s * 0.05);
    ctx.lineTo(s * 0.5, s * 0.95);
    ctx.stroke();

    ctx.lineWidth = 2;
    for (let y = s * 0.2; y < s * 0.85; y += s * 0.14) {
      ctx.beginPath();
      ctx.moveTo(s * 0.5, y);
      ctx.lineTo(s * 0.15, y - s * 0.08);
      ctx.moveTo(s * 0.5, y);
      ctx.lineTo(s * 0.85, y - s * 0.08);
      ctx.stroke();
    }
  }, maxAnisotropy);
}

function registerDisposables(group, list) {
  group.traverse((obj) => {
    if (obj.geometry) list.geometries.push(obj.geometry);
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => list.materials.push(m));
    }
  });
}

function buildBurger(bunTex, tomatoTex) {
  const g = new THREE.Group();

  const bunMat = new THREE.MeshStandardMaterial({
    map: bunTex,
    roughness: 0.55,
    metalness: 0.02,
  });
  const bottomBunMat = new THREE.MeshStandardMaterial({
    color: 0xd98a32,
    roughness: 0.65,
  });
  const pattyMat = new THREE.MeshStandardMaterial({
    color: 0x4f2614,
    roughness: 0.85,
  });
  const cheeseMat = new THREE.MeshStandardMaterial({
    color: 0xffc107,
    roughness: 0.35,
    metalness: 0.05,
  });
  const lettuceMat = new THREE.MeshStandardMaterial({
    color: 0x4fb839,
    roughness: 0.55,
  });
  const tomatoMat = new THREE.MeshStandardMaterial({
    map: tomatoTex,
    roughness: 0.2,
    metalness: 0.05,
  });

  // Bottom bun
  const bottomBun = new THREE.Mesh(
    new THREE.CylinderGeometry(1.55, 1.4, 0.55, 48),
    bottomBunMat
  );
  bottomBun.position.y = -0.75;
  g.add(bottomBun);

  // Patty
  const patty = new THREE.Mesh(
    new THREE.CylinderGeometry(1.58, 1.56, 0.45, 48),
    pattyMat
  );
  patty.position.y = -0.25;
  g.add(patty);

  // Melted cheese slice
  const cheese = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.12, 2.45), cheeseMat);
  cheese.position.y = 0.05;
  cheese.rotation.y = Math.PI / 4;
  g.add(cheese);

  // Tomato slice
  const tomato = new THREE.Mesh(
    new THREE.CylinderGeometry(1.42, 1.42, 0.16, 40),
    tomatoMat
  );
  tomato.position.y = 0.2;
  g.add(tomato);

  // Crisp lettuce ring
  const lettuce = new THREE.Mesh(
    new THREE.TorusGeometry(1.22, 0.24, 16, 40),
    lettuceMat
  );
  lettuce.rotation.x = Math.PI / 2;
  lettuce.position.y = 0.36;
  g.add(lettuce);

  // Top sesame bun dome
  const topBun = new THREE.Mesh(
    new THREE.SphereGeometry(1.56, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.52),
    bunMat
  );
  topBun.position.y = 0.42;
  topBun.scale.set(1, 0.78, 1);
  g.add(topBun);

  return g;
}

function buildSteamerMomos(bambooTex) {
  const g = new THREE.Group();

  const bambooMat = new THREE.MeshStandardMaterial({
    map: bambooTex,
    roughness: 0.68,
    metalness: 0.02,
  });
  const bambooDarkMat = new THREE.MeshStandardMaterial({
    color: 0x8f6230,
    roughness: 0.8,
  });
  const doughMat = new THREE.MeshStandardMaterial({
    color: 0xf7ecd7,
    roughness: 0.45,
    metalness: 0.02,
  });

  // Outer basket rim
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(1.85, 1.82, 0.9, 48, 1, true),
    bambooMat
  );
  g.add(rim);

  // Thick top lip
  const lip = new THREE.Mesh(
    new THREE.TorusGeometry(1.84, 0.09, 16, 48),
    bambooMat
  );
  lip.rotation.x = Math.PI / 2;
  lip.position.y = 0.44;
  g.add(lip);

  // Basket floor
  const floor = new THREE.Mesh(
    new THREE.CylinderGeometry(1.8, 1.8, 0.14, 48),
    bambooDarkMat
  );
  floor.position.y = -0.35;
  g.add(floor);

  // 5 pleated dumplings/momos
  const offsets = [
    [0, 0],
    [0.82, 0.25],
    [-0.82, 0.22],
    [0.48, -0.74],
    [-0.52, -0.72],
  ];
  offsets.forEach(([ox, oz], idx) => {
    const momo = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.46, 32, 24), doughMat);
    body.scale.set(1, 0.76, 1);
    momo.add(body);

    const knot = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.24, 16), doughMat);
    knot.position.y = 0.34;
    momo.add(knot);

    momo.position.set(ox, 0.08 + (idx === 0 ? 0.06 : 0), oz);
    momo.rotation.y = idx * 0.8;
    g.add(momo);
  });

  return g;
}

function buildPizzaSlice(pizzaTex) {
  const g = new THREE.Group();

  // Wedge shape
  const shape = new THREE.Shape();
  shape.moveTo(0, 1.85);
  shape.lineTo(-1.35, -1.25);
  shape.quadraticCurveTo(0, -1.55, 1.35, -1.25);
  shape.closePath();

  const extrudeSettings = {
    depth: 0.18,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.06,
    bevelThickness: 0.06,
  };

  const baseGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  baseGeo.center();

  const cheeseMat = new THREE.MeshStandardMaterial({
    map: pizzaTex,
    roughness: 0.38,
    metalness: 0.04,
  });
  const crustMat = new THREE.MeshStandardMaterial({
    color: 0xd98a36,
    roughness: 0.65,
  });
  const pepperoniMat = new THREE.MeshStandardMaterial({
    color: 0xb82419,
    roughness: 0.42,
  });
  const oliveMat = new THREE.MeshStandardMaterial({
    color: 0x1c1c1c,
    roughness: 0.3,
  });

  const sliceMesh = new THREE.Mesh(baseGeo, cheeseMat);
  g.add(sliceMesh);

  // Crust roll along bottom edge
  const crust = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 2.7, 24),
    crustMat
  );
  crust.rotation.z = Math.PI / 2;
  crust.position.set(0, -1.35, 0.06);
  g.add(crust);

  // Pepperoni discs
  const pepPositions = [
    [0, 0.45],
    [-0.45, -0.35],
    [0.48, -0.45],
    [-0.1, -0.82],
  ];
  pepPositions.forEach(([px, py]) => {
    const pep = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 24), pepperoniMat);
    pep.rotation.x = Math.PI / 2;
    pep.position.set(px, py, 0.16);
    g.add(pep);
  });

  // Black olive rings
  const olivePositions = [
    [0.24, -0.05],
    [-0.3, 0.12],
    [0.15, -0.95],
  ];
  olivePositions.forEach(([ox, oy]) => {
    const olive = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.04, 12, 24), oliveMat);
    olive.position.set(ox, oy, 0.17);
    g.add(olive);
  });

  return g;
}

function buildTomatoSlice(tomatoTex) {
  const g = new THREE.Group();
  const faceMat = new THREE.MeshStandardMaterial({
    map: tomatoTex,
    roughness: 0.15,
    metalness: 0.06,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xd62418,
    roughness: 0.22,
  });

  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 0.85, 0.22, 40),
    [skinMat, faceMat, faceMat]
  );
  g.add(disc);
  return g;
}

function buildBasilLeaf(leafTex) {
  const g = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.7);
  shape.bezierCurveTo(0.55, -0.4, 0.6, 0.35, 0, 0.8);
  shape.bezierCurveTo(-0.6, 0.35, -0.55, -0.4, 0, -0.7);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.02,
    bevelThickness: 0.02,
  });
  geo.center();

  const leafMat = new THREE.MeshStandardMaterial({
    map: leafTex,
    roughness: 0.38,
    metalness: 0.03,
  });
  const mesh = new THREE.Mesh(geo, leafMat);
  g.add(mesh);
  return g;
}

export default function Background3D({ darkMode = false }) {
  const mountRef = useRef(null);
  const darkRef = useRef(darkMode);
  const syncThemeRef = useRef(null);

  useEffect(() => {
    darkRef.current = darkMode;
    syncThemeRef.current?.();
  }, [darkMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.z = 27;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    // Studio 3-point + hemisphere lighting for ultra-HD depth
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xffd27d, 0.95);
    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.65);
    keyLight.position.set(12, 16, 20);
    const fillLight = new THREE.DirectionalLight(0xffe0b2, 0.65);
    fillLight.position.set(-14, -6, 12);
    const rimLight = new THREE.DirectionalLight(0xffc107, 0.85);
    rimLight.position.set(0, 14, -14);
    scene.add(hemiLight, keyLight, fillLight, rimLight);

    const disposables = {
      geometries: [],
      materials: [],
      textures: [],
    };

    const bunTex = createBunTexture(maxAnisotropy);
    const tomatoTex = createTomatoTexture(maxAnisotropy);
    const pizzaTex = createPizzaTexture(maxAnisotropy);
    const bambooTex = createBambooTexture(maxAnisotropy);
    const leafTex = createLeafTexture(maxAnisotropy);
    disposables.textures.push(bunTex, tomatoTex, pizzaTex, bambooTex, leafTex);

    // Sweeping organic 3D ribbon curves framing the perimeter (Zomato-inspired)
    const curveMat = new THREE.MeshStandardMaterial({
      color: darkRef.current ? 0xffc107 : 0xe59f00,
      roughness: 0.35,
      metalness: 0.15,
      transparent: true,
      opacity: darkRef.current ? 0.34 : 0.42,
    });
    disposables.materials.push(curveMat);

    const curvesGroup = new THREE.Group();
    scene.add(curvesGroup);

    const leftCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-22, 12, -8),
      new THREE.Vector3(-12, 8, -6),
      new THREE.Vector3(-16, 2, -7),
      new THREE.Vector3(-11, -5, -6),
      new THREE.Vector3(-17, -12, -8),
    ]);
    const rightCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(21, 11, -8),
      new THREE.Vector3(12, 6, -6),
      new THREE.Vector3(16, -1, -7),
      new THREE.Vector3(11, -7, -6),
      new THREE.Vector3(19, -13, -8),
    ]);

    [leftCurve, rightCurve].forEach((curve) => {
      const tubeGeo = new THREE.TubeGeometry(curve, 120, 0.055, 16, false);
      disposables.geometries.push(tubeGeo);
      const tubeMesh = new THREE.Mesh(tubeGeo, curveMat);
      curvesGroup.add(tubeMesh);
    });

    const group = new THREE.Group();
    scene.add(group);

    // Perimeter-framed 3D food items (kept near edges so center content stays crisp)
    const burger = buildBurger(bunTex, tomatoTex);
    burger.rotation.set(0.32, 0.45, -0.15);

    const momos = buildSteamerMomos(bambooTex);
    momos.rotation.set(0.55, -0.4, 0.15);

    const pizza = buildPizzaSlice(pizzaTex);
    pizza.rotation.set(0.35, -0.35, -0.45);

    const tomatoLeft = buildTomatoSlice(tomatoTex);
    tomatoLeft.rotation.set(0.85, 0.3, 0.4);

    const tomatoRight = buildTomatoSlice(tomatoTex);
    tomatoRight.rotation.set(0.75, -0.4, -0.3);

    const leafTop = buildBasilLeaf(leafTex);
    leafTop.rotation.set(0.4, 0.5, -0.5);

    const itemSpecs = [
      { mesh: burger, xFrac: -0.9, yFrac: 0.14, z: -1, baseScale: 1.0 },
      { mesh: momos, xFrac: 0.88, yFrac: 0.56, z: -2, baseScale: 0.96 },
      { mesh: pizza, xFrac: 0.9, yFrac: -0.46, z: -1.5, baseScale: 1.05 },
      { mesh: tomatoLeft, xFrac: -0.92, yFrac: -0.62, z: -3, baseScale: 0.82 },
      { mesh: tomatoRight, xFrac: 0.92, yFrac: 0.04, z: -3.5, baseScale: 0.76 },
      { mesh: leafTop, xFrac: -0.5, yFrac: 0.78, z: -4, baseScale: 0.78 },
    ];

    const items = itemSpecs.map((spec, i) => {
      const { mesh } = spec;
      mesh.userData = {
        baseY: 0,
        baseRotX: mesh.rotation.x,
        baseRotY: mesh.rotation.y,
        speed: 0.45 + (i % 3) * 0.18,
        phase: i * 1.15,
      };
      registerDisposables(mesh, disposables);
      group.add(mesh);
      return mesh;
    });

    const layoutForViewport = () => {
      const aspect = window.innerWidth / Math.max(1, window.innerHeight);
      const vFovRad = (camera.fov * Math.PI) / 180;
      const halfH = Math.tan(vFovRad / 2) * camera.position.z;
      const halfW = halfH * aspect;
      const isCompact = window.innerWidth < 640;
      const isTablet = window.innerWidth >= 640 && window.innerWidth < 1024;
      const deviceScale = isCompact ? 0.56 : isTablet ? 0.78 : 1.0;

      // Scale sweeping curves to stay visible on narrow phones & ultrawide screens
      curvesGroup.scale.set(Math.max(0.38, halfW / 16), 1, 1);

      itemSpecs.forEach((spec) => {
        const x = spec.xFrac * Math.min(halfW * 0.92, 15.5);
        const y = spec.yFrac * Math.min(halfH * 0.88, 10.0);
        spec.mesh.position.set(x, y, spec.z);
        spec.mesh.scale.setScalar(spec.baseScale * deviceScale);
        spec.mesh.userData.baseY = y;
      });
    };

    layoutForViewport();

    let targetMouseX = 0;
    let targetMouseY = 0;
    const onMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2.0;
      targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 1.6;
    };
    const onTouchMove = (e) => {
      const touch = e.touches[0];
      if (!touch) return;
      targetMouseX = (touch.clientX / window.innerWidth - 0.5) * 1.6;
      targetMouseY = -(touch.clientY / window.innerHeight - 0.5) * 1.2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      layoutForViewport();
      if (prefersReduced) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', onResize);

    let rafId = null;
    const clock = new THREE.Clock();
    const targetCurveColor = new THREE.Color();

    const applyTheme = (instant = false) => {
      const isDark = darkRef.current;
      targetCurveColor.setHex(isDark ? 0xffc107 : 0xe59f00);
      const targetOpacity = isDark ? 0.34 : 0.42;
      const targetHemi = isDark ? 0.78 : 0.95;

      if (instant) {
        curveMat.color.copy(targetCurveColor);
        curveMat.opacity = targetOpacity;
        hemiLight.intensity = targetHemi;
      } else {
        curveMat.color.lerp(targetCurveColor, 0.08);
        curveMat.opacity += (targetOpacity - curveMat.opacity) * 0.08;
        hemiLight.intensity += (targetHemi - hemiLight.intensity) * 0.08;
      }
    };

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      applyTheme(prefersReduced);

      const scrollRatio = window.scrollY * 0.00055;
      group.rotation.y += (targetMouseX * 0.08 - group.rotation.y) * 0.045;
      group.rotation.x += (targetMouseY * 0.06 + scrollRatio - group.rotation.x) * 0.045;

      for (const item of items) {
        const { baseY, baseRotX, baseRotY, speed, phase } = item.userData;
        item.position.y = baseY + Math.sin(t * speed + phase) * 0.45;
        item.rotation.y = baseRotY + Math.sin(t * 0.35 + phase) * 0.22;
        item.rotation.x = baseRotX + Math.cos(t * 0.3 + phase) * 0.12;
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    syncThemeRef.current = () => {
      if (prefersReduced) {
        applyTheme(true);
        renderer.render(scene, camera);
      }
    };

    renderFrame();

    return () => {
      syncThemeRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', onResize);
      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
      disposables.textures.forEach((tx) => tx.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-55 dark:opacity-50"
    />
  );
}
