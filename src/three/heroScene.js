import * as THREE from 'three';

/**
 * Hero scene: "the stack". Three matte slabs (interface, API, database) with a drawn
 * surface each, joined by rods that carry small request packets up and down.
 * Click pulls the layers apart. Everything is procedural (canvas textures + boxes),
 * so no model or image files are downloaded beyond the code-split three.js chunk.
 */

const AMBER = '#ffb224';
const INK = '#15120f';
const PAPER = '#efe7d8';

function makeTexture(draw) {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 440;
  const g = c.getContext('2d');
  g.fillStyle = INK;
  g.fillRect(0, 0, c.width, c.height);
  draw(g, c.width, c.height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function label(g, text, w) {
  g.font = '600 26px "JetBrains Mono", ui-monospace, monospace';
  g.fillStyle = AMBER;
  g.textAlign = 'right';
  g.fillText(text, w - 34, 56);
  g.textAlign = 'left';
}

const surfaces = {
  interface: (g, w, h) => {
    g.strokeStyle = 'rgba(239,231,216,0.55)';
    g.lineWidth = 3;
    g.strokeRect(34, 34, w - 68, h - 68);
    g.beginPath();
    g.moveTo(34, 96);
    g.lineTo(w - 34, 96);
    g.stroke();
    [0, 1, 2].forEach((i) => {
      g.fillStyle = i === 0 ? AMBER : 'rgba(239,231,216,0.4)';
      g.beginPath();
      g.arc(66 + i * 26, 65, 7, 0, Math.PI * 2);
      g.fill();
    });
    g.fillStyle = 'rgba(239,231,216,0.85)';
    g.fillRect(64, 132, 250, 22);
    g.fillStyle = 'rgba(239,231,216,0.3)';
    g.fillRect(64, 172, 190, 12);
    g.fillRect(64, 196, 150, 12);
    g.fillStyle = AMBER;
    g.fillRect(64, 240, 120, 38);
    [0, 1, 2].forEach((i) => {
      g.strokeStyle = 'rgba(239,231,216,0.4)';
      g.strokeRect(64 + i * 172, 306, 152, 78);
    });
    g.strokeStyle = 'rgba(239,231,216,0.35)';
    g.strokeRect(360, 128, 214, 150);
    g.beginPath();
    g.moveTo(360, 278);
    g.lineTo(440, 200);
    g.lineTo(490, 240);
    g.lineTo(574, 150);
    g.stroke();
    label(g, 'React', w);
  },
  api: (g, w, h) => {
    const rows = [
      ['POST', '/api/auth/login', '200'],
      ['GET', '/api/projects', '200'],
      ['GET', '/api/projects/{id}', '200'],
      ['POST', '/api/clips', '201'],
      ['PUT', '/api/clips/{id}', '200'],
      ['DELETE', '/api/clips/{id}', '204'],
    ];
    g.font = '500 25px "JetBrains Mono", ui-monospace, monospace';
    rows.forEach(([verb, path, code], i) => {
      const y = 120 + i * 48;
      g.fillStyle = i === 1 ? AMBER : 'rgba(239,231,216,0.5)';
      g.fillText(verb, 44, y);
      g.fillStyle = i === 1 ? PAPER : 'rgba(239,231,216,0.75)';
      g.fillText(path, 160, y);
      g.fillStyle = i === 1 ? AMBER : 'rgba(239,231,216,0.4)';
      g.textAlign = 'right';
      g.fillText(code, w - 44, y);
      g.textAlign = 'left';
    });
    g.strokeStyle = 'rgba(239,231,216,0.2)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(34, 84);
    g.lineTo(w - 34, 84);
    g.stroke();
    label(g, 'Spring Boot', w);
  },
  database: (g, w, h) => {
    const cols = [44, 190, 360, 500];
    const head = ['id', 'title', 'stack', 'year'];
    g.font = '500 23px "JetBrains Mono", ui-monospace, monospace';
    g.fillStyle = AMBER;
    head.forEach((t, i) => g.fillText(t, cols[i], 128));
    g.strokeStyle = 'rgba(239,231,216,0.45)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(34, 148);
    g.lineTo(w - 34, 148);
    g.stroke();
    for (let r = 0; r < 5; r++) {
      const y = 190 + r * 46;
      g.fillStyle = 'rgba(239,231,216,0.65)';
      g.fillText(String(r + 1), cols[0], y);
      g.fillStyle = 'rgba(239,231,216,0.28)';
      g.fillRect(cols[1], y - 16, 120 + ((r * 37) % 60), 14);
      g.fillRect(cols[2], y - 16, 90 + ((r * 53) % 50), 14);
      g.fillRect(cols[3], y - 16, 60, 14);
      g.strokeStyle = 'rgba(239,231,216,0.1)';
      g.beginPath();
      g.moveTo(34, y + 16);
      g.lineTo(w - 34, y + 16);
      g.stroke();
    }
    label(g, 'MySQL', w);
  },
};

export function createHeroScene(canvas, { reduced = false, mobile = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  camera.position.set(5.4, 4.6, 6.4);
  camera.lookAt(0, 0.05, 0);

  const root = new THREE.Group();
  scene.add(root);

  // Warm key light and a cool, dim fill so the slab sides read as solid objects.
  scene.add(new THREE.HemisphereLight(0xfff1dc, 0x1a1410, 0.9));
  const key = new THREE.DirectionalLight(0xffd9a0, 2.1);
  key.position.set(3, 6, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fb4ff, 0.5);
  rim.position.set(-5, 2, -3);
  scene.add(rim);

  const W = 3.3;
  const D = 2.3;
  const H = 0.3;
  const layers = ['interface', 'api', 'database'].map((id) => {
    const topTex = makeTexture(surfaces[id]);
    const side = new THREE.MeshStandardMaterial({ color: 0x241f1a, roughness: 0.85, metalness: 0.05 });
    const top = new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.7, metalness: 0.05 });
    const geo = new THREE.BoxGeometry(W, H, D);
    // Material order: +x, -x, +y (top), -y, +z, -z
    const mesh = new THREE.Mesh(geo, [side, side, top, side, side, side]);
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(geo),
      new THREE.LineBasicMaterial({ color: 0xefe7d8, transparent: true, opacity: 0.35 }),
    );
    mesh.add(edges);
    root.add(mesh);
    return mesh;
  });

  // Rods between layers; packets slide along them.
  const rodMat = new THREE.MeshBasicMaterial({ color: 0x8a6a2f });
  const rodPos = [
    [-1.45, -0.95],
    [1.45, -0.95],
    [-1.45, 0.95],
    [1.45, 0.95],
  ];
  const rods = rodPos.map(([x, z]) => {
    const rod = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1, 0.035), rodMat);
    rod.position.set(x, 0, z);
    root.add(rod);
    return rod;
  });
  const packetMat = new THREE.MeshBasicMaterial({ color: AMBER });
  const packets = [];
  for (let i = 0; i < (mobile ? 4 : 6); i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.11), packetMat);
    m.userData = { rod: i % 4, phase: i / 6, dir: i % 2 ? 1 : -1, speed: 0.16 + (i % 3) * 0.04 };
    root.add(m);
    packets.push(m);
  }

  // Soft contact shadow under the stack.
  const sc = document.createElement('canvas');
  sc.width = sc.height = 128;
  const sg = sc.getContext('2d');
  const grad = sg.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(0,0,0,0.65)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  sg.fillStyle = grad;
  sg.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 5),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);

  // Interaction state.
  const pointer = { x: 0, y: 0 };
  const target = { x: 0, y: 0 };
  let gap = 0.42;
  let gapTarget = 0.42;
  let spread = false;
  let visible = true;
  let raf = 0;

  const onPointer = (e) => {
    const r = canvas.getBoundingClientRect();
    target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  const onClick = () => {
    spread = !spread;
    gapTarget = spread ? 1.05 : 0.42;
    if (reduced) {
      gap = gapTarget;
      layout(0);
      renderer.render(scene, camera);
    }
  };
  window.addEventListener('pointermove', onPointer, { passive: true });
  canvas.addEventListener('pointerdown', onClick);

  function layout(t) {
    const total = (layers.length - 1) * (H + gap);
    layers.forEach((m, i) => {
      m.position.y = total / 2 - i * (H + gap) + (reduced ? 0 : Math.sin(t * 0.8 + i * 1.3) * 0.015);
    });
    rods.forEach((r) => {
      r.scale.y = total;
      r.position.y = 0;
    });
    shadow.position.y = -total / 2 - H / 2 - 0.06;
    packets.forEach((p) => {
      const rod = rodPos[p.userData.rod];
      const u = (((t * p.userData.speed * p.userData.dir + p.userData.phase) % 1) + 1) % 1;
      p.position.set(rod[0], total / 2 - u * total, rod[1]);
      p.rotation.y = t * 1.5;
    });
  }

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(5.4, 4.6, 6.4).multiplyScalar(w / h < 0.9 ? 1.2 : 1);
    camera.lookAt(0, 0.05, 0);
    camera.updateProjectionMatrix();
    if (reduced || !visible) renderer.render(scene, camera);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  layout(0);
  resize();

  const clock = new THREE.Clock();
  const frame = () => {
    raf = requestAnimationFrame(frame);
    const t = clock.getElapsedTime();
    pointer.x += (target.x - pointer.x) * 0.05;
    pointer.y += (target.y - pointer.y) * 0.05;
    gap += (gapTarget - gap) * 0.07;
    root.rotation.y = pointer.x * 0.5 - 0.1;
    root.rotation.x = pointer.y * 0.08;
    layout(t);
    renderer.render(scene, camera);
  };

  const start = () => {
    if (reduced || raf || !visible || document.hidden) return;
    clock.getDelta();
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);

  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    visible ? start() : stop();
  });
  io.observe(canvas);

  if (reduced) renderer.render(scene, camera);
  else start();

  return {
    dispose() {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('pointerdown', onClick);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach((m) => {
          m.map?.dispose();
          m.dispose();
        });
      });
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
