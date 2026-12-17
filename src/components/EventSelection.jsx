import { useEffect, useRef } from 'react';
import { EVENTS_DATA } from '../data/eventsData';
import { animateEventSection } from '../utils/animations';
import EventCard from './EventCard';
import FirstComeNotice from './FirstComeNotice';
import ImportantNotice from './ImportantNotice';
import RuleBookCard from './RuleBookCard';

export default function EventSelection({ onSelectEvent }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    return animateEventSection(sectionRef);
  }, []);

  return (
    <section
      id="events"
      className="events-section"
      ref={sectionRef}
      aria-labelledby="events-heading"
    >
      <div className="container">
        <div className="notice-wrapper">
          <ImportantNotice variant="full" />
        </div>

        <div id="competitions-grid" className="section-header events-header-reveal">
          <div className="section-kicker-row">
            <span className="section-kicker-line" aria-hidden="true" />
            <span className="section-kicker">COMPETITIONS &amp; REGISTRATION</span>
            <span className="section-kicker-line" aria-hidden="true" />
          </div>
          <h2 id="events-heading" className="section-title">
            CHOOSE YOUR EVENT <span className="heading-year-tag">2026</span>
          </h2>
          <p className="section-description">
            Explore the competitions and select the event you wish to participate in.
          </p>
        </div>

        <FirstComeNotice />

        <div className="events-grid">
          {EVENTS_DATA.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              index={index}
              onSelectEvent={onSelectEvent}
            />
          ))}
        </div>

        <RuleBookCard />
      </div>
    </section>
  );
}
