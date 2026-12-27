// Takes the README's pictures. Usage: node scripts/screenshots.mjs [address]
import { mkdirSync } from "node:fs";
import { chromium, devices } from "@playwright/test";

const base = (process.argv[2] ?? "https://animecaos.xyz").replace(/\/$/, "");
const out = "../docs/screenshots";
mkdirSync(out, { recursive: true });

/** Page, file name and, for a part further down, the section to show. */
const SHOTS = [
  ["/", "home"],
  ["/", "home-telas", "#screenshots"],
  ["/", "home-perguntas", ".ask-scene"],
  ["/about", "sobre"],
  ["/how-to-use", "como-usar"],
  ["/download", "download"],
  ["/contact", "contato"],
];
const SIZES = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { ...devices["Pixel 7"], deviceScaleFactor: 2 },
};

const browser = await chromium.launch();
await Promise.all(Object.entries(SIZES).map(async ([size, options]) => {
  const page = await (await browser.newContext({ ...options, locale: "pt-BR" })).newPage();
  await page.route(/\/api\/send$/, (route) => route.fulfill({ status: 200, body: "{}" }));
  for (const [path, name, section] of SHOTS) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    if (section) {
      await page.locator(section).evaluate((el) => {
        scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: "instant" });
      });
    }
    // Long enough for the entrances and the typed answer.
    await page.waitForTimeout(5500);
    await page.screenshot({ path: `${out}/${size}-${name}.jpg`, type: "jpeg", quality: 84 });
  }
}));
await browser.close();
