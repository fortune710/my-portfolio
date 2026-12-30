/**
 * Shared portfolio seed: upload static assets to R2 (optional) and upsert
 * portfolio_* documents into MongoDB. Used by the CLI and production auto-seed.
 */
import { readFile } from 'fs/promises';
import path from 'path';

import { MongoClient, type Db } from 'mongodb';

import { COLLECTIONS } from '../../src/lib/content/repository';
import {
  SEED_ASSET_PATHS,
  STATIC_EXPERIENCE,
  STATIC_PROJECTS,
  STATIC_SITE,
} from '../../src/lib/content/static';
import type { ArtistItem, ProjectItem, SiteContent } from '../../src/lib/content/types';
import { getMongoUri } from '../../src/lib/db/mongodb';
import { createR2Storage, isR2Configured } from '../../src/lib/storage/r2';

export const SITE_DOC_ID = 'main';
export const SEED_META_COLLECTION = 'portfolio_meta';
export const SEED_META_ID = 'bootstrap_seed';

const ROOT = path.resolve(__dirname, '../..');

export type SeedOptions = {
  dryRun?: boolean;
  skipMedia?: boolean;
  /** When set, reuse an open Db instead of connecting via MONGO_URI. */
  db?: Db;
};

export type SeedResult = {
  dryRun: boolean;
  skipMedia: boolean;
  siteUpserted: boolean;
  experienceCount: number;
  projectCount: number;
  mediaMapped: number;
};

function rewriteLocalPath(url: string, urlMap: Map<string, string>): string {
  if (!url) return url;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return urlMap.get(url) || url;
}

export async function uploadSeedAssets(options: {
  dryRun?: boolean;
  skipMedia?: boolean;
}): Promise<Map<string, string>> {
  const urlMap = new Map<string, string>();
  const { dryRun = false, skipMedia = false } = options;

  if (skipMedia) {
    console.log('Skipping media uploads (--skip-media). Keeping local /assets paths.');
    return urlMap;
  }

  const storage = createR2Storage();
  if (!storage.isConfigured()) {
    if (dryRun) {
      console.log('[dry-run] R2 is not fully configured; would skip or fail media upload.');
      return urlMap;
    }
    throw new Error(
      'R2 is not configured. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_PUBLIC_BASE_URL — or pass --skip-media.',
    );
  }

  for (const asset of SEED_ASSET_PATHS) {
    const absolute = path.join(ROOT, asset.localPath);
    const publicPath = '/' + asset.localPath.replace(/^public\//, '');

    if (dryRun) {
      const wouldUrl = storage.getPublicUrl(asset.key);
      console.log(`[dry-run] upload ${asset.localPath} -> ${asset.key} (${wouldUrl})`);
      urlMap.set(publicPath, wouldUrl);
      continue;
    }

    const exists = await storage.objectExists(asset.key);
    if (exists) {
      const url = storage.getPublicUrl(asset.key);
      console.log(`exists  ${asset.key}`);
      urlMap.set(publicPath, url);
      continue;
    }

    const body = await readFile(absolute);
    const result = await storage.uploadObject(asset.key, body, asset.contentType);
    console.log(`uploaded ${asset.key}`);
    urlMap.set(publicPath, result.url);
  }

  return urlMap;
}

export function applyMediaUrls(urlMap: Map<string, string>): {
  site: SiteContent;
  projects: ProjectItem[];
} {
  const artists: ArtistItem[] = STATIC_SITE.artists.map((a) => ({
    ...a,
    image: rewriteLocalPath(a.image, urlMap),
  }));

  const site: SiteContent = {
    ...STATIC_SITE,
    now: {
      ...STATIC_SITE.now,
      image: rewriteLocalPath(STATIC_SITE.now.image, urlMap),
    },
    artists,
  };

  const projects = STATIC_PROJECTS.map((p) => ({
    ...p,
    image: rewriteLocalPath(p.image, urlMap),
    logo: rewriteLocalPath(p.logo, urlMap),
  }));

  return { site, projects };
}

export async function upsertPortfolioContent(
  db: Db,
  site: SiteContent,
  projects: ProjectItem[],
): Promise<void> {
  await db.collection<{ _id: string }>(COLLECTIONS.site).updateOne(
    { _id: SITE_DOC_ID },
    {
      $set: {
        ...site,
        updatedAt: new Date(),
        seededAt: new Date(),
      },
    },
    { upsert: true },
  );
  console.log(`upserted ${COLLECTIONS.site}/${SITE_DOC_ID}`);

  for (const item of STATIC_EXPERIENCE) {
    await db.collection(COLLECTIONS.experience).updateOne(
      { id: item.id },
      { $set: { ...item, updatedAt: new Date() } },
      { upsert: true },
    );
  }
  console.log(`upserted ${STATIC_EXPERIENCE.length} ${COLLECTIONS.experience} docs`);

  for (const item of projects) {
    await db.collection(COLLECTIONS.projects).updateOne(
      { id: item.id },
      { $set: { ...item, updatedAt: new Date() } },
      { upsert: true },
    );
  }
  console.log(`upserted ${projects.length} ${COLLECTIONS.projects} docs`);
}

/** Full seed: media (unless skipped) + Mongo upserts. */
export async function runPortfolioSeed(options: SeedOptions = {}): Promise<SeedResult> {
  const dryRun = Boolean(options.dryRun);
  const skipMedia = Boolean(options.skipMedia);

  console.log(
    `Seed portfolio content (${dryRun ? 'dry-run' : 'write'}; media ${
      skipMedia ? 'skipped' : 'enabled'
    })`,
  );

  const urlMap = await uploadSeedAssets({ dryRun, skipMedia });
  const { site, projects } = applyMediaUrls(urlMap);

  if (dryRun) {
    console.log('[dry-run] would upsert portfolio_site/_id=main');
    console.log(`[dry-run] would upsert ${STATIC_EXPERIENCE.length} portfolio_experience docs`);
    console.log(`[dry-run] would upsert ${projects.length} portfolio_projects docs`);
    console.log('[dry-run] no writes performed');
    return {
      dryRun: true,
      skipMedia,
      siteUpserted: false,
      experienceCount: STATIC_EXPERIENCE.length,
      projectCount: projects.length,
      mediaMapped: urlMap.size,
    };
  }

  if (options.db) {
    await upsertPortfolioContent(options.db, site, projects);
  } else {
    const mongoUri = getMongoUri();
    if (!mongoUri) throw new Error('MONGO_URI (or MONGODB_URI) is required');
    const dbName = process.env.MONGODB_DB?.trim();
    const client = new MongoClient(mongoUri);
    try {
      await client.connect();
      const db = dbName ? client.db(dbName) : client.db();
      await upsertPortfolioContent(db, site, projects);
    } finally {
      await client.close();
    }
  }

  console.log('Done. Only portfolio_* collections were touched.');
  return {
    dryRun: false,
    skipMedia,
    siteUpserted: true,
    experienceCount: STATIC_EXPERIENCE.length,
    projectCount: projects.length,
    mediaMapped: urlMap.size,
  };
}

export function areSeedCredentialsReady(): { mongo: boolean; r2: boolean } {
  return {
    mongo: Boolean(getMongoUri()),
    r2: isR2Configured(),
  };
}
