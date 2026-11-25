import { POSSIBILITY_THEMES, POSSIBILITY_WHEEL_ITEMS } from './possibility-wheel';

/** Shared composition; its parent owns scrolling and heading hierarchy. */
export default function PossibilityContent({headingId,level=2,showCue=false}:{headingId:string;level?:1|2;showCue?:boolean}) {
  const Heading=level===1?'h1':'h2';
  return <>
    <Heading className="possibility-heading" id={headingId}><span>Build for</span>{' '}<span>something bigger.</span></Heading>
    <div className="possibility-orbit" aria-hidden="true">{POSSIBILITY_WHEEL_ITEMS.map(({theme,index})=><div className="possibility-theme" key={index}>{theme.split(' ').map(word=><span key={word}>{word}</span>)}</div>)}</div>
    {showCue&&<span className="possibility-scroll-cue" aria-hidden="true">Scroll to explore</span>}
    <ul className="possibility-accessible-list" aria-label="Areas to explore">{POSSIBILITY_THEMES.map(theme=><li key={theme}>{theme}</li>)}</ul>
  </>;
}
