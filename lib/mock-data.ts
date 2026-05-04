// Mock data for Diarch News development
// This file provides realistic sample data for all components

import { Article, Section, Topic, Author, Video, Edition, PromoCard } from '@/types/content';

// ─── Sections ────────────────────────────────────────────────────

export const sections: Section[] = [
  { _id: 's1', _type: 'section', name: 'India', slug: 'india', color: '#E3120B', order: 1 },
  { _id: 's2', _type: 'section', name: 'World', slug: 'world', color: '#1565C0', order: 2 },
  { _id: 's3', _type: 'section', name: 'Business', slug: 'business', color: '#2E7D32', order: 3 },
  { _id: 's4', _type: 'section', name: 'Technology', slug: 'technology', color: '#6A1B9A', order: 4 },
  { _id: 's5', _type: 'section', name: 'Entertainment', slug: 'entertainment', color: '#E65100', order: 5 },
  { _id: 's6', _type: 'section', name: 'Sports', slug: 'sports', color: '#00838F', order: 6 },
  { _id: 's7', _type: 'section', name: 'Education', slug: 'education', color: '#4527A0', order: 7 },
  { _id: 's8', _type: 'section', name: 'Science', slug: 'science', color: '#00695C', order: 8 },
  { _id: 's9', _type: 'section', name: 'Lifestyle', slug: 'lifestyle', color: '#AD1457', order: 9 },
  { _id: 's10', _type: 'section', name: 'Opinion', slug: 'opinion', color: '#4E342E', order: 10 },
  { _id: 's11', _type: 'section', name: 'Videos', slug: 'videos', color: '#C62828', order: 11 },
  { _id: 's12', _type: 'section', name: 'City', slug: 'city', color: '#37474F', order: 12 },
];

// ─── Authors ─────────────────────────────────────────────────────

export const authors: Author[] = [
  {
    _id: 'a1', _type: 'author', name: 'Priya Sharma', slug: 'priya-sharma',
    bio: 'Senior political correspondent covering national affairs.',
    role: 'Senior Correspondent',
    avatar: { _type: 'image', asset: { _ref: 'author-1', _type: 'reference' }, alt: 'Priya Sharma' },
  },
  {
    _id: 'a2', _type: 'author', name: 'Rahul Verma', slug: 'rahul-verma',
    bio: 'Technology editor with a focus on startups and AI.',
    role: 'Technology Editor',
    avatar: { _type: 'image', asset: { _ref: 'author-2', _type: 'reference' }, alt: 'Rahul Verma' },
  },
  {
    _id: 'a3', _type: 'author', name: 'Ananya Desai', slug: 'ananya-desai',
    bio: 'Sports journalist covering cricket, football, and the Olympics.',
    role: 'Sports Correspondent',
    avatar: { _type: 'image', asset: { _ref: 'author-3', _type: 'reference' }, alt: 'Ananya Desai' },
  },
  {
    _id: 'a4', _type: 'author', name: 'Vikram Mehta', slug: 'vikram-mehta',
    bio: 'Business analyst tracking markets and economic policy.',
    role: 'Business Analyst',
    avatar: { _type: 'image', asset: { _ref: 'author-4', _type: 'reference' }, alt: 'Vikram Mehta' },
  },
  {
    _id: 'a5', _type: 'author', name: 'Kavitha Nair', slug: 'kavitha-nair',
    bio: 'Entertainment journalist covering Bollywood and digital media.',
    role: 'Entertainment Editor',
    avatar: { _type: 'image', asset: { _ref: 'author-5', _type: 'reference' }, alt: 'Kavitha Nair' },
  },
];

// ─── Topics ──────────────────────────────────────────────────────

export const topics: Topic[] = [
  { _id: 't1', _type: 'topic', name: 'Union Budget 2026', slug: 'union-budget-2026', isTrending: true },
  { _id: 't2', _type: 'topic', name: 'IPL 2026', slug: 'ipl-2026', isTrending: true },
  { _id: 't3', _type: 'topic', name: 'AI Revolution', slug: 'ai-revolution', isTrending: true },
  { _id: 't4', _type: 'topic', name: 'Climate Change', slug: 'climate-change', isTrending: true },
  { _id: 't5', _type: 'topic', name: 'Startup India', slug: 'startup-india', isTrending: true },
  { _id: 't6', _type: 'topic', name: 'Space Missions', slug: 'space-missions', isTrending: true },
  { _id: 't7', _type: 'topic', name: 'Elections 2026', slug: 'elections-2026', isTrending: true },
  { _id: 't8', _type: 'topic', name: 'Digital India', slug: 'digital-india', isTrending: false },
  { _id: 't9', _type: 'topic', name: 'Education Policy', slug: 'education-policy', isTrending: false },
  { _id: 't10', _type: 'topic', name: 'Bollywood', slug: 'bollywood', isTrending: true },
];

