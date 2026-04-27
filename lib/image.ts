import type { Article, PromoCard, SanityImage, Video } from '@/types/content';
import { getMockImageUrl } from '@/lib/mock-data';
import { urlForImage } from '@/lib/sanity';

function isValidSanityAssetRef(image: SanityImage | null | undefined) {
  const assetRef = image?.asset?._ref;
  return typeof assetRef === 'string' && assetRef.startsWith('image-');
}

function getSanityImageUrl(
  image: SanityImage | null | undefined,
  width: number,
  height: number
) {
  if (!isValidSanityAssetRef(image)) {
    return null;
  }

  return urlForImage(image)
    ?.width(width)
    .height(height)
    .fit('crop')
    .auto('format')
    .url() ?? null;
}

export function getArticleImageUrl(article: Article, width = 800, height = 500) {
  return getSanityImageUrl(article.heroImage, width, height) ?? getMockImageUrl(article._id, width, height);
}

export function getVideoImageUrl(video: Video, width = 480, height = 270) {
  return getSanityImageUrl(video.thumbnail, width, height) ?? getMockImageUrl(video._id, width, height);
}

export function getPromoImageUrl(promo: PromoCard, width = 600, height = 400) {
  return getSanityImageUrl(promo.image, width, height) ?? getMockImageUrl(promo._id, width, height);
}

export function getOpenGraphImageUrl(article: Article, width = 1200, height = 630) {
  return getSanityImageUrl(article.ogImage || article.heroImage, width, height) ?? getMockImageUrl(article._id, width, height);
}
