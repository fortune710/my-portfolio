import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  buildPublicMediaUrl,
  isValidPublicMediaBaseUrl,
  normalizeMediaUrl,
} from './media-url';

describe('media URL helpers', () => {
  it('rejects the private R2 S3 API host as a public base', () => {
    assert.equal(
      isValidPublicMediaBaseUrl(
        'https://25eb12fd3826a654ee3014dc053585bd.r2.cloudflarestorage.com',
      ),
      false,
    );
    assert.equal(isValidPublicMediaBaseUrl('https://www.fortunealebiosu.dev'), true);
    assert.equal(isValidPublicMediaBaseUrl('https://pub-abc.r2.dev'), true);
  });

  it('builds site-relative /media URLs when public base is missing/invalid', () => {
    assert.equal(
      buildPublicMediaUrl('media/trace.webp', {
        R2_PUBLIC_BASE_URL: 'https://x.r2.cloudflarestorage.com',
      }),
      '/media/trace.webp',
    );
    assert.equal(
      buildPublicMediaUrl('media/trace.webp', {
        R2_PUBLIC_BASE_URL: 'https://www.fortunealebiosu.dev',
      }),
      'https://www.fortunealebiosu.dev/media/trace.webp',
    );
  });

  it('rewrites private API media URLs to the public form', () => {
    const bad =
      'https://25eb12fd3826a654ee3014dc053585bd.r2.cloudflarestorage.com/media/trace.webp';
    assert.equal(
      normalizeMediaUrl(bad, {
        R2_PUBLIC_BASE_URL: 'https://www.fortunealebiosu.dev',
      }),
      'https://www.fortunealebiosu.dev/media/trace.webp',
    );
    assert.equal(normalizeMediaUrl(bad, {}), '/media/trace.webp');
    assert.equal(normalizeMediaUrl('/assets/trace.webp', {}), '/assets/trace.webp');
  });
});
