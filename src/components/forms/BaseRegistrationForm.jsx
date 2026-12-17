import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Loader2,
  Users,
} from 'lucide-react';
import { submitRegistration } from '../../services/registrationService';
import { animateFormEntrance } from '../../utils/animations';
import { normalizeIndianMobile, validateEventForm, validateField } from '../../utils/validation';
import { EventIcon } from '../EventCard';
import ImportantNotice from '../ImportantNotice';

function buildInitialValues(fields) {
  const initial = {};
  for (const field of fields) {
    initial[field.name] = '';
  }
  return initial;
}

export default function BaseRegistrationForm({
  event,
  onBackToEvents,
  onRegistrationSuccess,
}) {
  const sectionRef = useRef(null);
  const [values, setValues] = useState(() => buildInitialValues(event.fields));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [hasSubmitAttempt, setHasSubmitAttempt] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const submitLockRef = useRef(false);

  useEffect(() => {
    setValues(buildInitialValues(event.fields));
    setErrors({});
    setTouched({});
    setHasSubmitAttempt(false);
    setIsSubmitting(false);
    setSubmitError('');
    submitLockRef.current = false;
  }, [event]);

  useEffect(() => {
    return animateFormEntrance(sectionRef);
  }, [event.id]);

  const handleChange = (field, rawInputValue) => {
    let nextValue = rawInputValue;
    if (field.type === 'tel') {
      const cleaned = rawInputValue.replace(/[^\d+]/g, '');
      nextValue = cleaned.startsWith('+')
        ? normalizeIndianMobile(cleaned).slice(0, 10)
        : cleaned.replace(/\D/g, '').slice(0, 10);
    }

    setValues((prev) => ({
      ...prev,
      [field.name]: nextValue,
    }));

    if (submitError) {
      setSubmitError('');
    }

    if (touched[field.name] || hasSubmitAttempt) {
      const nextValues = {
        ...values,
        [field.name]: nextValue,
      };
      const { errors: formErrors } = validateEventForm(event.fields, nextValues);
      setErrors((prev) => {
        const nextErrors = {
          ...prev,
          [field.name]: formErrors[field.name] || '',
        };
        if (field.name.endsWith('Id')) {
          for (const idKey of ['participant1Id', 'participant2Id', 'participant3Id']) {
            if (touched[idKey] || hasSubmitAttempt) {
              nextErrors[idKey] = formErrors[idKey] || '';
            }
          }
        }
        return nextErrors;
      });
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({
      ...prev,
      [field.name]: true,
    }));

    if (field.name.endsWith('Id')) {
      const { errors: formErrors } = validateEventForm(event.fields, values);
      setErrors((prev) => ({
        ...prev,
        [field.name]: formErrors[field.name] || '',
      }));
      return;
    }

    const fieldError = validateField(field, values[field.name]);
    setErrors((prev) => ({
      ...prev,
      [field.name]: fieldError,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitLockRef.current || isSubmitting) return;

    setHasSubmitAttempt(true);
    setSubmitError('');

    const allTouched = {};
    for (const field of event.fields) {
      allTouched[field.name] = true;
    }
    setTouched(allTouched);

    const { isValid, errors: validationErrors } = validateEventForm(
      event.fields,
      values
    );
    setErrors(validationErrors);

    if (!isValid) {
      const firstErrorField = event.fields.find(
        (field) => validationErrors[field.name]
      );
      if (firstErrorField) {
        const el = document.getElementById(`field-${event.id}-${firstErrorField.name}`);
        if (el) {
          el.focus();
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    try {
      const result = await submitRegistration(event, values);
      onRegistrationSuccess(result);
    } catch (error) {
      setSubmitError(
        error?.message ||
          'Unable to submit registration right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  };

  const visibleErrorCount = Object.values(errors).filter(Boolean).length;

  return (
    <section
      className="registration-section"
      ref={sectionRef}
      aria-labelledby="registration-event-title"
    >
      <div className="container">
        <div className="form-top-bar form-entrance">
          <button
            type="button"
            className="btn btn-outline back-btn"
            onClick={onBackToEvents}
            disabled={isSubmitting}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Events</span>
          </button>

          <div className="selected-event-indicator" aria-live="polite">
            <span className="selected-event-dot" aria-hidden="true" />
            <span>SELECTED EVENT: {event.title}</span>
          </div>
        </div>

        <div className="registration-banner form-entrance">
          <div className="registration-banner-head">
            <div className="registration-event-heading">
              <div className="registration-event-icon">
                <EventIcon iconName={event.iconName} size={24} />
              </div>
              <div>
                <p className="registration-kicker">
                  National Mathematics Day 2026 • Event {event.shortCode}
                </p>
                <h2 id="registration-event-title" className="registration-title">
                  {event.title} <span className="heading-year-tag">2026</span>
                </h2>
              </div>
            </div>

            <span className="participant-pill">
              <Users size={15} aria-hidden="true" />
              <span>{event.participantLabel}</span>
            </span>
          </div>

          {event.tagline && (
            <p className="event-card-tagline" style={{ marginTop: '12px' }}>
              {event.tagline}
            </p>
          )}
          <p className="registration-subtitle">{event.description}</p>
        </div>

        {/* Paper Presentation Specific Submission Information Notice */}
        {event.submissionInfo && (
          <aside
            className="paper-submission-notice form-entrance"
            aria-labelledby="paper-submission-info-heading"
          >
            <div className="paper-submission-icon-wrap" aria-hidden="true">
              <Calendar size={20} strokeWidth={2.1} />
            </div>
            <div className="paper-submission-content">
              <h3
                id="paper-submission-info-heading"
                className="paper-submission-heading"
              >
                {event.submissionInfo.heading}
              </h3>

              <div className="paper-deadline-highlight">
                <Calendar size={15} aria-hidden="true" />
                <span>{event.submissionInfo.deadlineLabel}</span>
                <strong className="paper-deadline-value">
                  {event.submissionInfo.deadlineValue}
                </strong>
              </div>

              <p className="paper-submission-message">
                &ldquo;{event.submissionInfo.message}&rdquo;
              </p>
            </div>
          </aside>
        )}

        <div className="form-entrance">
          <ImportantNotice variant="compact" />
        </div>

        <div className="registration-grid">
          {/* Registration Form Card */}
          <div className="form-card form-entrance">
            <div className="form-card-header">
              <h3 className="form-card-title">Participant &amp; Event Details</h3>
              <span className="form-hint">All marked (*) fields are required</span>
            </div>

            {hasSubmitAttempt && visibleErrorCount > 0 && (
              <div className="form-summary-error" role="alert">
                <AlertCircle size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  Please review the highlighted {visibleErrorCount === 1 ? 'field' : `${visibleErrorCount} fields`} below before submitting your registration.
                </span>
              </div>
            )}

            {submitError && (
              <div className="form-summary-error" role="alert">
                <AlertCircle size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-fields-stack form-fields-stack--two-col">
                {event.fields.map((field) => {
                  const inputId = `field-${event.id}-${field.name}`;
                  const errorId = `${inputId}-error`;
                  const hintId = `${inputId}-hint`;
                  const errorMessage = errors[field.name];
                  const hasError = Boolean(errorMessage);

                  const describedBy = [
                    field.hint ? hintId : null,
                    hasError ? errorId : null,
                  ]
                    .filter(Boolean)
                    .join(' ');

                  return (
                    <div
                      key={field.name}
                      className={`form-group ${field.fullWidth ? 'form-group--full' : ''}`}
                    >
                      <label htmlFor={inputId} className="form-label">
                        <span>{field.label}</span>
                        {field.required && (
                          <span className="form-required-mark" aria-hidden="true">
                            *
                          </span>
                        )}
                      </label>

                      <input
                        id={inputId}
                        name={field.name}
                        type={field.type}
                        inputMode={field.inputMode}
                        maxLength={field.maxLength}
                        autoComplete={field.autoComplete || 'off'}
                        placeholder={field.placeholder}
                        value={values[field.name]}
                        onChange={(e) => handleChange(field, e.target.value)}
                        onBlur={() => handleBlur(field)}
                        disabled={isSubmitting}
                        required={field.required}
                        aria-required={field.required}
                        aria-invalid={hasError}
                        aria-describedby={describedBy || undefined}
                        className={`form-input ${hasError ? 'form-input--error' : ''}`}
                      />

                      {field.hint && !hasError && (
                        <p id={hintId} className="form-hint">
                          {field.hint}
                        </p>
                      )}

                      {hasError && (
                        <p id={errorId} className="form-error-msg" role="alert">
                          <AlertCircle size={14} aria-hidden="true" style={{ flexShrink: 0 }} />
                          <span>{errorMessage}</span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary btn-full form-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="spin-icon" aria-hidden="true" />
                      <span>SUBMITTING REGISTRATION...</span>
                    </>
                  ) : (
                    <>
                      <Check size={17} aria-hidden="true" />
                      <span>SUBMIT REGISTRATION</span>
                      <ArrowRight size={17} className="btn-arrow-shift" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Event Rules Card */}
          <aside className="rules-card form-entrance" aria-label={`${event.title} Rules`}>
            <div className="rules-card-header">
              <div className="rules-icon-badge" aria-hidden="true">
                <BookOpen size={18} />
              </div>
              <h3 className="rules-card-title">Event Rules &amp; Guidelines</h3>
            </div>

            <ol className="rules-list">
              {event.rules.map((rule, index) => (
                <li key={index} className="rules-list-item">
                  <span className="rules-bullet" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
