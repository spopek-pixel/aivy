import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal';
import { ecosystem } from '../data/content';
import { SproutIcon, BloomIcon, RootIcon, VineIcon, CanopyIcon, ArrowIcon } from './Icons';
import './Ecosystem.css';

const ICONS = { sprout: SproutIcon, bloom: BloomIcon, root: RootIcon, vine: VineIcon, canopy: CanopyIcon };
const DEEP_LINKS = { root: '#root', vine: '#vine', canopy: '#canopy' };

export default function Ecosystem() {
  const [openId, setOpenId] = useState(null);

  return (
    <section id="ecosystem" className="eco section">
      <div className="section-inner">
        <Reveal className="eco__header">
          <p className="eyebrow">{ecosystem.eyebrow}</p>
          <h2>{ecosystem.title}</h2>
          <p className="text-gray">{ecosystem.subtitle}</p>
        </Reveal>

        <div className="eco__grid">
          {ecosystem.items.map((item, i) => {
            const Icon = ICONS[item.icon];
            const isOpen = openId === item.id;
            const link = DEEP_LINKS[item.id];
            return (
              <Reveal key={item.id} delay={i * 0.07} className={`eco-card ${isOpen ? 'is-open' : ''}`}>
                <div className="eco-card__icon">
                  <Icon />
                </div>
                <span className="eco-card__tag">{item.tag}</span>
                <h3>{item.name}</h3>
                <p className="text-gray">{item.desc}</p>

                {link ? (
                  <a href={link} className="eco-card__explore">
                    Explore <ArrowIcon />
                  </a>
                ) : (
                  <>
                    <button
                      type="button"
                      className="eco-card__explore"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-detail`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                    >
                      Explore <ArrowIcon />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          id={`${item.id}-detail`}
                          className="eco-card__detail"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          {item.detail}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
