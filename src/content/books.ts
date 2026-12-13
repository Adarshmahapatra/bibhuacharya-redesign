export interface BookItem {
  slug: string;
  title: string;
  subtitle?: string;
  genre?: string;
  status: string;
  releaseDateIso?: string;
  featured: boolean;
  summary: string;
  coverPlaceholderNote: string;
  retailerPlaceholderNote: string;
}

export const BOOKS: BookItem[] = [
  {
    slug: '1600-mega-joules',
    title: '1600 Mega Joules',
    subtitle: 'Awaken the Hidden Sun Within',
    status: 'Release scheduled 17 December 2026',
    releaseDateIso: '2026-12-17T00:00:00Z',
    featured: true,
    summary:
      'Debut book exploring dormant human potential, inner discipline, and the light hidden beneath self-imposed limits.',
    coverPlaceholderNote: '[PLACEHOLDER: cover image]',
    retailerPlaceholderNote: '[PLACEHOLDER: Amazon / retailer links on launch]',
  },
  {
    slug: 'the-man-who-doubted-the-horizon',
    title: 'The Man Who Doubted the Horizon',
    subtitle: 'How Knowing Becomes Wisdom',
    status: 'Forthcoming',
    featured: true,
    summary:
      'A reflective exploration of how information matures into lived understanding.',
    coverPlaceholderNote: '[PLACEHOLDER: cover image]',
    retailerPlaceholderNote: '[PLACEHOLDER: retailer links forthcoming]',
  },
  {
    slug: 'the-day-beyond-you',
    title: 'The Day Beyond You',
    genre: 'Literary fiction',
    status: 'In development',
    featured: false,
    summary: '[PLACEHOLDER: one-line hook for literary fiction]',
    coverPlaceholderNote: '[PLACEHOLDER: cover image]',
    retailerPlaceholderNote: '[PLACEHOLDER: retailer links forthcoming]',
  },
  {
    slug: 'boo-if-you-insist',
    title: 'Boo, If You Insist',
    genre: 'Humorous fiction',
    status: 'In development',
    featured: false,
    summary: '[PLACEHOLDER: one-line hook for humorous fiction]',
    coverPlaceholderNote: '[PLACEHOLDER: cover image]',
    retailerPlaceholderNote: '[PLACEHOLDER: retailer links forthcoming]',
  },
  {
    slug: 'the-schism-of-truth',
    title: 'The Schism of Truth',
    subtitle: 'How Different Minds Turn One Reality into Many Stories',
    status: 'In development',
    featured: false,
    summary: '[PLACEHOLDER: one-line hook for The Schism of Truth]',
    coverPlaceholderNote: '[PLACEHOLDER: cover image]',
    retailerPlaceholderNote: '[PLACEHOLDER: retailer links forthcoming]',
  },
];
