import AxeBuilder from "@axe-core/playwright";
import { expect, PAGES, scrollThrough, test } from "./helpers";

for (const path of PAGES) {
  test(`${path} loads complete, accessible and without errors`, async ({ page, baseURL }) => {
    const problems: string[] = [];
    const own = (url: string) => url.startsWith(baseURL!);
    page.on("pageerror", (error) => problems.push(`exception: ${error.message}`));
    page.on("console", (message) => {
      // Aborted embeds (see helpers) are expected; anything about our own files is not.
      if (message.type() === "error" && own(message.location().url || baseURL!)) problems.push(`console: ${message.text()}`);
    });
    page.on("response", (response) => {
      if (own(response.url()) && response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
    });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await scrollThrough(page);

    const broken = await page.evaluate(() =>
      [...document.images].filter((img) => img.complete && !img.naturalWidth && img.currentSrc).map((img) => img.currentSrc));
    expect(broken, "broken images").toEqual([]);

    const audit = await new AxeBuilder({ page }).exclude("iframe").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    expect(audit.violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(", ")}`)).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test.describe("responsive", () => {
  test.skip(({ isMobile }) => isMobile, "sets its own sizes");

  for (const path of PAGES) {
    test(`${path} never scrolls sideways, from 320 to 2560 px`, async ({ page }) => {
      await page.goto(path);
      for (const width of [320, 375, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
        await page.setViewportSize({ width, height: 900 });
        // A sideways page scrolls when told to, even where the overflow is hidden.
        const overflow = await page.evaluate(() => {
          scrollTo({ left: 500, behavior: "instant" });
          const { clientWidth } = document.documentElement;
          const cut = [...document.querySelectorAll("main :is(h1, h2, h3, p, .btn), footer :is(p, a)")]
            .filter((el) => {
              const box = el.getBoundingClientRect();
              // The carousel's side slides and hidden parts are outside on purpose.
              return box.width > 0 && !el.closest(".shots-track, [aria-hidden=true]") && (box.right > clientWidth + 1 || box.left < -1);
            })
            .map((el) => el.textContent?.trim().slice(0, 40));
          return { scrolled: scrollX, cut };
        });
        expect(overflow, `at ${width}px`).toEqual({ scrolled: 0, cut: [] });
      }
    });
  }
});
