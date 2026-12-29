import type { Db } from 'mongodb';

import { SEED_META_COLLECTION, SEED_META_ID } from './seed-core';

export type SeedLockStatus = 'pending' | 'running' | 'completed' | 'failed';

export type SeedLockDoc = {
  _id: string;
  status: SeedLockStatus;
  startedAt?: Date;
  completedAt?: Date;
  failedAt?: Date;
  lockedBy?: string;
  error?: string;
  updatedAt?: Date;
};

export type ClaimResult = 'claimed' | 'already_done' | 'in_progress';

const STALE_LOCK_MS = 30 * 60 * 1000;

function isDuplicateKeyError(error: unknown): boolean {
  return Boolean(
    error &&
      typeof error === 'object' &&
      'code' in error &&
      (error as { code?: number }).code === 11000,
  );
}

export function getLockOwner(): string {
  return (
    process.env.VERCEL_DEPLOYMENT_ID?.trim() ||
    process.env.VERCEL_GIT_COMMIT_SHA?.trim() ||
    `pid-${process.pid}`
  );
}

/**
 * Atomically claim the one-time bootstrap seed lock.
 * - completed → already_done (never re-seed)
 * - fresh running lock → in_progress
 * - missing / failed / stale running → claim and return claimed
 */
export async function claimBootstrapSeedLock(db: Db): Promise<ClaimResult> {
  const col = db.collection<SeedLockDoc>(SEED_META_COLLECTION);
  const now = new Date();
  const lockedBy = getLockOwner();
  const staleBefore = new Date(now.getTime() - STALE_LOCK_MS);

  const existing = await col.findOne({ _id: SEED_META_ID });
  if (existing?.status === 'completed') return 'already_done';

  if (existing?.status === 'running' && existing.startedAt) {
    const startedAt = new Date(existing.startedAt).getTime();
    if (Number.isFinite(startedAt) && now.getTime() - startedAt < STALE_LOCK_MS) {
      return 'in_progress';
    }
  }

  if (!existing) {
    try {
      await col.insertOne({
        _id: SEED_META_ID,
        status: 'running',
        startedAt: now,
        lockedBy,
        updatedAt: now,
      });
      return 'claimed';
    } catch (error) {
      if (!isDuplicateKeyError(error)) throw error;
      const again = await col.findOne({ _id: SEED_META_ID });
      if (again?.status === 'completed') return 'already_done';
      return 'in_progress';
    }
  }

  const claimed = await col.findOneAndUpdate(
    {
      _id: SEED_META_ID,
      $or: [
        { status: 'failed' },
        { status: 'pending' },
        { status: 'running', startedAt: { $lt: staleBefore } },
      ],
    },
    {
      $set: {
        status: 'running',
        startedAt: now,
        lockedBy,
        updatedAt: now,
      },
      $unset: { error: '', failedAt: '', completedAt: '' },
    },
    { returnDocument: 'after' },
  );

  if (claimed) return 'claimed';

  const latest = await col.findOne({ _id: SEED_META_ID });
  if (latest?.status === 'completed') return 'already_done';
  return 'in_progress';
}

export async function markBootstrapSeedCompleted(db: Db): Promise<void> {
  const now = new Date();
  await db.collection<SeedLockDoc>(SEED_META_COLLECTION).updateOne(
    { _id: SEED_META_ID },
    {
      $set: {
        status: 'completed',
        completedAt: now,
        updatedAt: now,
        lockedBy: getLockOwner(),
      },
      $unset: { error: '', failedAt: '' },
    },
    { upsert: true },
  );
}

export async function markBootstrapSeedFailed(db: Db, error: unknown): Promise<void> {
  const message = error instanceof Error ? error.message : String(error);
  const now = new Date();
  await db.collection<SeedLockDoc>(SEED_META_COLLECTION).updateOne(
    { _id: SEED_META_ID },
    {
      $set: {
        status: 'failed',
        failedAt: now,
        updatedAt: now,
        error: message.slice(0, 2000),
        lockedBy: getLockOwner(),
      },
    },
    { upsert: true },
  );
}