// ─── Editions ────────────────────────────────────────────────────

export const editions: Edition[] = [
  { _id: 'e1',  _type: 'edition', city: 'Delhi/NCR',   slug: 'delhi',        isDefault: true },
  { _id: 'e2',  _type: 'edition', city: 'Mumbai',       slug: 'mumbai',       isDefault: false },
  { _id: 'e3',  _type: 'edition', city: 'Kolkata',      slug: 'kolkata',      isDefault: false },
  { _id: 'e4',  _type: 'edition', city: 'Chennai',      slug: 'chennai',      isDefault: false },
  { _id: 'e5',  _type: 'edition', city: 'Bengaluru',    slug: 'bengaluru',    isDefault: false },
  { _id: 'e6',  _type: 'edition', city: 'Hyderabad',    slug: 'hyderabad',    isDefault: false },
  { _id: 'e7',  _type: 'edition', city: 'Ahmedabad',    slug: 'ahmedabad',    isDefault: false },
  { _id: 'e8',  _type: 'edition', city: 'Pune',         slug: 'pune',         isDefault: false },
  { _id: 'e9',  _type: 'edition', city: 'Patna',        slug: 'patna',        isDefault: false },
  { _id: 'e10', _type: 'edition', city: 'Lucknow',      slug: 'lucknow',      isDefault: false },
  { _id: 'e11', _type: 'edition', city: 'Jaipur',       slug: 'jaipur',       isDefault: false },
  { _id: 'e12', _type: 'edition', city: 'Chandigarh',   slug: 'chandigarh',   isDefault: false },
  { _id: 'e13', _type: 'edition', city: 'Bhopal',       slug: 'bhopal',       isDefault: false },
  { _id: 'e14', _type: 'edition', city: 'Bhubaneswar',  slug: 'bhubaneswar',  isDefault: false },
  { _id: 'e15', _type: 'edition', city: 'Guwahati',     slug: 'guwahati',     isDefault: false },
];

export const hindiSections = [
  { slug: 'all',         name: 'सभी' },
  { slug: 'rashtriya',  name: 'राष्ट्रीय' },
  { slug: 'rajya',       name: 'राज्य' },
  { slug: 'khel',        name: 'खेल' },
  { slug: 'manoranjan', name: 'मनोरंजन' },
  { slug: 'vyapaar',    name: 'व्यापार' },
  { slug: 'taknik',      name: 'तकनीक' },
  { slug: 'videsh',      name: 'विदेश' },
];

// ─── Articles ────────────────────────────────────────────────────

function makeArticle(
  id: string,
  title: string,
  excerpt: string,
  section: Section,
  author: Author,
  topicsList: Topic[],
  opts: Partial<{ isFeatured: boolean; isBreaking: boolean; hoursAgo: number; readingTime: number }> = {}
): Article {
  const hoursAgo = opts.hoursAgo ?? Math.floor(Math.random() * 48);
  const publishedAt = new Date(Date.now() - hoursAgo * 3600000).toISOString();
  return {
    _id: id,
    _type: 'article',
    title,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    excerpt,
    body: [],
    heroImage: {
      _type: 'image',
      asset: { _ref: `img-${id}`, _type: 'reference' },
      alt: title,
    },
    author,
    section,
    topics: topicsList,
    publishedAt,
    isFeatured: opts.isFeatured ?? false,
    isBreaking: opts.isBreaking ?? false,
    readingTime: opts.readingTime ?? Math.floor(Math.random() * 8) + 2,
  };
}

