// Research articles under /research/<slug>/. Each is written from the prototype's own
// records (rule research, dataset validation and vulnerability-matching notes) and must
// keep the site's evidence rules: no invented results, limits stated where claims are made.
// The sitemap, llms.txt, the Research page list and scripts/verify-export.py read this list.
export type Article = {
  slug: string;
  /** Full headline shown on the page. */
  headline: string;
  /** Shorter <title>; the layout appends " | SentinelOT". */
  title: string;
  description: string;
  /** One-paragraph summary for the article list. */
  summary: string;
  published: string;
  updated: string;
  minutes: number;
  keywords: string[];
};

export const articleAuthors = ['Muhammad Abdullah', 'Usman Khan', 'Momin Amin'];

export const articles: Article[] = [
  {
    slug: 'dnp3-attack-detection-zeek',
    headline: 'Detecting DNP3 attacks with Zeek: what seven of nine scenarios taught us',
    title: 'Detecting DNP3 Attacks with Zeek',
    description: 'We ran the UOWM DNP3 intrusion dataset through Zeek and protocol-aware rules. Seven of nine attack scenarios raised a relevant alert. Here is why two did not.',
    summary: 'Restart, stop-application and unsolicited-message attacks show up as function codes. Replay and man-in-the-middle denial of service only show up as timing. Enumeration left no reliable signal at all.',
    published: '2026-12-21',
    updated: '2026-12-21',
    minutes: 8,
    keywords: ['DNP3', 'Zeek', 'ICS intrusion detection', 'DNP3 cold restart', 'UOWM DNP3 dataset', 'OT security'],
  },
  {
    slug: 'testing-ics-detection-rules-public-datasets',
    headline: 'Testing ICS detection rules against public Modbus, S7comm and EtherNet/IP captures',
    title: 'Testing ICS Rules on Public Captures',
    description: 'How we check OT detection rules against independent packet captures: the Lemay Modbus, QUT S7comm and NPS ControlLogix datasets, the results and the limits.',
    summary: 'Eight independent cases, each with a known answer: benign traffic that must stay quiet and labelled attacks that must alert. Plus the CIP counting bug the benign capture exposed.',
    published: '2026-12-21',
    updated: '2026-12-21',
    minutes: 9,
    keywords: ['Modbus TCP', 'S7comm', 'EtherNet/IP', 'CIP', 'ICS dataset', 'pcap', 'detection rule validation', 'Zeek'],
  },
  {
    slug: 'offline-vulnerability-matching-air-gapped-ot',
    headline: 'Offline vulnerability matching for air-gapped OT networks',
    title: 'Offline CVE Matching for Air-Gapped OT',
    description: 'Matching PLCs and HMIs against NVD, CISA KEV and EPSS without internet access: device identity, explicit unknowns, a transparent score and signed updates.',
    summary: 'A local CVE database is the easy part. The hard parts are knowing what a device really is, refusing to call an unknown device safe, and moving updates across an air gap without trusting the transfer.',
    published: '2026-12-21',
    updated: '2026-12-21',
    minutes: 9,
    keywords: ['air-gapped OT', 'offline vulnerability management', 'CPE matching', 'CISA KEV', 'EPSS', 'ICS vulnerability', 'NVD'],
  },
  {
    slug: 'public-ics-suricata-snort-rules',
    headline: 'Why we did not import 135 public ICS Suricata and Snort rules',
    title: 'Why We Did Not Import 135 Public ICS Rules',
    description: 'We counted every public Modbus, DNP3, S7comm and EtherNet/IP rule we could verify: 135 entries. Why copying them into a Zeek-based monitor would fail.',
    summary: 'Packet signatures, parser events and log rules look alike but match different things. Copying them would have produced rules that look present and can never fire.',
    published: '2026-12-21',
    updated: '2026-12-21',
    minutes: 7,
    keywords: ['ICS Suricata rules', 'Snort ICS rules', 'Quickdraw', 'Modbus detection rules', 'DNP3 rules', 'OT detection engineering'],
  },
];

export const articlePath = (slug: string) => `/research/${slug}/`;

export function getArticle(slug: string): Article {
  const article = articles.find(item => item.slug === slug);
  if (!article) throw new Error(`Unknown article: ${slug}`);
  return article;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
