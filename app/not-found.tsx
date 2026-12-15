import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = { title: 'Page not found', description: 'This address does not belong to the SentinelOT website.' };
export default function NotFound() { return <section className="shell"><div className="not-found"><h1>Page not found.</h1><p>This address does not belong to the SentinelOT website.</p><div className="hero-actions"><Link className="button" href="/">Return to SentinelOT</Link><Link className="button secondary" href="/product/">See the product</Link></div></div></section>; }
