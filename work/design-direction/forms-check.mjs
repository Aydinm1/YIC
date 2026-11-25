import{chromium}from'@playwright/test';import assert from'node:assert/strict';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 for(const name of ['type-serif','type-sans','mark-integrated','mark-separate']){
  const page=await browser.newPage({viewport:{width:1200,height:780}});const errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',r=>errors.push(r.url()));
  await page.goto(`http://127.0.0.1:5173/work/design-direction/studies/${name}.html`,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
  console.log(name,await page.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)));
  await page.screenshot({path:`work/design-direction/studies/${name}.png`});
  for(const width of [320,390,768,1200]){await page.setViewportSize({width,height:780});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${name}: overflow at ${width}`)}
  assert.deepEqual(errors,[]);await page.close();
 }
 console.log('PASS: all four plates render without page overflow or runtime/network errors');
}finally{await browser.close()}
