import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 for(const study of ['workshop','editorial','festival']){
  const page=await browser.newPage({viewport:{width:1440,height:1040},deviceScaleFactor:1,reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>errors.push([r.url(),r.failure()?.errorText]));
  await page.goto(`http://127.0.0.1:5173/work/design-direction/studies/${study}.html`,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  console.log(study,await page.evaluate(()=>({fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family),errors:[]})));
  await page.screenshot({path:`work/design-direction/studies/${study}-desktop.png`,fullPage:true});
  assert.equal(await page.locator('h1').count(),1);
  assert.equal((await page.locator('.cta').innerText()).replace(/\s+/g,' '),'Go to the event hub ↗');
  for(const width of [320,390,768,1024,1440]){
   await page.setViewportSize({width,height:900});
   const overflow=await page.evaluate(()=>({page:document.documentElement.scrollWidth>innerWidth,els:[...document.querySelectorAll('main *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1||e.getBoundingClientRect().left< -1).map(e=>e.tagName+'.'+e.className)}));
   console.log(study,width,JSON.stringify(overflow));
   assert.equal(overflow.page,false,`${study}: overflow at ${width}`);
   if(width===390)await page.screenshot({path:`work/design-direction/studies/${study}-mobile.png`,fullPage:true});
  }
  assert.deepEqual(errors,[]);
  const links=await page.locator('a').evaluateAll(as=>as.map(a=>({label:a.textContent.trim(),href:a.getAttribute('href')})));
  assert.ok(links.some(a=>a.href==='/#hub'));
  await page.close();
 }
}finally{await browser.close()}
