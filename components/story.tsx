import { flightLog } from "@/lib/archive";
import { ArchiveMark, Arrow, SectionLabel } from "./icons";

function OrbitalSketch() {
  return <svg viewBox="0 0 380 205" className="orbital-sketch" aria-hidden="true">
    <defs><linearGradient id="earth-wash" x2=".25" y2="1"><stop stopColor="#728f91" stopOpacity=".65" /><stop offset=".17" stopColor="#3a5356" /><stop offset="1" stopColor="#17292d" /></linearGradient></defs>
    <g fill="#bbcbca">{Array.from({length:34},(_,i)=><circle key={i} cx={((i*67+3)%379)} cy={((i*i*3+7)%185)} r={i%7===0 ? 1.25 : .7} opacity={.45+(i%4)*.13} />)}</g>
    <path d="M-12 203Q166 39 400 110V211H-12Z" fill="url(#earth-wash)" /><path d="M-12 203Q166 39 400 110" fill="none" stroke="#b5cac5" strokeWidth="1.2" />
    <g stroke="#86a2a4" opacity=".58" fill="none" strokeWidth=".7"><path d="M13 210Q189 75 399 135M58 213Q218 109 399 159M129 209Q267 146 399 182M239 90q-49 61-53 121m105-122q-4 46 28 120m-136-112q-74 41-112 110" /></g>
    <path d="M14 166Q172 -9 349 51" fill="none" stroke="#e69572" strokeWidth="1.2" strokeDasharray="3 4" />
    <circle cx="226" cy="45" r="4" fill="#ed965f" /><path d="m228 43 16-23h36" stroke="#b0bfb9" fill="none" strokeWidth=".8" /><text x="248" y="14" fill="#e2e6da" fontFamily="monospace" letterSpacing="1" fontSize="8">VIKRAM-I</text>
  </svg>;
}

export function FlightLog() {
  return <section id="flight-log" className="flight-log section-pad" aria-labelledby="log-title"><div className="shell log-grid">
    <div className="log-intro"><SectionLabel number="02">Mission chronology</SectionLabel><h2 id="log-title">Flight log<span className="accent">.</span></h2>
      <p>Five entries from the company record, in reverse chronological order.</p><div className="log-illustration"><OrbitalSketch /><span className="mono">Fig. 04 &nbsp; / &nbsp; Orbital arc study</span></div>
    </div>
    <div className="log-entries">{flightLog.map((item,i)=><details key={item.title} name="flight-entry" className="log-entry" open={i===1}><summary>
      <span className="log-date mono">{item.date}</span><span className="log-event"><small className="mono">{item.stamp}</small><strong>{item.title}</strong></span><span className="log-plus" aria-hidden="true" />
    </summary><div className="entry-note"><p>{item.text}</p><a href={item.source}>{item.credit} <Arrow size={14} /></a></div></details>)}</div>
  </div></section>;
}

