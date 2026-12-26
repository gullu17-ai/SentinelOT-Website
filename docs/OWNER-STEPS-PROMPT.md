# Owner steps: Google, Bing and links

Steps 1–4 of `docs/NEXT-STEPS-PROMPT.md` were completed on 2026-12-21:
- The research articles were merged into `main` and deployed.
- All 8 live URLs return 200 with correct canonicals and no noindex.
- The sitemap lists all 8 URLs.
- IndexNow accepted the URLs (HTTP 202).
- PageSpeed scored 99–100 in every category on mobile and desktop.

The steps below need the site owner's own sign-ins. Paste everything below the line into an agent that can use your browser (for example Claude in Chrome), or into any assistant that will talk you through it.

---

You are helping me, the owner of https://www.sentinelot.site, finish launching the site in search engines and get it linked from relevant places. I am signed in to Google, Bing, GitHub and LinkedIn in my browser. The site is SentinelOT, an offline-first OT/ICS security monitoring **research prototype** built by Muhammad Abdullah, Usman Khan and Momin Amin at FAST NUCES Islamabad. Do the steps below in order.

Rules:
- Before you submit any form, publish any post or send any message, show me exactly what will be submitted and wait for me to say yes.
- Never describe SentinelOT as a commercial product, and never claim customers, deployments, certifications or ratings. It is a research prototype that has been tested in a lab and on public datasets. Physical hardware deployment is planned, not done.
- If a page looks different from what's described here, tell me what you see. Don't guess.
- After each step, report in one or two lines what you did and what the page showed.

The 8 site URLs:
1. https://www.sentinelot.site/
2. https://www.sentinelot.site/product/
3. https://www.sentinelot.site/research/
4. https://www.sentinelot.site/about/
5. https://www.sentinelot.site/research/dnp3-attack-detection-zeek/
6. https://www.sentinelot.site/research/testing-ics-detection-rules-public-datasets/
7. https://www.sentinelot.site/research/offline-vulnerability-matching-air-gapped-ot/
8. https://www.sentinelot.site/research/public-ics-suricata-snort-rules/

## Step 1: Remove the old Vercel result from Google

A deleted test deployment, `https://sentinel-ot-website-test.vercel.app/`, still shows in Google as a duplicate of the site. It now returns 404.
1. Search Google for `site:sentinel-ot-website-test.vercel.app` and note every URL listed. If there are none, skip to Step 2.
2. Open https://search.google.com/search-console/remove-outdated-content and click "New request".
3. Paste each URL from step 1 and submit it. Google checks that the page returns 404 and then removes it, usually within a day or two.
4. Tell me each URL's request status.

## Step 2: Google Search Console

1. Open https://search.google.com/search-console and select the `https://www.sentinelot.site` property (or a `sentinelot.site` domain property). If neither exists, stop and tell me. Verification is already set up on the site through an HTML tag and the file `/googlec43bdcdc12343dec.html`, so adding the property only needs "Verify".
2. Under **Sitemaps**, add `sitemap.xml` (submit it again if it's already listed) and report its status and how many URLs it found. It should find 8.
3. For each of the 8 URLs, starting with numbers 5–8 (the new articles): paste it into the **URL inspection** bar at the top. If it says "URL is not on Google", click **Request indexing** and wait for confirmation. If it's already indexed, move on. Google limits how many requests you can make each day. If it refuses, tell me which URLs are left and stop this step.
4. Open **Indexing → Pages** and copy the reasons listed under "Why pages aren't indexed" for me.

## Step 3: Bing Webmaster Tools

1. Open https://www.bing.com/webmasters and sign in.
2. If the site isn't added yet, choose **Import from Google Search Console** and import `https://www.sentinelot.site`.
3. Under **Sitemaps**, confirm `https://www.sentinelot.site/sitemap.xml` is listed. If not, submit it.
4. Under **URL Submission**, submit URLs 5–8 if there's quota left.

Bing results also feed ChatGPT search and Microsoft Copilot.

## Step 4: Link the site from GitHub

The site's code is in https://github.com/gullu17-ai/SentinelOT-Website.
1. Check whether the repository is public. If it's private, links from it don't help search, so tell me and skip to Step 5.
2. On the repository page, click the gear icon next to **About**.
   - Website: `https://www.sentinelot.site`
   - Description: `Website for SentinelOT, an offline-first OT/ICS security monitoring research prototype from FAST NUCES Islamabad.`
   - Topics: `ics-security`, `ot-security`, `scada`, `zeek`, `modbus`, `dnp3`
3. If the team has a separate public repository for the monitoring software itself, do the same there, using the description `Offline-first OT/ICS security monitoring research prototype: passive capture, asset discovery, explainable detection and offline CVE matching.`

## Step 5: LinkedIn (once for each team member, on their own account)

**A. Add it as a project.** Go to Profile → Add profile section → Recommended → Add projects.
- Name: `SentinelOT: Offline-first OT/ICS Security Monitoring`
- Associated with: FAST NUCES Islamabad
- Project URL: `https://www.sentinelot.site`
- Contributors: add the other team members
- Description:
  > A research prototype for monitoring industrial networks without a cloud connection. SentinelOT reads a copy of HMI and PLC traffic, discovers assets, raises explainable protocol-aware alerts for Modbus TCP, S7comm, DNP3 and EtherNet/IP, and matches devices against locally imported vulnerability data. Tested end-to-end in a lab and against public ICS datasets; physical deployment is planned.

**B. Post about it** (Muhammad Abdullah posts first; Usman Khan and Momin Amin each repost with a line of their own).
> We've published the first research notes from SentinelOT, our offline-first OT/ICS security monitoring prototype at FAST NUCES Islamabad.
>
> Four write-ups, including the results that didn't go our way:
> • Detecting DNP3 attacks with Zeek: 7 of 9 attack scenarios in a public dataset raised a relevant alert, and we explain why 2 didn't.
> • Testing ICS detection rules on independent public packet captures (Modbus, S7comm, ControlLogix).
> • Matching PLCs and HMIs against NVD, CISA KEV and EPSS with no internet access.
> • Why we didn't import 135 public ICS Suricata/Snort rules into a Zeek-based monitor.
>
> Read them here: https://www.sentinelot.site/research/
>
> Feedback from people who work with industrial networks is very welcome.
>
> #ICSsecurity #OTsecurity #SCADA #Zeek #FASTNUCES

## Step 6: Ask for a link from FAST NUCES

Draft this email from the project lead to the project supervisor. Leave the supervisor's name and address for me to fill in, and don't send it until I approve.

> Subject: SentinelOT website: could the department link to it?
>
> Dear [Supervisor name],
>
> Our project website is now live at https://www.sentinelot.site, with the project overview, the team and four research write-ups on our detection and vulnerability-matching results.
>
> Could the department add a link to it from the final-year-project or research page, or point us to the right person to ask? A link from the university helps search engines and visitors confirm it's a genuine FAST NUCES project.
>
> Thank you,
> Muhammad Abdullah, Usman Khan and Momin Amin
> FAST NUCES Islamabad

## When you're done

Give me a short summary: which Google removal requests were accepted, how many of the 8 URLs are indexed or requested in Google, the sitemap status in Google and Bing, the "not indexed" reasons, and which links went live. I'll pass this to the agent that reviews results around 2027-01-11.
