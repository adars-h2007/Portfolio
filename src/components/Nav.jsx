import { useEffect, useState } from 'react';
import Icon from './Icons.jsx';
import { profile } from '../data/profile.js';
import { useActiveSection } from '../hooks/hooks.js';

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
const ids = ['top', ...sections.map((s) => s.id)];

export default function Nav() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="nav-bar glass">
        <a className="brand" href="#top" onClick={go} aria-label={`${profile.name}, back to top`}>
          <span className="brand-mark">{profile.initials}</span>
          <span className="brand-dot" aria-hidden="true" />
        </a>
        <nav id="site-menu" className="nav-links" aria-label="Main">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={go} className={active === s.id ? 'is-active' : ''} aria-current={active === s.id ? 'true' : undefined}>
              {s.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href={profile.resume} download>
          <Icon name="download" size={16} />
          <span>Resume</span>
        </a>
        <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((v) => !v)}>
          <Icon name={open ? 'close' : 'menu'} />
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
    </header>
  );
}
