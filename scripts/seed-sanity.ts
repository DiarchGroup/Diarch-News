// One-shot seed script: populates Sanity with sections, sub-sections, topics, authors, and articles.
// Run from my-app/: npm run seed
// Requires SANITY_WRITE_TOKEN in .env.local (Editor role token from sanity.io dashboard).


import * as dotenv from 'dotenv';
import * as path from 'path';


dotenv.config({ path: path.resolve(__dirname, '../.env.local') });


import { createClient } from 'next-sanity';


const token = process.env.SANITY_WRITE_TOKEN;
if (!token) {
  console.error('Missing SANITY_WRITE_TOKEN in .env.local');
  process.exit(1);
}


const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'xd9pnipe',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
});


function slugify(str: string): string {
  return str
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}


function makeKey(): string {
  return Math.random().toString(36).slice(2, 10);
}


function textBlock(text: string) {
  return {
    _type: 'block',
    _key: makeKey(),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: makeKey(), text, marks: [] }],
  };
}


// ── Sections ──────────────────────────────────────────────────────


const SECTIONS = [
  { id: 'seed-section-india',         name: 'India',         hindiName: 'भारत',      color: '#E3120B', order: 1 },
  { id: 'seed-section-world',         name: 'World',         hindiName: 'विश्व',     color: '#1565C0', order: 2 },
  { id: 'seed-section-business',      name: 'Business',      hindiName: 'व्यापार',   color: '#2E7D32', order: 3 },
  { id: 'seed-section-technology',    name: 'Technology',    hindiName: 'तकनीक',     color: '#6A1B9A', order: 4 },
  { id: 'seed-section-entertainment', name: 'Entertainment', hindiName: 'मनोरंजन',  color: '#E65100', order: 5 },
  { id: 'seed-section-sports',        name: 'Sports',        hindiName: 'खेल',       color: '#00838F', order: 6 },
  { id: 'seed-section-education',     name: 'Education',     hindiName: 'शिक्षा',    color: '#4527A0', order: 7 },
  { id: 'seed-section-science',       name: 'Science',       hindiName: 'विज्ञान',   color: '#00695C', order: 8 },
  { id: 'seed-section-lifestyle',     name: 'Lifestyle',     hindiName: 'जीवनशैली', color: '#AD1457', order: 9 },
  { id: 'seed-section-opinion',       name: 'Opinion',       hindiName: 'विचार',     color: '#4E342E', order: 10 },
  { id: 'seed-section-videos',        name: 'Videos',        hindiName: 'वीडियो',    color: '#C62828', order: 11 },
  { id: 'seed-section-city',          name: 'City',          hindiName: 'शहर',       color: '#37474F', order: 12 },
  { id: 'seed-section-patna',         name: 'Patna',         hindiName: 'पटना',      color: '#FF6F00', order: 13 },
  { id: 'seed-section-lucknow',       name: 'Lucknow',       hindiName: 'लखनऊ',      color: '#00796B', order: 14 },
  { id: 'seed-section-jaipur',        name: 'Jaipur',        hindiName: 'जयपुर',     color: '#C62828', order: 15 },
];


// ── Sub-sections ──────────────────────────────────────────────────


