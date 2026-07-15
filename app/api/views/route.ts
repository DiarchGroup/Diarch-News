import { NextResponse } from 'next/server';
import { createClient } from '@sanity/client';

const token = process.env.SANITY_WRITE_TOKEN;

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 't0lc5p3t',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
});

// GET ?slug= -> current view count, no write. Lets every visitor see the live
// total without the page being ISR-regenerated. ponytail: reuses the write client.
export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get('slug');
  if (!slug) {
    return NextResponse.json({ error: 'slug required' }, { status: 400 });
  }
  try {
    const views = await client.fetch<number | null>(
      `*[_type == "article" && slug.current == $slug][0].views`,
      { slug }
    );
    return NextResponse.json({ views: views ?? 0 });
  } catch {
    return NextResponse.json({ error: 'failed to read views' }, { status: 500 });
  }
}

// POST { slug } -> increments the article's view count, returns new total.
export async function POST(req: Request) {
  if (!token) {
    return NextResponse.json({ error: 'view tracking not configured' }, { status: 501 });
  }

  let slug: unknown;
  try {
    ({ slug } = await req.json());
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }
  if (typeof slug !== 'string' || !slug) {
    return NextResponse.json({ error: 'slug required' }, { status: 400 });
  }

  try {
    const id = await client.fetch<string | null>(
      `*[_type == "article" && slug.current == $slug][0]._id`,
      { slug }
    );
    if (!id) {
      return NextResponse.json({ error: 'article not found' }, { status: 404 });
    }

    const updated = await client
      .patch(id)
      .setIfMissing({ views: 0 })
      .inc({ views: 1 })
      .commit<{ views?: number }>();

    return NextResponse.json({ views: updated.views ?? 0 });
  } catch {
    return NextResponse.json({ error: 'failed to record view' }, { status: 500 });
  }
}
