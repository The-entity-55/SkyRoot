import Image from "next/image";
import { chapters, type Pair } from "@/lib/chapters";
import { annotation, views, type Part } from "@/lib/flight/direction";
import plates from "@/lib/flight/plates.json";
import { OutArrow, SkyrootBrand } from "./skyroot-brand";
import { Hero } from "./hero";

export function Stats({ entries, variant = "" }: { entries: readonly Pair[]; variant?: string }) {
  return <dl className={`stats ${variant}`}>{entries.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>;
}

function Poster({ index }: {index: number}) {
  const markers = (plates as {part:Part;x:number;y:number}[][])[index] ?? [];
  return <div className="poster-window" aria-hidden="true"><div className="drawing-surface poster-surface">
    <Image className="poster-image" src={`/plates/${chapters[index].id}.webp`} width={1200} height={900} alt="" unoptimized loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : undefined} />
    <div className={markers.length > 2 ? "pins many-pins" : "pins"}>{markers.map(({part,x,y}) => {
      const [name, sub] = annotation(views[index].model,part);
      return <div key={part} className="pin" style={{left:`${x}%`,top:`${y}%`}}><i/><span><b>{name}</b><small>{sub}</small></span></div>;
    })}</div>
  </div></div>;
}

export function ChapterCards() {
  return chapters.map((c, i) => {
    if (i === 0) return <Hero key={c.id} artwork={<Poster index={i}/>} stats={<Stats entries={c.stats ?? []} variant="inline-stats opening-stats"/>}/>;
    return <section key={c.id} id={c.id} data-stop={i} className="story-panel" aria-labelledby={`${c.id}-heading`}>
      <Poster index={i}/>
      <div className="chapter-copy">
        <p className={`kicker${c.eyebrow.startsWith("Chapter") ? " chapter-number" : ""}`}>{c.eyebrow}</p>
        <h2 id={`${c.id}-heading`}>{c.title}</h2>
        {c.paragraphs?.map(text => <p className="narrative" key={text}>{text}</p>)}
        {c.stats && <Stats entries={c.stats} variant="card-stats"/>}
        {c.facts && <ul className="detail-list">{c.facts.map(f => <li key={f}>{f}</li>)}</ul>}
        {c.timeline && <ol className="date-list">{c.timeline.map(([date, text]) => <li key={date}><span>{date}</span>{text}</li>)}</ol>}
        {c.note && <p className="card-note">{c.note}</p>}
        {c.closing && <p className="narrative closing">{c.closing}</p>}
      </div>
    </section>;
  });
}

const footerLinks = [
  ["Rockets", [["Vikram-2", "#vikram-2"], ["Vikram-1", "#vikram-1"], ["Vikram-S", "#vikram-s"], ["The family", "#the-family"]]],
  ["Launches", [["Mission Aagaman", "#aagaman-ignition"], ["Mission Prarambh", "#prarambh-ignition"], ["Vikram-2 preview", "#v2-preview"]]],
  ["Skyroot", [["skyroot.in", "https://www.skyroot.in/"], ["Newsroom", "https://www.skyroot.in/newsroom"], ["Careers", "https://www.skyroot.in/careers"]]],
  ["Sources", [["Wikipedia", "https://en.wikipedia.org/wiki/Skyroot_Aerospace"], ["IEEE Spectrum", "https://spectrum.ieee.org/skyroot-aerospace-vikram-1-launch"], ["CNBC", "https://www.cnbc.com/2026/07/18/indias-skyroot-launches-first-private-orbital-rocket-mission.html"]]],
] as const;

export function StoryFooter() {
  return <footer className="footer-wrap"><div className="sky-footer">
    <div className="footer-top"><div className="footer-intro"><a href="#top" aria-label="Skyroot, back to the start"><SkyrootBrand/></a>
      <p>A scroll-through story of India’s first private company to reach orbit, told rocket by rocket, newest to oldest.</p>
      <Stats entries={[["Rockets","3"],["Flown","2"],["In orbit","2026"],["Next","2027"]]} variant="inline-stats footer-stats"/>
    </div><nav className="footer-links" aria-label="Footer navigation">{footerLinks.map(([title, links]) => <div key={title}><h3>{title}</h3>{links.map(([name, href]) => <a key={name} href={href} target={href.startsWith("https") ? "_blank" : undefined} rel={href.startsWith("https") ? "noopener noreferrer" : undefined}>{name}{href.startsWith("https") && <OutArrow/>}</a>)}</div>)}</nav></div>
    <div className="footer-watermark" aria-hidden="true">SKYROOT</div>
    <div className="footer-base"><p>Unofficial educational project, not affiliated with Skyroot Aerospace. A reconstruction of <a href="https://sumandr.dev/skyroot/">the original scroll story</a>, with illustrated Vikram vehicles brought to life in Three.js.</p><a className="orbit-button" href="#top">Back to top <span aria-hidden="true">↑</span></a></div>
  </div></footer>;
}