const SUBSECTIONS = [
  // India
  { id: 'seed-sub-politics',      name: 'Politics',       hindiName: 'राजनीति',        section: 'seed-section-india',         order: 1 },
  { id: 'seed-sub-crime-justice', name: 'Crime & Justice',hindiName: 'अपराध',          section: 'seed-section-india',         order: 2 },
  { id: 'seed-sub-india-edu',     name: 'Education',      hindiName: 'शिक्षा',         section: 'seed-section-india',         order: 3 },
  { id: 'seed-sub-health',        name: 'Health',         hindiName: 'स्वास्थ्य',      section: 'seed-section-india',         order: 4 },
  { id: 'seed-sub-infra',         name: 'Infrastructure', hindiName: 'बुनियादी ढांचा', section: 'seed-section-india',         order: 5 },
  { id: 'seed-sub-elections',     name: 'Elections 2026', hindiName: 'चुनाव 2026',     section: 'seed-section-india',         order: 6 },
  // World
  { id: 'seed-sub-africa',        name: 'Africa',         hindiName: 'अफ्रीका',        section: 'seed-section-world',         order: 1 },
  { id: 'seed-sub-americas',      name: 'Americas',       hindiName: 'अमेरिका',        section: 'seed-section-world',         order: 2 },
  { id: 'seed-sub-asia',          name: 'Asia',           hindiName: 'एशिया',          section: 'seed-section-world',         order: 3 },
  { id: 'seed-sub-europe',        name: 'Europe',         hindiName: 'यूरोप',          section: 'seed-section-world',         order: 4 },
  { id: 'seed-sub-middle-east',   name: 'Middle East',    hindiName: 'मध्य पूर्व',     section: 'seed-section-world',         order: 5 },
  { id: 'seed-sub-uk',            name: 'United Kingdom', hindiName: 'यूके',            section: 'seed-section-world',         order: 6 },
  // Business
  { id: 'seed-sub-markets',       name: 'Markets',        hindiName: 'बाज़ार',          section: 'seed-section-business',      order: 1 },
  { id: 'seed-sub-biz-tech',      name: 'Tech',           hindiName: 'टेक',            section: 'seed-section-business',      order: 2 },
  { id: 'seed-sub-media',         name: 'Media',          hindiName: 'मीडिया',         section: 'seed-section-business',      order: 3 },
  { id: 'seed-sub-calculators',   name: 'Calculators',    hindiName: 'कैलकुलेटर',      section: 'seed-section-business',      order: 4 },
  { id: 'seed-sub-startups',      name: 'Startups',       hindiName: 'स्टार्टअप',      section: 'seed-section-business',      order: 5 },
  // Tech
  { id: 'seed-sub-gadgets',       name: 'Gadgets',        hindiName: 'गैजेट्स',        section: 'seed-section-technology',    order: 1 },
  { id: 'seed-sub-ai-innovation', name: 'AI & Innovation',hindiName: 'AI और इनोवेशन', section: 'seed-section-technology',    order: 2 },
  { id: 'seed-sub-cybersecurity', name: 'Cybersecurity',  hindiName: 'साइबर सुरक्षा', section: 'seed-section-technology',    order: 3 },
  { id: 'seed-sub-tech-startups', name: 'Startups',       hindiName: 'स्टार्टअप',      section: 'seed-section-technology',    order: 4 },
  { id: 'seed-sub-tech-reviews',  name: 'Reviews',        hindiName: 'समीक्षाएं',      section: 'seed-section-technology',    order: 5 },
  // Entertainment
  { id: 'seed-sub-bollywood',     name: 'Bollywood',      hindiName: 'बॉलीवुड',        section: 'seed-section-entertainment', order: 1 },
  { id: 'seed-sub-hollywood',     name: 'Hollywood',      hindiName: 'हॉलीवुड',        section: 'seed-section-entertainment', order: 2 },
  { id: 'seed-sub-music',         name: 'Music',          hindiName: 'संगीत',          section: 'seed-section-entertainment', order: 3 },
  { id: 'seed-sub-ent-reviews',   name: 'Reviews',        hindiName: 'समीक्षाएं',      section: 'seed-section-entertainment', order: 4 },
  { id: 'seed-sub-television',    name: 'Television',     hindiName: 'टेलीविजन',       section: 'seed-section-entertainment', order: 5 },
  // Sports
  { id: 'seed-sub-cricket',       name: 'Cricket',        hindiName: 'क्रिकेट',        section: 'seed-section-sports',        order: 1 },
  { id: 'seed-sub-football',      name: 'Football',       hindiName: 'फुटबॉल',         section: 'seed-section-sports',        order: 2 },
  { id: 'seed-sub-tennis',        name: 'Tennis',         hindiName: 'टेनिस',          section: 'seed-section-sports',        order: 3 },
  { id: 'seed-sub-olympics',      name: 'Olympics',       hindiName: 'ओलंपिक',         section: 'seed-section-sports',        order: 4 },
  { id: 'seed-sub-esports',       name: 'Esports',        hindiName: 'ई-स्पोर्ट्स',   section: 'seed-section-sports',        order: 5 },
  // Lifestyle
  { id: 'seed-sub-travel',        name: 'Travel',         hindiName: 'यात्रा',         section: 'seed-section-lifestyle',     order: 1 },
  { id: 'seed-sub-fitness',       name: 'Fitness',        hindiName: 'फिटनेस',         section: 'seed-section-lifestyle',     order: 2 },
  { id: 'seed-sub-food',          name: 'Food',           hindiName: 'खाना',           section: 'seed-section-lifestyle',     order: 3 },
  { id: 'seed-sub-fashion',       name: 'Fashion',        hindiName: 'फैशन',           section: 'seed-section-lifestyle',     order: 4 },
  { id: 'seed-sub-relationships', name: 'Relationships',  hindiName: 'रिश्ते',         section: 'seed-section-lifestyle',     order: 5 },
  // City — Patna
  { id: 'seed-sub-patna-crime',      name: 'Crime',      hindiName: 'अपराध',    section: 'seed-section-patna',   order: 1 },
  { id: 'seed-sub-patna-politics',   name: 'Politics',   hindiName: 'राजनीति',  section: 'seed-section-patna',   order: 2 },
  { id: 'seed-sub-patna-healthcare', name: 'Healthcare', hindiName: 'स्वास्थ्य', section: 'seed-section-patna',   order: 3 },
  // City — Lucknow
  { id: 'seed-sub-lucknow-crime',    name: 'Crime',      hindiName: 'अपराध',    section: 'seed-section-lucknow', order: 1 },
  { id: 'seed-sub-lucknow-politics', name: 'Politics',   hindiName: 'राजनीति',  section: 'seed-section-lucknow', order: 2 },
  { id: 'seed-sub-lucknow-health',   name: 'Health',     hindiName: 'स्वास्थ्य', section: 'seed-section-lucknow', order: 3 },
  // City — Jaipur
  { id: 'seed-sub-jaipur-crime',     name: 'Crime',      hindiName: 'अपराध',    section: 'seed-section-jaipur',  order: 1 },
  { id: 'seed-sub-jaipur-politics',  name: 'Politics',   hindiName: 'राजनीति',  section: 'seed-section-jaipur',  order: 2 },
];


