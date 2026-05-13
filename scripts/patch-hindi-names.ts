// Patches existing Sanity section and sub-section documents with hindiName.
// Run from my-app/: npm run patch:hindi
// Requires SANITY_WRITE_TOKEN in .env.local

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

// Maps seed doc _id → hindiName
const SECTION_HINDI_NAMES: Record<string, string> = {
  'seed-section-india':         'भारत',
  'seed-section-world':         'विश्व',
  'seed-section-business':      'व्यापार',
  'seed-section-technology':    'तकनीक',
  'seed-section-entertainment': 'मनोरंजन',
  'seed-section-sports':        'खेल',
  'seed-section-education':     'शिक्षा',
  'seed-section-science':       'विज्ञान',
  'seed-section-lifestyle':     'जीवनशैली',
  'seed-section-opinion':       'विचार',
  'seed-section-videos':        'वीडियो',
  'seed-section-city':          'शहर',
  'seed-section-patna':         'पटना',
  'seed-section-lucknow':       'लखनऊ',
  'seed-section-jaipur':        'जयपुर',
};

const SUBSECTION_HINDI_NAMES: Record<string, string> = {
  // India
  'seed-sub-politics':      'राजनीति',
  'seed-sub-crime-justice': 'अपराध',
  'seed-sub-india-edu':     'शिक्षा',
  'seed-sub-health':        'स्वास्थ्य',
  'seed-sub-infra':         'बुनियादी ढांचा',
  'seed-sub-elections':     'चुनाव 2026',
  // World
  'seed-sub-africa':        'अफ्रीका',
  'seed-sub-americas':      'अमेरिका',
  'seed-sub-asia':          'एशिया',
  'seed-sub-europe':        'यूरोप',
  'seed-sub-middle-east':   'मध्य पूर्व',
  'seed-sub-uk':            'यूके',
  // Business
  'seed-sub-markets':       'बाज़ार',
  'seed-sub-biz-tech':      'टेक',
  'seed-sub-media':         'मीडिया',
  'seed-sub-calculators':   'कैलकुलेटर',
  'seed-sub-startups':      'स्टार्टअप',
  // Tech
  'seed-sub-gadgets':       'गैजेट्स',
  'seed-sub-ai-innovation': 'AI और इनोवेशन',
  'seed-sub-cybersecurity': 'साइबर सुरक्षा',
  'seed-sub-tech-startups': 'स्टार्टअप',
  'seed-sub-tech-reviews':  'समीक्षाएं',
  // Entertainment
  'seed-sub-bollywood':     'बॉलीवुड',
  'seed-sub-hollywood':     'हॉलीवुड',
  'seed-sub-music':         'संगीत',
  'seed-sub-ent-reviews':   'समीक्षाएं',
  'seed-sub-television':    'टेलीविजन',
  // Sports
  'seed-sub-cricket':       'क्रिकेट',
  'seed-sub-football':      'फुटबॉल',
  'seed-sub-tennis':        'टेनिस',
  'seed-sub-olympics':      'ओलंपिक',
  'seed-sub-esports':       'ई-स्पोर्ट्स',
  // Lifestyle
  'seed-sub-travel':        'यात्रा',
  'seed-sub-fitness':       'फिटनेस',
  'seed-sub-food':          'खाना',
  'seed-sub-fashion':       'फैशन',
  'seed-sub-relationships': 'रिश्ते',
  // City subsections
  'seed-sub-patna-crime':       'अपराध',
  'seed-sub-patna-politics':    'राजनीति',
  'seed-sub-patna-healthcare':  'स्वास्थ्य',
  'seed-sub-lucknow-crime':     'अपराध',
  'seed-sub-lucknow-politics':  'राजनीति',
  'seed-sub-lucknow-health':    'स्वास्थ्य',
  'seed-sub-jaipur-crime':      'अपराध',
  'seed-sub-jaipur-politics':   'राजनीति',
};

async function patch() {
  let patched = 0;
  let skipped = 0;

  console.log('\n── Patching sections ───────────────────────');
  for (const [id, hindiName] of Object.entries(SECTION_HINDI_NAMES)) {
    try {
      await client.patch(id).set({ hindiName }).commit();
      console.log(`  ✓ ${id} → ${hindiName}`);
      patched++;
    } catch {
      console.log(`  ⚠ ${id} not found, skipping`);
      skipped++;
    }
  }

  console.log('\n── Patching sub-sections ───────────────────');
  for (const [id, hindiName] of Object.entries(SUBSECTION_HINDI_NAMES)) {
    try {
      await client.patch(id).set({ hindiName }).commit();
      console.log(`  ✓ ${id} → ${hindiName}`);
      patched++;
    } catch {
      console.log(`  ⚠ ${id} not found, skipping`);
      skipped++;
    }
  }

  console.log(`\n✅ Done — ${patched} patched, ${skipped} skipped\n`);
}

patch().catch((err) => {
  console.error('Patch failed:', err);
  process.exit(1);
});
