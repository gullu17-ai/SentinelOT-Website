import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';
import ProductGallery from '@/components/ProductGallery';
import Hardware from '@/components/Hardware';
import Architecture from '@/components/Architecture';
import Demo from '@/components/Demo';
import { ContactBand, DemoLink } from '@/components/Site';
import { applications, capabilities, captureEvidence, protocols, screenshotSizes, screenshotSrcSet, views } from '@/lib/content';

const networkView = views.find(view => view.id === 'network')!;
import PageSchema from '@/components/PageSchema';
import StructuredData from '@/components/StructuredData';
import { productFaqs } from '@/lib/faqs';
import SectionNav from '@/components/SectionNav';
import { applicationIcons, capabilityIcons } from '@/components/Icons';

const sections = [
  { id: 'platform', label: 'Dashboard' }, { id: 'capabilities', label: 'Capabilities' }, { id: 'protocols', label: 'Protocols' },
  { id: 'how-it-works', label: 'Architecture' }, { id: 'hardware', label: 'Hardware concept' }, { id: 'demo', label: 'Demo' },
  { id: 'use-cases', label: 'Use cases' }, { id: 'questions', label: 'FAQ' },
];
export const metadata = pageMetadata('OT/ICS Monitoring Prototype & Protocols', 'Passive asset discovery, Modbus TCP, S7comm, DNP3 and EtherNet/IP evidence, explainable alerts and offline vulnerability matching in a lab prototype.', '/product/');
export default function Product() {
  return <>
    <PageSchema name="OT/ICS Monitoring Prototype & Protocols" path="/product/" description="SentinelOT capabilities, industrial protocol scope, dashboard evidence and proposed physical architecture." />
    <StructuredData data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: productFaqs.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) }} />
    <section className="shell" aria-labelledby="product-title">
      <div className="hero">
        <div>
          <h1 id="product-title">From copied traffic to an alert you can explain.</h1>
          <p className="hero-lede">Discover the assets on a control network, inspect the industrial operations between them and investigate alerts, with the evidence kept on site.</p>
          <div className="hero-actions"><DemoLink /><a className="button secondary" href="#platform">Tour the dashboard</a></div>
        </div>
        <figure className="hero-visual">
          <div className="window">
            <div className="window-bar"><span className="mono">sentinelot / network</span><span className="window-state">Retained lab data</span></div>
            <img src={networkView.image} alt={networkView.alt} srcSet={screenshotSrcSet(networkView.image)} sizes={screenshotSizes.hero} width={captureEvidence.width} height={captureEvidence.height} fetchPriority="high" />
          </div>
          <figcaption className="window-caption">Observed communication between the lab HMI and PLC, captured {captureEvidence.date}.</figcaption>
        </figure>
      </div>
      <dl className="facts strip">
        <div><dt>Protocols</dt><dd className="mono">Modbus TCP · S7comm · DNP3 · EtherNet/IP</dd></div>
        <div><dt>Capture</dt><dd>Passive, from a switch mirror port or network TAP</dd></div>
        <div><dt>Data</dt><dd>Assets, events and alerts kept local</dd></div>
        <div><dt>Status</dt><dd>Research prototype in an isolated virtual lab</dd></div>
      </dl>
    </section>
    <SectionNav label="Product sections" items={sections} />

    <section className="section soft" id="platform" aria-labelledby="platform-title"><div className="shell">
      <div className="section-head"><h2 id="platform-title">The dashboard, view by view.</h2><p>Seven views of the running prototype. Each is a static capture with retained lab data; select one to enlarge it.</p></div>
      <ProductGallery />
    </div></section>

    <section className="section shell" id="capabilities" aria-labelledby="capabilities-title">
      <div className="section-head"><h2 id="capabilities-title">Visibility with context.</h2><p>Four capabilities that support an operator’s investigation, each with its limits stated.</p></div>
      <div className="capability-grid">{capabilities.map(item => {
        const Icon = capabilityIcons[item.id];
        return <article key={item.id} id={item.id} className="capability"><Icon size={24} /><h3>{item.title}</h3><p className="benefit">{item.benefit}</p><p>{item.detail}</p></article>;
      })}</div>
    </section>

    <section className="section soft" id="protocols" aria-labelledby="protocols-title"><div className="shell">
      <div className="section-head"><h2 id="protocols-title">Four industrial protocols, with defined boundaries.</h2><p>Tested scope depends on installed analyzers, decoded fields and configured rules. Supporting a protocol does not mean every operation is covered.</p></div>
      <div className="protocol-table"><div className="protocol-header"><span>Protocol</span><span>Evidence scope</span><span>Limitations</span></div>{protocols.map(item => <article className="protocol-row-item" key={item.name}><h3>{item.name}</h3><p><span className="mobile-label">Evidence scope</span>{item.scope}</p><p className="limit"><span className="mobile-label">Limitations</span>{item.limit}</p></article>)}</div>
      <p className="more-link">From the research: <Link href="/research/dnp3-attack-detection-zeek/">detecting DNP3 attacks with Zeek</Link>, <Link href="/research/public-ics-suricata-snort-rules/">public ICS Suricata and Snort rules</Link> and <Link href="/research/offline-vulnerability-matching-air-gapped-ot/">offline vulnerability matching</Link>.</p>
    </div></section>

    <Architecture />
    <Hardware />

    <section className="section shell" id="demo" aria-labelledby="demo-title">
      <div className="section-head"><h2 id="demo-title">A process change, and the alert that explains it.</h2><p>A FUXA tank process provides the setting for investigating controlled writes. The demonstration recording will be added after capture and review.</p></div>
      <Demo />
    </section>

    <section className="section soft" id="use-cases" aria-labelledby="use-title"><div className="shell">
      <div className="section-head"><h2 id="use-title">Where visibility matters.</h2><p>Environments we intend to explore. These are not verified customer deployments.</p></div>
      <div className="use-cases">{applications.map(([name, description]) => { const Icon = applicationIcons[name]; return <article key={name}><Icon size={24} /><h3>{name}</h3><p>{description}</p></article>; })}</div>
    </div></section>

    <section className="section shell" id="questions" aria-labelledby="faq-title">
      <div className="section-head"><h2 id="faq-title">Common questions.</h2><p>What the prototype does, how it observes traffic and where further validation is needed.</p></div>
      <div className="faq">{productFaqs.map((item, index) => <details key={item.question} open={index === 0}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
    </section>
    <ContactBand />
  </>;
}
