import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';

import { shouldAttemptProductionAutoSeed } from './auto-seed-once';

describe('shouldAttemptProductionAutoSeed', () => {
  const original = { ...process.env };

  afterEach(() => {
    for (const key of Object.keys(process.env)) {
      if (!(key in original)) delete process.env[key];
    }
    Object.assign(process.env, original);
  });

  it('allows only Vercel production', () => {
    assert.deepEqual(shouldAttemptProductionAutoSeed({ VERCEL_ENV: 'production' }), {
      ok: true,
    });
    assert.equal(
      shouldAttemptProductionAutoSeed({ VERCEL_ENV: 'preview' }).ok,
      false,
    );
    assert.equal(
      shouldAttemptProductionAutoSeed({ VERCEL_ENV: 'development' }).ok,
      false,
    );
    assert.equal(shouldAttemptProductionAutoSeed({}).ok, false);
  });

  it('respects SKIP_AUTO_SEED escape hatch', () => {
    assert.equal(
      shouldAttemptProductionAutoSeed({
        VERCEL_ENV: 'production',
        SKIP_AUTO_SEED: '1',
      }).ok,
      false,
    );
    assert.equal(
      shouldAttemptProductionAutoSeed({
        VERCEL_ENV: 'production',
        SKIP_AUTO_SEED: 'true',
      }).ok,
      false,
    );
  });
});
