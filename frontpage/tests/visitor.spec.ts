import { expect, test } from "./helpers";

test("from the home page to the installer", async ({ page, request, isMobile }) => {
  await page.goto("/");
  await page.locator("#hero-download-btn").click();
  await expect(page).toHaveURL(/\/download$/);

  const main = page.locator(".hero-actions .btn-primary:visible");
  await expect(main).toHaveAttribute("href", isMobile ? "/api/download/android" : "/api/download/windows");

  for (const platform of ["windows", "android", "linux"]) {
    const response = await request.get(`/api/download/${platform}`, { maxRedirects: 0 });
    expect([302, 303, 307]).toContain(response.status());
    expect(response.headers().location).toMatch(/^https:\/\/github\.com\/henriqqw\/AnimeCaos\/releases\//i);
  }
});

test("switches language and stays on the same page", async ({ page, isMobile }) => {
  await page.goto("/about");
  if (isMobile) await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.locator(".nav-locale:visible").click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("the mobile menu opens, closes with Escape and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "only on small screens");
  await page.goto("/");
  const open = page.getByRole("button", { name: "Abrir menu" });
  const menu = page.locator(".nav-menu");
  await open.click();
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await open.click();
  await menu.getByRole("link", { name: "Contato" }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(menu).toBeHidden();
});

test("the corner buttons go down, back up and to the downloads", async ({ page }) => {
  await page.goto("/how-to-use");
  const corner = page.locator(".floating-actions");
  await corner.getByRole("button", { name: "Ir para o fim da página" }).click();
  await expect(corner.getByRole("button", { name: "Voltar ao topo" })).toBeVisible();
  await expect.poll(() => page.evaluate(() => innerHeight + scrollY >= document.documentElement.scrollHeight - 2)).toBe(true);
  await corner.getByRole("button", { name: "Voltar ao topo" }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await corner.getByRole("link").click();
  await expect(page).toHaveURL(/\/download$/);
});

test("picking a question types its answer", async ({ page }) => {
  await page.goto("/");
  await page.locator("#ask").scrollIntoViewIfNeeded();
  const question = page.locator("#ask .menu-item").nth(1);
  await question.click();
  await expect(question).toHaveAttribute("aria-pressed", "true");
  // The blinking dots only come once the whole line is out.
  await expect(page.locator("#ask-answer .dialog-dots")).toBeVisible({ timeout: 15_000 });
});

test("the carousel moves and opens a screen in full", async ({ page, isMobile }) => {
  await page.goto("/");
  const gallery = page.locator(`.shots-gallery--${isMobile ? "mobile" : "desktop"}`);
  await gallery.scrollIntoViewIfNeeded();
  const name = gallery.locator(".shots-caption strong");
  const first = await name.textContent();
  await gallery.getByRole("button", { name: /próxim/i }).click();
  await expect(name).not.toHaveText(first!);
  await expect.poll(() => gallery.locator(".shots-slide").nth(1).getAttribute("class")).toContain("is-active");
  await page.waitForTimeout(500);
  await gallery.locator(".shots-slide.is-active").click();
  await expect(page.locator(".yarl__container")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".yarl__container")).toBeHidden();
});

for (const reducedMotion of ["reduce", "no-preference"] as const) {
  test(`everything shows up after scrolling (motion: ${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    for (const part of await page.locator(".desk-window, .shots-gallery, .ask-scene, .game").all()) {
      await part.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect(part).not.toHaveClass(/is-waiting/);
      await expect(part).toHaveCSS("opacity", "1");
    }
  });
}

test("the content is readable without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator(".desk-window").first()).toBeVisible();
  await context.close();
});
