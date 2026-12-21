import Link from 'next/link';
import { Brand } from './SiteBrand';
import { Arrow, ArrowUp, Download } from './Icons';
import { demoEmail, demoHref, lastUpdated } from '@/lib/content';
import CopyEmail from './CopyEmail';
export { Arrow };

const briefHref = '/downloads/sentinelot-product-brief.pdf';

export function BriefLink({ tone = 'light' }: { tone?: 'light' | 'deep' }) {
  return <a href={briefHref} download className={tone === 'deep' ? 'button ghost-deep' : 'button secondary'}>Download brief <Download size={16} /></a>;
}

// "Request a demo" opens the visitor's email app; the site itself sends nothing.
export function DemoLink({ tone = 'light', size }: { tone?: 'light' | 'deep'; size?: 'small' }) {
  const classes = ['button', tone === 'deep' ? 'on-deep' : '', size === 'small' ? 'small' : ''].filter(Boolean).join(' ');
  return <a href={demoHref} className={classes}>Request a demo <Arrow size={16} /></a>;
}

export function ContactBand() {
  return <section className="cta-band" aria-labelledby="cta-title"><div className="shell">
    <div className="cta-panel">
      <div>
        <h2 id="cta-title">See SentinelOT running in the lab.</h2>
        <p>A walkthrough of passive capture, asset discovery and an alert traced to the decoded operation and the rule that matched.</p>
      </div>
      <div className="hero-actions"><DemoLink tone="deep" /><BriefLink tone="deep" /></div>
      <div className="cta-address">
        <p>Or write to <a href={demoHref}>{demoEmail}</a></p>
        <CopyEmail email={demoEmail} tone="deep" />
      </div>
      <p className="small-copy">Request a demo opens your email app with a message to the project lead. This website does not collect or send messages.</p>
    </div>
  </div></section>;
}

export function Footer() {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-main">
      <div><Link href="/" className="brand" aria-label="SentinelOT home"><Brand /></Link><p>Passive, offline-first monitoring for industrial control networks. Research prototype, developed at FAST NUCES Islamabad.</p></div>
      <nav aria-label="Footer navigation"><strong>Site</strong><Link href="/product/">Product</Link><Link href="/research/">Research</Link><Link href="/research/#articles">Articles</Link><Link href="/about/">About</Link><Link href="/about/#contact">Contact</Link></nav>
      <div className="footer-brief"><strong>Resources</strong><a href={briefHref} download>Product brief <Download size={15} /></a><span>PDF · 2 pages</span><a href={demoHref}>Request a demo</a></div>
    </div>
    <div className="footer-bottom"><p>© 2026 SentinelOT</p><p>Last updated <time dateTime={lastUpdated.iso}>{lastUpdated.label}</time></p><a href="#top">Back to top <ArrowUp size={14} /></a></div>
  </div></footer>;
}
