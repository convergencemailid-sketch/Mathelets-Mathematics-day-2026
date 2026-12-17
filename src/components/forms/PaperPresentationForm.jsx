import { EVENT_IDS, getEventById } from '../../data/eventsData';
import BaseRegistrationForm from './BaseRegistrationForm';

export default function PaperPresentationForm({
  onBackToEvents,
  onRegistrationSuccess,
}) {
  const event = getEventById(EVENT_IDS.PAPER_PRESENTATION);
  return (
    <BaseRegistrationForm
      event={event}
      onBackToEvents={onBackToEvents}
      onRegistrationSuccess={onRegistrationSuccess}
    />
  );
}
