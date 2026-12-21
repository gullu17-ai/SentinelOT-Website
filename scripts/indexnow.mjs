// Tell IndexNow search engines (Bing, Yandex, Naver, Seznam) that the site's pages changed.
// Run it after a production deploy, once the key file below is live:
//
//   node scripts/indexnow.mjs            submit every URL in the live sitemap
//   node scripts/indexnow.mjs --dry-run  list the URLs without submitting
//
// The key is public by design: engines fetch it from the site to confirm ownership.
// Google does not use IndexNow; it reads the sitemap through Search Console.
const site = 'https://www.sentinelot.site';
const key = '09ebb8c9e76cbc965167ae81e79214eb';
const keyLocation = `${site}/${key}.txt`;

const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== key) {
  console.error(`The key file is not live at ${keyLocation} (HTTP ${live.status}). Deploy first.`);
  process.exit(1);
}

const sitemap = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
if (!urlList.length) { console.error('No URLs found in the sitemap.'); process.exit(1); }
console.log(urlList.join('\n'));
if (process.argv.includes('--dry-run')) process.exit(0);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation, urlList }),
});
// 200 and 202 both mean accepted; 202 means the key is still being verified.
console.log(`IndexNow: HTTP ${response.status} ${response.statusText}`);
process.exit(response.status === 200 || response.status === 202 ? 0 : 1);
