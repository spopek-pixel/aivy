import { motion } from 'framer-motion';
import { hero } from '../data/content';
import AtmosphericBg from './AtmosphericBg';
import './Hero.css';

const NODES = [
  { x: 12, y: 22 }, { x: 30, y: 14 }, { x: 52, y: 26 }, { x: 74, y: 16 },
  { x: 88, y: 32 }, { x: 20, y: 52 }, { x: 44, y: 60 }, { x: 66, y: 50 },
  { x: 84, y: 66 }, { x: 10, y: 78 }, { x: 36, y: 86 }, { x: 58, y: 78 },
];

const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [6, 10], [7, 11], [2, 6], [9, 10], [10, 11],
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <AtmosphericBg variant="hero" />
        <div className="hero__scrim" />
      </div>

      <svg className="hero__network" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {EDGES.map(([a, b], i) => (
          <motion.line
            key={`${a}-${b}`}
            x1={NODES[a].x}
            y1={NODES[a].y}
            x2={NODES[b].x}
            y2={NODES[b].y}
            stroke="var(--lime)"
            strokeWidth="0.15"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.5 }}
            transition={{ duration: 1.8, delay: 0.4 + i * 0.08, ease: 'easeOut' }}
          />
        ))}
        {NODES.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r="0.6"
            fill="var(--lime-soft)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0.7], scale: [0, 1.4, 1] }}
            transition={{ duration: 1.2, delay: 0.3 + i * 0.09 }}
          />
        ))}
      </svg>

      <div className="hero__content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {hero.title}
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          {hero.subtitle}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          <a href="#ecosystem" className="btn btn-primary">
            {hero.primaryCta}
          </a>
          <a href="#how-it-works" className="btn btn-ghost">
            {hero.secondaryCta}
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        aria-hidden="true"
      >
        <span />
      </motion.div>
    </section>
  );
}
