import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FiPlay, FiCalendar, FiArrowLeft } from 'react-icons/fi';
import { formatIST } from '@/lib/date';
import MuxPlayer from '@mux/mux-player-react';
import { getVideoBySlug, getAllVideos } from '@/lib/content';
import VideoCard from '@/app/components/cards/VideoCard';

function toEmbedUrl(url: string): string {
  try {
    const u = new URL(url);
    // Already an embed URL
    if (u.pathname.startsWith('/embed/')) return url;
    // youtube.com/watch?v=ID or youtube.com/shorts/ID
    if (u.hostname.includes('youtube.com')) {
      const id = u.searchParams.get('v') || u.pathname.split('/').pop();
      if (id) return `https://www.youtube.com/embed/${id}?rel=0`;
    }
    // youtu.be/ID
    if (u.hostname === 'youtu.be') {
      const id = u.pathname.slice(1);
      if (id) return `https://www.youtube.com/embed/${id}?rel=0`;
    }
  } catch {
    // not a valid URL — return as-is
  }
  return url;
}

interface VideoPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const videos = await getAllVideos(50);
  return videos.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: VideoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const video = await getVideoBySlug(slug);
  if (!video) return {};
  return {
    title: video.title,
    description: video.description,
    alternates: { canonical: `/videos/${slug}` },
    openGraph: {
      title: video.title,
      description: video.description,
      type: 'video.other',
    },
  };
}

export default async function VideoPage({ params }: VideoPageProps) {
  const { slug } = await params;
  const [video, allVideos] = await Promise.all([
    getVideoBySlug(slug),
    getAllVideos(7),
  ]);

  if (!video) notFound();

  const muxPlaybackId = video.muxVideo?.playbackId;
  const embedUrl = video.embedUrl ? toEmbedUrl(video.embedUrl) : null;
  const related = allVideos.filter((v) => v.slug !== slug).slice(0, 6);

  return (
    <div className="container-news py-8">
      <Link
        href="/videos"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-crimson)] transition-colors mb-6"
      >
        <FiArrowLeft className="w-3.5 h-3.5" />
        All Videos
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main video */}
        <div className="lg:col-span-8">
          {/* Player */}
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-black">
            {muxPlaybackId ? (
              <MuxPlayer
                playbackId={muxPlaybackId}
                metadata={{ video_title: video.title }}
                className="w-full h-full"
              />
            ) : embedUrl ? (
              <iframe
                src={embedUrl}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full"
              />
            ) : null}
          </div>

          {/* Meta */}
          <div className="mt-4 space-y-3">
            {video.section && (
              <Link
                href={`/${video.section.slug}`}
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: video.section.color }}
              >
                {video.section.name}
              </Link>
            )}
            <h1 className="text-2xl lg:text-3xl font-bold text-[var(--color-text-primary)] leading-tight">
              {video.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-[var(--color-text-tertiary)]">
              <span className="flex items-center gap-1.5">
                <FiPlay className="w-3.5 h-3.5" />
                {Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, '0')}
              </span>
              <span className="flex items-center gap-1.5">
                <FiCalendar className="w-3.5 h-3.5" />
                {formatIST(video.publishedAt, 'd MMM yyyy')}
              </span>
            </div>
            {video.description && (
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                {video.description}
              </p>
            )}
            {video.topics && video.topics.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {video.topics.map((topic) => (
                  <Link
                    key={topic._id}
                    href={`/topic/${topic.slug}`}
                    className="chip"
                  >
                    {topic.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related videos sidebar */}
        {related.length > 0 && (
          <aside className="lg:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-4">
              More Videos
            </h2>
            <div className="flex flex-col gap-4">
              {related.map((v) => (
                <VideoCard key={v._id} video={v} />
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
