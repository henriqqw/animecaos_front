import pt from "../src/messages/pt.json";
import en from "../src/messages/en.json";
import { expect, PAGES, test } from "./helpers";

const SITE = "https://animecaos.xyz";
const absolute = (path: string) => (path === "/" ? SITE : SITE + path);

test.beforeEach(({}, info) => test.skip(info.project.name !== "chrome", "same HTML in every browser"));

test("every page describes itself to search engines", async ({ page, request }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const path of PAGES) {
    await page.goto(path);
    await test.step(path, async () => {
      const english = path.startsWith("/en");
      const base = english ? path.slice(3) || "/" : path;
      const attr = (selector: string, name: string) => page.locator(selector).first().getAttribute(name);

      await expect(page.locator("html")).toHaveAttribute("lang", english ? "en" : "pt-BR");
      const title = await page.title();
      expect(title.length, title).toBeGreaterThan(20);
      expect(title.length, title).toBeLessThanOrEqual(65);
      titles.add(title);

      const description = (await attr('meta[name="description"]', "content")) ?? "";
      expect(description.length, description).toBeGreaterThanOrEqual(70);
      expect(description.length, description).toBeLessThanOrEqual(160);
      descriptions.add(description);

      expect(await attr('link[rel="canonical"]', "href")).toBe(absolute(path));
      expect(await attr('link[hreflang="pt"]', "href")).toBe(absolute(base));
      expect(await attr('link[hreflang="en"]', "href")).toBe(absolute(base === "/" ? "/en" : `/en${base}`));
      expect(await attr('link[hreflang="x-default"]', "href")).toBe(absolute(base));
      expect(await attr('meta[property="og:title"]', "content")).toBeTruthy();
      expect(await attr('meta[name="twitter:card"]', "content")).toBe("summary_large_image");
      const image = new URL((await attr('meta[property="og:image"]', "content"))!);
      expect((await request.get(image.pathname)).status(), "share image").toBe(200);

      await expect(page.locator("h1")).toHaveCount(1);
      for (const data of await page.locator('script[type="application/ld+json"]').allTextContents()) {
        expect(JSON.parse(data)["@context"]).toBe("https://schema.org");
      }
    });
  }
  expect(titles.size, "unique titles").toBe(PAGES.length);
  expect(descriptions.size, "unique descriptions").toBe(PAGES.length);
});

test("the sitemap lists every page and robots.txt points to it", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
  expect(listed.sort()).toEqual(PAGES.map(absolute).sort());

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  expect(robots).not.toContain("Disallow: /");
});

test("internal links and anchors all lead somewhere", async ({ page, request }) => {
  const targets = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    const links = await page.locator("a[href]").evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href));
    for (const link of links) {
      const url = new URL(link);
      if (url.origin === new URL(page.url()).origin && !url.pathname.startsWith("/api/")) targets.add(url.pathname + url.hash);
    }
  }
  for (const target of targets) {
    const [path, hash] = target.split("#");
    const response = await request.get(path);
    expect(response.status(), target).toBe(200);
    if (hash) expect(await response.text(), target).toContain(`id="${hash}"`);
  }
});

test("an unknown address answers 404 and stays out of search results", async ({ page }) => {
  const response = await page.goto("/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  await expect(page.getByRole("link", { name: "Voltar para o início" })).toBeVisible();
});

test("old /pt addresses redirect for good", async ({ request }) => {
  const response = await request.get("/pt/download", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe("/download");
});

test("pages carry the security headers", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("object-src 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBeTruthy();
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("both languages have the same texts", () => {
  const shape = (value: unknown, at = ""): string[] =>
    value && typeof value === "object" ? Object.entries(value).flatMap(([key, inner]) => shape(inner, `${at}.${key}`)) : [at];
  expect(shape(en)).toEqual(shape(pt));
});
