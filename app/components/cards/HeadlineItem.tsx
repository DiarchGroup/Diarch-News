import Link from 'next/link';
import { Article } from '@/types/content';
import { formatDistanceToNow } from 'date-fns';

interface HeadlineItemProps {
  article: Article;
  showIndex?: boolean;
  index?: number;
  showSection?: boolean;
  showTime?: boolean;
}

function articleHref(article: Article): string {
  return article.language === 'hi'
    ? `/hindi/${article.section.slug}/${article.slug}`
    : `/${article.section.slug}/${article.slug}`;
}

export default function HeadlineItem({
  article,
  showIndex = false,
  index = 0,
  showSection = true,
  showTime = true,
}: HeadlineItemProps) {
  const timeAgo = formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true });

  return (
    <article className="group py-3 border-b border-[var(--color-border)] last:border-b-0">
      <Link
        href={articleHref(article)}
        className="flex gap-3"
      >
        {showIndex && (
          <span className="text-2xl font-black text-[var(--color-border-strong)] group-hover:text-[var(--color-brand-crimson)] transition-colors shrink-0 w-8 text-center tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}

        <div className="flex-1 min-w-0">
          <h4 className="headline-compact text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-crimson)] transition-colors line-clamp-2">
            {article.title}
          </h4>
          <div className="flex items-center gap-2 mt-1 text-xs text-[var(--color-text-tertiary)]">
            {showSection && (
              <>
                <span
                  className="font-semibold"
                  style={{ color: article.section.color }}
                >
                  {article.language === 'hi' ? (article.section.hindiName ?? article.section.name) : article.section.name}
                </span>
                <span>•</span>
              </>
            )}
            {showTime && <time dateTime={article.publishedAt}>{timeAgo}</time>}
          </div>
        </div>
      </Link>
    </article>
  );
}
