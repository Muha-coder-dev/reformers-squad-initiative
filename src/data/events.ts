export interface EventSpeaker {
  name: string;
  role: string;
  roleOrAffiliation: string;
  bio?: string;
  sessionFocus?: string;
  bioPending?: boolean;
  spellingNote?: string;
}

export interface RsiEvent {
  slug: string;
  title: string;
  edition: string;
  theme?: string;
  dateDisplay: string;
  isoDate: string;
  time?: string;
  status: 'upcoming' | 'past';
  format: 'Physical' | 'Virtual';
  venueOrPlatform: string;
  audience: string;
  summary: string;
  topics?: string[];
  chairman?: string;
  speakers?: EventSpeaker[];
  verifiedAttendance?: {
    label: string;
    value: string;
  }[];
  relatedProgrammeSlug: string;
  archiveStatusNote: string;
  featuredOnHome: boolean;
}

export const EVENTS: RsiEvent[] = [
  {
    slug: 'rsi-8th-edition-seminar-2026',
    title: 'RSI 8th Edition Seminar — 2026',
    edition: '8th Edition',
    theme: 'Purpose Over Pressure: Choosing Your Path Wisely',
    dateDisplay: 'Saturday, 8 August 2026',
    isoDate: '2026-08-08',
    time: '9:00 AM',
    status: 'past',
    format: 'Physical',
    venueOrPlatform: 'M-Solution, Plot 149, Ekundayo Babanji Close, Ajao Estate, Lagos',
    audience: 'JSS3 outgoing students',
    summary:
      'The 8th Edition of RSI’s flagship annual seminar—themed “Purpose Over Pressure: Choosing Your Path Wisely”—convened outgoing JSS3 students in Lagos under the chairmanship of Mr. Hamzah Thanni with four guest speakers across audit, education, social care, and software engineering.',
    chairman: 'Mr. Hamzah Thanni',
    speakers: [
      {
        name: 'Mr. Muftau Mojid Adegbumi',
        role: 'Guest Speaker',
        roleOrAffiliation: 'Audit Senior, Deloitte Nigeria',
        bio: "First-class graduate of Mathematics from the University of Ilorin (UNILORIN) and holds a Master's degree in Actuarial Science from the University of Lagos (UNILAG). Currently an Audit Senior at Deloitte Nigeria.",
        sessionFocus:
          'Spoke to outgoing JSS3 students transitioning into senior secondary school on navigating pressure and choosing their academic and career paths wisely.',
        spellingNote: 'Verify exact name spelling against official speaker flyer before final publish.',
      },
      {
        name: 'Hajia Rukoyyah Salaudeen',
        role: 'Guest Speaker',
        roleOrAffiliation: 'Founder, Zenithal International School',
        bioPending: true,
      },
      {
        name: 'Mr. Abdulsalam Ridwan',
        role: 'Guest Speaker',
        roleOrAffiliation: 'Founder, AJON Care',
        bioPending: true,
      },
      {
        name: 'Mr. Sodiq Badmus',
        role: 'Guest Speaker',
        roleOrAffiliation: 'Software Engineer, Proximaforte',
        bioPending: true,
      },
    ],
    relatedProgrammeSlug: 'annual-rsi-seminars',
    archiveStatusNote:
      'Speaker biography flyers for Hajia Rukoyyah Salaudeen, Mr. Abdulsalam Ridwan, and Mr. Sodiq Badmus—along with event photographs, official flyer, post-event report, and final flyer spelling verification for Mr. Muftau Mojid Adegbumi—are being finalised for the public archive.',
    featuredOnHome: true,
  },
  {
    slug: 'waec-sensitisation-2-0',
    title: 'WAEC Sensitisation 2.0',
    edition: 'Edition 2.0',
    dateDisplay: 'Date pending archival confirmation',
    isoDate: '2025-01-01',
    status: 'past',
    format: 'Virtual',
    venueOrPlatform: 'Virtual Online Session',
    audience: 'Senior secondary school WAEC candidates',
    summary:
      'A high-engagement virtual sensitisation seminar equipping WAEC candidates with practical academic strategies, CBT orientation, and exam confidence.',
    topics: [
      'Mathematics strategies',
      'English Language strategies',
      'CBT orientation',
      'Examination confidence',
      'Time management',
      'Revision techniques',
    ],
    verifiedAttendance: [
      { label: 'Registered Participants', value: '134' },
      { label: 'Live Participants', value: '70' },
    ],
    relatedProgrammeSlug: 'waec-sensitisation-seminars',
    archiveStatusNote:
      'Exact event date, speaker roster, flyer, and session recording/report links are pending archival confirmation.',
    featuredOnHome: true,
  },
  {
    slug: 'waec-sensitisation-1-0',
    title: 'WAEC Sensitisation 1.0',
    edition: 'Edition 1.0',
    dateDisplay: 'Date pending archival confirmation',
    isoDate: '2024-01-01',
    status: 'past',
    format: 'Virtual',
    venueOrPlatform: 'Virtual Online Session',
    audience: 'Senior secondary school WAEC candidates',
    summary:
      'The inaugural virtual WAEC Sensitisation session initiated by RSI to extend structured examination guidance to students beyond physical reach.',
    relatedProgrammeSlug: 'waec-sensitisation-seminars',
    archiveStatusNote:
      'Full records for Edition 1.0—including exact date, speakers, topics, flyer, and attendance figures—are currently being collated from RSI records.',
    featuredOnHome: false,
  },
  {
    slug: 'inaugural-rsi-jss3-tutorial-2018',
    title: 'Inaugural RSI JSS3 Tutorial',
    edition: 'Founding Cohort',
    dateDisplay: '28 March 2018',
    isoDate: '2018-03-28',
    status: 'past',
    format: 'Physical',
    venueOrPlatform: 'Oshodi community, Lagos',
    audience: 'JSS3 students',
    summary:
      'The founding programme that launched Reformers Squad Initiative (RSI) on 28 March 2018 in Oshodi, Lagos, welcoming an initial cohort of approximately 20 students.',
    verifiedAttendance: [
      { label: 'Initial Students (Approx.)', value: '~20' },
    ],
    relatedProgrammeSlug: 'rsi-jss3-tutorial',
    archiveStatusNote:
      'Early photographs, detailed tutorial accounts, and historical records from 2018 are being gathered for RSI’s historical archive.',
    featuredOnHome: false,
  },
];

export function getEventBySlug(slug: string): RsiEvent | undefined {
  return EVENTS.find((e) => e.slug === slug);
}

export function getEventsByProgramme(programmeSlug: string): RsiEvent[] {
  return EVENTS.filter((e) => e.relatedProgrammeSlug === programmeSlug);
}
