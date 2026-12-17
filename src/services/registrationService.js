import { EVENT_API_CODES, EVENT_IDS } from '../data/eventsData';
import { normalizeIndianMobile } from '../utils/validation';

export const GOOGLE_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyXMvmbwZyk1ZiV3a225wb0e0_D2lxtYrSTMzodFPEEBFby9qe9TFHx5FNivZmMXVmQ/exec';

export const INTEGRATION_CONFIG = {
  mode: 'GOOGLE_APPS_SCRIPT',
  googleAppsScriptUrl: GOOGLE_APPS_SCRIPT_URL,
  eventCodes: EVENT_API_CODES,
};

/**
 * Extracts normalized participant objects ({ name, studentId }) matching backend requirements:
 * - PAPER: exactly 2 participants
 * - QUIZ / AUCTION / ESCAPE: exactly 3 participants
 */
export function extractParticipants(formValues, participantCount) {
  const participants = [];
  for (let index = 1; index <= participantCount; index += 1) {
    const name = String(formValues[`participant${index}`] ?? '').trim();
    const studentId = String(formValues[`participant${index}Id`] ?? '').trim();
    participants.push({ name, studentId });
  }
  return participants;
}

/**
 * Extracts normalized 10-digit Indian mobile numbers matching backend requirements:
 * - PAPER: exactly 1 mobile number
 * - QUIZ / AUCTION / ESCAPE: exactly 2 mobile numbers
 */
export function extractMobileNumbers(eventId, formValues) {
  if (eventId === EVENT_IDS.PAPER_PRESENTATION) {
    return [normalizeIndianMobile(formValues.mobileNumber)];
  }
  return [
    normalizeIndianMobile(formValues.mobileNumber1),
    normalizeIndianMobile(formValues.mobileNumber2),
  ];
}

/**
 * Builds the exact JSON payload expected by the deployed Google Apps Script backend.
 */
export function buildRegistrationPayload(event, formValues) {
  const eventCode = event.apiEventCode || EVENT_API_CODES[event.id];
  if (!eventCode) {
    throw new Error(`Unsupported event identifier: ${event.id}`);
  }

  const participants = extractParticipants(formValues, event.participantCount);
  const mobileNumbers = extractMobileNumbers(event.id, formValues);

  return {
    event: eventCode,
    collegeName: String(formValues.collegeName ?? '').trim(),
    department: String(formValues.departmentName ?? '').trim(),
    email: String(formValues.email ?? '').trim().toLowerCase(),
    mobileNumbers,
    participants,
  };
}

/**
 * Submits registration data to the deployed Google Apps Script Web App.
 * Uses text/plain;charset=utf-8 to avoid CORS preflight while still following redirects
 * and parsing the JSON response (without mode: 'no-cors').
 */
export async function submitRegistration(event, formValues) {
  const payload = buildRegistrationPayload(event, formValues);

  let response;
  try {
    response = await fetch(INTEGRATION_CONFIG.googleAppsScriptUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });
  } catch (networkError) {
    throw new Error(
      'Unable to reach the registration server. Please check your internet connection and try again.'
    );
  }

  const rawText = await response.text();
  let data;
  try {
    data = JSON.parse(rawText);
  } catch {
    throw new Error(
      `Received an unexpected response from the registration server (HTTP ${response.status}). Please try again.`
    );
  }

  if (!response.ok) {
    throw new Error(
      data?.error ||
        data?.message ||
        `Registration server returned HTTP ${response.status}. Please try again.`
    );
  }

  if (
    !data ||
    data.success === false ||
    data.ok === false ||
    String(data.status || '').toLowerCase() === 'error'
  ) {
    throw new Error(
      data?.error ||
        data?.message ||
        'Registration could not be completed. Please verify your details and try again.'
    );
  }

  return {
    ok: true,
    mode: INTEGRATION_CONFIG.mode,
    eventId: event.id,
    eventCode: payload.event,
    eventTitle: event.title,
    collegeName: payload.collegeName,
    departmentName: payload.department,
    email: payload.email,
    mobileNumbers: payload.mobileNumbers,
    participants: payload.participants,
    submittedAtIso: data.submittedAt || data.timestamp || new Date().toISOString(),
    registrationId:
      data.registrationId || data.regId || data.id || data.data?.registrationId || null,
    whatsappInviteUrl:
      data.whatsappLink ||
      data.whatsappInviteUrl ||
      data.whatsappUrl ||
      data.data?.whatsappLink ||
      event.whatsappInviteUrl ||
      null,
    message:
      data.message ||
      'Your registration details have been submitted and recorded successfully.',
  };
}