export const articles: Article[] = [
  // ── HERO / LEAD STORIES ──
  makeArticle('art-1',
    'India Unveils ₹50,000 Crore AI Mission to Transform Governance and Healthcare',
    'The government announces a massive investment in artificial intelligence infrastructure, aiming to deploy AI across public services, healthcare diagnostics, and agricultural planning by 2028.',
    sections[0], authors[0], [topics[2], topics[7]],
    { isFeatured: true, isBreaking: true, hoursAgo: 1, readingTime: 7 }
  ),
  makeArticle('art-2',
    'Sensex Surges Past 95,000 Mark as FII Inflows Hit Record High',
    'Foreign institutional investors pour ₹12,000 crore into Indian equities in a single session, driving the benchmark index to an all-time high amid global optimism.',
    sections[2], authors[3], [topics[0]],
    { isFeatured: true, hoursAgo: 2, readingTime: 5 }
  ),
  makeArticle('art-3',
    'ISRO\'s Gaganyaan Crew Successfully Completes First Orbital Maneuver',
    'India\'s first crewed space mission reaches a critical milestone as the three astronauts execute a complex orbital adjustment 400 km above Earth.',
    sections[7], authors[0], [topics[5]],
    { isFeatured: true, hoursAgo: 3, readingTime: 6 }
  ),

  // ── INDIA ──
  makeArticle('art-4',
    'Parliament Passes Landmark Data Protection Amendment Bill',
    'The new provisions strengthen consent requirements and introduce hefty penalties for data breaches by big tech platforms operating in India.',
    sections[0], authors[0], [topics[7]],
    { hoursAgo: 4, readingTime: 5 }
  ),
  makeArticle('art-5',
    'Delhi Metro Phase 5 Gets Cabinet Approval; Will Add 65 New Stations',
    'The expansion will connect Dwarka, Najafgarh, and Greater Noida with automated train systems and green energy-powered stations.',
    sections[0], authors[0], [topics[7]],
    { hoursAgo: 5, readingTime: 4 }
  ),
  makeArticle('art-6',
    'Monsoon Forecast 2026: IMD Predicts Above-Normal Rainfall Across India',
    'The India Meteorological Department releases its long-range forecast, offering relief to farmers after two consecutive deficit years.',
    sections[0], authors[0], [],
    { hoursAgo: 6, readingTime: 3 }
  ),

  // ── TECHNOLOGY ──
  makeArticle('art-7',
    'Google DeepMind Launches Open-Source AI Model Trained on Indian Languages',
    'The new multilingual model supports 22 scheduled languages and aims to bridge the digital divide in rural India.',
    sections[3], authors[1], [topics[2], topics[7]],
    { hoursAgo: 3, readingTime: 6 }
  ),
  makeArticle('art-8',
    'Indian Startup Raises $200M to Build Semiconductor Fab in Gujarat',
    'The chipmaking venture is backed by sovereign wealth funds and aims to produce 28nm chips for automotive and IoT applications.',
    sections[3], authors[1], [topics[4]],
    { hoursAgo: 7, readingTime: 5 }
  ),
  makeArticle('art-9',
    'Apple to Manufacture iPhone 18 Pro Exclusively in India Starting 2027',
    'The tech giant deepens its India manufacturing commitment, with a new facility in Karnataka set to create 15,000 jobs.',
    sections[3], authors[1], [topics[4]],
    { hoursAgo: 8, readingTime: 4 }
  ),
  makeArticle('art-10',
    'UPI Crosses 20 Billion Monthly Transactions; RBI Explores Cross-Border Expansion',
    'India\'s digital payments ecosystem sets a new global benchmark as regulators push for international interoperability.',
    sections[3], authors[1], [topics[7]],
    { hoursAgo: 10, readingTime: 5 }
  ),

  // ── ENTERTAINMENT ──
  makeArticle('art-11',
    'Shah Rukh Khan\'s New Film Breaks All Box Office Records in Opening Weekend',
    'The action thriller earns ₹350 crore globally in its first three days, setting a new benchmark for Hindi cinema.',
    sections[4], authors[4], [topics[9]],
    { hoursAgo: 4, readingTime: 3 }
  ),
  makeArticle('art-12',
    'Netflix India Announces 15 New Original Series for 2026',
    'The streaming giant doubles down on regional content with shows in Tamil, Telugu, Marathi, and Bengali.',
    sections[4], authors[4], [topics[9]],
    { hoursAgo: 12, readingTime: 4 }
  ),
  makeArticle('art-13',
    'Cannes 2026: Indian Film "The Last Monsoon" Wins Palme d\'Or',
    'Director Aditi Roy becomes the first Indian filmmaker to win the top prize at the prestigious film festival.',
    sections[4], authors[4], [topics[9]],
    { hoursAgo: 14, readingTime: 5 }
  ),

  // ── SPORTS ──
  makeArticle('art-14',
    'IPL 2026: Mumbai Indians Clinch Title in a Nail-Biting Super Over',
    'Jasprit Bumrah\'s extraordinary final over seals a dramatic victory against Chennai Super Kings at Wankhede Stadium.',
    sections[5], authors[2], [topics[1]],
    { hoursAgo: 2, readingTime: 6 }
  ),
  makeArticle('art-15',
    'India Wins Historic Gold in 4x400m Relay at Asian Athletics Championships',
    'The quartet smashes the Asian record with a time of 2:58.34, signaling India\'s rising prowess in track events.',
    sections[5], authors[2], [],
    { hoursAgo: 8, readingTime: 4 }
  ),
  makeArticle('art-16',
    'PV Sindhu Announces Comeback, Targets 2028 Los Angeles Olympics',
    'The two-time Olympic medalist reveals her training regimen and partnership with a new coaching team.',
    sections[5], authors[2], [],
    { hoursAgo: 16, readingTime: 4 }
  ),

  // ── BUSINESS ──
  makeArticle('art-17',
    'RBI Holds Repo Rate Steady at 6%; Signals Rate Cut in August',
    'The central bank maintains its cautious stance while hinting at monetary easing as inflation approaches the 4% target.',
    sections[2], authors[3], [topics[0]],
    { hoursAgo: 5, readingTime: 5 }
  ),
  makeArticle('art-18',
    'Tata Group\'s EV Battery Gigafactory Begins Production in Tamil Nadu',
    'The ₹30,000 crore facility is India\'s largest lithium-ion battery plant and will supply cells for Tata Motors and export markets.',
    sections[2], authors[3], [topics[4]],
    { hoursAgo: 9, readingTime: 5 }
  ),
  makeArticle('art-19',
    'India\'s GDP Growth Accelerates to 7.8% in Q4, Beating Expectations',
    'Strong manufacturing output and robust consumer spending drive the economy past analyst forecasts.',
    sections[2], authors[3], [topics[0]],
    { hoursAgo: 11, readingTime: 4 }
  ),

  // ── EDUCATION ──
  makeArticle('art-20',
    'CBSE Announces Major Reforms: Board Exams to Go Fully Digital by 2028',
    'The Central Board of Secondary Education unveils a phased plan to transition to computer-based testing with AI proctoring.',
    sections[6], authors[0], [topics[8]],
    { hoursAgo: 6, readingTime: 5 }
  ),
  makeArticle('art-21',
    'IIT Admission Process Overhaul: JEE Advanced to Include Aptitude Round',
    'The new format introduces a behavioral and aptitude assessment alongside the traditional entrance exam.',
    sections[6], authors[0], [topics[8]],
    { hoursAgo: 15, readingTime: 4 }
  ),

  // ── WORLD ──
  makeArticle('art-22',
    'Global Climate Summit 2026: Nations Agree on Binding Emissions Targets',
    'Over 190 countries sign a landmark agreement mandating a 60% reduction in greenhouse gas emissions by 2040.',
    sections[1], authors[0], [topics[3]],
    { hoursAgo: 7, readingTime: 6 }
  ),
  makeArticle('art-23',
    'US Federal Reserve Signals Three Rate Cuts in 2026, Markets Rally',
    'The dovish pivot sends global equity markets soaring as investors price in cheaper borrowing costs.',
    sections[1], authors[3], [],
    { hoursAgo: 10, readingTime: 4 }
  ),

  // ── SCIENCE ──
  makeArticle('art-24',
    'Indian Scientists Develop Low-Cost Quantum Computing Chip',
    'Researchers at IISc Bengaluru create a 50-qubit processor using novel semiconductor materials.',
    sections[7], authors[1], [topics[2]],
    { hoursAgo: 13, readingTime: 6 }
  ),

  // ── LIFESTYLE ──
  makeArticle('art-25',
    'Ayurvedic Wellness Tourism Booms: India Becomes Global Destination',
    'Kerala and Uttarakhand emerge as top wellness destinations as international visitors seek traditional healing.',
    sections[8], authors[4], [],
    { hoursAgo: 18, readingTime: 4 }
  ),

  // ── OPINION ──
  makeArticle('art-26',
    'Opinion: Why India\'s Digital Public Infrastructure Is a Model for the World',
    'From UPI to DigiLocker, India\'s tech stack proves that inclusive innovation can drive economic growth at scale.',
    sections[9], authors[0], [topics[7]],
    { hoursAgo: 20, readingTime: 8 }
  ),
];

