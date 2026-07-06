// Seed edition (city) documents into Sanity.
// Needs SANITY_WRITE_TOKEN with Editor permission in .env.local.
// Run from my-app/:  node scripts/seed-editions.mjs
import { createClient } from '@sanity/client';
import { readFileSync } from 'node:fs';

for (const line of readFileSync('.env.local', 'utf8').split('\n')) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 't0lc5p3t',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
});

const cities = [
  ['Delhi/NCR', 'delhi'], ['Mumbai', 'mumbai'], ['Kolkata', 'kolkata'],
  ['Chennai', 'chennai'], ['Bengaluru', 'bengaluru'], ['Hyderabad', 'hyderabad'],
  ['Ahmedabad', 'ahmedabad'], ['Pune', 'pune'], ['Patna', 'patna'],
  ['Lucknow', 'lucknow'], ['Jaipur', 'jaipur'], ['Chandigarh', 'chandigarh'],
  ['Bhopal', 'bhopal'], ['Bhubaneswar', 'bhubaneswar'], ['Guwahati', 'guwahati'],
];

const tx = client.transaction();
cities.forEach(([city, slug], i) => {
  tx.createOrReplace({
    _id: `edition-${slug}`,
    _type: 'edition',
    city,
    slug: { _type: 'slug', current: slug },
    isDefault: slug === 'patna',
    order: i + 1,
  });
});

const res = await tx.commit();
console.log(`Seeded ${res.results.length} editions.`);
