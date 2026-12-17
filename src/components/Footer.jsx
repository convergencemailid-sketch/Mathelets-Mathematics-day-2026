import { COLLEGE_INFO } from '../data/eventsData';

export default function Footer() {
  return (
    <footer className="site-footer">
      {/* Subtle Decorative Wireframe Spheres & Gold Curves */}
      <svg className="footer-decor footer-decor-left" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <circle cx="48" cy="110" r="78" stroke="#D5AD58" strokeWidth="1" strokeOpacity="0.35" />
        <ellipse cx="48" cy="110" rx="78" ry="30" stroke="#D5AD58" strokeWidth="1" strokeOpacity="0.3" />
        <ellipse cx="48" cy="110" rx="34" ry="78" stroke="#D5AD58" strokeWidth="1" strokeOpacity="0.3" />
        <path d="M0 30C68 38 118 76 196 140" stroke="#D5AD58" strokeWidth="1.5" strokeOpacity="0.6" />
      </svg>
      <svg className="footer-decor footer-decor-right" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <circle cx="172" cy="110" r="78" stroke="#D5AD58" strokeWidth="1" strokeOpacity="0.35" />
        <ellipse cx="172" cy="110" rx="78" ry="30" stroke="#D5AD58" strokeWidth="1" strokeOpacity="0.3" />
        <ellipse cx="172" cy="110" rx="34" ry="78" stroke="#D5AD58" strokeWidth="1" strokeOpacity="0.3" />
        <path d="M220 30C152 38 102 76 24 140" stroke="#D5AD58" strokeWidth="1.5" strokeOpacity="0.6" />
      </svg>

      <div className="container footer-inner">
        <div className="footer-title-row">
          <span className="footer-title-line" aria-hidden="true" />
          <span className="footer-diamond" aria-hidden="true" />
          <h2 className="footer-title">
            {COLLEGE_INFO.eventTitle} {COLLEGE_INFO.eventYear}
          </h2>
          <span className="footer-diamond" aria-hidden="true" />
          <span className="footer-title-line" aria-hidden="true" />
        </div>

        <p className="footer-dept">
          Organised by the {COLLEGE_INFO.department}
        </p>
        <p className="footer-college">
          {COLLEGE_INFO.name} {COLLEGE_INFO.autonomous} &bull; {COLLEGE_INFO.location}
        </p>
        <p className="footer-note">
          Official Registration Portal &bull; Single-Event Participation Rule Applies
        </p>
      </div>
    </footer>
  );
}
