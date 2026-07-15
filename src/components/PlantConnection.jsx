import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Reveal from './Reveal';
import { plantConnection } from '../data/content';
import { DropIcon, SunIcon, LeafIcon, ThermoIcon } from './Icons';
import './PlantConnection.css';

const ICONS = { drop: DropIcon, sun: SunIcon, leaf: LeafIcon, thermometer: ThermoIcon };

const RESPONSES = {
  "I'm thirsty": "Got it — I'll schedule a light watering for this evening and check moisture again tomorrow.",
  'I need more light': 'I recommend moving me 60cm closer to the east-facing window for two extra hours of light.',
  "I'm doing well": "Great to hear! I'll keep your current care routine unchanged.",
  'My soil is too cold': "I'll flag this — try moving me away from the draft near the door.",
};

export default function PlantConnection() {
  const { plant } = plantConnection;
  const [messages, setMessages] = useState(plantConnection.conversation);
  const [activeAction, setActiveAction] = useState(null);

  const handleAction = (label) => {
    setActiveAction(label);
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: label },
      { from: 'aivy', text: RESPONSES[label] },
    ]);
  };

  return (
    <section id="experience" className="plant section">
      <div className="section-inner">
        <Reveal className="plant__header">
          <p className="eyebrow">{plantConnection.eyebrow}</p>
          <h2>{plantConnection.title}</h2>
          <p className="text-gray plant__subtitle">{plantConnection.subtitle}</p>
        </Reveal>

        <div className="plant__grid">
          <Reveal direction="right" className="plant-card">
            <div className="plant-card__head">
              <div>
                <h3>{plant.name}</h3>
                <p className="text-gray plant-card__species">{plant.species}</p>
              </div>
              <div className="plant-card__health" role="img" aria-label={`Overall health ${plant.health} percent`}>
                <svg viewBox="0 0 60 60">
                  <circle cx="30" cy="30" r="26" className="health-track" />
                  <circle
                    cx="30"
                    cy="30"
                    r="26"
                    className="health-fill"
                    style={{
                      strokeDasharray: `${2 * Math.PI * 26}`,
                      strokeDashoffset: `${2 * Math.PI * 26 * (1 - plant.health / 100)}`,
                    }}
                  />
                </svg>
                <span>{plant.health}%</span>
              </div>
            </div>

            <div className="plant-card__stats">
              {plant.stats.map((stat) => (
                <div className="stat-row" key={stat.label}>
                  <div className="stat-row__label">
                    <span>{stat.label}</span>
                    <span className={`stat-row__value stat-row__value--${stat.status}`}>
                      {stat.value}
                      {stat.unit}
                    </span>
                  </div>
                  <div className="stat-row__track">
                    <motion.div
                      className={`stat-row__fill stat-row__fill--${stat.status}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stat.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="plant-card__action">
              <span className="eyebrow" style={{ marginBottom: 6 }}>Suggested Action</span>
              <p>{plant.action}</p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1} className="chat-card">
            <div className="chat-card__head">
              <span className="chat-card__dot" aria-hidden="true" />
              Talking with your Monstera
            </div>

            <div className="chat-card__log" role="log" aria-live="polite">
              <AnimatePresence initial={false}>
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className={`chat-bubble chat-bubble--${m.from}`}
                  >
                    {m.from === 'plant' && <span className="chat-bubble__tag">Plant</span>}
                    {m.from === 'aivy' && <span className="chat-bubble__tag">AIVY</span>}
                    {m.text}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="chat-card__actions">
              {plantConnection.quickActions.map((action) => {
                const Icon = ICONS[action.icon];
                return (
                  <button
                    type="button"
                    key={action.label}
                    className={`quick-action ${activeAction === action.label ? 'is-active' : ''}`}
                    onClick={() => handleAction(action.label)}
                  >
                    <Icon />
                    {action.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
