import Link from 'next/link';
import ArticleLayout, { Capture } from '@/components/Article';
import { getArticle } from '@/lib/articles';
import { articleMetadata } from '@/lib/metadata';
import { views } from '@/lib/content';

const article = getArticle('dnp3-attack-detection-zeek');
export const metadata = articleMetadata(article);
const alerts = views.find(view => view.id === 'alerts')!;

const sources = [
  { label: 'University of West Macedonia DNP3 Intrusion Detection Dataset (Zenodo record 7348493)', href: 'https://zenodo.org/records/7348493' },
  { label: 'Zeek network security monitor', href: 'https://zeek.org/' },
  { label: 'SentinelOT protocol scope and limits', href: '/product/#protocols' },
  { label: 'SentinelOT known limitations', href: '/research/#limitations' },
];

export default function Page() {
  return <ArticleLayout article={article} sources={sources}>
    <p>DNP3 carries commands and telemetry between control centres and outstations, mostly in electrical and water utilities. Most published advice on detecting DNP3 attacks stops at a list of dangerous function codes. We wanted to know how far that list actually gets you, so we ran a public, labelled attack dataset through the pipeline SentinelOT uses in the lab: Zeek decodes the traffic, SentinelOT normalizes each record, and protocol-aware rules decide what deserves an alert.</p>
    <p>The short version: function codes caught five of the nine attack scenarios. Timing caught two more. Two scenarios left nothing in the logs that a rule could honestly use.</p>

    <h2>The dataset</h2>
    <p>We used the DNP3 intrusion detection dataset published by the University of West Macedonia on Zenodo. It contains 156 packet captures and labelled CSV material for nine attack scenarios, about 194 MB compressed and 1.4 GB unpacked. We parsed one <code>Attacker_01</code> capture from each scenario with our Zeek configuration, then passed the resulting <code>dnp3.log</code> through SentinelOT’s parser and rule engine.</p>

    <h2>Five attacks announce themselves</h2>
    <p>Five scenarios are built on requests that a normal polling master rarely sends. Zeek records the request function code in the <code>fc_request</code> field, and each scenario’s code stood out clearly:</p>
    <div className="table-scroll" tabIndex={0}><table className="data-table">
      <caption>Attack request functions in one capture per scenario</caption>
      <thead><tr><th scope="col">Scenario</th><th scope="col">Zeek <code>fc_request</code></th><th scope="col" className="num">Requests observed</th></tr></thead>
      <tbody>
        <tr><td>Disable unsolicited messages</td><td><code>DISABLE_<wbr />UNSOLICITED</code></td><td className="num">3,384</td></tr>
        <tr><td>Cold restart</td><td><code>COLD_<wbr />RESTART</code></td><td className="num">3,368</td></tr>
        <tr><td>Warm restart</td><td><code>WARM_<wbr />RESTART</code></td><td className="num">3,368</td></tr>
        <tr><td>Initialize data</td><td><code>INITIALIZE_<wbr />DATA</code></td><td className="num">261</td></tr>
        <tr><td>Stop application</td><td><code>STOP_<wbr />APPL</code></td><td className="num">265</td></tr>
      </tbody>
    </table></div>
    <p>A function code alone is not proof of an attack. Engineers do restart outstations. So the rules grade severity by what the operation can do and by whether the source is on the site’s allowlist:</p>
    <ul className="bullets">
      <li><code>READ</code> requests and responses are telemetry. They never alert by themselves.</li>
      <li>Control and write operations raise a <strong>High</strong> alert unless the source is allowlisted.</li>
      <li>Remote restarts and application lifecycle operations raise a <strong>Critical</strong> alert. They stay <strong>High</strong> even from an allowlisted source, because the operational impact is substantial.</li>
      <li>Enabling or disabling unsolicited reporting raises a <strong>High</strong> alert, or <strong>Medium</strong> from an allowlisted source.</li>
    </ul>
    <p>Every alert carries the identifier of the rule that matched, so an operator can read the exact logic behind it.</p>
    <p>Three of these scenarios also tripped rate rules. In the multi-outstation restart and unsolicited-message campaigns, one source sent attack commands to eight outstations at 8 per second, against 2 per second in the single-outstation scenarios. A fanout threshold of 6 commands per second sits between the two. A general limit of 12 requests per second from one source also caught those campaigns, while ordinary eight-outstation polling stayed below it in the selected captures.</p>

    <h2>Two attacks only show up as timing</h2>
    <p>The man-in-the-middle denial-of-service and replay captures were mostly ordinary <code>READ</code> and <code>RESPONSE</code> traffic. A function-code rule sees nothing wrong with them. What changes is the shape of the conversation over time, so these need stateful rules:</p>
    <div className="table-scroll" tabIndex={0}><table className="data-table">
      <caption>Stateful signals and the defaults derived from them</caption>
      <thead><tr><th scope="col">Signal</th><th scope="col" className="num">Highest in other scenarios</th><th scope="col" className="num">Attack</th><th scope="col" className="num">Default threshold</th></tr></thead>
      <tbody>
        <tr><td>Silence on an established DNP3 flow</td><td className="num">35.628 s</td><td className="num">6,869.211 s (MITM DoS)</td><td className="num">300 s</td></tr>
        <tr><td>Responses with no matching request</td><td className="num">0 per minute</td><td className="num">9 per minute (replay)</td><td className="num">5 per minute</td></tr>
      </tbody>
    </table></div>
    <p>A replayed response arrives without the request that should have caused it, so counting these orphan responses exposes the replay. The denial of service shows up as a long silence on a flow that had been talking regularly.</p>
    <p>The first version of our communication-gap rule had a flaw worth sharing. It measured elapsed time only when the next event arrived on the flow. Replaying a capture, that works: traffic resumes and the gap is found. On a live network it fails exactly when it matters, because an outstation that stays silent never produces the event that would trigger the check. The rule now also evaluates established flows against wall-clock time on every live snapshot. The alert timestamp is fixed at the moment the silence began, so repeated dashboard refreshes do not raise duplicates.</p>
    <Capture image={alerts.image} alt={alerts.alt} path="alerts" caption={<>The prototype’s alert history, captured 15 December 2026 from retained lab data, including a DNP3 communication gap detection.</>} />

    <h2>Two attacks left no reliable signal</h2>
    <p>The enumeration and information-gathering scenarios produced only periodic <code>UNSOLICITED_RESPONSE</code> records in Zeek’s DNP3 log. Outstations send unsolicited responses legitimately all the time; that is how they report events without waiting to be polled. A rule that alerted on them would fire on normal telemetry.</p>
    <p>We left these two as documented gaps rather than ship a rule we knew would be noisy. Detecting them needs richer object-level fields than the current log exposes, a per-asset baseline, or correlation with connection and packet-volume evidence.</p>

    <h2>Select before operate, per connection</h2>
    <p>DNP3 controls often use select-before-operate: the master selects a point, then operates it. An <code>OPERATE</code> with no preceding <code>SELECT</code> is worth an alert. Our first implementation tracked selects by the pair of IP addresses and the responder port. An internal review found that a <code>SELECT</code> on one TCP connection could then suppress the alert for an <code>OPERATE</code> on another connection between the same hosts.</p>
    <p>Select state is now keyed by Zeek’s connection identifier and the origin port as well, plus object and point fields when the log supplies them. It usually does not: the current <code>dnp3.log</code> does not expose point-level command objects, so we do not claim point-level matching.</p>

    <h2>What “seven of nine” does and does not mean</h2>
    <p>Seven of the nine scenarios raised a relevant alert. That is scenario coverage, not an accuracy score. These captures contain attacks, so they cannot tell you how often the same rules would fire on a healthy plant. A defensible false-positive rate needs benign captures from the target site over a full operating cycle, and we do not have those yet.</p>
    <p>The thresholds above (300 seconds, 5 orphan responses a minute, 6 and 12 requests a second) are starting points taken from these captures. A real site should measure its own polling cycle before relying on them.</p>
    <p>One more limit affects vulnerability work. The Zeek DNP3 analyzer we use reports object metadata but not Device Attribute values, so DNP3 device identity stays a manual entry. We explain why identity matters in <Link href="/research/offline-vulnerability-matching-air-gapped-ot/">offline vulnerability matching for air-gapped OT networks</Link>.</p>

    <h2>If you are building DNP3 detection</h2>
    <ul className="bullets">
      <li>Alert on restart, application lifecycle and unsolicited-control function codes, and grade severity by source rather than suppressing allowlisted sources outright.</li>
      <li>Track each flow over time. Silence and orphan responses catch attacks that look like ordinary reads.</li>
      <li>Evaluate silence against the clock, not only when the next packet arrives.</li>
      <li>Do not alert on unsolicited responses alone.</li>
      <li>Measure your own polling cycle before trusting any default threshold, including ours.</li>
    </ul>
    <p>For the Modbus, S7comm and EtherNet/IP side of the same work, see <Link href="/research/testing-ics-detection-rules-public-datasets/">testing ICS detection rules against public captures</Link>.</p>
  </ArticleLayout>;
}
