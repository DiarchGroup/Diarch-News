'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Video } from '@/types/content';
import { getVideoImageUrl } from '@/lib/image';
import { FiPlay } from 'react-icons/fi';

interface VideoCardProps {
  video: Video;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function VideoCard({ video }: VideoCardProps) {
  const imageUrl = getVideoImageUrl(video, 480, 270);

  const handlePlay = (e: React.MouseEvent) => {
    // Intercept standard click routing for inline lightbox overlay
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('play-video', { detail: { video } }));
  };

  return (
    <article className="group shrink-0 w-64 sm:w-72">
      <Link
        href={`/videos/${video.slug}`}
        onClick={handlePlay}
        className="block"
      >
        <div className="card-image rounded-lg overflow-hidden aspect-video relative">
          <Image
            src={imageUrl}
            alt={video.thumbnail?.alt || video.title}
            fill
            sizes="(max-width: 640px) 256px, 288px"
            className="object-cover"
          />
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
            <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <FiPlay className="w-4 h-4 text-[var(--color-brand-crimson)] ml-0.5" fill="currentColor" />
            </div>
          </div>
          {/* Duration badge */}
          <span className="duration-badge">
            {formatDuration(video.duration)}
          </span>
        </div>

        <div className="mt-2.5">
          <h3 className="headline-compact text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-crimson)] transition-colors line-clamp-2">
            {video.title}
          </h3>
          {video.section && (
            <span
              className="text-xs font-semibold mt-1 inline-block"
              style={{ color: video.section.color }}
            >
              {video.section.name}
            </span>
          )}
        </div>
      </Link>
    </article>
  );
}
