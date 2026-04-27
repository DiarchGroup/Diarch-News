import { Video } from '@/types/content';
import VideoCard from '../cards/VideoCard';
import { FiPlay, FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';

interface VideoRailProps {
  videos: Video[];
  title?: string;
}

export default function VideoRail({ videos, title = 'Watch Now' }: VideoRailProps) {
  return (
    <section className="py-6" aria-label="Video content">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[var(--color-brand-crimson)] flex items-center justify-center">
            <FiPlay className="w-3.5 h-3.5 text-white ml-0.5" fill="white" />
          </div>
          <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
            {title}
          </h2>
        </div>
        <Link
          href="/videos"
          className="flex items-center gap-1 text-xs font-semibold text-[var(--color-brand-crimson)] hover:gap-2 transition-all"
        >
          All Videos
          <FiArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Scrollable rail */}
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
        {videos.map((video) => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    </section>
  );
}
