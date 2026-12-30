import {
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

import {
  buildPublicMediaUrl,
  getConfiguredPublicMediaBaseUrl,
  isValidPublicMediaBaseUrl,
} from './media-url';
import type { ObjectStorage, PresignedUpload, UploadResult } from './types';

function requiredEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}

/** Credentials + bucket are enough to talk to R2. Public base is optional. */
export function isR2Configured(): boolean {
  return Boolean(
    requiredEnv('R2_ACCOUNT_ID') &&
      requiredEnv('R2_ACCESS_KEY_ID') &&
      requiredEnv('R2_SECRET_ACCESS_KEY') &&
      requiredEnv('R2_BUCKET'),
  );
}

export function getR2PublicBaseUrlOrThrow(): string {
  const base = getConfiguredPublicMediaBaseUrl();
  if (!base) {
    throw new Error(
      'R2_PUBLIC_BASE_URL is missing or invalid. Do not use *.r2.cloudflarestorage.com — set a public custom domain (e.g. https://www.fortunealebiosu.dev) or pub-*.r2.dev. Without it, the app serves media via /media/* on this site.',
    );
  }
  return base;
}

function createS3Client(): S3Client {
  const accountId = requiredEnv('R2_ACCOUNT_ID');
  const accessKeyId = requiredEnv('R2_ACCESS_KEY_ID');
  const secretAccessKey = requiredEnv('R2_SECRET_ACCESS_KEY');

  if (!accountId || !accessKeyId || !secretAccessKey) {
    throw new Error('Cloudflare R2 credentials are not fully configured');
  }

  return new S3Client({
    region: 'auto',
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
    // AWS SDK >= 3.729 defaults to flexible checksums on PutObject. Presigning
    // runs with an empty body, so the signed CRC32 is for zero bytes and R2
    // rejects the browser PUT (often as an opaque CORS/network error).
    requestChecksumCalculation: 'WHEN_REQUIRED',
    responseChecksumValidation: 'WHEN_REQUIRED',
  });
}

function getBucket(): string {
  const bucket = requiredEnv('R2_BUCKET');
  if (!bucket) throw new Error('R2_BUCKET is not configured');
  return bucket;
}

export async function getR2Object(
  key: string,
): Promise<{ body: Uint8Array; contentType: string } | null> {
  if (!isR2Configured()) return null;
  const client = createS3Client();
  const bucket = getBucket();
  const normalizedKey = key.replace(/^\//, '');

  try {
    const result = await client.send(
      new GetObjectCommand({
        Bucket: bucket,
        Key: normalizedKey,
      }),
    );
    if (!result.Body) return null;
    const bytes = await result.Body.transformToByteArray();
    return {
      body: bytes,
      contentType: result.ContentType || 'application/octet-stream',
    };
  } catch {
    return null;
  }
}

export function createR2Storage(): ObjectStorage {
  return {
    isConfigured() {
      return isR2Configured();
    },

    getPublicUrl(key: string) {
      const normalizedKey = key.replace(/^\//, '');
      const configured = requiredEnv('R2_PUBLIC_BASE_URL');
      if (configured && !isValidPublicMediaBaseUrl(configured)) {
        console.warn(
          `[r2] Ignoring invalid R2_PUBLIC_BASE_URL (${configured}). Use a public custom domain or pub-*.r2.dev — not *.r2.cloudflarestorage.com. Falling back to /${normalizedKey}`,
        );
      }
      return buildPublicMediaUrl(normalizedKey);
    },

    async uploadObject(key, body, contentType): Promise<UploadResult> {
      const client = createS3Client();
      const bucket = getBucket();
      const normalizedKey = key.replace(/^\//, '');
      const buffer = Buffer.isBuffer(body) ? body : Buffer.from(body);

      await client.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: normalizedKey,
          Body: buffer,
          ContentType: contentType,
        }),
      );

      return {
        key: normalizedKey,
        url: this.getPublicUrl(normalizedKey),
        contentType,
        size: buffer.byteLength,
      };
    },

    async createPresignedUpload(
      key: string,
      contentType: string,
      expiresInSeconds = 900,
    ): Promise<PresignedUpload> {
      const client = createS3Client();
      const bucket = getBucket();
      const normalizedKey = key.replace(/^\//, '');

      const command = new PutObjectCommand({
        Bucket: bucket,
        Key: normalizedKey,
        ContentType: contentType,
      });

      const uploadUrl = await getSignedUrl(client, command, {
        expiresIn: expiresInSeconds,
        // Bind Content-Type so the browser must send the same header it claimed.
        signableHeaders: new Set(['content-type']),
      });

      return {
        key: normalizedKey,
        uploadUrl,
        publicUrl: this.getPublicUrl(normalizedKey),
        headers: { 'Content-Type': contentType },
        expiresIn: expiresInSeconds,
      };
    },

    async objectExists(key: string): Promise<boolean> {
      const client = createS3Client();
      const bucket = getBucket();
      try {
        await client.send(
          new HeadObjectCommand({
            Bucket: bucket,
            Key: key.replace(/^\//, ''),
          }),
        );
        return true;
      } catch {
        return false;
      }
    },
  };
}

let cachedStorage: ObjectStorage | null = null;

export function getObjectStorage(): ObjectStorage {
  if (!cachedStorage) {
    cachedStorage = createR2Storage();
  }
  return cachedStorage;
}

export function resetObjectStorageCache(): void {
  cachedStorage = null;
}
