import { lastUpdated, siteUrl } from '@/lib/content';
import { articlePath, articles } from '@/lib/articles';

export const dynamic = 'force-static';

export function GET() {
  return new Response(`# SentinelOT

> Offline-first OT/ICS security research prototype developed at FAST NUCES Islamabad.

SentinelOT provides passive industrial traffic monitoring, observed asset discovery, explainable protocol-aware alerts and local vulnerability matching. The public website contains static product evidence and is separate from the operational monitoring dashboard.

Name note: SentinelOT here means the FAST NUCES Islamabad research prototype described on this website. It is not SentinelOne or Microsoft Sentinel.

Last updated: ${lastUpdated.iso}

## Official pages
- [Overview](${siteUrl}/): Project identity, capabilities and product screenshots.
- [Product](${siteUrl}/product/): Dashboard views, protocol scope, proposed architecture and common questions.
- [Research](${siteUrl}/research/): Evidence, dataset boundaries, limitations and roadmap.
- [Team and contact](${siteUrl}/about/): Muhammad Abdullah, Usman Khan and Momin Amin; approved contact details.

## Research articles
${articles.map(article => `- [${article.headline}](${siteUrl}${articlePath(article.slug)}): ${article.description}`).join('\n')}

## Scope and limitations
- [Protocol scope](${siteUrl}/product/#protocols): Evidence scope and limitations for each protocol.
- [Known limitations](${siteUrl}/research/#limitations): Capture, identity, dataset and deployment gaps.

The four in-scope protocols are Modbus TCP, Siemens S7comm, DNP3 and EtherNet/IP/CIP. Scope does not imply every protocol operation is supported. The current product is a research prototype, not a production-ready deployment. Raspberry Pi hardware deployment and machine-learning anomaly detection remain roadmap items. Intended industrial applications are not verified customer deployments.

## Evidence
- [Dashboard views](${siteUrl}/product/#platform): Captured screenshots of the running prototype: overview, assets, events, alerts, network map, vulnerabilities and OT readiness.
- [Product brief](${siteUrl}/downloads/sentinelot-product-brief.pdf): Two-page PDF summary.

Dashboard screenshots are genuine captures taken on 15 December 2026 of retained lab data last updated 11 December 2026, with the stale telemetry status preserved. A demonstration recording has not yet been supplied. Automated test coverage and selected public dataset scenarios do not establish real-world detection effectiveness.
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
