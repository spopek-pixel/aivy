import Reveal from './Reveal';
import { intro } from '../data/content';
import AtmosphericBg from './AtmosphericBg';
import './Intro.css';

export default function Intro() {
  return (
    <section className="intro section">
      <div className="section-inner intro__grid">
        <Reveal direction="right" className="intro__image-wrap" role="img" aria-label="Dense ivy leaves climbing a dark stone wall">
          <AtmosphericBg variant="intro" />
          <div className="intro__image-glow" aria-hidden="true" />
        </Reveal>

        <div className="intro__copy">
          <Reveal>
            <p className="eyebrow">{intro.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="intro__title">{intro.title}</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="intro__body text-gray">{intro.body}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="intro__statement">{intro.statement}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
