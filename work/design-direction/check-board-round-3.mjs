import{chromium}from'@playwright/test';import assert from'node:assert/strict';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 const page=await browser.newPage({viewport:{width:1600,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:5173/work/design-direction/studies-round-3.html',{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 assert.equal(await page.locator('.preview img').evaluateAll(imgs=>imgs.every(i=>i.complete&&i.naturalWidth>0)),true);
 await page.screenshot({path:'work/design-direction/studies-round-3-overview.png',fullPage:true});
 await page.getByRole('button',{name:'Mobile',exact:true}).click();
 await page.waitForFunction(()=>[...document.querySelectorAll('.preview img')].every(i=>i.complete&&i.naturalWidth>0&&i.src.includes('-mobile.png')));
 assert.equal(await page.getByRole('button',{name:'Mobile',exact:true}).getAttribute('aria-pressed'),'true');
 await page.setViewportSize({width:390,height:844});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await page.getByRole('button',{name:'Desktop',exact:true}).click();
 await page.locator('.preview').first().click();await page.waitForURL('**/studies/workshop-v3.html');
 await page.locator('.cta').click();await page.waitForURL('**/#hub');
 assert.equal(await page.locator('#hub').isVisible(),true);assert.deepEqual(errors,[]);
 console.log('PASS: overview images, device toggle, phone layout, study links, and live event-hub CTA');
}finally{await browser.close()}
