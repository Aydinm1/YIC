import{chromium}from'@playwright/test';import{readFile}from'node:fs/promises';
const bulb='data:image/svg+xml;base64,'+(await readFile('src/assets/yic-bulb.svg')).toString('base64');
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const samples=[
 {id:'obviously-proof',url:'https://ohnotype.co/fonts/obviously',family:'"Obviously Variable"',variations:'"wdth" 100, "wght" 700, "ital" 0',load:'400 80px "Obviously Variable"'},
 {id:'right-proof',url:'https://pangrampangram.com/products/right-grotesk',family:'"right-grotesk-variable"',variations:'"wdth" 100, "wght" 700, "slnt" 0',load:'700 80px "right-grotesk-variable"'},
 {id:'arizona-proof',url:'https://abcdinamo.com/typefaces/arizona',family:'ABCArizonaSuperfamilyVariable-A, ABCArizonaSuperfamilyVariable-B',variations:'"SRFF" 50, "wght" 700, "wdth" 100, "slnt" 0',load:'400 80px ABCArizonaSuperfamilyVariable-A'}
];
try{for(const sample of samples){const page=await browser.newPage({viewport:{width:1200,height:900},deviceScaleFactor:1});try{
 await page.goto(sample.url,{waitUntil:'domcontentloaded',timeout:30000});
 await page.waitForTimeout(1200);
 await page.evaluate(async({sample,bulb})=>{
  const loaded=await document.fonts.load(sample.load,'What happens when we put our ideas together? YIC');
  if(!loaded.length)throw new Error('Requested font is not registered: '+sample.family);
  const style=document.createElement('style');style.textContent=`#yic-font-proof,#yic-font-proof *{all:revert;box-sizing:border-box!important}#yic-font-proof{position:fixed!important;inset:0!important;z-index:2147483647!important;background:#fbfaf7!important;color:#16332b!important;width:1200px!important;height:900px!important;padding:65px 90px!important;font-family:${sample.family}!important;font-variation-settings:${sample.variations}!important;overflow:visible!important}#yic-font-proof .mark{display:flex!important;align-items:center!important;gap:0!important;height:125px!important;width:max-content!important;margin:0 0 40px!important}#yic-font-proof .letter{font-family:inherit!important;font-variation-settings:inherit!important;font-size:125px!important;font-weight:400!important;line-height:1.2!important;letter-spacing:-.015em!important}#yic-font-proof .symbol{display:block!important;width:70px!important;height:105px!important;margin:0 -2px!important;position:relative!important;top:-2px!important}#yic-font-proof .question{display:block!important;margin:0!important;padding:0!important;font-family:inherit!important;font-variation-settings:inherit!important;font-weight:400!important;font-size:85px!important;line-height:1.14!important;letter-spacing:-.012em!important}#yic-font-proof .line{display:block!important;font-family:inherit!important;font-variation-settings:inherit!important;font-size:inherit!important;font-weight:inherit!important;line-height:inherit!important;letter-spacing:inherit!important}#yic-font-proof .small{display:block!important;font-family:Arial,sans-serif!important;font-size:15px!important;line-height:1.5!important;letter-spacing:0!important;margin:43px 0 0!important;color:#52665f!important}`;
  document.head.append(style);const panel=document.createElement('div');panel.id='yic-font-proof';
  panel.innerHTML='<div class="mark" aria-label="YIC"><span class="letter">Y</span><img class="symbol" alt=""/><span class="letter">C</span></div><h1 class="question"><span class="line">What happens when</span><span class="line">we put our ideas</span><span class="line">together?</span></h1><p class="small">Youth Innovation Challenge · Bay Area · December 20–23, 2026</p>';
  panel.querySelector('img').src=bulb;document.body.append(panel);await panel.querySelector('img').decode();await document.fonts.ready;
 },{sample,bulb});
 const proof=page.locator('#yic-font-proof');console.log(sample.id,await proof.evaluate(e=>({family:getComputedStyle(e.querySelector('h1')).fontFamily,variation:getComputedStyle(e.querySelector('h1')).fontVariationSettings,loaded:[...document.fonts].filter(f=>f.status==='loaded'&&/Obviously|right-grotesk-variable|ABCArizona/.test(f.family)).map(f=>f.family)})));
 await proof.screenshot({path:`work/design-direction/${sample.id}.png`});
 }catch(error){console.log(sample.id,'FAILED',String(error))}await page.close()}}
finally{await browser.close()}
