/** The supplied YIC mark accompanies the selected project label. */
export default function GalleryBulb() {
  return <svg className="gallery-bulb" viewBox="0 0 200 280" fill="none" aria-hidden="true">
    <g className="gallery-logo-rays" stroke="#e7a735" strokeWidth="18" strokeLinecap="round"><path d="M100 12v24M26 43l17 18M174 43l-17 18"/></g>
    <circle cx="100" cy="125" r="62" stroke="#e1e8e3" strokeWidth="20"/>
    <circle className="gallery-logo-centre" cx="100" cy="125" r="26" fill="#e7a735"/>
    <path d="M100 187v22" stroke="#e1e8e3" strokeWidth="18"/>
    <g stroke="#e1e8e3" strokeWidth="18" strokeLinecap="round"><path d="M69 212h62M73 238h54M82 264h36"/></g>
  </svg>;
}
