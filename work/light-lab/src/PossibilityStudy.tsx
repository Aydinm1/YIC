import { useEffect, useRef } from 'react';
import LayeredWordmark from './LayeredWordmark';
import { measurePossibilityLabels, drawPossibilityLabels } from './possibility-wheel';
import PossibilityContent from './PossibilityContent';
import './possibility-study.css';

export default function PossibilityStudy() {
  const root=useRef<HTMLDivElement>(null),track=useRef<HTMLElement>(null);
  useEffect(()=>{
    const element=root.current!,runway=track.current!;
    const labels=Array.from(element.querySelectorAll<HTMLElement>('.possibility-theme'));
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0,disposed=false,dirty=true,bounds={top:0,travel:1,width:1,height:1};
    const draw=()=>{
      frame=0;if(disposed)return;
      if(dirty){bounds={top:runway.getBoundingClientRect().top+scrollY,travel:Math.max(1,runway.offsetHeight-innerHeight),width:document.documentElement.clientWidth,height:innerHeight};measurePossibilityLabels(labels,bounds.width,bounds.height);dirty=false;}
      const progress=Math.max(0,Math.min(1,(scrollY-bounds.top)/bounds.travel));
      element.style.setProperty('--wheel-progress',String(progress));
      drawPossibilityLabels(labels,progress,bounds.width,bounds.height,reduced.matches);
      element.dataset.ready='true';
    };
    const schedule=()=>{if(!frame&&!disposed)frame=requestAnimationFrame(draw);};
    const measure=()=>{dirty=true;schedule();};
    const observer=new ResizeObserver(measure);observer.observe(runway);
    addEventListener('scroll',schedule,{passive:true});addEventListener('resize',measure);addEventListener('pageshow',measure);
    reduced.addEventListener('change',measure);
    void document.fonts.ready.then(()=>{if(!disposed)measure();});draw();
    return()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();removeEventListener('scroll',schedule);removeEventListener('resize',measure);removeEventListener('pageshow',measure);reduced.removeEventListener('change',measure);};
  },[]);
  return <div className="possibility-study" id="top" ref={root}>
    <a className="possibility-skip" href="#possibility-day">Skip to the four days</a>
    <header className="possibility-nav"><a href="?hero=poster" aria-label="YIC home"><LayeredWordmark/></a><a href="?hero=poster&view=page">Current page</a></header>
    <main>
      <section className="possibility-track" ref={track} aria-labelledby="possibility-heading">
        <div className="possibility-stage"><PossibilityContent headingId="possibility-heading" level={1} showCue/></div>
      </section>
      <section className="possibility-day" id="possibility-day" tabIndex={-1} aria-labelledby="possibility-day-heading"><span className="possibility-day-number" aria-hidden="true">01</span><time dateTime="2026-12-20">DAY 1 / DEC 20</time><h2 id="possibility-day-heading">Arrive<span>& connect</span></h2><p>Meet your cohort and advisors, get to know your team, and begin with a workshop on AI ethics.</p><a href="?hero=poster&view=page#poster-days">The four days</a></section>
    </main>
  </div>;
}
