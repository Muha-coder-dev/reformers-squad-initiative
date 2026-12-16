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
  secondaryCategories?: PersonCategory[];
  categoryLabel: string;
  roleLabel: string;
  designationPending: boolean;
  bioPending: boolean;
  shortBio: string;
  contribution?: string;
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
    id: 'leadership',
    title: 'Current Executives',
    description:
      'Executive officers coordinating RSI programmes, projects, welfare, finance, and communications.',
  },
  {
    id: 'founders',
    title: 'Founders & Pioneers',
    description:
      'The founding pioneers behind Reformers Squad Initiative (RSI), established on May 8, 2018 in Oshodi, Lagos.',
  },
  {
    id: 'volunteers',
    title: 'Members & Volunteers',
    description:
      'Dedicated members, educators, and volunteers supporting RSI tutorials, outreach, and student mentorship.',
  },
];

export const PEOPLE: Person[] = [
  // Current Executives (with verified portraits & bios)
  {
    id: 'mubaarakah-aremu',
    name: 'Mubaarakah Aremu',
    initials: 'MA',
    category: 'leadership',
    categoryLabel: 'Current Executives',
    roleLabel: 'Vice-President',
    designationPending: false,
    bioPending: false,
    shortBio:
      'A Biochemistry student at the University of Ilorin\nA fashion technician, a tutor\nVolunteers for orgs like Sick Kids Hospital Foundation(SKHF), Dynamic Dream Builders(DDBF), and Flow Tribe Foundation, among others\nThrough RSI, contributes to programmes focused on mentoring, educating and enlightening students on academic excellence, moral values and religious values.',
    photoUrl: '/images/people/mubaarakah-aremu.jpg',
    featuredInCarousel: true,
  },
  {
    id: 'aminat-bukola-oyerinde',
    name: 'Aminat Bukola Oyerinde',
    initials: 'AO',
    category: 'leadership',
    categoryLabel: 'Current Executives',
    roleLabel: 'Welfare Director',
    designationPending: false,
    bioPending: false,
    shortBio:
      'Aminat Bukola Oyerinde is an educator, sign language teacher and entrepreneur. She holds an NCE in Biology/Special Education from the Federal College of Education (Special), Oyo, and is currently pursuing a degree in Special Education at Lagos State University (LASU). She is passionate about education, personal development, inclusion and community impact. As the Welfare Director of the Reformers Squad Initiative, she contributes to the welfare and well-being of members through her support, participation and commitment, both physically and through other means. She believes in collective growth, service and making meaningful contributions towards positive change.\n\nShe currently works with Forward Learning Educational and Vocational Limited as a Sign Language Teacher, teaching sign language across various schools in Lagos. She is also the founder of Meenah Ventures, a business dealing in sneakers, footwear, bedding and other lifestyle products.',
    photoUrl: '/images/people/aminat-bukola-oyerinde.jpg',
    featuredInCarousel: true,
  },
  {
    id: 'muhammed-abdulsalam',
    name: 'Muhammed Abdulsalam',
    initials: 'MA',
    category: 'leadership',
    categoryLabel: 'Current Executives',
    roleLabel: 'Project Director',
    designationPending: false,
    bioPending: false,
    shortBio: 'Bachelor of Science, Petroleum and Gas Engineering, University of Lagos',
    photoUrl: '/images/people/muhammed-abdulsalam.jpg',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/muhammedabdulsalam?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      },
    ],
    featuredInCarousel: true,
  },
  {
    id: 'opadijo-hudhayfah-a',
    name: 'Opadijo Hudhayfah A',
    initials: 'OH',
    category: 'leadership',
    categoryLabel: 'Current Executives',
    roleLabel: 'Asst. Project Director',
    designationPending: false,
    bioPending: false,
    shortBio:
      'I am a 300-level student of Automobile Technology with a strong professional background in visual communication and branding. Currently, I serve as the Lead Designer at KPMH and a Senior Designer at Ko Normal Creative Agency, where I craft impactful brand identities and creative strategies. As a member of the RSI PR team, I leverage my design expertise to shape the organization’s visual presence, create engaging promotional materials, and elevate our public outreach.',
    photoUrl: '/images/people/opadijo-hudhayfah-a.jpg',
    featuredInCarousel: true,
  },
  {
    id: 'fatimah-sulaiman-oziti',
    name: 'Fatimah Sulaiman Oziti',
    initials: 'FO',
    category: 'leadership',
    categoryLabel: 'Current Executives',
    roleLabel: 'Treasurer',
    designationPending: false,
    bioPending: false,
    shortBio:
      "Fatimah Sulaiman Oziti is a student nurse at the College of Nursing Science, National Orthopaedic Hospital Igbobi, Lagos. She serves as the Treasurer of Reformers Squad Initiative (RSI), where she contributes to the initiative's activities through tutoring, mentoring and supporting the development of JSS 3 students and beyond classes. She is passionate about giving back to society, promoting Islamic values, and helping young students grow academically, morally and socially. Her commitment is driven by a desire to nurture responsible, knowledgeable and well-rounded young individuals.",
    photoUrl: '/images/people/fatimah-sulaiman-oziti.jpg',
    featuredInCarousel: true,
  },
  {
    id: 'lateef-a-gbadamosi',
    name: 'Lateef A. Gbadamosi',
    initials: 'LG',
    category: 'leadership',
    categoryLabel: 'Current Executives',
    roleLabel: 'Media and Communications',
    designationPending: false,
    bioPending: false,
    shortBio:
      'A Mass Communication graduate with interests in Public Relations, Corporate Communications, and Design.\n\nAmbitious, curious, and passionate about learning, personal growth, and building genuine connections.',
    photoUrl: '/images/people/lateef-a-gbadamosi.jpg',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/lateef-gbadamosi-b4b8561b4?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
      },
    ],
    featuredInCarousel: true,
  },

  // Founders & Pioneers (with portrait)
  {
    id: 'olagunju-sulihat-olajumoke',
    name: 'Olagunju Sulihat Olajumoke',
    initials: 'OS',
    category: 'founders',
    categoryLabel: 'Founders & Pioneers',
    roleLabel: 'Co-Founder',
    designationPending: false,
    bioPending: true,
    shortBio: '',
    photoUrl: '/images/people/olagunju-sulihat-olajumoke.jpg',
    featuredInCarousel: true,
  },

  // Members & Volunteers (with verified portraits & bios)
  {
    id: 'idris-abdul-hafeez-akanji',
    name: 'Idris Abdul-Hafeez Akanji',
    initials: 'IA',
    category: 'volunteers',
    categoryLabel: 'Members & Volunteers',
    roleLabel: 'Member',
    designationPending: false,
    bioPending: false,
    shortBio:
      'I am an educator, aspiring data analyst, and project management enthusiast with a passion for learning, personal growth, and making a positive impact. My contribution to Reformers has been profound, as I contribute effortlessly through teaching and educating students in Mathematics while encouraging them to believe in themselves, stay focused, and embrace the possibilities ahead. I am committed to empowering others through knowledge, guidance, and meaningful action.',
    photoUrl: '/images/people/idris-abdul-hafeez-akanji.jpg',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/abdul-hafeez-idris-2a9479305',
      },
    ],
    featuredInCarousel: true,
  },
  {
    id: 'rahmat-ayotunde-abdul-salam',
    name: 'Rahmat Ayotunde Abdul-Salam',
    initials: 'RA',
    category: 'volunteers',
    categoryLabel: 'Members & Volunteers',
    roleLabel: 'Member',
    designationPending: false,
    bioPending: false,
    shortBio:
      "Rahmat Ayotunde Abdul-Salam is a Chemistry graduate of Olabisi Onabanjo University and a Brand Identity Designer passionate about creativity, youth development, and community impact. She is a member of the Reformers Squad Initiative, where she contributes her creative skills towards advancing the organisation's vision.",
    photoUrl: '/images/people/rahmat-ayotunde-abdul-salam.jpg',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/rahmat-abdul-salam-60474a250',
      },
    ],
    featuredInCarousel: true,
  },
  {
    id: 'jimoh-amidat-omotola',
    name: 'Jimoh Amidat Omotola',
    initials: 'JA',
    category: 'volunteers',
    categoryLabel: 'Members & Volunteers',
    roleLabel: 'Member',
    designationPending: false,
    bioPending: false,
    shortBio:
      'Jimoh Amidat Omotola is a student of the College of Nursing and a dedicated member of the Reformers Squad Initiative (RSI). I am passionate about impacting and uplifting students through support, encouragement, and positive influence. As a member of RSI, I remain committed to contributing to the growth of the initiative and to the development of fellow students.',
    photoUrl: '/images/people/jimoh-amidat-omotola.jpg',
    featuredInCarousel: true,
  },
  {
    id: 'adeniyi-adeola-aisha',
    name: 'Adeniyi Adeola Aisha',
    initials: 'AA',
    category: 'volunteers',
    categoryLabel: 'Members & Volunteers',
    roleLabel: 'Member',
    designationPending: false,
    bioPending: false,
    shortBio: 'A graduate of Olabisi Onabanjo University.\nServes as a member in committee for  programs.',
    photoUrl: '/images/people/adeniyi-adeola-aisha.jpg',
    featuredInCarousel: true,
  },

  // Patrons & Mentors (Launch Priority — portraits & bios pending)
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

  // Remaining Founders & Pioneers (portraits & bios pending)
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
