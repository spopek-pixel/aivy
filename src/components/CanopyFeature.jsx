import Reveal from './Reveal';
import { canopyFeature } from '../data/content';
import AtmosphericBg from './AtmosphericBg';
import './CanopyFeature.css';

export default function CanopyFeature() {
  return (
    <section id={canopyFeature.id} className="canopy section">
      <div className="canopy__image-wrap" aria-hidden="true">
        <AtmosphericBg variant="canopy" />
        <div className="canopy__scrim" />
      </div>

      <div className="section-inner canopy__content">
        <Reveal>
          <p className="eyebrow">{canopyFeature.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2>{canopyFeature.title}</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="text-gray canopy__body">{canopyFeature.body}</p>
        </Reveal>

        <Reveal delay={0.18} className="canopy__stats">
          {canopyFeature.overlayStats.map((s) => (
            <div key={s.label} className="canopy__stat">
              <span className="canopy__stat-value">{s.value}</span>
              <span className="canopy__stat-label text-gray">{s.label}</span>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.24}>
          <ul className="feature__list canopy__list">
            {canopyFeature.features.map((f) => (
              <li key={f}>
                <span aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
