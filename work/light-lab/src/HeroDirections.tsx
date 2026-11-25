import './composition.css';
import './hero-directions.css';

const directions = [
  { id: 1, title: 'Offset ink', text: 'One wide question. A displaced gold impression gives “together” the same imperfect layering as the wordmark.' },
  { id: 2, title: 'Paper shift', text: 'A broader, softer type treatment. One crooked strip of gold lifts “our ideas” out of the sentence.' },
  { id: 3, title: 'An open question', text: 'More open lettering, a leaning “together,” and a small gold circle drawn from the bulb’s centre.' },
];
const Arrow = () => <span aria-hidden="true">↗</span>;

export default function HeroDirections({ variant }: { variant: number | 'all' }) {
  if (variant === 'all') return <main className="composition-board hero-direction-board">
    <header className="board-heading"><div><p>YIC / hero directions</p><h1>Clean, with a little<br/>room for invention.</h1></div><a href="./?view=page">Current page ↗</a></header>
    <div className="composition-options">{directions.map(direction => <article key={direction.id}>
      <a className="composition-preview" href={`?hero=${direction.id}`}><img src={`./hero-previews/${direction.id}.png`} alt={`${direction.title} hero direction`} width="1440" height="900"/></a>
      <div className="board-caption"><h2><a href={`?hero=${direction.id}`}>{String(direction.id).padStart(2,'0')} / {direction.title} ↗</a></h2><p>{direction.text}</p></div>
    </article>)}</div>
  </main>;
  return <main className={`hero-direction hero-direction-${variant}`}>
    <header className="direction-nav"><a className="layered-wordmark" href="./?view=page#top" aria-label="YIC home"><img src="./yic-layered-reference.png" alt="" width="740" height="470"/></a><a className="direction-hub" href="./#hub">Event hub <Arrow/></a></header>
    <section className="direction-hero" aria-labelledby="direction-question">
      <h1 id="direction-question" aria-label="What happens when we put our ideas together?">{variant === 2 ? <>What happens when we put <span className="paper-phrase">our ideas</span> together?</> : <>What happens when we put our ideas <span className="together-phrase">{variant === 1 ? <span className="offset-word"><span className="gold-echo" aria-hidden="true">together</span>together</span> : <em>together</em>}<span className="question-mark">?</span></span></>}</h1>
      <div className="direction-links"><a className="direction-cta" href="./#hub">Go to the event hub <Arrow/></a><a className="direction-date" href="./#program">Bay Area · December 20–23, 2026</a></div>
    </section>
    <section className="direction-workspaces" aria-label="Event workspaces"><a href="./#teams">Team submissions <Arrow/></a><a href="./#judges">Judge workspace <Arrow/></a><a href="./#projects">Project gallery <Arrow/></a></section>
  </main>;
}
