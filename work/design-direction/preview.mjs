import {chromium} from '@playwright/test';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1100},deviceScaleFactor:1});
 page.on('requestfailed',r=>console.log(r.failure()?.errorText,r.url()));
 page.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url())});
 await page.goto('http://127.0.0.1:5173/work/design-direction/moodboard.html',{waitUntil:'networkidle'});
 const images=await page.locator('img').evaluateAll(imgs=>imgs.map(i=>({alt:i.alt,loaded:i.complete&&i.naturalWidth>0})));
 console.log(JSON.stringify(images));
 await page.screenshot({path:'work/design-direction/moodboard.png',fullPage:true});
 await page.setViewportSize({width:390,height:844});
 console.log('Mobile overflow:',await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
}finally{await browser.close()}
