import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Reveal from './Reveal';
import { howItWorks } from '../data/content';
import './HowItWorks.css';

export default function HowItWorks() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.5'],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section id="how-it-works" className="how section" ref={ref}>
      <div className="section-inner">
        <Reveal className="how__header">
          <p className="eyebrow">{howItWorks.eyebrow}</p>
          <h2>{howItWorks.title}</h2>
        </Reveal>

        <div className="how__timeline">
          <div className="how__track" aria-hidden="true">
            <motion.div className="how__track-fill" style={{ scaleX }} />
          </div>

          <ol className="how__steps">
            {howItWorks.steps.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.08} className="how-step">
                <span className="how-step__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="how-step__dot" aria-hidden="true" />
                <h3>{step.title}</h3>
                <p className="text-gray">{step.desc}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
