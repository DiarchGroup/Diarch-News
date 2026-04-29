// Deletes all documents created by seed-sanity.ts (IDs prefixed with "seed-").
// Run from my-app/: npm run unseed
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

async function unseed() {
  const docs = await client.fetch<{ _id: string; _type: string }[]>(
    `*[_id match "seed-*"]{ _id, _type }`
  );

  if (docs.length === 0) {
    console.log('\nNo seed documents found.\n');
    return;
  }

  console.log(`\nDeleting ${docs.length} seed documents…\n`);

  for (const doc of docs) {
    await client.delete(doc._id);
    console.log(`  ✓ deleted ${doc._type} → ${doc._id}`);
  }

  console.log('\n✅ Unseed complete\n');
}

unseed().catch((err) => {
  console.error('Unseed failed:', err);
  process.exit(1);
});
