// The trails taper into the sky at both ends rather than running from edge
// to edge like a repeating stripe pattern.
export function OpeningSky() {
  return <div className="opening-sky" aria-hidden="true"><svg viewBox="0 0 1900 920" preserveAspectRatio="none" focusable="false">
    <defs><linearGradient id="sky-trail" x1="0" y1="1" x2="1" y2="0" gradientUnits="objectBoundingBox"><stop stopColor="#9facc0" stopOpacity="0"/><stop offset=".33" stopColor="#afb8c6" stopOpacity=".46"/><stop offset=".63" stopColor="#b8c2cf" stopOpacity=".13"/><stop offset="1" stopColor="#a6b0c1" stopOpacity="0"/></linearGradient></defs>
    <g className="sky-rays" fill="url(#sky-trail)">
      <path d="M452 958 763 387 457 959Z"/><path d="M550 925 711 630 554 925Z"/>
      <path d="M701 812 1131 -85 1137 -85Z"/><path d="M804 582 1119 -25 1124 -25Z"/>
      <path d="M931 500 1241 -56 1247 -56Z"/><path d="M902 928 1153 393 1154 398Z"/>
      <path d="M1168 885 1514 170 1515 177Z"/><path d="M1275 755 1549 140 1550 147Z"/>
    </g>
    <g className="slipstream" fill="none" strokeLinecap="round" aria-hidden="true">
      <path d="m1180 20-88 173m-5 10-13 26"/><path d="m1012 387-83 159"/><path d="m1518 194-92 187m-5 11-11 24"/><path d="m776 533-79 150"/>
    </g>
  </svg></div>;
}
