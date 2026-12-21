# Launch follow-up: what to do, in order

Paste everything below the line into a new Claude Code session opened in this repository. Steps marked **OWNER** need the site owner signed into their own accounts; Claude explains them but cannot do them. Steps marked **CLAUDE** can be run in the terminal.

---

You are helping launch the SentinelOT website, a Next.js 16 static site served at https://www.sentinelot.site. Read `AGENTS.md`, `README.md` and `docs/SEARCH-DISCOVERY.md` first. Work through the steps below in order. Finish and verify each step before starting the next. After each step, tell me in one or two lines what you did and what you saw. When a step is marked OWNER, give me exact click-by-click instructions, then wait for me to say it's done.

Ground rules:
- Do not invent customers, ratings, certifications, prices or deployment claims anywhere. SentinelOT is a research prototype from FAST NUCES Islamabad.
- Do not recreate or redirect the deleted `sentinel-ot-website-test.vercel.app` deployment. Its 404 is what removes it from Google.
- Never commit API keys. The Google API key lives only in `~/.config/claude-seo/google-api.json`.
- Ask before pushing, merging or deploying.

## Step 1: Ship the committed work (CLAUDE, after I approve)

Branch `seo-research-articles` holds commit d967c16: four research articles under `/research/`, responsive WebP screenshots, an IndexNow key file and script, and an extended verifier. It passed `tsc --noEmit`, a static export build, and `python3 -I scripts/verify-export.py` on 2026-12-21.

1. Run `git status` and `git log --oneline main..seo-research-articles`. Confirm the tree is clean and you see the commits you expect.
2. Re-run the checks: `node node_modules/typescript/bin/tsc --noEmit`, then `SENTINELOT_STATIC_EXPORT=1 node node_modules/next/dist/bin/next build --webpack`, then `python3 -I scripts/verify-export.py`. Stop and report if anything fails.
3. Ask me to approve, then merge into `main` and push. Find out from README or from me how production deploys (normally Vercel deploys on push to `main`), and wait until the deploy finishes.

## Step 2: Verify the live site (CLAUDE)

1. Each of these must return HTTP 200 and declare its own `https://www.sentinelot.site/...` URL as canonical:
   `/`, `/product/`, `/research/`, `/about/`, `/research/dnp3-attack-detection-zeek/`, `/research/offline-vulnerability-matching-air-gapped-ot/`, `/research/public-ics-suricata-snort-rules/`, `/research/testing-ics-detection-rules-public-datasets/`.
2. `/sitemap.xml` lists all 8 URLs. `/robots.txt` allows crawling and names the sitemap. `/09ebb8c9e76cbc965167ae81e79214eb.txt` returns the IndexNow key.
3. `https://sentinel-ot-website.vercel.app/` returns a 308 redirect to the custom domain. `https://sentinel-ot-website-test.vercel.app/` returns 404.
4. No page contains a `noindex` robots meta tag or `X-Robots-Tag` header.

## Step 3: Notify Bing and IndexNow engines (CLAUDE)

Run `node scripts/indexnow.mjs --dry-run`, check that it lists the 8 URLs above, then run `node scripts/indexnow.mjs`. Report the HTTP status (200 or 202 means accepted).

## Step 4: Measure real performance (CLAUDE)

Using the key in `~/.config/claude-seo/google-api.json`, call the PageSpeed Insights v5 API (`category=performance,accessibility,best-practices,seo`) for all 8 URLs, mobile and desktop. Show a table of the four scores plus LCP, CLS and TBT. The 2026-12-21 baseline for the first four pages was 100 in every category and mobile LCP of 0.9–1.2 s. Investigate any page below 90 or any mobile LCP over 2.5 s. Treat the remaining "insights" as optional.

## Step 5: Remove the old Vercel result from Google (OWNER)

Open https://search.google.com/search-console/remove-outdated-content, submit `https://sentinel-ot-website-test.vercel.app/`, and submit any other `sentinel-ot-website-test.vercel.app` URL that still shows in Google. This works because those URLs return 404. Skip it if the result has already disappeared.

## Step 6: Google Search Console (OWNER)

In the `https://www.sentinelot.site` property:
1. Sitemaps: submit `sitemap.xml` (or resubmit it if it's already there).
2. URL Inspection: for each of the 8 URLs, inspect it and click "Request indexing". Do the four new article pages first.
3. Pages report: note any "Excluded" or "Error" reasons and paste them back here.

## Step 7: Bing Webmaster Tools (OWNER)

At https://www.bing.com/webmasters, choose "Import from Google Search Console" and import the site. Confirm `sitemap.xml` is listed. Bing results also feed ChatGPT search and Microsoft Copilot.

## Step 8: Get real links to the site (OWNER, Claude drafts the text)

This now does more for ranking than any change to the code. Claude: write short, accurate copy for each place below, then I'll post it.
1. The project's GitHub repository: set the "Website" field to `https://www.sentinelot.site` and link to it in the README.
2. Each team member's LinkedIn: add it under Projects, and write one post announcing the research articles.
3. A FAST NUCES Islamabad department, lab or final-year-project page, if one exists. Ask the supervisor.
4. Optionally, a write-up of one article on a relevant community site (for example a forum on ICS security or Zeek), linking to the original.

## Step 9: Review results in 2–3 weeks (OWNER + CLAUDE, around 2027-01-11)

1. OWNER: export the Search Console "Performance" report (queries and pages, last 28 days) and the "Pages" indexing report.
2. CLAUDE: find out which pages are indexed, which searches bring impressions, and which pages get impressions but no clicks. Propose at most three changes based on that data: title or description rewrites, or a new article on a topic people already search for. Re-run Step 4 after any change.
