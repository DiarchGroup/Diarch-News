import type { MetadataRoute } from 'next';
import { getAllSections, getArticlesBySection, getHindiArticles } from '@/lib/content';
import { getSiteUrl } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();

  const sections = await getAllSections();

  // Section queries are English-only; Hindi (the primary edition) is fetched separately.
  const [englishArticles, hindiArticles] = await Promise.all([
    Promise.all(sections.map((section) => getArticlesBySection(section.slug, 100))),
    getHindiArticles(5000),
  ]);

  const articleEntries: MetadataRoute.Sitemap = [...hindiArticles, ...englishArticles.flat()].map((article) => ({
    url: `${baseUrl}${article.language === 'hi' ? '/hindi' : ''}/${article.section.slug}/${article.slug}`,
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const sectionEntries: MetadataRoute.Sitemap = sections.flatMap((section) =>
    [`/${section.slug}`, `/hindi/${section.slug}`].map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: 'hourly' as const,
      priority: 0.8,
    }))
  );

  const staticEntries: MetadataRoute.Sitemap = ['/english', '/about', '/contact'].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '/english' ? 'hourly' : 'monthly',
    priority: path === '/english' ? 0.9 : 0.5,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 1,
    },
    ...staticEntries,
    ...sectionEntries,
    ...articleEntries,
  ];
}
