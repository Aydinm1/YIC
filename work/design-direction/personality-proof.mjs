import{chromium}from'@playwright/test';import{readFile}from'node:fs/promises';import assert from'node:assert/strict';
const bulb='data:image/svg+xml;base64,'+(await readFile('src/assets/yic-bulb.svg')).toString('base64');
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{const page=await browser.newPage({viewport:{width:1200,height:900},deviceScaleFactor:1});await page.goto('https://ohnotype.co/fonts/obviously',{waitUntil:'domcontentloaded',timeout:30000});await page.waitForTimeout(1200);
await page.evaluate(async bulb=>{
 const link=document.createElement('link');link.rel='stylesheet';link.href='https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@1,6..96,600&display=swap';document.head.append(link);await new Promise((resolve,reject)=>{link.onload=resolve;link.onerror=reject});
 assertFont(await document.fonts.load('400 85px "Obviously Variable"','What happens when we put our ideas together? YIC'),'Obviously');assertFont(await document.fonts.load('italic 600 180px "Bodoni Moda"','YC'),'Bodoni');
 function assertFont(fonts,name){if(!fonts.length)throw new Error(name+' did not load')}
 const style=document.createElement('style');style.textContent=`
#yic-personality,#yic-personality *{all:revert;box-sizing:border-box!important}
#yic-personality{position:fixed!important;inset:0!important;z-index:2147483647!important;width:1200px!important;height:900px!important;padding:54px 90px!important;background:#fbfaf7!important;color:#16332b!important;font-family:"Obviously Variable"!important;font-variation-settings:"wdth" 100,"wght" 700,"ital" 0!important;overflow:visible!important}
#yic-personality .mark{display:flex!important;align-items:center!important;gap:0!important;position:relative!important;width:max-content!important;height:192px!important;margin:0 0 27px!important}
#yic-personality .letter{display:block!important;position:relative!important;isolation:isolate!important;font-family:inherit!important;font-variation-settings:inherit!important;font-size:176px!important;font-weight:400!important;line-height:1.16!important;letter-spacing:-.015em!important}
#yic-personality .letter::before{content:attr(data-letter)!important;position:absolute!important;left:8px!important;top:-12px!important;z-index:-1!important;color:#e7a735!important;font-family:"Bodoni Moda"!important;font-style:italic!important;font-weight:600!important;font-variation-settings:normal!important;font-optical-sizing:auto!important;font-size:192px!important;line-height:1.16!important;letter-spacing:-.03em!important;transform:rotate(-4deg)!important}
#yic-personality .c::before{left:10px!important;top:-8px!important;transform:rotate(5deg)!important}
#yic-personality .symbol{display:block!important;position:relative!important;width:94px!important;height:141px!important;margin:0 -3px!important;top:-2px!important;z-index:2!important}
#yic-personality h1{font-family:inherit!important;font-variation-settings:inherit!important;font-size:80px!important;font-weight:400!important;line-height:1.2!important;letter-spacing:-.012em!important;padding:0!important;margin:0!important}
#yic-personality .line{display:block!important;font-family:inherit!important;font-variation-settings:inherit!important;font-size:inherit!important;font-weight:inherit!important;letter-spacing:inherit!important;line-height:inherit!important}
#yic-personality .together{display:inline-block!important;position:relative!important;isolation:isolate!important;font-family:inherit!important;font-variation-settings:inherit!important;font-size:inherit!important;font-weight:inherit!important;letter-spacing:inherit!important;line-height:inherit!important;margin-left:-9px!important;padding:0 9px 5px!important;margin-top:3px!important}
#yic-personality .together::before{content:''!important;position:absolute!important;inset:12px -8px 1px -6px!important;z-index:-1!important;background:#e7a735!important;clip-path:polygon(1% 4%,99% 0,100% 97%,0 100%)!important;transform:rotate(-1.6deg)!important}
#yic-personality .meta{font-family:Arial,sans-serif!important;font-size:14px!important;font-weight:400!important;color:#52665f!important;line-height:1.6!important;margin:43px 0 0!important}
#yic-personality.layer-only .together::before{display:none!important}
#yic-personality.highlight-only .letter::before{display:none!important}
`;
 document.head.append(style);const panel=document.createElement('div');panel.id='yic-personality';panel.innerHTML='<div class="mark" aria-label="YIC"><span class="letter y" data-letter="Y">Y</span><img class="symbol" alt=""/><span class="letter c" data-letter="C">C</span></div><h1><span class="line">What happens when</span><span class="line">we put our ideas</span><span class="together">together?</span></h1><p class="meta">Youth Innovation Challenge · Bay Area · December 20–23, 2026</p>';panel.querySelector('img').src=bulb;document.body.append(panel);await panel.querySelector('img').decode();await document.fonts.ready;
},bulb);
for(const[name,cls]of[['both',''],['layered','layer-only'],['highlight','highlight-only']]){await page.locator('#yic-personality').evaluate((e,cls)=>e.className=cls,cls);await page.locator('#yic-personality').screenshot({path:`work/design-direction/personality-${name}.png`})}
assert.equal(await page.locator('#yic-personality h1').evaluate(e=>getComputedStyle(e).fontFamily),'"Obviously Variable"');console.log('PASS: Obviously and Bodoni loaded; captured layering, highlight, and combined treatments');
}finally{await browser.close()}
