import Link from 'next/link';
import ProductGallery from '@/components/ProductGallery';
import NetworkAnimation from '@/components/NetworkAnimation';
import PageSchema from '@/components/PageSchema';
import StatusPanel from '@/components/StatusPanel';
import Pipeline from '@/components/Pipeline';
import { Arrow, ContactBand, DemoLink } from '@/components/Site';
import { Copy, Lock, Rules, capabilityIcons } from '@/components/Icons';
import { capabilities, captureEvidence, localPrinciples, screenshotSizes, screenshotSrcSet, team, views } from '@/lib/content';

const principleIcons = { copy: Copy, local: Lock, rules: Rules } as const;
const overview = views[0];

export default function Home() {
  return <>
    <PageSchema name="SentinelOT — Offline-first OT/ICS Security" path="/" description="Offline-first industrial network monitoring research prototype developed at FAST NUCES Islamabad." />

    <section className="shell" aria-labelledby="hero-title">
      <div className="hero">
        <div>
          <h1 id="hero-title">See what’s talking to your PLCs. Know why it was flagged.</h1>
          <p className="hero-lede">SentinelOT watches a copy of your OT traffic, maps the assets talking on it, and explains each alert with the decoded operation and the rule that matched. Your data stays on site.</p>
          <div className="hero-actions"><DemoLink /><Link className="button secondary" href="/product/">See the product</Link></div>
          <p className="status-line"><span className="status-dot" aria-hidden="true" /><span><strong>Research prototype</strong>, validated in an isolated lab. Developed at FAST NUCES Islamabad.</span></p>
        </div>
        <figure className="hero-visual">
          <div className="window">
            <div className="window-bar"><span className="mono">sentinelot / overview</span><span className="window-state">Retained lab data</span></div>
            <img src={overview.image} alt={overview.alt} srcSet={screenshotSrcSet(overview.image)} sizes={screenshotSizes.hero} width={captureEvidence.width} height={captureEvidence.height} fetchPriority="high" />
          </div>
          <figcaption className="window-caption">The running prototype, {captureEvidence.date}. Lab devices were offline, so the counts shown are retained data marked stale. <a href="#tour-title">See all seven views</a></figcaption>
        </figure>
      </div>
      <div className="protocol-row" aria-label="Industrial protocols in scope">
        <p>Decodes</p>
        <ul><li>Modbus TCP</li><li>Siemens S7comm</li><li>DNP3</li><li>EtherNet/IP · CIP</li></ul>
        <Link href="/product/#protocols" className="text-link">Protocol scope and limits <Arrow size={16} /></Link>
      </div>
    </section>

    <section className="section soft" aria-labelledby="tour-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="tour-title">One console for the whole investigation.</h2>
          <p>Seven views, from capture health to candidate CVEs. Every screen below is a capture of the working prototype, not a mock-up.</p>
        </div>
        <ProductGallery initial={1} />
      </div>
    </section>

    <section className="section shell" aria-labelledby="capabilities-title">
      <div className="section-head">
        <h2 id="capabilities-title">Built for the questions an OT engineer asks first.</h2>
        <p>What is on this network, what is it doing, and should I worry about it? Four capabilities answer them in order.</p>
      </div>
      <div className="capability-grid">{capabilities.map(item => {
        const Icon = capabilityIcons[item.id];
        return <article key={item.id} className="capability">
          <Icon size={24} />
          <h3>{item.title}</h3>
          <p className="benefit">{item.benefit}</p>
          <p>{item.summary}</p>
        </article>;
      })}</div>
      <p className="more-link"><Link href="/product/#capabilities" className="text-link">How each capability works <Arrow size={16} /></Link></p>
    </section>

    <section className="band-deep" aria-labelledby="how-title">
      <div className="shell">
        <div className="how-layout">
          <div>
            <div className="section-head stacked">
              <h2 id="how-title">It reads a copy. The control path never notices.</h2>
              <p>A managed-switch mirror port (SPAN), or a network TAP, a small device that copies traffic off a cable, hands SentinelOT a copy of what passes between HMI and PLC. It is not inline and does not block commands.</p>
            </div>
          </div>
          <NetworkAnimation />
        </div>
        <Pipeline />
        <ul className="principles">{localPrinciples.map(item => {
          const Icon = principleIcons[item.id as keyof typeof principleIcons];
          return <li key={item.id}><Icon size={20} /><div><strong>{item.title}</strong><p>{item.body}</p></div></li>;
        })}</ul>
      </div>
    </section>

    <section className="section shell" aria-labelledby="status-title">
      <div className="status-layout">
        <div>
          <h2 id="status-title">Honest about where it stands.</h2>
          <p className="lede">The full path runs end to end in our lab, and selected public datasets exercise each protocol. Real-hardware capture and field evaluation come next. We will tell you which is which.</p>
          <p>See how we <Link href="/research/testing-ics-detection-rules-public-datasets/">test detection rules on public captures</Link> and what <Link href="/research/dnp3-attack-detection-zeek/">DNP3 attack detection with Zeek</Link> showed.</p>
          <div className="hero-actions"><Link className="button secondary" href="/research/">Read the research <Arrow size={16} /></Link><Link className="text-link" href="/product/#hardware">See the sensor concept <Arrow size={16} /></Link></div>
        </div>
        <StatusPanel />
      </div>
    </section>

    <section className="section soft" aria-labelledby="team-title">
      <div className="shell">
        <div className="section-head">
          <h2 id="team-title">A three-person team that shows its work.</h2>
          <p>OT security, platform engineering and lab integration, working from FAST NUCES Islamabad.</p>
        </div>
        <div className="team-row">{team.map(person => <article key={person.email} className="person">
          <span className="avatar" aria-hidden="true">{person.name.split(' ').map(part => part[0]).join('')}</span>
          <h3>{person.name}</h3>
          <p className="role">{person.role}</p>
          <a href={`mailto:${person.email}`}>{person.email}</a>
        </article>)}</div>
        <div className="team-foot"><span>Research project · FAST NUCES Islamabad</span><Link href="/about/" className="text-link">About the team <Arrow size={16} /></Link></div>
      </div>
    </section>

    <ContactBand />
  </>;
}
