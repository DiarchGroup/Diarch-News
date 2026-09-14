import { NextResponse } from 'next/server';
import { getArticleById } from '@/lib/content';
import { decodeShortCode } from '@/lib/short-url';
import { getAbsoluteUrl } from '@/lib/site';

interface ShortUrlRouteProps {
  params: Promise<{ code: string }>;
}

export async function GET(_request: Request, { params }: ShortUrlRouteProps) {
  const { code } = await params;
  const id = decodeShortCode(code);
  const article = id ? await getArticleById(id) : null;

  if (!article) {
    return new NextResponse('Short URL not found', { status: 404 });
  }

  const path = article.language === 'hi'
    ? `/hindi/${article.section.slug}/${article.slug}`
    : `/${article.section.slug}/${article.slug}`;

  return NextResponse.redirect(getAbsoluteUrl(path), 308);
}
