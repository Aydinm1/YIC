import { useEffect, useRef } from 'react';
import Bulb, { morphBulb } from './Bulb';
import { IntroPlayback, IDENTITY, filamentOrigin, identityTransform, revealGeometry, revealContrast, sectionParallax } from './scroll';
import './styles.css';

const workspaces = [
  { id: 'teams', title: 'Team submissions', text: 'Add your project and presentation here.', detail: 'You’ll be able to add your project details, link, and slides here once submissions open.' },
  { id: 'judges', title: 'Judge workspace', text: 'Find your assigned projects and leave feedback.', detail: 'This is where judges will review projects, take notes, and submit scores and feedback.' },
  { id: 'projects', title: 'Project gallery', text: 'See what the teams at YIC made.', detail: 'After the event, you’ll be able to browse the projects and open each team’s demo and presentation.' },
];
const days = [
  { date: 'DEC 20', day: '01', title: 'Arrive & connect', text: 'Settle in and get to know everyone. We’ll share a meal, talk about what we want from the week, and get into our first conversations about AI.' },
  { date: 'DEC 21', day: '02', title: 'Learn & explore', text: 'Meet your team, try out new tools, and start researching a problem together. Workshops will help you work out what to build and who it could help.' },
  { date: 'DEC 22', day: '03', title: 'Build & test', text: 'Most of the day is yours to work on your project. Get help from mentors, hear from people working in tech, and practice presenting what you’ve made.' },
  { date: 'DEC 23', day: '04', title: 'Share & celebrate', text: 'Present your project to the judges, see what the other teams made, and celebrate everyone’s work before heading home.' },
];
const Arrow = () => <span aria-hidden="true">↗</span>;

