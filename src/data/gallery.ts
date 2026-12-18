import { getEventGalleryPhotos } from '@/lib/eventMedia';

export type GalleryCategory = 'Tutorials' | 'Annual Seminars' | 'Virtual Outreach' | 'Excursions';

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
    id: 'gal-certificates-session',
    title: 'Students & Mentors — Certificate of Excellence Session',
    year: '2026',
    category: 'Annual Seminars',
    mediaType: 'Photo Collection',
    caption:
      'RSI students proudly holding Certificates of Excellence alongside mentors, tutors, and facilitators.',
    linkedLabel: 'Explore Events',
    linkedHref: '/events/',
    isPlaceholder: false,
    imageUrl: '/images/brand/rsi-certificates-ssession.jpg',
    imageAlt: 'RSI students holding Certificates of Excellence alongside mentors and facilitators',
    consentNote: 'Approved RSI community highlight photograph.',
  },
  {
    id: 'gal-annual-seminar-2025',
    title: '2025 Annual RSI Seminar — Group & Certificates Moment',
    year: '2025',
    category: 'Annual Seminars',
    mediaType: 'Photo Collection',
    caption:
      'Students, mentors, and facilitators pictured together with certificates following the 2025 Annual RSI Seminar.',
    linkedLabel: 'View 2025 Annual Seminar',
    linkedHref: '/events/rsi-annual-seminar-2025/',
    isPlaceholder: false,
    imageUrl: '/images/brand/rsi-annual-seminar-2025.jpg',
    imageAlt:
      'Students, mentors, and facilitators holding certificates together at the 2025 Annual RSI Seminar',
    consentNote: 'Approved 2025 Annual Seminar archive photograph.',
  },
  {
    id: 'gal-anniversary-presentation',
    title: 'RSI Anniversary & Certificate Presentation',
    year: '2023',
    category: 'Annual Seminars',
    mediaType: 'Photo Collection',
    caption:
      'Students, facilitators, and community leaders gathered with Certificates of Participation in front of the Reformers Squad Initiative banner.',
    linkedLabel: 'Explore About RSI',
    linkedHref: '/about/',
    isPlaceholder: false,
    imageUrl: '/images/brand/rsi-hero-anniversary.jpg',
    imageAlt:
      'RSI students, facilitators, and mentors presenting Certificates of Participation in front of the Reformers Squad Initiative banner',
    consentNote: 'Approved RSI archive photograph.',
  },
  {
    id: 'gal-8th-seminar-flyer',
    title: 'RSI 8th Edition Seminar, 2026 — Official Flyer',
    year: '2026',
    category: 'Annual Seminars',
    mediaType: 'Programme Flyer',
    caption:
      'Official flyer for the Saturday, 8 August 2026 seminar themed “The Foundation of Greatness: Character, Faith, & Purpose” (alongside session focus “Purpose Over Pressure: Choosing Your Path Wisely”).',
    linkedLabel: 'View RSI 8th Edition Seminar, 2026',
    linkedHref: '/events/rsi-8th-edition-seminar-2026/',
    isPlaceholder: false,
    imageUrl: '/images/brand/rsi-8th-edition-flyer.jpg',
    imageAlt:
      'Official RSI 8th Edition Seminar, 2026 flyer — The Foundation of Greatness: Character, Faith, & Purpose',
    consentNote: 'Approved official RSI 8th Edition Seminar, 2026 flyer.',
  },
  ...getEventGalleryPhotos('2026-8th-edition', 'RSI 8th Edition Seminar, 2026').map((photo, idx) => ({
    id: `gal-8th-seminar-photo-${idx + 1}`,
    title: `RSI 8th Edition Seminar, 2026 — Highlight Photo ${idx + 1}`,
    year: '2026',
    category: 'Annual Seminars' as GalleryCategory,
    mediaType: 'Photo Collection' as const,
    caption:
      'Captured during the RSI 8th Edition Seminar, 2026 (Saturday, 8 August 2026) in Ajao Estate, Lagos.',
    linkedLabel: 'Full Event Archive',
    linkedHref: '/events/rsi-8th-edition-seminar-2026/',
    isPlaceholder: false,
    imageUrl: photo.url,
    imageAlt: photo.alt,
    consentNote: 'Approved RSI 8th Edition Seminar, 2026 archive photograph.',
  })),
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
      'Early records and community snapshots from RSI’s inaugural May 8, 2018 JSS3 Tutorial in Oshodi, Lagos (~20 students).',
    linkedLabel: 'View Founding Cohort',
    linkedHref: '/events/inaugural-rsi-jss3-tutorial-2018/',
    isPlaceholder: true,
    consentNote: 'Early historical photographs being collected by RSI leadership.',
  },
];
