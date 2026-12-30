import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import { MongoMemoryServer } from 'mongodb-memory-server';
import { MongoClient, type Db } from 'mongodb';

import { SEED_META_COLLECTION, SEED_META_ID } from './seed-core';
import {
  claimBootstrapSeedLock,
  markBootstrapSeedCompleted,
  markBootstrapSeedFailed,
  type SeedLockDoc,
} from './seed-lock';

describe('bootstrap seed lock', () => {
  let memory: MongoMemoryServer;
  let client: MongoClient;
  let db: Db;

  before(async () => {
    memory = await MongoMemoryServer.create();
    client = new MongoClient(memory.getUri());
    await client.connect();
    db = client.db('seed_lock_test');
  });

  after(async () => {
    await client.close();
    await memory.stop();
  });

  async function reset() {
    await db.collection(SEED_META_COLLECTION).deleteMany({});
  }

  it('claims a missing lock, then reports already_done after complete', async () => {
    await reset();
    assert.equal(await claimBootstrapSeedLock(db), 'claimed');
    assert.equal(await claimBootstrapSeedLock(db), 'in_progress');
    await markBootstrapSeedCompleted(db);
    assert.equal(await claimBootstrapSeedLock(db), 'already_done');

    const doc = await db
      .collection<SeedLockDoc>(SEED_META_COLLECTION)
      .findOne({ _id: SEED_META_ID });
    assert.equal(doc?.status, 'completed');
  });

  it('allows reclaim after failed, then does not re-seed once completed', async () => {
    await reset();
    assert.equal(await claimBootstrapSeedLock(db), 'claimed');
    await markBootstrapSeedFailed(db, new Error('r2 timeout'));
    assert.equal(await claimBootstrapSeedLock(db), 'claimed');
    await markBootstrapSeedCompleted(db);
    assert.equal(await claimBootstrapSeedLock(db), 'already_done');
  });

  it('reclaims a stale running lock', async () => {
    await reset();
    const staleStarted = new Date(Date.now() - 2 * 60 * 60 * 1000);
    await db.collection<SeedLockDoc>(SEED_META_COLLECTION).insertOne({
      _id: SEED_META_ID,
      status: 'running',
      startedAt: staleStarted,
      lockedBy: 'old-deploy',
      updatedAt: staleStarted,
    });
    assert.equal(await claimBootstrapSeedLock(db), 'claimed');
  });
});
