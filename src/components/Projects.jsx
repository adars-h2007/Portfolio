import { useEffect, useRef } from 'react';
import Icon from './Icons.jsx';
import { Reveal, SectionHeading, TiltCard } from './ui.jsx';
import { projects, projectCategories } from '../data/projects.js';
import { base } from '../data/profile.js';

/** Generated UI preview. Replace it with a real screenshot by setting `image` on a project. */
function ProjectArt({ project }) {
  const { art, hue } = project;
  const c1 = `hsl(${hue} 78% 58%)`;
  const c2 = `hsl(${(hue + 60) % 360} 78% 62%)`;
  const dim = 'rgba(255,255,255,.14)';
  const id = `g-${project.id}`;
  return (
    <svg className="art" viewBox="0 0 320 180" role="img" aria-label={`Illustrated preview of ${project.title}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="1" stopColor={c2} />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`hsl(${hue} 55% 9%)`} />
      <rect x="14" y="12" width="292" height="156" rx="10" fill="rgba(255,255,255,.04)" stroke={dim} />
      <circle cx="28" cy="26" r="3" fill="#ff5f57" />
      <circle cx="39" cy="26" r="3" fill="#febc2e" />
      <circle cx="50" cy="26" r="3" fill="#28c840" />
      {art === 'dashboard' && (
        <g>
          <rect x="24" y="42" width="52" height="116" rx="6" fill={dim} />
          {[0, 1, 2].map((i) => <rect key={i} x={86 + i * 72} y="42" width="64" height="34" rx="6" fill={dim} />)}
          <path d="M88 140 L120 112 L150 126 L190 92 L226 108 L292 70" fill="none" stroke={`url(#${id})`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="86" y="84" width="206" height="74" rx="6" fill="rgba(255,255,255,.04)" />
        </g>
      )}
      {art === 'map' && (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${24 + i * 50} 40 V158`} stroke={dim} />)}
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M24 ${54 + i * 34} H296`} stroke={dim} />)}
          <path d="M44 138 C100 130 112 80 168 92 S250 70 276 52" fill="none" stroke={`url(#${id})`} strokeWidth="3.5" strokeLinecap="round" strokeDasharray="2 7" />
          <circle cx="276" cy="52" r="14" fill={c1} opacity=".25" />
          <circle cx="276" cy="52" r="6" fill={c1} />
          <circle cx="44" cy="138" r="5" fill={c2} />
        </g>
      )}
      {art === 'video' && (
        <g>
          <rect x="24" y="42" width="170" height="86" rx="8" fill={dim} />
          <path d="M96 72 L96 100 L120 86 Z" fill={`url(#${id})`} />
          <rect x="204" y="42" width="38" height="86" rx="7" fill={`url(#${id})`} opacity=".55" />
          <rect x="250" y="42" width="38" height="86" rx="7" fill={dim} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={24 + i * 56} y="138" width="46" height="14" rx="4" fill={i === 1 ? `url(#${id})` : dim} />)}
        </g>
      )}
      {art === 'tag' && (
        <g>
          <rect x="116" y="34" width="88" height="126" rx="8" fill="rgba(255,255,255,.92)" />
          <rect x="130" y="46" width="60" height="9" rx="3" fill="#111" />
          <rect x="130" y="62" width="34" height="6" rx="2" fill="#555" />
          <rect x="130" y="74" width="26" height="6" rx="2" fill="#555" />
          {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={130 + i * 3.8} y="96" width={i % 3 ? 1.6 : 2.8} height="44" fill="#111" />)}
          <rect x="30" y="60" width="64" height="9" rx="4" fill={dim} />
          <rect x="30" y="78" width="48" height="9" rx="4" fill={`url(#${id})`} opacity=".7" />
          <rect x="226" y="60" width="64" height="9" rx="4" fill={dim} />
          <rect x="226" y="78" width="48" height="9" rx="4" fill={dim} />
        </g>
      )}
      {art === 'list' && (
        <g>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x="24" y={42 + i * 24} width="272" height="18" rx="6" fill={i === 1 ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.05)'} />
              <circle cx="38" cy={51 + i * 24} r="4" fill={i === 1 ? c1 : dim} />
              <rect x="52" y={48 + i * 24} width={90 + ((i * 37) % 60)} height="6" rx="3" fill={dim} />
              <rect x="248" y={48 + i * 24} width="36" height="6" rx="3" fill={i === 1 ? `url(#${id})` : dim} />
            </g>
          ))}
        </g>
      )}
      {art === 'cards' && (
        <g>
          <rect x="24" y="42" width="130" height="68" rx="8" fill={`url(#${id})`} opacity=".5" />
          <rect x="162" y="42" width="60" height="68" rx="8" fill={dim} />
          <rect x="230" y="42" width="66" height="32" rx="8" fill={dim} />
          <rect x="230" y="78" width="66" height="32" rx="8" fill="rgba(255,255,255,.08)" />
          <rect x="24" y="118" width="90" height="40" rx="8" fill={dim} />
          <rect x="122" y="118" width="174" height="40" rx="8" fill="rgba(255,255,255,.07)" />
        </g>
      )}
      {art === 'site' && (
        <g>
          <rect x="24" y="40" width="272" height="12" rx="5" fill={dim} />
          <rect x="24" y="66" width="130" height="14" rx="5" fill={`url(#${id})`} />
          <rect x="24" y="88" width="104" height="7" rx="3" fill={dim} />
          <rect x="24" y="101" width="84" height="7" rx="3" fill={dim} />
          <rect x="24" y="120" width="52" height="16" rx="8" fill={c1} opacity=".8" />
          <rect x="176" y="62" width="120" height="86" rx="10" fill="rgba(255,255,255,.07)" />
          <circle cx="236" cy="105" r="22" fill={`url(#${id})`} opacity=".6" />
        </g>
      )}
    </svg>
  );
}

