import Reveal from './Reveal';
import { rootFeature } from '../data/content';
import AtmosphericBg from './AtmosphericBg';
import './FeatureSection.css';
import './RootFeature.css';

export default function RootFeature() {
  return (
    <section id={rootFeature.id} className="feature feature--root section">
      <div className="section-inner feature__grid">
        <div className="feature__copy">
          <Reveal>
            <p className="eyebrow">{rootFeature.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2>{rootFeature.title}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-gray feature__body">{rootFeature.body}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <ul className="feature__list">
              {rootFeature.features.map((f) => (
                <li key={f}>
                  <span aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal direction="left" delay={0.15} className="root-dashboard">
          <div className="root-dashboard__head">
            <span className="root-dashboard__dot" aria-hidden="true" />
            Home Overview
          </div>
          <div className="root-dashboard__rooms">
            {rootFeature.rooms.map((room) => (
              <div className="root-room" key={room.name}>
                <div className={`root-room__status root-room__status--${room.status}`} aria-hidden="true" />
                <div>
                  <p className="root-room__name">{room.name}</p>
                  <p className="root-room__metric text-gray">{room.metric}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="root-dashboard__image" role="img" aria-label="Sunlit living room filled with houseplants">
            <AtmosphericBg variant="root" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
