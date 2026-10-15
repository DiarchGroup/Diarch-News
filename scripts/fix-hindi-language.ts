// Re-tags articles whose title is Hindi (Devanagari) but were published with language 'en',
// so they stop leaking into the English site.
// Run from my-app/: npm run fix:hindi-language            (dry run)
//                   npm run fix:hindi-language -- --apply (write)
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

const CATEGORY_BY_SECTION: Record<string, string> = {
  india: 'rashtriya',
  world: 'videsh',
  sports: 'khel',
  entertainment: 'manoranjan',
  business: 'vyapaar',
  technology: 'taknik',
};

type Row = { _id: string; title: string; hindiCategory?: string; section?: string };

async function main() {
  const apply = process.argv.includes('--apply');
  const rows = await client.fetch<Row[]>(
    `*[_type == "article" && language != "hi"]{ _id, title, hindiCategory, "section": section->slug.current }`
  );
  const hindi = rows.filter((row) => /[ऀ-ॿ]/.test(row.title ?? ''));

  console.log(`${hindi.length} of ${rows.length} non-Hindi articles have Hindi titles.`);
  hindi.forEach((row) => console.log(`  [${row.section}] ${row.title}`));

  if (!apply) {
    console.log('\nDry run. Re-run with --apply to set language = "hi".');
    return;
  }

  const tx = client.transaction();
  for (const row of hindi) {
    const set: Record<string, string> = { language: 'hi' };
    if (!row.hindiCategory) set.hindiCategory = CATEGORY_BY_SECTION[row.section ?? ''] ?? 'rajya';
    // ponytail: apiVersion 2024-01-01 queries the raw perspective, so drafts.* docs are in `rows` too
    tx.patch(row._id, (patch) => patch.set(set));
  }
  await tx.commit({ autoGenerateArrayKeys: true });
  console.log(`\nUpdated ${hindi.length} articles.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
