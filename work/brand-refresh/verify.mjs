import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser = await chromium.launch({executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true});
try {
 const page = await browser.newPage({viewport: {width:1440,height:1000}, reducedMotion:'reduce'});
 const errors = [];
 page.on('pageerror', e => errors.push(e.message));
 page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
 page.on('requestfailed', r => errors.push(r.url()));
 await page.goto('http://127.0.0.1:5173/');
 await page.evaluate(() => document.fonts.ready);
 await page.keyboard.press('Tab');
 assert.equal(await page.locator('.skip-link').evaluate(e => e === document.activeElement), true);
 assert.ok(await page.locator('.skip-link').evaluate(e => e.getBoundingClientRect().top >= 0));
 await page.keyboard.press('Enter');
 assert.equal(new URL(page.url()).hash, '#main');
 for (const width of [320,390,700,768,1000,1440]) {
  await page.setViewportSize({width,height:900});
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width}`);
  for (const target of ['#program','#hub']) {
   await page.locator(`nav a[href="${target}"]`).click();
   assert.equal(new URL(page.url()).hash,target);
  }
  if (width > 700) {
   await page.locator('nav a[href="#explore"]').click();
   assert.equal(new URL(page.url()).hash,'#explore');
  }
  for (const id of ['teams','judges','projects']) {
   const summary = page.locator(`#${id} summary`);
   await summary.focus();
   await page.keyboard.press('Shift+Tab');
   await page.keyboard.press('Tab');
   assert.notEqual(await summary.evaluate(e => getComputedStyle(e).outlineStyle), 'none');
   await page.keyboard.press('Enter');
   assert.equal(await page.locator(`#${id}`).getAttribute('open'), '');
   assert.equal(await page.locator(`#${id} .workspace-detail`).isVisible(),true);
   await page.keyboard.press('Space');
   assert.equal(await page.locator(`#${id}`).getAttribute('open'), null);
  }
  console.log(`PASS ${width}px: no page overflow; navigation and keyboard disclosures work`);
 }
 for (const [name,width] of [['desktop',1440],['mobile',390]]) {
  await page.setViewportSize({width,height:1000});
  await page.locator('.partner-marks').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
  await page.locator('h1').click();
  await page.evaluate(() => window.scrollTo(0,0));
  await page.screenshot({path:`work/brand-refresh/${name}.png`,fullPage:true});
 }
 const text = await page.locator('body').innerText();
 assert.equal((text.match(/Access coming soon/g) || []).length, 3);
 assert.ok(!/SEPT|September|\$475|APPLY NOW|11:59|Innovation for Resilient Communities/i.test(text));
 assert.equal(await page.locator('h1').count(),1);
 const favicon = await page.locator('link[rel="icon"]').getAttribute('href');
 assert.ok((await page.request.get(new URL(favicon, page.url()).href)).ok());
 assert.deepEqual(errors, []);
 console.log('PASS: images, favicon, content boundaries, and browser console');
} finally { await browser.close(); }
