// Basic hardening headers. No script/style CSP on purpose: framer-motion and
// next-themes rely on inline styles/scripts. frame-ancestors only blocks framing.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  swcMinify: true,
  // Keep Prisma out of the server bundle so its query engine binary is included
  // correctly in Vercel serverless functions.
  experimental: {
    serverComponentsExternalPackages: ["@prisma/client", "prisma"],
  },
  // Only apply webpack watch options in local development (not in Vercel builds)
  webpack: (config, { dev, isServer }) => {
    // Only modify watch options in development on Windows (Vercel uses Linux)
    if (dev && !isServer && typeof process !== 'undefined' && process.platform === 'win32') {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored: ['**/node_modules', '**/.git', '**/.next'],
      }
    }
    return config
  },
  productionBrowserSourceMaps: false,
}

module.exports = nextConfig