function LocatorMap() {
  // Natural Earth 1:110m land, cropped to the peninsula; this is a coastline plate.
  const coast="M292 385L278 389L276 389L268 375L265 348L273 317L285 328L293 341L302 361L299 380Z M576 -9L576 186L567 193L547 207L537 205L525 200L532 177L528 160L514 138L516 131L505 129L493 113L487 104L486 94L483 85L476 74L459 73L461 81L455 91L447 88L445 91L440 89L433 87L430 94L418 94L396 98L397 112L387 123L361 136L341 158L327 170L309 182L309 191L300 195L284 202L276 203L270 217L274 242L275 257L268 275L267 307L258 308L250 322L255 329L239 334L233 347L226 352L209 335L200 308L193 289L187 280L178 262L173 239L170 227L154 201L146 165L141 141L141 118L137 100L111 112L98 109L75 87L84 80L78 73L57 57L44 52L39 38L25 24L-8 28L-9 28L-9 -9Z";
  return <figure className="map-plate"><div className="map-heading mono"><span><i className="fiducial" /> Ground stations</span><span>Map / IN—02</span></div>
    <svg viewBox="0 25 560 335" role="img" aria-label="Map of southern India, from Skyroot’s home in Hyderabad to the coastal launch site at Sriharikota.">
      <defs><pattern id="chart-grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0v48" stroke="#93a8a6" strokeWidth=".75" fill="none" /></pattern><pattern id="sea-dot" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1" cy="2" r=".65" fill="#839d9d" opacity=".6" /></pattern></defs>
      <path fill="#d4dfdd" d="M0 25h560v335H0z" /><path fill="url(#sea-dot)" d="M0 25h560v335H0z" />
      <path d={coast} fill="#eeeee3" stroke="#819795" strokeWidth="1.2" /><path fill="url(#chart-grid)" d="M0 25h560v335H0z" />
      <g fill="#596d6c" fontFamily="monospace" fontSize="9" letterSpacing="1.3"><text x="32" y="262" transform="rotate(-12 32 262)">ARABIAN SEA</text><text x="371" y="293" transform="rotate(-12 371 293)">BAY OF BENGAL</text></g>
      <path d="M243 175Q277 182 274 244" fill="none" stroke="#bd542e" strokeWidth="1.8" strokeDasharray="4 4" />
      <g stroke="#a9492d" fill="#f3ece0"><circle cx="243" cy="175" r="7" /><circle cx="274" cy="244" r="7" /></g><g fill="#ae472b"><circle cx="243" cy="175" r="3.4" /><circle cx="274" cy="244" r="3.4" /></g>
      <g fill="none" stroke="#6c7975" strokeWidth="1"><path d="m238 171-24-23h-85m150 93 20-18h94" /></g>
      <g fill="#263633" fontFamily="Arial,sans-serif" fontSize="16" fontWeight="600"><text x="127" y="141">Hyderabad</text><text x="301" y="216">Sriharikota</text></g>
      <g transform="translate(513 62)" fill="#405553" textAnchor="middle" fontFamily="monospace" fontSize="10"><text y="-8">N</text><path d="m0 0-4 16 4-3 4 3Z" /></g>
    </svg><figcaption className="mono"><span>17.39° N &nbsp; 78.49° E</span><span>Hyderabad, India</span></figcaption>
  </figure>;
}

export function Origins() {
  return <section id="origins" className="origins section-pad" aria-labelledby="origins-title"><div className="shell origins-grid">
    <div className="origins-copy"><SectionLabel number="03">Place of origin</SectionLabel><h2 id="origins-title">Built in<br /><em>Hyderabad</em><span className="accent">.</span></h2>
      <p>In 2018, Pawan Kumar Chandana and Naga Bharath Daka left ISRO to build small-satellite launch vehicles in the city they called home.</p>
      <p>They named the family after Vikram Sarabhai, the physicist who helped establish India’s space programme. Four years later, its first rocket flew from Sriharikota.</p>
      <a className="text-link" href="https://www.skyroot.in/about-skyroot">Meet the team at Skyroot <Arrow size={16} /></a>
    </div><LocatorMap />
  </div></section>;
}

export function Footer() {
  return <footer className="site-footer"><div className="shell"><div className="footer-main">
    <div><a className="brand footer-brand" href="#top"><ArchiveMark size={31} /><span className="brand-name">SKYROOT</span><span className="brand-edition mono">Flight Archive</span></a>
      <p>An independent tribute. Not affiliated with Skyroot Aerospace.</p></div>
    <nav aria-label="Credits and links"><a href="https://sumandr.dev/skyroot/">Reference story <Arrow size={14} /></a><a href="https://www.skyroot.in/">Official Skyroot <Arrow size={14} /></a><a href="#top">Back to top <Arrow direction="up" size={14} /></a></nav>
  </div><div className="footer-colophon mono"><span>Indian space series &nbsp; / &nbsp; Vol. 01</span><span>End of record <i /></span></div></div></footer>;
}