// ── Topics ────────────────────────────────────────────────────────


const TOPICS = [
  { id: 'seed-topic-union-budget-2026', name: 'Union Budget 2026', isTrending: true },
  { id: 'seed-topic-ipl-2026',          name: 'IPL 2026',          isTrending: true },
  { id: 'seed-topic-ai-revolution',     name: 'AI Revolution',     isTrending: true },
  { id: 'seed-topic-climate-change',    name: 'Climate Change',    isTrending: false },
  { id: 'seed-topic-startup-india',     name: 'Startup India',     isTrending: true },
  { id: 'seed-topic-space-missions',    name: 'Space Missions',    isTrending: false },
  { id: 'seed-topic-elections-2026',    name: 'Elections 2026',    isTrending: true },
  { id: 'seed-topic-digital-india',     name: 'Digital India',     isTrending: true },
  { id: 'seed-topic-education-policy',  name: 'Education Policy',  isTrending: false },
  { id: 'seed-topic-bollywood',         name: 'Bollywood',         isTrending: true },
];


// ── Authors ───────────────────────────────────────────────────────


const AUTHORS = [
  { id: 'seed-author-priya-sharma',  name: 'Priya Sharma',  role: 'Senior Correspondent',   bio: 'Senior political correspondent covering national affairs.' },
  { id: 'seed-author-rahul-verma',   name: 'Rahul Verma',   role: 'Technology Editor',       bio: 'Technology editor with a focus on startups and AI.' },
  { id: 'seed-author-ananya-desai',  name: 'Ananya Desai',  role: 'Sports Correspondent',    bio: 'Sports journalist covering cricket, football, and the Olympics.' },
  { id: 'seed-author-vikram-mehta',  name: 'Vikram Mehta',  role: 'Business Analyst',        bio: 'Business analyst tracking markets and economic policy.' },
  { id: 'seed-author-kavitha-nair',  name: 'Kavitha Nair',  role: 'Entertainment Editor',    bio: 'Entertainment journalist covering Bollywood and digital media.' },
];


// ── Articles ──────────────────────────────────────────────────────


function hoursAgo(n: number): string {
  return new Date(Date.now() - n * 3600_000).toISOString();
}


function ref(id: string) {
  return { _type: 'reference' as const, _ref: id };
}


