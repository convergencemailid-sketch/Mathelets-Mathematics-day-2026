import { useEffect, useRef } from 'react';
import clgLogo from '../../assets/images/clg.png';
import clubLogo from '../../assets/images/club.png';
import { COLLEGE_INFO } from '../data/eventsData';
import { animateNavbar } from '../utils/animations';

export default function Navbar({ onLogoClick }) {
  const headerRef = useRef(null);

  useEffect(() => {
    return animateNavbar(headerRef);
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      {/* Subtle Decorative Gold Edge Sweeps */}
      <svg className="navbar-wave navbar-wave-left" viewBox="0 0 180 96" fill="none" aria-hidden="true">
        <path d="M0 0C42 28 72 64 135 96H0V0Z" fill="#35145B" fillOpacity="0.65" />
        <path d="M0 12C48 34 86 64 148 96" stroke="#D5AD58" strokeWidth="1.5" strokeOpacity="0.7" />
      </svg>
      <svg className="navbar-wave navbar-wave-right" viewBox="0 0 180 96" fill="none" aria-hidden="true">
        <path d="M180 0C138 28 108 64 45 96H180V0Z" fill="#35145B" fillOpacity="0.65" />
        <path d="M180 12C132 34 94 64 32 96" stroke="#D5AD58" strokeWidth="1.5" strokeOpacity="0.7" />
      </svg>

      <div className="container navbar-inner navbar-animate">
        <div className="navbar-logo-wrap navbar-logo-wrap--college">
          <img
            src={clgLogo}
            alt="Dwaraka Doss Goverdhan Doss Vaishnav College Logo"
            className="navbar-logo"
            onClick={onLogoClick}
            style={onLogoClick ? { cursor: 'pointer' } : undefined}
          />
        </div>

        <div className="navbar-college-info">
          <p className="college-title">
            {COLLEGE_INFO.name}{' '}
            <span className="college-autonomous">{COLLEGE_INFO.autonomous}</span>
          </p>
          <p className="college-accreditation">{COLLEGE_INFO.accreditation}</p>
          <p className="college-affiliation">{COLLEGE_INFO.affiliation}</p>
          <p className="college-location">{COLLEGE_INFO.location}</p>
        </div>

        <div className="navbar-logo-wrap navbar-logo-wrap--club">
          <img
            src={clubLogo}
            alt="Mathletes Club Logo — Maths with CA"
            className="navbar-logo"
            onClick={onLogoClick}
            style={onLogoClick ? { cursor: 'pointer' } : undefined}
          />
        </div>
      </div>
    </header>
  );
}
