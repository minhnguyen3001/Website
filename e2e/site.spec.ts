import { expect, test, type Page } from "@playwright/test";
import { mailtoHref } from "../src/components/ContactForm";
import { profile } from "../src/data/profile";
import { categories, projects } from "../src/data/projects";

const studies = projects.filter((p) => p.study);
const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) < 1024;

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return errors;
}

async function noHorizontalOverflow(page: Page) {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over, "page scrolls horizontally").toBeLessThanOrEqual(0);
}

test("home renders every section without errors", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.name);
  await expect(page.getByRole("img", { name: `Portrait of ${profile.name}` })).toBeVisible();
  for (const id of ["projects", "research", "experience", "education", "stack", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await noHorizontalOverflow(page);
  expect(errors).toEqual([]);
});

test("experience is ordered by end date, current role first", async ({ page }) => {
  await page.goto("/");
  const titles = await page.locator("#experience h3").allInnerTexts();
  expect(titles).toEqual(["Class Grader", "Audit Intern", "Research Group Member, VIDA Lab", "Research Assistant, Motorola Solutions Foundation Scholars Program"]);
});

test("theme switch toggles light mode and remembers it", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch between light and dark mode" }).click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch between light and dark mode" }).click();
  await expect(html).not.toHaveAttribute("data-theme", "light");
});

test("all routes respond and unknown slugs 404", async ({ request }) => {
  for (const path of ["/", "/projects", ...studies.map((p) => `/projects/${p.slug}`), "/sitemap.xml", "/robots.txt", "/opengraph-image", "/icon.svg"]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
  expect((await request.get("/projects/does-not-exist")).status()).toBe(404);
});

test("case studies render with working repo and demo links", async ({ page }) => {
  const errors = trackErrors(page);
  for (const p of studies) {
    await page.goto(`/projects/${p.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.title);
    if (p.repo) await expect(page.getByRole("link", { name: "Source on GitHub" })).toHaveAttribute("href", p.repo);
    if (p.demo) await expect(page.getByRole("link", { name: /Open live demo/ })).toHaveAttribute("href", p.demo);
    await noHorizontalOverflow(page);
  }
  expect(errors).toEqual([]);
});

test("social links point at the right profiles and open safely", async ({ page }) => {
  await page.goto("/");
  const links = page.locator('a[href*="github.com"], a[href*="linkedin.com"]');
  const n = await links.count();
  expect(n).toBeGreaterThanOrEqual(8);
  for (let i = 0; i < n; i++) {
    const a = links.nth(i);
    const href = (await a.getAttribute("href"))!;
    expect(href.startsWith(profile.github) || href === profile.linkedin, href).toBe(true);
    await expect(a).toHaveAttribute("target", "_blank");
    await expect(a).toHaveAttribute("rel", /noopener/);
  }
});

test("resume is served as a PDF and the button downloads it", async ({ page, request }) => {
  const res = await request.get(profile.resume);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("application/pdf");
  await page.goto("/");
  const [download] = await Promise.all([page.waitForEvent("download"), page.locator("main").getByRole("link", { name: "Resume", exact: true }).click()]);
  expect(download.suggestedFilename()).toBe("Minh_Nguyen_Resume.pdf");
});

test("navigation moves between sections and pages", async ({ page }) => {
  await page.goto("/projects");
  if (isMobile(page)) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("navigation", { name: "Primary mobile" }).getByRole("link", { name: "Research" }).click();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();
  } else {
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Research" }).click();
  }
  await expect(page).toHaveURL(/\/#research$/);
  await expect(page.locator("#research-title")).toBeInViewport();
  await page.getByRole("link", { name: /See all \d+ projects/ }).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("project filter shows only the chosen category", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.locator("article")).toHaveCount(projects.length);
  for (const c of categories) {
    const filter = page.getByRole("group", { name: "Filter projects by category" });
    await filter.getByRole("button", { name: c, exact: true }).click();
    await expect(filter.getByRole("button", { name: c, exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("article")).toHaveCount(projects.filter((p) => p.categories.includes(c)).length);
  }
});

test("clicking a project card opens its details", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("#projects article").first();
  await expect(card.locator("table, ul").first()).toBeVisible();
  await card.click({ position: { x: 40, y: 220 } });
  await expect(page).toHaveURL(/\/projects\/ptah$/);
  await expect(page.getByRole("heading", { name: "At a glance" })).toBeVisible();
});

test("technical map highlights what a project connects to", async ({ page }) => {
  await page.goto("/projects#map");
  const map = page.locator("#map");
  await map.getByRole("button", { name: "Ptah", exact: true }).click();
  await expect(map.getByRole("button", { name: "Ptah", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(map.getByRole("button", { name: "TypeScript", exact: true })).toHaveClass(/border-sodium/);
  await expect(map.getByRole("button", { name: "Raspberry Pi", exact: true })).toHaveClass(/opacity-35/);
});

test("contact form validates and composes the email", async ({ page, context, browserName }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Open in email app" }).click();
  await expect(page.locator("#c-help")).toContainText("Write a message first");
  if (browserName === "chromium") {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.getByRole("button", { name: "Copy email address" }).click();
    await expect(page.getByText("Email copied")).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(profile.email);
  }
  expect(mailtoHref(" Ada ", "Hi Minh & team")).toBe(
    `mailto:${profile.email}?subject=Hello%20from%20Ada&body=Hi%20Minh%20%26%20team`,
  );
});

for (const width of [390, 768, 1280, 1680]) {
  test(`layout holds at ${width}px and screenshots are saved`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "viewport sweep runs once");
    await page.setViewportSize({ width, height: 900 });
    for (const [name, path] of [["home", "/"], ["projects", "/projects"], ["ptah", "/projects/ptah"]] as const) {
      await page.goto(path);
      await noHorizontalOverflow(page);
      await page.screenshot({ path: `e2e/screenshots/${name}-${width}.png`, fullPage: true });
    }
  });
}