const ARTICLES = [
  // ── HERO / LEAD ──
  {
    id: 'seed-article-1',
    title: "India Marks First Anniversary of Pahalgam Terror Attack; PM Modi Vows 'We Will Never Bow to Terror'",
    excerpt: "Prime Minister Narendra Modi paid solemn tribute on April 22 to the 26 victims of the Pakistan-backed Pahalgam massacre, reaffirming India's resolve as Defence Minister Rajnath Singh declared Operation Sindoor 'is still on.'",
    section: 'seed-section-india',
    author: 'seed-author-priya-sharma',
    topics: ['seed-topic-elections-2026'],
    isFeatured: true, isBreaking: true, hoursAgo: 1, readingTime: 7,
  },
  {
    id: 'seed-article-2',
    title: "Sarvam AI Nears $350 Million Funding at $1.5 Billion Valuation to Lead India's Sovereign AI Mission",
    excerpt: "Bengaluru-based Sarvam AI is set to close a landmark funding round, making it India's most valuable AI startup as it builds multilingual LLMs supporting all 22 scheduled Indian languages.",
    section: 'seed-section-business',
    author: 'seed-author-vikram-mehta',
    topics: ['seed-topic-ai-revolution', 'seed-topic-startup-india'],
    isFeatured: true, isBreaking: false, hoursAgo: 2, readingTime: 5,
  },
  {
    id: 'seed-article-3',
    title: 'West Bengal Election 2026: Phase 2 Voting Begins Across 142 Constituencies; BJP and TMC in High-Stakes Battle',
    excerpt: "The Election Commission deploys central forces booth-wise with 160 motorcycle patrol units as BJP claims 110+ seats from Phase 1 and Mamata Banerjee faces her toughest contest yet on her Bhabanipur turf.",
    section: 'seed-section-india',
    author: 'seed-author-priya-sharma',
    topics: ['seed-topic-elections-2026'],
    isFeatured: true, isBreaking: false, hoursAgo: 3, readingTime: 6,
  },

  // ── INDIA ──
  {
    id: 'seed-article-4',
    title: "Operation Sindoor: One Year On — How India's Precision Strikes on 9 Terror Camps Reshaped Counter-Terror Doctrine",
    excerpt: "India's decisive military response to the Pahalgam attack — targeting nine terror camps in Pakistan and PoJK — has fundamentally altered the country's approach to cross-border terrorism and bilateral deterrence.",
    section: 'seed-section-india',
    author: 'seed-author-priya-sharma',
    topics: ['seed-topic-elections-2026'],
    isFeatured: false, isBreaking: false, hoursAgo: 4, readingTime: 5,
  },
  {
    id: 'seed-article-5',
    title: 'MeitY Enforces 3-Hour Deepfake Takedown Rule; Platforms Risk Losing Safe Harbour Protections',
    excerpt: "India's Ministry of Electronics has fully enforced IT Rule amendments requiring platforms to remove flagged AI-generated synthetic content within three hours — one of the world's strictest digital safety regulations.",
    section: 'seed-section-india',
    author: 'seed-author-priya-sharma',
    topics: ['seed-topic-digital-india'],
    isFeatured: false, isBreaking: false, hoursAgo: 5, readingTime: 4,
  },
  {
    id: 'seed-article-6',
    title: 'Monsoon 2026: IMD Predicts Above-Normal Rainfall; Farmers Hopeful After Two Consecutive Deficit Years',
    excerpt: "The India Meteorological Department's long-range forecast brings relief to the agricultural sector as India anticipates a robust southwest monsoon season.",
    section: 'seed-section-india',
    author: 'seed-author-priya-sharma',
    topics: [],
    isFeatured: false, isBreaking: false, hoursAgo: 6, readingTime: 3,
  },

  // ── TECHNOLOGY ──
  {
    id: 'seed-article-7',
    title: "Neysa Becomes India's Second AI Unicorn of 2026 with $1.2 Billion Blackstone-Led Financing Round",
    excerpt: "The sovereign AI compute infrastructure startup secures a landmark round to deploy over 20,000 GPUs for Indian enterprises, cementing the country's position as a serious player in global AI infrastructure.",
    section: 'seed-section-technology',
    author: 'seed-author-rahul-verma',
    topics: ['seed-topic-ai-revolution', 'seed-topic-startup-india'],
    isFeatured: false, isBreaking: false, hoursAgo: 3, readingTime: 6,
  },
  {
    id: 'seed-article-8',
    title: "Krutrim-2: Bhavish Aggarwal's 12B-Parameter AI Model Targets 25,000 Developers with Full-Stack Cloud Platform",
    excerpt: "Ola founder Bhavish Aggarwal's AI venture expands its Krutrim-2 model and cloud platform with custom AI silicon, gaining rapid developer adoption across India's enterprise market.",
    section: 'seed-section-technology',
    author: 'seed-author-rahul-verma',
    topics: ['seed-topic-ai-revolution', 'seed-topic-startup-india'],
    isFeatured: false, isBreaking: false, hoursAgo: 7, readingTime: 5,
  },
  {
    id: 'seed-article-9',
    title: "Trump's 50% Tariffs on Indian Exports Accelerate Tech Sector's Make-in-India Manufacturing Push",
    excerpt: "U.S. tariff pressure is driving Indian technology companies to fast-track domestic manufacturing and diversify supply chains, with semiconductor and electronics firms leading the strategic pivot.",
    section: 'seed-section-technology',
    author: 'seed-author-rahul-verma',
    topics: ['seed-topic-startup-india', 'seed-topic-digital-india'],
    isFeatured: false, isBreaking: false, hoursAgo: 8, readingTime: 4,
  },
  {
    id: 'seed-article-10',
    title: "India's Active Tech Job Openings Fall 8% in April as IT Firms Pivot to AI-Led Efficiency",
    excerpt: "Staffing data reveals major IT companies are replacing hiring cycles with AI-agent deployments, triggering a broad shift toward re-skilling over headcount expansion.",
    section: 'seed-section-technology',
    author: 'seed-author-rahul-verma',
    topics: ['seed-topic-ai-revolution'],
    isFeatured: false, isBreaking: false, hoursAgo: 10, readingTime: 5,
  },

  // ── ENTERTAINMENT ──
  {
    id: 'seed-article-11',
    title: "Bhooth Bangla Opens to Packed Houses: Akshay Kumar and Tabu's Horror-Comedy Sets April Box Office Record",
    excerpt: "Priyadarshan's supernatural comedy earns ₹65 crore in its opening weekend, signaling a strong comeback for family-audience blockbusters at Indian multiplexes.",
    section: 'seed-section-entertainment',
    author: 'seed-author-kavitha-nair',
    topics: ['seed-topic-bollywood'],
    isFeatured: false, isBreaking: false, hoursAgo: 4, readingTime: 3,
  },
  {
    id: 'seed-article-12',
    title: "Awarapan 2 Earns Critical Acclaim as Emraan Hashmi's Dark Comeback Wows Audiences",
    excerpt: "The long-awaited sequel to the 2007 cult classic opens to strong reviews, with Emraan Hashmi and Disha Patani praised for their intense performances in the gritty action drama.",
    section: 'seed-section-entertainment',
    author: 'seed-author-kavitha-nair',
    topics: ['seed-topic-bollywood'],
    isFeatured: false, isBreaking: false, hoursAgo: 12, readingTime: 4,
  },
  {
    id: 'seed-article-13',
    title: 'Netflix India Announces 15 Regional Language Originals for 2026, Doubling Kannada and Bengali Slate',
    excerpt: "The streaming giant commits to deepening its South and East India content pipeline, with original shows across five regional languages set to debut across 2026.",
    section: 'seed-section-entertainment',
    author: 'seed-author-kavitha-nair',
    topics: ['seed-topic-bollywood'],
    isFeatured: false, isBreaking: false, hoursAgo: 14, readingTime: 5,
  },

  // ── SPORTS ──
  {
    id: 'seed-article-14',
    title: "IPL 2026: Rajasthan Royals End Punjab Kings' Unbeaten Run with Stunning 223-Run Chase at Mullanpur",
    excerpt: "The Royals' clinical batting performance at the Maharaja Yadavindra Singh Stadium denied Punjab Kings the top spot as they remain on 13 points atop the IPL 2026 standings.",
    section: 'seed-section-sports',
    author: 'seed-author-ananya-desai',
    topics: ['seed-topic-ipl-2026'],
    isFeatured: false, isBreaking: false, hoursAgo: 2, readingTime: 6,
  },
  {
    id: 'seed-article-15',
    title: 'Vaibhav Sooryavanshi Sets IPL 2026 Record with Explosive 43-Run Cameo Against Punjab Kings',
    excerpt: "The teenage prodigy continues to dazzle in the tournament, breaking multiple records with his blistering strike-rate innings as Punjab's bowlers struggled to contain him.",
    section: 'seed-section-sports',
    author: 'seed-author-ananya-desai',
    topics: ['seed-topic-ipl-2026'],
    isFeatured: false, isBreaking: false, hoursAgo: 8, readingTime: 4,
  },
  {
    id: 'seed-article-16',
    title: 'India Sports Ministry Allocates ₹800 Crore for 2028 Los Angeles Olympics Preparation',
    excerpt: "The government's landmark funding targets podium finishes across 10 disciplines, with para-athletics and track events receiving priority allocation under a revamped TOPS scheme.",
    section: 'seed-section-sports',
    author: 'seed-author-ananya-desai',
    topics: [],
    isFeatured: false, isBreaking: false, hoursAgo: 16, readingTime: 4,
  },

  // ── BUSINESS ──
  {
    id: 'seed-article-17',
    title: 'RBI Holds Repo Rate Steady at 5.25%; Projects FY27 GDP Growth at 6.9% Amid West Asia Tensions',
    excerpt: "The MPC unanimously paused rate changes in its April meeting, with Governor Sanjay Malhotra flagging risks from the Iran-US conflict, rupee volatility, and sustained U.S. tariff headwinds.",
    section: 'seed-section-business',
    author: 'seed-author-vikram-mehta',
    topics: ['seed-topic-union-budget-2026'],
    isFeatured: false, isBreaking: false, hoursAgo: 5, readingTime: 5,
  },
  {
    id: 'seed-article-18',
    title: 'Budget 2026-27: FM Nirmala Sitharaman Prioritises Infrastructure and Domestic Manufacturing to Counter Trump Tariffs',
    excerpt: "India's Union Budget boosts capital expenditure and offers incentives to Make-in-India champions as the government braces for the economic impact of 50% U.S. duties on Indian exports.",
    section: 'seed-section-business',
    author: 'seed-author-vikram-mehta',
    topics: ['seed-topic-union-budget-2026'],
    isFeatured: false, isBreaking: false, hoursAgo: 9, readingTime: 5,
  },
  {
    id: 'seed-article-19',
    title: 'UN ESCAP: India GDP to Grow 6.4% in 2026, Fastest Among Large Economies Despite Global Headwinds',
    excerpt: "The United Nations projects India as the world's fastest-growing major economy, driven by robust domestic demand and sound fiscal policy even as U.S. tariffs and West Asia conflict weigh on exports.",
    section: 'seed-section-business',
    author: 'seed-author-vikram-mehta',
    topics: ['seed-topic-union-budget-2026'],
    isFeatured: false, isBreaking: false, hoursAgo: 11, readingTime: 4,
  },

  // ── EDUCATION ──
  {
    id: 'seed-article-20',
    title: 'CBSE to Pilot AI-Proctored Digital Exams for Class 10 in 2027 Ahead of Full Rollout by 2028',
    excerpt: "India's largest school board advances its digital transformation roadmap, with a phased plan to introduce computer-based testing with AI-driven proctoring at secondary and senior secondary levels.",
    section: 'seed-section-education',
    author: 'seed-author-priya-sharma',
    topics: ['seed-topic-education-policy'],
    isFeatured: false, isBreaking: false, hoursAgo: 6, readingTime: 5,
  },
  {
    id: 'seed-article-21',
    title: 'IIT JEE Advanced 2026: New Aptitude Round Aims to Assess Creativity and Problem-Solving Beyond Academics',
    excerpt: "The revamped selection framework moves beyond rote-learning scores to identify multi-dimensional talent among India's top engineering aspirants, sparking debate among coaching institutes.",
    section: 'seed-section-education',
    author: 'seed-author-priya-sharma',
    topics: ['seed-topic-education-policy'],
    isFeatured: false, isBreaking: false, hoursAgo: 15, readingTime: 4,
  },

  // ── WORLD ──
  {
    id: 'seed-article-22',
    title: 'Iran-US Tensions Escalate: Strait of Hormuz on Alert as Peace Talks Collapse',
    excerpt: "With diplomatic negotiations failing, Iran signals potential restrictions on shipping through the Strait of Hormuz, sending crude oil prices higher and raising global energy security concerns.",
    section: 'seed-section-world',
    author: 'seed-author-priya-sharma',
    topics: [],
    isFeatured: false, isBreaking: false, hoursAgo: 7, readingTime: 6,
  },
  {
    id: 'seed-article-23',
    title: 'Trump Extends 90-Day Tariff Pause but Sustains 50% Duties on Indian Exports as Trade Talks Stall',
    excerpt: "U.S. President Trump's trade posture puts Indian pharmaceutical, textile, and technology exporters under renewed pressure as bilateral negotiations fail to produce a framework deal.",
    section: 'seed-section-world',
    author: 'seed-author-vikram-mehta',
    topics: [],
    isFeatured: false, isBreaking: false, hoursAgo: 10, readingTime: 4,
  },

  // ── SCIENCE ──
  {
    id: 'seed-article-24',
    title: "IISc Bengaluru Unveils India's First 50-Qubit Processor Built with Indigenous Semiconductor Materials",
    excerpt: "Researchers at the Indian Institute of Science create a low-cost quantum computing chip using novel materials, marking a breakthrough in India's pursuit of technological self-reliance.",
    section: 'seed-section-science',
    author: 'seed-author-rahul-verma',
    topics: ['seed-topic-ai-revolution'],
    isFeatured: false, isBreaking: false, hoursAgo: 13, readingTime: 6,
  },

  // ── LIFESTYLE ──
  {
    id: 'seed-article-25',
    title: 'Ayurvedic Wellness Tourism Surges: India Becomes Global Destination as International Bookings Rise 45%',
    excerpt: "Kerala and Uttarakhand emerge as top international wellness destinations as global visitors seek traditional Ayurvedic healing and yoga retreats, with early 2026 bookings up 45% year-on-year.",
    section: 'seed-section-lifestyle',
    author: 'seed-author-kavitha-nair',
    topics: [],
    isFeatured: false, isBreaking: false, hoursAgo: 18, readingTime: 4,
  },
  {
    id: 'seed-article-27',
    title: "India's Street Food Diplomacy: How Vada Pav and Litti Chokha Are Winning International Fans",
    excerpt: "A new wave of culinary tourism is drawing international chefs and food writers to Indian cities, with regional street food featured prominently in global travel publications and food festivals.",
    section: 'seed-section-lifestyle',
    author: 'seed-author-kavitha-nair',
    topics: [],
    isFeatured: false, isBreaking: false, hoursAgo: 22, readingTime: 4,
  },
  {
    id: 'seed-article-28',
    title: 'Corporate India Turns to Yoga and Mindfulness as Burnout Hits Record Levels in AI-Driven Tech Sector',
    excerpt: "With AI-led efficiency transforming work cultures, IT professionals are embracing digital wellness platforms, with major firms reporting a 35% rise in wellness program enrollment in 2026.",
    section: 'seed-section-lifestyle',
    author: 'seed-author-kavitha-nair',
    topics: [],
    isFeatured: false, isBreaking: false, hoursAgo: 26, readingTime: 3,
  },

  // ── OPINION ──
  {
    id: 'seed-article-26',
    title: "Opinion: Operation Sindoor Proves India's New Counter-Terror Doctrine Works — But Vigilance Must Not Lapse",
    excerpt: "One year after the Pahalgam massacre, India's military response has reshaped the deterrence equation with Pakistan, but sustained strategic commitment is the only guarantee of lasting safety.",
    section: 'seed-section-opinion',
    author: 'seed-author-priya-sharma',
    topics: ['seed-topic-elections-2026'],
    isFeatured: false, isBreaking: false, hoursAgo: 20, readingTime: 8,
  },
  {
    id: 'seed-article-29',
    title: "Opinion: India's Sovereign AI Push Must Go Beyond Funding and Build Genuine Research Depth",
    excerpt: "While Sarvam AI and Neysa's landmark rounds signal investor confidence, India's true AI potential requires stronger university-industry collaboration, open research publication, and long-horizon state investment.",
    section: 'seed-section-opinion',
    author: 'seed-author-vikram-mehta',
    topics: ['seed-topic-ai-revolution'],
    isFeatured: false, isBreaking: false, hoursAgo: 28, readingTime: 7,
  },
  {
    id: 'seed-article-30',
    title: 'Opinion: West Bengal 2026 Will Test Whether Indian Democracy Can Resist Fear-Based Politics',
    excerpt: "With BJP, TMC, and Congress contesting all 294 seats, the Bengal verdict will determine whether development narratives or identity mobilisation defines Indian elections in the coming decade.",
    section: 'seed-section-opinion',
    author: 'seed-author-priya-sharma',
    topics: ['seed-topic-elections-2026'],
    isFeatured: false, isBreaking: false, hoursAgo: 36, readingTime: 6,
  },

  // ── VIDEOS ──
  {
    id: 'seed-article-31',
    title: 'Watch: West Bengal Election 2026 Phase 2 Live — Voting Highlights and Expert Analysis',
    excerpt: "Follow live coverage of Phase 2 polling across 142 Bengal constituencies, with expert commentary on BJP, TMC, and Congress vote-share projections and key constituency-level trends.",
    section: 'seed-section-videos',
    author: 'seed-author-vikram-mehta',
    topics: ['seed-topic-elections-2026'],
    isFeatured: false, isBreaking: false, hoursAgo: 3, readingTime: 2,
  },
  {
    id: 'seed-article-32',
    title: "Watch: One Year of Pahalgam Attack — Operation Sindoor and India's Transformed Counter-Terror Strategy",
    excerpt: "Revisit the events of April 22, 2025, and trace India's military and diplomatic response — from the Pahalgam massacre to precision strikes on nine terror camps across Pakistan and PoJK.",
    section: 'seed-section-videos',
    author: 'seed-author-priya-sharma',
    topics: [],
    isFeatured: false, isBreaking: false, hoursAgo: 5, readingTime: 2,
  },

  // ── CITY ──
  {
    id: 'seed-article-33',
    title: 'Patna Metro Phase 1 Hits Key Construction Milestone; Two Elevated Corridors on Track for 2028',
    excerpt: "Bihar Chief Minister reviews accelerating progress on the ₹2,500 crore metro project as ground-level construction on the North-South and East-West elevated corridors gathers pace.",
    section: 'seed-section-city',
    author: 'seed-author-priya-sharma',
    topics: [],
    isFeatured: false, isBreaking: false, hoursAgo: 6, readingTime: 4,
  },
  {
    id: 'seed-article-34',
    title: "Bengaluru Becomes India's AI Capital: 200+ Startups and ₹3,000 Crore in Funding Registered in 2026",
    excerpt: "Karnataka's capital consolidates its position as the nerve centre of India's artificial intelligence economy, with Sarvam AI, Neysa, and a new wave of ventures anchoring the city's tech boom.",
    section: 'seed-section-city',
    author: 'seed-author-rahul-verma',
    topics: ['seed-topic-ai-revolution', 'seed-topic-startup-india'],
    isFeatured: false, isBreaking: false, hoursAgo: 10, readingTime: 5,
  },
];


