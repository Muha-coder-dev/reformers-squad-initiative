export interface NavItem {
  label: string;
  href: string;
  isCta?: boolean;
}

export interface SocialLink {
  name: 'Facebook' | 'LinkedIn' | 'Instagram';
  href: string;
  handle: string;
}

export const SITE = {
  publicName: 'Reformers Squad Initiative',
  shortName: 'RSI',
  legalName: 'Formal Code Initiative',
  tagline: 'Shaping Minds. Building Leaders.',
  foundedDate: '28 March 2018',
  locationDisplay: 'Lagos, Nigeria',
  rootsNote: 'Roots in Oshodi, Lagos',
  registrationStatus: 'Registration in progress',
  registrationDisclosure:
    'Reformers Squad Initiative (Legal Name: Formal Code Initiative) — Formal registration is currently in progress.',
  mission:
    'To redirect the mindset and mentality of youngsters in our society towards academic excellence and spiritual uprightness.',
  vision:
    'To see dedicated Muslim Youths take the role of leadership in every facet of life, thereby serving as role models to younger generations to come.',
  shortIntro:
    'Founded in Oshodi, Lagos on 28 March 2018, Reformers Squad Initiative (RSI) equips young students through academic tutorials, examination sensitisation, mentorship, and leadership development.',
  contact: {
    phoneDisplay: '+234 812 782 2799',
    phoneHref: 'tel:+2348127822799',
    whatsappHref: 'https://wa.me/2348127822799',
    email: 'thereformerssquadinitiative@gmail.com',
    emailHref: 'mailto:thereformerssquadinitiative@gmail.com',
  },
  socials: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61557529500182',
      handle: 'Reformers Squad Initiative',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/reformerssquadinitiatives/',
      handle: 'reformerssquadinitiatives',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/reformerssquadinitiative?igsh=MXJ3MjVod3l2OWJ4dw==',
      handle: '@reformerssquadinitiative',
    },
  ] satisfies SocialLink[],
  /**
   * Optional static form backend endpoint (e.g. Formspree / Web3Forms).
   * Leave empty in V1 to use the built-in Email / WhatsApp / Copy confirmation flow.
   */
  formEndpoint: '',
  partnershipsNote:
    'RSI currently has no formal institutional partners listed. We welcome collaboration enquiries from schools, educators, and community organisations.',
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About RSI', href: '/about/' },
    { label: 'Programmes', href: '/programmes/' },
    { label: 'Impact', href: '/impact/' },
    { label: 'Events', href: '/events/' },
    { label: 'Stories', href: '/stories/' },
    { label: 'Our People', href: '/our-people/' },
    { label: 'Gallery', href: '/gallery/' },
    { label: 'Get Involved', href: '/get-involved/', isCta: true },
    { label: 'Contact', href: '/contact/' },
  ] satisfies NavItem[],
} as const;
