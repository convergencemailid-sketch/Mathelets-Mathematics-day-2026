import { AlertTriangle } from 'lucide-react';
import { FIRST_COME_NOTICE } from '../data/eventsData';

export default function FirstComeNotice() {
  return (
    <aside
      className="urgency-notice urgency-notice-reveal"
      role="note"
      aria-labelledby="first-come-notice-title"
    >
      <div className="urgency-notice-accent" aria-hidden="true" />

      <div className="urgency-notice-icon-wrap" aria-hidden="true">
        <span className="urgency-notice-pulse" />
        <AlertTriangle size={22} strokeWidth={2.4} />
      </div>

      <div className="urgency-notice-content">
        <div className="urgency-notice-meta">
          <span className="urgency-notice-pill">{FIRST_COME_NOTICE.badge}</span>
        </div>

        <h3 id="first-come-notice-title" className="urgency-notice-title">
          {FIRST_COME_NOTICE.title}
        </h3>

        <p className="urgency-notice-message">{FIRST_COME_NOTICE.message}</p>
      </div>
    </aside>
  );
}
