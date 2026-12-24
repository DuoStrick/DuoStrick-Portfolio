// Tells Bing and the other IndexNow search engines about our pages. Run after a deploy:  node tools/indexnow.mjs [/news/new-item ...]   (no address = every page in the live sitemap)
const HOST = "duostrick.vercel.app", KEY = "bc45a77f1cd7117d2eed793a89a14b0d", site = `https://${HOST}`; // the key is public: it is also at /${KEY}.txt
const live = await fetch(`${site}/${KEY}.txt`); if (!live.ok || (await live.text()).trim() !== KEY) throw new Error("the key file is not on the live site yet: push first");
const given = process.argv.slice(2).map((p) => site + p);
const urlList = given.length ? given : [...(await (await fetch(`${site}/sitemap-0.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList }) });
console.log(`${urlList.length} pages sent, answer ${r.status}${r.status === 200 || r.status === 202 ? " (accepted)" : ": " + (await r.text()).slice(0, 300)}`); if (r.status !== 200 && r.status !== 202) process.exitCode = 1;
