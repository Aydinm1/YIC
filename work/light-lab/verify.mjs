import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
// Render the real components without a browser; ignore CSS imports only.
const bundle = (path, rewrites = []) => {
  let source = fs.readFileSync(path, 'utf8');
  for (const [a,b] of rewrites) source = source.replace(a,b);
  return ts.transpileModule(source, {compilerOptions: {module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.React, target: ts.ScriptTarget.ES2022}}).outputText;
};
const prefix = './.verification-';
try {
  fs.writeFileSync(prefix+'scroll.mjs', bundle('src/scroll.ts'));
  fs.writeFileSync(prefix+'Bulb.mjs', "import React from 'react';\n"+bundle('src/Bulb.tsx'));
  fs.writeFileSync(prefix+'FrameStudy.mjs', "import React from 'react';\n"+bundle('src/FrameStudy.tsx', [["from './Bulb'", "from './.verification-Bulb.mjs'"], ["import './styles.css';", ''], ["import './frames.css';", '']]));
  fs.writeFileSync(prefix+'App.mjs', "import React from 'react';\n"+bundle('src/App.tsx', [
    ["from './Bulb'", "from './.verification-Bulb.mjs'"],
    ["from './scroll'", "from './.verification-scroll.mjs'"],
    ["import './styles.css';", ''],
  ]));
  const {INTRO_DURATION, introFrame, IntroPlayback, POSTER_IDENTITY, posterIdentityTransform, posterFilamentOrigin, IDENTITY, filamentOrigin, identityTransform, revealGeometry, revealContrast, sectionParallax} = await import('./.verification-scroll.mjs');
  assert.equal(INTRO_DURATION,3550, 'Approved entrance duration stays unchanged');
  assert.ok(Object.values(introFrame(0)).every(value=>value===0));
  assert.ok(Object.values(introFrame(INTRO_DURATION)).every(value=>value===1));
  assert.equal(introFrame(840).outline,1); assert.equal(introFrame(850).filament,0);
  assert.ok(introFrame(1100).filament>0 && introFrame(1100).filament<1);
  assert.equal(introFrame(1350).filament,1);
  assert.equal(introFrame(1500).reveal,0, 'Hold the lit filament against darkness before revealing');
  assert.equal(introFrame(1500).morph,0);
  assert.equal(introFrame(1650).reveal,0, 'The added hold belongs before any white reveal');
  assert.equal(introFrame(1650).illumination,0);
  assert.equal(introFrame(1650).filament,1);
  assert.ok(introFrame(1800).reveal>0);
  assert.equal(introFrame(2300).filament,1);
  assert.equal(introFrame(1950).morph,0, 'The lit bulb holds before becoming the logo');
  const overlap=introFrame(3100);
  assert.ok(overlap.assembly>0 && overlap.morph>0 && overlap.dock>0 && overlap.headline>0);
  for (let time=0;time<=INTRO_DURATION;time+=25) {
    const frame=introFrame(time),next=introFrame(time+25);
    for(const key of Object.keys(frame)) assert.ok(frame[key]>=0 && frame[key]<=1 && next[key]>=frame[key]);
  }
  const autoplay=new IntroPlayback(100);
  assert.equal(autoplay.sample(100).running,true);
  const finished=autoplay.sample(100+INTRO_DURATION);
  assert.equal(finished.running,false); assert.equal(finished.headline,1); assert.equal(finished.dock,1);
  assert.deepEqual(autoplay.sample(10000),finished, 'Scrolling after completion cannot replay the intro');
  for (const moment of [0,300,1000,1800,2400]) {
    const intro=new IntroPlayback(0),before=intro.sample(moment);
    intro.dismiss(moment);
    const start=intro.sample(moment);
    assert.deepEqual(start,before,'Dismissal begins at the exact visible frame');
    const middle=intro.sample(moment+80);
    for(const key of Object.keys(introFrame(0))) assert.ok(middle[key]>=before[key] && middle[key]<=1);
    const end=intro.sample(moment+160);
    assert.equal(end.running,false); assert.equal(end.dock,1); assert.equal(end.headline,1);
  }
  assert.equal(new IntroPlayback(0,true).sample(0).running,false,'Restored positions and deep links bypass');
  assert.equal(new IntroPlayback(0).sample(0,true).headline,1,'Reduced motion starts on the question');
  assert.equal(new IntroPlayback(0).sample(5000).running,false,'Background tab return cannot replay');
  for (const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:568},{width:1024,height:600}]) {
    const slot={left:22,top:16,width:viewport.width<=600?68:76,height:44};
    const end=identityTransform(viewport,slot,introFrame(INTRO_DURATION));
    const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8, `${actual} ≠ ${expected}`);
    close(end.x+IDENTITY.width*end.scale/2,slot.left+slot.width/2);
    close(end.y+IDENTITY.height*end.scale/2,slot.top+slot.height/2);
    assert.ok(end.x>=slot.left-1e-8 && end.y>=slot.top-1e-8);
    assert.ok(end.x+IDENTITY.width*end.scale<=slot.left+slot.width+.001);
    assert.ok(end.y+IDENTITY.height*end.scale<=slot.top+slot.height+.001);
    close(end.bulbScale,.75); close(end.bulbOffsetY,8);
    const filament=filamentOrigin(end);
    close(filament.x,end.x+278*end.scale);
    close(filament.y,end.y+(150-25*.75+8)*end.scale);
    // Local glass/cap endpoints remain inside the shared identity bounds.
    assert.ok(278-100*.75>=0 && 278+100*.75<=IDENTITY.width);
    assert.ok(150-150*.75+8>=0 && 150+150*.75+8<=IDENTITY.height);
    const start=identityTransform(viewport,slot,introFrame(0));
    assert.ok(start.x>=0 && start.x+IDENTITY.width*start.scale<=viewport.width+.001);
    assert.ok(Number.isFinite(start.bulbScale) && start.bulbScale>=1);
    close(start.bulbOffsetY,0);
    close(start.bulbScale*start.scale*300,viewport.height*(viewport.width<=600?1:1.1));
    close(filamentOrigin(start).x,viewport.width/2);
    for(const assembly of [0,.25,.5,.75,1]) {
      const transformed=identityTransform(viewport,slot,{assembly,dock:assembly});
      close(transformed.bulbOffsetY,8*assembly);
      assert.ok(Object.values(transformed).every(Number.isFinite));
    }
    const posterEnd=posterIdentityTransform(viewport,slot,introFrame(INTRO_DURATION));
    close(posterEnd.x+POSTER_IDENTITY.width*posterEnd.scale/2,slot.left+slot.width/2);
    close(posterEnd.y+POSTER_IDENTITY.height*posterEnd.scale/2,slot.top+slot.height/2);
    assert.ok(posterEnd.scale*POSTER_IDENTITY.width<=slot.width+.001 && posterEnd.scale*POSTER_IDENTITY.height<=slot.height+.001);
    close(posterEnd.bulbScale,.85);
    const posterStart=posterIdentityTransform(viewport,slot,introFrame(0));
    close(posterFilamentOrigin(posterStart).x,viewport.width/2);
    close(posterStart.bulbScale*posterStart.scale*300,viewport.height*(viewport.width<=600?1:1.1));
    // At docking the persistent bulb matches the layered wordmark's nested SVG exactly.
    close(posterFilamentOrigin(posterEnd).x,posterEnd.x+(236-35+100*.85)*posterEnd.scale);
    close(posterFilamentOrigin(posterEnd).y,posterEnd.y+(168-90+125*.85)*posterEnd.scale);
    for (const point of [[viewport.width/2,viewport.height*.46],[-20,50],[viewport.width,viewport.height]]) {
      const hole=revealGeometry(viewport.width,viewport.height,...point,1);
      for (const corner of [[0,0],[viewport.width,0],[0,viewport.height],[viewport.width,viewport.height]]) assert.ok(Math.hypot(corner[0]-hole.x,corner[1]-hole.y)<hole.radius);
      assert.equal(revealGeometry(viewport.width,viewport.height,...point,0).radius,0);
      assert.equal(revealContrast(viewport.width/2,viewport.height/2,hole),1);
    }
    for (const scroll of [-100,0,200,2000,99999]) assert.ok(Math.abs(sectionParallax(1000,800,scroll,viewport.height))<=viewport.height*.04);
  }
  const appSource=fs.readFileSync('src/App.tsx','utf8');
  const source=ts.createSourceFile('App.tsx',appSource,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  const scrollCalls=[];
  function visit(node) {
    if(ts.isCallExpression(node) && /^(scrollTo|scrollBy)$/.test(node.expression.getText(source))) {
      let parent=node;
      while(parent && !(ts.isBinaryExpression(parent) && parent.left.getText(source)==='replayAction.current')) parent=parent.parent;
      scrollCalls.push(node); assert.ok(parent,'Only explicit replay may change scroll position');
    }
    ts.forEachChild(node,visit);
  }
  visit(source); assert.equal(scrollCalls.length,1);
  assert.ok(!/preventDefault|style\.(minHeight|height)|openingRunway|runwayRelease|JourneyController/.test(appSource));
  const css=fs.readFileSync('src/styles.css','utf8');
  assert.ok(!css.includes('--journey-span'), 'No leftover opening scroll runway');
  assert.ok(css.includes('.journey{position:relative;height:auto'));
  assert.ok(!/journey-measure|overflow-anchor:none/.test(css));
  const {default: App} = await import('./.verification-App.mjs');
  const html = renderToStaticMarkup(React.createElement(App));
  const pageHtml = renderToStaticMarkup(React.createElement(App,{pageView:true}));
  assert.equal(pageHtml,html,'Review mode renders the same composition without extra controls');
  assert.ok(appSource.includes('pageView || initialOffset > 8'), 'Review mode bypasses the entrance');
  assert.ok(fs.readFileSync('src/main.tsx','utf8').includes("params.get('view') === 'page'"));
  assert.equal(IDENTITY.width,552); assert.equal(IDENTITY.height,300);
  assert.equal(IDENTITY.yX,22); assert.equal(IDENTITY.cX,344);
  assert.ok(!css.includes('.identity-letter:before'),'No yellow letter echoes');
  assert.ok(!/margin-top:-[0-9]+svh/.test(css),'No coloured sheet overlaps');
  assert.ok(css.includes('--columns:12') && css.includes('--columns:6') && css.includes('--columns:4'));
  assert.ok(css.includes('@media(max-width:899px)'),'Workspace band stacks below 900px');
  fs.writeFileSync(prefix+'LayeredWordmark.mjs', "import React from 'react';\n"+bundle('src/LayeredWordmark.tsx'));
  fs.writeFileSync(prefix+'possibility-wheel.mjs',bundle('src/possibility-wheel.ts'));
  fs.writeFileSync(prefix+'PossibilityContent.mjs',"import React from 'react';\n"+bundle('src/PossibilityContent.tsx', [["from './possibility-wheel'","from './.verification-possibility-wheel.mjs'"]]));
  fs.writeFileSync(prefix+'PosterStudy.mjs', "import React from 'react';\n"+bundle('src/PosterStudy.tsx', [["from './LayeredWordmark'", "from './.verification-LayeredWordmark.mjs'"], ["from './Bulb'", "from './.verification-Bulb.mjs'"], ["from './scroll'", "from './.verification-scroll.mjs'"], ["from './possibility-wheel'", "from './.verification-possibility-wheel.mjs'"], ["from './PossibilityContent'", "from './.verification-PossibilityContent.mjs'"], ["import './styles.css';", ''], ["import './poster.css';", ''], ["import './possibility-study.css';", ''], ["import './integrated-opening.css';", '']]));
  const {default:PosterStudy}=await import('./.verification-PosterStudy.mjs');
  const posterHtml=renderToStaticMarkup(React.createElement(PosterStudy));
  assert.equal((posterHtml.match(/<h1/g)||[]).length,1);
  assert.equal(posterHtml.match(/<h1[^>]*>(.*?)<\/h1>/)[1].replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim(),'What happens when we bring our ideas together?');
  assert.equal((posterHtml.match(/<details /g)||[]).length,2,'Only participant and judge disclosures remain');
  assert.equal((posterHtml.match(/Access coming soon/g)||[]).length,2);
  const posterIds=[...posterHtml.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(posterIds).size,posterIds.length);
  for(const match of posterHtml.matchAll(/href="#([^"]+)"/g)) assert.ok(posterIds.includes(match[1]));
  const posterSource=fs.readFileSync('src/PosterStudy.tsx','utf8');
  assert.ok(!/preventDefault|scrollBy/.test(posterSource));
  const posterTree=ts.createSourceFile('PosterStudy.tsx',posterSource,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  let posterScrollCalls=0;
  function inspectPoster(node){
    if(ts.isCallExpression(node)&&node.expression.getText(posterTree)==='scrollTo'){
      let parent=node;
      while(parent && !(ts.isBinaryExpression(parent)&&parent.left.getText(posterTree)==='posterReplay.current'))parent=parent.parent;
      assert.ok(parent,'Only explicit poster replay may change scroll position');posterScrollCalls++;
    }
    ts.forEachChild(node,inspectPoster);
  }
  inspectPoster(posterTree);assert.equal(posterScrollCalls,1);
  assert.equal((posterHtml.match(/class="drawn-bulb"/g)||[]).length,1,'One persistent bulb through the poster entrance');
  assert.ok(posterHtml.includes('poster-replay'));
  assert.ok(!posterHtml.includes('poster-gold-sweep'));
  assert.ok(posterHtml.includes('poster-opening-stage')&&posterHtml.includes('poster-wheel'));
  assert.ok(!posterHtml.includes('What will you make of them?'));
  assert.ok(posterHtml.includes('href="#poster-submissions"') && posterHtml.includes('href="#poster-gallery"'));
  assert.equal((posterHtml.match(/class="poster-project poster-project-/g)||[]).length,4,'Four equally weighted projects');
  assert.ok(!/Project placeholder|Gallery layout preview|poster-project-ghost|AI tools\./.test(posterHtml));
  for(const text of ['Education','Health','Environment','Energy','Arrive &amp; connect','Discover','Build','Pitch','Build for something bigger.','FloodGuard AI','GeoGuardian','Anchor','TreeBuddy'])assert.ok(posterHtml.replace(/<[^>]*>/g,'').includes(text));
  const external=[...posterHtml.matchAll(/href="(https:[^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(external).size,6,'Six supplied project destinations');
  assert.ok(!/240.*810|Hyatt|WHATSAPP|WAIVER|December 5|94%|2.7B/.test(posterHtml),'Private logistics and unverified project claims stay out');
  for(const image of ['floodguard','geoguardian','anchor','treebuddy'])assert.ok(fs.statSync(`public/projects/${image}-focused.jpg`).size>1000);
  assert.ok(!posterHtml.includes('Time to learn, work on a project'),'Remove redundant program filler');
  assert.equal((posterHtml.match(/class="poster-day-scene poster-day-scene-/g)||[]).length,4,'Four days retain visible descriptions');
  assert.ok(posterHtml.indexOf('poster-judge-access')>posterHtml.indexOf('<footer'),'Judging remains in the footer');
  assert.ok(!/poster-cta|poster-date|Go to the event hub/.test(posterHtml),'Hero remains a question without duplicate links or metadata');
  assert.ok(posterSource.includes('new IntroPlayback') && posterSource.includes('pageView||scrollY>8||hasDestination||media.matches'));

  const motion=await import('./.verification-scroll.mjs');
  assert.equal(motion.handoffProgress(850,0,1000),0);
  assert.equal(motion.handoffProgress(850,600,1000),1);
  assert.equal(motion.handoffProgress(380,0,844),0,'Short heroes start unadvanced');
  assert.equal(motion.handoffProgress(380,296,844),1);
  const forward=[0,100,200,300,400,500,600].map(y=>motion.handoffProgress(850,y,1000));
  assert.ok(forward.every((value,index)=>index===0||value>=forward[index-1]));
  assert.deepEqual([600,500,400,300,200,100,0].map(y=>motion.handoffProgress(850,y,1000)).reverse(),forward);
  assert.deepEqual(motion.pageHandoffs({about:1000,days:2000,gallery:4000},0,800,true),{about:1,days:1,gallery:1});
  assert.deepEqual(motion.surfaceMotion(0,0,1000),{y:120,scale:1,radius:12});
  assert.deepEqual(motion.surfaceMotion(1,0,1000),{y:0,scale:1,radius:0});
  assert.deepEqual(motion.surfaceMotion(1,1,1000),{y:-120,scale:.92,radius:12});
  assert.deepEqual(motion.surfaceMotion(0,1,1000,true),{y:0,scale:1,radius:0});
  const banner={left:30,top:200,width:600,height:160},viewport={width:1200,height:800};
  assert.equal(motion.goldSweep(0,banner,viewport).active,false);
  const covered=motion.goldSweep(.4,banner,viewport);
  assert.ok(covered.x<=0&&covered.y<=0&&covered.width>=1200&&covered.height>=800);
  assert.equal(covered.rotation,0);
  assert.equal(motion.goldSweep(1,banner,viewport).active,false);
  assert.ok(motion.goldSweep(1,banner,viewport).y+covered.height<=0);
  assert.deepEqual(motion.galleryMotion(0,1000),{left:120,right:160});
  assert.deepEqual(motion.galleryMotion(1,1000),{left:0,right:0});
  assert.deepEqual(motion.galleryMotion(.4,1000,true),{left:0,right:0});
  assert.equal((posterHtml.match(/poster-void-project\b/g)||[]).length,4,'Four authentic project planes');
  assert.ok(!posterHtml.includes('poster-gallery-portal'),'The typographic interstitial is removed');
  assert.equal((posterHtml.match(/class="poster-day-expand"/g)||[]).length,0);
  assert.ok(!/poster-day-scene-04 \.poster-day-surface/.test(fs.readFileSync('src/poster.css','utf8')),'Pitch shares the standard day-panel dimensions');
  assert.ok(posterSource.indexOf('poster-gallery-frame')<posterSource.indexOf('</div></div></div>\n      </section>\n    </main>'),'Gallery remains inside the shared sticky stack');
  assert.ok(!/poster-program-intro|Team submissions|YIC brings Ismaili|Four days\./.test(posterHtml),'The wheel flows directly into the day panels');
  assert.ok(posterHtml.indexOf('id="poster-submissions"')>posterHtml.indexOf('<footer'),'Participant access remains a footer utility');
  assert.equal((posterHtml.match(/class="poster-project-primary"/g)||[]).length,4);
  assert.equal((posterHtml.match(/class="poster-project-presentation"/g)||[]).length,2);
  assert.equal(external.length,6,'No duplicate prototype links');
  assert.equal((posterHtml.match(/<footer /g)||[]).length,1,'One unified footer');
  assert.ok(posterHtml.indexOf('<footer ')>posterHtml.indexOf('poster-void-stage')&&posterHtml.indexOf('<footer ')<posterHtml.indexOf('</main>'),'The closing signature belongs to the gallery');
  assert.ok(!posterHtml.includes('poster-footer-top'),'No separate closing band');
  assert.ok(posterHtml.includes('poster-footer-copy'),'Closing and access utilities are grouped together');
  assert.ok(!/Where could you start|Access to services|Community support/.test(posterHtml));
  assert.ok(!/project-reveal|clip-path|:has\(/.test(fs.readFileSync('src/poster.css','utf8').replace(/clip-path:inset\((8|12)% 0 4%\)/g,'')),'No staggered masks or focus-driven layout switching');
  assert.ok(!/style\.(minHeight|height)|preventDefault/.test(posterSource.replace(/sweep\.style\.height[^;]+;/g,'')),'Only the fixed decorative sheet can change height');
  assert.ok(fs.existsSync('public/fonts/Bricolage-OFL.txt'));
  const {morphBulb} = await import('./.verification-Bulb.mjs');
  const parts = [...html.matchAll(/<path[^>]*d="([^"]+)"[^>]*data-morph-to="([^"]+)"/g)].map(match => ({
    value: match[1], start: match[1], dataset: {morphTo: match[2]},
    getAttribute() { return this.start; }, setAttribute(key, value) { this.value = value; },
  }));
  assert.equal(parts.length,3);
  const svg = {style: {setProperty(){}}, querySelectorAll() {return parts;}};
  for (const part of parts) assert.equal(part.start.match(/-?\d*\.?\d+/g).length,part.dataset.morphTo.match(/-?\d*\.?\d+/g).length);
  morphBulb(svg, .5);
  for (const part of parts) assert.ok(!/NaN|undefined/.test(part.value));
  morphBulb(svg, 1);
  for (const part of parts) assert.equal(part.value,part.dataset.morphTo);
  morphBulb(svg, 0);
  for (const part of parts) assert.equal(part.value,part.start);
  assert.equal((html.match(/class="drawn-bulb"/g)||[]).length,1,'One persistent bulb');
  assert.ok(html.includes('identity-slot') && html.includes('moving-identity'));
  assert.ok(!/switch-button|light-toggle|Sound on|Sound off|scene-kicker|scroll-cue|scene-footer/.test(html));
  const {default: FrameStudy} = await import('./.verification-FrameStudy.mjs');
  for (const lit of [false,true]) {
    const review = renderToStaticMarkup(React.createElement(FrameStudy,{lit}));
    assert.ok(review.includes(`data-frame="${lit?'lit':'dark'}"`));
    assert.ok(review.includes(`--light:${lit?1:0}`));
    assert.equal((review.match(/class="drawn-bulb"/g)||[]).length,1);
    assert.ok(!/scene-kicker|scroll-cue|scene-footer|<button/.test(review));
  }
  assert.equal((html.match(/<h1(?:\s[^>]*)?>/g)||[]).length,1);
  const question=html.match(/<h1[^>]*>(.*?)<\/h1>/)[1].replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
  assert.equal(question,'What happens when we put our ideas together?');
  assert.ok(!html.includes('question-indent') && !html.includes('question-finale'), 'One cohesive question block');
  const practical='Spend four days in the Bay Area with other Ismaili high school students. Get to know each other, learn to use AI tools, and work on a project you’ll present together.';
  assert.ok(html.includes('class="hub-description">'+practical));
  assert.ok(!html.includes('hero-description'));
  assert.equal((html.match(/<details /g)||[]).length,3);
  assert.equal((html.match(/Access coming soon/g)||[]).length,3);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(new Set(ids).size,ids.length,'No duplicate element IDs');
  for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(match[1]),`Missing anchor ${match[1]}`);
  for (const match of html.matchAll(/aria-labelledby="([^"]+)"/g)) assert.ok(ids.includes(match[1]),`Missing accessible heading ${match[1]}`);
  for (const text of ['Team submissions','Judge workspace','Project gallery','Arrive &amp; connect','Learn &amp; explore','Build &amp; test','Share &amp; celebrate']) assert.ok(html.includes(text));
  assert.ok(!/registration|\$\d|early.bird|deadline/i.test(html));
  console.log('Passed: unchanged 3550ms entrance, dismissal/replay/reduced motion, 552×300 identity and smaller bulb geometry, corrected filament origin, mask coverage, poster landing/replay, review mode, one question heading, disclosures, anchors and content.');
} finally {
  for (const file of fs.readdirSync('.').filter(f=>f.startsWith('.verification-'))) fs.unlinkSync(file);
}
