import Link from 'next/link';
import Image from 'next/image';
import { Article } from '@/types/content';
import { getArticleImageUrl } from '@/lib/image';
import Badge from '../ui/Badge';
import { formatDistanceToNow } from 'date-fns';

interface HeroCardProps {
  article: Article;
}

export default function HeroCard({ article }: HeroCardProps) {
  const imageUrl = getArticleImageUrl(article, 1200, 675);
  const timeAgo = formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true });

  return (
    <article className="relative group">
      <Link
        href={`/${article.section.slug}/${article.slug}`}
        className="block relative rounded-xl overflow-hidden aspect-[16/9] lg:aspect-[2/1] transition-all duration-500 transform group-hover:-translate-y-1.5 group-hover:scale-[1.003] shadow-[var(--shadow-card)] group-hover:shadow-[var(--shadow-card-hover)] border border-[var(--color-border)] dark:border-white/5"
      >
        {/* Background Image */}
        <Image
          src={imageUrl}
          alt={article.heroImage?.alt || article.title}
          fill
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-black/10" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-8">
          <div className="flex items-center gap-2 mb-3">
            <Badge
              label={article.section.name}
              color={article.section.color}
              variant="outline"
            />
            {article.isBreaking && (
              <Badge label="BREAKING" color="var(--color-breaking)" variant="filled" pulse />
            )}
          </div>

          <h1 className="headline-hero text-white mb-3 max-w-3xl">
            {article.title}
          </h1>

          <p className="text-sm lg:text-base text-white/80 line-clamp-2 max-w-2xl mb-3">
            {article.excerpt}
          </p>

          <div className="flex items-center gap-3 text-xs text-white/60">
            <span className="font-medium text-white/80">{article.author.name}</span>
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
