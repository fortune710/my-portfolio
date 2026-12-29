import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import {
  createSessionToken,
  verifyAdminPassword,
  verifySessionToken,
} from './session-token';

describe('admin session auth', () => {
  before(() => {
    process.env.ADMIN_PASSWORD = 'correct-horse';
    process.env.ADMIN_SESSION_SECRET = 'test-secret-value-32chars-minimum';
  });

  after(() => {
    delete process.env.ADMIN_PASSWORD;
    delete process.env.ADMIN_SESSION_SECRET;
  });

  it('accepts the configured password only', () => {
    assert.equal(verifyAdminPassword('correct-horse'), true);
    assert.equal(verifyAdminPassword('wrong'), false);
  });

  it('round-trips a signed session token', async () => {
    const token = await createSessionToken();
    assert.equal(await verifySessionToken(token), true);
    assert.equal(await verifySessionToken('admin:1.not-a-signature'), false);
    assert.equal(await verifySessionToken(undefined), false);
  });
});
