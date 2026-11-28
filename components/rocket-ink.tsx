import type { VehicleId } from "@/lib/archive";

/** Shared printing inks for the inline plates. Geometry below is pictorial, in drawing units. */
export function InkDefs() {
  return <svg className="ink-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="enamel"><stop stopColor="#8f9c9d" /><stop offset=".09" stopColor="#cbd0cd" /><stop offset=".24" stopColor="#f4f1e7" /><stop offset=".39" stopColor="#fffdf3" /><stop offset=".60" stopColor="#e0e2dc" /><stop offset=".79" stopColor="#b2bcbd" /><stop offset=".91" stopColor="#8e9c9f" /><stop offset="1" stopColor="#62737b" /></linearGradient>
    <linearGradient id="ceramic" x1="0" y1="0.15" x2=".98" y2=".62" gradientUnits="objectBoundingBox"><stop stopColor="#d2d8d5" /><stop offset=".27" stopColor="#fffdf5" /><stop offset=".5" stopColor="#edede5" /><stop offset=".76" stopColor="#c1c8c6" /><stop offset="1" stopColor="#8998a0" /></linearGradient>
    <linearGradient id="alloy"><stop stopColor="#404f54" /><stop offset=".13" stopColor="#a0aba9" /><stop offset=".28" stopColor="#e9eae1" /><stop offset=".48" stopColor="#b5bcb8" /><stop offset=".7" stopColor="#69797d" /><stop offset=".91" stopColor="#37484e" /><stop offset="1" stopColor="#758589" /></linearGradient>
    <linearGradient id="graphite"><stop stopColor="#1a292f" /><stop offset=".18" stopColor="#48585a" /><stop offset=".35" stopColor="#697575" /><stop offset=".62" stopColor="#374548" /><stop offset=".88" stopColor="#1e2b32" /><stop offset="1" stopColor="#344247" /></linearGradient>
    <linearGradient id="copper"><stop stopColor="#8b3926" /><stop offset=".24" stopColor="#f09457" /><stop offset=".43" stopColor="#ec7543" /><stop offset=".72" stopColor="#bc502d" /><stop offset="1" stopColor="#863d33" /></linearGradient>
    <pattern id="airframe-grain" width="9" height="7" patternUnits="userSpaceOnUse"><path d="M1 1h.8m5 3h.5M3 6h.3" stroke="#273b45" strokeWidth=".55" opacity=".45" /></pattern>
    <pattern id="roll-check" width="16" height="10" patternUnits="userSpaceOnUse"><path fill="#e9e9df" d="M0 0h16v10H0z" /><path fill="#263940" d="M0 0h8v5H0zm8 5h8v5H8z" /></pattern>
  </defs></svg>;
}

function Joint({ y, r, dark = false }: { y: number; r: number; dark?: boolean }) {
  return <g transform={`translate(0 ${y})`}><path d={`M${-r} -2 Q0 1 ${r} -2v5Q0 7 ${-r} 3Z`} fill={dark ? "url(#graphite)" : "url(#alloy)"} />
    <path d={`M${-r} 3Q0 7 ${r} 3`} fill="none" stroke="#586970" strokeWidth=".65" />
    {[-.8, -.5, -.18, .16, .5, .8].map(x => <circle key={x} cx={r*x} cy="1.7" r=".8" fill="#506167" opacity=".7" />)}
  </g>;
}

