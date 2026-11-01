import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/types/content';
import { getArticleImageUrl } from '@/lib/image';
import Badge from '../ui/Badge';
import { formatDistanceToNow } from 'date-fns';

interface StoryCardProps {
  article: Article;
  variant?: 'standard' | 'compact' | 'horizontal' | 'featured';
  showImage?: boolean;
  showExcerpt?: boolean;
  imageAspect?: string;
  priority?: boolean;
}

function articleHref(article: Article): string {
  return article.language === 'hi'
    ? `/hindi/${article.section.slug}/${article.slug}`
    : `/${article.section.slug}/${article.slug}`;
}

export default function StoryCard({
  article,
  variant = 'standard',
  showImage = true,
  showExcerpt = false,
  imageAspect = 'aspect-[16/10]',
  priority = false,
}: StoryCardProps) {
  const imageUrl = getArticleImageUrl(
    article,
    variant === 'compact' ? 400 : 600,
    variant === 'compact' ? 250 : 375
  );
  const timeAgo = formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true });

  if (variant === 'horizontal') {
    return (
      <article className="group">
        <Link
          href={articleHref(article)}
          className="flex gap-3 sm:gap-4"
        >
          {showImage && (
            <div className="w-28 sm:w-36 shrink-0 card-image rounded-lg overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src={imageUrl}
                  alt={article.heroImage?.alt || article.title}
                  fill
                  sizes="(max-width: 640px) 112px, 144px"
                  className="object-cover"
                  priority={priority}
                />
              </div>
            </div>
          )}
          <div className="flex-1 min-w-0 py-0.5">
            <Badge
              label={article.language === 'hi' ? (article.section.hindiName ?? article.section.name) : article.section.name}
              color={article.section.color}
              size="sm"
            />
            <h3 className="headline-compact mt-1.5 text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-crimson)] transition-colors line-clamp-2">
              {article.title}
            </h3>
            <div className="flex items-center gap-2 mt-1.5 text-xs text-[var(--color-text-tertiary)]">
              <time dateTime={article.publishedAt}>{timeAgo}</time>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === 'featured') {
    return (
      <article className="card featured-card group">
        <Link href={articleHref(article)} className="block">
          {showImage && (
            <div className={`relative card-image ${imageAspect}`}>
              <Image
                src={imageUrl}
                alt={article.heroImage?.alt || article.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover"
                priority={priority}
              />
              <div className="absolute top-3 left-3">
                <Badge
                  label={article.language === 'hi' ? (article.section.hindiName ?? article.section.name) : article.section.name}
                  color={article.section.color}
                  variant="filled"
                />
              </div>
            </div>
          )}
          <div className="p-4">
            <h3 className="headline-lead text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-crimson)] transition-colors line-clamp-3">
              {article.title}
            </h3>
            {showExcerpt && (
              <p className="text-sm text-[var(--color-text-secondary)] mt-2 line-clamp-2">
                {article.excerpt}
              </p>
            )}
            <div className="flex items-center gap-2 mt-3 text-xs text-[var(--color-text-tertiary)]">
              <span className="font-medium text-[var(--color-text-secondary)]">{article.author.name}</span>
              <span>•</span>
              <time dateTime={article.publishedAt}>{timeAgo}</time>
              {article.readingTime && (
                <>
                  <span>•</span>
                  <span>{article.readingTime} min read</span>
                </>
              )}
            </div>
          </div>
        </Link>
      </article>
    );
  }

  // Standard and Compact variants
  return (
    <article className="card group">
      <Link href={articleHref(article)} className="block">
        {showImage && (
          <div className={`relative card-image ${variant === 'compact' ? 'aspect-[16/10]' : imageAspect}`}>
            <Image
              src={imageUrl}
              alt={article.heroImage?.alt || article.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              priority={priority}
            />
          </div>
        )}
        <div className={`${variant === 'compact' ? 'p-3' : 'p-4'}`}>
          <Badge
            label={article.language === 'hi' ? (article.section.hindiName ?? article.section.name) : article.section.name}
            color={article.section.color}
            size={variant === 'compact' ? 'sm' : 'md'}
          />
          <h3
            className={`${
              variant === 'compact' ? 'headline-compact' : 'headline-card'
            } mt-1.5 text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-crimson)] transition-colors line-clamp-2`}
          >
            {article.title}
          </h3>
          {showExcerpt && variant !== 'compact' && (
            <p className="text-sm text-[var(--color-text-secondary)] mt-1.5 line-clamp-2">
              {article.excerpt}
            </p>
          )}
          <div className="flex items-center gap-2 mt-2 text-xs text-[var(--color-text-tertiary)]">
            <time dateTime={article.publishedAt}>{timeAgo}</time>
            {article.readingTime && variant !== 'compact' && (
              <>
                <span>•</span>
                <span>{article.readingTime} min read</span>
              </>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
