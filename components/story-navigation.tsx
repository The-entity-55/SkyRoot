"use client";

import { useEffect, useRef, useState } from "react";
import { chapters } from "@/lib/chapters";
import { OutArrow, SkyrootBrand } from "./skyroot-brand";
import { followStory } from "./story-position";

const missions = [
  ["Vikram-2", "Next · target 2027", "#vikram-2"],
  ["Mission Aagaman", "Vikram-1 · reached orbit, 2026", "#aagaman-ignition"],
  ["Mission Prarambh", "Vikram-S · first flight, 2022", "#prarambh-ignition"],
] as const;

function MissionLinks() { return missions.map(([name,desc,href])=><a className="mission-choice" key={href} href={href}><b>{name}</b><small>{desc}</small></a>); }
function OutsideLink({path, children}: {path: string; children: React.ReactNode}) {return <a className="nav-link" href={`https://www.skyroot.in/${path}`} target="_blank" rel="noopener noreferrer">{children} <OutArrow/></a>;}
function ContactLink() {return <a className="orbit-button" href="https://www.skyroot.in/contact" target="_blank" rel="noopener noreferrer">Get to orbit <span aria-hidden="true">→</span></a>;}

export function StoryNavigation() {
  const header = useRef<HTMLElement>(null), fill = useRef<HTMLSpanElement>(null);
  const [index,setIndex] = useState(0);
  useEffect(()=>{
    const mast = header.current; if (!mast) return;
    let lastY=window.scrollY;
    const unfollow = followStory(({active,progress,y})=>{
      setIndex(old=>old===active ? old : active);
      if(fill.current)fill.current.style.transform=`scaleX(${progress})`;
      if (y < 80 || y < lastY-5) mast.removeAttribute("data-away");
      else if (y > lastY+5 && y > 140) mast.setAttribute("data-away","");
      if (Math.abs(y-lastY)>5) lastY=y;
    });
    function close(event: PointerEvent | KeyboardEvent | MouseEvent) {
      const menu = mast!.querySelector<HTMLDetailsElement>("details[open]"); if(!menu)return;
      if(event.type === "keydown") {if ((event as KeyboardEvent).key !== "Escape") return; menu.querySelector("summary")?.focus();}
      else if(event.type === "pointerdown" && menu.contains(event.target as Node))return;
      else if(event.type === "click" && !(event.target as Element).closest("a"))return;
      menu.open=false;
    }
    function blur(event: FocusEvent) {const open = mast!.querySelector<HTMLDetailsElement>("details[open]"); if(open && event.relatedTarget && !open.contains(event.relatedTarget as Node))open.open=false;}
    document.addEventListener("pointerdown",close);document.addEventListener("keydown",close);mast.addEventListener("click",close);mast.addEventListener("focusout",blur);
    return()=>{unfollow();document.removeEventListener("pointerdown",close);document.removeEventListener("keydown",close);mast.removeEventListener("click",close);mast.removeEventListener("focusout",blur);};
  },[]);
  return <>
    <div className="read-progress" aria-hidden="true"><span ref={fill}/></div>
    <header className="masthead" ref={header}>
      <div className="mast-identity"><a className="brand-link" href="#top" aria-label="Skyroot, back to the start"><SkyrootBrand/><span className="brand-sub">the story, rocket by rocket</span></a>
        <span className="chapter-count"><b>{String(index+1).padStart(2,"0")}</b> / {chapters.length}<span> · {chapters[index].nav}</span></span>
      </div>
      <nav className="desktop-nav" aria-label="Main"><details className="missions-menu"><summary className="nav-link">Missions <i className="chevron"/></summary>
        <div className="menu-sheet"><p className="menu-label">Missions</p><MissionLinks/></div></details>
        <a className="nav-link" href="#the-family">About</a><OutsideLink path="newsroom">Newsroom</OutsideLink><OutsideLink path="careers">Careers</OutsideLink><ContactLink/>
      </nav>
      <details className="small-menu"><summary aria-label="Navigation menu"><span>Menu</span><i/></summary><nav className="menu-sheet" aria-label="Mobile navigation"><p className="menu-label">Missions</p><MissionLinks/>
        <div className="small-links"><a className="nav-link" href="#the-family">About</a><OutsideLink path="newsroom">Newsroom</OutsideLink><OutsideLink path="careers">Careers</OutsideLink></div>
        <label className="chapter-picker">Story chapters<select value={chapters[index].id} onChange={e=>{const choice=e.currentTarget.value;const menu=e.currentTarget.closest("details");if(menu){menu.open=false;menu.querySelector("summary")?.focus();}window.location.hash=choice;}}>{chapters.map((c,i)=><option value={c.id} key={c.id}>{String(i+1).padStart(2,"0")} · {c.nav}</option>)}</select></label><ContactLink/>
      </nav></details>
    </header>
    <nav className="chapter-rail" aria-label="Story chapters" data-opening={index===0 ? "" : undefined}>{chapters.map((c,i)=><a href={`#${c.id}`} key={c.id} aria-label={c.nav} data-major={i===0 || c.eyebrow.startsWith("Chapter") ? "" : undefined} aria-current={index===i ? "step" : undefined}><span>{c.nav}</span><i/></a>)}</nav>
  </>;
}
