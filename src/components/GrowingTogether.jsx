import Reveal from './Reveal';
import { growingTogether } from '../data/content';
import './GrowingTogether.css';

export default function GrowingTogether() {
  return (
    <section className="growing section">
      <div className="section-inner">
        <Reveal className="growing__header">
          <p className="eyebrow">{growingTogether.eyebrow}</p>
          <h2>{growingTogether.title}</h2>
        </Reveal>

        <div className="growing__grid">
          {growingTogether.columns.map((col, i) => (
            <Reveal key={col.title} delay={i * 0.08} className="growing-col">
              <span className="growing-col__index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{col.title}</h3>
              <p className="text-gray">{col.desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="growing__statement">
          <p>{growingTogether.statement}</p>
        </Reveal>
      </div>
    </section>
  );
}