// ─── Hindi Articles ───────────────────────────────────────────────

function makeHindiArticle(
  id: string,
  title: string,
  excerpt: string,
  section: Section,
  author: Author,
  topicsList: Topic[],
  slug: string,
  opts: Partial<{ isFeatured: boolean; isBreaking: boolean; hoursAgo: number; readingTime: number; hindiCategory: string }> = {}
): Article {
  const hoursAgo = opts.hoursAgo ?? Math.floor(Math.random() * 48);
  const publishedAt = new Date(Date.now() - hoursAgo * 3600000).toISOString();
  return {
    _id: id,
    _type: 'article',
    language: 'hi',
    title,
    slug,
    excerpt,
    body: [],
    heroImage: {
      _type: 'image',
      asset: { _ref: `img-${id}`, _type: 'reference' },
      alt: title,
    },
    author,
    section,
    topics: topicsList,
    publishedAt,
    isFeatured: opts.isFeatured ?? false,
    isBreaking: opts.isBreaking ?? false,
    readingTime: opts.readingTime ?? Math.floor(Math.random() * 8) + 2,
    hindiCategory: opts.hindiCategory,
  };
}

export const hindiArticles: Article[] = [
  makeHindiArticle('hi-1',
    'भारत सरकार ने ₹50,000 करोड़ की AI मिशन योजना का ऐलान किया',
    'केंद्र सरकार ने स्वास्थ्य, कृषि और शासन में आर्टिफिशियल इंटेलिजेंस को लागू करने के लिए 2028 तक की महत्वाकांक्षी योजना की घोषणा की।',
    sections[0], authors[0], [topics[2], topics[7]],
    'bharat-sarkar-ai-mission-yojana',
    { isFeatured: true, isBreaking: true, hoursAgo: 1, readingTime: 6, hindiCategory: 'rashtriya' }
  ),
  makeHindiArticle('hi-2',
    'सेंसेक्स 95,000 के पार: विदेशी निवेशकों ने एक दिन में ₹12,000 करोड़ लगाए',
    'शेयर बाजार में ऐतिहासिक उछाल, FII निवेश के चलते बाजार ने नया रिकॉर्ड बनाया।',
    sections[2], authors[3], [topics[0]],
    'sensex-95000-par-fii-nivesh',
    { isFeatured: true, hoursAgo: 2, readingTime: 4, hindiCategory: 'vyapaar' }
  ),
  makeHindiArticle('hi-3',
    'गगनयान मिशन सफल: भारतीय अंतरिक्ष यात्रियों ने पहली कक्षा पूरी की',
    'इसरो के तीन अंतरिक्ष यात्रियों ने 400 किमी ऊंचाई पर पहला ऑर्बिटल मैन्युवर सफलतापूर्वक किया।',
    sections[7], authors[0], [topics[5]],
    'gaganyaan-mission-safal-pehli-kaksha',
    { isFeatured: true, hoursAgo: 3, readingTime: 5, hindiCategory: 'rashtriya' }
  ),
  makeHindiArticle('hi-4',
    'IPL 2026: मुंबई इंडियंस ने सुपर ओवर में जीता खिताब',
    'जसप्रीत बुमराह की शानदार गेंदबाजी से मुंबई इंडियंस ने वानखेड़े स्टेडियम में चेन्नई को हराया।',
    sections[5], authors[2], [topics[1]],
    'ipl-2026-mumbai-indians-super-over',
    { hoursAgo: 2, readingTime: 5, hindiCategory: 'khel' }
  ),
  makeHindiArticle('hi-5',
    'दिल्ली मेट्रो फेज 5: 65 नए स्टेशनों को मिली कैबिनेट मंजूरी',
    'द्वारका, नजफगढ़ और ग्रेटर नोएडा को जोड़ने वाले नए रूट पर काम जल्द शुरू होगा।',
    sections[0], authors[0], [topics[7]],
    'delhi-metro-phase-5-cabinet-manjuri',
    { hoursAgo: 5, readingTime: 4, hindiCategory: 'rajya' }
  ),
  makeHindiArticle('hi-6',
    'CBSE ने की बड़ी घोषणा: 2028 तक बोर्ड परीक्षाएं पूरी तरह डिजिटल होंगी',
    'AI प्रॉक्टरिंग और कंप्यूटर आधारित परीक्षा प्रणाली लागू करने की चरणबद्ध योजना जारी।',
    sections[6], authors[0], [topics[8]],
    'cbse-board-pariksha-digital-2028',
    { hoursAgo: 6, readingTime: 4, hindiCategory: 'rashtriya' }
  ),
  makeHindiArticle('hi-7',
    'शाहरुख खान की नई फिल्म ने तोड़े सारे रिकॉर्ड, पहले वीकेंड में ₹350 करोड़ की कमाई',
    'एक्शन थ्रिलर ने वैश्विक स्तर पर तीन दिनों में बॉक्स ऑफिस का नया रिकॉर्ड बनाया।',
    sections[4], authors[4], [topics[9]],
    'shahrukh-khan-film-box-office-record',
    { hoursAgo: 4, readingTime: 3, hindiCategory: 'manoranjan' }
  ),
  makeHindiArticle('hi-8',
    'RBI ने रेपो रेट 6% पर बनाए रखा, अगस्त में कटौती के संकेत',
    'महंगाई के 4% लक्ष्य के करीब पहुंचने पर केंद्रीय बैंक ने सतर्क रुख बरकरार रखा।',
    sections[2], authors[3], [topics[0]],
    'rbi-repo-rate-6-percent-august-katauti',
    { hoursAgo: 5, readingTime: 4, hindiCategory: 'vyapaar' }
  ),
  makeHindiArticle('hi-9',
    'IIT प्रवेश में बदलाव: JEE एडवांस्ड में अब होगा एप्टीट्यूड राउंड भी',
    'नई व्यवस्था में तकनीकी परीक्षा के साथ व्यवहारिक और योग्यता परीक्षण भी शामिल किया जाएगा।',
    sections[6], authors[0], [topics[8]],
    'iit-jee-advanced-aptitude-round',
    { hoursAgo: 15, readingTime: 4, hindiCategory: 'rashtriya' }
  ),
  makeHindiArticle('hi-10',
    'मानसून 2026: IMD का अनुमान — देशभर में सामान्य से अधिक बारिश',
    'लगातार दो साल कम बारिश के बाद किसानों को राहत देने वाला मौसम विभाग का पूर्वानुमान।',
    sections[0], authors[0], [],
    'mansoon-2026-imd-anuman-adhik-baarish',
    { hoursAgo: 6, readingTime: 3, hindiCategory: 'rajya' }
  ),
  makeHindiArticle('hi-11',
    'टाटा की EV बैटरी गीगाफैक्ट्री ने तमिलनाडु में शुरू किया उत्पादन',
    '₹30,000 करोड़ की लागत से बना यह संयंत्र देश का सबसे बड़ा लिथियम-आयन बैटरी प्लांट है।',
    sections[2], authors[3], [topics[4]],
    'tata-ev-battery-gigafactory-tamilnadu',
    { hoursAgo: 9, readingTime: 4, hindiCategory: 'vyapaar' }
  ),
  makeHindiArticle('hi-12',
    'कान्स 2026: भारतीय फिल्म "द लास्ट मानसून" ने जीता पाल्मे डी\'ओर',
    'निर्देशक अदिति रॉय यह पुरस्कार जीतने वाली पहली भारतीय फिल्मकार बनीं।',
    sections[4], authors[4], [topics[9]],
    'cannes-2026-the-last-monsoon-palme-dor',
    { hoursAgo: 14, readingTime: 4, hindiCategory: 'manoranjan' }
  ),
];

