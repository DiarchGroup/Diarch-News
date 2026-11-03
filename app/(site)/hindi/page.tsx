import type { Metadata } from 'next';
import { getHindiArticles, getTrendingTopics } from '@/lib/content';
import StoryCard from '@/app/components/cards/StoryCard';
import HeadlineItem from '@/app/components/cards/HeadlineItem';
import HindiSubNav from '@/app/components/layout/HindiSubNav';
import TrendingRail from '@/app/components/modules/TrendingRail';
import YouTubeNewsSection from '@/app/components/modules/YouTubeNewsSection';
import ResponsiveAd from '@/app/components/modules/ResponsiveAd';
import { getLatestYouTubeVideos, YOUTUBE_CHANNEL_URL } from '@/lib/youtube';

export const metadata: Metadata = {
  title: 'हिंदी समाचार | Diarch News',
  description: 'भारत और दुनिया की ताज़ा खबरें हिंदी में। राजनीति, खेल, मनोरंजन, व्यापार और टेक्नोलॉजी समाचार।',
  alternates: { canonical: '/', languages: { 'en-IN': '/english', 'hi-IN': '/', 'x-default': '/' } },
  openGraph: { title: 'हिंदी समाचार | Diarch News', description: 'भारत और दुनिया की ताज़ा खबरें हिंदी में।', url: '/', locale: 'hi_IN', siteName: 'Diarch News', type: 'website' },
};

export default async function HindiHomePage() {
  const [articles, trendingTopics, youtubeVideos] = await Promise.all([
    getHindiArticles(24), getTrendingTopics(), getLatestYouTubeVideos(),
  ]);
  const [lead, ...rest] = articles;
  return (
    <div className="news-home" lang="hi">
      <div className="container-news">
        <div className="news-page-heading">
          <div><p className="news-eyebrow">DIARCH NEWS</p><h1>ताज़ा समाचार</h1></div>
        </div>
      </div>
      <HindiSubNav />
      {youtubeVideos.length > 0 ? <YouTubeNewsSection videos={youtubeVideos} /> : <div className="container-news py-4"><a className="youtube-channel-link" href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer">Watch Diarch News on YouTube →</a></div>}
      <div className="container-news">
        <TrendingRail topics={trendingTopics} />
        {lead ? (
          <section className="news-lead-grid" aria-label="प्रमुख समाचार">
            <StoryCard article={lead} variant="featured" showExcerpt priority />
            {rest.length > 0 && <div className="news-latest-panel"><h2 className="news-section-title">प्रमुख खबरें</h2>{rest.slice(0, 5).map(article => <HeadlineItem key={article._id} article={article} showSection showTime />)}</div>}
          </section>
        ) : <div className="news-empty"><h2>अभी कोई समाचार उपलब्ध नहीं है।</h2><p>ताज़ा खबरों के लिए कृपया बाद में देखें।</p></div>}
        <ResponsiveAd slotId="homepage-inline" />
        {rest.length > 5 && <section className="news-more-section"><h2 className="news-section-title">और खबरें</h2><div className="section-grid">{rest.slice(5, 14).map(article => <StoryCard key={article._id} article={article} />)}</div></section>}
        {rest.length > 14 && <section className="news-more-section"><h2 className="news-section-title">ताज़ा खबरें</h2><div className="news-headline-list">{rest.slice(14).map(article => <HeadlineItem key={article._id} article={article} showSection showTime />)}</div></section>}
      </div>
      {(rest.length > 5) && <div className="container-news"><ResponsiveAd slotId="homepage-footer-b" /></div>}
    </div>
  );
}
