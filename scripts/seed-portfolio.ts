#!/usr/bin/env npx tsx
/**
 * One-time (idempotent) seed: upsert static portfolio content into MongoDB
 * and optionally upload local assets to Cloudflare R2.
 *
 * Usage:
 *   npx tsx scripts/seed-portfolio.ts --dry-run
 *   npx tsx scripts/seed-portfolio.ts
 *   npx tsx scripts/seed-portfolio.ts --skip-media
 *
 * Requires MONGO_URI. R2 env vars are required unless --skip-media or --dry-run.
 * Do NOT point this at production unless you intend to write portfolio_* docs.
 */
import { readFile } from 'fs/promises';
import path from 'path';

import { MongoClient } from 'mongodb';

import {
  SEED_ASSET_PATHS,
  STATIC_EXPERIENCE,
  STATIC_PROJECTS,
  STATIC_SITE,
} from '../src/lib/content/static';
import { COLLECTIONS } from '../src/lib/content/repository';
import type { ArtistItem, ProjectItem, SiteContent } from '../src/lib/content/types';
import { createR2Storage } from '../src/lib/storage/r2';

const ROOT = path.resolve(__dirname, '..');
const SITE_DOC_ID = 'main';

type Args = {
  dryRun: boolean;
  skipMedia: boolean;
};

function parseArgs(argv: string[]): Args {
  return {
    dryRun: argv.includes('--dry-run'),
    skipMedia: argv.includes('--skip-media'),
  };
}

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} is required`);
  return value;
}

function rewriteLocalPath(url: string, urlMap: Map<string, string>): string {
  if (!url) return url;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  const mapped = urlMap.get(url);
  return mapped || url;
}

async function uploadAssets(
  dryRun: boolean,
  skipMedia: boolean,
): Promise<Map<string, string>> {
  const urlMap = new Map<string, string>();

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

function applyMediaUrls(urlMap: Map<string, string>): {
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

async function seed() {
  const args = parseArgs(process.argv.slice(2));
  console.log(
    `Seed portfolio content (${args.dryRun ? 'dry-run' : 'write'}; media ${
      args.skipMedia ? 'skipped' : 'enabled'
    })`,
  );

  const mongoUri = requireEnv('MONGO_URI');
  const dbName = process.env.MONGODB_DB?.trim();

  const urlMap = await uploadAssets(args.dryRun, args.skipMedia);
  const { site, projects } = applyMediaUrls(urlMap);

  if (args.dryRun) {
    console.log('[dry-run] would upsert portfolio_site/_id=main');
    console.log(`[dry-run] would upsert ${STATIC_EXPERIENCE.length} portfolio_experience docs`);
    console.log(`[dry-run] would upsert ${projects.length} portfolio_projects docs`);
    console.log('[dry-run] no writes performed');
    return;
  }

  const client = new MongoClient(mongoUri);
  try {
    await client.connect();
    const db = dbName ? client.db(dbName) : client.db();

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
    console.log('Done. Only portfolio_* collections were touched.');
  } finally {
    await client.close();
  }
}

seed().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
