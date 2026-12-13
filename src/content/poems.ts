export interface AwakeningPoem {
  index: number;
  slug: string;
  theme: string;
  title: string;
  isPlaceholderTitle: boolean;
  excerpt: string;
  lines: string[];
  readTime: string;
}

export const POEMS_PAGE_COPY = 'Words to return to, one quiet moment at a time.';

export const AWAKENING_POEMS: AwakeningPoem[] = [
  {
    index: 1,
    slug: 'awareness',
    theme: 'Awareness',
    title: 'The Light That Notices',
    isPlaceholderTitle: false,
    excerpt: '[PLACEHOLDER: opening lines for "The Light That Notices" to be supplied by the author.]',
    lines: [
      '[PLACEHOLDER: full poem text for "The Light That Notices" to be supplied by the author.]',
    ],
    readTime: '2 min read',
  },
  {
    index: 2,
    slug: 'thought',
    theme: 'Thought',
    title: '[PLACEHOLDER: Poem Title — Thought]',
    isPlaceholderTitle: true,
    excerpt: '[PLACEHOLDER: poem excerpt on Thought to be supplied by the author.]',
    lines: ['[PLACEHOLDER: full poem text for Thought to be supplied by the author.]'],
    readTime: '2 min read',
  },
  {
    index: 3,
    slug: 'discipline',
    theme: 'Discipline',
    title: '[PLACEHOLDER: Poem Title — Discipline]',
    isPlaceholderTitle: true,
    excerpt: '[PLACEHOLDER: poem excerpt on Discipline to be supplied by the author.]',
    lines: ['[PLACEHOLDER: full poem text for Discipline to be supplied by the author.]'],
    readTime: '2 min read',
  },
  {
    index: 4,
    slug: 'health',
    theme: 'Health',
    title: '[PLACEHOLDER: Poem Title — Health]',
    isPlaceholderTitle: true,
    excerpt: '[PLACEHOLDER: poem excerpt on Health to be supplied by the author.]',
    lines: ['[PLACEHOLDER: full poem text for Health to be supplied by the author.]'],
    readTime: '2 min read',
  },
  {
    index: 5,
    slug: 'focus',
    theme: 'Focus',
    title: '[PLACEHOLDER: Poem Title — Focus]',
    isPlaceholderTitle: true,
    excerpt: '[PLACEHOLDER: poem excerpt on Focus to be supplied by the author.]',
    lines: ['[PLACEHOLDER: full poem text for Focus to be supplied by the author.]'],
    readTime: '2 min read',
  },
  {
    index: 6,
    slug: 'pain',
    theme: 'Pain',
    title: 'After The Fire',
    isPlaceholderTitle: false,
    excerpt: '[PLACEHOLDER: opening lines for "After The Fire" to be supplied by the author.]',
    lines: ['[PLACEHOLDER: full poem text for "After The Fire" to be supplied by the author.]'],
    readTime: '2 min read',
  },
  {
    index: 7,
    slug: 'love',
    theme: 'Love',
    title: '[PLACEHOLDER: Poem Title — Love]',
    isPlaceholderTitle: true,
    excerpt: '[PLACEHOLDER: poem excerpt on Love to be supplied by the author.]',
    lines: ['[PLACEHOLDER: full poem text for Love to be supplied by the author.]'],
    readTime: '2 min read',
  },
  {
    index: 8,
    slug: 'purpose',
    theme: 'Purpose',
    title: 'The Direction Of A Life',
    isPlaceholderTitle: false,
    excerpt:
      '[PLACEHOLDER: opening lines for "The Direction Of A Life" to be supplied by the author.]',
    lines: [
      '[PLACEHOLDER: full poem text for "The Direction Of A Life" to be supplied by the author.]',
    ],
    readTime: '2 min read',
  },
  {
    index: 9,
    slug: 'faith',
    theme: 'Faith',
    title: '[PLACEHOLDER: Poem Title — Faith]',
    isPlaceholderTitle: true,
    excerpt: '[PLACEHOLDER: poem excerpt on Faith to be supplied by the author.]',
    lines: ['[PLACEHOLDER: full poem text for Faith to be supplied by the author.]'],
    readTime: '2 min read',
  },
  {
    index: 10,
    slug: 'transcendence',
    theme: 'Transcendence',
    title: '[PLACEHOLDER: Poem Title — Transcendence]',
    isPlaceholderTitle: true,
    excerpt: '[PLACEHOLDER: poem excerpt on Transcendence to be supplied by the author.]',
    lines: ['[PLACEHOLDER: full poem text for Transcendence to be supplied by the author.]'],
    readTime: '2 min read',
  },
];

export const FEATURED_POEMS: AwakeningPoem[] = AWAKENING_POEMS.filter(
  (poem) => !poem.isPlaceholderTitle
);
