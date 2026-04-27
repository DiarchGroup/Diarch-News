import SearchPageClient from '@/app/(site)/search/SearchPageClient';
import { getAllSections, getHomepageData } from '@/lib/content';

export default async function SearchPage() {
  const [{ articles, trendingTopics }, sections] = await Promise.all([
    getHomepageData(),
    getAllSections(),
  ]);

  return (
    <SearchPageClient
      articles={articles}
      sections={sections}
      trendingTopics={trendingTopics}
    />
  );
}
