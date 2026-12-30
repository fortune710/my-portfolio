import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { getMongoUri, isMongoConfigured } from './mongodb';

describe('getMongoUri', () => {
  it('prefers MONGO_URI over MONGODB_URI', () => {
    assert.equal(
      getMongoUri({ MONGO_URI: 'mongodb://a', MONGODB_URI: 'mongodb://b' }),
      'mongodb://a',
    );
  });

  it('falls back to MONGODB_URI (Vercel Atlas integration)', () => {
    assert.equal(getMongoUri({ MONGODB_URI: 'mongodb://atlas' }), 'mongodb://atlas');
    assert.equal(isMongoConfigured({ MONGODB_URI: 'mongodb://atlas' }), true);
  });

  it('returns undefined when neither is set', () => {
    assert.equal(getMongoUri({}), undefined);
    assert.equal(isMongoConfigured({}), false);
  });
});
