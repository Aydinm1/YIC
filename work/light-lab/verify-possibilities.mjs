import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
const source=fs.readFileSync('src/possibility-wheel.ts','utf8');
const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {POSSIBILITY_THEMES:themes,POSSIBILITY_WHEEL_ITEMS:items,possibilityPosition:position,possibilityLayout:layout,heroWheelFrame:opening,wheelDayFrame:departure,voidGalleryFrame:voidFrame,voidProjectPose:projectPose,wheelCycleDelta:cycleDelta}=await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
assert.equal(themes.length,6);
assert.equal(themes.at(-1),'Energy');
assert.equal(themes[0],'Environment');
assert.equal(items.length,12);
assert.deepEqual(items.slice(0,3).map(item=>item.theme),themes.slice(-3));
assert.deepEqual(items.slice(-3).map(item=>item.theme),themes.slice(0,3));
assert.deepEqual(items.slice(3,-3).map(item=>item.theme),[...themes]);
assert.equal(position(0),0);assert.equal(position(1),5);
assert.equal(position(-1),0);assert.equal(position(2),5);
const samples=Array.from({length:1001},(_,i)=>position(i/1000));
assert.ok(samples.every((value,i)=>i===0||value>=samples[i-1]));
assert.deepEqual(Array.from({length:1001},(_,i)=>position(1-i/1000)).reverse().map(x=>+x.toFixed(9)),samples.map(x=>+x.toFixed(9)));
const crossing=target=>{let low=0,high=1;for(let i=0;i<45;i++){const middle=(low+high)/2;if(position(middle)<target)low=middle;else high=middle;}return (low+high)/2;};
const distances=themes.slice(1).map((_,i)=>crossing(i+1)-crossing(i));
assert.ok(distances[0]>distances.at(-1)*3,'Later themes pass with materially less scroll travel');
for(const [width,height] of [[1440,900],[768,1024],[390,844],[320,640],[1280,600]])for(let i=0;i<themes.length;i++){
 const active=layout(i,i,width,height,themes[i]);
 assert.equal(active.opacity,1);assert.equal(active.scale,1);assert.ok(active.rotation===0);
 assert.ok(Object.values(active).every(v=>typeof v==='boolean'||Number.isFinite(v)));
 assert.ok(active.x>0&&active.x<width);assert.ok(active.fontSize>=20);
}
for(const distance of [2.2,2.5,3,3.399,3.4,3.401,12]){
 const item=layout(distance,0,390,844,'Environment');
 assert.ok(item.opacity>=0&&item.opacity<=1);
 if(distance>=3.4)assert.ok(item.opacity<.000001,'Off-arc words never reappear after rotation');
}
assert.ok(Math.abs(layout(3.399,0,390,844,'Environment').opacity-layout(3.401,0,390,844,'Environment').opacity)<.00001,'No visibility discontinuity at the edge');
for(const [width,height,scene] of [[1440,900,816],[768,1024,940],[390,844,772],[320,640,568],[1280,600,516]]){
 const frame=y=>opening(y,height,scene,false,width<=700,width);
 const start=frame(0),arrived=frame(height*.85),finished=frame(height*1.51);
 assert.ok(start.heroX===0&&start.heroY===0);assert.equal(start.heroScale,1);assert.equal(start.revealRadius,0);
 const down=frame(height*.2),left=frame(height*.45);
 assert.ok(down.heroX===0&&down.heroRotation===0,'The first movement stays vertical');
 assert.equal(down.heroY,-height*.2,'Initial travel matches ordinary scrolling');
 assert.equal(down.heroScale,1);assert.equal(down.revealRadius,0,'The wheel waits for the turn');
 assert.ok(left.heroX<0&&left.revealRadius>0,'The left turn follows the downward movement');
 const beforeCorner=frame(height*.255-.001),afterCorner=frame(height*.255+.001);
 assert.ok(Math.abs(beforeCorner.heroY-afterCorner.heroY)<.01&&Math.abs(beforeCorner.heroX-afterCorner.heroX)<.01,'The direction change has no positional jump');
 assert.ok(arrived.heroX<0&&arrived.heroY<0&&arrived.heroScale>1);
 assert.equal(arrived.wheelX,0);assert.equal(arrived.wheelY,0);assert.ok(arrived.wheelRotation===0);assert.ok(arrived.wheelLead===0);assert.equal(arrived.wheelProgress,0);
 for(const x of [0,width])for(const y of [0,scene])assert.ok(arrived.revealRadius>Math.hypot(x-arrived.revealX,y-arrived.revealY),'Reveal clears every viewport corner');
 assert.ok(Math.abs(finished.wheelProgress-1)<1e-9);
 assert.ok(Math.abs(frame(height*1.18).wheelProgress-.5)<1e-9,'The wheel covers its middle in half the previous distance');
 assert.ok(frame(height*1.23).wheelProgress<1,'The next composition arrives before the final themes stop');
 const forward=Array.from({length:101},(_,i)=>frame(height*.85*i/100));
 const reverse=Array.from({length:101},(_,i)=>frame(height*.85*(100-i)/100)).reverse();
 assert.deepEqual(reverse,forward,'Reversing scroll follows the identical geometry');
 forward.forEach((f,i)=>{assert.ok(Object.values(f).every(Number.isFinite));if(i)assert.ok(f.revealRadius>=forward[i-1].revealRadius);assert.equal(f.wheelProgress,0,'Topic reading starts after arrival');});
 const reduced=opening(0,height,scene,true,width<=700,width);
 assert.equal(reduced.heroX,0);assert.equal(reduced.wheelRotation,0);assert.equal(reduced.heroScale,1);assert.equal(reduced.handoff,1);
}
const component=fs.readFileSync('src/PossibilityStudy.tsx','utf8');
assert.ok(!/preventDefault|scrollTo|setInterval|setTimeout/.test(component),'No scroll interception or autoplay');
assert.ok(component.includes("addEventListener('scroll',schedule,{passive:true})"));
console.log('Passed: 6 finite themes, reversible endpoints, increasing density, responsive geometry and native scroll.');

