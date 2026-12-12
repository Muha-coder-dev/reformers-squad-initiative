export type StoryVoice =
  | 'Student / Beneficiary'
  | 'Parent'
  | 'Tutor / Volunteer'
  | 'Speaker / Facilitator'
  | 'Patron / Mentor';

export interface Story {
  id: string;
  authorName: string;
  voice: StoryVoice;
  programmeOrEvent: string;
  quote: string;
  consentVerified: boolean;
}

export const STORY_CATEGORIES: { voice: StoryVoice; summary: string }[] = [
  {
    voice: 'Student / Beneficiary',
    summary:
      'Reflections from JSS3, BECE, and WAEC participants on academic confidence, mentorship, and growth.',
  },
  {
    voice: 'Parent',
    summary:
      'Perspectives from parents and guardians observing discipline, study habits, and character development.',
  },
  {
    voice: 'Tutor / Volunteer',
    summary:
      'Experiences from dedicated educators and youth mentors serving inside RSI classrooms and virtual rooms.',
  },
  {
    voice: 'Speaker / Facilitator',
    summary:
      'Insights shared by guest professionals, founders, and facilitators from RSI seminars and workshops.',
  },
  {
    voice: 'Patron / Mentor',
    summary:
      'Guidance and reflections from RSI’s patrons and mentors supporting long-term youth leadership.',
  },
];

/**
 * Intentionally empty at V1 launch until written, consent-verified
 * testimonials (especially parental consent for minors) are approved.
 */
export const PUBLISHED_STORIES: Story[] = [];
