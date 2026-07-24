// Reusable site smoke test for Emily's portfolio site.
//
// DO NOT run this in place. Copy it to a throwaway location in the project
// root (e.g. ./__verify-site.mjs), run it from there so it resolves
// `playwright` from the project's own node_modules, then delete the copy.
// See SKILL.md for the exact copy/run/cleanup steps.
//
// Env vars:
//   BASE_URL     - defaults to http://localhost:3000
//   ROUTES       - comma-separated paths to check, defaults to every known route
//   VIEWPORT     - optional, "WIDTHxHEIGHT" (e.g. "375x667") to test a specific
//                  screen size instead of Playwright's default. Use for
//                  mobile-specific items ("nav overlaps logo below 375px").
//   UNLOCK_CODE  - if set, unlocks the archive before visiting routes (needed
//                  for /worlds/* and /moments, which are gated). Read it from
//                  .env.local with:
//                  grep '^SITE_UNLOCK_CODE=' .env.local | cut -d= -f2

import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const DEFAULT_ROUTES = [
  "/",
  "/worlds/karate",
  "/worlds/speaking",
  "/worlds/creating",
  "/worlds/school",
  "/worlds/work",
  "/moments",
];
const ROUTES = process.env.ROUTES ? process.env.ROUTES.split(",") : DEFAULT_ROUTES;

function parseViewport(value) {
  if (!value) return undefined;
  const match = value.match(/^(\d+)x(\d+)$/);
  if (!match) {
    throw new Error(`VIEWPORT must be in WIDTHxHEIGHT form (e.g. "375x667"), got "${value}"`);
  }
  return { width: Number(match[1]), height: Number(match[2]) };
}
const VIEWPORT = parseViewport(process.env.VIEWPORT);

const browser = await chromium.launch();
const context = await browser.newContext(VIEWPORT ? { viewport: VIEWPORT } : {});
const page = await context.newPage();
if (VIEWPORT) console.log(`Viewport: ${VIEWPORT.width}x${VIEWPORT.height}`);

const problems = [];
page.on("pageerror", (err) => problems.push(`[pageerror] ${page.url()} :: ${err.message}`));
page.on("console", (msg) => {
  if (msg.type() === "error") problems.push(`[console] ${page.url()} :: ${msg.text()}`);
});
page.on("response", (res) => {
  if (res.status() >= 400) problems.push(`[http ${res.status()}] ${res.url()}`);
});

if (process.env.UNLOCK_CODE) {
  const res = await context.request.post(`${BASE_URL}/api/unlock`, {
    data: { code: process.env.UNLOCK_CODE },
  });
  console.log("Unlock:", res.status() === 200 ? "OK" : `FAILED (status ${res.status()})`);
}

for (const route of ROUTES) {
  // "commit" (not "networkidle") for the initial navigation — a pre-existing
  // effect in UnlockProvider strips query params like ?locked=1 shortly
  // after mount, so networkidle can lose that race and make a real redirect
  // look like it didn't happen. Confirmed during the 2026-07-23 unlock-icon
  // work; this is why this script exists as a template instead of being
  // rewritten from scratch each time.
  await page.goto(`${BASE_URL}${route}`, { waitUntil: "commit" });
  const landedUrl = page.url();
  await page.waitForLoadState("networkidle").catch(() => {});
  const redirected = !landedUrl.startsWith(`${BASE_URL}${route}`);
  console.log(route, "->", landedUrl, redirected ? "(redirected)" : "");
}

console.log(`\n${problems.length === 0 ? "PASS" : "FAIL"} — ${problems.length} problem(s) observed`);
problems.forEach((p) => console.log(" ", p));

await browser.close();
process.exit(problems.length === 0 ? 0 : 1);
