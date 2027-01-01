import Link from 'next/link';
import ArticleLayout from '@/components/Article';
import { getArticle } from '@/lib/articles';
import { articleMetadata } from '@/lib/metadata';

const article = getArticle('public-ics-suricata-snort-rules');
export const metadata = articleMetadata(article);

const sources = [
  { label: 'Leargas Security public Suricata rules', href: 'https://github.com/LeargasSecurity/leargas-suricata-public-rules' },
  { label: 'Leargas Security Suricata ICS parsers (S7)', href: 'https://github.com/LeargasSecurity/suricata-ics-parsers' },
  { label: 'Digital Bond Quickdraw for Snort', href: 'https://github.com/digitalbond/Quickdraw-Snort' },
  { label: 'Digital Bond Quickdraw for Suricata', href: 'https://github.com/digitalbond/Quickdraw-Suricata' },
  { label: 'OISF Suricata', href: 'https://github.com/OISF/suricata' },
];

const inventory = [
  ['Leargas public Suricata rules', '5e60fcf', '5', '7', '0', '7'],
  ['Leargas S7 Suricata rules', '53f946c', '0', '0', '25', '0'],
  ['Digital Bond Quickdraw (Snort)', '665e171', '14', '22', '2', '0*'],
  ['Digital Bond Quickdraw (Suricata)', 'd76485f', '0', '0', '0', '20'],
  ['OISF Suricata decoder-event rules', 'e4f6fa7', '8', '8', '0', '2'],
  ['OT Sentinel Sigma/Wazuh rules†', '49252c8', '8', '7', '0', '0'],
];

export default function Page() {
  return <ArticleLayout article={article} sources={sources}>
    <p>A reasonable question for any detection project is how its rules compare with what is already published. On 4 November 2026 we tried to answer it properly for SentinelOT’s four protocols. The count itself mattered less than what it showed about copying rules between systems.</p>

    <h2>There is no honest total</h2>
    <p>Nobody can count every OT detection rule in existence. Commercial rule sets from vendors such as Dragos, Nozomi and Claroty, and paid feeds such as Emerging Threats Pro, are not published in full. Private SOC rules are not public at all. Public projects use different rule models and often translate the same detection from one to another.</p>
    <p>What we could do was count the public entries we could verify, for the four protocols SentinelOT covers, at fixed revisions. One of those sources has since been removed from public view (see the note under the table), so anyone can now repeat only the part of the count that comes from the others. On the day we counted, the minimum came to <strong>135 published rule entries</strong>: 35 for Modbus TCP, 44 for DNP3, 27 for S7comm and 29 for EtherNet/IP and CIP.</p>
    <div className="table-scroll" tabIndex={0}><table className="data-table">
      <caption>Public rule entries by source, as of 4 November 2026</caption>
      <thead><tr><th scope="col">Source</th><th scope="col">Revision</th><th scope="col" className="num">Modbus</th><th scope="col" className="num">DNP3</th><th scope="col" className="num">S7comm</th><th scope="col" className="num">EtherNet/IP</th></tr></thead>
      <tbody>{inventory.map(([source, revision, ...counts]) => <tr key={source}><td>{source}</td><td><code>{revision}</code></td>{counts.map((count, i) => <td key={i} className="num">{count}</td>)}</tr>)}</tbody>
      <tfoot><tr><th scope="row" colSpan={2}>Total, 135</th><td className="num">35</td><td className="num">44</td><td className="num">27</td><td className="num">29</td></tr></tfoot>
    </table></div>
    <p className="table-note">* The two Quickdraw Snort EtherNet/IP entries use the same SIDs as entries in the Quickdraw Suricata file, so they were removed as exact duplicates. † The OT Sentinel repository (MHaggis/OT-Sentinel on GitHub) was public when counted on 4 November 2026 and was no longer publicly available on 21 December 2026.</p>
    <p>The method: pin each repository to the revision shown, count active protocol-specific rule declarations (not comments or examples), assign each to one protocol, and remove exact duplicate SIDs. Semantic duplicates stay in, because proving that two rules in different languages detect the same thing needs manual review.</p>

    <h2>135 is not 135 attack behaviours</h2>
    <p>SentinelOT has 79 rules: 19 for Modbus TCP, 18 for S7comm, 23 for DNP3, 18 for EtherNet/IP and one that spans protocols. It is tempting to read 135 minus 79 as 56 missing rules. That subtraction means nothing.</p>
    <p>The public count mixes packet signatures, parser-event rules and log rules. A packet signature set might have one rule per Modbus function code. A single behavioural rule, such as “a write from a source that is not on the allowlist”, covers all of those function codes at once. Going the other way, one public rule can stand for several of ours. The two numbers count different units.</p>

    <h2>Why we did not import them</h2>
    <p>The obvious shortcut was to convert the public rules and load them in. We decided against it, because the rules would look present and never fire.</p>
    <ul className="bullets">
      <li><strong>Suricata and Snort signatures</strong> inspect packets and parser events as they pass through the engine.</li>
      <li><strong>Sigma and Wazuh rules</strong> inspect log lines.</li>
      <li><strong>SentinelOT</strong> evaluates normalized Zeek records, and keeps state over time: write bursts, request rates, communication gaps.</li>
    </ul>
    <p>A signature that matches a byte pattern at a packet offset has nothing to match against in a Zeek record that has already decoded those bytes into named fields. Translating the text of a rule does not translate what it can see.</p>
    <p>So each external rule is treated as a hypothesis instead. To bring one across, we map it to fields Zeek actually produces, deduplicate it by behaviour against what already exists, test it on a capture where it should fire, and test it against a benign boundary where it should not. Licences also have to be checked before redistributing anyone’s rule content. The inventory records counts and provenance only; it does not copy rule text.</p>

    <h2>What the exercise showed us</h2>
    <p>Lining our rules up against public ones was most useful for exposing what the logs cannot express:</p>
    <ul className="bullets">
      <li><strong>Process values.</strong> Zeek’s Modbus log contains function codes but not register addresses or values. A process rule such as “register 101 must stay within an approved range” needs an analyzer that exports those fields.</li>
      <li><strong>CIP responses.</strong> Proving EtherNet/IP control responses needs a real adapter or a capable emulator. The OpenPLC listener in our lab does not provide complete CIP behaviour, so that path is request capture only.</li>
      <li><strong>Thresholds.</strong> Rate and burst thresholds need representative benign captures from more than one small lab. A tuning script now produces threshold recommendations from such captures, without changing active rules on its own.</li>
    </ul>
    <p>We also will not make up evidence to fill these gaps. New test cases are added only when their packet contents and labels can be independently verified. How the existing cases were chosen is described in <Link href="/research/testing-ics-detection-rules-public-datasets/">testing ICS detection rules against public captures</Link>.</p>

    <h2>If you are comparing rule sets</h2>
    <ul className="bullets">
      <li>Ask what each rule inspects: packets, parsed fields or logs. Counts across engines are not comparable.</li>
      <li>Pin revisions when you count, or the number cannot be checked.</li>
      <li>Treat a ported rule as untested until it has fired on a positive capture and stayed quiet on a benign one.</li>
    </ul>
  </ArticleLayout>;
}
