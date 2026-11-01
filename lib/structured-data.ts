import type { Article } from '@/types/content';
import { getArticleImageUrl } from '@/lib/image';
import { getAbsoluteUrl } from '@/lib/site';

/** JSON-LD data is embedded in HTML; escape '<' so CMS text cannot close the script. */
export function newsArticleJsonLd(article: Article, path: string): string {
  const image = getArticleImageUrl(article, 1200, 675);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.excerpt,
    ...(image.startsWith('https://') ? { image } : {}),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    ...(article.author?.name ? { author: { '@type': 'Person', name: article.author.name } } : {}),
    publisher: { '@type': 'Organization', name: 'Diarch News', logo: { '@type': 'ImageObject', url: getAbsoluteUrl('/logo.png') } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': getAbsoluteUrl(path) },
    inLanguage: article.language === 'hi' ? 'hi' : 'en',
  }).replace(/</g, '\\u003c');
}
