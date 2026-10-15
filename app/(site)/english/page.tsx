import type { Metadata } from 'next';
import Link from 'next/link';
import HeroCard from '@/app/components/cards/HeroCard';
import StoryCard from '@/app/components/cards/StoryCard';
import HeadlineItem from '@/app/components/cards/HeadlineItem';
import TrendingRail from '@/app/components/modules/TrendingRail';
import SectionModule from '@/app/components/modules/SectionModule';
import VideoRail from '@/app/components/modules/VideoRail';
import AdSlot from '@/app/components/modules/AdSlot';
import { getHomepageData } from '@/lib/content';
import OpinionPoll from '@/app/components/ui/OpinionPoll';
import YouTubeNewsSection from '@/app/components/modules/YouTubeNewsSection';
import { getLatestYouTubeVideos } from '@/lib/youtube';
import { getAbsoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  alternates: {
    canonical: getAbsoluteUrl('/english'),
    languages: { 'en-IN': '/english', 'hi-IN': '/', 'x-default': '/' },
  },
};

export default async function HomePage() {
  const [{ articles, sections, trendingTopics, videos }, youtubeVideos] = await Promise.all([
    getHomepageData(),
    getLatestYouTubeVideos(),
  ]);
  const heroArticle = articles[0];
  // YouTube section replaces the hero; the hero only renders if the channel feed is unavailable.
  const showHero = youtubeVideos.length === 0;
  const supportingArticles = articles.slice(1, 4);

  // Section articles — exclude hero article to avoid repetition across page
  const nonHeroArticles = showHero ? articles.filter((article) => article._id !== heroArticle?._id) : articles;
  const indiaArticles = nonHeroArticles.filter((article) => article.section.slug === 'india');
  const techArticles = nonHeroArticles.filter((article) => article.section.slug === 'technology');
  const sportsArticles = nonHeroArticles.filter((article) => article.section.slug === 'sports');
  const entertainmentArticles = nonHeroArticles.filter((article) => article.section.slug === 'entertainment');
  const businessArticles = nonHeroArticles.filter((article) => article.section.slug === 'business');
  const educationArticles = nonHeroArticles.filter((article) => article.section.slug === 'education');
  const worldArticles = nonHeroArticles.filter((article) => article.section.slug === 'world');

  const indiaSection = sections.find(s => s.slug === 'india');
  const techSection = sections.find(s => s.slug === 'technology');
  const sportsSection = sections.find(s => s.slug === 'sports');
  const entertainmentSection = sections.find(s => s.slug === 'entertainment');
  const businessSection = sections.find(s => s.slug === 'business');
  const educationSection = sections.find(s => s.slug === 'education');
  const worldSection = sections.find(s => s.slug === 'world');

  // Latest articles for sidebar
  const latestArticles = [...articles]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 8);

  const mostRead = [articles[0], articles[13], articles[7], articles[10], articles[2]].filter(Boolean);

  if (!heroArticle) {
    return (
      <div className="min-h-screen">
        <div className="container-news py-12">
          <div className="rounded-xl border border-[var(--color-border)] bg-white p-8 text-center">
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
              Diarch News is ready for content
            </h1>
            <p className="mt-3 text-[var(--color-text-secondary)]">
              Open the Sanity Studio at <Link href="/studio" className="text-[var(--color-brand-crimson)] font-semibold">/studio</Link> and publish your first section, author, topic, and article.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* ═══════════════════════════════════════════════════════════
          LATEST YOUTUBE VIDEOS (hero fallback)
          ═══════════════════════════════════════════════════════════ */}
      {!showHero ? <YouTubeNewsSection videos={youtubeVideos} /> : (
        <section className="container-news mt-8 pt-4 pb-2" aria-label="Top stories">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Hero lead */}
            <div className="lg:col-span-8">
              <HeroCard article={heroArticle} />
            </div>

            {/* Supporting stories */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {supportingArticles.map((article, i) => (
                <StoryCard
                  key={article._id}
                  article={article}
                  variant="horizontal"
                  priority={i === 0}
                />
              ))}
              {/* Top sidebar ad */}
              <div className="hidden lg:block mt-auto">
                <AdSlot slotId="sidebar-top" width={300} height={100} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════
          TRENDING TOPICS
          ═══════════════════════════════════════════════════════════ */}
      <div className="container-news">
        <TrendingRail topics={trendingTopics} />
      </div>

      {/* ═══════════════════════════════════════════════════════════
          MAIN CONTENT AREA (with sidebar)
          ═══════════════════════════════════════════════════════════ */}
      <div className="container-news">
        <div className="homepage-grid">
          {/* ── Main column ──────────────────────────────────────── */}
          <div className="min-w-0">
            {/* India Section */}
            {indiaArticles.length > 0 && indiaSection && (
              <>
                <SectionModule
                  section={indiaSection}
                  featuredArticle={indiaArticles[0]}
                  articles={indiaArticles.slice(1)}
                  layout="standard"
                />
                <hr className="divider" />
              </>
            )}

            {/* Leaderboard Ad */}
            <div className="py-4">
              <AdSlot slotId="inline-1" width={728} height={90} />
            </div>

            {/* Technology Section */}
            {techArticles.length > 0 && techSection && (
              <>
                <SectionModule
                  section={techSection}
                  featuredArticle={techArticles[0]}
                  articles={techArticles.slice(1)}
                  layout="wide"
                />
                <hr className="divider" />
              </>
            )}

            {/* Video Rail — redundant once the YouTube section is up top */}
            {showHero && (
              <>
                <VideoRail videos={videos} />
                <hr className="divider" />
              </>
            )}

            {/* Sports Section */}
            {sportsArticles.length > 0 && sportsSection && (
              <>
                <SectionModule
                  section={sportsSection}
                  featuredArticle={sportsArticles[0]}
                  articles={sportsArticles.slice(1)}
                  layout="standard"
                />
                <hr className="divider" />
              </>
            )}

            {/* In-feed Ad */}
            <div className="py-4">
              <AdSlot slotId="inline-2" width={728} height={90} />
            </div>

            {/* Entertainment Section */}
            {entertainmentArticles.length > 0 && entertainmentSection && (
              <>
                <SectionModule
                  section={entertainmentSection}
                  featuredArticle={entertainmentArticles[0]}
                  articles={entertainmentArticles.slice(1)}
                  layout="wide"
                />
                <hr className="divider" />
              </>
            )}

            {/* Business Section */}
            {businessArticles.length > 0 && businessSection && (
              <>
                <SectionModule
                  section={businessSection}
                  featuredArticle={businessArticles[0]}
                  articles={businessArticles.slice(1)}
                  layout="standard"
                />
                <hr className="divider" />
              </>
            )}

            {/* Education & World in compact grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6">
              {educationArticles.length > 0 && educationSection && (
                <SectionModule
                  section={educationSection}
                  featuredArticle={educationArticles[0]}
                  articles={educationArticles.slice(1)}
                  layout="compact"
                />
              )}
              {worldArticles.length > 0 && worldSection && (
                <SectionModule
                  section={worldSection}
                  featuredArticle={worldArticles[0]}
                  articles={worldArticles.slice(1)}
                  layout="compact"
                />
              )}
            </div>
          </div>

          {/* ── Right sidebar ────────────────────────────────────── */}
          <aside className="space-y-8 hidden lg:block" aria-label="Sidebar">
            {!showHero && <AdSlot slotId="sidebar-top" width={300} height={100} />}

            {/* Latest News */}
            <div className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
              <div className="px-4 py-3 bg-[var(--color-brand-crimson)]">
                <h3 className="text-sm font-bold text-white tracking-wider uppercase">
                  Latest News
                </h3>
              </div>
              <div className="px-4">
                {latestArticles.slice(0, 6).map((article) => (
                  <HeadlineItem
                    key={article._id}
                    article={article}
                    showSection
                    showTime
                  />
                ))}
              </div>
            </div>

            {/* Readers Opinion Poll */}
            <OpinionPoll />

            {/* Sidebar Ad */}
            <AdSlot slotId="sidebar-mid" width={300} height={250} />

            {/* Most Read */}
            <div className="bg-white rounded-lg border border-[var(--color-border)] overflow-hidden">
              <div className="px-4 py-3 bg-[var(--color-brand-crimson)]">
                <h3 className="text-sm font-bold text-white tracking-wider uppercase">
                  Most Read
                </h3>
              </div>
              <div className="px-4">
                {mostRead.map((article, i) => (
                  <HeadlineItem
                    key={article._id}
                    article={article}
                    showIndex
                    index={i}
                    showSection={false}
                  />
                ))}
              </div>
            </div>

            {/* Sidebar Ad */}
            <div className="sticky top-32">
              <AdSlot slotId="sidebar-bottom" width={300} height={600} />
            </div>
          </aside>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          BOTTOM LEADERBOARD AD
          ═══════════════════════════════════════════════════════════ */}
      <div className="container-news py-6">
        <AdSlot slotId="footer-leaderboard" width={970} height={90} />
      </div>
    </div>
  );
}
