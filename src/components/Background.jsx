import { useEffect, useRef } from 'react';

/**
 * Backdrop: a topographic contour map drawn once on canvas (marching squares over fractal noise).
 * It drifts slowly with scroll, and a brighter copy of the same map is revealed around the pointer.
 */

const hash = (x, y) => {
  let h = (x * 374761393 + y * 668265263 + 1274126177) | 0;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
const smooth = (t) => t * t * (3 - 2 * t);
const vnoise = (x, y) => {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const u = smooth(x - xi);
  const v = smooth(y - yi);
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const field = (x, y) => {
  let amp = 1;
  let f = 1;
  let sum = 0;
  let norm = 0;
  for (let o = 0; o < 4; o++) {
    sum += vnoise(x * f + o * 17.3, y * f - o * 9.1) * amp;
    norm += amp;
    amp *= 0.5;
    f *= 2;
  }
  return sum / norm;
};

// Marching-squares edge pairs per case; edges: 0 top, 1 right, 2 bottom, 3 left.
const SEGMENTS = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[0, 3], [2, 1]], [[0, 2]], [[0, 3]], [[0, 3]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];

function drawContours(ctx, width, height, cell, stroke, strongStroke) {
  const cols = Math.ceil(width / cell) + 1;
  const rows = Math.ceil(height / cell) + 1;
  const scale = 0.0034 * cell;
  const grid = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) grid[j * cols + i] = field(i * scale + 3.7, j * scale + 11.2);

  const levels = 22;
  ctx.clearRect(0, 0, width, height);
  ctx.lineCap = 'round';
  for (let l = 1; l < levels; l++) {
    const iso = 0.2 + (l / levels) * 0.6;
    const major = l % 5 === 0;
    ctx.strokeStyle = major ? strongStroke : stroke;
    ctx.lineWidth = major ? 1.4 : 0.8;
    ctx.beginPath();
    for (let j = 0; j < rows - 1; j++) {
      for (let i = 0; i < cols - 1; i++) {
        const a = grid[j * cols + i];
        const b = grid[j * cols + i + 1];
        const c = grid[(j + 1) * cols + i + 1];
        const d = grid[(j + 1) * cols + i];
        const idx = (a > iso ? 8 : 0) | (b > iso ? 4 : 0) | (c > iso ? 2 : 0) | (d > iso ? 1 : 0);
        const segs = SEGMENTS[idx];
        if (!segs.length) continue;
        const x = i * cell;
        const y = j * cell;
        const pt = (e) => {
          if (e === 0) return [x + cell * ((iso - a) / (b - a)), y];
          if (e === 1) return [x + cell, y + cell * ((iso - b) / (c - b))];
          if (e === 2) return [x + cell * ((iso - d) / (c - d)), y + cell];
          return [x, y + cell * ((iso - a) / (d - a))];
        };
        for (const [e1, e2] of segs) {
          const p = pt(e1);
          const q = pt(e2);
          ctx.moveTo(p[0], p[1]);
          ctx.lineTo(q[0], q[1]);
        }
      }
    }
    ctx.stroke();
  }
}

export default function Background() {
  const dim = useRef(null);
  const lit = useRef(null);

  useEffect(() => {
    const render = () => {
      const w = window.innerWidth;
      const h = Math.round(window.innerHeight * 1.35);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cell = w < 700 ? 16 : 12;
      [
        [dim.current, 'rgba(239, 231, 216, 0.075)', 'rgba(239, 231, 216, 0.15)'],
        [lit.current, 'rgba(255, 178, 36, 0.35)', 'rgba(255, 178, 36, 0.7)'],
      ].forEach(([cv, a, b]) => {
        if (!cv) return;
        cv.width = w * dpr;
        cv.height = h * dpr;
        cv.style.height = `${h}px`;
        const ctx = cv.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawContours(ctx, w, h, cell, a, b);
      });
    };
    render();
    let timer = 0;
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastW) return; // ignore mobile URL-bar height changes
      lastW = window.innerWidth;
      window.clearTimeout(timer);
      timer = window.setTimeout(render, 200);
    };
    window.addEventListener('resize', onResize);

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const root = document.documentElement;
    let raf = 0;
    let x = window.innerWidth * 0.7;
    let y = window.innerHeight * 0.35;
    const apply = () => {
      raf = 0;
      root.style.setProperty('--cx', `${x}px`);
      root.style.setProperty('--cy', `${y}px`);
    };
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    if (fine) window.addEventListener('pointermove', onMove, { passive: true });
    apply();

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div className="bg" aria-hidden="true">
      <canvas ref={dim} className="bg-map" />
      <canvas ref={lit} className="bg-map bg-map-lit" />
      <div className="bg-grain" />
      <p className="bg-coords">16.7050° N, 74.2433° E</p>
    </div>
  );
}
