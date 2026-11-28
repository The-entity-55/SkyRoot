"use client";

import { useEffect, useRef, useState } from "react";
import type { Vehicle, VehicleId } from "@/lib/archive";
import type { PlatePose, PlateScene } from "@/lib/vehicle-scene";
import { RocketInk } from "./rocket-ink";

function InkView({ id, separated, launching }: { id:VehicleId; separated:boolean; launching:boolean }) {
  return <svg viewBox="0 0 520 450" className="ink-view" aria-hidden="true" focusable="false"><g transform={`translate(260 225) rotate(14) scale(${separated ? .49 : .58}) translate(0 -326)`}>
    {launching && <path d="M-15 651Q-14 694 1 755q7-42 14-104Z" fill="#de9254" />}
    <RocketInk vehicle={id} separated={separated} />
  </g></svg>;
}

function PlateIcon({ kind }: { kind: "rotate" | "split" | "launch" }) {
  return <svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "split" ? <path d="m4 6 5-3 5 3-5 3-5-3Zm0 5 5 3 5-3M4 9l5 3 5-3" /> : kind === "rotate" ? <path d="M5.4 13.4a5.8 5.8 0 1 1 8.2-1.1M5.2 9.8l.2 3.8 3.8-.4" /> : <path d="M4 14 13.5 4.5m-6.7 0h6.7v6.7" />}
  </svg>;
}

export function VehiclePlate({ vehicle, progress }: { vehicle:Vehicle; progress:number }) {
  const canvas=useRef<HTMLCanvasElement>(null), scene=useRef<PlateScene | null>(null);
  const [ready,setReady]=useState(false), [separated,setSeparated]=useState(false), [turning,setTurning]=useState(0);
  const [flight,setFlight]=useState<VehicleId | null>(null);
  const launching=flight===vehicle.id;
  const pose=useRef<PlatePose>({ id:vehicle.id, progress, separated, turning, launching });
  useEffect(()=>{
    pose.current={id:vehicle.id,progress,separated,turning,launching};scene.current?.update(pose.current);
  },[vehicle.id,progress,separated,turning,launching]);

  useEffect(()=>{
    const el=canvas.current;
    if(!el)return;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    let alive=true, nearby=false, loading=false, unavailable=false;
    async function mount(){
      if(!alive||!el||scene.current||loading||unavailable||!nearby||motion.matches)return;
      loading=true;
      try {
        const {createPlateScene}=await import("@/lib/vehicle-scene");
        if(!alive||motion.matches||!nearby)return;
        scene.current=createPlateScene(el,pose.current);
        unavailable=!scene.current;setReady(!!scene.current);
      } catch { unavailable=true;if(alive)setReady(false); } finally {loading=false;}
    }
    function stop(){scene.current?.dispose();scene.current=null;setReady(false);}
    function lost(event:Event){event.preventDefault();unavailable=true;stop();}
    function restored(){unavailable=false;void mount();}
    function preference(){if(motion.matches)stop();else void mount();}
    const observer=new IntersectionObserver(([entry])=>{
      nearby=entry.isIntersecting;scene.current?.setVisible(nearby);if(nearby)void mount();
    },{rootMargin:"120px 0px"});
    observer.observe(el);motion.addEventListener("change",preference);
    el.addEventListener("webglcontextlost",lost);el.addEventListener("webglcontextrestored",restored);
    return ()=>{alive=false;observer.disconnect();motion.removeEventListener("change",preference);el.removeEventListener("webglcontextlost",lost);el.removeEventListener("webglcontextrestored",restored);scene.current?.dispose();scene.current=null;};
  },[]);

  useEffect(()=>{
    if(!flight)return;
    const timer=window.setTimeout(()=>setFlight(null),2700);return()=>window.clearTimeout(timer);
  },[flight]);

  return <figure className="vehicle-plate" data-ready={ready} data-launching={launching} aria-label={`${vehicle.name}, ${separated ? "separated" : "assembled"} exterior study`}>
    <div className="plate-top mono"><span><i className="fiducial" /> Plate {vehicle.plate} / 03</span><span>{ready ? "3D study" : "Ink study"}</span></div>
    <div className="plate-dial" aria-hidden="true"><div /><i /><b /></div>
    <div className="plate-rig" aria-hidden="true"><div className="rig-art"><InkView id={vehicle.id} separated={separated} launching={launching} /><canvas ref={canvas} className="three-view" /></div></div>
    <div className="model-ident mono" aria-hidden="true">SR<span>/</span>{vehicle.plate}</div>
    <figcaption className="plate-bottom">
      <span className="plate-state mono" aria-live="polite">{launching ? (vehicle.id === "vikram-ii" ? "Planned flight · illustration" : "Liftoff · illustration") : `${vehicle.name} · ${separated ? "Separated" : "Assembled"}`}</span>
      <div className="plate-controls" aria-label="Vehicle illustration controls">
        <button type="button" aria-pressed={separated} disabled={launching} onClick={()=>setSeparated(v=>!v)}><PlateIcon kind="split" />Separate</button>
        {ready && <button type="button" aria-label="Rotate model" disabled={launching} onClick={()=>setTurning(v=>v+Math.PI/3)}><PlateIcon kind="rotate" />Rotate</button>}
        <button type="button" disabled={launching} onClick={()=>{setSeparated(false);setFlight(vehicle.id);}}><PlateIcon kind="launch" />{vehicle.id === "vikram-ii" ? "Preview ascent" : "Replay ascent"}</button>
      </div>
    </figcaption>
  </figure>;
}
