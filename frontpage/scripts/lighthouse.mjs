// Runs Lighthouse, the engine behind PageSpeed Insights, on every page and fails below the minimum scores.
//   node scripts/lighthouse.mjs [address] [--runs=3] [--min=90] [--desktop] [--pages=/,/about]
// Each page is measured several times, one at a time, and the median counts: single runs vary a lot.
import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { launch } from "chrome-launcher";
import lighthouse, { desktopConfig, generateReport } from "lighthouse";

const args = process.argv.slice(2);
const option = (name, fallback) => args.find((arg) => arg.startsWith(`--${name}=`))?.split("=")[1] ?? fallback;
const base = (args.find((arg) => !arg.startsWith("--")) ?? "http://localhost:4340").replace(/\/$/, "");
const runs = Number(option("runs", 3));
const minPerformance = Number(option("min", 90));
const desktop = args.includes("--desktop");
const pages = option("pages", "/,/about,/how-to-use,/download,/contact,/en,/en/about,/en/how-to-use,/en/download,/en/contact").split(",");
const CATEGORIES = ["performance", "accessibility", "best-practices", "seo"];
const METRICS = { FCP: "first-contentful-paint", LCP: "largest-contentful-paint", TBT: "total-blocking-time", CLS: "cumulative-layout-shift" };

const out = ".lighthouse";
mkdirSync(out, { recursive: true });
const device = desktop ? "desktop" : "mobile";
const rows = [];
let failed = false;

for (const page of pages) {
  const results = [];
  // Now and then Lighthouse itself breaks (NO_NAVSTART) and there is no score at all: only then it tries again.
  let retries = 2;
  while (results.length < runs) {
    const chrome = await launch({ chromePath: process.env.CHROME_PATH, chromeFlags: ["--headless=new", "--no-sandbox"] });
    try {
      const { lhr } = await lighthouse(base + page, {
        port: chrome.port,
        onlyCategories: CATEGORIES,
        // Named, so the visit counter knows it is a robot and leaves it out.
        emulatedUserAgent: `Mozilla/5.0 (${desktop ? "X11; Linux x86_64" : "Linux; Android 14; Mobile"}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 ${desktop ? "" : "Mobile "}Safari/537.36 Chrome-Lighthouse`,
      }, desktop ? desktopConfig : undefined);
      if (!lhr.runtimeError) results.push(lhr);
      else if (retries-- > 0) console.log(`   ${page}: measurement failed (${lhr.runtimeError.code}), trying again`);
      else throw new Error(`${page}: ${lhr.runtimeError.message}`);
    } finally {
      await chrome.kill();
    }
  }
  results.sort((a, b) => a.categories.performance.score - b.categories.performance.score);
  const median = results[Math.floor(results.length / 2)];
  const scores = CATEGORIES.map((id) => Math.round(median.categories[id].score * 100));
  const ok = scores.every((score, i) => score >= (i === 0 ? minPerformance : 100));
  failed ||= !ok;
  rows.push([ok ? "✅" : "❌", page, ...scores, ...Object.values(METRICS).map((id) => median.audits[id].displayValue)]);
  console.log(rows.at(-1).join("  "));
  if (!ok) {
    for (const { auditRefs } of CATEGORIES.slice(1).map((id) => median.categories[id])) {
      for (const { id, weight } of auditRefs) if (weight && median.audits[id].score === 0) console.log(`   ${id}: ${median.audits[id].title}`);
    }
  }
  writeFileSync(`${out}/${device}${page.replaceAll("/", "_")}.html`, generateReport(median, "html"));
}

if (process.env.GITHUB_STEP_SUMMARY) {
  const line = (cells) => `| ${cells.join(" | ")} |\n`;
  const head = ["", "Page", "Performance", "Accessibility", "Best practices", "SEO", ...Object.keys(METRICS)];
  appendFileSync(process.env.GITHUB_STEP_SUMMARY,
    `### Lighthouse, ${device}: ${base} (median of ${runs})\n\n${line(head)}${line(head.map(() => "---"))}${rows.map(line).join("")}\n`);
}
process.exit(failed ? 1 : 0);
