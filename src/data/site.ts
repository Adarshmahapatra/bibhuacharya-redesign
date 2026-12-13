export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  owner: 'Bibhu Acharya',
  nickname: 'Bibhu "Bibs" Acharya',
  roleLine: 'AUTHOR · THINKER · LIFELONG LEARNER',
  tagline: 'A traveller still walking the path.',
  mission:
    'Exploring life, wisdom, human potential and the extraordinary within the ordinary.',
  mottoPrimary: 'Illuminating Minds. Awakening Souls. Elevating Consciousness.',
  mottoSecondary: 'One Consciousness at a Time.',
  parentOrg: 'A literary branch of Āchārya Prapañca',
  email: 'author@bibhuacharya.com',
  copyright: '© 2026 Bibhu Acharya. All rights reserved.',
  previewNotice: 'Preview build — not the live site',
  newsletter: {
    name: 'The Lighthouse',
    promise: 'One letter a month. No noise.',
    unsubscribe: 'Unsubscribe in one click, any time.',
    heroCta: 'Reserve my place under the sun',
  },
  notFound: {
    heading: 'Even the sea has uncharted waters.',
  },
  featuredBook: {
    title: '1600 Mega Joules',
    subtitle: 'Awaken the Hidden Sun Within',
    releaseDateIso: '2026-12-17T00:00:00Z',
    countdownHeading: 'The sun rises on 17 December 2026.',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Books', href: '/books' },
  { label: 'Journal', href: '/journal' },
  { label: 'Poems', href: '/poems' },
  { label: 'Studio', href: '/studio' },
];
