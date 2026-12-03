import assert from "node:assert/strict";
import { chromium } from "@playwright/test";

const fixtureName = "National Transportation Operations and Customer Service";
const viewport = { width: 320, height: 800 };
const browser = await chromium.launch();

try {
  const page = await browser.newPage({ viewport });
  await page.setContent(
    "<!doctype html><style>body{margin:0}.record{display:flex}" +
      ".name{white-space:nowrap;font:24px sans-serif}</style>" +
      '<main aria-busy="true">Loading records...</main>',
  );
  await page.locator("main").waitFor({ state: "visible" });
  const prematureFits = await page.evaluate(
    () => document.documentElement.scrollWidth <= innerWidth,
  );
  assert.equal(prematureFits, true);

  await page.evaluate((name) => {
    const main = document.querySelector("main");
    const record = document.createElement("div");
    record.className = "record";
    const value = document.createElement("span");
    value.className = "name";
    value.textContent = name;
    record.append(value);
    main.replaceChildren(record);
    main.setAttribute("aria-busy", "false");
  }, fixtureName);
  const loaded = page.locator('main[aria-busy="false"] .name');
  await loaded.waitFor({ state: "visible" });
  assert.equal(await loaded.textContent(), fixtureName);
  const loadedWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  assert.ok(loadedWidth > viewport.width);

  await loaded.evaluate((element) => {
    element.style.whiteSpace = "normal";
  });
  assert.equal(await loaded.textContent(), fixtureName);
  const repairedWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  assert.ok(repairedWidth <= viewport.width);
  console.log(
    JSON.stringify({ prematureFits, loadedWidth, repairedWidth, viewport: viewport.width }),
  );
} finally {
  await browser.close();
}
