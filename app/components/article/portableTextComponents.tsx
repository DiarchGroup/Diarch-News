import Image from 'next/image';
import type { PortableTextComponents } from '@portabletext/react';
import { urlForImage } from '@/lib/sanity';

interface BodyImageValue {
  _type: 'image';
  asset?: { _ref?: string };
  alt?: string;
  caption?: string;
}

// Sanity asset refs encode natural dimensions, e.g.
// "image-<hash>-1920x1080-jpg". Parse them so we can render with the
// correct aspect ratio instead of guessing.
function getRefDimensions(ref: string | undefined) {
  if (!ref) return null;
  const match = ref.match(/-(\d+)x(\d+)-/);
  if (!match) return null;
  return { width: Number(match[1]), height: Number(match[2]) };
}

function BodyImage({ value }: { value: BodyImageValue }) {
  const ref = value.asset?._ref;
  if (!ref || !ref.startsWith('image-')) return null;

  const dimensions = getRefDimensions(ref) ?? { width: 1200, height: 800 };
  const src = urlForImage(value)
    ?.width(1200)
    .fit('max')
    .auto('format')
    .url();

  if (!src) return null;

  return (
    <figure className="my-6 -mx-4 sm:mx-0">
      <Image
        src={src}
        alt={value.alt || value.caption || ''}
        width={dimensions.width}
        height={dimensions.height}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"
        className="w-full h-auto rounded-none sm:rounded-xl"
      />
      {value.caption && (
        <figcaption className="text-xs text-[var(--color-text-tertiary)] mt-2 text-center px-4 sm:px-0">
          {value.caption}
        </figcaption>
      )}
    </figure>
  );
}

export const portableTextComponents: PortableTextComponents = {
  types: {
    image: BodyImage,
  },
};
