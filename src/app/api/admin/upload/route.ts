import { NextResponse } from 'next/server';

import { isAdminAuthenticated } from '@/lib/auth/session';
import { getObjectStorage, isR2Configured } from '@/lib/storage/r2';
import { slugify } from '@/lib/content/repository';

const MAX_DIRECT_UPLOAD_BYTES = 4 * 1024 * 1024; // stay under typical serverless body limits
const ALLOWED_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
  'video/mp4',
  'video/webm',
  'video/quicktime',
]);

function buildObjectKey(filename: string, folder: string): string {
  const safeName = slugify(filename.replace(/\.[^.]+$/, '')) || 'upload';
  const ext = filename.includes('.') ? filename.split('.').pop()?.toLowerCase() : 'bin';
  const stamp = Date.now().toString(36);
  return `media/${folder}/${safeName}-${stamp}.${ext || 'bin'}`;
}

/**
 * POST multipart: small image uploads proxied through the server.
 * POST JSON { filename, contentType, size?, folder? }: returns a presigned R2 PUT URL
 * so large videos bypass the hosting platform request body limit.
 */
export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!isR2Configured()) {
    return NextResponse.json(
      { error: 'Object storage (R2) is not configured.' },
      { status: 503 },
    );
  }

  const storage = getObjectStorage();
  const contentTypeHeader = request.headers.get('content-type') || '';

  if (contentTypeHeader.includes('application/json')) {
    const body = (await request.json()) as {
      filename?: string;
      contentType?: string;
      size?: number;
      folder?: string;
    };

    const filename = body.filename?.trim();
    const contentType = body.contentType?.trim();
    const folder = body.folder?.trim() || 'uploads';

    if (!filename || !contentType) {
      return NextResponse.json(
        { error: 'filename and contentType are required' },
        { status: 400 },
      );
    }

    if (!ALLOWED_TYPES.has(contentType)) {
      return NextResponse.json({ error: 'Unsupported media type' }, { status: 400 });
    }

    const key = buildObjectKey(filename, folder);
    const presigned = await storage.createPresignedUpload(key, contentType);
    return NextResponse.json({
      mode: 'presigned',
      ...presigned,
      maxRecommendedDirectBytes: MAX_DIRECT_UPLOAD_BYTES,
    });
  }

  const form = await request.formData();
  const file = form.get('file');
  const folder = form.get('folder')?.toString() || 'uploads';

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: 'file is required' }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json({ error: 'Unsupported media type' }, { status: 400 });
  }

  if (file.size > MAX_DIRECT_UPLOAD_BYTES) {
    const key = buildObjectKey(file.name, folder);
    const presigned = await storage.createPresignedUpload(key, file.type);
    return NextResponse.json(
      {
        error: 'File too large for direct upload; use the presigned URL.',
        mode: 'presigned',
        ...presigned,
      },
      { status: 413 },
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const key = buildObjectKey(file.name, folder);
  const result = await storage.uploadObject(key, buffer, file.type);
  return NextResponse.json({ mode: 'direct', ...result });
}
