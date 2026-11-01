import { createClient } from 'next-sanity';
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';

const useSanity = process.env.NEXT_PUBLIC_USE_SANITY === 'true' ||
  (process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_USE_SANITY === undefined);
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
  (process.env.NODE_ENV === 'production' ? 't0lc5p3t' : undefined);
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01';

export const sanityConfig = {
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: 'published',
} as const;

export const hasSanityConfig = useSanity && Boolean(projectId && dataset);

export const sanityClient = hasSanityConfig
  ? createClient(sanityConfig)
  : null;

const imageBuilder = hasSanityConfig && sanityClient
  ? createImageUrlBuilder(sanityClient)
  : null;

export function urlForImage(source: SanityImageSource | null | undefined) {
  if (!imageBuilder || !source) {
    return null;
  }

  return imageBuilder.image(source);
}