export function RocketInk({ vehicle, separated = false }: { vehicle: VehicleId; separated?: boolean }) {
  const two = vehicle === "vikram-ii", small = vehicle === "vikram-s";
  const upper = two ? 32 : small ? 24 : 34, lower = small ? 25 : 38;
  const nose = two ? "M0 0C-17 7-42 40-47 79Q-50 97-48 128L-33 157Q0 163 33 157L48 128Q50 101 47 81C41 43 19 10 0 0Z" : small ? "M0 3Q-15 44-24 145L-24 157Q0 161 24 157L24 145Q16 48 0 3Z" : "M0 0C-19 13-34 50-36 90L-36 145L-34 157Q0 161 34 157L36 145V90C34 48 18 14 0 0Z";
  const shift = (amount: number) => ({ transform: `translateY(${separated ? amount : 0}px)` });
  const flagY = small ? 197 : 93;
  const flag = <g transform={`translate(-13 ${flagY}) skewY(2)`}><path fill="#c97231" d="M0 0h24v5H0z" /><path fill="#faf8ea" d="M0 5h24v5H0z" /><circle cx="12" cy="7.5" r="2" stroke="#244363" strokeWidth=".7" fill="none" /><path fill="#477354" d="M0 10h24v5H0z" /></g>;
  return <g className="vehicle-ink">
    <g className="ink-part" style={shift(46)}>
      {small && <g><path d="m-18 478-48 107 1 31 48-46Z" fill="url(#copper)" stroke="#7c4a3a" strokeWidth="1.1" /><path d="m18 481 47 100 2 33-49-47Z" fill="#a95035" stroke="#70473c" /><path d="m-19 492-39 98 40-35Z" fill="#f2a275" /></g>}
      <path d={`M${-lower+5} 611h${2*lower-10}l-7 25H${-lower+12}Z`} fill="url(#graphite)" />
      <path d="M-11 628h22q1 12 10 25-19 9-42 0 10-16 10-25Z" fill="url(#graphite)" /><ellipse cx="0" cy="653" rx="20.5" ry="4" fill="#263238" />
      {[635,639,644,649].map((y, i) => <path key={y} d={`M${-12-i*2} ${y}q13 4 ${24+i*4} 0`} stroke="#96a09c" strokeWidth="1.1" fill="none" />)}
    </g>
    <g className="ink-part" style={shift(7)}>
      <path d={`M${-lower} 315H${lower}v294l-3 7q-${lower-3} 5 -${2*lower-6} 0l-3-7Z`} fill="url(#enamel)" stroke="#77878d" strokeWidth=".7" />
      <path d={`M${-lower+1} 318h${2*lower-2}v295h-${2*lower-2}Z`} fill="url(#airframe-grain)" opacity=".38" />
      <path d={`M${lower-8} 328v258m-2-258v258`} stroke="#7d8c8e" opacity=".5" strokeWidth="1.1" />
      <path d={`M${-lower+4} 350v190`} stroke="#f3f2e6" opacity=".75" strokeWidth="2" />
      <text transform="translate(7 538) rotate(-90)" fontFamily="Arial,sans-serif" fontWeight="600" fontSize={small ? 14 : 18} letterSpacing="4.2" fill="#27363b">{two ? "VIKRAM-II" : small ? "VIKRAM-S" : "VIKRAM-I"}</text>
      <path d={`M${-lower} 552Q0 558 ${lower} 552v${small ? 44 : 11}q-${lower} 6 -${lower*2} 0Z`} fill={small ? "url(#copper)" : "url(#graphite)"} />
      <path d={`M${-lower} 579q${lower} 6 ${lower*2} 0`} fill="none" stroke="#7e8e91" strokeWidth="1" />
      <path d={`M${-lower} 597q${lower} 5 ${lower*2} 0v8q-${lower} 5 -${lower*2} 0Z`} fill="url(#roll-check)" />
      <Joint y={610} r={lower} dark /><Joint y={347} r={lower} />
      <g transform={`translate(${-lower+11} 368)`} stroke="#59666a" fill="none" strokeWidth=".8"><rect width="9" height="15" rx="1.3" /><path d="M1 2h7M1 13h7" /><circle cx="4.5" cy="7" r="1.4" /></g>
    </g>
    <g className="ink-part" style={shift(-27)}>
      <path d={`M${-upper} 156H${upper}v120l${lower-upper} 26v14q-${lower} 5 -${lower*2} 0v-14l${lower-upper} -26Z`} fill="url(#enamel)" stroke="#89979a" strokeWidth=".65" />
      <path d={`M${-upper+1} 160h${upper*2-2}v117h-${upper*2-2}Z`} fill="url(#airframe-grain)" opacity=".36" />
      <Joint y={177} r={upper} /><Joint y={275} r={upper} /><Joint y={313} r={lower} dark />
      {!small && <g transform="translate(-10 209)" stroke="#3f4d52" fill="none"><path d="m0 11 18-17-8 16-4-1-6 2Z" fill="#435256" strokeWidth=".5" /><path d="m1 14 6-5" /></g>}
      {small && flag}
      <text x="0" y={small ? 235 : 233} textAnchor="middle" fontFamily="Arial,sans-serif" fontSize={small ? 5.3 : 6.4} fontWeight="700" letterSpacing="1" fill="#324348">SKYROOT</text>
      <text x="0" y={small ? 243 : 241} textAnchor="middle" fontFamily="monospace" fontSize="3.8" letterSpacing="1.1" fill="#3e5056">AEROSPACE</text>
      <path d={`M${-upper+4} 181v81`} stroke="#b5beb9" strokeWidth="1.2" />
    </g>
    <g className="ink-part" style={shift(-72)}>
      <path d={nose} fill="url(#ceramic)" stroke="#7e8d91" strokeWidth=".85" />
      <path d={nose} fill="url(#airframe-grain)" opacity=".42" />
      {two && <><path d="M-48 128Q0 137 48 128l-15 29q-33 6-66 0Z" fill="url(#alloy)" opacity=".46" /><path d="M-48 126q48 8 96 0" stroke="#819096" strokeWidth=".9" fill="none" /></>}
      <path d={two ? "M0 2Q21 52 18 129" : "M0 6q11 57 9 134"} stroke="#8e9a9c" fill="none" strokeWidth=".65" opacity=".55" />
      {!small && flag}<Joint y={157} r={upper} />
    </g>
  </g>;
}
