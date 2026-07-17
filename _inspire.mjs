import { chromium } from "playwright";
import path from "node:path";
const shotDir = "C:/Users/markc/AppData/Local/Temp/claude/c--Users-markc-Documents-personalprofile/d8b4ce79-35c0-4769-8ed9-02e4c708caf3/scratchpad";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
try {
  await page.goto("https://franceszhao.ca/about", { waitUntil: "networkidle", timeout: 20000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(shotDir, "inspiration-1.png") });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.4));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(shotDir, "inspiration-2.png") });
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.8));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(shotDir, "inspiration-3.png") });
  console.log("ok");
} catch (e) {
  console.log("FAILED:", e.message);
}
await browser.close();
