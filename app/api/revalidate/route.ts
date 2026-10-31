import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

// Called by Sanity webhooks to trigger on-demand ISR revalidation.
// Webhook payload: { _type: "article"|"section"|"topic"|"video", slug?: { current: string }, section?: { slug: { current: string } } }
export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get('secret');

  if (!process.env.REVALIDATION_SECRET || secret !== process.env.REVALIDATION_SECRET) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
  }

  let body: { _type?: string; slug?: { current?: string }; section?: { slug?: { current?: string } } };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid JSON body' }, { status: 400 });
  }

  const { _type, slug } = body;
  const docSlug = slug?.current;

  try {
    // References in article projections can change when any content type changes.
    revalidateTag('content', { expire: 0 });
    switch (_type) {
      case 'article': {
        revalidatePath('/', 'page');
        if (docSlug) {
          const sectionSlug = body.section?.slug?.current;
          if (sectionSlug) {
            revalidatePath(`/${sectionSlug}/${docSlug}`, 'page');
            revalidatePath(`/${sectionSlug}`, 'page');
          }
        }
        revalidateTag('articles', {});
        break;
      }
      case 'section': {
        revalidatePath('/', 'page');
        if (docSlug) {
          revalidatePath(`/${docSlug}`, 'page');
        }
        revalidateTag('sections', {});
        break;
      }
      case 'topic': {
        revalidatePath('/', 'page');
        if (docSlug) {
          revalidatePath(`/topic/${docSlug}`, 'page');
        }
        revalidateTag('topics', {});
        break;
      }
      case 'video': {
        revalidatePath('/', 'page');
        revalidateTag('videos', {});
        break;
      }
      default: {
        revalidatePath('/', 'layout');
      }
    }

    return NextResponse.json({ revalidated: true, type: _type, slug: docSlug });
  } catch (err) {
    return NextResponse.json({ message: 'Revalidation failed', error: String(err) }, { status: 500 });
  }
}
