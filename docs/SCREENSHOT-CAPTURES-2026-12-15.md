# Screenshot captures: 15 December 2026

Source: the running local SentinelOT dashboard at http://127.0.0.1:5000/, served by the `sentinelot.service` user unit from `sentinelot_POC` at commit `be21604` (`main`, 11 December 2026).
Captured with headless Chromium over the DevTools protocol, without image edits or DOM alteration.
All files are JPEG (quality 85), 1280 × 720 pixels at device scale 1, under `public/media/`.

The PLC (10.10.10.10) and HMI (10.10.10.20) VMs were powered off. The dashboard showed **Monitoring degraded**, **Snapshot view** and telemetry freshness **STALE**, with the last event at 11 December 2026, 22:53 EST. Captures show the current interface with retained lab data. They do not demonstrate fresh traffic, field validation or comprehensive protocol coverage. Counters visible inside captures (for example, stored alert totals) are observations of that stored data, not performance claims.

| View | Source fragment | File | SHA-256 |
| --- | --- | --- | --- |
| Security Overview | #overview | overview-current.jpg | 2457c3e790a37736b000949529c9e82e5eb96db4177ce355f2a1144f56327980 |
| Asset Inventory | #assets | asset-inventory-current.jpg | e6458cee4de761fe847d3fdd4c2c69e2ee94a4d0293d5f3a2ea2fdfdd5e5f76d |
| Protocol Events | #events | protocol-events-current.jpg | 15f453b45d1895c47459e11f448d9075c779fe3f7ea08a43a51c100d845835f3 |
| Alert Investigations | #alerts | alerts-current.jpg | bbd0d88f3495ac320f3aef5a2ae6718fe81bc75e27fa1eddb057f274ed03a9e5 |
| Network Map | #network | network-map-current.jpg | 06cc7f8411c1b266a508d63c1877fcb5a66691bbc10357f44dacfca935571b4b |
| Offline Vulnerability Assessment | #vulnerabilities | vulnerabilities-current.jpg | d01ada538809425390e3089425ae7eeaccd81e6a74ca65cb0f8f74cc83b34310 |
| OT Readiness | #readiness | ot-readiness-current.jpg | 27bd375b66cab68f248083dad4e3a184b74b7587f2efea893c8ec90512836e37 |

## Capture conditions

- The dashboard now requires sign-in. At the owner's request, a dedicated operator account (`lab-operator`, random password never displayed) was created with `scripts/manage-accounts.py`, used for the captures and then disabled. A first account named `website-screenshots` was created and disabled the same way; it was replaced only so the dashboard header shows a neutral name. Passwords were not stored.
- The existing Flask service and Zeek process were reused. No service restarts, PLC/HMI writes, traffic generators, rule changes, identity edits or alert transitions were performed.
- Each view was selected through its URL fragment, and captures were taken after visible loading states resolved.
- The Network Map capture is scrolled down to the rendered map canvas. The map was not zoomed.
- The vulnerability view reports a stale or incomplete local database and shows candidate CVEs and identity gaps; matching does not establish exploitability.
- The OT Readiness view is passive-monitoring readiness evidence, not a compliance certification.
- These images replace the 15 November 2026 captures under the same file names, and add the Overview and OT Readiness views.
- The two-page product brief (`public/downloads/sentinelot-product-brief.pdf`) embeds the 15 December Overview capture (asset-inventory until the 15 December redesign). The demo still uses the gallery’s alert image and shared capture caption.
