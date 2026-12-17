const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STUDENT_ID_REGEX = /^[A-Za-z0-9][A-Za-z0-9\-/._\s]{1,29}$/;

/**
 * Strips common spaces/hyphens/+91 prefix if entered, keeping clean digits for validation.
 */
export function normalizeIndianMobile(value) {
  const digitsOnly = String(value || '').replace(/[\s\-()]/g, '');
  if (digitsOnly.startsWith('+91') && digitsOnly.length === 13) {
    return digitsOnly.slice(3);
  }
  if (digitsOnly.startsWith('91') && digitsOnly.length === 12) {
    return digitsOnly.slice(2);
  }
  return digitsOnly;
}

export function isValidIndianMobile(value) {
  const normalized = normalizeIndianMobile(value);
  return INDIAN_MOBILE_REGEX.test(normalized);
}

export function isValidEmail(value) {
  return EMAIL_REGEX.test(String(value || '').trim());
}

export function isValidStudentId(value) {
  return STUDENT_ID_REGEX.test(String(value || '').trim());
}

/**
 * Validates a single field against its schema definition from eventsData.js.
 * Returns an error message string or empty string if valid.
 */
export function validateField(field, rawValue) {
  const value = String(rawValue ?? '').trim();

  if (field.required && !value) {
    return `${field.label} is required.`;
  }

  if (!value) {
    return '';
  }

  if (field.type === 'tel') {
    if (!isValidIndianMobile(value)) {
      return 'Enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).';
    }
  }

  if (field.type === 'email') {
    if (!isValidEmail(value)) {
      return 'Enter a valid email address (e.g., name@college.edu.in).';
    }
  }

  if (
    (field.name === 'participant1' ||
      field.name === 'participant2' ||
      field.name === 'participant3') &&
    value.length < 2
  ) {
    return 'Please enter the full name (at least 2 characters).';
  }

  if (
    field.name === 'participant1Id' ||
    field.name === 'participant2Id' ||
    field.name === 'participant3Id'
  ) {
    if (!isValidStudentId(value)) {
      return 'Enter a valid college Student ID / Roll Number (at least 2 alphanumeric characters).';
    }
  }

  return '';
}

/**
 * Validates all fields for a given event schema and returns { isValid, errors }.
 */
export function validateEventForm(fields, values) {
  const errors = {};
  let isValid = true;

  for (const field of fields) {
    const error = validateField(field, values[field.name]);
    if (error) {
      errors[field.name] = error;
      isValid = false;
    }
  }

  // Ensure each participant has a unique Student ID / Roll Number within the team
  const seenIds = new Set();
  for (const idFieldName of ['participant1Id', 'participant2Id', 'participant3Id']) {
    const hasField = fields.some((f) => f.name === idFieldName);
    if (!hasField || errors[idFieldName]) continue;
    const normalizedId = String(values[idFieldName] ?? '').trim().toUpperCase();
    if (normalizedId && seenIds.has(normalizedId)) {
      errors[idFieldName] = 'Each participant must have a unique Student ID / Roll Number.';
      isValid = false;
    } else if (normalizedId) {
      seenIds.add(normalizedId);
    }
  }

  return { isValid, errors };
}
