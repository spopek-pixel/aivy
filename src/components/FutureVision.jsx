import Reveal from './Reveal';
import { futureVision } from '../data/content';
import AtmosphericBg from './AtmosphericBg';
import './FutureVision.css';

export default function FutureVision() {
  return (
    <section id="vision" className="future section">
      <div className="future__image-wrap" aria-hidden="true">
        <AtmosphericBg variant="future" />
        <div className="future__scrim" />
      </div>

      <div className="section-inner future__content">
        <Reveal>
          <p className="eyebrow">{futureVision.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2>{futureVision.title}</h2>
        </Reveal>

        <Reveal delay={0.12} className="future__points">
          {futureVision.points.map((point) => (
            <p key={point}>{point}</p>
          ))}
        </Reveal>

        <Reveal delay={0.2}>
          <p className="future__statement">{futureVision.statement}</p>
        </Reveal>
      </div>
    </section>
  );
}
