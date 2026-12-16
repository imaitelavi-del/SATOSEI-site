import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { createServer } from "node:http";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
const root = path.resolve("out");
const server = createServer((req, res) => {
  let name = new URL(req.url, "http://localhost").pathname;
  if (!name.startsWith(prefix + "/")) {
    res.writeHead(404).end();
    return;
  }
  name = decodeURIComponent(name.slice(prefix.length));
  if (name.endsWith("/")) name += "index.html";
  const file = path.resolve(root, "." + name);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader(
    "Content-Type",
    {
      ".js": "application/javascript",
      ".css": "text/css",
      ".html": "text/html; charset=utf-8",
      ".svg": "image/svg+xml",
      ".webp": "image/webp",
      ".woff2": "font/woff2",
    }[path.extname(file)] || "text/plain",
  );
  fs.createReadStream(file).pipe(res);
}).listen(0, "127.0.0.1");
await new Promise((r) => server.once("listening", r));
const browser = await chromium.launch({
  channel: process.env.BROWSER || "chrome",
});
try {
  const ctx = await browser.newContext(),
    page = await ctx.newPage(),
    errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const base = "http://127.0.0.1:" + server.address().port;
  const urls = [
    ...fs
      .readFileSync("out/sitemap.xml", "utf8")
      .matchAll(/<loc>https?:\/\/[^/]+([^<]+)</g),
  ].map((x) => x[1]);
  assert.equal(urls.length, 14);
  assert(urls.every((u) => u.startsWith(prefix + "/")));
  for (const url of [...urls, prefix + "/404.html"]) {
    await page.goto(base + url);
    await page.waitForTimeout(180);
    await page.evaluate(async () => {
      await Promise.all(
        Array.from(document.images, (img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    assert.equal(await page.locator("h1").count(), 1);
    const wrongTargets = await page.locator("a[href]").evaluateAll((links) =>
      links
        .filter((a) => {
          if (!["http:", "https:"].includes(a.protocol)) return false;
          if (a.origin === location.origin) return a.target === "_blank";
          return (
            a.target !== "_blank" ||
            !a.relList.contains("noopener") ||
            !a.relList.contains("noreferrer")
          );
        })
        .map((a) => a.href),
    );
    assert.deepEqual(wrongTargets, []);
    assert.equal(
      await page.locator("footer .credits, footer details").count(),
      0,
    );
    if (url.endsWith("/terms/"))
      assert.equal(
        await page
          .locator('main #credits a[href*="commons.wikimedia.org"]')
          .count(),
        4,
      );
    if (url.endsWith("/cookies/") || url.endsWith("/terms/"))
      assert.doesNotMatch(
        await page.locator("main").innerText(),
        /Hosting and email|Who operates this website/,
      );
    for (const href of await page
      .locator("a")
      .evaluateAll((links) => links.map((l) => l.getAttribute("href"))))
      if (href.startsWith("/") && !urls.includes(href)) errors.push(href);
    for (const width of [1440, 1024, 820, 768, 375, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      if (await page.evaluate(() => document.body.scrollWidth > innerWidth))
        errors.push([url, width]);
      if (url === prefix + "/" && [1440, 375].includes(width))
        await page.screenshot({ path: width + ".png" });
    }
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    for (const v of violations)
      errors.push([url, v.id, v.nodes[0].target, v.nodes[0].failureSummary]);
    console.log(
      url,
      violations.map((v) => v.id),
    );
  }
  await page.goto(base + prefix + "/");
  for (const city of ["Brussels", "Singapore", "New York", "London"]) {
    await page.getByLabel("Next city").click();
    await page
      .locator(".controls [aria-live]")
      .getByText(city, { exact: false })
      .waitFor();
    await page.locator(".hero img").evaluate((img) => img.decode());
  }
  for (const city of ["New York", "London", "Brussels", "Singapore"]) {
    await page.locator(".world").getByRole("button", { name: city }).click();
    await page
      .locator(".cityFocus")
      .getByText(city, { exact: false })
      .waitFor();
  }
  await page.getByText(/For manufacturing/).waitFor();
  await page.getByRole("button", { name: /Qualify/ }).click();
  await page.getByText(/Check mandatory/).waitFor();
  await page.getByLabel("Main menu").click();
  await page.locator('nav a[href$="/contact/"]').click();
  await page.waitForURL("**/contact/");
  assert.equal(
    await page.locator("form").evaluate((f) => f.checkValidity()),
    false,
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server.close();
}
