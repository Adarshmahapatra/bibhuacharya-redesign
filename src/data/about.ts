export interface TimelineStop {
  era: string;
  place: string;
  title: string;
  detail: string;
}

export const TIMELINE_STOPS: TimelineStop[] = [
  {
    era: '01',
    place: 'Cuttack & Keonjhar, Odisha, India',
    title: 'Roots & Early Years',
    detail: 'Born in Cuttack, Odisha, and raised in Keonjhar.',
  },
  {
    era: '02',
    place: 'Cochin University of Science and Technology',
    title: 'B.E. in Naval Architecture & Shipbuilding',
    detail: 'Trained in the discipline of hulls, stability, and open water.',
  },
  {
    era: '03',
    place: 'Indian Navy',
    title: 'Service at Sea',
    detail: 'Served in the Indian Navy before stepping into global shipbuilding.',
  },
  {
    era: '04',
    place: 'South Korea · China · Japan',
    title: '20+ Years in Maritime Engineering & Shipyards',
    detail:
      'M.S. in Naval Architecture and Ocean Engineering from Chosun University (South Korea), followed by over two decades across shipyards in South Korea, China, and Japan, and assignments spanning Asia, the Middle East, Europe, and the US.',
  },
  {
    era: '05',
    place: 'California, US',
    title: 'Second Master’s in Management Information Systems',
    detail: 'Expanded from physical vessels into systems of information and human decision.',
  },
  {
    era: '06',
    place: 'The Second Horizon',
    title: 'Author, Thinker & Lifelong Learner',
    detail:
      'From engineering ships to engineering words — exploring life, wisdom, human potential, and the extraordinary within the ordinary.',
  },
];

export const CREDENTIALS = [
  'B.E. Naval Architecture & Shipbuilding (CUSAT)',
  'M.S. Naval Architecture & Ocean Engineering (Chosun University)',
  'M.S. Management Information Systems (California, US)',
  'Indian Navy Service',
  '20+ Years Maritime Engineering & Project Management',
];

export const LANGUAGES = ['Odia', 'Hindi', 'English', 'Korean', 'Conversational Chinese'];

export const INFLUENCES = [
  'The Alchemist',
  'Think and Grow Rich',
  'The Secret',
  'The Power of Your Subconscious Mind',
  'As a Man Thinketh',
];

export const BIOS = {
  50: 'Bibhu Acharya is a former naval architect turned author. After serving in the Indian Navy and spending over twenty years building ships across South Korea, China, and Japan, he now writes on human potential and wisdom. His debut book, 1600 Mega Joules, releases 17 December 2026.',
  100: 'Born in Cuttack and raised in Keonjhar, Odisha, Bibhu Acharya served in the Indian Navy and spent more than twenty years in naval architecture, shipbuilding, and project management across South Korea, China, Japan, Asia, the Middle East, Europe, and the US. He holds a B.E. from Cochin University of Science and Technology, an M.S. from Chosun University in South Korea, and a second master’s in Management Information Systems from California. Embracing a lifelong student mindset, he writes on wisdom, discipline, and human potential. His debut book, 1600 Mega Joules: Awaken the Hidden Sun Within, releases 17 December 2026.',
  200: 'Bibhu “Bibs” Acharya is an author, thinker, and lifelong learner whose writing explores life, wisdom, human potential, and the extraordinary within the ordinary. Born in Cuttack, Odisha, India, and raised in Keonjhar, he earned his B.E. in Naval Architecture and Shipbuilding from Cochin University of Science and Technology before serving in the Indian Navy. He later completed an M.S. in Naval Architecture and Ocean Engineering at Chosun University in South Korea and a second master’s degree in Management Information Systems in California. Across more than twenty years in maritime engineering and project management, he worked in shipyards across South Korea, China, and Japan and undertook assignments across Asia, the Middle East, Europe, and the United States—picking up Odia, Hindi, English, Korean, and conversational Chinese along the way. Shaped by classics such as The Alchemist, Think and Grow Rich, As a Man Thinketh, and The Power of Your Subconscious Mind, he writes from spiritual independence and the conviction that humanity is the highest expression of religion. His debut book, 1600 Mega Joules: Awaken the Hidden Sun Within, is scheduled for release on 17 December 2026.',
} as const;