export default function App({ pageView = false }: { pageView?: boolean }) {
  const app = useRef<HTMLDivElement>(null), journey = useRef<HTMLElement>(null);
  const identity = useRef<HTMLDivElement>(null), home = useRef<HTMLAnchorElement>(null);
  const headline = useRef<HTMLDivElement>(null), coverRef = useRef<SVGSVGElement>(null);
  const replayAction = useRef<() => void>(() => {});

  useEffect(() => {
    const root = app.current!, section = journey.current!, moving = identity.current!, slot = home.current!;
    const svg = moving.querySelector<SVGSVGElement>('.drawn-bulb')!;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const cover = coverRef.current!;
    const aperture = cover.querySelector<SVGCircleElement>('.entrance-aperture')!;
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-panel]'));
    const initialOffset = scrollY;
    let scrollBaseline = initialOffset;
    const hasDestination = !!location.hash && location.hash !== '#top';
    let intro = new IntroPlayback(performance.now(), pageView || initialOffset > 8 || hasDestination || media.matches);
    let frame = 0, disposed = false, dirty = true;
    let viewport = { width: 1, height: 1 }, destination = { left: 0, top: 0, width: 76, height: 44 };
    let panelBounds: { element: HTMLElement; top: number; height: number }[] = [];
    function draw(now = performance.now()) {
      frame = 0; if (disposed) return;
      if (dirty) {
        viewport = { width: document.documentElement.clientWidth, height: innerHeight };
        const rect = slot.getBoundingClientRect();
        destination = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
        panelBounds = panels.map(element => {
          const bounds = element.getBoundingClientRect();
          return { element, top: bounds.top + scrollY, height: bounds.height };
        });
        dirty = false;
      }
      const state = intro.sample(now, media.matches);
      root.style.setProperty('--body', String(state.body));
      root.style.setProperty('--outline-trace', String(state.outline));
      const transform = identityTransform(viewport, destination, state);
      moving.style.transform = `translate3d(${transform.x}px,${transform.y}px,0) scale(${transform.scale})`;
      moving.style.setProperty('--bulb-scale', String(transform.bulbScale));
      moving.style.setProperty('--bulb-offset', `${transform.bulbOffsetY}px`);
      morphBulb(svg, state.morph);
      const coverHeight = cover.getBoundingClientRect().height || viewport.height;
      const origin = filamentOrigin(transform);
      const hole = revealGeometry(viewport.width, coverHeight, origin.x, origin.y, state.reveal);
      cover.setAttribute('viewBox', `0 0 ${viewport.width} ${coverHeight}`);
      aperture.setAttribute('cx', String(hole.x)); aperture.setAttribute('cy', String(hole.y));
      aperture.setAttribute('r', String(hole.radius));
      cover.style.visibility = state.reveal >= 1 || media.matches ? 'hidden' : 'visible';
      root.dataset.ready = 'true'; root.dataset.reduced = String(media.matches);
      root.style.setProperty('--home-light', String(media.matches ? 1 : revealContrast(destination.left + destination.width / 2, destination.top + destination.height / 2, hole)));
      root.style.setProperty('--hub-light', String(media.matches ? 1 : revealContrast(viewport.width - 80, destination.top + destination.height / 2, hole)));
      for (const [property, value] of Object.entries({ light: state.illumination, filament: state.filament, point: state.point, reveal: state.reveal, assembly: state.assembly, dock: state.dock, headline: state.headline })) {
        root.style.setProperty(`--${property}`, String(value));
      }
      for (const panel of panelBounds) {
        panel.element.style.setProperty('--parallax', `${media.matches ? 0 : sectionParallax(panel.top, panel.height, scrollY, viewport.height)}px`);
      }
      if (headline.current) headline.current.inert = state.headline < .05;
      root.dataset.intro = state.running ? 'playing' : 'complete';
      if (state.running) invalidate();
    }
    function invalidate() { if (!frame && !disposed) frame = requestAnimationFrame(draw); }
    const remeasure = () => { dirty = true; invalidate(); };
    const dismiss = () => { intro.dismiss(performance.now()); invalidate(); };
    const scrolled = () => { if (Math.abs(scrollY - scrollBaseline) > 2) intro.dismiss(performance.now()); invalidate(); };
    const keyPressed = (event: KeyboardEvent) => {
      if (['Escape','Tab','Enter',' ','ArrowDown','ArrowUp','PageDown','PageUp','Home','End'].includes(event.key)) dismiss();
    };
    const anchorChanged = () => { dismiss(); remeasure(); };
    const visibilityChanged = () => { if (!document.hidden) remeasure(); };
    const resize = new ResizeObserver(remeasure); resize.observe(slot); resize.observe(section);
    panels.forEach(panel => resize.observe(panel));
    addEventListener('scroll', scrolled, { passive: true });
    addEventListener('wheel', dismiss, { passive: true }); addEventListener('touchstart', dismiss, { passive: true });
    addEventListener('keydown', keyPressed); addEventListener('resize', remeasure);
    addEventListener('hashchange', anchorChanged); addEventListener('pageshow', remeasure);
    document.addEventListener('visibilitychange', visibilityChanged); media.addEventListener('change', remeasure);
    void document.fonts.ready.then(() => { if (!disposed) remeasure(); });
    replayAction.current = () => {
      intro = new IntroPlayback(performance.now()); scrollBaseline = 0;
      if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
      scrollTo({ top: 0, behavior: 'instant' });
      slot.focus({ preventScroll: true }); invalidate();
    };
    draw();
    return () => {
      disposed = true; cancelAnimationFrame(frame); resize.disconnect(); replayAction.current = () => {};
      removeEventListener('scroll', scrolled);
      removeEventListener('wheel', dismiss); removeEventListener('touchstart', dismiss); removeEventListener('keydown', keyPressed); removeEventListener('resize', remeasure);
      removeEventListener('hashchange', anchorChanged); removeEventListener('pageshow', remeasure);
      document.removeEventListener('visibilitychange', visibilityChanged); media.removeEventListener('change', remeasure);
    };
  }, [pageView]);

  return <div className="experience" ref={app}>
    <a className="skip-link" href="#hub">Skip to the event hub</a>
    <header className="site-header">
      <a className="identity-slot" ref={home} href="#top" aria-label="YIC home"><span className="sr-only">Youth Innovation Challenge</span></a>
      <span className="header-note">Youth Innovation Challenge</span>
      <a className="hub-link" href="#hub">Event hub <Arrow /></a>
    </header>
    <svg ref={coverRef} className="entrance-cover" aria-hidden="true" preserveAspectRatio="none">
      <defs><mask id="yic-entrance-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><rect width="100%" height="100%" fill="white"/><circle className="entrance-aperture" cx="0" cy="0" r="0" fill="black"/></mask></defs>
      <rect width="100%" height="100%" fill="#181818" mask="url(#yic-entrance-mask)"/>
    </svg>
    <div className="moving-identity" style={{ width: IDENTITY.width, height: IDENTITY.height }} ref={identity} aria-hidden="true">
      <span className="identity-letter identity-y" style={{ left: IDENTITY.yX }}>Y</span>
      <div className="identity-bulb" style={{ left: IDENTITY.bulbCenterX - IDENTITY.bulbWidth / 2 }}><Bulb /></div>
      <span className="identity-letter identity-c" style={{ left: IDENTITY.cX }}>C</span>
    </div>
    <main id="main">
      <section className="journey" id="top" ref={journey} aria-labelledby="page-title">
        <div className="journey-frame">
          <div className="headline-scene" ref={headline}>
            <h1 id="page-title">What happens when we put our ideas together?</h1>
            <div className="hero-links"><a className="primary-link" href="#hub">Go to the event hub <Arrow /></a><a className="hero-date" href="#program">Bay Area · December 20–23, 2026</a></div>
          </div>
        </div>
      </section>
      <section data-panel className="hub-section section-wrap" id="hub" tabIndex={-1} aria-labelledby="hub-heading">
        <div className="hub-introduction page-grid"><div className="section-heading"><p className="eyebrow">For participants, judges & visitors</p><h2 className="parallax-heading" id="hub-heading">The event hub<span className="gold-period">.</span></h2></div><p className="hub-description">Spend four days in the Bay Area with other Ismaili high school students. Get to know each other, learn to use AI tools, and work on a project you’ll present together.</p></div>
        <div className="workspace-list">{workspaces.map(workspace => <details className="workspace" key={workspace.id} id={workspace.id}>
          <summary><span className="workspace-copy"><strong>{workspace.title}</strong><span>{workspace.text}</span></span><span className="workspace-status">Access coming soon</span><span className="expand" aria-hidden="true">+</span></summary>
          <div className="workspace-detail"><p>{workspace.detail}</p></div>
        </details>)}</div>
      </section>
      <section data-panel className="explore-section section-wrap" id="explore" aria-labelledby="explore-heading">
        <p className="eyebrow">Problems worth exploring</p>
        <div className="explore-copy"><h2 className="parallax-heading" id="explore-heading">Start with something<br/><span>you care about.</span></h2><p>What makes it harder for people to get the care, education, or support they need? Where could technology help?</p></div>
        <ul className="issue-areas">{['Education','Health & wellbeing','The environment','Economic opportunity','Access to services','Community support'].map(issue => <li key={issue}>{issue}</li>)}</ul>
      </section>
      <section data-panel className="program-section section-wrap" id="program" aria-labelledby="program-heading">
        <div className="section-heading page-grid"><p className="eyebrow">December 20–23 · Bay Area</p><h2 className="parallax-heading" id="program-heading">The four days<span className="gold-period">.</span></h2><p>Time to learn, work on a project,<br/>and get to know each other.</p></div>
        <div className="program-list">{days.map(day => <article className="program-day" key={day.day}><div className="day-meta"><span className="day-number" aria-label={`Day ${Number(day.day)}`}>{day.day}</span><time dateTime={`2026-12-${19 + Number(day.day)}`}>{day.date}</time></div><h3>{day.title}</h3><p>{day.text}</p></article>)}</div>
      </section>
      <section data-panel className="learning-section section-wrap" aria-labelledby="learning-heading"><p className="eyebrow">Learning at YIC</p><div className="learning-columns"><h2 className="parallax-heading" id="learning-heading">You don’t have to<br/>figure it out alone.</h2><div><p>Inspired by the work of AKDN, YIC is a place to try ideas with other people. Facilitators and mentors will be around to help your team when you get stuck.</p><p>There’s time for games, house conversations, and hanging out, too. Getting to know each other is part of being here.</p></div></div></section>
    </main>
    <footer data-panel className="site-footer section-wrap"><div className="footer-top"><a className="brand" href="#top" aria-label="Back to top">YIC<span>.</span></a><p>See you in December.</p><button onClick={() => replayAction.current()}>Start again <span aria-hidden="true">↗</span></button></div><div className="partner-marks" aria-label="Partner organizations"><span className="partner-mark partner-akysb"><img src="./partner-marks.png" alt="Aga Khan Youth and Sports Board USA" width="1728" height="2304" loading="lazy"/></span><span className="partner-mark partner-civic"><img src="./partner-marks.png" alt="Ismaili CIVIC" width="1728" height="2304" loading="lazy"/></span></div><div className="footer-bottom"><span>Youth Innovation Challenge</span><span>Bay Area · December 20–23, 2026</span></div></footer>
  </div>;
}
