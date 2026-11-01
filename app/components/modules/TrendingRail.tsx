import Link from 'next/link';
import { Topic } from '@/types/content';
import { FiTrendingUp } from 'react-icons/fi';

interface TrendingRailProps {
  topics: Topic[];
  title?: string;
}

export default function TrendingRail({ topics, title = 'Trending Now' }: TrendingRailProps) {
  if (topics.length === 0) return null;

  return (
    <section className="py-4" aria-label="Trending topics">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex items-center gap-1.5 shrink-0">
          <FiTrendingUp className="w-4 h-4 text-[var(--color-brand-crimson)]" />
          <h2 className="headline-section text-[var(--color-brand-crimson)]">
            {title}
          </h2>
        </div>
        <div className="h-px flex-1 bg-[var(--color-border)]" />
      </div>

      <div className="chip-rail">
        {topics.map((topic) => (
          <Link
            key={topic._id}
            href={`/topic/${topic.slug}`}
            className="chip"
          >
            # {topic.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
