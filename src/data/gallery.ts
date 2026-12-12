export type GalleryCategory = 'Tutorials' | 'Seminars' | 'Virtual Outreach' | 'Excursions';

export interface GalleryItem {
  id: string;
  title: string;
  year: string;
  category: GalleryCategory;
  mediaType: 'Photo Collection' | 'Programme Flyer' | 'Archive Record';
  caption: string;
  linkedLabel: string;
  linkedHref: string;
  isPlaceholder: boolean;
  imageUrl?: string;
  imageAlt?: string;
  consentNote: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-8th-seminar-photos',
    title: 'RSI 8th Edition Seminar — Event Photography',
    year: '2026',
    category: 'Seminars',
    mediaType: 'Photo Collection',
    caption:
      'Selected photographs from the 8th Edition Seminar held at M-Solution, Ajao Estate, Lagos for outgoing JSS3 students.',
    linkedLabel: 'View 8th Edition Seminar',
    linkedHref: '/events/rsi-8th-edition-seminar-2026/',
    isPlaceholder: true,
    consentNote: 'Awaiting curated upload and safeguarding clearance.',
  },
  {
    id: 'gal-8th-seminar-flyer',
    title: 'RSI 8th Edition Seminar — Official Flyer',
    year: '2026',
    category: 'Seminars',
    mediaType: 'Programme Flyer',
    caption:
      'Official publicity graphic for the Saturday, 8 August 2026 seminar featuring speakers and programme schedule.',
    linkedLabel: 'View 8th Edition Seminar',
    linkedHref: '/events/rsi-8th-edition-seminar-2026/',
    isPlaceholder: true,
    consentNote: 'Awaiting approved graphic asset from project owner.',
  },
  {
    id: 'gal-waec-2-graphics',
    title: 'WAEC Sensitisation 2.0 — Outreach & Session Highlights',
    year: '2025',
    category: 'Virtual Outreach',
    mediaType: 'Archive Record',
    caption:
      'Publicity flyer and verified virtual session highlights covering Mathematics, English, CBT orientation, and revision techniques (134 registered, 70 live).',
    linkedLabel: 'View WAEC Sensitisation 2.0',
    linkedHref: '/events/waec-sensitisation-2-0/',
    isPlaceholder: true,
    consentNote: 'Awaiting approved flyer and session screenshots.',
  },
  {
    id: 'gal-waec-1-archive',
    title: 'WAEC Sensitisation 1.0 — Inaugural Virtual Flyer',
    year: '2024',
    category: 'Virtual Outreach',
    mediaType: 'Programme Flyer',
    caption:
      'Archival graphics and documentation from RSI’s first virtual WAEC Sensitisation outreach.',
    linkedLabel: 'View WAEC Sensitisation 1.0',
    linkedHref: '/events/waec-sensitisation-1-0/',
    isPlaceholder: true,
    consentNote: 'Awaiting Google Drive archive sorting.',
  },
  {
    id: 'gal-excursions-archive',
    title: 'Educational Excursions & Student Hangouts',
    year: '2018–2025',
    category: 'Excursions',
    mediaType: 'Photo Collection',
    caption:
      'Community learning tours and student hangouts fostering curiosity, teamwork, and wholesome youth fellowship.',
    linkedLabel: 'View Programme',
    linkedHref: '/programmes/educational-excursions-and-hangouts/',
    isPlaceholder: true,
    consentNote: 'Student media subject to parent/guardian consent review.',
  },
  {
    id: 'gal-2018-tutorial-roots',
    title: '2018 Oshodi JSS3 Tutorial — Founding Years',
    year: '2018',
    category: 'Tutorials',
    mediaType: 'Archive Record',
    caption:
      'Early records and community snapshots from RSI’s inaugural 28 March 2018 JSS3 Tutorial in Oshodi, Lagos (~20 students).',
    linkedLabel: 'View Founding Cohort',
    linkedHref: '/events/inaugural-rsi-jss3-tutorial-2018/',
    isPlaceholder: true,
    consentNote: 'Early historical photographs being collected by RSI leadership.',
  },
];
