import { NextResponse } from 'next/server';

import { getR2Object, isR2Configured } from '@/lib/storage/r2';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type RouteContext = { params: { key: string[] } };

/**
 * Serve private R2 objects through the site domain (e.g.
 * https://www.fortunealebiosu.dev/media/trace.webp) so the browser never hits
 * the authenticated *.r2.cloudflarestorage.com API host.
 *
 * Object keys in the bucket are prefixed with `media/`.
 */
export async function GET(_request: Request, context: RouteContext) {
  if (!isR2Configured()) {
    return NextResponse.json({ error: 'Media storage is not configured' }, { status: 503 });
  }

  const parts = context.params.key || [];
  if (parts.length === 0) {
    return NextResponse.json({ error: 'Missing object key' }, { status: 400 });
  }

  const key = ['media', ...parts.map((p) => decodeURIComponent(p))].join('/');
  if (key.includes('..')) {
    return NextResponse.json({ error: 'Invalid key' }, { status: 400 });
  }

  const object = await getR2Object(key);
  if (!object) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return new NextResponse(Buffer.from(object.body), {
    status: 200,
    headers: {
      'Content-Type': object.contentType,
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  });
}
