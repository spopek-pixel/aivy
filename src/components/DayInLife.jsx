import Reveal from './Reveal';
import { dayInLife } from '../data/content';
import AtmosphericBg from './AtmosphericBg';
import './DayInLife.css';

const VARIANTS = { Morning: 'morning', Afternoon: 'afternoon', Evening: 'evening' };

export default function DayInLife() {
  return (
    <section className="day section">
      <div className="section-inner">
        <Reveal className="day__header">
          <p className="eyebrow">{dayInLife.eyebrow}</p>
          <h2>{dayInLife.title}</h2>
        </Reveal>

        <div className="day__list">
          {dayInLife.moments.map((moment, i) => (
            <Reveal
              key={moment.time}
              direction={i % 2 === 0 ? 'right' : 'left'}
              className={`day-moment ${i % 2 === 1 ? 'day-moment--reverse' : ''}`}
            >
              <div className="day-moment__image">
                <AtmosphericBg variant={VARIANTS[moment.time]} />
              </div>
              <div className="day-moment__copy">
                <span className="eyebrow">{moment.time}</span>
                <h3>{moment.title}</h3>
                <p className="text-gray">{moment.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
