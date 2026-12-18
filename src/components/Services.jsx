import Icon from './Icons.jsx';
import { Reveal, SectionHeading, TiltCard } from './ui.jsx';
import { services } from '../data/content.js';

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          id="services-title"
          kicker="Services"
          title="Design to"
          accent="deployment"
          lead="I take a product from first sketch to a fast, polished release, with care for every detail of the interface."
        />
        <ul className="services">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} className={`service-cell${s.wide ? ' is-wide' : ''}`} variant={i % 2 ? 'right' : 'left'} delay={i * 70}>
              <TiltCard className="service card-pad" max={6}>
                <span className="service-icon">
                  <Icon name={s.icon} size={26} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="service-glow" aria-hidden="true" />
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
