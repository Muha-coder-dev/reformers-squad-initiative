export interface ImpactMetric {
  value: string;
  numericTarget: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  verificationTag: string;
}

export const VERIFIED_METRICS: ImpactMetric[] = [
  {
    value: '200+',
    numericTarget: 200,
    suffix: '+',
    label: 'Students Impacted to Date',
    detail:
      'Reported cumulative student reach across RSI tutorials, sensitisation sessions, seminars, and mentorship activities since 2018.',
    verificationTag: 'Reported Impact',
  },
  {
    value: '134',
    numericTarget: 134,
    label: 'WAEC Sensitisation 2.0 Registrations',
    detail:
      'Students registered for RSI’s second virtual WAEC Sensitisation seminar across topics including Mathematics, English, CBT orientation, and time management.',
    verificationTag: 'Verified Event Record',
  },
  {
    value: '70',
    numericTarget: 70,
    label: 'Live Virtual Participants (WAEC 2.0)',
    detail:
      'Attendees who joined the live virtual WAEC Sensitisation 2.0 session in real time.',
    verificationTag: 'Verified Event Record',
  },
  {
    value: '~20',
    numericTarget: 20,
    prefix: '~',
    label: 'Inaugural JSS3 Tutorial Cohort',
    detail:
      'Approximate number of students who joined RSI’s very first tutorial programme in Oshodi, Lagos on 28 March 2018.',
    verificationTag: 'Founding Record',
  },
];

/**
 * Forward-looking milestone — NOT a ceiling. RSI's work is continuous and expanding.
 * Always present distinctly from achieved / verified figures.
 */
export const FUTURE_AMBITION = {
  targetValue: '1,000+',
  targetYear: '2030',
  achievedBaseline: 200,
  milestoneTotal: 1000,
  label: '2030 Vision: 1,000+ Students Reached',
  shortLabel: '2030 Vision Target',
  statusBadge: '2030 Vision Target — Not Yet Achieved',
  description:
    'Building on the 200+ students impacted so far, RSI is working towards reaching 1,000+ students by 2030 through expanded tutorials, virtual sensitisation programmes, and mentorship. This is a milestone on a continuous journey, not a final cap.',
} as const;

export const EVIDENCE_NOTE =
  'RSI distinguishes strictly between verified outcomes already achieved and future targets. Supporting attendance logs and historical programme records are currently being organised for transparent publication.';
