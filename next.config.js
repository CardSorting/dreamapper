/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // No remote patterns needed since we cache images locally
    remotePatterns: [],
    // Enable image optimization and caching for local images
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days cache for local images
    dangerouslyAllowSVG: true, // Allow SVG for fallback images
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Don't resolve 'fs' module on the client to prevent this error on build
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
      }
    }
    return config
  },
}

module.exports = nextConfig
