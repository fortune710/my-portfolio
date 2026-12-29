import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import { MongoMemoryServer } from 'mongodb-memory-server';

import { resetMongoClientCache } from '@/lib/db/mongodb';

import {
  COLLECTIONS,
  createProject,
  fetchPortfolioFromMongo,
  upsertExperience,
  upsertProjects,
  upsertSiteContent,
} from './repository';
import { getStaticPortfolioContent } from './static';

describe('portfolio repository', () => {
  let memory: MongoMemoryServer;

  before(async () => {
    memory = await MongoMemoryServer.create();
    process.env.MONGO_URI = memory.getUri();
    process.env.MONGODB_DB = 'portfolio_test';
    await resetMongoClientCache();
  });

  after(async () => {
    await resetMongoClientCache();
    await memory.stop();
    delete process.env.MONGO_URI;
    delete process.env.MONGODB_DB;
  });

  it('returns null when portfolio collections are empty (static fallback path)', async () => {
    const result = await fetchPortfolioFromMongo();
    assert.equal(result, null);
  });

  it('reads seeded portfolio_* documents without touching other collections', async () => {
    const staticContent = getStaticPortfolioContent();
    await upsertSiteContent(staticContent.site);
    await upsertExperience(staticContent.experience);
    await upsertProjects(staticContent.projects);

    const result = await fetchPortfolioFromMongo();
    assert.ok(result);
    assert.equal(result.source, 'mongodb');
    assert.equal(result.site.hero.ticket.title, 'Trace');
    assert.equal(result.experience.length, staticContent.experience.length);
    assert.ok(result.projects.some((p) => p.slug === 'deft'));

    // Unrelated collection must remain untouched by our helpers.
    const { getDb } = await import('@/lib/db/mongodb');
    const db = await getDb();
    const foreign = await db.collection('unrelated_legacy').find({}).toArray();
    assert.equal(foreign.length, 0);
    assert.deepEqual(
      (await db.listCollections().toArray()).map((c) => c.name).sort(),
      [COLLECTIONS.experience, COLLECTIONS.projects, COLLECTIONS.site].sort(),
    );
  });

  it('upserts projects by id without duplicating', async () => {
    await createProject({
      id: 'seed-test',
      slug: 'seed-test',
      title: 'Seed Test',
      description: 'once',
      link: 'https://example.com',
      image: '/x.webp',
      imageAlt: 'x',
      logo: '/y.webp',
      number: '№ 9',
      meta: 'Test · 2026',
      type: 'Web App',
      year: '2026',
      tilt: 0,
      skills: ['ts'],
      sortOrder: 10,
    });
    await createProject({
      id: 'seed-test',
      slug: 'seed-test',
      title: 'Seed Test',
      description: 'twice',
      link: 'https://example.com',
      image: '/x.webp',
      imageAlt: 'x',
      logo: '/y.webp',
      number: '№ 9',
      meta: 'Test · 2026',
      type: 'Web App',
      year: '2026',
      tilt: 0,
      skills: ['ts'],
      sortOrder: 10,
    });

    const { getDb } = await import('@/lib/db/mongodb');
    const db = await getDb();
    const count = await db.collection(COLLECTIONS.projects).countDocuments({ id: 'seed-test' });
    assert.equal(count, 1);
    const doc = await db.collection(COLLECTIONS.projects).findOne({ id: 'seed-test' });
    assert.equal(doc?.description, 'twice');
  });
});
