import { useEffect, useRef } from 'react';
import { ArrowRight, LayoutGrid, Mail, Phone, Trophy } from 'lucide-react';
import { COLLEGE_INFO } from '../data/eventsData';
import { animateHero } from '../utils/animations';

export default function HeroSection({ onExploreClick, onViewCompetitionsClick }) {
  const heroRef = useRef(null);

  useEffect(() => {
    return animateHero(heroRef);
  }, []);

  return (
    <section className="hero-section" ref={heroRef} aria-labelledby="hero-heading">
      {/* Decorative Curved Purple & Champagne Gold Ribbon Waves */}
      <div className="hero-decor-layer" aria-hidden="true">
        <svg
          className="hero-wave-left"
          viewBox="0 0 260 480"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0C78 120 44 260 110 480H0V0Z"
            fill="#F0E8F8"
            fillOpacity="0.65"
          />
          <path
            d="M0 10C72 132 38 272 98 480"
            stroke="#D5AD58"
            strokeWidth="1.4"
            strokeOpacity="0.45"
          />
        </svg>

        <svg
          className="hero-wave-right"
          viewBox="0 0 560 560"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M560 0C425 85 390 220 285 340C205 432 115 495 0 560H560V0Z"
            fill="#F0E8F8"
          />
          <path
            d="M560 42C442 135 412 268 322 380C258 460 176 518 76 560H560V42Z"
            fill="#35145B"
          />
          <path
            d="M560 155C468 232 430 342 356 432C302 496 238 536 168 560H560V155Z"
            fill="#241039"
          />
          <path
            d="M560 36C440 132 408 268 318 380C254 460 172 518 70 560"
            stroke="#D5AD58"
            strokeWidth="2.5"
          />
          <path
            d="M560 88C455 180 420 300 335 405C275 478 205 526 125 560"
            stroke="#D5AD58"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
        </svg>
      </div>

      <div className="container hero-layout-grid">
        {/* Block 1: Heading, Department, Tagline & Short Intro */}
        <div className="hero-intro-block">
          <div className="hero-eyebrow hero-reveal">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>{COLLEGE_INFO.clubLabel}</span>
          </div>

          <h1 id="hero-heading" className="hero-title hero-reveal">
            <span className="hero-title-line">NATIONAL</span>
            <span className="hero-title-line hero-title-day-row">
              <span>MATHEMATICS DAY</span>
              <span className="hero-year-pill">{COLLEGE_INFO.eventYear}</span>
            </span>
          </h1>

          <p className="hero-department hero-reveal">
            {COLLEGE_INFO.department}.
          </p>

          <p className="hero-tagline hero-reveal">
            &ldquo;{COLLEGE_INFO.tagline}&rdquo;
          </p>

          <p className="hero-supporting hero-reveal">
            {COLLEGE_INFO.supportingText}
          </p>
        </div>

        {/* Block 2: Srinivasa Ramanujan Editorial Composition */}
        <div className="hero-portrait-block hero-portrait-reveal">
          <div className="ramanujan-composition">
            {/* Subtle Golden Ratio Geometry Behind Portrait */}
            <svg
              className="ramanujan-geo-svg"
              viewBox="0 0 240 240"
              fill="none"
              aria-hidden="true"
            >
              <rect x="20" y="20" width="140" height="140" stroke="#D5AD58" strokeWidth="1.2" strokeOpacity="0.55" />
              <circle cx="90" cy="90" r="70" stroke="#D5AD58" strokeWidth="1.2" strokeOpacity="0.55" />
              <circle cx="90" cy="90" r="44" stroke="#35145B" strokeWidth="1" strokeOpacity="0.22" strokeDasharray="4 4" />
              <path d="M20 160 C20 82 82 20 160 20" stroke="#D5AD58" strokeWidth="1.5" strokeOpacity="0.7" />
              <line x1="20" y1="90" x2="210" y2="90" stroke="#D5AD58" strokeWidth="1" strokeOpacity="0.4" />
            </svg>

            {/* Mathematical Equations */}
            <div className="hero-equations math-float-slow" aria-hidden="true">
              <span className="eq-line eq-series">
                1 + 2 + 3 + &middot;&middot;&middot; = &minus;1/12
              </span>
              <span className="eq-pi">π</span>
              <span className="eq-line eq-zeta">
                &sum; 1/n&sup2; = &pi;&sup2;/6
              </span>
            </div>

            <figure className="ramanujan-card">
              <div className="ramanujan-photo-frame">
                <img
                  src="/assets/images/ramanujan.png"
                  alt="Historical portrait of Srinivasa Ramanujan"
                  className="ramanujan-photo"
                />
              </div>

              <figcaption className="ramanujan-ribbon-caption">
                <div className="ramanujan-ribbon-plaque">
                  <span className="ramanujan-name">Srinivasa Ramanujan</span>
                </div>
                <span className="ramanujan-years">1887 – 1920</span>
                <span className="ramanujan-epithet">A Revolutionary Mathematician</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Block 3: Unified Pill Action Buttons */}
        <div className="hero-cta-block">
          <div className="hero-actions hero-cta-reveal">
            <button
              type="button"
              className="btn btn-primary hero-cta-btn"
              onClick={onExploreClick}
            >
              <LayoutGrid size={17} aria-hidden="true" />
              <span>EXPLORE EVENTS</span>
              <ArrowRight size={17} className="btn-arrow-shift" aria-hidden="true" />
            </button>

            <button
              type="button"
              className="btn btn-outline hero-secondary-btn"
              onClick={onViewCompetitionsClick}
            >
              <Trophy size={17} aria-hidden="true" />
              <span>VIEW COMPETITIONS</span>
              <ArrowRight size={17} className="btn-arrow-shift" aria-hidden="true" />
            </button>
          </div>

          <div
            className="hero-contact-box hero-cta-reveal"
            aria-label="Contact Organising Team"
          >
            <p className="hero-contact-heading">Contact Organising Team</p>
            <div className="hero-contact-links">
              <a
                href="tel:+919176998819"
                className="hero-contact-link"
                aria-label="Call organising team at +91 9176998819"
              >
                <Phone size={14} className="hero-contact-icon" aria-hidden="true" />
                <span>+91 9176998819</span>
              </a>

              <a
                href="tel:+918056019416"
                className="hero-contact-link"
                aria-label="Call organising team at +91 8056019416"
              >
                <Phone size={14} className="hero-contact-icon" aria-hidden="true" />
                <span>+91 8056019416</span>
              </a>

              <a
                href="mailto:convergencemailid@gmail.com"
                className="hero-contact-link hero-contact-link--email"
                aria-label="Email organising team at convergencemailid@gmail.com"
              >
                <Mail size={14} className="hero-contact-icon" aria-hidden="true" />
                <span>convergencemailid@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
