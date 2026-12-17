import { useEffect, useRef } from 'react';
import { ArrowLeft, CheckCircle2, ExternalLink, MessageSquare } from 'lucide-react';
import { animateSuccessView } from '../utils/animations';

export default function SuccessScreen({ submission, onBackHome }) {
  const containerRef = useRef(null);

  useEffect(() => {
    return animateSuccessView(containerRef);
  }, []);

  if (!submission) return null;

  const hasWhatsappLink =
    typeof submission.whatsappInviteUrl === 'string' &&
    /^https?:\/\//i.test(submission.whatsappInviteUrl.trim());

  return (
    <section
      className="success-section"
      ref={containerRef}
      aria-labelledby="success-heading"
    >
      <div className="container">
        <div className="success-card success-card-reveal">
          <div className="success-icon-circle success-icon-pop" aria-hidden="true">
            <CheckCircle2 size={38} strokeWidth={2.2} />
          </div>

          <p className="success-year-kicker">NATIONAL MATHEMATICS DAY 2026</p>

          <h2 id="success-heading" className="success-heading">
            REGISTRATION SUCCESSFUL!
          </h2>

          <p className="success-lead">
            {submission.message ||
              'Your registration details have been submitted successfully.'}
          </p>

          <p className="success-subtext">
            Thank you for participating in National Mathematics Day 2026.
          </p>

          <div className="success-summary-box" aria-label="Submitted Registration Summary">
            {submission.registrationId && (
              <div className="success-summary-row">
                <span className="success-summary-label">Registration ID</span>
                <span className="success-summary-value">{submission.registrationId}</span>
              </div>
            )}

            <div className="success-summary-row">
              <span className="success-summary-label">Selected Event</span>
              <span className="success-summary-value">{submission.eventTitle}</span>
            </div>

            <div className="success-summary-row">
              <span className="success-summary-label">College</span>
              <span className="success-summary-value">{submission.collegeName}</span>
            </div>

            <div className="success-summary-row">
              <span className="success-summary-label">Department</span>
              <span className="success-summary-value">{submission.departmentName}</span>
            </div>

            <div className="success-summary-row">
              <span className="success-summary-label">
                Registered Participants ({submission.participants.length})
              </span>
              <ul className="success-participants-list">
                {submission.participants.map((participant, idx) => {
                  const isObj = participant && typeof participant === 'object';
                  const name = isObj ? participant.name : participant;
                  const studentId = isObj ? participant.studentId : '';
                  return (
                    <li key={idx} className="success-participant-item">
                      Participant {idx + 1}: {name}
                      {studentId ? ` (ID: ${studentId})` : ''}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div
            className="whatsapp-placeholder-box"
            aria-label="Event WhatsApp Group Invitation"
          >
            <div className="whatsapp-placeholder-badge">
              <MessageSquare size={13} aria-hidden="true" />
              <span>Official Event WhatsApp Group</span>
            </div>

            {hasWhatsappLink ? (
              <>
                <p className="whatsapp-placeholder-text">
                  Join the official WhatsApp group for{' '}
                  <strong>{submission.eventTitle}</strong> for further instructions and event
                  updates.
                </p>
                <div style={{ marginTop: '12px' }}>
                  <a
                    href={submission.whatsappInviteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageSquare size={16} aria-hidden="true" />
                    <span>JOIN WHATSAPP GROUP</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              </>
            ) : (
              <p className="whatsapp-placeholder-text">
                The event-specific WhatsApp group invitation link for{' '}
                <strong>{submission.eventTitle}</strong> will be shared by the coordinators.
              </p>
            )}
          </div>

          <div className="success-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onBackHome}
            >
              <ArrowLeft size={17} aria-hidden="true" />
              <span>BACK TO HOME</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
