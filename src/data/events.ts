export interface EventSpeaker {
  name: string;
  role: string;
  roleOrAffiliation: string;
  bio?: string;
  sessionFocus?: string;
  bioPending?: boolean;
  spellingNote?: string;
}

export interface EventHost {
  role: string;
  name: string;
  affiliation?: string;
}

export interface RsiEvent {
  slug: string;
  title: string;
  subtitle?: string;
  edition: string;
  theme?: string;
  secondaryThemeNote?: string;
  dateDisplay: string;
  isoDate: string;
  time?: string;
  schedules?: string[];
  enquiries?: string[];
  status: 'upcoming' | 'past';
  format: 'Physical' | 'Virtual';
  venueOrPlatform: string;
  audience: string;
  summary: string;
  topicsHeading?: string;
  topics?: string[];
  highlights?: string[];
  chairman?: string;
  hosts?: EventHost[];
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
  containGallerySlides?: boolean;
  archiveStatusNote?: string;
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
      'The 8th Edition of RSI’s flagship annual seminar—themed “The Foundation of Greatness: Character, Faith, & Purpose”—convened outgoing JSS3 students in Lagos under the chairmanship of Mr. Hamzah Thanni, featuring Keynote Speaker Mr. Abdulmajeed Miftahudeen and three guest speakers.',
    topics: [
      'Topic 1: The Next Level Starts Now: Academic Excellence & Career Planning',
      'Topic 2: The Foundation of Greatness: Character, Faith & Purpose',
    ],
    chairman: 'Mr. Hamzah Thanni',
    speakers: [
      {
        name: 'Mr. Abdulmajeed Miftahudeen',
        role: 'Keynote Speaker',
        roleOrAffiliation: 'Audit Senior, Deloitte Nigeria',
        bio: "First-class graduate of Mathematics from the University of Ilorin (UNILORIN) and holds a Master's degree in Actuarial Science from the University of Lagos (UNILAG). Currently an Audit Senior at Deloitte Nigeria.",
        sessionFocus:
          'Spoke to outgoing JSS3 students transitioning into senior secondary school on navigating pressure and choosing their academic and career paths wisely (“Purpose Over Pressure: Choosing Your Path Wisely”).',
      },
      {
        name: 'Hajia Rukoyyah Salaudeen',
        role: 'Guest Speaker',
        roleOrAffiliation: "Founder, Zenithal Int'l Sch",
      },
      {
        name: 'Mr. Abdulsalam Ridwan',
        role: 'Guest Speaker',
        roleOrAffiliation: 'Founder, AJON Care',
      },
      {
        name: 'Mr. Sodiq Badmus',
        role: 'Guest Speaker',
        roleOrAffiliation: 'Software Engr; Proximaforte',
      },
    ],
    relatedProgrammeSlug: 'annual-rsi-seminars',
    flyerUrl: '/images/brand/rsi-8th-edition-flyer.jpg',
    flyerAlt:
      'Official RSI 8th Edition Seminar, 2026 flyer — The Foundation of Greatness: Character, Faith, & Purpose (Saturday, 8 August 2026, 9:00 AM, Lagos)',
    galleryFolder: '2026-8th-edition',
    archiveCategory: 'Annual Seminars',
    featuredOnHome: true,
  },
  {
    slug: 'jss3-hangout-2026',
    title: 'JSS3 Hangout 2026',
    edition: 'Community & Youth Engagement',
    dateDisplay: 'Saturday, 1 August 2026',
    isoDate: '2026-08-01',
    time: '9:00 AM Prompt',
    status: 'past',
    format: 'Physical',
    venueOrPlatform: 'Ajumomi Central Mosque, Opposite Igbeyinadun, Oshodi, Lagos',
    audience: 'JSS3 students & RSI youths',
    summary:
      'An outdoor youth hangout for JSS3 students featuring games, an interactive session, a mini tour, and snacks & drinks—bringing learning, mentorship, and bonding beyond the classroom.',
    topicsHeading: 'Featuring & Highlights',
    topics: ['Games', 'Interactive Session', 'Mini Tour', 'Snack & Drink'],
    highlights: ['Games', 'Interactive Session', 'Mini Tour', 'Snack & Drink'],
    relatedProgrammeSlug: 'educational-excursions-and-hangouts',
    flyerUrl: '/images/events/2026-funfair/funfair-2026-1.jpg',
    flyerAlt:
      'JSS3 Hangout 2026 — Saturday, 1 August 2026, 9:00 AM Prompt, Ajumomi Central Mosque, Opposite Igbeyinadun, Oshodi, Lagos',
    galleryFolder: '2026-funfair',
    archiveCategory: 'Excursions',
    featuredOnHome: false,
  },
  {
    slug: 'waec-sensitisation-2-0',
    title: 'WAEC Sensitisation Seminar 2.0 (2026)',
    edition: 'Virtual Examination Outreach',
    theme: 'The A1 Mindset: From Preparation to Distinction',
    dateDisplay: 'Saturday, 25 April 2026',
    isoDate: '2026-04-25',
    time: '10:00 AM Prompt',
    status: 'past',
    format: 'Virtual',
    venueOrPlatform: 'Virtual (Google Meet Live)',
    audience: 'Senior secondary school WAEC candidates',
    summary:
      'A live virtual WAEC sensitisation seminar themed “The A1 Mindset: From Preparation to Distinction,” recording 134 registrations and 70 live participants across Mathematics, English Language strategies, CBT orientation, and exam confidence.',
    topics: [
      'Mathematics strategies',
      'English Language strategies',
      'CBT orientation',
      'Examination confidence',
      'Time management',
      'Revision techniques',
    ],
    hosts: [
      { role: 'Chief Host', name: 'Olatunde Zayyad', affiliation: 'President' },
      { role: 'Co-Host', name: 'Muhammad Salisu', affiliation: 'Chairman, Planning Committee' },
      { role: 'Moderator', name: 'Muhammad Gbadegesin' },
    ],
    speakers: [
      {
        name: 'Ayodeji Ogunrotimi',
        role: 'Speaker 1',
        roleOrAffiliation: 'Guest Speaker',
      },
      {
        name: 'Bada Azeez Akinola',
        role: 'Speaker 2',
        roleOrAffiliation: 'Guest Speaker',
      },
      {
        name: 'Mufutau Mojeed Adewunmi',
        role: 'Speaker 3',
        roleOrAffiliation: 'Guest Speaker',
      },
    ],
    verifiedAttendance: [
      { label: 'Registered Participants', value: '134' },
      { label: 'Live Participants', value: '70' },
    ],
    relatedProgrammeSlug: 'waec-sensitisation-seminars',
    flyerUrl: '/images/events/2026-waec-sensitisation/waec-2026-flyer.jpg',
    flyerAlt:
      'WAEC Sensitisation Seminar 2.0 (2026) — The A1 Mindset: From Preparation to Distinction (Saturday, 25 April 2026, 10:00 AM Prompt, Google Meet Live)',
    galleryFolder: '2026-waec-sensitisation',
    archiveCategory: 'WAEC Sensitisation',
    containGallerySlides: true,
    featuredOnHome: true,
  },
  {
    slug: 'rsi-8th-edition-jss3-tutorial-2026',
    title: 'RSI 8th Edition JSS3 Tutorial, 2026',
    subtitle: '8th Edition of Free Tutorial Class for JSS3 Muslim Students',
    edition: 'Academic Foundation',
    dateDisplay: 'Opens Thursday, 16 April 2026',
    isoDate: '2026-04-16',
    schedules: [
      'Thursdays & Fridays: 4:30 PM – 6:30 PM',
      'Saturdays & Sundays: 10:00 AM – 2:00 PM',
    ],
    status: 'past',
    format: 'Physical',
    venueOrPlatform: 'RRS Gold School, Baderin Street, Opposite Dosunmu Street, Mafoluku, Oshodi, Lagos',
    audience: 'JSS3 Muslim students',
    summary:
      'The 8th Edition of RSI’s free tutorial class for JSS3 Muslim students in Oshodi—combining structured academic lessons with career counseling, lectures & Hifz, quizzes and games, pre-BECE preparation, excursions, and a Pre-SS1 Seminar.',
    topicsHeading: 'Key Activities & Featuring',
    topics: [
      'Class sessions',
      'Career counseling',
      'Excursion',
      'Lecture & Hifz',
      'Quiz and Game',
      'Pre-BECE exam',
      'Pre-SS1 Seminar',
    ],
    highlights: [
      'Class sessions',
      'Career counseling',
      'Excursion',
      'Lecture & Hifz',
      'Quiz and Game',
      'Pre-BECE exam',
      'Pre-SS1 Seminar',
    ],
    enquiries: ['08127822799', '09082790124', '08075215082'],
    relatedProgrammeSlug: 'rsi-jss3-tutorial',
    flyerUrl: '/images/events/2026-8th-edition-tutorial/tutorial-2026-flyer.jpg',
    flyerAlt:
      'RSI 8th Edition JSS3 Tutorial, 2026 — 8th Edition of Free Tutorial Class for JSS3 Muslim Students',
    galleryFolder: '2026-8th-edition-tutorial',
    archiveCategory: 'JSS3 Tutorials',
    featuredOnHome: false,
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
