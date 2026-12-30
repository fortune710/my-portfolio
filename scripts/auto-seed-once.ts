#!/usr/bin/env npx tsx
/**
 * Production-only, at-most-once bootstrap seed.
 *
 * Invoked from `npm run build` before `next build` so the first production
 * deploy after merge can populate MongoDB + R2, then prerender from that data.
 *
 * Guards:
 * - Only when VERCEL_ENV=production (never local / preview)
 * - Skips (without marking done) if MONGO_URI or R2 is missing
 * - Durable lock in portfolio_meta/_id=bootstrap_seed
 * - Marks completed only after a full successful seed
 * - Never fails the build (errors are logged; deploy continues with static fallback)
 *
 * Escape hatch: SKIP_AUTO_SEED=1
 */
import { MongoClient } from 'mongodb';

import { getMongoUri } from '../src/lib/db/mongodb';
import { areSeedCredentialsReady, runPortfolioSeed } from './lib/seed-core';
import {
  claimBootstrapSeedLock,
  markBootstrapSeedCompleted,
  markBootstrapSeedFailed,
} from './lib/seed-lock';

function log(message: string): void {
  console.log(`[auto-seed] ${message}`);
}

export function shouldAttemptProductionAutoSeed(
  env: Record<string, string | undefined> = process.env,
): { ok: true } | { ok: false; reason: string } {
  if (env.SKIP_AUTO_SEED === '1' || env.SKIP_AUTO_SEED === 'true') {
    return { ok: false, reason: 'SKIP_AUTO_SEED is set' };
  }
  if (env.VERCEL_ENV !== 'production') {
    return {
      ok: false,
      reason: `VERCEL_ENV=${env.VERCEL_ENV || 'unset'} (production only)`,
    };
  }
  return { ok: true };
}

export async function runAutoSeedOnce(): Promise<void> {
  const gate = shouldAttemptProductionAutoSeed();
  if (!gate.ok) {
    log(`skip: ${gate.reason}`);
    return;
  }

  const creds = areSeedCredentialsReady();
  if (!creds.mongo) {
    log(
      'skip: MONGO_URI / MONGODB_URI is not configured (will retry on a later production deploy)',
    );
    return;
  }
  if (!creds.r2) {
    log(
      'skip: R2 is not fully configured (will retry on a later production deploy; not marking done)',
    );
    return;
  }

  const mongoUri = getMongoUri()!;
  const dbName = process.env.MONGODB_DB?.trim();
  const client = new MongoClient(mongoUri, {
    maxPoolSize: 3,
    serverSelectionTimeoutMS: 8000,
  });

  try {
    await client.connect();
    const db = dbName ? client.db(dbName) : client.db();

    const claim = await claimBootstrapSeedLock(db);
    if (claim === 'already_done') {
      log('already completed — leaving portfolio_* data untouched');
      return;
    }
    if (claim === 'in_progress') {
      log('another production seed is in progress — skipping');
      return;
    }

    log('claimed lock — running full seed (MongoDB + R2)');
    try {
      await runPortfolioSeed({ db, skipMedia: false, dryRun: false });
      await markBootstrapSeedCompleted(db);
      log('completed successfully — later deploys will not re-seed');
    } catch (error) {
      await markBootstrapSeedFailed(db, error).catch(() => undefined);
      log(
        `failed (not marking completed; build continues): ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  } catch (error) {
    log(
      `could not connect / claim lock (build continues): ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  } finally {
    await client.close().catch(() => undefined);
  }
}

async function main(): Promise<void> {
  try {
    await runAutoSeedOnce();
  } catch (error) {
    // Never fail the production build because of auto-seed.
    console.error(
      '[auto-seed] unexpected error (continuing build):',
      error instanceof Error ? error.message : error,
    );
  }
}

const invokedDirectly =
  typeof process.argv[1] === 'string' &&
  /auto-seed-once\.(ts|js|mjs|cjs)$/.test(process.argv[1]);

if (invokedDirectly) {
  void main();
}
