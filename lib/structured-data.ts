import { lastUpdated, siteUrl, team } from './content';
import { type Article, articleAuthors, articlePath } from './articles';

const personId = (name: string) => `${siteUrl}/about/#${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

export const siteEntities = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${siteUrl}/#project`, name: 'SentinelOT', url: `${siteUrl}/`, logo: `${siteUrl}/media/sentinelot-mark.svg`, description: 'OT/ICS security research project developed at FAST NUCES Islamabad.', member: team.map(person => ({ '@id': personId(person.name) })) },
    ...team.map(person => ({ '@type': 'Person', '@id': personId(person.name), name: person.name, jobTitle: person.role, url: personId(person.name), ...(person.bio ? { description: person.bio } : {}), ...(person.employer ? { worksFor: { '@type': 'Organization', name: person.employer } } : {}), ...(person.links ? { sameAs: person.links.map(link => link.href) } : {}), memberOf: { '@id': `${siteUrl}/#project` }, affiliation: { '@type': 'EducationalOrganization', name: 'FAST NUCES Islamabad' } })),
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, name: 'SentinelOT', url: `${siteUrl}/`, inLanguage: 'en', publisher: { '@id': `${siteUrl}/#project` } },
    { '@type': 'SoftwareApplication', '@id': `${siteUrl}/#software`, name: 'SentinelOT', url: `${siteUrl}/product/`, applicationCategory: 'SecurityApplication', operatingSystem: 'Linux', description: 'Offline-first OT/ICS security research prototype for passive asset discovery, protocol-aware rule detection and local vulnerability matching. Hardware deployment and machine learning remain roadmap items.', publisher: { '@id': `${siteUrl}/#project` }, image: `${siteUrl}/media/asset-inventory-current.jpg`, featureList: ['Passive industrial traffic monitoring', 'Observed asset discovery', 'Explainable protocol-aware alerts', 'Offline vulnerability matching'] },
  ],
};

export function pageEntities(name: string, path: string, description: string) {
  const pageUrl = `${siteUrl}${path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${pageUrl}#page`, name, url: pageUrl, description, inLanguage: 'en', dateModified: lastUpdated.iso, isPartOf: { '@id': `${siteUrl}/#website` }, about: { '@id': `${siteUrl}/#software` }, ...(path !== '/' ? { breadcrumb: { '@id': `${pageUrl}#breadcrumb` } } : {}) },
      ...(path === '/' ? [] : [{ '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` }, { '@type': 'ListItem', position: 2, name, item: pageUrl }] }]),
    ],
  };
}

// An article page: the WebPage, the TechArticle it carries, and Home > Research > article.
export function articleEntities(article: Article) {
  const pageUrl = `${siteUrl}${articlePath(article.slug)}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${pageUrl}#page`, name: article.headline, url: pageUrl, description: article.description, inLanguage: 'en', datePublished: article.published, dateModified: article.updated, isPartOf: { '@id': `${siteUrl}/#website` }, mainEntity: { '@id': `${pageUrl}#article` }, breadcrumb: { '@id': `${pageUrl}#breadcrumb` } },
      { '@type': 'TechArticle', '@id': `${pageUrl}#article`, headline: article.headline, description: article.description, url: pageUrl, mainEntityOfPage: { '@id': `${pageUrl}#page` }, datePublished: article.published, dateModified: article.updated, inLanguage: 'en', author: articleAuthors.map(name => ({ '@id': personId(name) })), publisher: { '@id': `${siteUrl}/#project` }, about: { '@id': `${siteUrl}/#software` }, isPartOf: { '@id': `${siteUrl}/#website` }, image: `${siteUrl}/social-preview.png`, keywords: article.keywords.join(', ') },
      { '@type': 'BreadcrumbList', '@id': `${pageUrl}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` }, { '@type': 'ListItem', position: 2, name: 'Research', item: `${siteUrl}/research/` }, { '@type': 'ListItem', position: 3, name: article.headline, item: pageUrl }] },
    ],
  };
}
