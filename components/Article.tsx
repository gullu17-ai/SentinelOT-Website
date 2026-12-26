import Link from 'next/link';
import type { ReactNode } from 'react';
import StructuredData from './StructuredData';
import { ContactBand } from './Site';
import { ArrowLeft } from './Icons';
import { articleAuthors, articlePath, articles, formatDate, type Article } from '@/lib/articles';
import { articleEntities } from '@/lib/structured-data';
import { captureEvidence, screenshotSrcSet } from '@/lib/content';

export type Source = { label: string; href: string };

const personAnchor = (name: string) => `/about/#${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

// Shared frame for every research article: header, byline, prose, sources, related reading.
export default function ArticleLayout({ article, sources, children }: { article: Article; sources: Source[]; children: ReactNode }) {
  const related = articles.filter(item => item.slug !== article.slug);
  return <>
    <StructuredData data={articleEntities(article)} />
    <article className="article" aria-labelledby="article-title">
      <header className="article-head shell">
        <Link href="/research/#articles" className="text-link back-link"><ArrowLeft size={16} /> Research</Link>
        <h1 id="article-title">{article.headline}</h1>
        <p className="lede">{article.description}</p>
        <p className="byline">
          <span>By {articleAuthors.map((name, i) => <span key={name}>{i > 0 && (i === articleAuthors.length - 1 ? ' and ' : ', ')}<Link href={personAnchor(name)}>{name}</Link></span>)}</span>
          <span>Published <time dateTime={article.published}>{formatDate(article.published)}</time></span>
          {article.updated !== article.published && <span>Updated <time dateTime={article.updated}>{formatDate(article.updated)}</time></span>}
          <span>{article.minutes} min read</span>
        </p>
        <p className="article-status small-copy">SentinelOT is a research prototype from FAST NUCES Islamabad. Results here come from an isolated lab and selected public captures, not field deployments.</p>
      </header>
      <div className="prose shell">
        {children}
        <section className="article-sources" aria-labelledby="sources-title">
          <h2 id="sources-title">Sources</h2>
          <ol>{sources.map(source => <li key={source.href}><a href={source.href} rel="noopener">{source.label}</a></li>)}</ol>
        </section>
      </div>
    </article>
    <section className="section soft" aria-labelledby="related-title"><div className="shell">
      <div className="section-head stacked"><h2 id="related-title">More from the research.</h2></div>
      <ArticleList items={related} />
    </div></section>
    <ContactBand />
  </>;
}

export function ArticleList({ items = articles, headingLevel = 3 }: { items?: Article[]; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  return <ul className="article-list">{items.map(item => <li key={item.slug}>
    <Heading><Link href={articlePath(item.slug)}>{item.headline}</Link></Heading>
    <p>{item.summary}</p>
    <p className="article-meta"><time dateTime={item.published}>{formatDate(item.published)}</time> · {item.minutes} min read</p>
  </li>)}</ul>;
}

// A dashboard capture inside the console window frame, with responsive WebP copies.
export function Capture({ image, alt, path, caption }: { image: string; alt: string; path: string; caption: ReactNode }) {
  return <figure className="article-figure">
    <div className="window">
      <div className="window-bar"><span className="mono">sentinelot / {path}</span><span className="window-state">Retained lab data</span></div>
      <img src={image} srcSet={screenshotSrcSet(image)} sizes="(min-width: 800px) 720px, calc(100vw - 32px)" alt={alt} width={captureEvidence.width} height={captureEvidence.height} loading="lazy" decoding="async" />
    </div>
    <figcaption className="window-caption">{caption}</figcaption>
  </figure>;
}
