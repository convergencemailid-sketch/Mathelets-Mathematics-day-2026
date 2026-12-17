import { Info } from 'lucide-react';
import { IMPORTANT_NOTICE } from '../data/eventsData';

export default function ImportantNotice({ variant = 'full' }) {
  const isCompact = variant === 'compact';

  return (
    <aside
      className={`notice-box ${isCompact ? 'notice-box--compact' : 'notice-reveal'}`}
      role="note"
      aria-label={IMPORTANT_NOTICE.title}
    >
      <div className="notice-header-col">
        <div className="notice-icon-wrap" aria-hidden="true">
          <Info size={isCompact ? 16 : 19} strokeWidth={2.4} />
        </div>
        <h3 className="notice-title">{IMPORTANT_NOTICE.title}</h3>
      </div>

      {!isCompact && <div className="notice-vertical-divider" aria-hidden="true" />}

      <div className="notice-body">
        {isCompact ? (
          <p>{IMPORTANT_NOTICE.compactLine}</p>
        ) : (
          <>
            <p>
              <strong>{IMPORTANT_NOTICE.primaryLine}</strong>
            </p>
            <p>{IMPORTANT_NOTICE.secondaryLine}</p>
          </>
        )}
      </div>
    </aside>
  );
}
