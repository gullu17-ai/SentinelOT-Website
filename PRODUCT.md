# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: investors and incubators judging whether SentinelOT is an industrial cybersecurity venture worth backing. They arrive from a pitch, a referral or a search, and need to understand quickly what the product does, why it is different, how far it has got, and who is building it. Then they request a demo.

Secondary (named in existing site copy, not the main target): OT security engineers and plant operators at water, hydropower, electrical utility and manufacturing sites, and research collaborators.

## Product Purpose

SentinelOT is offline-first OT/ICS security monitoring. It passively reads a copy of industrial network traffic, discovers the assets that communicate, decodes industrial protocol operations, raises explainable rule-based alerts and matches observed device identities against locally imported vulnerability intelligence, all without a cloud connection.

Success for the website: a qualified investor or incubator requests a demo, with an accurate picture of the product and its stage.

## Positioning

Industrial visibility that stays on site. SentinelOT combines four things in one local workflow: passive capture (never in the control path), protocol-aware decoding, alerts that point to the exact decoded operation and the rule that matched, and offline vulnerability matching that marks unknowns explicitly instead of implying safety. Candour about evidence and limits is part of the position.

## Operating Context

- Capture: a managed-switch mirror (SPAN) port or network TAP copies HMI-to-PLC traffic to the sensor.
- Lab today: Kali sensor and dashboard host, OpenPLC (PLC1, 10.10.10.10) and a FUXA HMI (10.10.10.20) in an isolated virtual lab; Zeek-based capture.
- Planned hardware: a compact Raspberry Pi 5-class sensor (concept only).
- Dashboard (separate app, repo `~/Desktop/sentinelot_POC`): Security Overview, Asset Inventory, Protocol Events, Alerts and Incidents, Network Map, Purdue Model, Vulnerabilities, Threat Intelligence, OT Readiness (OWASP OT categories), Evidence Reports, accounts with administrator and operator roles.

## Capabilities and Constraints

- In-scope protocols: Modbus TCP, Siemens S7comm, DNP3, EtherNet/IP / CIP. Scope does not mean every operation is supported; S7comm does not imply S7comm Plus.
- Monitoring is passive; SentinelOT does not block control commands and is not an inline gateway.
- Stage: research prototype at FAST NUCES Islamabad, demonstrated end to end in an isolated lab.
- Not yet done: physical SPAN/TAP validation, Raspberry Pi deployment, long-duration threshold calibration, independent field evaluation, deployment authentication/TLS, machine-learning anomaly detection (roadmap).
- Intended applications (water treatment, hydropower, electrical utilities, manufacturing) are intentions, not deployments.
- Primary call to action: request a demo. Visitors email the team, who show the lab prototype. The site sends no forms; email links only.
- The research-prototype status stays prominent: in the hero, with limits stated plainly where claims are made.
- Stack: existing Next.js 16 App Router site on Vercel at https://www.sentinelot.site; Home, Product, Research and About pages, with the legacy-route redirects kept.

## Brand Commitments

- Name: SentinelOT (one word, "OT" capitalised). Not related to SentinelOne or Microsoft Sentinel; keep the disambiguation FAQ.
- Circuit monogram in `public/media/sentinelot-mark.svg` (from the FYP poster vector). Dashboard screenshots keep their own branding as captured.
- Voice: plain, confident, exact. Claims are tied to evidence; uncertainty is stated, not hidden.
- Team (approved): Muhammad Abdullah, Project Lead & OT Security; Usman Khan, Platform & Dashboard Development; Momin Amin, Industrial Lab & Integration. Public contact emails as in `lib/content.ts`.

## Evidence on Hand

- Dashboard screenshots captured 15 December 2026 from the running prototype with retained lab data (stale status shown): `public/media/*-current.jpg`. Provenance: `docs/SCREENSHOT-CAPTURES-2026-12-15.md`.
- Two-page product brief PDF: `public/downloads/sentinelot-product-brief.pdf`.
- FYP poster equipment illustrations: `public/media/architecture/`.
- Public dataset captures used for parser and rule paths: Lemay Modbus, QUT S7comm, UOWM DNP3, NPS ControlLogix.
- Absent, never fabricate: customers, logos, testimonials, pricing, certifications, performance or accuracy statistics, funding, press, team photos, demo video (not yet recorded).

## Product Principles

1. Truth sells: every claim must survive an investor's follow-up question.
2. Show the real product: genuine dashboard captures over illustrations.
3. Local by design: data, evidence and decisions stay on site.
4. Explain, don't alarm: alerts lead back to the operation and the rule.
5. Name the gaps: limits and roadmap are visible, not buried.

## Accessibility & Inclusion

Maintain the existing baseline: skip link, keyboard-operable gallery tabs and menus, reduced-motion support, 44px touch targets, 12px minimum text and meaningful alt text on evidence images.
