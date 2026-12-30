#!/usr/bin/env npx tsx
/**
 * Rewrite portfolio_* media fields that still point at the private R2 S3 API
 * host (*.r2.cloudflarestorage.com) to browser-safe public URLs.
 *
 * Safe to run on every production build. Does not change the bootstrap_seed lock.
 */
import { MongoClient } from 'mongodb';

import { COLLECTIONS } from '../src/lib/content/repository';
import { getMongoUri } from '../src/lib/db/mongodb';
import { normalizeMediaUrl } from '../src/lib/storage/media-url';

function log(message: string): void {
  console.log(`[repair-media] ${message}`);
}

function rewriteStringField(
  doc: Record<string, unknown>,
  field: string,
): boolean {
  const value = doc[field];
  if (typeof value !== 'string' || !value) return false;
  const next = normalizeMediaUrl(value);
  if (next === value) return false;
  doc[field] = next;
  return true;
}

export async function repairPortfolioMediaUrls(): Promise<number> {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') {
    log(`skip: VERCEL_ENV=${process.env.VERCEL_ENV}`);
    return 0;
  }

  const mongoUri = getMongoUri();
  if (!mongoUri) {
    log('skip: MONGO_URI / MONGODB_URI not configured');
    return 0;
  }

  const client = new MongoClient(mongoUri, {
    maxPoolSize: 3,
    serverSelectionTimeoutMS: 8000,
  });

  let updated = 0;
  try {
    await client.connect();
    const dbName = process.env.MONGODB_DB?.trim();
    const db = dbName ? client.db(dbName) : client.db();

    const siteCol = db.collection<{ _id: string } & Record<string, unknown>>(COLLECTIONS.site);
    const site = await siteCol.findOne({ _id: 'main' });
    if (site) {
      const doc = { ...site } as Record<string, unknown>;
      let dirty = false;
      const now = (doc.now as Record<string, unknown> | undefined) || undefined;
      if (now) {
        dirty = rewriteStringField(now, 'image') || dirty;
        dirty = rewriteStringField(now, 'videoUrl') || dirty;
        doc.now = now;
      }
      const artists = Array.isArray(doc.artists) ? [...(doc.artists as Record<string, unknown>[])] : [];
      doc.artists = artists.map((artist) => {
        const copy = { ...artist };
        if (rewriteStringField(copy, 'image')) dirty = true;
        return copy;
      });
      if (dirty) {
        await siteCol.updateOne(
          { _id: 'main' },
          { $set: { now: doc.now, artists: doc.artists, updatedAt: new Date() } },
        );
        updated += 1;
        log('rewrote portfolio_site/main media URLs');
      }
    }

    const projects = await db.collection(COLLECTIONS.projects).find({}).toArray();
    for (const project of projects) {
      const doc = { ...project } as Record<string, unknown>;
      let dirty = false;
      dirty = rewriteStringField(doc, 'image') || dirty;
      dirty = rewriteStringField(doc, 'logo') || dirty;
      dirty = rewriteStringField(doc, 'videoUrl') || dirty;
      if (!dirty) continue;
      await db.collection(COLLECTIONS.projects).updateOne(
        { _id: project._id },
        {
          $set: {
            image: doc.image,
            logo: doc.logo,
            videoUrl: doc.videoUrl,
            updatedAt: new Date(),
          },
        },
      );
      updated += 1;
      log(`rewrote project ${String(doc.id || project._id)}`);
    }
  } finally {
    await client.close().catch(() => undefined);
  }

  if (updated === 0) log('no broken R2 API media URLs found');
  else log(`updated ${updated} document(s)`);
  return updated;
}

async function main(): Promise<void> {
  try {
    await repairPortfolioMediaUrls();
  } catch (error) {
    console.error(
      '[repair-media] unexpected error (continuing build):',
      error instanceof Error ? error.message : error,
    );
  }
}

const invokedDirectly =
  typeof process.argv[1] === 'string' &&
  /repair-media-urls\.(ts|js|mjs|cjs)$/.test(process.argv[1]);

if (invokedDirectly) {
  void main();
}
