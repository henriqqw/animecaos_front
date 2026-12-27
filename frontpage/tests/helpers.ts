import { test as base, expect, type Page } from "@playwright/test";

const PATHS = ["", "/about", "/how-to-use", "/download", "/contact"];
/** Every page, in both languages. */
export const PAGES = [...PATHS.map((path) => path || "/"), ...PATHS.map((path) => `/en${path}`)];

/** Tests never count as visits, and don't depend on X or Instagram being up. */
export const test = base.extend({
  page: async ({ page }, provide) => {
    await page.route(/\/api\/send$/, (route) => route.fulfill({ status: 200, body: "{}" }));
    await page.route(/twitter\.com|instagram\.com/, (route) => route.abort());
    await provide(page);
  },
});

/** Walks down the page, so everything that loads or appears on scroll does. */
export async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) {
      scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
  });
}

export { expect };
