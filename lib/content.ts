export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sentinelot.site').origin;
// When the public pages last changed. Used by the sitemap, structured data, footer and llms.txt: update it with each content change.
export const lastUpdated = { iso: '2026-12-26', label: '26 December 2026' };
export const isPublicSite =process.env.VERCEL_ENV !== 'preview' && process.env.NODE_ENV !== 'development' && process.env.SENTINELOT_NOINDEX !== '1';
export const captureEvidence = {
  date: '15 December 2026',
  caption: 'Captured 15 December 2026 · Running local prototype',
  context: 'Static captures · Retained lab data from 11 December 2026 · Stale status preserved',
  width: 1280,
  height: 720,
};
// Responsive WebP copies of each screenshot, written by scripts/make-screenshot-variants.py:
// keep these widths in step with that script. The JPG stays as the src fallback.
export const screenshotWidths = [640, 960, 1280];
export const screenshotSrcSet = (image: string) => screenshotWidths.map(width => `${image.replace(/\.jpg$/, `-${width}.webp`)} ${width}w`).join(', ');
// How wide each placement renders, measured at 360 to 1920 px viewports. Breakpoints follow globals.css.
export const screenshotSizes = {
  hero: '(min-width: 1081px) 620px, calc(100vw - 32px)',
  tour: '(min-width: 1081px) 860px, (min-width: 1000px) 960px, calc(100vw - 32px)',
  demo: '(min-width: 1081px) 720px, (min-width: 1000px) 960px, calc(100vw - 32px)',
  console: '(min-width: 861px) 420px, calc(100vw - 64px)',
};
type TeamMember = { name: string; role: string; email: string; primary: boolean; bio?: string; employer?: string; links?: { label: string; href: string }[] };
export const team: TeamMember[] = [
  { name: 'Muhammad Abdullah', role: 'Project Lead & OT Security', email: 'i232064@isb.nu.edu.pk', primary: true, employer: 'NovuLabs',
    bio: 'Information security engineer at NovuLabs with a focus on OT security. Leads the SentinelOT project.', links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-abdullah-cys/' },
    { label: 'GitHub', href: 'https://github.com/gullu17-ai' },
  ] },
  { name: 'Usman Khan', role: 'Platform & Dashboard Development', email: 'i232069@isb.nu.edu.pk', primary: true },
  { name: 'Momin Amin', role: 'Industrial Lab & Integration', email: 'i232081@isb.nu.edu.pk', primary: false },
];
// Request a demo is an email to the project lead; the site sends nothing itself.
export const demoEmail = team[0].email;
export const demoHref = `mailto:${demoEmail}?subject=${encodeURIComponent('SentinelOT demo request')}`;
export const capabilities = [
  { id: 'monitoring', title: 'Passive monitoring', benefit: 'Observe without getting in the way.', summary: 'Inspect a copy of HMI and PLC communications, without becoming part of the control path.', detail: 'A switch mirror port or network TAP feeds copied traffic to the sensor. Normal monitoring is passive; SentinelOT does not block control commands.' },
  { id: 'discovery', title: 'Asset discovery', benefit: 'Know what’s communicating.', summary: 'Find observed endpoints, their protocols and inferred roles in one local inventory.', detail: 'Discovery uses observed endpoints, server ports and communication direction. Silent devices may remain unseen, and an inferred role is not a verified device identity.' },
  { id: 'detection', title: 'Explainable detection', benefit: 'Understand why it was flagged.', summary: 'Connect an alert to a decoded operation, a configurable rule and its supporting context.', detail: 'Protocol-aware rules flag defined operations and behavioural thresholds. Operators can examine the rule and event evidence; a rule match still requires process context.' },
  { id: 'vulnerabilities', title: 'Offline vulnerability matching', benefit: 'Bring vulnerability context closer.', summary: 'Match reviewed device identities against locally imported intelligence.', detail: 'Matching requires approved identities, firmware and product mappings. Missing inputs stay explicitly unknown. No known match is not proof that a device is safe; intelligence needs controlled updates.' },
];
export const applications = [
  ['Water treatment', 'Understand tank, pump and setpoint communications.'],
  ['Hydropower', 'Investigate control exchanges and operational changes.'],
  ['Electrical utilities', 'Review outstation communications and DNP3 controls.'],
  ['Manufacturing', 'Trace controller interactions and unexpected writes.'],
];
export const views = [
  { id: 'overview', name: 'Overview', image: '/media/overview-current.jpg', description: 'See capture health, observed assets, stored alerts and telemetry freshness at a glance.', alt: 'SentinelOT security overview captured on 15 December 2026, showing capture running, five observed assets across four protocols, stored alert counts and stale telemetry from retained lab data.' },
  { id: 'inventory', name: 'Asset Inventory', image: '/media/asset-inventory-current.jpg', description: 'See observed endpoints, inferred roles and the protocols they use.', alt: 'SentinelOT asset inventory captured on 15 December 2026, showing retained PLC and HMI records with roles, four protocols, product identity and not-recently-observed status.' },
  { id: 'events', name: 'Protocol Events', image: '/media/protocol-events-current.jpg', description: 'Trace industrial operations back to normalized protocol records.', alt: 'SentinelOT protocol events captured on 15 December 2026, showing the retained event window of decoded Modbus TCP read requests and responses between HMI and PLC.' },
  { id: 'alerts', name: 'Alerts', image: '/media/alerts-current.jpg', description: 'Review rule matches with the context needed to investigate.', alt: 'SentinelOT alert investigations captured on 15 December 2026, showing stored alert history with a DNP3 communication gap detection, severity and investigation status.' },
  { id: 'network', name: 'Network Map', image: '/media/network-map-current.jpg', description: 'Follow observed communication between discovered endpoints.', alt: 'SentinelOT network map captured on 15 December 2026, showing retained HMI and PLC communication over Modbus TCP, S7comm, DNP3 and EtherNet/IP.' },
  { id: 'vulnerabilities', name: 'Vulnerabilities', image: '/media/vulnerabilities-current.jpg', description: 'Review local candidate CVE matches and the identity gaps that affect assessment.', alt: 'SentinelOT offline vulnerability assessment captured on 15 December 2026, showing a stale local database notice, candidate CVE counts and identity gaps. Candidates are not proof of exploitability.' },
  { id: 'readiness', name: 'OT Readiness', image: '/media/ot-readiness-current.jpg', description: 'Check passive-monitoring evidence against four OWASP OT risk categories.', alt: 'SentinelOT OT readiness view captured on 15 December 2026, showing sensor availability, vulnerability evidence, signed intelligence and asset baseline status. Readiness evidence, not a compliance certification.' },
];
export type DemoMedia = { src: string; poster: string; captions: string; transcript: string };
// Set only when the actual recording, reviewed captions, poster and transcript are supplied.
export const demoMedia: DemoMedia | null = null;
export const protocols = [
  { name: 'Modbus TCP', scope: 'Lab polling and controlled writes; selected public benign and fake-command captures.', limit: 'Coverage depends on decoded functions. Not every diagnostic or programming operation has independent validation.' },
  { name: 'Siemens S7comm', scope: 'Lab read/write traffic; selected public control, threshold-change and write-flood captures.', limit: 'S7comm coverage does not imply S7comm Plus support. Lifecycle and program-transfer paths need broader evidence.' },
  { name: 'DNP3', scope: 'Lab traffic and selected public command, restart, communication-gap and replay scenarios.', limit: 'Enumeration and information-gathering scenarios lack reliable signals in the current logs. Product identity remains manual.' },
  { name: 'EtherNet/IP / CIP', scope: 'Lab traffic; selected public controller and session-exhaustion captures.', limit: 'Coverage follows the installed analyzer and decoded services. A physical mode change may produce no network control request.' },
];
// Where the project stands, restated from the Research page. Keep the two in step.
export const projectStatus: { label: string; detail: string; state: 'lab' | 'planned' }[] = [
  { label: 'End-to-end lab path', detail: 'Passive capture, discovery, rules, vulnerability matching and dashboard', state: 'lab' },
  { label: 'Selected public dataset captures', detail: 'Modbus TCP, S7comm, DNP3 and EtherNet/IP parser and rule paths', state: 'lab' },
  { label: 'Physical SPAN / TAP capture', detail: 'Managed-switch mirror or network TAP on real hardware', state: 'planned' },
  { label: 'Compact sensor deployment', detail: 'Raspberry Pi interfaces, cooling and capture performance', state: 'planned' },
  { label: 'Independent field evaluation', detail: 'Longer baselines and representative benign operation', state: 'planned' },
];
export const localPrinciples = [
  { id: 'copy', title: 'Passive', body: 'Reads a copy of traffic from a mirror port or TAP. Never sits in the control path.' },
  { id: 'local', title: 'Local', body: 'Assets, events and alerts stay on local infrastructure. No cloud connection required.' },
  { id: 'rules', title: 'Explainable', body: 'Every alert points to a decoded operation and the rule that matched it.' },
];
