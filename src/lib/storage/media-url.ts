/**
 * Public media URL helpers.
 *
 * R2's S3 API host (`*.r2.cloudflarestorage.com`) is private and must never be
 * used as a browser-facing base. Prefer a real public base (custom domain /
 * pub-*.r2.dev). When that is missing or invalid, fall back to site-relative
 * `/media/...` paths served by `src/app/media/[...key]/route.ts`.
 */

const R2_API_HOST_RE = /\.r2\.cloudflarestorage\.com$/i;

export function isR2ApiHostname(hostname: string): boolean {
  return R2_API_HOST_RE.test(hostname);
}

/** True when the value is a usable browser-facing media origin. */
export function isValidPublicMediaBaseUrl(value: string | undefined | null): boolean {
  const raw = value?.trim();
  if (!raw) return false;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
    if (isR2ApiHostname(url.hostname)) return false;
    return true;
  } catch {
    return false;
  }
}

export function getConfiguredPublicMediaBaseUrl(
  env: Record<string, string | undefined> = process.env,
): string | undefined {
  const raw = env.R2_PUBLIC_BASE_URL?.trim();
  if (!isValidPublicMediaBaseUrl(raw)) return undefined;
  return raw!.replace(/\/$/, '');
}

/** Build a public URL for an object key. */
export function buildPublicMediaUrl(
  key: string,
  env: Record<string, string | undefined> = process.env,
): string {
  const normalizedKey = key.replace(/^\//, '');
  const base = getConfiguredPublicMediaBaseUrl(env);
  if (base) return `${base}/${normalizedKey}`;
  return `/${normalizedKey}`;
}

/**
 * Extract an object key from a stored media URL, or return null when the URL
 * is not one of ours / not rewriteable.
 */
export function extractMediaObjectKey(url: string): string | null {
  const raw = url?.trim();
  if (!raw) return null;

  if (raw.startsWith('/media/')) {
    return raw.replace(/^\//, '');
  }

  try {
    const parsed = new URL(raw);
    const path = parsed.pathname.replace(/^\//, '');
    if (!path) return null;

    // Private S3 API host — path is the object key (no bucket segment).
    if (isR2ApiHostname(parsed.hostname)) {
      return path;
    }

    // Site domain or configured public base already pointing at /media/...
    if (path.startsWith('media/')) {
      return path;
    }
  } catch {
    return null;
  }

  return null;
}

/** Rewrite a single media URL that points at the private R2 API host. */
export function normalizeMediaUrl(
  url: string,
  env: Record<string, string | undefined> = process.env,
): string {
  if (!url) return url;
  try {
    const parsed = new URL(url, 'https://example.invalid');
    if (!isR2ApiHostname(parsed.hostname)) return url;
  } catch {
    return url;
  }

  const key = extractMediaObjectKey(url);
  if (!key) return url;
  return buildPublicMediaUrl(key, env);
}
