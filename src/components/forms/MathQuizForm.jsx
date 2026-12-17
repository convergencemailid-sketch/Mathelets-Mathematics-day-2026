import { EVENT_IDS, getEventById } from '../../data/eventsData';
import BaseRegistrationForm from './BaseRegistrationForm';

export default function MathQuizForm({
  onBackToEvents,
  onRegistrationSuccess,
}) {
  const event = getEventById(EVENT_IDS.MATH_QUIZ);
  return (
    <BaseRegistrationForm
      event={event}
      onBackToEvents={onBackToEvents}
      onRegistrationSuccess={onRegistrationSuccess}
    />
  );
}
