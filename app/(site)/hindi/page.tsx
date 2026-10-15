import { Metadata } from 'next';
import { getHindiArticles, getTrendingTopics } from '@/lib/content';
import StoryCard from '@/app/components/cards/StoryCard';
import HeadlineItem from '@/app/components/cards/HeadlineItem';
import HindiSubNav from '@/app/components/layout/HindiSubNav';
import AdSlot from '@/app/components/modules/AdSlot';
import TrendingRail from '@/app/components/modules/TrendingRail';
import YouTubeNewsSection from '@/app/components/modules/YouTubeNewsSection';
import { getLatestYouTubeVideos } from '@/lib/youtube';

export const metadata: Metadata = {
  title: 'हिंदी समाचार | Diarch News',
  description: 'भारत और दुनिया की ताज़ा खबरें हिंदी में। राजनीति, खेल, मनोरंजन, व्यापार और टेक्नोलॉजी समाचार।',
  alternates: {
    // `/` re-exports this page, so `/hindi` is a duplicate of the root.
    canonical: '/',
    languages: { 'en-IN': '/english', 'hi-IN': '/', 'x-default': '/' },
  },
  openGraph: {
    title: 'हिंदी समाचार | Diarch News',
    description: 'भारत और दुनिया की ताज़ा खबरें हिंदी में।',
  },
};

export default async function HindiHomePage() {
  const [articles, trendingTopics, youtubeVideos] = await Promise.all([
    getHindiArticles(24),
    getTrendingTopics(),
    getLatestYouTubeVideos(),
  ]);

  const leadArticle = articles[0];
  const featuredArticles = articles.slice(1, 4);
  const gridArticles = articles.slice(4, 10);
  const listArticles = articles.slice(10);

  return (
    <div className="min-h-screen -mt-3 lg:-mt-5">
      {/* Hindi Header Banner */}
      <div className="bg-[var(--color-brand-crimson)] text-white">
        <div className="container-news py-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-10 bg-white rounded-full opacity-60" />
            <div>
              <h1 className="text-2xl lg:text-3xl font-black tracking-tight">हिंदी समाचार</h1>
              <p className="text-sm text-white/80 mt-0.5">भारत और दुनिया की ताज़ा खबरें</p>
            </div>
          </div>
        </div>
      </div>

      <HindiSubNav />

      {youtubeVideos.length > 0 && <YouTubeNewsSection videos={youtubeVideos} hindi />}

      <div className="container-news mt-4">
        <TrendingRail topics={trendingTopics} />
      </div>

      <div className="container-news mt-6">
        <div className="homepage-grid">
          <div className="min-w-0 space-y-8">
            {articles.length === 0 ? (
              <div className="py-16 text-center text-[var(--color-text-tertiary)]">
                <p className="text-lg">इस श्रेणी में कोई समाचार उपलब्ध नहीं है।</p>
              </div>
            ) : (
              <>
                {/* Lead Story */}
                {leadArticle && (
                  <StoryCard
                    article={leadArticle}
                    variant="featured"
                    showExcerpt
                    imageAspect="aspect-[16/9]"
                    priority
                  />
                )}

                <AdSlot slotId="hindi-banner" width={728} height={90} />

                {/* Featured Grid — 3 columns */}
                {featuredArticles.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="w-1 h-5 bg-[var(--color-brand-crimson)] rounded-full" />
                      <h2 className="text-base font-bold text-[var(--color-text-primary)]">प्रमुख खबरें</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {featuredArticles.map((article) => (
                        <StoryCard key={article._id} article={article} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Wider Grid */}
                {gridArticles.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="w-1 h-5 bg-[var(--color-brand-crimson)] rounded-full" />
                      <h2 className="text-base font-bold text-[var(--color-text-primary)]">और खबरें</h2>
                    </div>
                    <div className="section-grid">
                      {gridArticles.map((article) => (
                        <StoryCard key={article._id} article={article} />
                      ))}
                    </div>
                  </div>
                )}

                <AdSlot slotId="hindi-inline" width={728} height={90} />

                {/* Headline List */}
                {listArticles.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-1 h-5 bg-[var(--color-brand-crimson)] rounded-full" />
                      <h2 className="text-base font-bold text-[var(--color-text-primary)]">ताज़ा समाचार</h2>
                    </div>
                    <div className="bg-[var(--color-surface-alt)] rounded-lg p-4">
                      {listArticles.map((article) => (
                        <HeadlineItem key={article._id} article={article} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block space-y-6" aria-label="Hindi sidebar">
            <AdSlot slotId="hindi-sidebar-top" width={300} height={250} />
            <div className="sticky top-32">
              <AdSlot slotId="hindi-sidebar-sticky" width={300} height={600} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
