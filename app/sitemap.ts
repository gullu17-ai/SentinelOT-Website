import type { MetadataRoute } from 'next';
import { lastUpdated, siteUrl } from '@/lib/content';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap { return ['', 'product/', 'research/', 'about/'].map(path => ({ url: `${siteUrl}/${path}`, lastModified: lastUpdated.iso, changeFrequency: 'monthly', priority: path ? 0.8 : 1 })); }
