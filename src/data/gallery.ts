import { buildEventAlbumSlides, type AlbumSlide } from '@/lib/eventMedia';

export type GalleryCategory = 'JSS3 Tutorials' | 'Annual Seminars' | 'WAEC Sensitisation' | 'Excursions';

export interface GalleryAlbum {
  id: string;
  title: string;
  year: string;
  category: GalleryCategory;
  caption: string;
  linkedLabel: string;
  linkedHref: string;
  isPlaceholder: boolean;
  slides: AlbumSlide[];
}

export const GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    id: 'album-8th-edition-2026',
    title: 'RSI 8th Edition Seminar 2026',
    year: '2026',
    category: 'Annual Seminars',
    caption:
      'Flagship annual seminar themed “The Foundation of Greatness: Character, Faith, & Purpose” held on Saturday, 8 August 2026 in Ajao Estate, Lagos.',
    linkedLabel: 'Full Event Details',
    linkedHref: '/events/rsi-8th-edition-seminar-2026/',
    isPlaceholder: false,
    slides: buildEventAlbumSlides({
      eventTitle: 'RSI 8th Edition Seminar 2026',
      flyerCandidates: ['/images/brand/rsi-8th-edition-flyer.jpg'],
      folderName: '2026-8th-edition',
    }),
  },
  {
    id: 'album-jss3-hangout-2026',
    title: 'JSS3 Hangout 2026',
    year: '2026',
    category: 'Excursions',
    caption:
      'Saturday, 1 August 2026 · Games, Interactive Session, Mini Tour, and Snack & Drink — converging at Ajumomi Central Mosque, Oshodi, Lagos.',
    linkedLabel: 'Full Event Details',
    linkedHref: '/events/jss3-hangout-2026/',
    isPlaceholder: false,
    slides: buildEventAlbumSlides({
      eventTitle: 'JSS3 Hangout 2026',
      flyerCandidates: ['/images/events/2026-funfair/funfair-2026-1.jpg'],
      folderName: '2026-funfair',
    }),
  },
  {
    id: 'album-8th-tutorial-2026',
    title: 'RSI 8th Edition JSS3 Tutorial, 2026',
    year: '2026',
    category: 'JSS3 Tutorials',
    caption:
      '8th Edition of Free Tutorial Class for JSS3 Muslim Students — RRS Gold School, Mafoluku, Oshodi, Lagos (opens Thursday, 16 April 2026).',
    linkedLabel: 'Full Event Details',
    linkedHref: '/events/rsi-8th-edition-jss3-tutorial-2026/',
    isPlaceholder: false,
    slides: buildEventAlbumSlides({
      eventTitle: 'RSI 8th Edition JSS3 Tutorial, 2026',
      flyerCandidates: ['/images/events/2026-8th-edition-tutorial/tutorial-2026-flyer.jpg'],
      folderName: '2026-8th-edition-tutorial',
    }),
  },
  {
    id: 'album-waec-2',
    title: 'WAEC Sensitisation Seminar 2.0 (2026)',
    year: '2026',
    category: 'WAEC Sensitisation',
    caption:
      'Saturday, 25 April 2026 · “The A1 Mindset: From Preparation to Distinction” — virtual Google Meet session with 134 registrations and 70 live participants.',
    linkedLabel: 'Full Event Details',
    linkedHref: '/events/waec-sensitisation-2-0/',
    isPlaceholder: false,
    slides: buildEventAlbumSlides({
      eventTitle: 'WAEC Sensitisation Seminar 2.0 (2026)',
      flyerCandidates: ['/images/events/2026-waec-sensitisation/waec-2026-flyer.jpg'],
      folderName: '2026-waec-sensitisation',
      containAll: true,
    }),
  },
  {
    id: 'album-certificates-session',
    title: 'Certificate of Excellence Session',
    year: '2026',
    category: 'Annual Seminars',
    caption:
      'RSI students proudly holding Certificates of Excellence alongside mentors, tutors, and facilitators.',
    linkedLabel: 'Explore Events',
    linkedHref: '/events/',
    isPlaceholder: false,
    slides: buildEventAlbumSlides({
      eventTitle: 'Certificate of Excellence Session',
      singleImageUrl: '/images/brand/rsi-certificates-ssession.jpg',
      singleImageAlt: 'RSI students holding Certificates of Excellence alongside mentors and facilitators',
    }),
  },
  {
    id: 'album-annual-seminar-2025',
    title: '2025 Annual RSI Seminar',
    year: '2025',
    category: 'Annual Seminars',
    caption:
      'Students, mentors, and facilitators pictured together with certificates following the 2025 Annual RSI Seminar.',
    linkedLabel: 'View 2025 Annual Seminar',
    linkedHref: '/events/rsi-annual-seminar-2025/',
    isPlaceholder: false,
    slides: buildEventAlbumSlides({
      eventTitle: '2025 Annual RSI Seminar',
      singleImageUrl: '/images/brand/rsi-annual-seminar-2025.jpg',
      singleImageAlt:
        'Students, mentors, and facilitators holding certificates together at the 2025 Annual RSI Seminar',
    }),
  },
  {
    id: 'album-anniversary-presentation',
    title: 'RSI Anniversary & Certificate Presentation',
    year: '2023',
    category: 'Annual Seminars',
    caption:
      'Students, facilitators, and community leaders gathered with Certificates of Participation in front of the Reformers Squad Initiative banner.',
    linkedLabel: 'Explore About RSI',
    linkedHref: '/about/',
    isPlaceholder: false,
    slides: buildEventAlbumSlides({
      eventTitle: 'RSI Anniversary & Certificate Presentation',
      singleImageUrl: '/images/brand/rsi-hero-anniversary.jpg',
      singleImageAlt:
        'RSI students, facilitators, and mentors presenting Certificates of Participation in front of the Reformers Squad Initiative banner',
    }),
  },
  {
    id: 'album-waec-1',
    title: 'WAEC Sensitisation 1.0',
    year: '2024',
    category: 'WAEC Sensitisation',
    caption:
      'Archival graphics and documentation from RSI’s inaugural virtual WAEC Sensitisation outreach.',
    linkedLabel: 'View WAEC Sensitisation 1.0',
    linkedHref: '/events/waec-sensitisation-1-0/',
    isPlaceholder: true,
    slides: [],
  },
  {
    id: 'album-2018-tutorial-roots',
    title: '2018 Oshodi JSS3 Tutorial',
    year: '2018',
    category: 'JSS3 Tutorials',
    caption:
      'Early records from RSI’s inaugural May 8, 2018 JSS3 Tutorial in Oshodi, Lagos (~20 students).',
    linkedLabel: 'View Founding Cohort',
    linkedHref: '/events/inaugural-rsi-jss3-tutorial-2018/',
    isPlaceholder: true,
    slides: [],
  },
];
