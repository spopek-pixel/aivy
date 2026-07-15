import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { vineFeature } from '../data/content';
import './FeatureSection.css';
import './VineFeature.css';

const EDGES = [
  [0, 4], [1, 4], [2, 4], [3, 4], [0, 3],
];

export default function VineFeature() {
  return (
    <section id={vineFeature.id} className="feature feature--vine section">
      <div className="section-inner feature__grid feature__grid--reverse">
        <Reveal direction="right" className="vine-network">
          <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Map of the Vine neighborhood network connecting homes, the community garden, and a resource share point">
            {EDGES.map(([a, b], i) => {
              const n1 = vineFeature.nodes[a];
              const n2 = vineFeature.nodes[b];
              return (
                <motion.line
                  key={i}
                  x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y}
                  stroke="var(--lime)"
                  strokeWidth="0.4"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.6 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.15 }}
                />
              );
            })}
            {vineFeature.nodes.map((n, i) => (
              <g key={n.label} transform={`translate(${n.x} ${n.y})`}>
                <motion.circle
                  r="2.2"
                  fill={i === 4 ? 'var(--lime)' : 'var(--lime-soft)'}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                />
                <circle r="4.4" fill="none" stroke="var(--lime)" strokeWidth="0.25" opacity="0.35" />
              </g>
            ))}
          </svg>
          <div className="vine-network__labels">
            {vineFeature.nodes.map((n) => (
              <span key={n.label} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
                {n.label}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="feature__copy">
          <Reveal>
            <p className="eyebrow">{vineFeature.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2>{vineFeature.title}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-gray feature__body">{vineFeature.body}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <ul className="feature__list">
              {vineFeature.features.map((f) => (
                <li key={f}>
                  <span aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
