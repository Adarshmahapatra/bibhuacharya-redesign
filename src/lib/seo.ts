import { SITE } from '../data/site';
import type { BookItem } from '../content/books';
import type { JournalEntry } from '../content/journal';
import type { AwakeningPoem } from '../content/poems';

export function buildPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.owner,
    alternateName: SITE.nickname,
    url: 'https://bibhuacharya.com',
    email: `mailto:${SITE.email}`,
    jobTitle: 'Author',
    description: SITE.mission,
    birthPlace: {
      '@type': 'Place',
      name: 'Cuttack, Odisha, India',
    },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Cochin University of Science and Technology' },
      { '@type': 'CollegeOrUniversity', name: 'Chosun University' },
    ],
    knowsLanguage: ['Odia', 'Hindi', 'English', 'Korean', 'Chinese'],
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.owner,
    url: 'https://bibhuacharya.com',
    description: SITE.mission,
    author: {
      '@type': 'Person',
      name: SITE.owner,
    },
  };
}

export function buildBookSchema(book: BookItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: book.title,
    alternativeHeadline: book.subtitle,
    author: {
      '@type': 'Person',
      name: SITE.owner,
    },
    description: book.summary,
    datePublished: book.releaseDateIso ? book.releaseDateIso.slice(0, 10) : undefined,
    url: `https://bibhuacharya.com/books/${book.slug}`,
  };
}

export function buildArticleSchema(entry: JournalEntry) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: entry.title,
    description: entry.excerpt,
    articleSection: entry.category,
    author: {
      '@type': 'Person',
      name: SITE.owner,
    },
    publisher: {
      '@type': 'Person',
      name: SITE.owner,
    },
    mainEntityOfPage: `https://bibhuacharya.com/journal/${entry.slug}`,
  };
}

export function buildPoetryCollectionSchema(poems: AwakeningPoem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Poems of the Ten Awakenings',
    description: 'Words to return to, one quiet moment at a time.',
    author: {
      '@type': 'Person',
      name: SITE.owner,
    },
    mainEntity: {
      '@type': 'ItemList',
      name: 'PoetryCollection — The Ten Awakenings',
      numberOfItems: poems.length,
      itemListElement: poems.map((poem) => ({
        '@type': 'ListItem',
        position: poem.index,
        item: {
          '@type': 'CreativeWork',
          additionalType: 'https://schema.org/Poem',
          name: poem.title,
          about: poem.theme,
          url: `https://bibhuacharya.com/poems?awakening=${poem.slug}`,
        },
      })),
    },
  };
}
