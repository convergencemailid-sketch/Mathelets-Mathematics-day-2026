import { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import EventSelection from './components/EventSelection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import SuccessScreen from './components/SuccessScreen';
import MathAuctionForm from './components/forms/MathAuctionForm';
import MathEscapeRoomForm from './components/forms/MathEscapeRoomForm';
import MathQuizForm from './components/forms/MathQuizForm';
import PaperPresentationForm from './components/forms/PaperPresentationForm';
import { EVENT_IDS, getEventById } from './data/eventsData';
import { prefersReducedMotion } from './utils/animations';

const VIEW = {
  LANDING: 'landing',
  FORM: 'form',
  SUCCESS: 'success',
};

const DEFAULT_PAGE_TITLE = 'National Mathematics Day 2026 | Mathletes Club';

function buildRoutePath(view, eventId) {
  if (view === VIEW.FORM && eventId) {
    return `/register/${eventId}`;
  }
  if (view === VIEW.SUCCESS && eventId) {
    return `/register/${eventId}/success`;
  }
  return '/';
}

function parseRouteFromLocation() {
  if (typeof window === 'undefined') {
    return { view: VIEW.LANDING, eventId: null, submission: null };
  }

  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';

  const successMatch = normalizedPath.match(/^\/register\/([^/]+)\/success$/);
  if (successMatch) {
    const event = getEventById(successMatch[1]);
    const savedSubmission = window.history.state?.submission || null;
    if (event && savedSubmission) {
      return { view: VIEW.SUCCESS, eventId: event.id, submission: savedSubmission };
    }
    if (event) {
      return { view: VIEW.FORM, eventId: event.id, submission: null };
    }
  }

  const formMatch = normalizedPath.match(/^\/register\/([^/]+)$/);
  if (formMatch) {
    const event = getEventById(formMatch[1]);
    if (event) {
      return { view: VIEW.FORM, eventId: event.id, submission: null };
    }
  }

  return { view: VIEW.LANDING, eventId: null, submission: null };
}

export default function App() {
  const [initialRoute] = useState(() => parseRouteFromLocation());
  const [activeView, setActiveView] = useState(initialRoute.view);
  const [selectedEventId, setSelectedEventId] = useState(initialRoute.eventId);
  const [submissionResult, setSubmissionResult] = useState(initialRoute.submission);
  const [transitionState, setTransitionState] = useState({
    active: false,
    message: '',
  });
  const timerRef = useRef(null);

  useEffect(() => {
    const expectedPath = buildRoutePath(initialRoute.view, initialRoute.eventId);
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (currentPath !== expectedPath) {
      window.history.replaceState(
        {
          view: initialRoute.view,
          eventId: initialRoute.eventId,
          submission: initialRoute.submission,
        },
        '',
        expectedPath
      );
    }

    const handlePopState = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setTransitionState({ active: false, message: '' });

      const nextRoute = parseRouteFromLocation();
      setActiveView(nextRoute.view);
      setSelectedEventId(nextRoute.eventId);
      setSubmissionResult(nextRoute.submission);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [initialRoute]);

  useEffect(() => {
    if (activeView === VIEW.FORM && selectedEventId) {
      const event = getEventById(selectedEventId);
      document.title = event
        ? `${event.title} Registration | National Mathematics Day 2026`
        : DEFAULT_PAGE_TITLE;
      return;
    }

    if (activeView === VIEW.SUCCESS && submissionResult?.eventTitle) {
      document.title = `Registration Successful — ${submissionResult.eventTitle} | National Mathematics Day 2026`;
      return;
    }

    document.title = DEFAULT_PAGE_TITLE;
  }, [activeView, selectedEventId, submissionResult]);

  const runViewTransition = useCallback((message, nextAction) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (prefersReducedMotion()) {
      nextAction();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    setTransitionState({ active: true, message });
    timerRef.current = setTimeout(() => {
      nextAction();
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTransitionState({ active: false, message: '' });
    }, 300);
  }, []);

  const scrollToElement = useCallback((elementId) => {
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, []);

  const handleExploreEvents = useCallback(() => {
    scrollToElement('events');
  }, [scrollToElement]);

  const handleViewCompetitions = useCallback(() => {
    scrollToElement('competitions-grid');
  }, [scrollToElement]);

  const handleSelectEvent = useCallback(
    (eventId) => {
      const event = getEventById(eventId);
      if (!event) return;

      runViewTransition(`Opening ${event.title} registration...`, () => {
        const nextPath = buildRoutePath(VIEW.FORM, eventId);
        if (window.location.pathname !== nextPath) {
          window.history.pushState({ view: VIEW.FORM, eventId }, '', nextPath);
        }
        setSelectedEventId(eventId);
        setSubmissionResult(null);
        setActiveView(VIEW.FORM);
      });
    },
    [runViewTransition]
  );

  const handleBackToEvents = useCallback(() => {
    runViewTransition('Returning to event selection...', () => {
      const nextPath = buildRoutePath(VIEW.LANDING, null);
      if (window.location.pathname !== nextPath) {
        window.history.pushState({ view: VIEW.LANDING, eventId: null }, '', nextPath);
      }
      setActiveView(VIEW.LANDING);
      setSelectedEventId(null);
      setSubmissionResult(null);
    });
  }, [runViewTransition]);

  const handleRegistrationSuccess = useCallback(
    (result) => {
      const eventId = selectedEventId;
      const nextPath = buildRoutePath(VIEW.SUCCESS, eventId);
      window.history.replaceState(
        { view: VIEW.SUCCESS, eventId, submission: result },
        '',
        nextPath
      );
      setSubmissionResult(result);
      setActiveView(VIEW.SUCCESS);
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    },
    [selectedEventId]
  );

  const renderConditionalForm = () => {
    switch (selectedEventId) {
      case EVENT_IDS.PAPER_PRESENTATION:
        return (
          <PaperPresentationForm
            onBackToEvents={handleBackToEvents}
            onRegistrationSuccess={handleRegistrationSuccess}
          />
        );
      case EVENT_IDS.MATH_QUIZ:
        return (
          <MathQuizForm
            onBackToEvents={handleBackToEvents}
            onRegistrationSuccess={handleRegistrationSuccess}
          />
        );
      case EVENT_IDS.MATH_AUCTION:
        return (
          <MathAuctionForm
            onBackToEvents={handleBackToEvents}
            onRegistrationSuccess={handleRegistrationSuccess}
          />
        );
      case EVENT_IDS.MATH_ESCAPE_ROOM:
        return (
          <MathEscapeRoomForm
            onBackToEvents={handleBackToEvents}
            onRegistrationSuccess={handleRegistrationSuccess}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <Navbar
        onLogoClick={
          activeView !== VIEW.LANDING ? handleBackToEvents : undefined
        }
      />

      <main className="app-main" id="main-content">
        {activeView === VIEW.LANDING && (
          <>
            <HeroSection
              onExploreClick={handleExploreEvents}
              onViewCompetitionsClick={handleViewCompetitions}
            />
            <EventSelection onSelectEvent={handleSelectEvent} />
          </>
        )}

        {activeView === VIEW.FORM && renderConditionalForm()}

        {activeView === VIEW.SUCCESS && (
          <SuccessScreen
            submission={submissionResult}
            onBackHome={handleBackToEvents}
          />
        )}
      </main>

      <Footer />

      {transitionState.active && (
        <div
          className="view-transition-overlay"
          role="status"
          aria-live="polite"
        >
          <div className="view-transition-box">
            <Loader2
              size={28}
              className="spin-icon"
              color="#35145B"
              aria-hidden="true"
            />
            <p className="view-transition-label">{transitionState.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
