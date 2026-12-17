import {
  ArrowRight,
  Brain,
  FileText,
  Gavel,
  Puzzle,
  Users,
} from 'lucide-react';

export function EventIcon({ iconName, size = 22 }) {
  switch (iconName) {
    case 'presentation':
      return <FileText size={size} strokeWidth={2} aria-hidden="true" />;
    case 'brain':
      return <Brain size={size} strokeWidth={2} aria-hidden="true" />;
    case 'gavel':
      return <Gavel size={size} strokeWidth={2} aria-hidden="true" />;
    case 'key':
      return <Puzzle size={size} strokeWidth={2} aria-hidden="true" />;
    default:
      return <FileText size={size} strokeWidth={2} aria-hidden="true" />;
  }
}

export default function EventCard({ event, index = 0, onSelectEvent }) {
  const isGoldVariant = index % 2 === 1;
  const variantClass = isGoldVariant ? 'event-card--gold' : 'event-card--purple';

  return (
    <article className={`event-card ${variantClass} event-card-reveal`}>
      <div className="event-card-top">
        <div className="event-icon-box">
          <EventIcon iconName={event.iconName} size={23} />
        </div>
        <div className="event-header-text">
          <div className="event-index-row">
            <span className="event-index-tag">EVENT {event.shortCode}</span>
            {event.stageType && (
              <span
                className={`event-stage-badge ${
                  event.stageType === 'ON STAGE'
                    ? 'event-stage-badge--on-stage'
                    : 'event-stage-badge--off-stage'
                }`}
              >
                {event.stageType}
              </span>
            )}
          </div>
          <h3 className="event-card-title">{event.title}</h3>
        </div>
      </div>

      {event.tagline && (
        <p className="event-card-tagline">{event.tagline}</p>
      )}

      <p className="event-card-desc">{event.description}</p>

      <div className="event-card-meta">
        <span className="participant-pill">
          <Users size={15} aria-hidden="true" />
          <span>{event.participantLabel}</span>
        </span>
      </div>

      <div className="event-card-action">
        <button
          type="button"
          className={`btn ${isGoldVariant ? 'btn-gold' : 'btn-primary'} btn-full`}
          onClick={() => onSelectEvent(event.id)}
          aria-label={`Register now for ${event.title}`}
        >
          <span>REGISTER NOW</span>
          <ArrowRight size={16} className="btn-arrow-shift" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
