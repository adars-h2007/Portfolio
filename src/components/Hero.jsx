import { useEffect, useRef, useState } from 'react';
import Icon from './Icons.jsx';
import { Magnetic } from './ui.jsx';
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { usePrefersReducedMotion } from '../hooks/hooks.js';

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

/** Lazy-loads three.js after first paint so the 3D scene never blocks initial load. */
function HeroCanvas() {
  const canvasRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let handle;
    const start = async () => {
      if (cancelled || !webglAvailable() || !canvasRef.current) return;
      try {
        const { createHeroScene } = await import('../three/heroScene.js');
        if (cancelled) return;
        handle = createHeroScene(canvasRef.current, { reduced, mobile: window.matchMedia('(max-width: 768px)').matches });
        setReady(true);
      } catch {
        /* The CSS orb below stays as the fallback. */
      }
    };
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 500);
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      handle?.dispose();
    };
  }, [reduced]);

  return (
    <div className="hero-visual">
      <canvas ref={canvasRef} className={ready ? 'is-ready' : ''} aria-hidden="true" />
      <div className="stack-fallback" aria-hidden="true">
        <i /><i /><i />
      </div>
      <p className="hero-hint" aria-hidden="true">
        Click or tap to pull the layers apart.
      </p>
    </div>
  );
}

function Typewriter({ words }) {
  const reduced = usePrefersReducedMotion();
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (reduced) return undefined;
    let w = 0;
    let i = words[0].length;
    let deleting = false;
    let id;
    const tick = () => {
      const word = words[w];
      i += deleting ? -1 : 1;
      setText(word.slice(0, i));
      let wait = deleting ? 38 : 70;
      if (!deleting && i === word.length) {
        deleting = true;
        wait = 1700;
      } else if (deleting && i === 0) {
        deleting = false;
        w = (w + 1) % words.length;
        wait = 350;
      }
      id = setTimeout(tick, wait);
    };
    id = setTimeout(tick, 1800);
    return () => clearTimeout(id);
  }, [words, reduced]);
  return (
    <span className="typed" aria-hidden="true">
      {text}
      <i className="caret" />
    </span>
  );
}

export default function Hero({ onOpenProject }) {
  const featured = projects.filter((p) => p.featured);
  const [first, ...rest] = profile.name.split(' ');
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status-pill">
            <span className="pulse" aria-hidden="true" />
            {profile.status}
          </p>
          <p className="hello hero-in" style={{ '--i': 0 }}>
            Hello, I’m
          </p>
          <h1 id="hero-title" className="hero-name" aria-label={profile.name}>
            {[first, rest.join(' ')].map((word, wi) => (
              <span className="hero-word" key={word} aria-hidden="true">
                {[...word].map((ch, ci) => (
                  <span className={`ch${wi ? ' grad-text' : ''}`} style={{ '--i': wi * 6 + ci }} key={ci}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero-role hero-in" style={{ '--i': 9 }}>
            <span className="sr-only">{profile.title}</span>
            <Typewriter words={profile.roles} />
          </p>
          <p className="hero-tagline hero-in" style={{ '--i': 10 }}>
            {profile.tagline}
          </p>
          <div className="hero-actions hero-in" style={{ '--i': 11 }}>
            <Magnetic>
              <a className="btn btn-primary" href={profile.resume} download>
                <Icon name="download" size={18} />
                Download Resume
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href="#projects">
                View Projects
                <Icon name="arrow" size={18} />
              </a>
            </Magnetic>
          </div>
          <ul className="hero-socials hero-in" style={{ '--i': 12 }} aria-label="Social links">
            <li>
              <a className="icon-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
                <Icon name="github" size={20} />
              </a>
            </li>
            <li>
              <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
                <Icon name="linkedin" size={20} />
              </a>
            </li>
            <li>
              <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email">
                <Icon name="mail" size={20} />
              </a>
            </li>
          </ul>
        </div>
        <HeroCanvas />
      </div>

      <div className="container hero-featured hero-in" style={{ '--i': 14 }}>
        <p className="hero-featured-label">Featured projects</p>
        <ul className="hero-featured-list">
          {featured.map((p) => (
            <li key={p.id}>
              <button type="button" className="chip chip-project" style={{ '--hue': p.hue }} onClick={() => onOpenProject(p.id)}>
                <span className="chip-dot" aria-hidden="true" />
                {p.title}
                <span className="chip-kind">{p.kind}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to About">
        <span aria-hidden="true" />
      </a>
    </section>
  );
}
