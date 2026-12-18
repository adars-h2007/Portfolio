import { useRef, useState } from 'react';
import Icon from './Icons.jsx';
import { Reveal, SectionHeading } from './ui.jsx';
import { skillGroups, skills, maxUsage } from '../data/skills.js';
import { useCountUp, useInView, useTilt } from '../hooks/hooks.js';

function SkillCard({ skill, index, selected, onSelect }) {
  const cardRef = useRef(null);
  const [ref, inView] = useInView({ threshold: 0.3 });
  const count = useCountUp(skill.usedIn.length, inView, { duration: 1100 });
  useTilt(cardRef, { max: 10 });
  const fill = skill.usedIn.length / maxUsage;
  return (
    <li ref={ref} className={`reveal reveal-scale${inView ? ' is-in' : ''}`} style={{ '--d': `${Math.min(index, 12) * 45}ms` }}>
      <button
        ref={cardRef}
        type="button"
        className={`glass tilt skill${selected ? ' is-selected' : ''}`}
        style={{ '--hue': skill.hue, '--fill': inView ? fill : 0 }}
        aria-pressed={selected}
        onClick={() => onSelect(skill.name)}
      >
        <span className="skill-mark" aria-hidden="true">
          {skill.mark}
        </span>
        <span className="skill-name">{skill.name}</span>
        <span className="skill-meter" aria-hidden="true">
          <span />
        </span>
        <span className="skill-count">{skill.usedIn.length > 0 ? `Used in ${count} project${skill.usedIn.length === 1 ? '' : 's'}` : 'Core skill'}</span>
      </button>
    </li>
  );
}

export default function TechStack({ onShowProjects }) {
  const [group, setGroup] = useState('all');
  const [selected, setSelected] = useState(null);
  const visible = skills.filter((s) => group === 'all' || s.group === group);
  const current = skills.find((s) => s.name === selected);

  return (
    <section className="section" id="stack" aria-labelledby="stack-title">
      <div className="container">
        <SectionHeading
          id="stack-title"
          kicker="Tech stack"
          title="What I"
          accent="work with"
          lead="The tools I reach for to ship quality software. The bars show how many of my listed projects use each one. Select a card to see which."
        />

        <Reveal className="tabs" role="group" aria-label="Filter technologies">
          {[{ id: 'all', label: 'All' }, ...skillGroups].map((g) => (
            <button key={g.id} type="button" className={`tab${group === g.id ? ' is-on' : ''}`} aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>
              {g.label}
            </button>
          ))}
        </Reveal>

        <ul className="skill-grid">
          {visible.map((s, i) => (
            <SkillCard key={s.name} skill={s} index={i} selected={selected === s.name} onSelect={(n) => setSelected((cur) => (cur === n ? null : n))} />
          ))}
        </ul>

        <div className="skill-detail" aria-live="polite">
          {current ? (
            <div className="glass skill-detail-card">
              <div>
                <p className="cell-label">{current.name}</p>
                {current.usedIn.length > 0 ? (
                  <p className="cell-sub">
                    Used in {current.usedIn.map((p) => p.title).join(', ')}.
                  </p>
                ) : (
                  <p className="cell-sub">A foundation skill that supports the work above.</p>
                )}
              </div>
              {current.usedIn.length > 0 && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => onShowProjects(current.name)}>
                  Show these projects
                  <Icon name="arrow" size={16} />
                </button>
              )}
            </div>
          ) : (
            <p className="hint">Select a technology to see where I have used it.</p>
          )}
        </div>
      </div>
    </section>
  );
}
