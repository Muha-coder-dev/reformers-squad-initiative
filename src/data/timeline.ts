export interface TimelineMilestone {
  dateLabel: string;
  title: string;
  category: string;
  description: string;
  status: 'Verified Milestone' | 'Ongoing Development';
}

export const TIMELINE: TimelineMilestone[] = [
  {
    dateLabel: 'May 8, 2018',
    title: 'RSI Founded in Oshodi, Lagos',
    category: 'Founding & First Programme',
    description:
      'Reformers Squad Initiative began in Oshodi, Lagos in response to moral decadence and the need to revive academic excellence and spiritual development among Muslim youth. Its first programme, the RSI JSS3 Tutorial, started with approximately 20 students.',
    status: 'Verified Milestone',
  },
  {
    dateLabel: '2018 – Present',
    title: 'Growth Across Tutorials, Seminars & Mentorship',
    category: 'Programme Expansion',
    description:
      'Expanded from the initial JSS3 Tutorial to include BECE preparation, annual RSI seminars, educational excursions, student hangouts, mentorship, and youth leadership development—impacting over 200 students to date.',
    status: 'Verified Milestone',
  },
  {
    dateLabel: 'Virtual Era',
    title: 'WAEC Sensitisation 1.0 & 2.0 Beyond Oshodi',
    category: 'Virtual Outreach',
    description:
      'Launched virtual WAEC Sensitisation seminars to reach students beyond immediate physical boundaries. Edition 2.0 recorded 134 registrations and 70 live participants covering Mathematics, English, CBT orientation, and revision techniques.',
    status: 'Verified Milestone',
  },
  {
    dateLabel: '8 August 2026',
    title: 'RSI 8th Edition Seminar, 2026',
    category: 'Annual Flagship',
    description:
      'Hosted the RSI 8th Edition Seminar, 2026 at M-Solution, Ajao Estate, Lagos for JSS3 outgoing students, chaired by Mr. Hamzah Thanni with guest speakers from education, social care, and software engineering.',
    status: 'Verified Milestone',
  },
  {
    dateLabel: 'Looking Ahead',
    title: 'Growing Towards 1,000+ Students by 2030',
    category: 'Future Planning',
    description:
      'RSI leadership and archive volunteers are compiling historical records, flyers, and milestones as the organisation continues expanding its reach, working towards its 2030 Vision Target of 1,000+ students.',
    status: 'Ongoing Development',
  },
];
