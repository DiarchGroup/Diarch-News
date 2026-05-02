import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getHindiArticles, getHindiArticleBySlug, getTrendingTopics } from '@/lib/content';
import { getArticleImageUrl, getOpenGraphImageUrl } from '@/lib/image';
import { getAbsoluteUrl } from '@/lib/site';
import StoryCard from '@/app/components/cards/StoryCard';
import AdSlot from '@/app/components/modules/AdSlot';
import ShareBar from '@/app/components/ui/ShareBar';
import Badge from '@/app/components/ui/Badge';
import TrendingRail from '@/app/components/modules/TrendingRail';
import Breadcrumbs from '@/app/components/layout/Breadcrumbs';
import { format } from 'date-fns';
import { FiCalendar, FiClock, FiUser } from 'react-icons/fi';

interface HindiArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getHindiArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: HindiArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getHindiArticleBySlug(slug);
  if (!article) return {};

  const imageUrl = getOpenGraphImageUrl(article, 1200, 630);
  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: article.author.name }],
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: article.title }],
      publishedTime: article.publishedAt,
    },
  };
}

export default async function HindiArticlePage({ params }: HindiArticlePageProps) {
  const { slug } = await params;
  const [article, allHindiArticles, trendingTopics] = await Promise.all([
    getHindiArticleBySlug(slug),
    getHindiArticles(6),
    getTrendingTopics(),
  ]);

  if (!article) notFound();

  const imageUrl = getArticleImageUrl(article, 1200, 675);
  const articleUrl = getAbsoluteUrl(`/hindi/${slug}`);
  const formattedDate = format(new Date(article.publishedAt), 'dd MMMM yyyy, h:mm a');
  const relatedArticles = allHindiArticles.filter((a) => a._id !== article._id).slice(0, 4);

  return (
    <div className="min-h-screen">
      <div className="container-news">
        <Breadcrumbs items={[
          { label: 'हिंदी', href: '/hindi' },
          { label: article.section.name, href: `/hindi?section=${article.section.slug}` },
          { label: article.title, href: `/hindi/${slug}` },
        ]} />
      </div>

      <div className="container-news">
        <TrendingRail topics={trendingTopics} />
      </div>

      <div className="container-news mt-4">
        <div className="homepage-grid">
          <article className="min-w-0">
            <header className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Badge label={article.section.name} color={article.section.color} variant="filled" />
                {article.isBreaking && (
                  <Badge label="ब्रेकिंग" color="var(--color-breaking)" variant="filled" pulse />
                )}
              </div>

              <h1 className="headline-hero text-[var(--color-text-primary)] mb-4 font-black leading-tight">
                {article.title}
              </h1>

              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-4">
                {article.excerpt}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-[var(--color-border)]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-surface-alt)] flex items-center justify-center">
                    <FiUser className="w-5 h-5 text-[var(--color-text-tertiary)]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                      {article.author.name}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-[var(--color-text-tertiary)]">
                      <span className="flex items-center gap-1">
                        <FiCalendar className="w-3 h-3" />
                        <time dateTime={article.publishedAt}>{formattedDate}</time>
                      </span>
                      {article.readingTime && (
                        <span className="flex items-center gap-1">
                          <FiClock className="w-3 h-3" />
                          {article.readingTime} मिनट
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <ShareBar title={article.title} url={articleUrl} />
              </div>
            </header>

            <figure className="mb-8 -mx-4 sm:mx-0">
              <div className="relative aspect-[16/9] rounded-none sm:rounded-xl overflow-hidden bg-[var(--color-surface-alt)]">
                <Image
                  src={imageUrl}
                  alt={article.heroImage?.alt || article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"
                  className="object-cover"
                  priority
                />
              </div>
            </figure>

            <div className="article-body max-w-prose">
              <p>{article.excerpt}</p>
            </div>

            {article.topics.length > 0 && (
              <div className="mt-8 pt-6 border-t border-[var(--color-border)]">
                <h3 className="headline-section text-[var(--color-text-tertiary)] mb-3">विषय</h3>
                <div className="flex flex-wrap gap-2">
                  {article.topics.map((topic) => (
                    <Link key={topic._id} href={`/topic/${topic.slug}`} className="chip">
                      {topic.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 py-4 border-t border-[var(--color-border)]">
              <ShareBar title={article.title} url={articleUrl} />
            </div>

            {relatedArticles.length > 0 && (
              <section className="mt-8 pt-6 border-t border-[var(--color-border)]">
                <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  और पढ़ें
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedArticles.map((a) => (
                    <StoryCard key={a._id} article={a} variant="compact" />
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className="hidden lg:block space-y-6" aria-label="Hindi article sidebar">
            <div className="sticky top-32 space-y-6">
              <AdSlot slotId="hindi-article-sidebar-top" width={300} height={250} />

              <div className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
                <div className="px-4 py-3 bg-[var(--color-brand-crimson)]">
                  <h3 className="text-sm font-bold text-white tracking-wider uppercase">
                    और हिंदी खबरें
                  </h3>
                </div>
                <div className="px-4">
                  {relatedArticles.map((a) => (
                    <div key={a._id} className="py-3 border-b border-[var(--color-border)] last:border-b-0">
                      <Link
                        href={`/hindi/${a.slug}`}
                        className="text-sm font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-brand-crimson)] transition-colors line-clamp-2"
                      >
                        {a.title}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              <AdSlot slotId="hindi-article-sidebar-bottom" width={300} height={600} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
