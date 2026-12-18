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
  // Current Executives & Co-Founders (with verified portraits & bios)
  {
    id: 'gbadegeshin-muhammed',
    name: 'Gbadegeshin Muhammed',
    initials: 'GM',
    category: 'leadership',
    secondaryCategories: ['founders'],
    categoryLabel: 'Co-Founder & Executive',
    roleLabel: 'Co-Founder & Academic Director',
    designationPending: false,
    bioPending: false,
    shortBio:
      'Gbadegeshin Muhammed is a nursing student passionate about academic excellence, leadership, and community development. He is a Co-Founder and the Academic Director of the Reformers Squad Initiative (RSI), as well as a former Ameer of MSSN FECOT/CONS. He is also the Founder of Lumen Academy, an initiative dedicated to promoting academic growth and empowering students to achieve their full potential.',
    photoUrl: '/images/people/gbadegeshin-muhammed.jpg',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/muhammed-gbadegeshin-52712a201',
      },
    ],
    featuredInCarousel: true,
  },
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
      'Mubaarakah Aremu is a Biochemistry student at the University of Ilorin, a fashion technician, and an academic tutor. She serves as the Vice-President of the Reformers Squad Initiative (RSI), where she contributes to programmes focused on mentoring, educating, and enlightening students on academic excellence, moral values, and religious uprightness. Beyond RSI, she also volunteers with organisations including the Sick Kids Hospital Foundation (SKHF), Dynamic Dream Builders Foundation (DDBF), and Flow Tribe Foundation.',
    photoUrl: '/images/people/mubaarakah-aremu.jpg',
    featuredInCarousel: true,
  },
  {
    id: 'muhammad-salisu-babatunde',
    name: 'Muhammad Salisu Babatunde',
    initials: 'MB',
    category: 'leadership',
    categoryLabel: 'Current Executives',
    roleLabel: 'Secretary',
    designationPending: false,
    bioPending: false,
    shortBio:
      "Muhammad Salisu Babatunde is an Electrical and Electronics Engineering student at the University of Ilorin with interests spanning technology, innovation, leadership, and community development. As Secretary of the Reformers Squad Initiative (RSI), he drives administrative coordination, documentation, communication, and programme execution in support of the organisation's mission. He has actively coordinated educational initiatives, including chairing the WAEC Sensitisation Seminar 2.0 themed 'The A1 Mindset: From Preparation to Distinction.' Passionate about leveraging technology and purposeful leadership, he is committed to building lasting systems that empower young people.",
    photoUrl: '/images/people/muhammad-salisu-babatunde.png',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/muhammad-salisu-b0a4422b4',
      },
    ],
    featuredInCarousel: true,
  },
  {
    id: 'ahmed-khalidah-o',
    name: 'Ahmed Khalidah O.',
    initials: 'AK',
    category: 'leadership',
    categoryLabel: 'Current Executives',
    roleLabel: 'Assistant Executive Secretary',
    designationPending: false,
    bioPending: false,
    shortBio:
      'Ahmed Khalidah O. is a nursing student at the College of Nursing Sciences, National Orthopaedic Hospital, Igbobi, Lagos, with a keen interest in healthcare, leadership, and community development. She serves as the Assistant Executive Secretary of the Reformers Squad Initiative (RSI), contributing to organisational coordination and youth-focused programmes. Her interests center on youth empowerment, social impact, and creating opportunities for learning and meaningful change.',
    photoUrl: '/images/people/ahmed-khalidah-o..jpg',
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
      'Aminat Bukola Oyerinde is an educator, sign language teacher, and entrepreneur. She holds an NCE in Biology/Special Education from the Federal College of Education (Special), Oyo, and is currently pursuing a degree in Special Education at Lagos State University (LASU). Passionate about education, inclusion, and personal development, she serves as the Welfare Director of the Reformers Squad Initiative (RSI), supporting the well-being of members through active participation and dedicated service. She works with Forward Learning Educational and Vocational Limited as a Sign Language Teacher across schools in Lagos and is the founder of Meenah Ventures, a lifestyle brand dealing in footwear, bedding, and related products.',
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
    shortBio:
      "Muhammed Abdulsalam serves as the Project Director of the Reformers Squad Initiative (RSI). He holds a Bachelor of Science degree in Petroleum and Gas Engineering from the University of Lagos and helps drive the planning and execution of the initiative's programmes.",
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
      "Opadijo Hudhayfah A is a 300-level student of Automobile Technology with a strong background in visual communication and branding. He serves as the Assistant Project Director and a member of the PR team at the Reformers Squad Initiative (RSI), leveraging his design expertise to shape the organisation's visual presence, promotional materials, and public outreach. Outside RSI, he serves as Lead Designer at KPMH and Senior Designer at Ko Normal Creative Agency, crafting impactful brand identities and creative strategies.",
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
      'Fatimah Sulaiman Oziti is a student nurse at the College of Nursing Science, National Orthopaedic Hospital, Igbobi, Lagos. She serves as the Treasurer of the Reformers Squad Initiative (RSI), where she also contributes through tutoring, mentoring, and supporting the development of JSS 3 and senior students. Passionate about giving back to society and promoting Islamic values, she is committed to nurturing responsible, knowledgeable, and well-rounded young individuals.',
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
      'Lateef A. Gbadamosi is a Mass Communication graduate with interests in Public Relations, Corporate Communications, and Design. Ambitious, curious, and passionate about personal growth and building genuine connections, he serves on the Media and Communications team of the Reformers Squad Initiative (RSI).',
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
    bioPending: false,
    shortBio:
      "Olagunju Sulihat Olajumoke is a Co-Founder of the Reformers Squad Initiative (RSI), a Biochemistry graduate of the University of Lagos (UNILAG), and the Founder of FoodyFingers. She helped establish RSI's vision of guiding young people toward academic excellence, leadership, and spiritual uprightness.",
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
      'Idris Abdul-Hafeez Akanji is an educator, aspiring data analyst, and project management enthusiast with a strong passion for learning, personal growth, and positive community impact. Within the Reformers Squad Initiative (RSI), he contributes extensively by teaching and mentoring students in Mathematics, encouraging them to believe in themselves, stay focused, and embrace future possibilities through knowledge and purposeful action.',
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
      "Rahmat Ayotunde Abdul-Salam is a Chemistry graduate of Olabisi Onabanjo University and a Brand Identity Designer passionate about creativity, youth development, and community impact. As a member of the Reformers Squad Initiative (RSI), she contributes her creative and design skills toward advancing the organisation's vision.",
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
      'Jimoh Amidat Omotola is a student of the College of Nursing and a dedicated member of the Reformers Squad Initiative (RSI). Passionate about uplifting students through support, encouragement, and positive influence, she remains committed to contributing to the growth of the initiative and the all-round development of fellow students.',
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
    shortBio:
      "Adeniyi Adeola Aisha is a graduate of Olabisi Onabanjo University and an active member of the Reformers Squad Initiative (RSI), where she serves on the programmes committee to support the planning and delivery of the organisation's youth initiatives.",
    photoUrl: '/images/people/adeniyi-adeola-aisha.jpg',
    featuredInCarousel: true,
  },

  // Remaining Founders & Pioneers (portraits & bios pending)
  {
    id: 'olatunde-zayyad',
    name: 'Olatunde Zayyad',
    initials: 'OZ',
    category: 'founders',
    secondaryCategories: ['leadership'],
    categoryLabel: 'Co-Founder & Executive',
    roleLabel: 'Co-Founder & President',
    designationPending: false,
    bioPending: true,
    shortBio: '',
    featuredInCarousel: true,
  },
  {
    id: 'sulayman-taofeeq',
    name: 'Sulayman Taofeeq',
    initials: 'ST',
    category: 'founders',
    categoryLabel: 'Founders & Pioneers',
    roleLabel: 'Pioneer (Designation pending confirmation)',
    designationPending: true,
    bioPending: true,
    shortBio: '',
    featuredInCarousel: true,
  },

  // Patrons & Mentors (Launch Priority — portraits & bios pending)
  {
    id: 'mr-hamzah-thanni',
    name: 'Mr. Hamzah Thanni',
    initials: 'HT',
    category: 'patrons',
    categoryLabel: 'Patrons & Mentors',
    roleLabel: 'Patron & Mentor',
    designationPending: false,
    bioPending: true,
    shortBio: '',
    contribution:
      'Served as Chairman of the Occasion at the RSI 8th Edition Seminar, 2026 (Saturday, 8 August 2026).',
    featuredInCarousel: true,
  },
  {
    id: 'engr-temim-yusuf',
    name: 'Engr. Temim Yusuf',
    initials: 'TY',
    category: 'patrons',
    categoryLabel: 'Patrons & Mentors',
    roleLabel: 'Patron & Mentor',
    designationPending: false,
    bioPending: true,
    shortBio: '',
    featuredInCarousel: true,
  },
  {
    id: 'engr-idris-akinremi',
    name: 'Engr. Idris Akinremi',
    initials: 'IA',
    category: 'patrons',
    categoryLabel: 'Patrons & Mentors',
    roleLabel: 'Patron & Mentor',
    designationPending: false,
    bioPending: true,
    shortBio: '',
    featuredInCarousel: true,
  },
  {
    id: 'ustadh-abdulhakeem-thanni',
    name: 'Ustadh AbdulHakeem Thanni',
    initials: 'AT',
    category: 'patrons',
    categoryLabel: 'Patrons & Mentors',
    roleLabel: 'Patron & Mentor',
    designationPending: false,
    bioPending: true,
    shortBio: '',
    featuredInCarousel: true,
  },
  {
    id: 'dr-dhikrah-akinremi',
    name: 'Dr. Dhikrah Akinremi',
    initials: 'DA',
    category: 'patrons',
    categoryLabel: 'Patrons & Mentors',
    roleLabel: 'Patron & Mentor',
    designationPending: false,
    bioPending: true,
    shortBio: '',
    featuredInCarousel: true,
  },
  {
    id: 'mrs-kudrah-ogunmuyiwa',
    name: 'Mrs. Kudrah Ogunmuyiwa (Ummu Yasir)',
    initials: 'KO',
    category: 'patrons',
    categoryLabel: 'Patrons & Mentors',
    roleLabel: 'Patron & Mentor',
    designationPending: false,
    bioPending: true,
    shortBio: '',
    featuredInCarousel: true,
  },
];
