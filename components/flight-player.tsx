"use client";

import { useEffect, useRef } from "react";
import { annotation } from "@/lib/flight/direction";
import type { createIllustration } from "@/lib/flight/illustration";
import { followStory, type ReadingPosition } from "./story-position";
import { connectHero } from "./hero-interaction";

export function FlightPlayer() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stage = frame.current, opening = stage?.parentElement?.querySelector<HTMLElement>(".opening");
    if (!stage || !opening) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const surface = document.createElement("div"), canvas = document.createElement("canvas"), pins = document.createElement("div");
    surface.className = "drawing-surface live-surface"; pins.className = "pins"; surface.append(canvas,pins); stage.append(surface);
    const labels = new Map<string,HTMLDivElement>();
    let viewer: ReturnType<typeof createIllustration> | undefined, loading = false, failed = false, alive = true;
    let raf = 0, lastTime = 0, changed = true, width = 0, height = 0;
    let reading: ReadingPosition = {position:0,active:0,progress:0,y:0,pastStory:false};

    function reset() {
      cancelAnimationFrame(raf); raf = 0; width = height = 0;
      stage!.removeAttribute("data-on");
    }
    function schedule() { if (alive && viewer && !reduced.matches && !document.hidden && !raf && !reading.pastStory) raf = requestAnimationFrame(render); }
    function render(now: number) {
      raf = 0; if (!viewer || !alive || reduced.matches || document.hidden || reading.pastStory) return;
      if (!changed && now-lastTime < 32) {schedule();return;}
      lastTime = now; changed = false;
      const w = surface.clientWidth, h = surface.clientHeight;
      if (!w || !h) return;
      if (w !== width || h !== height) {width=w;height=h;viewer.resize(w,h);}
      const position = reading.position;
      const {pins: markers, moving} = viewer.draw(position,now/1000,position < 1 ? hero.sample(now) : undefined);
      const shown = new Set<string>();
      for (const p of markers) {
        const key = `${p.model}-${p.part}`; shown.add(key);
        let el = labels.get(key);
        if (!el) {
          const [title,sub] = annotation(p.model,p.part);
          el = document.createElement("div"); el.className = "pin";
          const text = document.createElement("span"), name = document.createElement("b"), detail = document.createElement("small");
          name.textContent=title;detail.textContent=sub;text.append(name,detail);el.append(document.createElement("i"),text);pins.append(el);labels.set(key,el);
        }
        el.hidden=false; el.style.left=`${p.x}%`; el.style.top=`${p.y}%`;el.style.opacity=String(p.strength);
      }
      labels.forEach((el,key)=>{if(!shown.has(key))el.hidden=true;});
      pins.classList.toggle("many-pins",markers.length>2);
      stage!.toggleAttribute("data-on",true);
      if (moving) schedule();
    }
    function resize() {changed=true;schedule();}
    const hero = connectHero(opening,schedule);
    const observer = new ResizeObserver(resize); observer.observe(surface);
    async function start() {
      if (loading || failed || viewer || !alive || reduced.matches || document.hidden) return;
      loading = true;
      try {
        const {createIllustration} = await import("@/lib/flight/illustration");
        if (!alive || reduced.matches) return;
        viewer = createIllustration(canvas,{pixelRatio:Math.min(devicePixelRatio || 1,1.5)}); changed=true;schedule();
      } catch {failed=true;reset();} finally {loading=false;}
    }
    function preference() {reset();if(!reduced.matches){changed=true;if(viewer)schedule();else void start();}}
    function visibility() {if(document.hidden){cancelAnimationFrame(raf);raf=0;}else{void start();resize();}}
    function lost(e: Event) {e.preventDefault();reset();viewer?.dispose();viewer=undefined;failed=true;}
    function restored() {failed=false;void start();}
    const unfollow = followStory(value=>{
      if (reading.position < 1 || value.position < 1) stage.style.setProperty("--opening-weight",String(Math.max(0,1-value.position)));
      reading=value;if(value.active!==0)hero.leave();changed=true;schedule();
    });
    reduced.addEventListener("change",preference); document.addEventListener("visibilitychange",visibility);
    canvas.addEventListener("webglcontextlost",lost);canvas.addEventListener("webglcontextrestored",restored);
    // First paint is the matching exported illustration, including on slow GPUs.
    const idle = window.setTimeout(()=>{void start();},120);
    return () => {alive=false;clearTimeout(idle);unfollow();observer.disconnect();hero.dispose();reduced.removeEventListener("change",preference);document.removeEventListener("visibilitychange",visibility);canvas.removeEventListener("webglcontextlost",lost);canvas.removeEventListener("webglcontextrestored",restored);reset();surface.remove();viewer?.dispose();};
  },[]);
  return <div ref={frame} className="live-frame" aria-hidden="true"/>;
}