const integratedCss=fs.readFileSync('src/integrated-opening.css','utf8');
assert.ok(integratedCss.includes('251svh'));
assert.ok(integratedCss.includes('.poster-opening+.poster-experience{margin-top:-28svh}'));
assert.ok(integratedCss.includes('.poster-opening+.poster-experience{margin-top:0}'),'Reduced motion retains normal flow');

for(const [height,header] of [[720,84],[844,72],[640,72],[600,84]]){
 const start=departure(height,height,header,0),end=departure(header,height,header,1);
 assert.ok(start.lift===0);assert.equal(start.carry,0);assert.ok(start.curve>0);
 assert.equal(end.progress,1);assert.equal(end.curve,0);assert.ok(end.lift<0&&end.headingOffset>0&&end.carry>0);
 assert.equal(departure(height*.5,height,header,.8).carry,0,'Final rotation waits until the final theme');
 const forward=Array.from({length:101},(_,i)=>departure(height-(height-header)*i/100,height,header,1));
 const reverse=Array.from({length:101},(_,i)=>departure(height-(height-header)*(100-i)/100,height,header,1)).reverse();
 assert.deepEqual(reverse,forward);
 for(const frame of forward)assert.ok(Object.values(frame).every(Number.isFinite));
 for(const frame of [departure(height,height,header,1,true),departure(height,height,header,1,false,true)])assert.deepEqual(frame,{progress:1,lift:0,headingOffset:0,carry:0,curve:0});
}

for(const [width,height] of [[1440,900],[768,1024],[390,844],[320,640],[1280,600]]){
 const before=voidFrame(0,width,height),arrival=voidFrame(height*.65,width,height),end=voidFrame(height*2,width,height);
 assert.equal(before.entry,0);assert.equal(before.pitch.scale,1);assert.equal(before.cursor,0);
 assert.equal(arrival.entry,1);assert.equal(arrival.pitch.hidden,true);assert.equal(arrival.cursor,0);
 assert.equal(end.cursor,3);assert.ok(arrival.pitch.scale<.5&&arrival.pitch.y>height);
 assert.ok(arrival.cardWidth<width&&arrival.cardWidth>width*.3);
 const fixed=voidFrame(0,width,height,false,true);assert.equal(fixed.entry,1);assert.equal(fixed.cursor,0);
 assert.equal(voidFrame(height,width,height,true).pitch.hidden,false);
 const focused=voidFrame(height,width,height,false,false,2);assert.equal(focused.cursor,2);assert.equal(focused.entry,1);
 for(let cursor=0;cursor<=3;cursor+=.1)for(let index=0;index<4;index++){
  const pose=projectPose(index,cursor,1,width,height);assert.ok(Object.values(pose).every(Number.isFinite));
  assert.ok(pose.opacity>=.65&&pose.opacity<=1,'All four projects remain in the space');assert.ok(pose.z<=0,'No near-plane crossing');
 }
 for(let index=0;index<4;index++){const front=projectPose(index,index,1,width,height);assert.equal(front.opacity,1);assert.ok(front.z===0);}
 const f=Array.from({length:101},(_,i)=>voidFrame(height*2*i/100,width,height));
 const r=Array.from({length:101},(_,i)=>voidFrame(height*2*(100-i)/100,width,height)).reverse();assert.deepEqual(f,r);
}

for(const cursor of [-12,-1.01,-.01,0,.01,3.99,4,4.01,16.5])for(let index=0;index<4;index++){
 const a=projectPose(index,cursor,1,1280,720),b=projectPose(index,cursor+4,1,1280,720);
 for(const key of Object.keys(a))assert.ok(Math.abs(a[key]-b[key])<1e-8,'Project positions repeat continuously every four stops');
}
assert.equal(cycleDelta(0,100,720,false),0,'Ordinary page scrolling stays native');
assert.equal(cycleDelta(0,-100,720,true),0,'Upward scrolling leaves the gallery normally');
assert.equal(cycleDelta(0,324,720,true),1,'The loop uses the native one-project-per-45svh rate');
assert.equal(cycleDelta(-324,0,720,false),-1,'Horizontal movement reverses continuously');
assert.ok(cycleDelta(0,.1,720,true)>0,'Tiny inputs respond immediately');
const smallSteps=Array.from({length:100},()=>cycleDelta(0,3.24,720,true)).reduce((a,b)=>a+b,0);
assert.ok(Math.abs(smallSteps-cycleDelta(0,324,720,true))<1e-9,'Splitting a gesture does not change travel');
assert.equal(cycleDelta(0,1296,720,true),4,'Long gestures keep moving through the full loop');

for(const [width,height] of [[1440,900],[1280,720],[390,844],[320,640],[1280,600]]){
 const arrival=voidFrame(height*.65,width,height),front=projectPose(0,arrival.cursor,arrival.entry,width,height);
 assert.equal(arrival.cursor,0,'Pitch reveals FloodGuard first');
 assert.equal(front.x,width/2);assert.equal(front.scale,1);assert.ok(front.z===0);
 assert.equal(front.opacity,1,'The foreground is opaque from arrival');
 assert.ok(projectPose(1,0,1,width,height).z<front.z,'Neighbours occupy the surrounding depth');
}
