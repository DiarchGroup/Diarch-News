import type { MetadataRoute } from 'next';
import { getAllSections, getArticlesBySection } from '@/lib/content';
import { getSiteUrl } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();

  const sections = await getAllSections();

  const articleEntries: MetadataRoute.Sitemap = [];
  for (const section of sections) {
    const articles = await getArticlesBySection(section.slug, 100);
    for (const article of articles) {
      // Section queries return both languages; Hindi articles live under /hindi.
      const prefix = article.language === 'hi' ? '/hindi' : '';
      articleEntries.push({
        url: `${baseUrl}${prefix}/${article.section.slug}/${article.slug}`,
        lastModified: new Date(article.updatedAt || article.publishedAt),
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    }
  }

  const sectionEntries: MetadataRoute.Sitemap = sections.flatMap((section) =>
    [`/${section.slug}`, `/hindi/${section.slug}`].map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: 'hourly' as const,
      priority: 0.8,
    }))
  );

  const staticEntries: MetadataRoute.Sitemap = ['/hindi', '/videos', '/about', '/contact'].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '/hindi' || path === '/videos' ? 'hourly' : 'monthly',
    priority: path === '/hindi' ? 0.9 : 0.5,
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
