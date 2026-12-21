import Link from 'next/link';
import ArticleLayout, { Capture } from '@/components/Article';
import { getArticle } from '@/lib/articles';
import { articleMetadata } from '@/lib/metadata';
import { views } from '@/lib/content';

const article = getArticle('testing-ics-detection-rules-public-datasets');
export const metadata = articleMetadata(article);
const events = views.find(view => view.id === 'events')!;

const sources = [
  { label: 'Lemay and Fernandez, “Providing SCADA Network Data Sets for Intrusion Detection Research”, USENIX CSET ’16', href: 'https://www.usenix.org/conference/cset16/workshop-program/presentation/lemay' },
  { label: 'Modbus SCADA dataset repository (Antoine Lemay)', href: 'https://github.com/antoine-lemay/Modbus_dataset' },
  { label: 'Queensland University of Technology 2017 S7comm dataset', href: 'https://github.com/qut-infosec/2017QUT_S7comm' },
  { label: 'Labtainers plc-forensics-adv lab (NPS ControlLogix captures)', href: 'https://github.com/mfthomps/Labtainers/tree/master/labs/plc-forensics-adv' },
  { label: 'SentinelOT research evidence and limitations', href: '/research/' },
];

const hashes = [
  ['Modbus', 'polling-benign.pcap', 'edd76df2510156f7a2c42a3fec7cd838ba5c8ab06a88aa72b1dc118af9ae111f'],
  ['Modbus', 'fake-command.pcap', 'd7be8181537d9674bf39685c189063a8abf2d60df0ace40fbca96103624048c7'],
  ['S7comm', 'control-hmi.pcap.zip', 'c2208c87fee0fc68e1616c56e89a460fbd41659171d516cda9dcdc0fbaba6d74'],
  ['S7comm', 'change-upper-threshold.pcap', '3eb39bfaf2d0947952cd8bc0c2d80e97e7866e76649677b980eacfa0630efd4e'],
  ['S7comm', 'write-flood.pcap', '76491d5b256d030b07b4c584aea3f9680a096c27b1f5e327ba23c6553b28ea1d'],
  ['EtherNet/IP', 'controller-normal.pcap', '8e07d5e8035698eaa07398aef23c2fbbc7a44267486e0b131033663fc5b37d7e'],
  ['EtherNet/IP', 'controller-abnormal.pcap', '5cd788e4dcc7984bcf1f0dba093efaa57491e57d20e26ed0aa671555491ff669'],
  ['EtherNet/IP', 'register-session-dos.pcap', '4a38aab3f8427560145449293de3e60d71f8e61b737232a5e102d85eb1d33535'],
];

