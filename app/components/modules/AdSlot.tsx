import Image from 'next/image';

interface AdSlotProps {
  slotId: string;
  width?: number;
  height?: number;
  className?: string;
  label?: string;
}

interface Creative {
  src: string;
  alt: string;
  href?: string;
}

// ponytail: static house ads keyed by slot size. Sizes with more than one
// creative rotate deterministically by slotId, so a page never shows the same
// ad twice. Upgrade path: move to Sanity docs when ads need scheduling/targeting.
const CREATIVES: Record<string, Creative[]> = {
  '300x100': [
    { src: '/ads/300x100.jpg', alt: 'Diarch Group — Vaidic Village, a mega township residential project. Call 9431006638', href: 'https://www.diarchhomes.com/' },
  ],
  '300x250': [
    { src: '/ads/300x250.jpg', alt: 'Diarch Go — free delivery grocery app. Download now', href: 'https://www.diarchgo.com' },
  ],
  '300x600': [
    { src: '/ads/300x600.jpg', alt: 'Vaidic Village Phase 1 & 2, Naubatpur Patna — from ₹2799/sqft. Call for booking', href: 'https://www.diarchhomes.com/' },
  ],
  '728x90': [
    { src: '/ads/728x90.jpg', alt: 'Diarch Go — एक क्लिक, और डिलीवरी क्विक! Download the app now', href: 'https://www.diarchgo.com' },
    { src: '/ads/728x90-b.jpg', alt: 'Diarch Go — hum बिहारी line नहीं lagate. Download the app now', href: 'https://www.diarchgo.com' },
  ],
  '970x90': [
    { src: '/ads/970x90.jpg', alt: 'Diarch Group — Vaidic Village Phase 1 & 2. Call for booking 9431006638', href: 'https://www.diarchhomes.com/' },
  ],
};

function pickCreative(slotId: string, size: string): Creative | undefined {
  const pool = CREATIVES[size];
  if (!pool?.length) return undefined;
  const hash = [...slotId].reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return pool[hash % pool.length];
}

export default function AdSlot({
  slotId,
  width = 300,
  height = 250,
  className = '',
  label = 'Advertisement',
}: AdSlotProps) {
  const creative = pickCreative(slotId, `${width}x${height}`);

  const image = creative && (
    <Image
      src={creative.src}
      alt={creative.alt}
      width={width}
      height={height}
      sizes={`(max-width: 768px) 100vw, ${width}px`}
      className="h-full w-full object-cover"
    />
  );

  return (
    <div
      className={`ad-slot ${creative ? 'ad-slot--filled' : ''} ${className}`}
      style={{
        width: '100%',
        maxWidth: `${width}px`,
        aspectRatio: `${width} / ${height}`,
        marginInline: 'auto', // not the margin shorthand: it would wipe parent space-y-* gaps
        // ponytail: inline so a filled slot never shows the placeholder chrome
        ...(creative ? { background: 'none', border: 'none', minHeight: 0 } : {}),
      }}
      id={`ad-${slotId}`}
      data-ad-slot={slotId}
      role="complementary"
      aria-label={label}
    >
      {creative ? (
        creative.href ? (
          <a href={creative.href} target="_blank" rel="noopener sponsored" className="block h-full w-full">
            {image}
          </a>
        ) : (
          image
        )
      ) : (
        <div className="flex flex-col items-center justify-center gap-1 text-[var(--color-text-tertiary)]">
          <span className="text-[0.625rem] font-semibold tracking-wider uppercase">{label}</span>
          <span className="text-[0.5rem]">{width} × {height}</span>
        </div>
      )}
    </div>
  );
}
