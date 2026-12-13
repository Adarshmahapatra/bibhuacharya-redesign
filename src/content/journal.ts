export type JournalCategory = 'life' | 'wisdom' | 'travel' | 'discipline';

export interface JournalEntry {
  number: string;
  slug: string;
  category: JournalCategory;
  title: string;
  excerpt: string;
  readTime: string;
  dateLabel: string;
  isPlaceholder: boolean;
  body: string[];
}

export const JOURNAL_INTRO = 'Essays, reflections and conversations with life.';

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    number: '01',
    slug: 'essay-placeholder-01',
    category: 'wisdom',
    title: '[PLACEHOLDER: Essay Title 01]',
    excerpt:
      '[PLACEHOLDER: article excerpt — live journal index was not retrievable; supply essay summary here.]',
    readTime: '4 min read',
    dateLabel: '[PLACEHOLDER: Date]',
    isPlaceholder: true,
    body: [
      '[PLACEHOLDER: full essay body to be supplied by Bibhu Acharya.]',
    ],
  },
  {
    number: '02',
    slug: 'essay-placeholder-02',
    category: 'discipline',
    title: '[PLACEHOLDER: Essay Title 02]',
    excerpt:
      '[PLACEHOLDER: article excerpt — essays, reflections and conversations with life.]',
    readTime: '5 min read',
    dateLabel: '[PLACEHOLDER: Date]',
    isPlaceholder: true,
    body: [
      '[PLACEHOLDER: full essay body to be supplied by Bibhu Acharya.]',
    ],
  },
  {
    number: '03',
    slug: 'essay-placeholder-03',
    category: 'life',
    title: '[PLACEHOLDER: Essay Title 03]',
    excerpt:
      '[PLACEHOLDER: article excerpt — exploring the extraordinary within the ordinary.]',
    readTime: '3 min read',
    dateLabel: '[PLACEHOLDER: Date]',
    isPlaceholder: true,
    body: [
      '[PLACEHOLDER: full essay body to be supplied by Bibhu Acharya.]',
    ],
  },
];
