import type { MetadataRoute } from 'next';
import { lastUpdated, siteUrl } from '@/lib/content';
import { articlePath, articles } from '@/lib/articles';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', 'product/', 'research/', 'about/'].map(path => ({ url: `${siteUrl}/${path}`, lastModified: lastUpdated.iso, changeFrequency: 'monthly' as const, priority: path ? 0.8 : 1 }));
  return [...pages, ...articles.map(article => ({ url: `${siteUrl}${articlePath(article.slug)}`, lastModified: article.updated, changeFrequency: 'yearly' as const, priority: 0.7 }))];
}
