import PageSchema from '@/components/PageSchema';
import StatusPanel from '@/components/StatusPanel';
import { pageMetadata } from '@/lib/metadata';
import Link from 'next/link';
import { Arrow, BriefLink, ContactBand } from '@/components/Site';
import { ArticleList } from '@/components/Article';
export const metadata = pageMetadata('OT/ICS Security Research & Evidence', 'The research behind the SentinelOT prototype: protocol semantics, configurable rules, public dataset validation and a clear account of current limitations.', '/research/');
const evidence = [
  ['Protocol semantics before labels', 'Detection uses decoded operations, request direction and configured thresholds. The goal is to connect an alert to the industrial action behind it. An authorized source does not prove operator intent; investigation still needs process context.'],
  ['Configurable, traceable rules', 'Rules express operations, allowlists and stateful conditions such as write bursts and communication gaps. Each rule identifier connects an alert to its logic. Thresholds require tuning to the site’s normal operating cycle.'],
  ['Public dataset validation', 'Project records document selected public captures from the Lemay Modbus dataset, QUT S7comm dataset, UOWM DNP3 dataset and NPS ControlLogix corpus. They exercise specific parser and rule paths, rather than establish comprehensive industrial validation.'],
  ['Tests and field effectiveness', 'Automated tests check implementation behaviour against defined inputs. They cannot establish a plant-wide false-positive rate, throughput, safety or detection accuracy. Those need representative benign operation and independent field evaluation.'],
];
const roadmap = [
  ['Physical capture validation', 'Validate managed-switch SPAN or network TAP capture and separate management access on real hardware.'],
  ['Compact sensor deployment', 'Evaluate Raspberry Pi deployment, interfaces, cooling and capture performance. The model on this website is a concept.'],
  ['Longer operational baselines', 'Calibrate thresholds against representative benign operation and expand independent field evaluation.'],
  ['Deployment controls & ML research', 'Validate deployment authentication and TLS, then explore machine-learning anomaly detection as a separate research layer.'],
];
const datasets = [
  ['Lemay Modbus dataset', 'Modbus TCP'],
  ['QUT S7comm dataset', 'S7comm'],
  ['UOWM DNP3 dataset', 'DNP3'],
  ['NPS ControlLogix corpus', 'EtherNet/IP'],
];
export default function Research() {
  return <>
    <PageSchema name="OT/ICS Security Research & Evidence" path="/research/" description="SentinelOT research methodology, protocol scope, evidence limitations and development roadmap." />
    <section className="page-hero shell" aria-labelledby="research-title">
      <div>
        <h1 id="research-title">Show the evidence. Make the limits clear.</h1>
        <p className="lede">SentinelOT began at FAST NUCES Islamabad. We are building toward practical industrial monitoring through transparent implementation and bounded validation.</p>
        <div className="hero-actions"><BriefLink /><Link href="/about/" className="text-link">Meet the team <Arrow size={16} /></Link></div>
      </div>
      <div className="facts-card">
        <strong>Public datasets in the evidence</strong>
        <ul>{datasets.map(([name, protocol]) => <li key={name}><span>{name}</span><em>{protocol}</em></li>)}</ul>
        <p className="small-copy">Selected captures exercise specific parser and rule paths, not comprehensive industrial validation.</p>
      </div>
    </section>

    <section className="section soft" aria-labelledby="status-title"><div className="shell status-layout">
      <div>
        <h2 id="status-title">A working prototype. Further validation ahead.</h2>
        <p className="lede">The end-to-end lab path connects passive capture, discovery, configurable detection rules, local vulnerability matching and dashboard evidence.</p>
        <p className="small-copy more-link">No production readiness, customer deployments or independent performance certification is claimed.</p>
      </div>
      <StatusPanel title="Lab today, field next" />
    </div></section>

    <section className="section shell" aria-labelledby="approach-title">
      <div className="section-head"><h2 id="approach-title">Built to be examined.</h2><p>Explainability means an operator can follow the evidence, question a match and understand the boundaries.</p></div>
      <div className="evidence-list">{evidence.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>

    <section className="section soft" id="articles" aria-labelledby="articles-title"><div className="shell">
      <div className="section-head"><h2 id="articles-title">Research articles.</h2><p>What we tested, what it showed and where it stops, written from the prototype’s own records.</p></div>
      <ArticleList />
    </div></section>

    <section className="section" id="limitations" aria-labelledby="limits-title"><div className="shell split">
      <div><h2 id="limits-title">Context matters. So do the gaps.</h2><p className="lede">The known limitations, stated plainly so nobody has to find them later.</p></div>
      <div className="faq">
        <details open><summary>Capture and protocol coverage</summary><p>Visibility depends on what crosses the monitored link, capture quality and the installed analyzers. Silent devices may remain unseen. S7comm coverage does not imply S7comm Plus support. DNP3 enumeration and information gathering remain documented gaps.</p></details>
        <details open><summary>Vulnerability matching needs identity</summary><p>Results depend on approved device identity, firmware and CPE mappings, plus controlled intelligence updates. Missing inputs stay unknown. No known vulnerability match is not a safety assurance.</p></details>
        <details><summary>Independent datasets have boundaries</summary><p>Selected public captures support individual parser and rule paths. They do not calibrate every rule, establish field accuracy or reproduce the operating cycle of a customer environment.</p></details>
        <details><summary>Hardware and deployment remain to be validated</summary><p>Raspberry Pi deployment, real SPAN/TAP capture, long-duration threshold calibration and deployment authentication/TLS remain work ahead. Local dashboard hardening does not by itself establish production readiness.</p></details>
      </div>
    </div></section>

    <section className="section soft" id="roadmap" aria-labelledby="roadmap-title"><div className="shell split">
      <div><h2 id="roadmap-title">A deliberate path forward.</h2><p className="lede">Development goals, with no delivery dates or completion claims attached.</p></div>
      <div className="roadmap">{roadmap.map(([title, body]) => <article key={title}><span className="state">Planned</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>
    </div></section>
    <ContactBand />
  </>;
}
