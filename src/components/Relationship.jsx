import Reveal from './Reveal';
import { relationship } from '../data/content';
import './Relationship.css';

export default function Relationship() {
  return (
    <section id="relationship" className="rel section">
      <div className="section-inner">
        <Reveal className="rel__header">
          <p className="eyebrow">{relationship.eyebrow}</p>
          <h2>{relationship.title}</h2>
        </Reveal>

        <div className="rel__grid">
          {relationship.columns.map((col, i) => (
            <Reveal key={col.title} delay={i * 0.1} className="rel-col">
              <h3>{col.title}</h3>
              <ul>
                {col.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}

          <svg className="rel__connectors" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
            <line x1="16.6" y1="10" x2="50" y2="10" stroke="var(--lime)" strokeWidth="0.3" strokeDasharray="1.5 2" />
            <line x1="50" y1="10" x2="83.4" y2="10" stroke="var(--lime)" strokeWidth="0.3" strokeDasharray="1.5 2" />
          </svg>
        </div>
      </div>
    </section>
  );
}
