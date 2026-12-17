import rulebookPdf from '../../assets/images/National Mathematiocs Day 26 Rule Book.pdf';

export const COLLEGE_INFO = {
  name: 'DWARAKA DOSS GOVERDHAN DOSS VAISHNAV COLLEGE',
  autonomous: '(Autonomous)',
  accreditation: 'Re-accredited with A++ Grade by NAAC College with Potential for Excellence',
  affiliation: 'Linguistic Minority Institution, Affiliated to University of Madras',
  location: 'Arumbakkam, Chennai - 600 106',
  department: 'Department of Mathematics with Computer Applications',
  clubLabel: 'MATHLETES CLUB PRESENTS',
  eventTitle: 'NATIONAL MATHEMATICS DAY',
  eventYear: '2026',
  tagline: 'Think Beyond Numbers. Discover Beyond Limits.',
  supportingText:
    'Celebrate mathematics through creativity, logical thinking, problem-solving and innovation.',
};

export const IMPORTANT_NOTICE = {
  title: 'IMPORTANT NOTICE',
  primaryLine:
    'Each participant is allowed to register for ONLY ONE event. A student cannot participate in multiple events.',
  secondaryLine: 'Please confirm your event selection carefully before proceeding.',
  compactLine:
    'Each participant is allowed to register for ONLY ONE event. Please confirm your event selection carefully before proceeding.',
};

export const FIRST_COME_NOTICE = {
  badge: 'LIMITED SLOTS • ACT NOW',
  title: '⚠️ Hurry! First-Come, First-Served Basis',
  message:
    'Slots for our event competitions are limited and will be allotted strictly on a first-come, first-served basis. Fill out and submit this form right away to secure your highest chance of participating!',
};

export const RULEBOOK_INFO = {
  badge: 'OFFICIAL EVENT GUIDELINES • PDF',
  title: 'Rule Book',
  subtitle: 'Click to view the rulebook',
  buttonLabel: 'VIEW RULE BOOK',
  pdfUrl: rulebookPdf,
};

export const EVENT_IDS = {
  PAPER_PRESENTATION: 'paper-presentation',
  MATH_QUIZ: 'math-quiz',
  MATH_AUCTION: 'math-auction',
  MATH_ESCAPE_ROOM: 'math-escape-room',
};

export const EVENT_API_CODES = {
  [EVENT_IDS.PAPER_PRESENTATION]: 'PAPER',
  [EVENT_IDS.MATH_QUIZ]: 'QUIZ',
  [EVENT_IDS.MATH_AUCTION]: 'AUCTION',
  [EVENT_IDS.MATH_ESCAPE_ROOM]: 'ESCAPE',
};

const THREE_PARTICIPANT_FIELDS = [
  {
    name: 'collegeName',
    label: 'College Name',
    type: 'text',
    placeholder: 'e.g., Dwaraka Doss Goverdhan Doss Vaishnav College',
    required: true,
    fullWidth: true,
    autoComplete: 'organization',
  },
  {
    name: 'departmentName',
    label: 'Department Name',
    type: 'text',
    placeholder: 'e.g., Mathematics with Computer Applications',
    required: true,
    fullWidth: true,
  },
  {
    name: 'participant1',
    label: 'Participant 1 – Full Name',
    type: 'text',
    placeholder: 'Enter Participant 1 full name',
    required: true,
    fullWidth: false,
  },
  {
    name: 'participant1Id',
    label: 'Participant 1 – Student ID / Roll Number',
    type: 'text',
    placeholder: 'e.g., 24MCA001',
    required: true,
    fullWidth: false,
  },
  {
    name: 'participant2',
    label: 'Participant 2 – Full Name',
    type: 'text',
    placeholder: 'Enter Participant 2 full name',
    required: true,
    fullWidth: false,
  },
  {
    name: 'participant2Id',
    label: 'Participant 2 – Student ID / Roll Number',
    type: 'text',
    placeholder: 'e.g., 24MCA002',
    required: true,
    fullWidth: false,
  },
  {
    name: 'participant3',
    label: 'Participant 3 – Full Name',
    type: 'text',
    placeholder: 'Enter Participant 3 full name',
    required: true,
    fullWidth: false,
  },
  {
    name: 'participant3Id',
    label: 'Participant 3 – Student ID / Roll Number',
    type: 'text',
    placeholder: 'e.g., 24MCA003',
    required: true,
    fullWidth: false,
  },
  {
    name: 'mobileNumber1',
    label: 'Mobile Number 1',
    type: 'tel',
    inputMode: 'numeric',
    maxLength: 10,
    placeholder: '10-digit Indian mobile number',
    hint: 'Enter a valid 10-digit mobile number starting with 6–9.',
    required: true,
    fullWidth: false,
  },
  {
    name: 'mobileNumber2',
    label: 'Mobile Number 2',
    type: 'tel',
    inputMode: 'numeric',
    maxLength: 10,
    placeholder: 'Alternate 10-digit Indian mobile number',
    hint: 'Enter a valid 10-digit mobile number starting with 6–9.',
    required: true,
    fullWidth: false,
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    inputMode: 'email',
    placeholder: 'e.g., participant@example.edu.in',
    required: true,
    fullWidth: true,
    autoComplete: 'email',
  },
];

