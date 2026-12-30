/** @type {import('next').NextConfig} */
function r2Hostname() {
  const base = process.env.R2_PUBLIC_BASE_URL?.trim();
  if (!base) return null;
  try {
    const hostname = new URL(base).hostname;
    // Never allow the private S3 API host in next/image remotePatterns.
    if (/\.r2\.cloudflarestorage\.com$/i.test(hostname)) return null;
    return hostname;
  } catch {
    return null;
  }
}

const remotePatterns = [
  {
    protocol: "https",
    hostname: "cdn.sanity.io",
  },
  {
    protocol: "https",
    hostname: "cdn.hashnode.com",
  },
  {
    protocol: "https",
    hostname: "i.scdn.co",
  },
];

const r2Host = r2Hostname();
if (r2Host) {
  remotePatterns.push({
    protocol: "https",
    hostname: r2Host,
  });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns,
  },
};

export default nextConfig;
