import { useEffect, useRef, useState } from 'react';
import { createLightScene, DEFAULT_TUNING, type LightScene, type Phase, type Tuning } from './scene';
import { createLightScene as createRealisticScene } from './scene-realistic';
import { createClickSound } from './sound';
import './object.css';

const TUNING_FIELDS = [
  { key: 'duration', label: 'Turn-on duration', min: 180, max: 2000, step: 20, unit: 'ms' },
  { key: 'light', label: 'Light intensity', min: .35, max: 1.5, step: .05, unit: '×' },
  { key: 'volume', label: 'Click level', min: 0, max: 1, step: .05, unit: '' },
] as const;

const realistic = new URLSearchParams(window.location.search).has('realistic');
const createScene = realistic ? createRealisticScene : createLightScene;

export default function App() {
  const host = useRef<HTMLDivElement>(null), stage = useRef<HTMLElement>(null);
  const tuneButton = useRef<HTMLButtonElement>(null);
  const engine = useRef<LightScene | null>(null), sound = useRef<ReturnType<typeof createClickSound> | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [ready, setReady] = useState(false), [failed, setFailed] = useState(() => new URLSearchParams(window.location.search).has('static'));
  const [muted, setMuted] = useState(false), [tuningOpen, setTuningOpen] = useState(false);
  const [tuning, setTuning] = useState<Tuning>({ ...DEFAULT_TUNING });
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);
  const [previewReducedMotion, setPreviewReducedMotion] = useState(false);
  const reducedMotion = systemReducedMotion || previewReducedMotion;
  const lit = phase === 'lit' || phase === 'lighting';
  const transitioning = phase === 'lighting' || phase === 'dimming';

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setSystemReducedMotion(media.matches);
    const changed = () => setSystemReducedMotion(media.matches);
    media.addEventListener('change', changed); return () => media.removeEventListener('change', changed);
  }, []);
  useEffect(() => {
    if (!host.current || failed) return;
    let mounted = true, firstFrame = true;
    setReady(false); setPhase('idle');
    const target = host.current;
    const fallback = () => { if (mounted) { setFailed(true); setReady(false); } };
    target.addEventListener('scene-error', fallback);
    sound.current = createClickSound();
    try {
      engine.current = createScene(target, (x, y) => {
        if (!mounted) return;
        stage.current?.style.setProperty('--switch-x', `${x}px`);
        stage.current?.style.setProperty('--switch-y', `${y}px`);
        if (firstFrame) { firstFrame = false; setReady(true); }
      }, value => { if (mounted) setPhase(value); }, reducedMotion);
    } catch { fallback(); }
    return () => {
      mounted = false; target.removeEventListener('scene-error', fallback);
      engine.current?.dispose(); engine.current = null;
      sound.current?.dispose(); sound.current = null;
    };
  }, [reducedMotion, failed]);
  useEffect(() => { engine.current?.tune(tuning); }, [tuning, ready]);

  function activate() {
    if (engine.current?.activate() && !muted) sound.current?.play(tuning.volume);
  }
  function replay() { engine.current?.reset(); }
  function closeTuning() { setTuningOpen(false); requestAnimationFrame(() => tuneButton.current?.focus()); }
  const status = failed ? 'A static light study' : !ready ? 'Preparing the light' : phase === 'lighting' ? 'There it is.' : phase === 'dimming' ? 'Settling back into the dark.' : phase === 'lit' ? 'An idea, switched on.' : 'A little possibility.';

  return <div className={`app ${lit ? 'is-lit' : ''}`}>
    <header className="header">
      <a className="wordmark" href="http://127.0.0.1:5173/" aria-label="YIC home">YIC<span className="wordmark-dot" /></a>
      <span className="lab-label">An interaction in light</span>
      <a className="hub-link" href="http://127.0.0.1:5173/#hub">Event hub <span aria-hidden="true">↗</span></a>
    </header>
    <main>
      <section className="stage" ref={stage} aria-labelledby="lab-heading" data-phase={phase}>
        <div className="intro"><p className="eyebrow">Youth Innovation Challenge</p><h1 id="lab-heading">Switch YIC on.</h1><p className="intro-note">Every idea begins with a little curiosity.</p></div>
        <div className="render-target" ref={host} />
        {failed ? <div className="fallback"><img src="./favicon.svg" width="100" height="140" alt="The YIC lightbulb" /><p>The 3D light couldn’t load on this device.<br />The event hub is still available above.</p></div> : <>
          {!ready && <div className="preparing" role="status">Preparing a little possibility<span aria-hidden="true">…</span></div>}
          <button className={`power-target ${ready ? 'ready' : ''}`} type="button"
            aria-label="Light" aria-pressed={lit} disabled={!ready}
            onClick={activate}>{lit ? 'Turn light off' : 'Turn light on'}</button>
        </>}
        <div className="object-caption" aria-hidden="true"><span className="caption-number">01</span><span>{realistic ? 'Glass. A filament. A little spark.' : 'A familiar mark. A little possibility.'}</span></div>
        <div className="status"><span className={`status-dot ${lit ? 'on' : ''}`} /><span role="status" aria-live="polite">{status}</span></div>
      </section>
    </main>
    <footer className="footer">
      <div className="playback-controls">
        <button type="button" onClick={replay} disabled={!ready || transitioning || phase === 'idle'} className="control"><span aria-hidden="true">↺</span> Replay</button>
        <button type="button" className="control" aria-pressed={muted} onClick={() => setMuted(value => !value)}><span className="sound-symbol" aria-hidden="true">{muted ? '◌' : '◖'}</span> Sound {muted ? 'off' : 'on'}</button>
      </div>
      <span className="footer-note">A study in the first moment.</span>
      <button type="button" ref={tuneButton} className={`control tune-button ${tuningOpen ? 'selected' : ''}`} aria-expanded={tuningOpen} aria-controls="tuning-panel" onClick={() => setTuningOpen(value => !value)}>Tune the feeling <span aria-hidden="true">{tuningOpen ? '−' : '+'}</span></button>
    </footer>
    {tuningOpen && <aside className="tuning-panel" id="tuning-panel" aria-label="Interaction tuning" onKeyDown={event => { if (event.key === 'Escape') closeTuning(); }}>
      <div className="tuning-heading"><h2>Find the feeling.</h2><button className="close-tuning" type="button" aria-label="Close tuning" onClick={closeTuning}>×</button></div>
      <p>Small changes, different sensations.<br />Replay to feel the difference.</p>
      {TUNING_FIELDS.map(field => <label className="tuning-field" key={field.key} htmlFor={`tune-${field.key}`}><span>{field.label}<output>{tuning[field.key]}{field.unit}</output></span><input id={`tune-${field.key}`} type="range" min={field.min} max={field.max} step={field.step} value={tuning[field.key]} onChange={event => setTuning(value => ({ ...value, [field.key]: Number(event.target.value) }))} /></label>)}
      <label className="reduce-motion"><input type="checkbox" checked={reducedMotion} disabled={systemReducedMotion} onChange={event => setPreviewReducedMotion(event.target.checked)} /> Preview reduced motion</label>
      <button className="reset-tuning" type="button" onClick={() => { setTuning({ ...DEFAULT_TUNING }); setPreviewReducedMotion(false); }}>Restore starting values</button>
      {reducedMotion && <p className="motion-note">Reduced motion is active. Light changes stay brief.</p>}
    </aside>}
  </div>;
}
