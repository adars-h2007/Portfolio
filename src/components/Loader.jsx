import { useEffect, useState } from 'react';
import { profile } from '../data/profile.js';
import { usePrefersReducedMotion } from '../hooks/hooks.js';

/** Intro loader: counter, then a curtain that lifts to reveal the page. */
export default function Loader({ onDone }) {
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('is-loading');
    const total = reduced ? 250 : 1500;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const t = Math.min((now - start) / total, 1);
      setProgress(Math.round((1 - Math.pow(1 - t, 2.2)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setLeaving(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  useEffect(() => {
    if (!leaving) return undefined;
    document.documentElement.classList.remove('is-loading');
    onDone?.();
    const id = setTimeout(() => setGone(true), reduced ? 0 : 900);
    return () => clearTimeout(id);
  }, [leaving, onDone, reduced]);

  if (gone) return null;
  return (
    <div className={`loader${leaving ? ' is-leaving' : ''}`} role="status" aria-live="polite">
      <div className="loader-inner">
        <div className="loader-mark" aria-hidden="true">
          {profile.initials}
        </div>
        <p className="loader-name">{profile.name}</p>
        <div className="loader-bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <p className="loader-count">
          <span className="sr-only">Loading portfolio, </span>
          {progress}%
        </p>
      </div>
    </div>
  );
}
