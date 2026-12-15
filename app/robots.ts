import type { MetadataRoute } from 'next';
import { isPublicSite, siteUrl } from '@/lib/content';

export const dynamic = 'force-static';

// Public production: allow everything and point crawlers at the sitemap.
// Previews, development and SENTINELOT_NOINDEX=1 stay closed, matching the page robots meta.
export default function robots(): MetadataRoute.Robots {
  return isPublicSite
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: `${siteUrl}/sitemap.xml` }
    : { rules: { userAgent: '*', disallow: '/' } };
}
