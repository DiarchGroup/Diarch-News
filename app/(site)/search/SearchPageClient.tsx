'use client';

import { useMemo, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import type { Article, Section, Topic } from '@/types/content';
import StoryCard from '@/app/components/cards/StoryCard';
import TrendingRail from '@/app/components/modules/TrendingRail';

interface SearchPageClientProps {
  articles: Article[];
  sections: Section[];
  trendingTopics: Topic[];
}

export default function SearchPageClient({
  articles,
  sections,
  trendingTopics,
}: SearchPageClientProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const loweredQuery = query.toLowerCase();

    return articles.filter(
      (article) =>
        article.title.toLowerCase().includes(loweredQuery) ||
        article.excerpt.toLowerCase().includes(loweredQuery) ||
        article.section.name.toLowerCase().includes(loweredQuery) ||
        article.topics.some((topic) => topic.name.toLowerCase().includes(loweredQuery))
    );
  }, [articles, query]);

  return (
    <div className="min-h-screen">
      <div className="container-news py-8">
        <div className="max-w-2xl mx-auto mb-8">
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4 text-center">
            Search Diarch News
          </h1>
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-text-tertiary)]" />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles, topics, sections..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[var(--color-border)] bg-white text-base text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] outline-none focus:border-[var(--color-brand-crimson)] focus:ring-2 focus:ring-[var(--color-brand-crimson)]/10 transition-all"
              autoFocus
              id="search-page-input"
            />
          </div>
        </div>

        {query.trim() ? (
          <div>
            <p className="text-sm text-[var(--color-text-tertiary)] mb-4">
              {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
            </p>
            {results.length > 0 ? (
              <div className="section-grid">
                {results.map((article) => (
                  <StoryCard key={article._id} article={article} showExcerpt />
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-lg text-[var(--color-text-secondary)] mb-2">
                  No results found
                </p>
                <p className="text-sm text-[var(--color-text-tertiary)]">
                  Try different keywords or browse trending topics below.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div>
            <TrendingRail topics={trendingTopics} title="Trending Searches" />

            <div className="mt-8">
              <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-4">Browse Sections</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {sections.map((section) => (
                  <a
                    key={section._id}
                    href={`/${section.slug}`}
                    className="flex items-center gap-3 p-3 rounded-lg border border-[var(--color-border)] hover:border-transparent hover:shadow-md transition-all group"
                  >
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: section.color }}
                    />
                    <span className="text-sm font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-crimson)] transition-colors">
                      {section.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
