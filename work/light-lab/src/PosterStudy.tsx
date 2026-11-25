import { useEffect, useRef } from 'react';
import LayeredWordmark from './LayeredWordmark';
import Bulb, { morphBulb } from './Bulb';
import { IntroPlayback, POSTER_IDENTITY, posterIdentityTransform, posterFilamentOrigin, revealGeometry, revealContrast, surfaceMotion } from './scroll';
import './styles.css';
import './poster.css';
import './possibility-study.css';
import './integrated-opening.css';
import PossibilityContent from './PossibilityContent';
import { voidGalleryFrame, voidProjectPose, wheelCycleDelta, wheelDayFrame, heroWheelFrame, measurePossibilityLabels, drawPossibilityLabels } from './possibility-wheel';

const days = [
  { date:'DEC 20',day:'01',title:['Arrive','& connect'],text:'Meet your cohort and advisors, get to know your team, and begin with a workshop on AI ethics.' },
  { date:'DEC 21',day:'02',title:['Discover'],text:'Explore root causes, AI tools and ethical design through hands-on workshops. Choose a community challenge and start building with your team.' },
  { date:'DEC 22',day:'03',title:['Build'],text:'Prototype, test and refine your idea with support from advisors and mentors. Practice your pitch.' },
  { date:'DEC 23',day:'04',title:['Pitch'],text:'Present your idea to leaders from technology, nonprofit and social-impact organizations, then celebrate what everyone made.' },
];
type Project={id:string;title:string;description:string;image:string;alt:string;prototypeUrl?:string;presentationUrl?:string};
const projects:Project[]=[
  {id:'floodguard',title:'FloodGuard AI',description:'A prototype exploring early flood warnings for mountain communities.',image:'floodguard.jpg',alt:'FloodGuard AI prototype showing its flood risk map and rainfall, elevation and glacial-activity indicators.',prototypeUrl:'https://akdnxipn2026.lovable.app/'},
  {id:'geoguardian',title:'GeoGuardian',description:'A field-monitoring prototype exploring land stability and farming support.',image:'geoguardian.jpg',alt:'GeoGuardian prototype dashboard with field movement, weather and rainfall panels.',prototypeUrl:'https://geoguardian.lovable.app/',presentationUrl:'https://drive.google.com/file/d/1BKdndroCbkrvXTas_XrAOjVRMaZZ4Opr/view'},
  {id:'anchor',title:'Anchor',description:'A concept for coordinating emergency communication without internet or cellular service.',image:'anchor-focused.jpg',alt:'Anchor presentation cover introducing its emergency response concept.',presentationUrl:'https://docs.google.com/presentation/d/1bvOnZfShdCHGBj0cxY-kTcf91SESPKQ2bRYmFuslzTU/edit'},
  {id:'treebuddy',title:'TreeBuddy',description:'A plant-care game that helps children learn through daily care and small lessons.',image:'treebuddy.jpg',alt:'TreeBuddy prototype showing Sunny the plant companion, growth progress and care controls.',prototypeUrl:'https://sprout-care-crew.lovable.app/',presentationUrl:'https://gamma.app/docs/TreeBuddy--ckd1swie614dz1w?mode=doc'},
];
const Arrow = () => <span aria-hidden="true">↗</span>;

