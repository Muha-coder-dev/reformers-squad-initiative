export type DeliveryFormat = 'Physical' | 'Virtual' | 'Physical & Virtual';

export interface Programme {
  slug: string;
  name: string;
  shortTitle: string;
  category: string;
  status: 'Ongoing Programme' | 'Annual Flagship' | 'Periodic Activity';
  format: DeliveryFormat;
  location: string;
  imageUrl: string;
  imagePosition?: string;
  imageFit?: 'cover' | 'contain';
  galleryFolder?: string;
  audience: string;
  summary: string;
  overview: string;
  objectives: string[];
  activities: string[];
  relatedEventSlugs: string[];
  outcomesNote: string;
  featuredOnHome: boolean;
}

export const PROGRAMMES: Programme[] = [
  {
    slug: 'rsi-jss3-tutorial',
    name: 'RSI JSS3 Tutorial & BECE Readiness',
    shortTitle: 'JSS3 & BECE',
    category: 'Academic Foundation',
    status: 'Ongoing Programme',
    format: 'Physical',
    location: 'Lagos, Nigeria',
    imageUrl: '/images/programmes/jss3-bece-tutorial.jpg',
    imagePosition: 'object-center',
    audience: 'JSS3 students preparing for BECE',
    summary:
      'Our founding programme, started on May 8, 2018 in Oshodi with about 20 students. We teach JSS3 students core subjects and prepare them practically for their BECE exams with confidence.',
    overview:
      'The JSS3 Tutorial is where RSI began in 2018. Every week, tutors walk JSS3 students through core subjects, past BECE questions, and steady study habits—while encouraging good character and confidence along the way.',
    objectives: [
      'Help JSS3 students understand core subjects clearly before senior secondary school.',
      'Give students practical BECE preparation through revision and timed practice.',
      'Build steady study habits, discipline, and positive friendships.',
    ],
    activities: [
      'Classroom lessons in core junior secondary subjects',
      'BECE past-question practice and exam tips',
      'Short mentorship talks on focus, honesty, and good character',
    ],
    relatedEventSlugs: ['rsi-8th-edition-jss3-tutorial-2026', 'inaugural-rsi-jss3-tutorial-2018'],
    outcomesNote:
      'Started with about 20 students in May 2018 and remains the backbone of our work in Oshodi, Lagos.',
    featuredOnHome: true,
  },
  {
    slug: 'annual-rsi-seminars',
    name: 'Annual RSI Seminars',
    shortTitle: 'Annual Seminars',
    category: 'Annual Flagship',
    status: 'Annual Flagship',
    format: 'Physical',
    location: 'Lagos, Nigeria',
    imageUrl: '/images/programmes/annual-seminars.jpg',
    imagePosition: 'object-center',
    audience: 'JSS3 outgoing students, youths, and parents',
    summary:
      'Our yearly physical seminar bringing students, parents, and guest speakers together to talk about academics, character, and life after secondary school. Now in its 8th edition as of 2026.',
    overview:
      'Once a year, we gather outgoing JSS3 students, parents, teachers, and invited professionals under one roof. Speakers share honest stories and practical advice about academics, faith, career choices, and growing up well.',
    objectives: [
      'Prepare students mentally for senior secondary school and the choices ahead.',
      'Introduce young people to relatable Muslim professionals and community leaders.',
      'Give parents and students a shared space to learn and ask real questions.',
    ],
    activities: [
      'Talks from guest speakers and educators',
      'Open Q&A sessions with students and parents',
      'Certificate and award presentations celebrating student effort',
    ],
    relatedEventSlugs: ['rsi-8th-edition-seminar-2026', 'rsi-annual-seminar-2025'],
    outcomesNote:
      'Reached its 8th edition on Saturday, 8 August 2026 at M-Solution, Ajao Estate, Lagos.',
    featuredOnHome: true,
  },
  {
    slug: 'waec-sensitisation-seminars',
    name: 'WAEC Sensitisation & Webinars',
    shortTitle: 'WAEC Webinars',
    category: 'Virtual Outreach',
    status: 'Ongoing Programme',
    format: 'Virtual',
    location: 'Online',
    imageUrl: '/images/programmes/waec-webinars.jpg',
    imageFit: 'contain',
    imagePosition: 'object-center',
    audience: 'Senior secondary school students (WAEC candidates)',
    summary:
      'Online exam prep sessions and webinars where educators walk senior secondary students through subject strategies, CBT tips, and how to stay calm and focused on exam day.',
    overview:
      'Our online sessions allow students outside Oshodi—and anywhere with a phone—to join experienced tutors before major exams. We focus on what actually helps on exam day: smart revision, subject strategies, CBT readiness, and calm preparation.',
    objectives: [
      'Share practical WAEC and exam strategies with students beyond Lagos.',
      'Familiarise candidates with Computer-Based Testing (CBT) and exam rules.',
      'Help students plan their revision time and manage exam nerves.',
    ],
    activities: [
      'Mathematics and English Language strategy talks',
      'CBT orientation and exam-day walkthroughs',
      'Live Q&A sessions with tutors and past high-performing students',
    ],
    relatedEventSlugs: ['waec-sensitisation-2-0', 'waec-sensitisation-1-0'],
    outcomesNote:
      'WAEC Sensitisation 2.0 recorded 134 registered participants and 70 live attendees.',
    featuredOnHome: true,
  },
  {
    slug: 'spiritual-upliftment',
    name: 'Spiritual Upliftment',
    shortTitle: 'Spiritual Upliftment',
    category: 'Faith & Character',
    status: 'Ongoing Programme',
    format: 'Physical & Virtual',
    location: 'Lagos & Online',
    imageUrl: '/images/programmes/spiritual-upliftment.jpg',
    imageFit: 'contain',
    imagePosition: 'object-[50%_60%]',
    audience: 'Secondary school students and youths',
    summary:
      'Dedicated sessions focused on faith, good character, and moral discipline. We help young Muslims stay grounded in their values while chasing academic and personal success.',
    overview:
      'Academic grades matter, but character carries a person further. Through reminders, reflections, and open conversations, we help young Muslims balance school, friendships, and daily life while holding firmly to their faith and values.',
    objectives: [
      'Encourage consistency in prayer, honesty, and respect for parents and elders.',
      'Give youths a welcoming place to ask honest questions about faith and daily pressures.',
      'Connect Islamic values with discipline, kindness, and academic effort.',
    ],
    activities: [
      'In-person and online reminders on faith and everyday character',
      'Small-group discussions on peer pressure and moral choices',
      'Ramadan and seasonal youth reflections',
    ],
    relatedEventSlugs: [],
    outcomesNote:
      'Woven into our tutorials, seminars, and online sessions so students grow in both knowledge and character.',
    featuredOnHome: true,
  },
  {
    slug: 'mentorship-and-career-guidance',
    name: 'Mentorship & Career Guidance',
    shortTitle: 'Mentorship & Career',
    category: 'Personal Growth',
    status: 'Ongoing Programme',
    format: 'Physical & Virtual',
    location: 'Lagos & Online',
    imageUrl: '/images/programmes/mentorship-career.jpg',
    imagePosition: 'object-center',
    audience: 'Secondary school students and young graduates',
    summary:
      'Honest, practical guidance from older students and professionals. We help young people make smart choices about their subjects, career paths, and personal growth.',
    overview:
      'Choosing between Science, Art, and Commercial classes—or figuring out what to study after secondary school—can feel overwhelming. We connect students with older graduates and working professionals who share clear, realistic advice.',
    objectives: [
      'Help students choose suitable subject combinations and career paths.',
      'Pair younger students with approachable mentors from university and industry.',
      'Support personal growth, time management, and confidence building.',
    ],
    activities: [
      'One-on-one and group conversations with professionals and undergraduates',
      'Subject-choice and tertiary admission guidance talks',
      'Ongoing check-ins through RSI mentors and alumni',
    ],
    relatedEventSlugs: ['rsi-8th-edition-seminar-2026'],
    outcomesNote:
      'Supported by RSI executives, alumni, patrons, and invited seminar speakers across engineering, health, finance, and education.',
    featuredOnHome: false,
  },
  {
    slug: 'educational-excursions-and-hangouts',
    name: 'Educational Excursions & Student Hangouts',
    shortTitle: 'Excursions & Hangouts',
    category: 'Exposure & Bonding',
    status: 'Periodic Activity',
    format: 'Physical',
    location: 'Lagos, Nigeria',
    imageUrl: '/images/programmes/excursions-hangouts.jpg',
    imagePosition: 'object-[50%_65%]',
    galleryFolder: 'Excursions-hangouts',
    audience: 'RSI students and youths',
    summary:
      'Guided trips and informal hangouts that take learning beyond textbooks, exposing students to new places while building lasting friendships.',
    overview:
      'Not every lesson happens in a classroom. Our excursions and student hangouts give young people a safe, enjoyable chance to explore new environments, talk freely with mentors, and build healthy friendships outside school walls.',
    objectives: [
      'Expose students to new learning spots and civic places across Lagos.',
      'Create relaxed, supervised spaces for games, conversation, and bonding.',
      'Strengthen the sense of community between students and RSI tutors.',
    ],
    activities: [
      'Guided visits and educational day trips',
      'Outdoor student hangouts, team games, and group discussions',
      'Informal mentorship moments with volunteers',
    ],
    relatedEventSlugs: [],
    outcomesNote:
      'Run periodically around major school breaks and after key tutorial cohorts.',
    featuredOnHome: false,
  },
];

export function getProgrammeBySlug(slug: string): Programme | undefined {
  return PROGRAMMES.find((p) => p.slug === slug);
}
