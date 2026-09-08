import type { MetadataRoute } from 'next';
import { getAbsoluteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/studio/', '/api/'],
    },
    sitemap: [getAbsoluteUrl('/sitemap.xml'), getAbsoluteUrl('/news-sitemap.xml')],
  };
}
