/** Filled gold and green silhouettes share the same weight; no hairline echoes. */
export default function LayeredWordmark({ showBulb = true }: { showBulb?: boolean }) {
  const y = 'M48 162L129 156L181 272L216 149L268 143L211 309L205 406L155 411L150 313Z';
  const c = 'M632 253L583 255C584 219 567 195 536 194C493 194 469 224 465 277C459 337 478 369 517 370C552 370 573 347 583 307L634 317C621 382 583 417 521 417C443 417 403 367 412 285C420 199 458 149 523 149C591 149 634 184 632 253Z';
  return <svg viewBox="35 90 660 340" fill="none" aria-hidden="true" className="poster-wordmark">
    <g className="wordmark-y"><path d={y} fill="#e7a735" transform="translate(12 -10) rotate(-13 180 270)"/><path d={y} fill="#16332b"/></g>
    <g className="wordmark-c"><path d={c} fill="#e7a735" transform="translate(13 -10) rotate(12 520 275)"/><path d={c} fill="#16332b"/></g>
    {showBulb && <svg x="236" y="168" width="170" height="238" viewBox="0 0 200 280">
      <g stroke="#e7a735" strokeWidth="18" strokeLinecap="round"><path d="M100 12v24M26 43l17 18M174 43l-17 18"/></g>
      <circle cx="100" cy="125" r="62" stroke="#16332b" strokeWidth="20"/><circle cx="100" cy="125" r="26" fill="#e7a735"/>
      <path d="M100 187v22" stroke="#16332b" strokeWidth="18"/>
      <g stroke="#16332b" strokeWidth="18" strokeLinecap="round"><path d="M69 212h62M73 238h54M82 264h36"/></g>
    </svg>}
  </svg>;
}
