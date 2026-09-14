import * as dotenv from 'dotenv';
import * as path from 'path';
import { createClient } from 'next-sanity';
import { slugifyArticleTitle } from '../lib/slug';

dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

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
  maxRetries: 8,
});

type HindiArticle = {
  _id: string;
  title: string;
  slug?: string;
  legacySlugs?: string[];
};

function publishedId(id: string) {
  return id.startsWith('drafts.') ? id.slice('drafts.'.length) : id;
}

function wait(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function commitWithRetry(
  article: HindiArticle,
  nextSlug: string,
  legacySlugs: string[]
) {
  const maxAttempts = 6;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await client.patch(article._id).set({
        slug: { _type: 'slug', current: nextSlug },
        legacySlugs,
      }).commit();
      return;
    } catch (error) {
      if (attempt === maxAttempts) throw error;
      const delay = 1000 * 2 ** (attempt - 1);
      console.warn(`  Retry ${attempt}/${maxAttempts - 1} for ${article._id} in ${delay}ms`);
      await wait(delay);
    }
  }
}

async function migrate() {
  const articles = await client.fetch<HindiArticle[]>(
    '*[_type == "article" && language == "hi"]{_id, title, "slug": slug.current, legacySlugs}'
  );
  const targetIds = new Map<string, string>();
  const changes: Array<{ article: HindiArticle; nextSlug: string }> = [];

  for (const article of articles.sort((a, b) => Number(a._id.startsWith('drafts.')) - Number(b._id.startsWith('drafts.')))) {
    const baseSlug = slugifyArticleTitle(article.title);
    const owner = targetIds.get(baseSlug);
    let nextSlug = baseSlug;

    if (owner && owner !== publishedId(article._id)) {
      const suffix = publishedId(article._id).slice(-6);
      const prefix = baseSlug.slice(0, 90 - suffix.length - 1).replace(/-+$/, '');
      nextSlug = `${prefix}-${suffix}`;
      console.warn(`Duplicate slug ${baseSlug}: ${article._id} -> ${nextSlug}`);
    }

    targetIds.set(nextSlug, publishedId(article._id));
    if (article.slug !== nextSlug) changes.push({ article, nextSlug });
  }

  console.log(`${changes.length} Hindi slug(s) need migration.`);
  for (const { article, nextSlug } of changes) {
    const legacySlugs = Array.from(new Set([
      ...(article.legacySlugs ?? []),
      ...(article.slug ? [article.slug] : []),
    ]));
    console.log(`  ${article.slug || '(missing)'} -> ${nextSlug}`);
    if (process.argv.includes('--write')) {
      await commitWithRetry(article, nextSlug, legacySlugs);
    }
  }

  if (!process.argv.includes('--write')) {
    console.log('Dry run only. Re-run with --write to update Sanity.');
  }
}

migrate().catch((error) => {
  console.error(
    'Hindi slug migration failed:',
    error instanceof Error ? error.message : String(error)
  );
  process.exit(1);
});
