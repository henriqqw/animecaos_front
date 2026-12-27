// Checks every page with the W3C's own validator (needs Java). Usage: node scripts/validate-html.mjs [address]
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import vnu from "vnu-jar";

const base = (process.argv[2] ?? "http://localhost:4340").replace(/\/$/, "");
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
if (!paths.length) throw new Error("The sitemap lists no pages.");

const folder = mkdtempSync(join(tmpdir(), "html-"));
const files = await Promise.all(paths.map(async (path) => {
  const file = join(folder, `page${path.replaceAll("/", "_")}.html`);
  writeFileSync(file, await (await fetch(base + path)).text());
  return file;
}));

const report = execFileSync("java", ["-jar", String(vnu), "--format", "json", "--exit-zero-always", "--stdout", ...files], { maxBuffer: 1 << 28 });
const errors = JSON.parse(report.toString()).messages
  // Its CSS checker doesn't know current features, such as container queries.
  .filter(({ type, message }) => type !== "info" && !message.startsWith("CSS:"));

for (const { url, lastLine, message } of errors) console.error(`${url.split("/").pop()}:${lastLine} ${message}`);
console.log(`${paths.length} pages, ${errors.length} HTML errors`);
process.exit(errors.length ? 1 : 0);
