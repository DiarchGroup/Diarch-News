import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllTopics, getArticlesByTopic, getTopicBySlug, getTrendingTopics } from '@/lib/content';
import StoryCard from '@/app/components/cards/StoryCard';
import Breadcrumbs from '@/app/components/layout/Breadcrumbs';
import TrendingRail from '@/app/components/modules/TrendingRail';

interface TopicPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const topics = await getAllTopics();
  return topics.map((topic) => ({
    slug: topic.slug,
  }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = await getTopicBySlug(slug);
  if (!topic) return {};

  return {
    title: `${topic.name} — Latest News & Updates`,
    alternates: { canonical: `/topic/${topic.slug}` },
    description: `Follow the latest news and updates on ${topic.name}. In-depth coverage, analysis, and breaking stories from Diarch News.`,
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const [topic, topicArticles, trendingTopics] = await Promise.all([
    getTopicBySlug(slug),
    getArticlesByTopic(slug),
    getTrendingTopics(),
  ]);

  if (!topic) {
    notFound();
  }

  const relatedTopics = trendingTopics.filter((topicItem) => topicItem.slug !== slug);

  return (
    <div className="min-h-screen">
      <div className="container-news">
        <Breadcrumbs items={[{ label: 'Topics', href: '/topic' }, { label: topic.name, href: `/topic/${slug}` }]} />
      </div>

      {/* Topic Header */}
      <div className="container-news mb-6">
        <div className="bg-gradient-to-r from-[var(--color-brand-crimson)] to-[var(--color-brand-navy)] rounded-xl p-6 text-white">
          <span className="text-xs font-bold tracking-wider uppercase text-white/60">Topic</span>
          <h1 className="text-2xl lg:text-3xl font-bold mt-1">{topic.name}</h1>
          {topic.description && (
            <p className="text-sm text-white/80 mt-2 max-w-xl">{topic.description}</p>
          )}
          <p className="text-xs text-white/50 mt-3">{topicArticles.length} article{topicArticles.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* Related topics */}
      <div className="container-news">
        <TrendingRail topics={relatedTopics} title="Related Topics" />
      </div>

      {/* Articles */}
      <div className="container-news">
        {topicArticles.length > 0 ? (
          <div className="section-grid py-6">
            {topicArticles.map((article) => (
              <StoryCard key={article._id} article={article} showExcerpt />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <p className="text-lg text-[var(--color-text-secondary)]">
              No articles found for this topic yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
