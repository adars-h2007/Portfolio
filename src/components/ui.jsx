import { useRef } from 'react';
import { useInView, useMagnetic, useTilt } from '../hooks/hooks.js';

/** Scroll-triggered entrance. Variants: up, left, right, scale, blur. */
export function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', style, children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`reveal reveal-${variant}${inView ? ' is-in' : ''} ${className}`.trim()} style={{ '--d': `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

export function SectionHeading({ id, kicker, title, accent, lead }) {
  return (
    <header className="section-head">
      <Reveal as="p" className="kicker">
        <span className="kicker-dot" aria-hidden="true" />
        {kicker}
      </Reveal>
      <Reveal as="h2" id={id} delay={80} className="section-title">
        {title} {accent && <span className="grad-text">{accent}</span>}
      </Reveal>
      {lead && (
        <Reveal as="p" delay={160} className="section-lead">
          {lead}
        </Reveal>
      )}
    </header>
  );
}

/** Glass card with 3D tilt and a pointer-following glare. */
export function TiltCard({ as: Tag = 'div', className = '', max = 7, children, ...rest }) {
  const ref = useRef(null);
  useTilt(ref, { max });
  return (
    <Tag ref={ref} className={`glass tilt ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}

/** Wrapper that makes its child gently follow the pointer. */
export function Magnetic({ children, className = '' }) {
  const ref = useRef(null);
  useMagnetic(ref);
  return (
    <span ref={ref} className={`magnetic ${className}`.trim()}>
      {children}
    </span>
  );
}
