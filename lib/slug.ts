import { slugify as transliterate } from 'transliteration';

const ARTICLE_SLUG_MAX_LENGTH = 90;

export function slugifyArticleTitle(input: string) {
  const slug = transliterate(input, { lowercase: true, separator: '-' })
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');

  return slug.length <= ARTICLE_SLUG_MAX_LENGTH
    ? slug
    : slug.slice(0, ARTICLE_SLUG_MAX_LENGTH).replace(/-[^-]*$/, '');
}
