import Link from 'next/link';
import ProductGallery from '@/components/ProductGallery';
import NetworkAnimation from '@/components/NetworkAnimation';
import HeroHeadline from '@/components/HeroHeadline';
import HeroParticles from '@/components/HeroParticles';
import PageSchema from '@/components/PageSchema';
import StatusPanel from '@/components/StatusPanel';
import { Arrow, BriefLink, ContactBand } from '@/components/Site';
import { Copy, Lock, Rules, applicationIcons, capabilityIcons } from '@/components/Icons';
import { capabilities, applications, localPrinciples } from '@/lib/content';

const principleIcons = { copy: Copy, local: Lock, rules: Rules } as const;

export default function Home() {
  return <>
    <PageSchema name="SentinelOT — Offline-first OT/ICS Security" path="/" description="Offline-first industrial network monitoring research prototype developed at FAST NUCES Islamabad." />
    <section className="home-hero shell" aria-labelledby="hero-title">
      <div className="hero-intro">
        <HeroParticles />
        <p className="hero-badge"><span aria-hidden="true" />Research prototype · FAST NUCES Islamabad</p>
        <HeroHeadline />
        <p className="hero-subtitle">Offline-first OT monitoring. Local data. Explainable alerts.</p>
        <div className="hero-actions"><Link className="button" href="/product/">Explore the Platform <Arrow /></Link><BriefLink /></div>
      </div>
      <div className="product-stage"><div className="stage-label"><span>Inside SentinelOT</span><span>Current interface · 15 Nov 2026</span></div><ProductGallery compact /></div>
    </section>

    <div className="protocol-strip shell" aria-label="In-scope industrial protocols"><span>Built around OT protocols</span><ul><li>Modbus TCP</li><li>Siemens S7comm</li><li>DNP3</li><li>EtherNet/IP / CIP</li></ul><Link href="/product/#protocols">View scope <Arrow /></Link></div>

    <section className="statement-band">
      <div className="shell">
        <div className="statement-layout">
          <div><p className="eyebrow">Local by design</p><h2>Your network. <br />Your evidence. <br /><span>Kept local.</span></h2></div>
          <div><p>SentinelOT is an offline-first OT/ICS security research prototype developed at FAST NUCES Islamabad. It turns copied industrial network traffic into assets, events and explainable alerts, with evidence you can examine locally.</p><Link href="/product/#how-it-works" className="light-link">See how it works <Arrow /></Link></div>
        </div>
        <ul className="principles">{localPrinciples.map(item => { const Icon = principleIcons[item.id as keyof typeof principleIcons]; return <li key={item.id}><span className="principle-icon"><Icon size={20} /></span><strong>{item.title}</strong><p>{item.body}</p></li>; })}</ul>
      </div>
    </section>

    <section className="section shell">
      <div className="section-heading"><div><p className="eyebrow">A practical starting point</p><h2>Know the network. <br />Understand the change.</h2></div><p>Move from an unfamiliar endpoint to the industrial operation behind an alert.</p></div>
      <div className="feature-cards">{capabilities.map(item => { const Icon = capabilityIcons[item.id]; return <Link key={item.id} href={`/product/#${item.id}`} className="feature-card">
        <span className="icon-tile"><Icon size={22} /></span>
        <h3>{item.benefit}</h3>
        <p>{item.summary}</p>
        <span className="feature-card-link">{item.title} <Arrow size={16} /></span>
      </Link>; })}</div>
    </section>

    <section className="section network-section">
      <div className="shell network-layout">
        <div className="network-copy">
          <p className="eyebrow">How it sits on your network</p>
          <h2>Watches a copy. <br />Stays out of control.</h2>
          <p>A managed switch mirror port or network TAP sends SentinelOT a copy of the traffic between HMI and PLC. The control path carries on exactly as before.</p>
          <ol className="network-steps">
            <li><strong>Mirror</strong><span>The switch or TAP copies industrial traffic.</span></li>
            <li><strong>Decode</strong><span>Protocol analyzers turn packets into operations.</span></li>
            <li><strong>Explain</strong><span>Rules flag changes, with the evidence attached.</span></li>
          </ol>
          <Link href="/product/#how-it-works" className="text-link">Explore the architecture <Arrow /></Link>
        </div>
        <NetworkAnimation />
      </div>
    </section>

    <section className="section shell">
      <div className="section-heading"><div><p className="eyebrow">Intended applications</p><h2>Built with industrial <br />environments in mind.</h2></div><p>Process environments where operational context matters. These are intended applications; field deployments are still ahead.</p></div>
      <div className="application-tiles">{applications.map(([name, description]) => { const Icon = applicationIcons[name]; return <article key={name}><span className="icon-tile is-outline"><Icon size={22} /></span><h3>{name}</h3><p>{description}</p></article>; })}</div>
      <Link href="/product/#use-cases" className="text-link section-more">Explore the use cases <Arrow /></Link>
    </section>

    <section className="section research-section">
      <div className="shell research-teaser">
        <div>
          <p className="eyebrow">From research to real-world evaluation</p>
          <h2>Trust starts <br />with evidence.</h2>
          <p className="lead">A working research prototype. A clear path to what comes next.</p>
          <p>SentinelOT combines protocol-aware rules with public dataset validation. We make the tested scope, open questions and hardware roadmap visible.</p>
          <div className="intro-actions"><Link className="text-link" href="/research/">Read the research <Arrow /></Link></div>
        </div>
        <StatusPanel />
      </div>
    </section>
    <ContactBand />
  </>;
}
