/**
 * Google Apps Script Web App Backend (Reference Implementation)
 * Deploy this script inside your Google Spreadsheet (Extensions -> Apps Script)
 * as a Web App (Execute as: Me, Who has access: Anyone).
 *
 * Each event is routed to its own dedicated sheet tab:
 *  - Paper Presentation Sheet
 *  - Math Quiz Sheet
 *  - Math Auction Sheet
 *  - Math Escape Room Sheet
 */

const EVENT_SHEET_MAP = {
  'paper-presentation': {
    sheetName: 'Paper Presentation Sheet',
    code: 'PP',
    participantCount: 2,
    mobileCount: 1,
  },
  'math-quiz': {
    sheetName: 'Math Quiz Sheet',
    code: 'MQ',
    participantCount: 3,
    mobileCount: 2,
  },
  'math-auction': {
    sheetName: 'Math Auction Sheet',
    code: 'MA',
    participantCount: 3,
    mobileCount: 2,
  },
  'math-escape-room': {
    sheetName: 'Math Escape Room Sheet',
    code: 'ME',
    participantCount: 3,
    mobileCount: 2,
  },
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(rawBody);

    const eventConfig = EVENT_SHEET_MAP[data.eventId];
    if (!eventConfig) {
      return jsonResponse({ success: false, error: 'Invalid event selected.' });
    }

    const validationError = validatePayload(data, eventConfig);
    if (validationError) {
      return jsonResponse({ success: false, error: validationError });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateEventSheet(ss, eventConfig.sheetName, data.eventId);

    const emailNormalized = String(data.email).trim().toLowerCase();
    const primaryMobile = String(data.mobileNumbers[0]).trim();

    if (isDuplicateSubmission(sheet, emailNormalized, primaryMobile)) {
      return jsonResponse({
        success: false,
        error: 'A registration with this email or primary mobile number already exists for this event.',
      });
    }

    const submittedAt = new Date().toISOString();
    const registrationId = generateUniqueRegistrationId(sheet, eventConfig.code);

    const row =
      data.eventId === 'paper-presentation'
        ? [
            registrationId,
            submittedAt,
            data.eventName || 'PAPER PRESENTATION',
            String(data.collegeName).trim(),
            String(data.department).trim(),
            String(data.participants[0]).trim(),
            String(data.participants[1]).trim(),
            primaryMobile,
            emailNormalized,
            String(data.eventSpecificInfo?.paperTitle || '').trim(),
            String(data.eventSpecificInfo?.paperSubmissionLink || '').trim(),
          ]
        : [
            registrationId,
            submittedAt,
            data.eventName || data.eventId,
            String(data.collegeName).trim(),
            String(data.department).trim(),
            String(data.participants[0]).trim(),
            String(data.participants[1]).trim(),
            String(data.participants[2]).trim(),
            primaryMobile,
            String(data.mobileNumbers[1]).trim(),
            emailNormalized,
          ];

    sheet.appendRow(row);

    return jsonResponse({
      success: true,
      registrationId: registrationId,
      submittedAt: submittedAt,
      message: 'Registration saved successfully.',
    });
  } catch (err) {
    return jsonResponse({
      success: false,
      error: 'Server error while saving registration: ' + err.message,
    });
  } finally {
    lock.releaseLock();
  }
}

function validatePayload(data, eventConfig) {
  if (!data.collegeName || String(data.collegeName).trim().length < 2) {
    return 'College Name is required.';
  }
  if (!data.department || String(data.department).trim().length < 2) {
    return 'Department is required.';
  }
  if (!Array.isArray(data.participants) || data.participants.length !== eventConfig.participantCount) {
    return 'Invalid number of participants for this event.';
  }
  for (let i = 0; i < eventConfig.participantCount; i++) {
    if (!data.participants[i] || String(data.participants[i]).trim().length < 2) {
      return 'All participant names are required.';
    }
  }
  if (!Array.isArray(data.mobileNumbers) || data.mobileNumbers.length !== eventConfig.mobileCount) {
    return 'Invalid number of mobile numbers for this event.';
  }
  for (let i = 0; i < eventConfig.mobileCount; i++) {
    if (!/^[6-9]\d{9}$/.test(String(data.mobileNumbers[i]).trim())) {
      return 'All mobile numbers must be valid 10-digit Indian numbers.';
    }
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(data.email).trim())) {
    return 'A valid email address is required.';
  }
  if (data.eventId === 'paper-presentation') {
    const info = data.eventSpecificInfo || {};
    if (!info.paperTitle || String(info.paperTitle).trim().length < 3) {
      return 'Paper Title is required.';
    }
    if (
      info.paperSubmissionLink &&
      !/^https?:\/\/(drive|docs)\.google\.com\//i.test(String(info.paperSubmissionLink).trim())
    ) {
      return 'Paper Submission Link must be a valid Google Drive or Google Docs URL.';
    }
  }
  return null;
}

function getOrCreateEventSheet(ss, sheetName, eventId) {
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    const headers =
      eventId === 'paper-presentation'
        ? [
            'Registration ID',
            'Submission Timestamp',
            'Event Name',
            'College Name',
            'Department',
            'Participant 1',
            'Participant 2',
            'Mobile Number',
            'Email Address',
            'Paper Title',
            'Paper Submission Link',
          ]
        : [
            'Registration ID',
            'Submission Timestamp',
            'Event Name',
            'College Name',
            'Department',
            'Participant 1',
            'Participant 2',
            'Participant 3',
            'Mobile Number 1',
            'Mobile Number 2',
            'Email Address',
          ];
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function isDuplicateSubmission(sheet, emailNormalized, primaryMobile) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;
  const values = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getValues();
  for (let i = 0; i < values.length; i++) {
    const rowStrings = values[i].map((v) => String(v).trim().toLowerCase());
    if (rowStrings.includes(emailNormalized) || rowStrings.includes(primaryMobile)) {
      return true;
    }
  }
  return false;
}

function generateUniqueRegistrationId(sheet, eventCode) {
  const nextSeq = Math.max(1, sheet.getLastRow());
  const padded = String(nextSeq).padStart(4, '0');
  const token = Utilities.getUuid().slice(0, 3).toUpperCase();
  return 'NMD26-' + eventCode + '-' + padded + '-' + token;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
