import type { Metadata } from 'next';
import { siteUrl } from './content';
import { type Article, articleAuthors, articlePath } from './articles';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | SentinelOT`, description, url: path, type: 'website',
      images: [{ url: '/social-preview.png', width: 1200, height: 630, alt: 'SentinelOT. Offline-first industrial network visibility. Research prototype.' }],
    },
    twitter: { card: 'summary_large_image', title: `${title} | SentinelOT`, description, images: [`${siteUrl}/social-preview.png`] },
  };
}

export function articleMetadata(article: Article): Metadata {
  const base = pageMetadata(article.title, article.description, articlePath(article.slug));
  return {
    ...base,
    authors: articleAuthors.map(name => ({ name, url: `/about/#${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` })),
    keywords: article.keywords,
    openGraph: { ...base.openGraph, title: `${article.headline} | SentinelOT`, type: 'article', publishedTime: article.published, modifiedTime: article.updated, authors: articleAuthors, section: 'Research' },
  };
}