// ─── Videos ──────────────────────────────────────────────────────

export const videos: Video[] = [
  {
    _id: 'v1', _type: 'video', title: 'Inside India\'s AI Mission: A Ground Report',
    slug: 'inside-indias-ai-mission', embedUrl: 'https://youtube.com/embed/example1',
    duration: 485, section: sections[3], topics: [topics[2]],
    publishedAt: new Date(Date.now() - 5 * 3600000).toISOString(),
    thumbnail: { _type: 'image', asset: { _ref: 'vid-1', _type: 'reference' }, alt: 'AI Mission report' },
  },
  {
    _id: 'v2', _type: 'video', title: 'IPL 2026 Final: Match Highlights',
    slug: 'ipl-2026-final-highlights', embedUrl: 'https://youtube.com/embed/example2',
    duration: 720, section: sections[5], topics: [topics[1]],
    publishedAt: new Date(Date.now() - 3 * 3600000).toISOString(),
    thumbnail: { _type: 'image', asset: { _ref: 'vid-2', _type: 'reference' }, alt: 'IPL Final highlights' },
  },
  {
    _id: 'v3', _type: 'video', title: 'Budget 2026: Key Takeaways in 5 Minutes',
    slug: 'budget-2026-key-takeaways', embedUrl: 'https://youtube.com/embed/example3',
    duration: 312, section: sections[2], topics: [topics[0]],
    publishedAt: new Date(Date.now() - 8 * 3600000).toISOString(),
    thumbnail: { _type: 'image', asset: { _ref: 'vid-3', _type: 'reference' }, alt: 'Budget analysis' },
  },
  {
    _id: 'v4', _type: 'video', title: 'Gaganyaan Launch: Live Coverage Recap',
    slug: 'gaganyaan-launch-recap', embedUrl: 'https://youtube.com/embed/example4',
    duration: 1200, section: sections[7], topics: [topics[5]],
    publishedAt: new Date(Date.now() - 4 * 3600000).toISOString(),
    thumbnail: { _type: 'image', asset: { _ref: 'vid-4', _type: 'reference' }, alt: 'Gaganyaan launch' },
  },
  {
    _id: 'v5', _type: 'video', title: 'Cannes 2026: Exclusive Interview with Aditi Roy',
    slug: 'cannes-2026-aditi-roy', embedUrl: 'https://youtube.com/embed/example5',
    duration: 540, section: sections[4], topics: [topics[9]],
    publishedAt: new Date(Date.now() - 15 * 3600000).toISOString(),
    thumbnail: { _type: 'image', asset: { _ref: 'vid-5', _type: 'reference' }, alt: 'Cannes interview' },
  },
  {
    _id: 'v6', _type: 'video', title: 'The Rise of Indian Semiconductors',
    slug: 'rise-of-indian-semiconductors', embedUrl: 'https://youtube.com/embed/example6',
    duration: 660, section: sections[3], topics: [topics[4]],
    publishedAt: new Date(Date.now() - 20 * 3600000).toISOString(),
    thumbnail: { _type: 'image', asset: { _ref: 'vid-6', _type: 'reference' }, alt: 'Semiconductor story' },
  },
];

