import { BookOpen, ExternalLink, FileText } from 'lucide-react';
import { RULEBOOK_INFO } from '../data/eventsData';

export default function RuleBookCard() {
  return (
    <article
      className="rulebook-card rulebook-card-reveal"
      aria-labelledby="rulebook-card-title"
    >
      <div className="rulebook-card-main">
        <div className="rulebook-icon-box" aria-hidden="true">
          <BookOpen size={24} strokeWidth={2.1} />
        </div>

        <div className="rulebook-text">
          <span className="rulebook-badge">{RULEBOOK_INFO.badge}</span>
          <h3 id="rulebook-card-title" className="rulebook-title">
            {RULEBOOK_INFO.title}
          </h3>
          <p className="rulebook-subtitle">{RULEBOOK_INFO.subtitle}</p>
        </div>
      </div>

      <div className="rulebook-action">
        <a
          href={RULEBOOK_INFO.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary rulebook-btn"
          aria-label="Rule book — click to view the rulebook PDF in a new tab"
        >
          <FileText size={16} aria-hidden="true" />
          <span>{RULEBOOK_INFO.buttonLabel}</span>
          <ExternalLink size={15} className="btn-arrow-shift" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
