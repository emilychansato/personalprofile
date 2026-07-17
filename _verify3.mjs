import { chromium } from "playwright";
import path from "node:path";
const shotDir = "C:/Users/markc/AppData/Local/Temp/claude/c--Users-markc-Documents-personalprofile/d8b4ce79-35c0-4769-8ed9-02e4c708caf3/scratchpad";
const browser = await chromium.launch();
const errors = [];

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
page.on("pageerror", (err) => errors.push("pageerror: " + err.message));

await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
// capture loading screen mid-progress
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(shotDir, "loading-mid.png") });
await page.waitForTimeout(1400);
await page.screenshot({ path: path.join(shotDir, "loading-done.png") });

// hero with particles
await page.screenshot({ path: path.join(shotDir, "hero-particles.png") });

// scroll to trigger parallax then screenshot mid-scroll of hero exiting
await page.mouse.move(700, 300);
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(shotDir, "hero-mouse.png") });

await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 0.5, behavior: "instant" }));
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(shotDir, "hero-parallax-scroll.png") });

await page.evaluate(() => document.querySelector("#spotlight")?.scrollIntoView());
await page.waitForTimeout(1200);
await page.screenshot({ path: path.join(shotDir, "spotlight-parallax.png") });

await browser.close();
console.log("ERRORS:", errors.length ? errors.join("\n") : "none");
