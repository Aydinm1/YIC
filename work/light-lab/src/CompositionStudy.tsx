import './composition.css';

const studies = [
  { id: 1, title: 'Monument', description: 'An angular, solid identity. The question sits underneath as a quieter invitation.' },
  { id: 2, title: 'Round form', description: 'Broad, rounded letterforms on white. The question introduces the identity from above.' },
  { id: 3, title: 'Counterspace', description: 'Tall letterforms frame the smaller bulb and question in a single composition.' },
];

/** Supplied bulb geometry, kept identical across all three studies. */
function StudyBulb({ x, y, width = 280 }: { x: number; y: number; width?: number }) {
  return <svg x={x} y={y} width={width} height={width * 1.4} viewBox="0 0 200 280" fill="none">
    <g stroke="#e7a735" strokeWidth="18" strokeLinecap="round"><path d="M100 12v24M26 43l17 18M174 43l-17 18"/></g>
    <circle cx="100" cy="125" r="62" stroke="var(--bulb-color)" strokeWidth="20"/>
    <circle cx="100" cy="125" r="26" fill="#e7a735"/>
    <path d="M100 187v22" stroke="var(--bulb-color)" strokeWidth="18"/>
    <g stroke="var(--bulb-color)" strokeWidth="18" strokeLinecap="round"><path d="M69 212h62M73 238h54M82 264h36"/></g>
  </svg>;
}

function Identity({ variant }: { variant: number }) {
  if (variant === 2) return <svg className="composition-identity" viewBox="0 0 1440 560" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="140" strokeLinecap="round" strokeLinejoin="round">
      <path d="M100 90L290 300L480 90M290 300V480"/>
      <path d="M1320 120C1160 15 1010 88 1010 280S1160 545 1320 440"/>
    </g>
    <StudyBulb x={590} y={140} width={280}/>
  </svg>;
  if (variant === 3) return <svg className="composition-identity" viewBox="0 0 1440 720" aria-hidden="true">
    <g fill="currentColor">
      <path d="M0 20H155L255 245L355 20H510L340 410V700H170V410Z"/>
      <path d="M1440 20H1160C1030 20 960 105 960 245V475C960 615 1030 700 1160 700H1440V540H1180C1140 540 1120 515 1120 470V250C1120 205 1140 180 1180 180H1440Z"/>
    </g>
    <StudyBulb x={600} y={105} width={260}/>
  </svg>;
  return <svg className="composition-identity" viewBox="0 0 1440 550" aria-hidden="true">
    <g fill="currentColor">
      <path d="M20 35H160L270 220L380 35H520L340 325V510H200V325Z"/>
      <path d="M1410 35H1165C1015 35 940 120 940 272.5S1015 510 1165 510H1410V375H1175C1105 375 1080 345 1080 272.5S1105 170 1175 170H1410Z"/>
    </g>
    <StudyBulb x={590} y={130} width={280}/>
  </svg>;
}

export default function CompositionStudy({ variant }: { variant: number | 'all' }) {
  if (variant === 'all') return <main className="composition-board">
    <header className="board-heading"><div><p>YIC / first-screen studies</p><h1>Presence first.<br/>Then the question.</h1></div><a href="./?view=page">Back to the current page ↗</a></header>
    <div className="composition-options">{studies.map(study => <article key={study.id}>
      <a className="composition-preview" href={`?composition=${study.id}`}><img src={`./composition-previews/${study.id}.png`} alt={`${study.title} first-screen composition`} width="1440" height="900"/></a>
      <div className="board-caption"><h2><a href={`?composition=${study.id}`}>{study.id.toString().padStart(2,'0')} / {study.title} ↗</a></h2><p>{study.description}</p></div>
    </article>)}</div>
  </main>;
  return <main className={`composition-study composition-${variant}`}>
    <header className="composition-header"><a href="./?composition=all">Youth Innovation Challenge</a><a href="./#hub">Event hub <span aria-hidden="true">↗</span></a></header>
    <div className="composition-stage">
      <Identity variant={variant}/>
      <h1 className="composition-question"><span>What happens when</span>{' '}<span>we put our ideas together?</span></h1>
    </div>
    <footer className="composition-actions"><a className="composition-date" href="./#program">Bay Area · December 20–23, 2026</a><a className="composition-cta" href="./#hub">Go to the event hub <span aria-hidden="true">↗</span></a></footer>
  </main>;
}
