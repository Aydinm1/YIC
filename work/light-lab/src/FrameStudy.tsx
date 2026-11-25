import type { CSSProperties } from 'react';
import Bulb from './Bulb';
import './styles.css';
import './frames.css';

/** Still compositions for judging the artwork before changing its choreography. */
export default function FrameStudy({ lit }: { lit: boolean }) {
  const energy = lit ? 1 : 0;
  const style = { '--light': energy, '--filament': energy, '--point': energy } as CSSProperties;
  return <main className="experience still-study" data-frame={lit ? 'lit' : 'dark'} style={style}>
    <header className="study-header">
      <a href="./" className="study-name">Youth Innovation Challenge</a>
      <a href="./?experience#hub" className="study-hub">Event hub <span aria-hidden="true">↗</span></a>
    </header>
    <h1 className="sr-only">Youth Innovation Challenge — {lit ? 'illuminated bulb' : 'before ignition'}</h1>
    <div className="study-artwork" aria-hidden="true"><Bulb /></div>
  </main>;
}
