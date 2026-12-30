#!/usr/bin/env npx tsx
/**
 * Manual portfolio seed CLI.
 *
 * Usage:
 *   npm run seed:portfolio -- --dry-run
 *   npm run seed:portfolio
 *   npm run seed:portfolio -- --skip-media
 *
 * Requires MONGO_URI or MONGODB_URI in the environment.
 * Production auto-seed (once after merge) is handled by scripts/auto-seed-once.ts
 * during Vercel production builds — do not rely on this CLI for that.
 */
import { MongoClient } from 'mongodb';

import { getMongoUri } from '../src/lib/db/mongodb';
import { areSeedCredentialsReady, runPortfolioSeed } from './lib/seed-core';

function parseArgs(argv: string[]) {
  return {
    dryRun: argv.includes('--dry-run'),
    skipMedia: argv.includes('--skip-media'),
  };
}

async function main() {
  const { dryRun, skipMedia } = parseArgs(process.argv.slice(2));
  const creds = areSeedCredentialsReady();

  if (!creds.mongo) {
    throw new Error('MONGO_URI (or MONGODB_URI) is required to seed portfolio content.');
  }
  if (!skipMedia && !dryRun && !creds.r2) {
    throw new Error(
      'R2 credentials are required unless you pass --skip-media. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, and R2_PUBLIC_BASE_URL.',
    );
  }

  const mongoUri = getMongoUri()!;
  const client = new MongoClient(mongoUri);
  await client.connect();
  const dbName = process.env.MONGODB_DB?.trim();
  const db = dbName ? client.db(dbName) : client.db();

  try {
    await runPortfolioSeed({ db, skipMedia, dryRun });
    if (dryRun) {
      console.log('Dry run complete — no writes performed.');
    } else {
      console.log('Seed complete.');
      console.log(
        'Note: this manual CLI does not write the production bootstrap_seed lock. Production auto-seed uses scripts/auto-seed-once.ts.',
      );
    }
  } finally {
    await client.close();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
