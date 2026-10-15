import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticlesBySection, getTrendingTopics, getAllEditions, getEditionBySlug } from '@/lib/content';
import StoryCard from '@/app/components/cards/StoryCard';
import HeadlineItem from '@/app/components/cards/HeadlineItem';
import Breadcrumbs from '@/app/components/layout/Breadcrumbs';
import AdSlot from '@/app/components/modules/AdSlot';
import TrendingRail from '@/app/components/modules/TrendingRail';

interface EditionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const editions = await getAllEditions();
  return editions.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: EditionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const edition = await getEditionBySlug(slug);
  if (!edition) return {};

  return {
    title: `${edition.city} News`,
    alternates: { canonical: `/edition/${slug}` },
    description: `Latest news from ${edition.city}. Local stories, politics, crime, and more from Diarch News.`,
  };
}

export default async function EditionPage({ params }: EditionPageProps) {
  const { slug } = await params;
  const [edition, articles, trendingTopics, editions] = await Promise.all([
    getEditionBySlug(slug),
    getArticlesBySection('india'),
    getTrendingTopics(),
    getAllEditions(),
  ]);

  if (!edition) notFound();

  const leadArticle = articles[0];
  const gridArticles = articles.slice(1, 7);
  const listArticles = articles.slice(7);

  return (
    <div className="min-h-screen">
      <div className="container-news">
        <Breadcrumbs items={[{ label: `${edition.city} Edition`, href: `/edition/${edition.slug}` }]} />
      </div>

      <div className="container-news mb-6">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-10 rounded-full bg-[var(--color-brand-crimson)]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-0.5">
              Local Edition
            </p>
            <h1 className="text-2xl lg:text-3xl font-bold text-[var(--color-text-primary)]">
              {edition.city}
            </h1>
          </div>
        </div>
      </div>

      <div className="container-news">
        <TrendingRail topics={trendingTopics} />
      </div>

      <div className="container-news">
        <div className="homepage-grid">
          <div className="min-w-0 space-y-6">
            {leadArticle ? (
              <StoryCard article={leadArticle} variant="featured" showExcerpt imageAspect="aspect-[16/9]" priority />
            ) : (
              <div className="rounded-xl border border-[var(--color-border)] bg-white p-6 text-sm text-[var(--color-text-secondary)]">
                No stories published for this edition yet.
              </div>
            )}

            <AdSlot slotId="edition-banner" width={728} height={90} />

            <div className="section-grid">
              {gridArticles.map((article) => (
                <StoryCard key={article._id} article={article} />
              ))}
            </div>

            <AdSlot slotId="edition-inline" width={728} height={90} />

            {listArticles.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-3">
                  More from {edition.city}
                </h2>
                <div className="bg-[var(--color-surface-alt)] rounded-lg p-4">
                  {listArticles.map((article) => (
                    <HeadlineItem key={article._id} article={article} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="hidden lg:block space-y-6" aria-label="Edition sidebar">
            <AdSlot slotId="edition-sidebar-top" width={300} height={250} />

            <div className="bg-white rounded-lg border border-[var(--color-border)] p-4">
              <h3 className="headline-section text-[var(--color-text-tertiary)] mb-3">
                Other Editions
              </h3>
              <div className="space-y-1">
                {editions
                  .filter((e) => e.slug !== slug)
                  .map((e) => (
                    <a
                      key={e._id}
                      href={`/edition/${e.slug}`}
                      className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-[var(--color-surface-alt)] transition-colors text-sm"
                    >
                      <span className="w-2 h-2 rounded-full bg-[var(--color-brand-crimson)]" />
                      {e.city}
                    </a>
                  ))}
              </div>
            </div>

            <div className="sticky top-32">
              <AdSlot slotId="edition-sidebar-sticky" width={300} height={600} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