// ─── Promo Cards ─────────────────────────────────────────────────

export const promoCards: PromoCard[] = [
  {
    _id: 'p1', _type: 'promoCard',
    title: 'Invest in India\'s Future with SmartFund',
    sponsor: 'SmartFund Capital',
    url: '#',
    placement: 'homepage',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    image: { _type: 'image', asset: { _ref: 'promo-1', _type: 'reference' }, alt: 'SmartFund promotion' },
  },
];

// ─── Helper to get image URL from mock data ──────────────────────

export function getMockImageUrl(articleId: string, width: number = 800, height: number = 500): string {
  const seed = articleId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

// ─── Get articles by section ─────────────────────────────────────

export function getArticlesBySection(sectionSlug: string): Article[] {
  return articles.filter(a => a.section.slug === sectionSlug);
}

// ─── Get trending topics ─────────────────────────────────────────

export function getTrendingTopics(): Topic[] {
  return topics.filter(t => t.isTrending);
}

// ─── Get article by slug ─────────────────────────────────────────

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug);
}

// ─── Get related articles ────────────────────────────────────────

export function getRelatedArticles(article: Article, count: number = 4): Article[] {
  return articles
    .filter(a => a._id !== article._id && (
      a.section._id === article.section._id ||
      a.topics.some(t => article.topics.some(at => at._id === t._id))
    ))
    .slice(0, count);
}
