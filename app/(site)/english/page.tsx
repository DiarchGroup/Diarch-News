import type { Metadata } from 'next';
import Link from 'next/link';
import StoryCard from '@/app/components/cards/StoryCard';
import HeadlineItem from '@/app/components/cards/HeadlineItem';
import TrendingRail from '@/app/components/modules/TrendingRail';
import YouTubeNewsSection from '@/app/components/modules/YouTubeNewsSection';
import ResponsiveAd from '@/app/components/modules/ResponsiveAd';
import { getHomepageData } from '@/lib/content';
import { getLatestYouTubeVideos, YOUTUBE_CHANNEL_URL } from '@/lib/youtube';
import { getAbsoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  alternates: {
    canonical: getAbsoluteUrl('/english'),
    languages: { 'en-IN': '/english', 'hi-IN': '/', 'x-default': '/' },
  },
};

export default async function HomePage() {
  const [{ articles, trendingTopics }, youtubeVideos] = await Promise.all([
    getHomepageData(),
    getLatestYouTubeVideos(),
  ]);
  const [lead, ...rest] = articles;

  return (
    <div className="news-home">
      <div className="container-news">
        <div className="news-page-heading">
          <div><p className="news-eyebrow">DIARCH NEWS</p><h1>Latest news</h1></div>
        </div>
      </div>
      {youtubeVideos.length > 0 ? <YouTubeNewsSection videos={youtubeVideos} /> : <div className="container-news py-4"><a className="youtube-channel-link" href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer">Watch Diarch News on YouTube →</a></div>}
      <div className="container-news">
        <TrendingRail topics={trendingTopics} />
        {lead ? (
          <section className="news-lead-grid" aria-label="Latest news">
            <StoryCard article={lead} variant="featured" showExcerpt priority />
            {rest.length > 0 && (
              <div className="news-latest-panel">
                <h2 className="news-section-title">More headlines</h2>
                {rest.slice(0, 5).map(article => <HeadlineItem key={article._id} article={article} showSection showTime />)}
              </div>
            )}
          </section>
        ) : (
          <div className="news-empty"><h2>No English stories yet</h2><p>Check back for the latest updates or browse our Hindi coverage.</p><Link href="/">Read Hindi news →</Link></div>
        )}
        <ResponsiveAd slotId="homepage-inline" />
        {rest.length > 5 && (
          <section className="news-more-section" aria-labelledby="more-stories">
            <h2 id="more-stories" className="news-section-title">More stories</h2>
            <div className="section-grid">{rest.slice(5).map(article => <StoryCard key={article._id} article={article} />)}</div>
          </section>
        )}
      </div>
      {(rest.length > 5) && <div className="container-news"><ResponsiveAd slotId="homepage-footer-b" /></div>}
    </div>
  );
}