export default function Page() {
  return <ArticleLayout article={article} sources={sources}>
    <p>Testing detection rules only against traffic you generated yourself has a blind spot: the rules and the test traffic share the same assumptions. Our lab runs an OpenPLC controller and a FUXA HMI in an isolated virtual network. That is enough to build the pipeline, but not to show that a rule recognizes a write it was not written around.</p>
    <p>So SentinelOT’s rules are also checked against packet captures published by people with no connection to the project. Each case has a known answer: benign traffic that must stay quiet, or a labelled attack that must raise a specific alert from a specific source.</p>

    <h2>How the check runs</h2>
    <p>The captures are not stored in our repository. A pinned downloader fetches each selected file and verifies its SHA-256 before anything else happens. The validation runner then passes it through the same path as live traffic: Zeek decodes the protocol, SentinelOT normalizes each record, the asset-oriented allowlist is applied and the rule engine decides. The results below were produced with Zeek 8.0.10 and a pinned ICSNPP EtherNet/IP analyzer.</p>

    <h2>The datasets</h2>
    <h3>Modbus TCP: Lemay and Fernandez</h3>
    <p>Antoine Lemay and José M. Fernandez published Modbus SCADA traffic with their USENIX CSET ’16 paper. We used the benign six-RTU polling capture and the labelled fake-command capture. In the attack, packets 4,782 to 4,791 are labelled malicious. Zeek identifies the attack request as <code>WRITE_SINGLE_COIL</code> from <code>192.168.1.101</code> to <code>192.168.1.102</code>; the normal master is <code>192.168.1.100</code>.</p>
    <h3>Siemens S7comm: Queensland University of Technology</h3>
    <p>From QUT’s 2017 S7comm dataset we used the benign HMI control capture, <code>ChangeUpperThreshold</code> and <code>ConveyorBeltGateChangeDirection_Flooding</code>. The attack metadata names <code>10.10.10.66</code> as the attacker, <code>10.10.10.20</code> as the HMI and <code>10.10.10.10</code> as the PLC. Zeek decoded one attacker <code>Write Variable</code> in the threshold change and 22,177 of them in the flood.</p>
    <h3>EtherNet/IP and CIP: Naval Postgraduate School</h3>
    <p>The NPS ControlLogix network-forensics corpus, reproducible through the Labtainers <code>plc-forensics-adv</code> lab, gave us normal and abnormal controller-mode captures and a <code>RegisterSession</code> resource-exhaustion attack. <code>10.1.30.1</code> is the normal HMI; <code>10.1.40.1</code> runs the attack, which reaches 268 unique requests per second.</p>

    <h2>Results</h2>
    <div className="table-scroll" tabIndex={0}><table className="data-table">
      <caption>Independent capture cases and the expected High or Critical result</caption>
      <thead><tr><th scope="col">Case</th><th scope="col" className="num">Records</th><th scope="col">Expected result</th><th scope="col">Result</th></tr></thead>
      <tbody>
        <tr><td>Modbus benign polling</td><td className="num">12,852</td><td>No alert</td><td>Pass</td></tr>
        <tr><td>Modbus fake command</td><td className="num">2,466</td><td><code>modbus-write</code> from <code>192.168.1.101</code></td><td>Pass</td></tr>
        <tr><td>S7comm benign control sample</td><td className="num">28,281</td><td>No alert</td><td>Pass</td></tr>
        <tr><td>S7comm threshold change</td><td className="num">26</td><td><code>s7comm-write</code> from <code>10.10.10.66</code></td><td>Pass</td></tr>
        <tr><td>S7comm write flood</td><td className="num">45,124</td><td>Write, write burst and request flood</td><td>Pass</td></tr>
        <tr><td>EtherNet/IP benign controller</td><td className="num">356</td><td>No alert</td><td>Pass</td></tr>
        <tr><td>EtherNet/IP physical mode change</td><td className="num">3,118</td><td>No alert: a physical switch sends no network request</td><td>Pass</td></tr>
        <tr><td>EtherNet/IP session exhaustion</td><td className="num">59,182</td><td>Unauthorized registration, registration burst and request flood from <code>10.1.40.1</code></td><td>Pass</td></tr>
      </tbody>
    </table></div>
    <p>Four of the eight cases pass by staying quiet, and that matters as much as the alerts. The physical mode change is the instructive one. Someone turns the key switch on the controller, the controller changes mode, and nothing crosses the network that asks it to. A passive monitor cannot see that, so the correct result is no network alert. It is also a reminder of what network monitoring can never tell you on its own.</p>

    <h2>The bug the benign capture found</h2>
    <p>The benign EtherNet/IP capture caught a real counting error. CIP can bundle several services into one Multiple Service Packet, and the analyzer writes a separate log row for each embedded service. Counting rows, normal controller traffic appeared to reach 55 requests per second, close to flood territory. It actually carried four unique requests per second.</p>
    <p>Request-rate rules now count unique requests by Zeek’s <code>packet_correlation_id</code> instead of log rows. Without a benign capture from someone else’s network, that threshold would have been tuned around an inflated number.</p>
    <Capture image={events.image} alt={events.alt} path="events" caption={<>Decoded Modbus TCP requests and responses in the prototype’s protocol event view, captured 15 December 2026 from retained lab data.</>} />

    <h2>Every configured rule, tested at its boundary</h2>
    <p>Public captures only exist for some attacks, so they cannot exercise every rule. A second, deterministic gate covers the rest. It derives test scenarios from the enabled rule configuration and checks all 79 rules: 19 Modbus TCP, 18 S7comm, 23 DNP3, 18 EtherNet/IP and one cross-protocol rule. For each rule it checks:</p>
    <ul className="bullets">
      <li>a positive trigger exactly at the configured boundary;</li>
      <li>a benign case immediately below or outside that boundary;</li>
      <li>the severity for an unauthorized source, and the severity for an allowlisted one.</li>
    </ul>
    <p>It also compares the tested rule identifiers with the enabled ones, so adding a rule without a test fails the suite. That gives full coverage of the configured rule logic. It does not turn selected public captures into a baseline for any real plant.</p>

    <h2>What this does not show</h2>
    <p>Each public dataset proves the parser and at least one benign and one attack path for its protocol. Most rule families still have no matching labelled capture:</p>
    <div className="table-scroll" tabIndex={0}><table className="data-table">
      <caption>Rule families without independent labelled captures</caption>
      <thead><tr><th scope="col">Protocol</th><th scope="col">Still needs labelled captures for</th></tr></thead>
      <tbody>
        <tr><td>Modbus TCP</td><td>Diagnostics, programming, scans, exceptions, floods and communication gaps</td></tr>
        <tr><td>S7comm</td><td>PLC lifecycle, program transfer, force, security and time functions, scans, errors and communication gaps</td></tr>
        <tr><td>EtherNet/IP</td><td>Lifecycle, object, configuration and connection management, discovery, class and service scans, errors and communication gaps</td></tr>
        <tr><td>DNP3</td><td>Freeze, configuration, time, file, authentication, scans, fanout, unsolicited and confirm bursts, and richer object-level evidence</td></tr>
      </tbody>
    </table></div>
    <p>The S7comm benign case also has a boundary. It uses the first 50,000 packets of an eight-hour capture, so that the generated log fits the prototype’s 20 MiB input limit. It is a bounded regression sample, not an evaluation of every benign state in the full capture.</p>
    <p>Thresholds remain deployment policy. Before treating defaults as a baseline, a site should run the same method against its own full operating cycle. The DNP3 results are in <Link href="/research/dnp3-attack-detection-zeek/">detecting DNP3 attacks with Zeek</Link>.</p>

    <h2>File hashes</h2>
    <p>If you test against the same files, these are the SHA-256 values our downloader expects.</p>
    <div className="table-scroll" tabIndex={0}><table className="data-table hashes">
      <caption>SHA-256 of each selected capture</caption>
      <thead><tr><th scope="col">Protocol</th><th scope="col">File</th><th scope="col">SHA-256</th></tr></thead>
      <tbody>{hashes.map(([protocol, file, hash]) => <tr key={file}><td>{protocol}</td><td><code>{file}</code></td><td><code>{hash}</code></td></tr>)}</tbody>
    </table></div>
  </ArticleLayout>;
}
