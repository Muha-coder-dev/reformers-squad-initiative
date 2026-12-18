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
  secondaryThemeNote?: string;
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
  flyerUrl?: string;
  flyerAlt?: string;
  imageUrl?: string;
  imageAlt?: string;
  galleryFolder?: string;
  archiveCategory?: string;
  archiveStatusNote: string;
  featuredOnHome: boolean;
}

export const EVENTS: RsiEvent[] = [
  {
    slug: 'rsi-8th-edition-seminar-2026',
    title: 'RSI 8th Edition Seminar, 2026',
    edition: '8th Edition',
    theme: 'The Foundation of Greatness: Character, Faith, & Purpose',
    secondaryThemeNote: 'Associated session focus: “Purpose Over Pressure: Choosing Your Path Wisely”',
    dateDisplay: 'Saturday, 8 August 2026',
    isoDate: '2026-08-08',
    time: '9:00 AM',
    status: 'past',
    format: 'Physical',
    venueOrPlatform: 'M-Solution, Plot 149, Ekundayo Babanji Close, Ajao Estate, Lagos',
    audience: 'JSS3 outgoing students',
    summary:
      'The 8th Edition of RSI’s flagship annual seminar—themed “The Foundation of Greatness: Character, Faith, & Purpose”—convened outgoing JSS3 students in Lagos under the chairmanship of Mr. Hamzah Thanni, featuring Keynote Speaker Mr. AbdulMojeed Miftahudeen and four guest speakers.',
    topics: [
      'Topic 1: The Next Level Starts Now: Academic Excellence & Career Planning',
      'Topic 2: The Foundation of Greatness: Character, Faith & Purpose',
    ],
    chairman: 'Mr. Hamzah Thanni',
    speakers: [
      {
        name: 'Mr. AbdulMojeed Miftahudeen',
        role: 'Keynote Speaker',
        roleOrAffiliation: 'Keynote Speaker (as listed on official seminar flyer)',
        bioPending: true,
      },
      {
        name: 'Mr. Mufutau Mojeed Adewunmi / Mr. Muftau Mojid Adegbumi',
        role: 'Guest Speaker',
        roleOrAffiliation: 'Audit Senior, Deloitte Nigeria',
        bio: "First-class graduate of Mathematics from the University of Ilorin (UNILORIN) and holds a Master's degree in Actuarial Science from the University of Lagos (UNILAG). Currently an Audit Senior at Deloitte Nigeria.",
        sessionFocus:
          'Spoke to outgoing JSS3 students transitioning into senior secondary school on navigating pressure and choosing their academic and career paths wisely (“Purpose Over Pressure: Choosing Your Path Wisely”).',
        spellingNote: 'Verify exact name spelling against individual speaker flyer before final publish.',
      },
      {
        name: 'Hajia Rukoyyah Salaudeen',
        role: 'Guest Speaker',
        roleOrAffiliation: "Founder, Zenithal Int'l Sch",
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
        roleOrAffiliation: 'Software Engr; Proximaforte',
        bioPending: true,
      },
    ],
    relatedProgrammeSlug: 'annual-rsi-seminars',
    flyerUrl: '/images/brand/rsi-8th-edition-flyer.jpg',
    flyerAlt:
      'Official RSI 8th Edition Seminar, 2026 flyer — The Foundation of Greatness: Character, Faith, & Purpose (Saturday, 8 August 2026, 9:00 AM, Lagos)',
    galleryFolder: '2026-8th-edition',
    archiveCategory: 'Annual Seminars',
    archiveStatusNote:
      'The official flyer and event highlight photographs for the RSI 8th Edition Seminar, 2026 are published in the Full Archive below. Individual speaker bio flyers for Mr. AbdulMojeed Miftahudeen, Hajia Rukoyyah Salaudeen, Mr. Abdulsalam Ridwan, and Mr. Sodiq Badmus, final name spelling verification for Mr. Mufutau Mojeed Adewunmi / Mr. Muftau Mojid Adegbumi, and the post-event report are being finalised.',
    featuredOnHome: true,
  },
  {
    slug: 'rsi-annual-seminar-2025',
    title: 'RSI Annual Seminar — 2025',
    edition: '2025 Annual Edition',
    dateDisplay: '2025 (Exact date pending archival confirmation)',
    isoDate: '2025-08-01',
    status: 'past',
    format: 'Physical',
    venueOrPlatform: 'Lagos, Nigeria (Venue details pending archival confirmation)',
    audience: 'JSS3 outgoing students & Muslim youth',
    summary:
      'The 2025 Annual RSI Seminar brought together students, mentors, and facilitators in Lagos to encourage academic excellence, spiritual uprightness, and youth leadership.',
    imageUrl: '/images/brand/rsi-annual-seminar-2025.jpg',
    imageAlt: 'Students, mentors, and facilitators holding certificates together at the 2025 Annual RSI Seminar',
    relatedProgrammeSlug: 'annual-rsi-seminars',
    archiveStatusNote:
      'Exact event date, venue address, speaker list, flyer, and post-event report for the 2025 Annual Seminar are currently being compiled from RSI records.',
    featuredOnHome: false,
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
    dateDisplay: 'May 8, 2018',
    isoDate: '2018-05-08',
    status: 'past',
    format: 'Physical',
    venueOrPlatform: 'Oshodi community, Lagos',
    audience: 'JSS3 students',
    summary:
      'The founding programme that launched Reformers Squad Initiative (RSI) on May 8, 2018 in Oshodi, Lagos, welcoming an initial cohort of approximately 20 students.',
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
