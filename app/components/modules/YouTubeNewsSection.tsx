'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiPlay, FiYoutube } from 'react-icons/fi';
import { formatDistanceToNow } from 'date-fns';
import { YOUTUBE_CHANNEL_URL, type YouTubeVideo } from '@/lib/youtube';

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

// English on both editions, matching article cards.
const t = { latest: 'Latest', heading: 'Diarch News Videos', upNext: 'Up next', subscribe: 'Subscribe', play: 'Play' };
const ago = (date: string) => formatDistanceToNow(new Date(date), { addSuffix: true });

export default function YouTubeNewsSection({ videos }: { videos: YouTubeVideo[] }) {
  const [activeId, setActiveId] = useState(videos[0].id);
  // Iframe only mounts after a click, so the homepage doesn't pay for YouTube's player on load.
  const [playing, setPlaying] = useState(false);
  const active = videos.find((video) => video.id === activeId) ?? videos[0];

  const play = (id: string) => {
    setActiveId(id);
    setPlaying(true);
  };

  return (
    <section className="container-news py-6 border-t border-[var(--color-border)]" aria-label="Latest videos from Diarch News">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 bg-[var(--color-breaking)] text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
            <span className="w-2 h-2 bg-white rounded-full badge-breaking" />
            {t.latest}
          </span>
          <h2 className="text-base sm:text-lg whitespace-nowrap font-bold text-[var(--color-text-primary)]">{t.heading}</h2>
        </div>
        <a
          href={`${YOUTUBE_CHANNEL_URL}?sub_confirmation=1`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Subscribe to Diarch News on YouTube"
          className="flex items-center gap-1.5 bg-[#FF0000] hover:bg-[#CC0000] text-white text-xs font-bold px-3 py-1.5 rounded-full transition-colors"
        >
          <FiYoutube className="w-4 h-4" />
          <span className="hidden sm:inline">{t.subscribe}</span>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main player */}
        <div className="lg:col-span-6">
          <div className="relative aspect-video rounded-xl overflow-hidden bg-black">
            {playing ? (
              <iframe
                key={active.id}
                src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0`}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              <button
                type="button"
                onClick={() => play(active.id)}
                className="group absolute inset-0 w-full h-full"
                aria-label={`${t.play}: ${active.title}`}
              >
                <Image
                  src={thumb(active.id)}
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/diarch-news-logo.png'; }}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-[#FF0000] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <FiPlay className="w-5 h-5 text-white ml-1" fill="currentColor" />
                  </span>
                </span>
              </button>
            )}
          </div>
          <h3 className="mt-3 text-lg lg:text-xl font-bold leading-snug text-[var(--color-text-primary)]">
            <a href={`https://www.youtube.com/watch?v=${encodeURIComponent(active.id)}`} target="_blank" rel="noopener noreferrer" className="hover:underline">{active.title}</a>
          </h3>
          <p className="mt-1 text-xs text-[var(--color-text-tertiary)]" suppressHydrationWarning>{ago(active.publishedAt)}</p>
        </div>

        {/* Up next */}
        <div className="lg:col-span-6 flex flex-col min-h-0">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-3">{t.upNext}</h3>
          <ul className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto lg:max-h-[22rem] pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pr-1 scrollbar-hide">
            {videos.filter((video) => video.id !== active.id).map((video) => (
              <li key={video.id} className="shrink-0 w-56 lg:w-auto">
                <button
                  type="button"
                  onClick={() => play(video.id)}
                  className="group flex flex-col lg:flex-row gap-3 text-left w-full"
                >
                  <span className="relative block aspect-video w-full lg:w-36 shrink-0 rounded-md overflow-hidden bg-black">
                    <Image src={thumb(video.id)} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/diarch-news-logo.png'; }} alt="" fill sizes="(max-width: 1024px) 224px, 144px" className="object-cover" />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                      <FiPlay className="w-5 h-5 text-white" fill="currentColor" />
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="headline-compact line-clamp-3 text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-crimson)] transition-colors">
                      {video.title}
                    </span>
                    <span className="block mt-1 text-[11px] text-[var(--color-text-tertiary)]" suppressHydrationWarning>{ago(video.publishedAt)}</span>
                  </span>
                </button>
                <a href={`https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}`} target="_blank" rel="noopener noreferrer" className="inline-block mt-1 text-xs text-[var(--color-text-secondary)] underline">Watch on YouTube</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
