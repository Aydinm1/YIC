import type { CSSProperties } from 'react';
import './styles.css';
import './marks.css';

const marks = [
  { name: 'Original', font: "'Helvetica Neue',Helvetica,Arial,sans-serif", weight: 400, ink: '#181818', bulb: 270, c: 337 },
  { name: 'Shared ink', font: "'Helvetica Neue',Helvetica,Arial,sans-serif", weight: 500, ink: '#16332b', bulb: 278, c: 333 },
  { name: 'Closer', font: "'DM Sans',sans-serif", weight: 600, ink: '#16332b', bulb: 278, c: 336 },
  { name: 'Open', font: "'Helvetica Neue',Helvetica,Arial,sans-serif", weight: 400, ink: '#16332b', bulb: 282, c: 337 },
];
function Mark({ mark, width }: { mark: typeof marks[number]; width: number }) {
  return <div className="mark-preview" style={{ width, height: width * 300 / 540 }} aria-hidden="true"><div className="mark-art" style={{ '--display':mark.font,'--assembly':1,'--ink':mark.ink, transform:`scale(${width/540})` } as CSSProperties}>
    <span className="identity-letter" style={{left:12,fontWeight:mark.weight,fontFamily:mark.font,color:mark.ink}}>Y</span>
    <img src="./favicon.svg" className="mark-bulb" alt="" width="200" height="280" style={{left:mark.bulb-100}}/>
    <span className="identity-letter" style={{left:mark.c,fontWeight:mark.weight,fontFamily:mark.font,color:mark.ink}}>C</span>
  </div></div>;
}
export default function MarkStudy() {
  return <main className="mark-review"><header><h1>One word, four fits.</h1><a href="./?view=page">Back to the page ↗</a></header><div className="mark-options">{marks.map(mark=><section key={mark.name}><h2>{mark.name}</h2><div className="mark-large"><Mark mark={mark} width={270}/></div><div className="mark-nav"><Mark mark={mark} width={96}/><span>Event hub ↗</span></div></section>)}</div></main>;
}
