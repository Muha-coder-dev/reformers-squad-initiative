export type DeliveryFormat = 'Physical' | 'Virtual' | 'Hybrid';

export interface Programme {
  slug: string;
  name: string;
  shortTitle: string;
  category: string;
  status: 'Ongoing Programme' | 'Annual Flagship' | 'Periodic Activity';
  format: DeliveryFormat;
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
    name: 'RSI JSS3 Tutorial',
    shortTitle: 'JSS3 Tutorial',
    category: 'Academic Foundation',
    status: 'Ongoing Programme',
    format: 'Physical',
    audience: 'Junior Secondary School 3 (JSS3) students',
    summary:
      'RSI’s founding academic programme, launched on 28 March 2018 in Oshodi, Lagos with approximately 20 students to build strong academic and moral foundations.',
    overview:
      'The RSI JSS3 Tutorial is where Reformers Squad Initiative began. Designed to address declining academic focus and support holistic youth growth, it brings students together for structured academic coaching paired with character and spiritual encouragement.',
    objectives: [
      'Strengthen core academic understanding for JSS3 students preparing to transition to senior secondary school.',
      'Instill discipline, confidence, and study consistency in young learners.',
      'Foster spiritual uprightness and positive peer community within Oshodi and surrounding areas.',
    ],
    activities: [
      'Guided subject tutorials led by committed tutors and mentors',
      'Study habit coaching and continuous assessment practice',
      'Character and value-based student discussions',
    ],
    relatedEventSlugs: ['inaugural-rsi-jss3-tutorial-2018'],
    outcomesNote:
      'Started with approximately 20 students in March 2018 and anchored RSI’s ongoing community growth. Detailed cohort records are being compiled.',
    featuredOnHome: true,
  },
  {
    slug: 'bece-preparation',
    name: 'BECE Preparation',
    shortTitle: 'BECE Preparation',
    category: 'Examination Readiness',
    status: 'Ongoing Programme',
    format: 'Physical',
    audience: 'JSS3 candidates preparing for the Basic Education Certificate Examination (BECE)',
    summary:
      'Focused academic readiness and examination orientation helping JSS3 students approach BECE with clarity, preparation, and confidence.',
    overview:
      'Transitioning through BECE is a critical milestone for junior secondary students. RSI’s BECE Preparation activities complement classroom tutorials with practical exam readiness, revision guidance, and confidence building.',
    objectives: [
      'Equip JSS3 candidates with practical exam strategies and revision structure.',
      'Reduce examination anxiety through guided practice and mentorship.',
      'Encourage integrity and diligence in academic assessments.',
    ],
    activities: [
      'Targeted BECE subject revision sessions',
      'Past-question walkthroughs and time-management practice',
      'Pre-examination orientation and encouragement',
    ],
    relatedEventSlugs: ['rsi-8th-edition-seminar-2026'],
    outcomesNote:
      'Integrated alongside RSI’s JSS3 tutorials and annual seminar engagements. Formal outcome archives are being documented.',
    featuredOnHome: true,
  },
  {
    slug: 'waec-sensitisation-seminars',
    name: 'WAEC Sensitisation Seminars',
    shortTitle: 'WAEC Sensitisation',
    category: 'Virtual Examination Outreach',
    status: 'Ongoing Programme',
    format: 'Virtual',
    audience: 'Senior secondary school students preparing for WAEC examinations',
    summary:
      'Virtual sensitisation series equipping WAEC candidates across communities with subject strategies, CBT orientation, and exam-day confidence.',
    overview:
      'Through its virtual WAEC Sensitisation series (including editions 1.0 and 2.0), RSI expands beyond Oshodi to reach senior secondary students online with practical, actionable examination preparation.',
    objectives: [
      'Provide accessible, high-impact WAEC preparation strategies regardless of student location.',
      'Orient students on Computer-Based Testing (CBT) workflows and exam expectations.',
      'Build examination confidence, time management, and effective revision habits.',
    ],
    activities: [
      'Mathematics and English Language strategy sessions',
      'CBT orientation and digital exam readiness',
      'Time management, revision techniques, and examination confidence talks',
    ],
    relatedEventSlugs: ['waec-sensitisation-2-0', 'waec-sensitisation-1-0'],
    outcomesNote:
      'WAEC Sensitisation 2.0 recorded 134 registered participants and 70 live participants.',
    featuredOnHome: true,
  },
  {
    slug: 'annual-rsi-seminars',
    name: 'Annual RSI Seminars',
    shortTitle: 'Annual Seminars',
    category: 'Flagship Gatherings',
    status: 'Annual Flagship',
    format: 'Physical',
    audience: 'JSS3 outgoing students, youths, parents, and community guests',
    summary:
      'Signature annual gatherings bringing together speakers, mentors, and students—now in its 8th Edition in 2026—to inspire excellence and leadership.',
    overview:
      'RSI’s Annual Seminars create a welcoming forum where outgoing junior secondary students and young people hear directly from accomplished professionals, educators, and community leaders.',
    objectives: [
      'Broaden students’ horizons as they transition into new academic stages.',
      'Connect young learners with credible Muslim professionals and role models.',
      'Reinforce RSI’s core dual commitment to academic excellence and spiritual uprightness.',
    ],
    activities: [
      'Key speaker sessions and real-world career insights',
      'Mentorship dialogues and interactive Q&A with facilitators',
      'Community engagement with parents, patrons, and educators',
    ],
    relatedEventSlugs: ['rsi-8th-edition-seminar-2026'],
    outcomesNote:
      'The 8th Edition Seminar took place on Saturday, 8 August 2026 in Ajao Estate, Lagos. Earlier seminar archives are being collated.',
    featuredOnHome: true,
  },
  {
    slug: 'educational-excursions-and-hangouts',
    name: 'Educational Excursions & Student Hangouts',
    shortTitle: 'Excursions & Hangouts',
    category: 'Experiential Learning',
    status: 'Periodic Activity',
    format: 'Physical',
    audience: 'RSI students and youth participants',
    summary:
      'Guided educational outings and wholesome student hangouts designed to inspire curiosity, teamwork, and healthy peer bonding outside the classroom.',
    overview:
      'Learning thrives beyond textbooks. RSI organises educational excursions and structured student hangouts that broaden students’ exposure while nurturing friendships grounded in shared values.',
    objectives: [
      'Expose students to inspiring educational, civic, and cultural environments.',
      'Build camaraderie, social confidence, and teamwork in a supervised setting.',
      'Reinforce positive youth community culture.',
    ],
    activities: [
      'Supervised educational site visits and learning tours',
      'Structured student hangouts, team games, and reflective discussions',
      'Peer mentoring moments led by RSI volunteers',
    ],
    relatedEventSlugs: [],
    outcomesNote:
      'Specific excursion locations, dates, and photo archives are being compiled in the RSI media archive.',
    featuredOnHome: false,
  },
  {
    slug: 'mentorship-and-career-guidance',
    name: 'Mentorship & Career Guidance',
    shortTitle: 'Mentorship & Career',
    category: 'Guidance & Advisory',
    status: 'Ongoing Programme',
    format: 'Hybrid',
    audience: 'Junior and senior secondary students and emerging young leaders',
    summary:
      'Structured guidance connecting young students with mentors and professionals to help them navigate academic pathways and future careers.',
    overview:
      'Many capable young people lack clear guidance when choosing subject combinations, career tracks, or next academic steps. RSI bridges this gap through purposeful mentorship across physical and virtual touchpoints.',
    objectives: [
      'Help students make informed academic and career decisions early.',
      'Connect youth with ethical, accomplished role models across diverse fields.',
      'Support personal growth alongside academic achievement.',
    ],
    activities: [
      'Career insight dialogues with invited professionals',
      'Academic pathway orientation for transitioning students',
      'Ongoing mentor check-ins and guidance sessions',
    ],
    relatedEventSlugs: ['rsi-8th-edition-seminar-2026'],
    outcomesNote:
      'Supported by RSI’s patrons, mentors, and guest speakers. Formal mentorship tracking records are being organised.',
    featuredOnHome: false,
  },
  {
    slug: 'youth-leadership-and-development',
    name: 'Youth Leadership & Development',
    shortTitle: 'Youth Leadership',
    category: 'Leadership & Character',
    status: 'Ongoing Programme',
    format: 'Hybrid',
    audience: 'Dedicated Muslim youths and student participants',
    summary:
      'Cultivating responsibility, character, service, and leadership readiness so young people become positive role models for younger generations.',
    overview:
      'Aligned directly with RSI’s vision, this pillar focuses on shaping minds and building leaders who carry integrity, excellence, and service into every facet of society.',
    objectives: [
      'Develop communication, teamwork, and civic responsibility among youths.',
      'Encourage spiritual uprightness as an anchor for ethical leadership.',
      'Prepare older participants to mentor and inspire younger cohorts.',
    ],
    activities: [
      'Leadership reflections and character development workshops',
      'Community service and peer-support opportunities',
      'Youth participation in organising seminars and tutorials',
    ],
    relatedEventSlugs: [],
    outcomesNote:
      'Core to RSI’s 2018–2026 mission; programme documentation and alumni leadership stories are currently being collected.',
    featuredOnHome: false,
  },
];

export function getProgrammeBySlug(slug: string): Programme | undefined {
  return PROGRAMMES.find((p) => p.slug === slug);
}
