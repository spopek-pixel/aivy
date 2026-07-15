import Reveal from './Reveal';
import { about } from '../data/content';
import './About.css';

function GrowthCompare() {
  return (
    <div className="growth-compare" aria-hidden="true">
      <div className="growth-compare__col">
        <span className="growth-compare__label">Ivy Growth</span>
        <svg viewBox="0 0 120 180" className="growth-compare__svg">
          <path
            d="M60 175 C 55 150, 40 140, 45 115 C 50 90, 30 80, 35 55 C 40 32, 60 25, 60 5"
            stroke="var(--lime)"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M45 115 C 30 108, 20 95, 15 80"
            stroke="var(--lime-soft)"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M35 55 C 55 50, 68 40, 78 30"
            stroke="var(--lime-soft)"
            strokeWidth="1.8"
            fill="none"
            strokeLinecap="round"
          />
          {[[60,175],[45,115],[35,55],[60,5],[15,80],[78,30]].map(([x,y], i) => (
            <circle key={i} cx={x} cy={y} r="3.2" fill="var(--lime-soft)" />
          ))}
        </svg>
      </div>

      <div className="growth-compare__col">
        <span className="growth-compare__label">AI Network Growth</span>
        <svg viewBox="0 0 120 180" className="growth-compare__svg">
          <g stroke="var(--lime)" strokeWidth="1.4" opacity="0.8">
            <line x1="60" y1="175" x2="30" y2="140" />
            <line x1="60" y1="175" x2="90" y2="140" />
            <line x1="30" y1="140" x2="20" y2="105" />
            <line x1="30" y1="140" x2="50" y2="105" />
            <line x1="90" y1="140" x2="70" y2="105" />
            <line x1="90" y1="140" x2="100" y2="105" />
            <line x1="50" y1="105" x2="45" y2="65" />
            <line x1="70" y1="105" x2="75" y2="65" />
            <line x1="45" y1="65" x2="60" y2="20" />
            <line x1="75" y1="65" x2="60" y2="20" />
          </g>
          <g fill="var(--lime-soft)">
            {[[60,175],[30,140],[90,140],[20,105],[50,105],[70,105],[100,105],[45,65],[75,65],[60,20]].map(([x,y], i) => (
              <circle key={i} cx={x} cy={y} r="3" />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow">{about.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="about__title">{about.title}</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="about__intro text-gray">{about.intro}</p>
        </Reveal>

        <div className="about__grid">
          <div className="about__traits">
            {about.ivyTraits.map((trait, i) => (
              <Reveal key={trait.title} delay={0.1 + i * 0.06} className="trait-card">
                <span className="trait-card__index">{String(i + 1).padStart(2, '0')}</span>
                <h3>{trait.title}</h3>
                <p className="text-gray">{trait.desc}</p>
              </Reveal>
            ))}
          </div>

          <Reveal direction="left" delay={0.2} className="about__visual">
            <GrowthCompare />
          </Reveal>
        </div>

        <Reveal className="about__vision">
          <h3 className="about__vision-title">{about.visionTitle}</h3>
          <ul className="about__vision-list">
            {about.visionPoints.map((point) => (
              <li key={point}>
                <span aria-hidden="true">→</span>
                {point}
              </li>
            ))}
          </ul>
          <p className="about__tagline">{about.tagline}</p>
        </Reveal>
      </div>
    </section>
  );
}
