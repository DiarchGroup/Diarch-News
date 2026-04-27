import Link from 'next/link';
import { Article, Section } from '@/types/content';
import StoryCard from '../cards/StoryCard';
import HeadlineItem from '../cards/HeadlineItem';
import { FiArrowRight } from 'react-icons/fi';

interface SectionModuleProps {
  section: Section;
  featuredArticle: Article;
  articles: Article[];
  layout?: 'standard' | 'compact' | 'wide';
}

export default function SectionModule({
  section,
  featuredArticle,
  articles,
  layout = 'standard',
}: SectionModuleProps) {
  return (
    <section className="py-6" aria-label={`${section.name} section`}>
      {/* Section header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-1 h-6 rounded-full"
            style={{ backgroundColor: section.color }}
          />
          <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
            {section.name}
          </h2>
        </div>
        <Link
          href={`/${section.slug}`}
          className="flex items-center gap-1 text-xs font-semibold text-[var(--color-brand-crimson)] hover:gap-2 transition-all"
        >
          View All
          <FiArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {layout === 'wide' ? (
        /* Wide layout: featured card + card grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="md:col-span-1 lg:col-span-1">
            <StoryCard article={featuredArticle} variant="featured" showExcerpt />
          </div>
          <div className="md:col-span-1 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {articles.slice(0, Math.min(4, Math.floor(articles.length / 2) * 2 || 2)).map((article) => (
              <StoryCard key={article._id} article={article} variant="compact" />
            ))}
          </div>
        </div>
      ) : layout === 'compact' ? (
        /* Compact layout: headline list only */
        <div className="bg-[var(--color-surface-alt)] rounded-lg p-4">
          {articles.slice(0, 5).map((article, i) => (
            <HeadlineItem
              key={article._id}
              article={article}
              showIndex
              index={i}
              showSection={false}
            />
          ))}
        </div>
      ) : (
        /* Standard layout: featured card + headline list */
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="md:col-span-3">
            <StoryCard article={featuredArticle} variant="featured" showExcerpt />
          </div>
          <div className="md:col-span-2">
            <div className="h-full flex flex-col">
              {articles.slice(0, 4).map((article, i) => (
                <HeadlineItem
                  key={article._id}
                  article={article}
                  showIndex
                  index={i}
                  showSection
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
