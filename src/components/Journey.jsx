import { useRef } from 'react';
import Icon from './Icons.jsx';
import { Reveal, SectionHeading, TiltCard } from './ui.jsx';
import { education, experience, achievements, certifications } from '../data/content.js';
import { useCountUp, useInView, useScrollProgress } from '../hooks/hooks.js';

function TimelineItem({ item, index, icon }) {
  return (
    <Reveal as="li" className={`tl-item${item.current ? ' is-current' : ''}`} variant={index % 2 ? 'right' : 'left'} delay={80}>
      <span className="tl-node" aria-hidden="true">
        <Icon name={icon} size={16} />
      </span>
      <TiltCard className="tl-card card-pad" max={4}>
        <p className="tl-period">{item.period}</p>
        <h3>{item.title}</h3>
        {item.place && <p className="tl-place">{item.place}</p>}
        {item.note && <p className="tl-note">{item.note}</p>}
      </TiltCard>
    </Reveal>
  );
}

export function Journey() {
  const ref = useRef(null);
  useScrollProgress(ref);
  const items = [
    ...experience.map((e) => ({ ...e, icon: 'spark' })),
    ...education.map((e) => ({ ...e, icon: 'cap' })),
  ];
  return (
    <section className="section" id="journey" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeading id="journey-title" kicker="Education & experience" title="My" accent="journey" lead="Where I have studied, and what I have achieved so far." />
        <ol className="timeline" ref={ref}>
          <span className="tl-line" aria-hidden="true">
            <span />
          </span>
          {items.map((item, i) => (
            <TimelineItem key={item.id} item={item} index={i} icon={item.icon} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Metric({ a }) {
  const [ref, inView] = useInView({ threshold: 0.5 });
  const shown = useCountUp(a.value, inView, { decimals: a.decimals, duration: 1600 });
  return (
    <TiltCard className="metric card-pad" max={6}>
      <div ref={ref} className="metric-ring" style={{ '--v': inView ? a.value / 100 : 0 }}>
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="52" className="ring-bg" />
          <circle cx="60" cy="60" r="52" className="ring-fg" pathLength="1" />
        </svg>
        <b>
          {shown}
          <small>{a.suffix}</small>
        </b>
      </div>
      <h3>{a.label}</h3>
      <p>{a.note}</p>
    </TiltCard>
  );
}

export function Achievements() {
  return (
    <section className="section" id="achievements" aria-labelledby="ach-title">
      <div className="container">
        <SectionHeading id="ach-title" kicker="Achievements & certifications" title="Results that" accent="count" />
        <ul className="metrics">
          {achievements.map((a, i) => (
            <Reveal as="li" key={a.id} variant="scale" delay={i * 100}>
              <Metric a={a} />
            </Reveal>
          ))}
        </ul>

        {certifications.length > 0 && (
          <>
            <Reveal as="h3" className="subhead">
              Certifications
            </Reveal>
            <ul className="certs">
              {certifications.map((c, i) => (
                <Reveal as="li" key={c.id} variant="up" delay={i * 70}>
                  <TiltCard className="cert card-pad" max={5}>
                    <span className="cell-icon">
                      <Icon name="trophy" size={20} />
                    </span>
                    <h4>{c.title}</h4>
                    <p>
                      {c.issuer}
                      {c.year ? ` \u00b7 ${c.year}` : ''}
                    </p>
                    {c.url && (
                      <a href={c.url} target="_blank" rel="noopener noreferrer">
                        View credential<span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </TiltCard>
                </Reveal>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
