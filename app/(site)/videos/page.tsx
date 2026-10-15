import type { Metadata } from 'next';
import { FiPlay } from 'react-icons/fi';
import { getAllVideos } from '@/lib/content';
import VideoCard from '@/app/components/cards/VideoCard';

export const metadata: Metadata = {
  title: 'Videos',
  alternates: { canonical: '/videos' },
  description: 'Watch the latest news videos from Diarch News.',
};

export default async function VideosPage() {
  const videos = await getAllVideos(24);

  return (
    <div className="container-news py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-9 h-9 rounded-full bg-[var(--color-brand-crimson)] flex items-center justify-center">
          <FiPlay className="w-4 h-4 text-white ml-0.5" fill="white" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Videos</h1>
      </div>

      {videos.length === 0 ? (
        <p className="text-[var(--color-text-secondary)]">No videos published yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {videos.map((video) => (
            <VideoCard key={video._id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
}