export const EVENTS_DATA = [
  {
    id: EVENT_IDS.PAPER_PRESENTATION,
    apiEventCode: EVENT_API_CODES[EVENT_IDS.PAPER_PRESENTATION],
    title: 'PAPER PRESENTATION',
    shortCode: '01',
    stageType: 'ON STAGE',
    mathGlyph: '∑',
    formulaTag: 'f(x) = ∑ aₙxⁿ',
    iconName: 'presentation',
    description: 'Present your mathematical ideas, research and innovative concepts.',
    participantCount: 2,
    participantLabel: 'Participants: Exactly 2.',
    sheetTabName: 'Paper_Presentation',
    whatsappInviteUrl: null, // Reserved for future event-specific WhatsApp group link
    // Editable Paper Submission Information notice displayed specifically on Paper Presentation details
    submissionInfo: {
      heading: 'PAPER SUBMISSION INFORMATION',
      deadlineLabel: 'Registration Deadline:',
      deadlineValue: '[DATE TO BE UPDATED]',
      message:
        'Detailed paper submission guidelines, submission instructions and the final paper submission deadline will be communicated through the official WhatsApp group after successful registration. Participants are requested to join the group to receive further instructions and important updates.',
    },
    fields: [
      {
        name: 'collegeName',
        label: 'College Name',
        type: 'text',
        placeholder: 'e.g., Dwaraka Doss Goverdhan Doss Vaishnav College',
        required: true,
        fullWidth: true,
        autoComplete: 'organization',
      },
      {
        name: 'departmentName',
        label: 'Department Name',
        type: 'text',
        placeholder: 'e.g., Mathematics with Computer Applications',
        required: true,
        fullWidth: true,
      },
      {
        name: 'participant1',
        label: 'Participant 1 – Full Name',
        type: 'text',
        placeholder: 'Enter Participant 1 full name',
        required: true,
        fullWidth: false,
      },
      {
        name: 'participant1Id',
        label: 'Participant 1 – Student ID / Roll Number',
        type: 'text',
        placeholder: 'e.g., 24MCA001',
        required: true,
        fullWidth: false,
      },
      {
        name: 'participant2',
        label: 'Participant 2 – Full Name',
        type: 'text',
        placeholder: 'Enter Participant 2 full name',
        required: true,
        fullWidth: false,
      },
      {
        name: 'participant2Id',
        label: 'Participant 2 – Student ID / Roll Number',
        type: 'text',
        placeholder: 'e.g., 24MCA002',
        required: true,
        fullWidth: false,
      },
      {
        name: 'mobileNumber',
        label: 'Mobile Number',
        type: 'tel',
        inputMode: 'numeric',
        maxLength: 10,
        placeholder: '10-digit Indian mobile number',
        hint: 'Enter a valid 10-digit mobile number starting with 6–9.',
        required: true,
        fullWidth: false,
      },
      {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        inputMode: 'email',
        placeholder: 'e.g., participant@example.edu.in',
        required: true,
        fullWidth: false,
        autoComplete: 'email',
      },
    ],
    rules: [
      'Each team must consist of exactly two participants.',
      'Presentation time: 5–7 minutes per team.',
      'Paper must be submitted before the deadline.',
      'Presentation must be done using PPT only.',
      'PPT should contain a maximum of 10–12 slides.',
      'Ideas must be presented creatively using critical thinking and real-life examples.',
      "Judges' decision is final and binding.",
    ],
  },
  {
    id: EVENT_IDS.MATH_QUIZ,
    apiEventCode: EVENT_API_CODES[EVENT_IDS.MATH_QUIZ],
    title: 'MATH QUIZ',
    shortCode: '02',
    stageType: 'ON STAGE',
    mathGlyph: 'π',
    formulaTag: 'e^(iπ) + 1 = 0',
    iconName: 'brain',
    description: 'Challenge your mathematical knowledge, memory and logical thinking.',
    participantCount: 3,
    participantLabel: 'Participants: Exactly 3.',
    sheetTabName: 'Math_Quiz',
    whatsappInviteUrl: null, // Reserved for future event-specific WhatsApp group link
    fields: THREE_PARTICIPANT_FIELDS,
    rules: [
      'Each college can register a maximum of 3 teams (Other Colleges).',
      'Each department can register a maximum of 1 team (DGVC).',
      'Each team should have 3 participants.',
      'On-spot registration is not allowed.',
      'Preliminary round will be conducted if needed.',
      'Round structure and rules will be announced on the event day.',
      'Event tests critical thinking and memory power.',
      'Final round will be conducted within a time limit.',
      "Judges' decision is final and binding.",
    ],
  },
  {
    id: EVENT_IDS.MATH_AUCTION,
    apiEventCode: EVENT_API_CODES[EVENT_IDS.MATH_AUCTION],
    title: 'MATH AUCTION',
    shortCode: '03',
    stageType: 'OFF STAGE',
    mathGlyph: '∫',
    formulaTag: '∫₀^∞ e^(-x²) dx',
    iconName: 'gavel',
    tagline: 'Think • Bid • Solve • Conquer',
    description:
      'Test your mathematical strategy through an exciting auction-based competition.',
    participantCount: 3,
    participantLabel: 'Participants: Exactly 3.',
    sheetTabName: 'Math_Auction',
    whatsappInviteUrl: null, // Reserved for future event-specific WhatsApp group link
    fields: THREE_PARTICIPANT_FIELDS,
    rules: [
      'Event format: 3 rounds.',
      'Each team receives 1,000 virtual Math Coins (MC).',
      'Teams must maintain discipline.',
      'Mobile phones, calculators and external assistance are not allowed unless permitted.',
      "Quizmaster's decision will be final.",
    ],
  },
  {
    id: EVENT_IDS.MATH_ESCAPE_ROOM,
    apiEventCode: EVENT_API_CODES[EVENT_IDS.MATH_ESCAPE_ROOM],
    title: 'MATH ESCAPE ROOM',
    shortCode: '04',
    stageType: 'OFF STAGE',
    mathGlyph: '∆',
    formulaTag: '∆ = b² − 4ac',
    iconName: 'key',
    description:
      'Solve mathematical puzzles, crack challenges and progress through different levels.',
    participantCount: 3,
    participantLabel: 'Participants: Exactly 3.',
    sheetTabName: 'Math_Escape_Room',
    whatsappInviteUrl: null, // Reserved for future event-specific WhatsApp group link
    fields: THREE_PARTICIPANT_FIELDS,
    rules: [
      'Teams must complete rounds in the prescribed order.',
      'Participants must work together.',
      'Mobile phones, calculators and electronic devices are prohibited.',
      'Teams must not share answers with other teams.',
      'Only correct answers allow progression to the next challenge.',
      'Hints may carry a time penalty.',
      'Time taken will be recorded for winner selection.',
      'Malpractice leads to disqualification.',
      "Event coordinators and judges' decision is final.",
    ],
  },
];

export function getEventById(eventId) {
  return EVENTS_DATA.find((event) => event.id === eventId) || null;
}
