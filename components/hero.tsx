import type { ReactNode } from "react";
import { chapters } from "@/lib/chapters";
import { OpeningSky } from "./opening-sky";

export function Hero({ artwork, stats }: {artwork: ReactNode; stats: ReactNode}) {
  const opening = chapters[0];
  return <section id={opening.id} data-stop="0" className="story-panel opening" aria-labelledby="top-heading">
    <OpeningSky/>{artwork}
    <div className="opening-copy">
      <p className="kicker">{opening.eyebrow}</p><h1 id="top-heading">{opening.title}</h1>
      <p className="narrative">{opening.paragraphs?.[0]}</p>{stats}
      <div className="hero-controls"><a className="scroll-cue" href="#vikram-2"><i aria-hidden="true"/>Scroll</a>
        <button type="button" hidden className="motion-switch" aria-label="Pause hero animation" title="Pause hero animation"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path className="pause-glyph" d="M4 2.5h2.7v11H4zm5.3 0H12v11H9.3z"/><path className="play-glyph" d="M4.5 2.4 13 8l-8.5 5.6z"/></svg></button>
      </div>
    </div>
  </section>;
}
