import type { NextConfig } from 'next';

const staticExport = process.env.SENTINELOT_STATIC_EXPORT === '1';

// Baseline browser protections. There is deliberately no script-restricting
// Content-Security-Policy: Next.js inlines bootstrap and JSON-LD scripts, and a
// policy for those needs nonces, which would end static prerendering. The policy
// stops other sites framing pages, blocks plugin content and pins <base> to this origin.
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const config: NextConfig = {
  // Custom headers are not supported by static exports, so they apply only to the hosted build.
  ...(staticExport ? { output: 'export' as const } : {
    async headers() {
      return [
        { source: '/:path*', headers: securityHeaders },
        // Media file names are not content-hashed, so cache for a day and revalidate in the background.
        { source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
      ];
    },
  }),
  // The project's own vercel.app address would otherwise serve a full second copy of the
  // site. Send it permanently to the custom domain. Preview URLs use other hostnames.
  // Redirects, like headers, apply only to the hosted build.
  ...(staticExport ? {} : {
    async redirects() {
      return [{ source: '/:path(.*)', has: [{ type: 'host' as const, value: 'sentinel-ot-website.vercel.app' }], destination: 'https://www.sentinelot.site/:path', permanent: true }];
    },
  }),
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};
export default config;
