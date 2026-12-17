import { EVENT_IDS, getEventById } from '../../data/eventsData';
import BaseRegistrationForm from './BaseRegistrationForm';

export default function MathEscapeRoomForm({
  onBackToEvents,
  onRegistrationSuccess,
}) {
  const event = getEventById(EVENT_IDS.MATH_ESCAPE_ROOM);
  return (
    <BaseRegistrationForm
      event={event}
      onBackToEvents={onBackToEvents}
      onRegistrationSuccess={onRegistrationSuccess}
    />
  );
}
