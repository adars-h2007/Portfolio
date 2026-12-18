import { useState } from 'react';
import Icon from './Icons.jsx';
import { Reveal, SectionHeading, TiltCard } from './ui.jsx';
import { profile, base } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { skills } from '../data/skills.js';
import { achievements } from '../data/content.js';
import { useCountUp, useInView } from '../hooks/hooks.js';

function Stat({ value, suffix = '', decimals = 0, label }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const shown = useCountUp(value, inView, { decimals });
  return (
    <div ref={ref} className="stat">
      <b className="grad-text">
        {shown}
        {suffix}
      </b>
      <span>{label}</span>
    </div>
  );
}

function Avatar() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="avatar">
      {!failed && <img src={`${base}photo.jpg`} alt={`Portrait of ${profile.name}`} width="400" height="400" loading="lazy" onError={() => setFailed(true)} />}
      {failed && (
        <div className="avatar-mono" aria-hidden="true">
          {profile.initials}
        </div>
      )}
      <span className="avatar-ring" aria-hidden="true" />
    </div>
  );
}

export default function About() {
  const diploma = achievements.find((a) => a.id === 'diploma');
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" kicker="About me" title="Turning ideas" accent="into reality" />
        <div className="bento">
          <Reveal className="bento-intro" variant="up">
            <TiltCard className="card-pad" max={3}>
              {profile.about.map((p, i) => (
                <p key={i} className={i === 0 ? 'lead-p' : ''}>
                  {p}
                </p>
              ))}
            </TiltCard>
          </Reveal>

          <Reveal className="bento-photo" variant="scale" delay={100}>
            <TiltCard className="card-pad avatar-card" max={10}>
              <Avatar />
              <p className="avatar-name">{profile.name}</p>
              <p className="avatar-title">{profile.title}</p>
            </TiltCard>
          </Reveal>

          <Reveal className="bento-stats" variant="up" delay={80}>
            <TiltCard className="card-pad stats-card" max={4}>
              <Stat value={projects.length} label="Projects" />
              <Stat value={skills.length} label="Technologies" />
              <Stat value={diploma.value} decimals={2} suffix="%" label="Diploma aggregate" />
            </TiltCard>
          </Reveal>

          <Reveal className="bento-study" variant="left" delay={120}>
            <TiltCard className="card-pad" max={5}>
              <span className="cell-icon">
                <Icon name="cap" size={22} />
              </span>
              <p className="cell-label">Currently studying</p>
              <p className="cell-title">{profile.studying.degree}</p>
              <p className="cell-sub">{profile.studying.detail}</p>
            </TiltCard>
          </Reveal>

          <Reveal className="bento-location" variant="up" delay={160}>
            <TiltCard className="card-pad location-card" max={5}>
              <div className="map-art" aria-hidden="true">
                <span className="map-ping" />
                <Icon name="pin" size={22} />
              </div>
              <p className="cell-label">Based in</p>
              <p className="cell-title">{profile.location}</p>
              <p className="cell-sub">{profile.languages.join(' \u00b7 ')}</p>
            </TiltCard>
          </Reveal>

          <Reveal className="bento-focus" variant="right" delay={200}>
            <TiltCard className="card-pad focus-card" max={5}>
              <div className="orbit" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <p className="cell-label">Focus</p>
              <p className="cell-title">{profile.focus}</p>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