export default function PosterStudy({ pageView = false }: { pageView?: boolean }) {
  const root=useRef<HTMLDivElement>(null), hero=useRef<HTMLElement>(null);
  const home=useRef<HTMLAnchorElement>(null), moving=useRef<HTMLDivElement>(null), cover=useRef<SVGSVGElement>(null), headline=useRef<HTMLDivElement>(null);
  const posterReplay=useRef<()=>void>(()=>{}),cycleProject=useRef<(direction:number)=>void>(()=>{});
  useEffect(()=>{
    const element=root.current!, stage=hero.current!, slot=home.current!, identity=moving.current!, veil=cover.current!;
    const bulb=identity.querySelector<SVGSVGElement>('.drawn-bulb')!, aperture=veil.querySelector<SVGCircleElement>('circle')!;
    const media=matchMedia('(prefers-reduced-motion: reduce)'),finePointer=matchMedia('(hover: hover) and (pointer: fine)');
    const publicNav=element.querySelector<HTMLElement>('.poster-nav-public')!;
    const about=element.querySelector<HTMLElement>('#poster-about')!,dayGrid=element.querySelector<HTMLElement>('#poster-days')!,gallery=element.querySelector<HTMLElement>('#poster-gallery')!;
    const scenes=Array.from(dayGrid.querySelectorAll<HTMLElement>('.poster-day-scene'));
    const openingStage=element.querySelector<HTMLElement>('.poster-opening-stage')!,heroPane=element.querySelector<HTMLElement>('.poster-hero')!,wheelPane=element.querySelector<HTMLElement>('.poster-wheel')!;
    const firstDaySurface=scenes[0].querySelector<HTMLElement>('.poster-day-surface')!,wheelHeading=wheelPane.querySelector<HTMLElement>('.possibility-heading')!;
    const wheelLabels=Array.from(wheelPane.querySelectorAll<HTMLElement>('.possibility-theme'));
    const voidStage=gallery.querySelector<HTMLElement>('.poster-void-stage')!,voidWorld=gallery.querySelector<HTMLElement>('.poster-void-world')!,pitchSurface=scenes[3].querySelector<HTMLElement>('.poster-day-surface')!;
    const projectPlanes=Array.from(gallery.querySelectorAll<HTMLElement>('.poster-void-project'));
    const closing=gallery.querySelector<HTMLElement>('.poster-footer')!;
    const voidControls=gallery.querySelector<HTMLElement>('.poster-void-controls')!,voidStatus=gallery.querySelector<HTMLElement>('[data-void-status]')!;
    let voidPointer={x:0,y:0},focusProject:number|null=null;
    let cycleOffset=0,cycleStart=0,cycleTarget=0,cycleStartedAt=0,cycleRunning=false,lastBaseCursor=0,lastRenderedCursor=0;
    const resetCycle=()=>{cycleOffset=cycleStart=cycleTarget=0;cycleRunning=false;focusProject=null;};
    const panes=Array.from(element.querySelectorAll<HTMLElement>('[data-motion-surface]:not([data-motion-surface="hero"])'));
    let bounds={about:0,days:0,gallery:0,opening:0},sceneHeight=1,pointer={x:0,y:0};
    let closingHeight=0;
    let viewport={width:1,height:1},destination={left:0,top:0,width:82,height:44};
    const hasDestination=!!location.hash&&!['#poster-top','#top'].includes(location.hash);
    let baseline=scrollY,intro=new IntroPlayback(performance.now(),pageView||scrollY>8||hasDestination||media.matches);
    let frame=0,disposed=false,dirty=true;
    const paneFor=(node:Element|null):HTMLElement|null=>node?.id==='poster-about'?wheelPane:node?.closest<HTMLElement>('[data-motion-surface]')||node?.closest('.poster-frame')?.querySelector<HTMLElement>('[data-motion-surface]')||null;
    const hashPane=()=>{try{return paneFor(document.getElementById(decodeURIComponent(location.hash.slice(1))));}catch{return null;}};
    let anchorPane=hasDestination?hashPane():null;
    let focusedPane:HTMLElement|null=null,frozenMotion:ReturnType<typeof surfaceMotion>|null=null;
    const lastMotion=new Map<HTMLElement,ReturnType<typeof surfaceMotion>>();
    const docTop=(node:HTMLElement)=>node.getBoundingClientRect().top+scrollY;
    const draw=(now=performance.now())=>{
      frame=0;if(disposed)return;
      if(dirty){
        viewport={width:document.documentElement.clientWidth,height:innerHeight};
        const rect=slot.getBoundingClientRect();destination={left:rect.left,top:rect.top,width:rect.width,height:rect.height};
        sceneHeight=openingStage.offsetHeight;
        closingHeight=closing.offsetHeight;
        voidStage.style.setProperty('--closing-height',`${closingHeight}px`);
        element.style.setProperty('--pitch-height',`${scenes[3].offsetHeight}px`);
        bounds={about:docTop(about),days:docTop(dayGrid),gallery:docTop(gallery),opening:docTop(stage)-(viewport.width<=700?72:84)};
        measurePossibilityLabels(wheelLabels,viewport.width,sceneHeight);
        for(const scene of scenes)scene.dataset.stackFit=String(scene.offsetHeight<=viewport.height-(viewport.width<=700?72:84));
        dirty=false;
      }
      const state=intro.sample(now,media.matches),transform=posterIdentityTransform(viewport,destination,state);
      identity.style.transform=`translate3d(${transform.x}px,${transform.y}px,0) scale(${transform.scale})`;
      identity.style.setProperty('--poster-bulb-scale',String(transform.bulbScale));morphBulb(bulb,state.morph);
      for(const [property,value] of Object.entries({body:state.body,'outline-trace':state.outline,filament:state.filament,point:state.point,light:state.illumination,assembly:state.assembly,dock:state.dock,headline:state.dock}))element.style.setProperty(`--${property}`,String(value));
      const origin=posterFilamentOrigin(transform),hole=revealGeometry(viewport.width,viewport.height,origin.x,origin.y,state.reveal);
      veil.setAttribute('viewBox',`0 0 ${viewport.width} ${viewport.height}`);aperture.setAttribute('cx',String(hole.x));aperture.setAttribute('cy',String(hole.y));aperture.setAttribute('r',String(hole.radius));
      veil.style.visibility=state.reveal>=1||media.matches?'hidden':'visible';
      element.style.setProperty('--poster-home-light',String(media.matches?1:revealContrast(destination.left,destination.top+destination.height/2,hole)));
      element.style.setProperty('--poster-hub-light',String(media.matches?1:revealContrast(viewport.width-65,destination.top+destination.height/2,hole)));
      element.dataset.posterReady='true';element.dataset.intro=state.running?'playing':'complete';
      if(headline.current)headline.current.inert=state.dock<.05;publicNav.inert=state.dock<.05;
      for(const pane of panes){
        let motion=surfaceMotion(1,0,viewport.height,media.matches||pane===anchorPane);
        if(pane===focusedPane&&frozenMotion&&!media.matches)motion=frozenMotion;
        pane.style.transform=`translate3d(0,${motion.y}px,0) scale(${motion.scale})`;
        pane.style.borderRadius=`${motion.radius}px`;lastMotion.set(pane,motion);
      }
      const distance=anchorPane===wheelPane?Math.max(scrollY-bounds.opening,viewport.height*.85):scrollY-bounds.opening;
      const opening=heroWheelFrame(distance,viewport.height,sceneHeight,media.matches,viewport.width<=700,viewport.width);
      heroPane.style.transform=`translate3d(${opening.heroX}px,${opening.heroY}px,0) rotate(${opening.heroRotation}deg) scale(${opening.heroScale})`;
      const departure=wheelDayFrame(bounds.days-scrollY,viewport.height,viewport.width<=700?72:84,opening.wheelProgress,media.matches,anchorPane?.dataset.motionSurface==='days');
      wheelPane.style.transform=`translate3d(${opening.wheelX}px,${opening.wheelY+departure.lift}px,0) rotate(${opening.wheelRotation}deg)`;
      wheelHeading.style.translate=`0 ${departure.headingOffset}px`;
      firstDaySurface.style.setProperty('--day-curve',`${departure.curve}px`);
      wheelPane.style.clipPath=media.matches||opening.handoff>=1?'none':`circle(${opening.revealRadius}px at ${opening.revealX}px ${opening.revealY}px)`;
      heroPane.style.visibility=opening.handoff>=1&&!media.matches?'hidden':'visible';
      drawPossibilityLabels(wheelLabels,opening.wheelProgress,viewport.width,sceneHeight,media.matches,opening.wheelLead+departure.carry);
      const galleryDistance=scrollY-bounds.gallery+(viewport.width<=700?72:84);
      const galleryFrame=voidGalleryFrame(galleryDistance,viewport.width,viewport.height,media.matches,anchorPane?.dataset.motionSurface==='gallery',focusProject);
      if(cycleRunning){
        const progress=Math.min(1,(now-cycleStartedAt)/320),ease=1-Math.pow(1-progress,3);
        cycleOffset=cycleStart+(cycleTarget-cycleStart)*ease;
        if(progress>=1){cycleRunning=false;const index=((Math.round(galleryFrame.nativeCursor+cycleOffset)%4)+4)%4;voidStatus.textContent=projects[index].title;}
      }
      lastBaseCursor=galleryFrame.nativeCursor;lastRenderedCursor=focusProject??galleryFrame.nativeCursor+cycleOffset;
      voidControls.hidden=media.matches||galleryFrame.entry<1;
      const pitch=galleryFrame.pitch;
      pitchSurface.style.transform=`perspective(1200px) translate3d(0,${pitch.y}px,${pitch.z}px) rotateX(${pitch.rx}deg) rotateZ(${pitch.rz}deg) scale(${pitch.scale})`;
      pitchSurface.style.visibility=pitch.hidden?'hidden':'visible';
      voidWorld.style.transform=media.matches||focusProject!==null?'none':`rotateX(${-voidPointer.y*2}deg) rotateY(${voidPointer.x*3}deg)`;
      projectPlanes.forEach((project,index)=>{
        const pose=voidProjectPose(index,lastRenderedCursor,galleryFrame.entry,viewport.width,viewport.height-closingHeight);
        if(media.matches){project.removeAttribute('style');project.inert=false;return;}
        project.style.width=`${Math.min(galleryFrame.cardWidth,Math.max(120,viewport.height-(viewport.width<=700?72:84)-closingHeight)*.9)}px`;
        project.style.setProperty('--void-scale',String(pose.scale));
        project.style.transform=`translate3d(${pose.x}px,${pose.y}px,${pose.z}px) translate(-50%,-50%) rotateY(${pose.ry}deg) rotateZ(${pose.rz}deg) scale(${pose.scale})`;
        project.style.opacity=String(pose.opacity);
        project.inert=galleryFrame.entry<.92||pose.opacity<.1;
      });
      element.style.setProperty('--pointer-x',`${media.matches?0:pointer.x}px`);element.style.setProperty('--pointer-y',`${media.matches?0:pointer.y}px`);
      if(state.running||cycleRunning)schedule();
    };
    const schedule=()=>{if(!frame&&!disposed)frame=requestAnimationFrame(draw);};
    cycleProject.current=(direction:number)=>{
      const target=cycleRunning?Math.round(lastBaseCursor+cycleTarget):Math.round(lastRenderedCursor);
      cycleStart=lastRenderedCursor-lastBaseCursor;cycleOffset=cycleStart;
      cycleTarget=target+direction-lastBaseCursor;focusProject=null;
      cycleStartedAt=performance.now();cycleRunning=true;schedule();
    };
    const measure=()=>{dirty=true;schedule();};
    const dismiss=()=>{intro.dismiss(performance.now());schedule();};
    const physicalInput=()=>{anchorPane=null;dismiss();};
    const scrolled=()=>{if(Math.abs(scrollY-baseline)>2)intro.dismiss(performance.now());schedule();};
    const key=(event:KeyboardEvent)=>{if(['Escape','Tab','Enter',' ','ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(event.key)){if(event.key!=='Tab'&&event.key!=='Enter')anchorPane=null;dismiss();}};
    const anchor=()=>{anchorPane=hashPane();if(anchorPane?.dataset.motionSurface==='gallery')resetCycle();if(focusedPane===anchorPane)frozenMotion=surfaceMotion(1,0,viewport.height,true);dismiss();measure();};
    const linkClick=(event:MouseEvent)=>{const link=(event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');if(link){try{anchorPane=paneFor(document.getElementById(decodeURIComponent(link.hash.slice(1))));}catch{anchorPane=null;}if(anchorPane?.dataset.motionSurface==='gallery')resetCycle();dismiss();schedule();}};
    const focusIn=()=>{const active=document.activeElement;const plane=active?.closest<HTMLElement>('.poster-void-project');focusProject=plane?Number(plane.dataset.projectIndex):null;const next=active?.matches('a,button,summary,input,select,textarea,[contenteditable=true]')?paneFor(active):null;if(next!==focusedPane){focusedPane=next;frozenMotion=next?(next===anchorPane?surfaceMotion(1,0,viewport.height,true):lastMotion.get(next)||null):null;}schedule();};
    const focusOut=()=>{queueMicrotask(()=>{if(!disposed)focusIn();});};
    const visible=()=>{if(!document.hidden)measure();};
    const pointerMove=(event:PointerEvent)=>{if(!finePointer.matches||media.matches)return;const rect=stage.getBoundingClientRect();pointer={x:(Math.min(1,Math.max(0,event.clientX/viewport.width))-.5)*8,y:(Math.min(1,Math.max(0,(event.clientY-rect.top)/rect.height))-.5)*8};schedule();};
    const pointerLeave=()=>{pointer={x:0,y:0};schedule();};
    const voidMove=(event:PointerEvent)=>{if(!finePointer.matches||media.matches)return;const rect=voidStage.getBoundingClientRect();voidPointer={x:(event.clientX/viewport.width-.5)*2,y:((event.clientY-rect.top)/sceneHeight-.5)*2};schedule();};
    const voidLeave=()=>{voidPointer={x:0,y:0};schedule();};
    const voidWheel=(event:WheelEvent)=>{
      if(media.matches)return;
      const unit=event.deltaMode===1?16:event.deltaMode===2?viewport.height:1;
      const atBottom=scrollY+viewport.height>=document.documentElement.scrollHeight-3;
      const delta=wheelCycleDelta(event.deltaX*unit,event.deltaY*unit,viewport.height,atBottom);
      if(!delta)return;
      // Wheel input follows every pixel, including momentum; arrows alone use a timed step.
      cycleRunning=false;focusProject=null;
      cycleOffset=lastRenderedCursor-lastBaseCursor+delta;
      lastRenderedCursor=lastBaseCursor+cycleOffset;
      schedule();
    };
    const voidKeys=(event:KeyboardEvent)=>{
      if(event.altKey||event.metaKey||event.ctrlKey||!['ArrowLeft','ArrowRight'].includes(event.key))return;
      const direction=event.key==='ArrowRight'?1:-1;
      if(focusProject!==null){const index=(focusProject+direction+4)%4;resetCycle();projectPlanes[index].querySelector<HTMLAnchorElement>('a')!.focus({preventScroll:true});schedule();}
      else cycleProject.current(direction);
    };
    const resize=new ResizeObserver(measure);for(const node of [stage,openingStage,slot,about,dayGrid,gallery,closing,...scenes])resize.observe(node);
    addEventListener('scroll',scrolled,{passive:true});addEventListener('wheel',physicalInput,{passive:true});addEventListener('touchstart',physicalInput,{passive:true});
    element.addEventListener('toggle',measure,true);element.addEventListener('load',measure,true);element.addEventListener('click',linkClick);element.addEventListener('focusin',focusIn);element.addEventListener('focusout',focusOut);
    stage.addEventListener('pointermove',pointerMove);stage.addEventListener('pointerleave',pointerLeave);
    voidStage.addEventListener('pointermove',voidMove);voidStage.addEventListener('pointerleave',voidLeave);
    voidStage.addEventListener('wheel',voidWheel,{passive:true});voidStage.addEventListener('keydown',voidKeys);
    addEventListener('keydown',key);addEventListener('resize',measure);addEventListener('hashchange',anchor);addEventListener('pageshow',anchor);document.addEventListener('visibilitychange',visible);media.addEventListener('change',measure);
    void document.fonts.ready.then(()=>{if(!disposed)measure();});
    posterReplay.current=()=>{
      intro=new IntroPlayback(performance.now());baseline=0;anchorPane=null;focusedPane=null;frozenMotion=null;resetCycle();voidPointer={x:0,y:0};
      if(location.hash)history.replaceState(history.state,'',location.pathname+location.search);
      scrollTo({top:0,behavior:'instant'});slot.focus({preventScroll:true});measure();
    };
    draw();
    return()=>{
      disposed=true;cancelAnimationFrame(frame);resize.disconnect();posterReplay.current=()=>{};cycleProject.current=()=>{};
      removeEventListener('scroll',scrolled);removeEventListener('wheel',physicalInput);removeEventListener('touchstart',physicalInput);removeEventListener('keydown',key);
      element.removeEventListener('toggle',measure,true);element.removeEventListener('load',measure,true);element.removeEventListener('click',linkClick);element.removeEventListener('focusin',focusIn);element.removeEventListener('focusout',focusOut);
      stage.removeEventListener('pointermove',pointerMove);stage.removeEventListener('pointerleave',pointerLeave);
      voidStage.removeEventListener('pointermove',voidMove);voidStage.removeEventListener('pointerleave',voidLeave);
      voidStage.removeEventListener('wheel',voidWheel);voidStage.removeEventListener('keydown',voidKeys);
      removeEventListener('resize',measure);removeEventListener('hashchange',anchor);removeEventListener('pageshow',anchor);document.removeEventListener('visibilitychange',visible);media.removeEventListener('change',measure);
    };
  },[pageView]);
  return <div className="experience poster-study" ref={root}>
    <a href="#poster-about" className="poster-skip">Skip to content</a>
    <header className="poster-nav"><a href="#poster-top" ref={home} aria-label="YIC home"><span className="sr-only">Youth Innovation Challenge</span></a><span className="poster-arrival-name">Youth Innovation Challenge</span><nav className="poster-nav-links" aria-label="Main navigation"><div className="poster-nav-public"><a className="poster-about-link" href="#poster-about">About YIC</a><a href="#poster-gallery">Projects</a></div><a className="poster-participant-link" href="#poster-submissions">Participant access <Arrow/></a></nav></header>
    <svg className="poster-entrance-cover" ref={cover} aria-hidden="true" preserveAspectRatio="none"><defs><mask id="poster-entrance-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><rect width="100%" height="100%" fill="white"/><circle cx="0" cy="0" r="0" fill="black"/></mask></defs><rect width="100%" height="100%" fill="#181818" mask="url(#poster-entrance-mask)"/></svg>
    <div className="poster-moving-identity" ref={moving} style={{width:POSTER_IDENTITY.width,height:POSTER_IDENTITY.height}} aria-hidden="true"><div className="poster-moving-letters"><LayeredWordmark showBulb={false}/></div><div className="poster-moving-bulb" style={{left:POSTER_IDENTITY.bulbLeft,top:POSTER_IDENTITY.bulbTop}}><Bulb/></div></div>
    <main>
      <section className="poster-frame poster-opening" id="poster-top" ref={hero} aria-labelledby="poster-question"><div className="poster-wheel-anchor" id="poster-about" tabIndex={-1}/><div className="poster-opening-stage"><div className="poster-surface poster-hero" data-motion-surface="hero">
        <div className="poster-question-scene" ref={headline}>
        <h1 id="poster-question"><span className="poster-setup">What happens when</span>{' '}<span className="poster-setup">we bring our ideas</span>{' '}<span className="poster-together">together?</span></h1>
        </div>
        <svg className="poster-edge" viewBox="0 0 300 180" aria-hidden="true"><path d="M0 78L270 0L300 106L30 180Z" fill="#e7a735"/><path d="M0 78L155 34L130 120L30 180Z" fill="#f2c66b"/><path d="M130 120L155 34L169 110Z" fill="#bd7c19"/></svg>
      </div><section className="poster-wheel" aria-labelledby="poster-about-heading"><PossibilityContent headingId="poster-about-heading"/></section></div></section>
      <section className="poster-frame poster-experience" id="poster-program" aria-label="Program and projects">
        <div className="poster-days-frame" id="poster-days"><div className="poster-surface poster-days-surface" data-motion-surface="days"><div className="poster-day-grid">{days.map(day=><section className={`poster-day-scene poster-day-scene-${day.day}`} key={day.day} aria-labelledby={`day-${day.day}-title`}><div className="poster-day-surface" data-motion-surface={day.day==='04'?'pitch':undefined}>{day.day==='01'&&<svg className="poster-day-crest" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100Q50 -100 100 100Z"/></svg>}<span className="poster-day-graphic" aria-hidden="true">{day.day}</span><div className="poster-day"><time dateTime={`2026-12-${19+Number(day.day)}`}>DAY {Number(day.day)} / {day.date}</time><h2 id={`day-${day.day}-title`}>{day.title.map((line,index)=><span className={index?'poster-day-line-indent':undefined} key={line}>{index?' ':''}{line}</span>)}</h2><p>{day.text}</p></div></div></section>)}
      <section className="poster-frame poster-gallery-frame" id="poster-gallery" aria-labelledby="poster-gallery-heading"><div className="poster-void-stage" data-motion-surface="gallery">
        <h2 className="poster-void-heading" id="poster-gallery-heading">Made at YIC.</h2>
        <div className="poster-void-world" id="poster-projects">{projects.map((project,index)=><article className={`poster-project poster-project-${project.id} poster-void-project`} data-project-index={index} id={`project-${project.id}`} key={project.id}>
          <a className="poster-project-primary" href={project.prototypeUrl||project.presentationUrl} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} — open ${project.prototypeUrl?'prototype':'presentation'} (opens in a new tab)`}><div className="poster-project-preview"><div className="poster-project-art-image"><img src={`/projects/${project.image}`} alt={project.alt} width="1200" height="900" loading="lazy" decoding="async"/></div></div><h3>{project.title}</h3></a>
          {project.prototypeUrl&&project.presentationUrl&&<a className="poster-project-presentation" href={project.presentationUrl} target="_blank" rel="noopener noreferrer">Presentation<span className="sr-only"> (opens in a new tab)</span></a>}
        </article>)}</div>
        <div className="poster-void-controls"><button type="button" aria-label="Previous project" aria-controls="poster-projects" onClick={()=>cycleProject.current(-1)}>←</button><button type="button" aria-label="Next project" aria-controls="poster-projects" onClick={()=>cycleProject.current(1)}>→</button></div><span className="sr-only" aria-live="polite" data-void-status/>
        <footer className="poster-footer"><div className="poster-footer-copy"><p>See you in December.</p><div className="poster-footer-utilities"><details className="poster-judge-access" id="poster-submissions"><summary>Participant access <span aria-hidden="true">+</span></summary><p>Access coming soon</p></details><details className="poster-judge-access" id="poster-judges"><summary>Judge workspace <span aria-hidden="true">+</span></summary><p>Access coming soon</p></details><button className="poster-replay" onClick={()=>posterReplay.current()}>Start again <Arrow/></button></div></div><div className="partner-marks" aria-label="Partner organizations"><span className="partner-mark partner-akysb"><img src="./partner-marks.png" alt="Aga Khan Youth and Sports Board USA" width="1728" height="2304" loading="lazy"/></span><span className="partner-mark partner-civic"><img src="./partner-marks.png" alt="Ismaili CIVIC" width="1728" height="2304" loading="lazy"/></span></div></footer>
      </div></section>
        </div></div></div>
      </section>
    </main>

  </div>;
}
