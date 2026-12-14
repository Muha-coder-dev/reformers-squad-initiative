export type PersonCategory = 'founders' | 'patrons' | 'leadership' | 'volunteers';

export interface PersonLink {
  label: string;
  href: string;
}

/**
 * Portraits are resolved automatically from `public/images/people/<id>.(webp|jpg|jpeg|png)`
 * via `resolvePersonPhoto()`, or via an explicit `photoUrl` when provided.
 */
export interface Person {
  id: string;
  name: string;
  initials: string;
  category: PersonCategory;
  categoryLabel: string;
  roleLabel: string;
  designationPending: boolean;
  bioPending: boolean;
  shortBio: string;
  contribution: string;
  photoUrl?: string;
  photoAlt?: string;
  links?: PersonLink[];
  featuredInCarousel: boolean;
}

export interface PeopleCategoryInfo {
  id: PersonCategory;
  title: string;
  description: string;
}

export const PEOPLE_CATEGORIES: PeopleCategoryInfo[] = [
  {
    id: 'patrons',
    title: 'Patrons & Mentors',
    description:
      'Trusted patrons and mentors providing guidance, oversight, and strategic support to the initiative.',
  },
  {
    id: 'founders',
    title: 'Founders & Pioneers',
    description:
      'The founding pioneers behind Reformers Squad Initiative (RSI). Individual designations, verified biographies, and portraits will be added as confirmed.',
  },
  {
    id: 'leadership',
    title: 'Current Leadership',
    description:
      'Executive and programme leads coordinating RSI initiatives. Profiles will be published here once confirmed.',
  },
  {
    id: 'volunteers',
    title: 'Tutors & Volunteers',
    description:
      'Educators, facilitators, and community volunteers supporting RSI tutorials, seminars, and student mentorship.',
  },
];

export const PEOPLE: Person[] = [
  {
    id: 'mr-hamzah-thanni',
    name: 'Mr. Hamzah Thanni',
    initials: 'HT',
    category: 'patrons',
    categoryLabel: 'Patrons & Mentors',
    roleLabel: 'Patron & Mentor (Chairman, 8th Edition Seminar 2026)',
    designationPending: true,
    bioPending: true,
    shortBio:
      'Confirmed Patron and Mentor of Reformers Squad Initiative (RSI). Detailed biography and portrait are pending official confirmation.',
    contribution:
      'Serves as a Patron & Mentor to RSI and served as Chairman of the Occasion at the RSI 8th Edition Seminar (8 August 2026).',
    featuredInCarousel: true,
  },
  {
    id: 'mr-abdulhakeem-thanni',
    name: 'Mr. Abdulhakeem Thanni',
    initials: 'AT',
    category: 'patrons',
    categoryLabel: 'Patrons & Mentors',
    roleLabel: 'Patron & Mentor',
    designationPending: true,
    bioPending: true,
    shortBio:
      'Confirmed Patron and Mentor of Reformers Squad Initiative (RSI). Detailed biography and portrait are pending official confirmation.',
    contribution:
      'Provides mentorship, advisory guidance, and community encouragement for RSI youth leadership initiatives.',
    featuredInCarousel: true,
  },
  {
    id: 'gbadegeshin-muhammad',
    name: 'Gbadegeshin Muhammad',
    initials: 'GM',
    category: 'founders',
    categoryLabel: 'Founders & Pioneers',
    roleLabel: 'Founder & Pioneer (Designation pending confirmation)',
    designationPending: true,
    bioPending: true,
    shortBio:
      'Confirmed Founder and Pioneer of Reformers Squad Initiative (RSI). Individual designation, full biography, and portrait are awaiting confirmation.',
    contribution:
      'Co-pioneered RSI to nurture academic excellence and spiritual uprightness among young Muslim students.',
    featuredInCarousel: true,
  },
  {
    id: 'zayyad-olatunde',
    name: 'Zayyad Olatunde',
    initials: 'ZO',
    category: 'founders',
    categoryLabel: 'Founders & Pioneers',
    roleLabel: 'Founder & Pioneer (Designation pending confirmation)',
    designationPending: true,
    bioPending: true,
    shortBio:
      'Confirmed Founder and Pioneer of Reformers Squad Initiative (RSI). Individual designation, full biography, and portrait are awaiting confirmation.',
    contribution:
      'Contributed to establishing RSI and building its early youth development and tutorial foundation.',
    featuredInCarousel: true,
  },
  {
    id: 'olagunju-zulayqah',
    name: 'Olagunju Zulayqah',
    initials: 'OZ',
    category: 'founders',
    categoryLabel: 'Founders & Pioneers',
    roleLabel: 'Founder & Pioneer (Designation pending confirmation)',
    designationPending: true,
    bioPending: true,
    shortBio:
      'Confirmed Founder and Pioneer of Reformers Squad Initiative (RSI). Individual designation, full biography, and portrait are awaiting confirmation.',
    contribution:
      'Part of the founding team advancing RSI’s mission of academic excellence and moral leadership.',
    featuredInCarousel: true,
  },
  {
    id: 'alarape-muhammad',
    name: 'Alarape Muhammad',
    initials: 'AM',
    category: 'founders',
    categoryLabel: 'Founders & Pioneers',
    roleLabel: 'Founder & Pioneer (Designation pending confirmation)',
    designationPending: true,
    bioPending: true,
    shortBio:
      'Confirmed Founder and Pioneer of Reformers Squad Initiative (RSI). Individual designation, full biography, and portrait are awaiting confirmation.',
    contribution:
      'Helped lay the foundation for RSI’s community tutorials, seminars, and student mentorship.',
    featuredInCarousel: true,
  },
  {
    id: 'sulayman-taofeeq',
    name: 'Sulayman Taofeeq',
    initials: 'ST',
    category: 'founders',
    categoryLabel: 'Founders & Pioneers',
    roleLabel: 'Founder & Pioneer (Designation pending confirmation)',
    designationPending: true,
    bioPending: true,
    shortBio:
      'Confirmed Founder and Pioneer of Reformers Squad Initiative (RSI). Individual designation, full biography, and portrait are awaiting confirmation.',
    contribution:
      'Founding pioneer helping shape RSI’s commitment to dedicated Muslim youth leadership.',
    featuredInCarousel: true,
  },
];
