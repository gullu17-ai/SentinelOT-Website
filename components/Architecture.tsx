import { Arrow, ArrowLeftRight, ArrowUp } from './Icons';
import { screenshotSizes, screenshotSrcSet } from '@/lib/content';

// Proposed physical architecture. Equipment photos are the FYP poster illustrations, not a deployment.
export default function Architecture() {
  return <section className="section" id="how-it-works" aria-labelledby="arch-title"><div className="shell">
    <div className="section-head">
      <h2 id="arch-title">Where the sensor sits.</h2>
      <p>The prototype runs in an isolated virtual lab today. A physical installation would take its copy from a managed switch or a network TAP, and serve the dashboard on a separate connection.</p>
    </div>
    <div className="arch">
      <p className="arch-label">Existing control path · unchanged</p>
      <div className="arch-row">
        <figure className="arch-node"><div className="arch-photo hmi"><img src="/media/architecture/hmi-panel.jpg" alt="Illustrative Siemens HMI panel from the FYP poster." width="640" height="359" loading="lazy" /></div><figcaption><strong>HMI / SCADA</strong><span>Operator interface</span></figcaption></figure>
        <span className="arch-link" role="img" aria-label="bidirectional control traffic"><ArrowLeftRight size={24} /></span>
        <figure className="arch-node"><div className="arch-photo switch"><img src="/media/architecture/managed-switch.jpg" alt="Illustrative Moxa industrial managed switch from the FYP poster." width="456" height="456" loading="lazy" /></div><figcaption><strong>Managed switch</strong><span>Mirror port / SPAN</span></figcaption></figure>
        <span className="arch-link" role="img" aria-label="bidirectional control traffic"><ArrowLeftRight size={24} /></span>
        <figure className="arch-node"><div className="arch-photo"><img src="/media/architecture/plc-controller.webp" alt="Illustrative Siemens S7-1200 controller from the FYP poster, not the current virtual lab controller." width="500" height="446" loading="lazy" /></div><figcaption><strong>PLC / RTU</strong><span>Process controller</span></figcaption></figure>
      </div>
      <p className="arch-drop"><strong>Mirrored traffic</strong>Capture connection · copied packets only</p>
      <div className="appliance">
        <div className="appliance-head"><img src="/media/architecture/raspberry-pi-case.webp" alt="Raspberry Pi case illustration from the FYP poster, representing the planned hardware platform." width="600" height="600" loading="lazy" /><strong>SentinelOT sensor</strong><span>Raspberry Pi 5 · planned hardware platform</span></div>
        <ul className="modules" aria-label="Sensor modules">
          <li className="module">Passive monitoring</li>
          <li className="module">Asset discovery</li>
          <li className="module">Rule-based detection</li>
          <li className="module">Offline vulnerability assessment</li>
          <li className="module is-roadmap">ML anomaly detection <em>Roadmap</em></li>
          <li className="module">Alerting &amp; reporting</li>
        </ul>
      </div>
      <p className="arch-drop"><strong>Separate management connection</strong>Operator access to the local dashboard</p>
      <figure className="arch-console">
        <div className="window"><div className="window-bar"><span className="mono">sentinelot / inventory</span></div><img src="/media/asset-inventory-current.jpg" srcSet={screenshotSrcSet('/media/asset-inventory-current.jpg')} sizes={screenshotSizes.console} alt="SentinelOT asset inventory dashboard captured from the running prototype on 15 December 2026, with retained lab data and stale status." width="1280" height="720" loading="lazy" /></div>
        <figcaption><strong>Local security dashboard</strong><p>Assets, protocol events, alerts, network map and vulnerabilities. Actual prototype screenshot with retained lab data.</p><a className="text-link" href="#platform">Explore the dashboard views <ArrowUp size={15} /></a></figcaption>
      </figure>
    </div>
    <p className="equipment-caption small-copy">Equipment illustrations are reused from the FYP poster. They show the proposed physical architecture, not a verified deployment or a vendor endorsement. A network TAP can provide the copied traffic in place of a switch mirror port.</p>
    <div className="arch-notes"><p><strong>Capture stays passive.</strong> Copied packets feed the sensor. It is not an inline gateway or an enforcement device.</p><p><strong>Management has its own path.</strong> Operator access belongs on a separate, designated connection. Physical separation still needs field validation.</p></div>
    <p className="more-link"><a className="text-link" href="/research/#roadmap">Hardware roadmap <Arrow size={16} /></a></p>
  </div></section>;
}
