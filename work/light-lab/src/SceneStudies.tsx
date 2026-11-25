import LayeredWordmark from './LayeredWordmark';
import './scene-studies.css';

type Scene = 'question' | 'possibility' | 'day';
const scenes: {id:Scene;title:string;description:string}[]=[
  {id:'question',title:'The question',description:'The opening composition, before the page pulls back.'},
  {id:'possibility',title:'The bigger picture',description:'The question becomes a poster. The invitation and four days now share the scene.'},
  {id:'day',title:'Inside the first day',description:'The green panel takes the space. Its title and description travel with it.'},
];
const dayPanels=[{title:'Arrive & connect',date:'DEC 20',colour:'green'},{title:'Discover',date:'DEC 21',colour:'pale'},{title:'Build',date:'DEC 22',colour:'gold'},{title:'Pitch',date:'DEC 23',colour:'dark'}];
function Question({small=false}:{small?:boolean}) {
  return <div className={small?'scene-question-poster':'scene-question-full'}><h1><span>What happens when</span><span>we bring our ideas</span><strong>together?</strong></h1></div>;
}
function Navigation() {
  return <header className="scene-navigation"><a href="?hero=poster" aria-label="YIC home"><LayeredWordmark/></a><nav aria-label="Main navigation"><a className="scene-about-link" href="?hero=poster&view=page#poster-about">About YIC</a><a href="?hero=poster&view=page#poster-gallery">Projects</a><a href="?hero=poster&view=page#poster-submissions">Participant access</a></nav></header>;
}
function Composition({scene}:{scene:Scene}) {
  return <div className={`scene-composition scene-${scene}`}><Navigation/>
    {scene==='question'&&<Question/>}
    {scene==='possibility'&&<main className="scene-possibility-layout">
      <Question small/>
      <div className="scene-invitation"><h2>Four days.<span>What will you make<br/>of them?</span></h2><a className="scene-date" href="?hero=poster&view=page#poster-days">December 20–23, 2026<br/>San Jose, California</a></div>
      <div className="scene-context"><p>YIC brings Ismaili high school students together to explore technology, work with advisors, and turn ideas into projects.</p><ul aria-label="Areas to explore">{['Education','Health','Environment','Opportunity'].map(t=><li key={t}>{t}</li>)}</ul></div>
      <div className="scene-panel-arrangement" aria-label="The four days">{dayPanels.map((day,i)=><div className={`scene-panel scene-panel-${day.colour}`} key={day.title}><time dateTime={`2026-12-${20+i}`}>{day.date}</time><h3>{day.title}</h3></div>)}</div>
    </main>}
    {scene==='day'&&<main className="scene-first-day"><span className="scene-first-number" aria-hidden="true">01</span><time dateTime="2026-12-20">DAY 1 / DEC 20</time><h2>Arrive<span>& connect</span></h2><p>Meet your cohort and advisors, get to know your team, and begin with a workshop on AI ethics.</p><div className="scene-next-day" aria-hidden="true">Discover</div></main>}
  </div>;
}
export default function SceneStudies({scene}:{scene:Scene|'all'}) {
  if(scene!=='all')return <div className="scene-study-single"><Composition scene={scene}/></div>;
  return <main className="scene-study-board"><header className="scene-board-intro"><p>YIC / composition studies</p><h1>Three frames.<br/>One continuous scene.</h1><a href="?hero=poster">Current prototype</a></header>{scenes.map(item=><section className="scene-board-item" key={item.id}><div className="scene-board-caption"><div><h2>{item.title}</h2><p>{item.description}</p></div><a href={`?scene=${item.id}`}>Open full size</a></div><Composition scene={item.id}/></section>)}</main>;
}
