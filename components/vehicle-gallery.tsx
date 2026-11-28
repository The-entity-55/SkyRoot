"use client";

import { useEffect, useRef, useState } from "react";
import { vehicles } from "@/lib/archive";
import { Arrow, SectionLabel } from "./icons";
import { VehiclePlate } from "./vehicle-plate";
import { RocketInk } from "./rocket-ink";

export function VehicleGallery() {
  const track=useRef<HTMLDivElement>(null);
  const [position,setPosition]=useState({index:0,progress:.25});
  useEffect(()=>{
    const el=track.current;if(!el)return;
    const chapters=Array.from(el.querySelectorAll<HTMLElement>("article"));
    const plate=el.querySelector<HTMLElement>(".vehicle-plate")!;
    const compact=window.matchMedia("(max-width: 740px) and (min-height: 521px)");
    let frame=0;
    const measure=()=>{
      frame=0;
      const marker=compact.matches ? Math.min(innerHeight*.8,plate.getBoundingClientRect().bottom+innerHeight*.18) : innerHeight*.52;
      const boxes=chapters.map(ch=>ch.getBoundingClientRect());
      let index=0;for(let i=1;i<boxes.length;i++)if(boxes[i].top<=marker)index=i;
      const box=boxes[index];const progress=Math.round(Math.min(1,Math.max(0,(marker-box.top)/box.height))*48)/48;
      setPosition(old=>old.index===index&&old.progress===progress ? old : {index,progress});
    };
    const queue=()=>{if(!frame)frame=requestAnimationFrame(measure);};
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){window.addEventListener("scroll",queue,{passive:true});queue();}
      else window.removeEventListener("scroll",queue);
    },{rootMargin:"100px 0px"});
    observer.observe(el);window.addEventListener("resize",queue);queue();
    return()=>{observer.disconnect();window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue);cancelAnimationFrame(frame);};
  },[]);

  const current=vehicles[position.index];
  return <section id="vehicles" className="gallery section-pad" aria-labelledby="vehicle-title"><div className="shell">
    <SectionLabel number="01">Vehicle collection</SectionLabel>
    <div className="section-intro"><h2 id="vehicle-title">The Vikram family<span className="accent">.</span></h2><p>Three vehicles, named for Vikram Sarabhai. Scroll from the next mission back to the first.</p></div>
    <nav className="vehicle-jumps" aria-label="Jump to a vehicle">{vehicles.map(v=><a key={v.id} href={`#${v.id}`} aria-current={current.id===v.id ? "location" : undefined}><span className="mono">{v.plate}</span>{v.name}</a>)}</nav>
    <div className="gallery-track" ref={track}>
      <VehiclePlate vehicle={current} progress={position.progress} />
      <div className="vehicle-chapters">{vehicles.map((v,i)=><article className="vehicle-chapter" key={v.id} id={v.id} aria-labelledby={`${v.id}-title`}>
        <div className="vehicle-tag mono"><span className={`status-dot ${i===0 ? "planned" : ""}`} />{v.status}<span className="tag-divider">/</span>{v.year}{i===0 ? " target" : ""}</div>
        <h3 id={`${v.id}-title`}>{v.name}</h3><p className="vehicle-subtitle">{v.subtitle}</p><p className="vehicle-description">{v.description}</p>
        <noscript><svg viewBox="-170 -30 340 730" className="no-script-art" role="img" aria-label={`${v.name} exterior illustration`}><RocketInk vehicle={v.id} /></svg></noscript>
        <dl className="vehicle-facts">{v.facts.map(([k,value])=><div key={k}><dt>{k}</dt><dd>{value}</dd></div>)}</dl>
        <a className="text-link" href={i+1<vehicles.length ? `#${vehicles[i+1].id}` : "#flight-log"}>{i+1<vehicles.length ? `Next: ${vehicles[i+1].name}` : "Read the flight log"} <Arrow direction="down-right" size={16} /></a>
      </article>)}</div>
    </div>
    <noscript><style>{`.vehicle-plate{display:none!important}.gallery-track{display:block!important}.vehicle-chapter{scroll-margin-top:80px!important}.no-script-art{width:100%;height:280px}`}</style></noscript>
  </div></section>;
}
