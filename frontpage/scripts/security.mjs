// Asks Mozilla's HTTP Observatory for a new scan of a published site and fails below the minimum score.
//   node scripts/security.mjs animecaos.xyz [--min=75]
import { appendFileSync } from "node:fs";

const host = process.argv[2] ?? "animecaos.xyz";
const min = Number(process.argv.find((arg) => arg.startsWith("--min="))?.slice(6) ?? 75);
const response = await fetch(`https://observatory-api.mdn.mozilla.net/api/v2/scan?host=${host}`, { method: "POST" });
const { grade, score, details_url: details, error } = await response.json();
if (error || score == null) throw new Error(`Observatory: ${error ?? response.status}`);

const line = `Mozilla Observatory, ${host}: ${grade} (${score}/100)`;
console.log(line, details);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${line}\n\n${details}\n`);
process.exit(score >= min ? 0 : 1);
