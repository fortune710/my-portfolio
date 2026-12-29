import {
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

import type { ObjectStorage, PresignedUpload, UploadResult } from './types';

function requiredEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}

export function isR2Configured(): boolean {
  return Boolean(
    requiredEnv('R2_ACCOUNT_ID') &&
      requiredEnv('R2_ACCESS_KEY_ID') &&
      requiredEnv('R2_SECRET_ACCESS_KEY') &&
      requiredEnv('R2_BUCKET') &&
      requiredEnv('R2_PUBLIC_BASE_URL'),
  );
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

function getPublicBaseUrl(): string {
  const base = requiredEnv('R2_PUBLIC_BASE_URL');
  if (!base) throw new Error('R2_PUBLIC_BASE_URL is not configured');
  return base.replace(/\/$/, '');
}

export function createR2Storage(): ObjectStorage {
  return {
    isConfigured() {
      return isR2Configured();
    },

    getPublicUrl(key: string) {
      return `${getPublicBaseUrl()}/${key.replace(/^\//, '')}`;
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
