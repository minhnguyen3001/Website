import { expect, test, type Page } from "@playwright/test";
import { profile } from "../src/data/profile";
import { categories, getProject, projects } from "../src/data/projects";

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
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.name);
  await expect(page.getByRole("img", { name: new RegExp(`^${profile.name}, computer science student`) })).toBeVisible();
  for (const id of ["projects", "research", "experience", "education", "skills"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await noHorizontalOverflow(page);
  expect(errors).toEqual([]);
});

test("experience is ordered by end date, current role first", async ({ page }) => {
  await page.goto("./");
  const titles = await page.locator("#experience h3").allInnerTexts();
  expect(titles).toEqual(["Class Grader", "Audit Intern", "Research Group Member, VIDA Lab", "Research Assistant, Motorola Solutions Foundation Scholars Program"]);
});

test("theme switch toggles light mode and remembers it", async ({ page }) => {
  await page.goto("./");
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
  for (const path of ["./", "projects/", ...studies.map((p) => `projects/${p.slug}/`), "sitemap.xml", "robots.txt", "og-preview.png", "icon.svg", ...projects.flatMap((p) => (p.documents ?? []).map((d) => d.href))]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
  expect((await request.get("projects/does-not-exist/")).status()).toBe(404);
});

test("case studies render with working repo and demo links", async ({ page }) => {
  const errors = trackErrors(page);
  for (const p of studies) {
    await page.goto(`projects/${p.slug}/`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.title);
    if (p.repo) await expect(page.locator("main").getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute("href", p.repo);
    if (p.demo) await expect(page.getByRole("link", { name: /Live demo/ })).toHaveAttribute("href", p.demo);
    await noHorizontalOverflow(page);
  }
  expect(errors).toEqual([]);
});

test("social links point at the right profiles and open safely", async ({ page }) => {
  await page.goto("./");
  const links = page.locator('a[href*="github.com"], a[href*="linkedin.com"]');
  const n = await links.count();
  expect(n).toBeGreaterThanOrEqual(6);
  for (let i = 0; i < n; i++) {
    const a = links.nth(i);
    const href = (await a.getAttribute("href"))!;
    expect(href.startsWith(profile.github) || href === profile.linkedin, href).toBe(true);
    await expect(a).toHaveAttribute("target", "_blank");
    await expect(a).toHaveAttribute("rel", /noopener/);
  }
});

test("resume opens on the page or in a new tab, never as a download", async ({ page, request }) => {
  const res = await request.get(profile.resume);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("application/pdf");

  await page.goto("./");
  let downloaded = false;
  page.on("download", () => (downloaded = true));
  const link = page.locator("main").getByRole("link", { name: "Resume", exact: true });
  await expect(link).toHaveAttribute("href", profile.resume);
  await expect(link).not.toHaveAttribute("download");

  if (await page.evaluate(() => navigator.pdfViewerEnabled)) {
    // Browsers with a built-in PDF viewer (desktop Chrome, Edge, Firefox, Safari): a window on the page.
    await link.click();
    const dialog = page.getByRole("dialog", { name: "Resume" });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("iframe")).toHaveAttribute("src", `${profile.resume}#view=FitH`);
    await expect(dialog.getByRole("link", { name: "Download" })).toHaveAttribute("download", "");
    await page.waitForTimeout(800); // give the viewer time to load; a download would fire here
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    expect(downloaded).toBe(false);
  } else {
    // No viewer inside the page (e.g. Android Chrome): the PDF opens in a new tab, where modern mobile
    // browsers display it. (This test browser has no PDF viewer at all, so it saves the file instead.)
    const [popup] = await Promise.all([page.waitForEvent("popup"), link.click()]);
    expect(popup).toBeTruthy();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
});

test("navigation moves between sections and pages", async ({ page }) => {
  await page.goto("projects/");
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
  await expect(page).toHaveURL(/\/projects\/$/);
});

test("project filter shows only the chosen category", async ({ page }) => {
  await page.goto("projects/");
  await expect(page.locator("article")).toHaveCount(projects.length);
  for (const c of categories) {
    const filter = page.getByRole("group", { name: "Filter projects by category" });
    await filter.getByRole("button", { name: c, exact: true }).click();
    await expect(filter.getByRole("button", { name: c, exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("article")).toHaveCount(projects.filter((p) => p.categories.includes(c)).length);
  }
});

test("clicking a project card opens its details in a window", async ({ page }) => {
  await page.goto("./");
  const card = page.locator("#projects article").first();
  await card.click({ position: { x: 40, y: 220 } });
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName(projects[0].title);
  await expect(page).toHaveURL(/\/$/);
  await expect(dialog.getByRole("heading", { name: "At a glance" })).toBeVisible();
  await expect(dialog.locator("video")).toHaveAttribute("src", projects[0].media!.video!);

  // Browse without closing: Next button, then the ← key back.
  await dialog.getByRole("button", { name: projects[1].title }).click();
  await expect(dialog).toHaveAccessibleName(projects[1].title);
  await page.keyboard.press("ArrowLeft");
  await expect(dialog).toHaveAccessibleName(projects[0].title);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await page.getByRole("button", { name: "Project details" }).first().click();
  const research = page.getByRole("dialog", { name: "Health-worker notes and ER readmissions" });
  await expect(research.getByRole("img", { name: /Research poster/ })).toBeVisible();
  await expect(research.getByRole("link", { name: "Poster", exact: true })).toHaveAttribute("href", getProject("chw-readmission")!.documents![0].href);
  await research.getByRole("button", { name: "Close project details" }).click();
  await expect(research).toBeHidden();
});

test("technical map highlights what a project connects to", async ({ page }) => {
  await page.goto("projects/#map");
  const map = page.locator("#map");
  await map.getByRole("button", { name: "Ptah", exact: true }).click();
  await expect(map.getByRole("button", { name: "Ptah", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(map.getByRole("button", { name: "TypeScript", exact: true })).toHaveClass(/border-sodium/);
  await expect(map.getByRole("button", { name: "Raspberry Pi", exact: true })).toHaveClass(/opacity-35/);
});

for (const width of [390, 768, 1280, 1680]) {
  test(`layout holds at ${width}px and screenshots are saved`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "viewport sweep runs once");
    await page.setViewportSize({ width, height: 900 });
    for (const [name, path] of [["home", "./"], ["projects", "projects/"], ["ptah", "projects/ptah/"]] as const) {
      await page.goto(path);
      await noHorizontalOverflow(page);
      await page.screenshot({ path: `e2e/screenshots/${name}-${width}.png`, fullPage: true });
    }
  });
}

// ---------- SEO ----------
const SITE = "https://minhnguyen3001.github.io/Website"; // canonical host the Pages build is configured for
const seoPages = ["./", "projects/", ...studies.map((p) => `projects/${p.slug}/`)];

test("every page has title, description, one h1, self canonical and no noindex", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "metadata is the same on every device");
  const titles = new Set<string>();
  for (const path of seoPages) {
    await page.goto(path);
    const title = await page.title();
    expect(title, path).toContain(profile.name);
    titles.add(title);
    expect((await page.locator('meta[name="description"]').getAttribute("content"))?.length ?? 0, path).toBeGreaterThan(50);
    await expect(page.locator("h1"), path).toHaveCount(1);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical, path).toBe(`${SITE}/${path === "./" ? "" : path}`);
    expect(await page.locator('meta[property="og:url"]').getAttribute("content"), path).toBe(canonical);
    for (const tag of ["og:title", "og:description", "og:image", "og:site_name", "og:type"])
      expect(await page.locator(`meta[property="${tag}"]`).getAttribute("content"), `${path} ${tag}`).toBeTruthy();
    expect(await page.locator('meta[name="robots"]').getAttribute("content"), path).not.toContain("noindex");
    for (const img of await page.locator("img").all()) expect(await img.getAttribute("alt"), path).not.toBeNull();
  }
  expect(titles.size, "titles are unique").toBe(seoPages.length);
});

test("home page has valid Person structured data", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "same on every device");
  await page.goto("./");
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(blocks).toHaveLength(1);
  const graph = JSON.parse(blocks[0])["@graph"];
  const person = graph.find((n: { "@type": string }) => n["@type"] === "Person");
  expect(person).toMatchObject({ name: "Minh Nguyen", alternateName: "Hoang Minh Nguyen", givenName: "Hoang Minh", familyName: "Nguyen", url: `${SITE}/` });
  expect(person.sameAs).toEqual([profile.github, profile.linkedin]);
  expect(person.affiliation.name).toBe("DePaul University");
});

test("sitemap lists only real canonical pages, and every internal link resolves", async ({ page, request }, info) => {
  test.skip(info.project.name !== "desktop", "same on every device");
  const xml = await (await request.get("sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  expect(urls).toEqual(seoPages.map((p) => `${SITE}/${p === "./" ? "" : p}`));
  for (const u of urls) expect((await request.get(u.replace(`${SITE}/`, ""))).status(), u).toBe(200);

  const internal = new Set<string>();
  for (const path of ["./", "projects/"]) {
    await page.goto(path);
    for (const href of await page.locator("a[href]").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href)))
      if (href.startsWith("http://localhost")) internal.add(href.split("#")[0]);
  }
  for (const href of internal) expect((await request.get(href)).status(), href).toBe(200);
});
