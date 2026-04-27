import Image from 'next/image';
import { getPromoImageUrl } from '@/lib/image';
import { PromoCard as PromoCardType } from '@/types/content';

interface PromoCardProps {
  promo: PromoCardType;
}

export default function PromoCard({ promo }: PromoCardProps) {
  const imageUrl = getPromoImageUrl(promo, 600, 400);

  return (
    <article className="card relative group">
      <a href={promo.url} target="_blank" rel="noopener noreferrer sponsored" className="block">
        <div className="relative card-image aspect-[3/2]">
          <Image
            src={imageUrl}
            alt={promo.image?.alt || promo.title}
            fill
            sizes="(max-width: 640px) 100vw, 300px"
            className="object-cover"
          />
          {/* Sponsored label */}
          <div className="absolute top-2 right-2">
            <span className="bg-[var(--color-brand-gold)] text-white text-[0.625rem] font-bold tracking-wider px-1.5 py-0.5 rounded uppercase">
              Ad
            </span>
          </div>
        </div>
        <div className="p-3">
          <h3 className="headline-compact text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-crimson)] transition-colors line-clamp-2">
            {promo.title}
          </h3>
          <p className="text-xs text-[var(--color-text-tertiary)] mt-1">
            Sponsored by <span className="font-medium">{promo.sponsor}</span>
          </p>
        </div>
      </a>
    </article>
  );
}
