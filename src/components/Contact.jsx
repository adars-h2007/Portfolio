import { useState } from 'react';
import Icon from './Icons.jsx';
import { Reveal, SectionHeading, TiltCard, Magnetic } from './ui.jsx';
import { profile } from '../data/profile.js';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!emailRe.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.message.trim().length < 10) e.message = 'Please write at least a short message (10 characters).';
  return e;
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sent
  const [copied, setCopied] = useState(false);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    // No backend: the message is composed in the visitor's own email app.
    const subject = `Portfolio enquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n\u2014 ${values.name.trim()}\n${values.email.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('sent');
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy my email address:', profile.email);
    }
  };

  const field = (id, label, props, Tag = 'input') => (
    <div className={`field${errors[id] ? ' has-error' : ''}`}>
      <label htmlFor={`contact-${id}`}>{label}</label>
      <Tag id={`contact-${id}`} name={id} value={values[id]} onChange={set(id)} aria-invalid={errors[id] ? 'true' : 'false'} aria-describedby={errors[id] ? `err-${id}` : undefined} required {...props} />
      {errors[id] && (
        <p className="field-error" id={`err-${id}`}>
          {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-info">
          <SectionHeading
            id="contact-title"
            kicker="Let's connect"
            title="Got a project"
            accent="in mind?"
            lead="Whether it's a new product, a freelance project, or just a conversation about technology, I'm always happy to talk. Let's build something remarkable together."
          />
          <ul className="contact-list">
            <Reveal as="li" delay={80}>
              <a className="glass contact-link" href={`mailto:${profile.email}`}>
                <span className="cell-icon"><Icon name="mail" size={20} /></span>
                <span><small>Email</small><b>{profile.email}</b></span>
              </a>
            </Reveal>
            <Reveal as="li" delay={140}>
              <a className="glass contact-link" href={profile.github} target="_blank" rel="noopener noreferrer">
                <span className="cell-icon"><Icon name="github" size={20} /></span>
                <span><small>GitHub</small><b>github.com/adars-h2007</b></span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Reveal>
            <Reveal as="li" delay={200}>
              <a className="glass contact-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="cell-icon"><Icon name="linkedin" size={20} /></span>
                <span><small>LinkedIn</small><b>{profile.name}</b></span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Reveal>
          </ul>
          <Reveal className="contact-actions" delay={240}>
            <Magnetic>
              <a className="btn btn-primary" href={profile.resume} download>
                <Icon name="download" size={18} /> Download Resume
              </a>
            </Magnetic>
            <button type="button" className="btn btn-ghost" onClick={copyEmail}>
              <Icon name={copied ? 'check' : 'copy'} size={18} />
              {copied ? 'Email copied' : 'Copy email'}
            </button>
          </Reveal>
        </div>

        <Reveal variant="right" delay={120}>
          <TiltCard as="form" className="contact-form card-pad" max={2} onSubmit={submit} noValidate aria-label="Contact form">
            {field('name', 'Name', { type: 'text', autoComplete: 'name', placeholder: 'Your name' })}
            {field('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}
            {field('message', 'Message', { rows: 5, placeholder: 'Tell me about your project...' }, 'textarea')}
            <button type="submit" className="btn btn-primary btn-block">
              <Icon name="send" size={18} />
              Send message
            </button>
            <p className="form-note" role="status" aria-live="polite">
              {status === 'sent'
                ? 'Your email app should open with the message ready to send. If it did not, use the email address on the left.'
                : 'This opens your email app with the message pre-filled.'}
            </p>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
