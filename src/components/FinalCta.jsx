import { useId, useState } from 'react';
import Reveal from './Reveal';
import { finalCta } from '../data/content';
import './FinalCta.css';

export default function FinalCta() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const inputId = useId();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <section id="contact" className="cta section">
      <div className="section-inner cta__inner">
        <Reveal>
          <h2>{finalCta.title}</h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="text-gray cta__body">{finalCta.body}</p>
        </Reveal>

        <Reveal delay={0.12} className="cta__actions">
          <a href="#contact-form" className="btn btn-primary">
            {finalCta.primaryCta}
          </a>
          <a href="#ecosystem" className="btn btn-ghost">
            {finalCta.secondaryCta}
          </a>
        </Reveal>

        <Reveal delay={0.18} id="contact-form" className="cta__form-wrap">
          <form className="cta__form" onSubmit={handleSubmit} noValidate>
            <label htmlFor={inputId}>{finalCta.formLabel}</label>
            <div className="cta__form-row">
              <input
                id={inputId}
                type="email"
                required
                placeholder={finalCta.formPlaceholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setStatus('idle');
                }}
                aria-invalid={status === 'error'}
                aria-describedby={`${inputId}-msg`}
              />
              <button type="submit" className="btn btn-primary">
                {finalCta.formButton}
              </button>
            </div>
            <p id={`${inputId}-msg`} className="cta__form-msg" role="status">
              {status === 'success' && "You're on the list — thank you for growing with AIVY."}
              {status === 'error' && 'Please enter a valid email address.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
