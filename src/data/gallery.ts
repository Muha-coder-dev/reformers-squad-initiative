import { buildEventAlbumSlides, type AlbumSlide } from '@/lib/eventMedia';

export type GalleryCategory = 'Tutorials' | 'Annual Seminars' | 'Virtual Outreach' | 'Excursions';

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
    id: 'album-funfair-2026',
    title: 'RSI 2026 Funfair',
    year: '2026',
    category: 'Excursions',
    caption:
      'Community youth funfair, games, bonding, and outdoor fellowship organised by Reformers Squad Initiative.',
    linkedLabel: 'Explore Excursions & Hangouts',
    linkedHref: '/programmes/educational-excursions-and-hangouts/',
    isPlaceholder: false,
    slides: buildEventAlbumSlides({
      eventTitle: 'RSI 2026 Funfair',
      flyerCandidates: [
        '/images/events/2026-funfair/funfair-2026-flyer.jpg',
        '/images/brand/funfair-2026-flyer.jpg',
        '/images/events/2026-funfair/funfair-2026-1.jpg',
      ],
      folderName: '2026-funfair',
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
    id: 'album-waec-2',
    title: 'WAEC Sensitisation 2.0',
    year: '2025',
    category: 'Virtual Outreach',
    caption:
      'Virtual outreach covering Mathematics, English, CBT orientation, and revision techniques (134 registered, 70 live).',
    linkedLabel: 'View WAEC Sensitisation 2.0',
    linkedHref: '/events/waec-sensitisation-2-0/',
    isPlaceholder: true,
    slides: [],
  },
  {
    id: 'album-waec-1',
    title: 'WAEC Sensitisation 1.0',
    year: '2024',
    category: 'Virtual Outreach',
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
    category: 'Tutorials',
    caption:
      'Early records from RSI’s inaugural May 8, 2018 JSS3 Tutorial in Oshodi, Lagos (~20 students).',
    linkedLabel: 'View Founding Cohort',
    linkedHref: '/events/inaugural-rsi-jss3-tutorial-2018/',
    isPlaceholder: true,
    slides: [],
  },
];
