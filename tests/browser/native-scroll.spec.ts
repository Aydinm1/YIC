import {test,expect} from '@playwright/test';
for(const [width,height] of [[1440,900],[1280,600],[390,844]])test(`uninterrupted scrolling and immediate reversal at ${width}x${height}`,async({page})=>{
 await page.setViewportSize({width,height});await page.goto('/?view=page');
 await page.locator('[data-poster-ready="true"]').waitFor();
 await page.mouse.move(width/2,height/2);
 for(let i=0;i<4;i++)await page.mouse.wheel(0,700);
 await expect.poll(()=>page.evaluate(()=>scrollY)).toBeGreaterThan(2700);
 const y=await page.evaluate(()=>scrollY);
 await page.mouse.wheel(0,-400);
 await expect.poll(()=>page.evaluate(()=>scrollY)).toBeLessThan(y-300);
 const canceled=await page.evaluate(()=>{const event=new WheelEvent('wheel',{deltaY:1000,cancelable:true});dispatchEvent(event);return event.defaultPrevented;});
 expect(canceled).toBe(false);
});