function ProjectCard({ project, index, onOpen }) {
  const extra = project.stack.length - 5;
  return (
    <Reveal as="li" className={`project-cell${project.featured ? ' is-featured' : ''}`} variant="up" delay={(index % 3) * 80}>
      <TiltCard className="project" max={8} style={{ '--hue': project.hue }}>
        <button type="button" className="project-open" onClick={() => onOpen(project.id)} aria-label={`View details of ${project.title}`}>
          <div className="project-media">
            {project.image ? <img src={`${base}${project.image}`} alt={`${project.illustrative ? 'Illustrative preview of' : 'Screenshot of'} ${project.title}`} loading="lazy" /> : <ProjectArt project={project} />}
            <span className="project-kind">{project.kind}</span>
            {project.illustrative && <span className="media-note">Illustrative preview</span>}
            {project.featured && <span className="project-badge">Featured</span>}
          </div>
        </button>
        <div className="project-body">
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <ul className="pills" aria-label={`Technologies used in ${project.title}`}>
            {project.stack.slice(0, 5).map((t) => (
              <li key={t} className="pill">{t}</li>
            ))}
            {extra > 0 && <li className="pill pill-more">+{extra}</li>}
          </ul>
          <div className="project-actions">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onOpen(project.id)}>
              Details
            </button>
            {project.github && (
              <a className="btn btn-ghost btn-sm" href={project.github} target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={16} />
                GitHub<span className="sr-only"> for {project.title} (opens in a new tab)</span>
              </a>
            )}
            {project.live && (
              <a className="btn btn-primary btn-sm" href={project.live} target="_blank" rel="noopener noreferrer">
                <Icon name="external" size={16} />
                Live demo<span className="sr-only"> of {project.title} (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}

function ProjectModal({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (project && !dlg.open) dlg.showModal();
    if (!project && dlg.open) dlg.close();
  }, [project]);

  return (
    <dialog ref={ref} className="modal glass" aria-labelledby="modal-title" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      {project && (
        <div className="modal-body" style={{ '--hue': project.hue }}>
          <button type="button" className="modal-close" onClick={() => ref.current.close()} aria-label="Close project details">
            <Icon name="close" size={20} />
          </button>
          <div className="modal-media">{project.image ? <img src={`${base}${project.image}`} alt="" /> : <ProjectArt project={project} />}{project.illustrative && <span className="media-note">Illustrative preview</span>}</div>
          <p className="project-kind-inline">{project.kind}</p>
          <h3 id="modal-title">{project.title}</h3>
          <p className="modal-summary">{project.summary}</p>
          {project.highlights?.length > 0 && (
            <ul className="highlights">
              {project.highlights.map((h) => (
                <li key={h}>
                  <Icon name="check" size={16} />
                  {h}
                </li>
              ))}
            </ul>
          )}
          <ul className="pills" aria-label="Technologies">
            {project.stack.map((t) => (
              <li key={t} className="pill">{t}</li>
            ))}
          </ul>
          <div className="project-actions">
            {project.github && (
              <a className="btn btn-ghost" href={project.github} target="_blank" rel="noopener noreferrer">
                <Icon name="github" size={18} /> GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {project.live && (
              <a className="btn btn-primary" href={project.live} target="_blank" rel="noopener noreferrer">
                <Icon name="external" size={18} /> Live demo<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {!project.github && !project.live && <p className="hint">Public links for this project will be added when it is published.</p>}
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Projects({ category, setCategory, tech, setTech, openId, setOpenId }) {
  const list = projects.filter((p) => (category === 'all' || p.category === category) && (!tech || p.stack.includes(tech)));
  const open = projects.find((p) => p.id === openId) ?? null;

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          kicker="Featured projects"
          title="Work that"
          accent="speaks"
          lead="Full-stack products, desktop tools and frontend builds. Open a project for the details, or filter by type."
        />
        <Reveal className="tabs" role="group" aria-label="Filter projects">
          {projectCategories.map((c) => (
            <button key={c.id} type="button" className={`tab${category === c.id ? ' is-on' : ''}`} aria-pressed={category === c.id} onClick={() => { setCategory(c.id); setTech(null); }}>
              {c.label}
            </button>
          ))}
          {tech && (
            <button type="button" className="tab tab-tech" onClick={() => setTech(null)}>
              Using {tech}
              <Icon name="close" size={14} />
              <span className="sr-only">Clear technology filter</span>
            </button>
          )}
        </Reveal>

        <p className="sr-only" aria-live="polite">
          Showing {list.length} projects
        </p>
        <ul className="project-grid">
          {list.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={setOpenId} />
          ))}
        </ul>
        {list.length === 0 && <p className="hint">No projects match this filter.</p>}
      </div>
      <ProjectModal project={open} onClose={() => setOpenId(null)} />
    </section>
  );
}
