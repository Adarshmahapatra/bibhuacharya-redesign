import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve('public/og');

const escapeXml = (str) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const cards = [
  {
    file: 'home.png',
    eyebrow: 'BIBHU ACHARYA · AUTHOR · THINKER',
    title: 'A traveller still walking the path.',
    subtitle: 'Exploring life, wisdom, human potential — and 1600 Mega Joules.',
  },
  {
    file: 'about.png',
    eyebrow: 'THE TWO HORIZONS',
    title: 'Twenty years engineering ships. Now engineering words.',
    subtitle: 'Indian Navy · Global shipyards · Author of 1600 Mega Joules.',
  },
  {
    file: 'books.png',
    eyebrow: 'THE WORKSHOP · BOOKS',
    title: '1600 Mega Joules',
    subtitle: 'Awaken the Hidden Sun Within · Release scheduled 17 December 2026.',
  },
  {
    file: 'book-1600-mega-joules.png',
    eyebrow: 'DEBUT BOOK · 17 DECEMBER 2026',
    title: '1600 Mega Joules',
    subtitle: 'Awaken the Hidden Sun Within — by Bibhu Acharya.',
  },
  {
    file: 'book-the-man-who-doubted-the-horizon.png',
    eyebrow: 'FORTHCOMING',
    title: 'The Man Who Doubted the Horizon',
    subtitle: 'How Knowing Becomes Wisdom — by Bibhu Acharya.',
  },
  {
    file: 'journal.png',
    eyebrow: 'REFLECTIONS · JOURNAL',
    title: 'Essays &amp; Reflections',
    subtitle: 'Essays, reflections and conversations with life.',
  },
  {
    file: 'poems.png',
    eyebrow: 'POEMS OF THE TEN AWAKENINGS',
    title: 'Words to return to, one quiet moment at a time.',
    subtitle: 'Awareness · Thought · Discipline · Focus · Purpose · Transcendence.',
  },
  {
    file: 'studio.png',
    eyebrow: 'STUDIO · MEDIA &amp; CONTACT',
    title: 'Words for your platform.',
    subtitle: 'Press kit, author bios, and correspondence — author@bibhuacharya.com.',
  },
];

function wrapLines(text, maxChars = 34) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

function buildSvg({ eyebrow, title, subtitle }) {
  const cleanTitle = title.replace(/&amp;/g, '&');
  const cleanSubtitle = subtitle.replace(/&amp;/g, '&');
  const titleLines = wrapLines(cleanTitle, 28);
  const titleStartY = titleLines.length > 1 ? 268 : 300;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0A0F14"/>
      <stop offset="65%" stop-color="#101A24"/>
      <stop offset="100%" stop-color="#152B37"/>
    </linearGradient>
    <radialGradient id="sunGlow" cx="940" cy="340" r="290" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFE49C" stop-opacity="0.72"/>
      <stop offset="32%" stop-color="#C9A84C" stop-opacity="0.34"/>
      <stop offset="70%" stop-color="#2C5364" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#0A0F14" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="aboveSea">
      <rect x="0" y="0" width="1200" height="430"/>
    </clipPath>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#sunGlow)"/>

  <!-- Astronomical compass rings -->
  <circle cx="940" cy="400" r="185" fill="none" stroke="#C9A84C" stroke-opacity="0.24" stroke-dasharray="4 8"/>
  <circle cx="940" cy="400" r="255" fill="none" stroke="#2C5364" stroke-opacity="0.45"/>

  <!-- Sun emerging over sea horizon -->
  <g clip-path="url(#aboveSea)">
    <circle cx="940" cy="420" r="110" fill="#C9A84C" fill-opacity="0.88"/>
  </g>
  <rect x="0" y="430" width="1200" height="200" fill="#0B161E" fill-opacity="0.82"/>
  <line x1="72" y1="430" x2="1128" y2="430" stroke="#C9A84C" stroke-opacity="0.5" stroke-width="1.5"/>

  <!-- Editorial Card Border -->
  <rect x="36" y="36" width="1128" height="558" rx="12" fill="none" stroke="#C9A84C" stroke-opacity="0.22"/>

  <!-- Eyebrow -->
  <text x="84" y="138" fill="#D9C58A" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="600" letter-spacing="4">${eyebrow}</text>

  <!-- Title -->
  ${titleLines
    .map(
      (line, idx) =>
        `<text x="84" y="${titleStartY + idx * 66}" fill="#E9E2D0" font-family="Georgia, Times New Roman, serif" font-size="56" font-weight="400">${escapeXml(line)}</text>`
    )
    .join('\n  ')}

  <!-- Subtitle -->
  <text x="84" y="502" fill="#B8C2CC" font-family="Segoe UI, Arial, sans-serif" font-size="23">${escapeXml(cleanSubtitle)}</text>

  <!-- Domain Footer -->
  <text x="84" y="556" fill="#C9A84C" font-family="Georgia, Times New Roman, serif" font-size="22">bibhuacharya.com</text>
</svg>`;
}

await fs.mkdir(OUT_DIR, { recursive: true });
for (const card of cards) {
  const svg = buildSvg(card);
  const outPath = path.join(OUT_DIR, card.file);
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outPath);
  console.log(`Generated ${outPath}`);
}