// ── Seed runner ───────────────────────────────────────────────────


async function createDoc(doc: Record<string, unknown>) {
  const result = await client.createOrReplace(doc as Parameters<typeof client.createOrReplace>[0]);
  console.log(`  ✓ ${result._type} → ${result._id}`);
  return result;
}


async function seed() {
  console.log('\n── Sections ────────────────────────────────');
  for (const s of SECTIONS) {
    await createDoc({
      _id: s.id,
      _type: 'section',
      name: s.name,
      hindiName: s.hindiName,
      slug: { _type: 'slug', current: slugify(s.name) },
      color: s.color,
      order: s.order,
    });
  }


  console.log('\n── Sub-sections ─────────────────────────────');
  for (const ss of SUBSECTIONS) {
    await createDoc({
      _id: ss.id,
      _type: 'subSection',
      name: ss.name,
      hindiName: ss.hindiName,
      slug: { _type: 'slug', current: slugify(ss.name) },
      section: ref(ss.section),
      order: ss.order,
    });
  }


  console.log('\n── Topics ──────────────────────────────────');
  for (const t of TOPICS) {
    await createDoc({
      _id: t.id,
      _type: 'topic',
      name: t.name,
      slug: { _type: 'slug', current: slugify(t.name) },
      isTrending: t.isTrending,
    });
  }


  console.log('\n── Authors ─────────────────────────────────');
  for (const a of AUTHORS) {
    await createDoc({
      _id: a.id,
      _type: 'author',
      name: a.name,
      slug: { _type: 'slug', current: slugify(a.name) },
      role: a.role,
      bio: a.bio,
    });
  }


  console.log('\n── Articles ────────────────────────────────');
  for (const a of ARTICLES) {
    await createDoc({
      _id: a.id,
      _type: 'article',
      title: a.title,
      slug: { _type: 'slug', current: slugify(a.title) },
      excerpt: a.excerpt,
      body: [textBlock(a.excerpt)],
      section: ref(a.section),
      author: ref(a.author),
      topics: a.topics.map(ref),
      publishedAt: hoursAgo(a.hoursAgo),
      isFeatured: a.isFeatured,
      isBreaking: a.isBreaking,
      readingTime: a.readingTime,
    });
  }


  console.log('\n✅ Seed complete — 12 sections, 37 sub-sections, 10 topics, 5 authors, 34 articles\n');
}


seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});