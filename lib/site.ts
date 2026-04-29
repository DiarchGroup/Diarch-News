const DEFAULT_SITE_URL = 'https://www.diarchnews.com';

export function getSiteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;
  return url.trim().replace(/\/+$/, '');
}

export function getAbsoluteUrl(path = '/') {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${getSiteUrl()}${normalizedPath}`;
}
