import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Page not found', description: 'This address does not belong to the SentinelOT website.' };
export default function NotFound() { return <section className="page-intro shell"><p className="eyebrow">SentinelOT</p><h1>Page not found.</h1><p>This address does not belong to the public product site.</p><div className="intro-actions"><a className="button" href="/">Return to SentinelOT</a></div></section>; }
