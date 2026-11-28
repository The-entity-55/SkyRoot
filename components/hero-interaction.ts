"use client";

import type { HeroDrift } from "@/lib/flight/illustration";

const clamp = (n: number) => Math.min(1,Math.max(-1,n));

export function connectHero(hero: HTMLElement, wake: () => void) {
  const poster = hero.querySelector<HTMLImageElement>(".poster-image")!, surface = hero.querySelector<HTMLElement>(".poster-surface")!;
  const toggle = hero.querySelector<HTMLButtonElement>(".motion-switch")!, reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const mw = 144, mh = 108;
  let alpha: Uint8ClampedArray | undefined;
  let tracking = false, paused = false, entryX = 0, entryY = 0, wantedX = 0, wantedY = 0;
  let follow = 0, dx = 0, dy = 0, last = 0, clock = 0;

  // The local transparent plate provides an inexpensive, silhouette-accurate
  // hit target for both the WebGL model and the CSS fallback.
  function readMask() {
    if (!poster.naturalWidth) return;
    const c = document.createElement("canvas"); c.width=mw;c.height=mh;
    const ctx=c.getContext("2d"); if(!ctx)return;
    ctx.drawImage(poster,0,0,mw,mh);alpha=ctx.getImageData(0,0,mw,mh).data;
  }
  function hit(x:number,y:number) {
    if (!alpha || x<0 || y<0 || x>=1 || y>=1) return false;
    const px=Math.floor(x*mw), py=Math.floor(y*mh), radius=tracking ? 4 : 2;
    for (let j=Math.max(0,py-radius);j<=Math.min(mh-1,py+radius);j++) for (let i=Math.max(0,px-radius);i<=Math.min(mw-1,px+radius);i++) {
      if (alpha[(j*mw+i)*4+3]>105) return true;
    }
    return false;
  }
  function leave() {
    if (!tracking) return;
    tracking=false;wantedX=wantedY=0; hero.removeAttribute("data-tracking");
    hero.style.removeProperty("--steer-x");hero.style.removeProperty("--steer-y");hero.style.removeProperty("--steer-roll"); wake();
  }
  function move(e: PointerEvent) {
    if (paused || reduced.matches || e.pointerType === "touch" || !e.isPrimary) return;
    if (e.target instanceof Element && e.target.closest("a, button")) {leave();return;}
    const r=surface.getBoundingClientRect(); if (!r.width || !r.height || !hit((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)) {leave();return;}
    if (!tracking) {tracking=true;entryX=e.clientX;entryY=e.clientY;hero.setAttribute("data-tracking","");}
    wantedX=clamp((e.clientX-entryX)/(r.height*.105));wantedY=clamp((e.clientY-entryY)/(r.height*.105));
    hero.style.setProperty("--steer-x",`${r.height*(.008+wantedX*.018)}px`);hero.style.setProperty("--steer-y",`${r.height*(-.014+wantedY*.018)}px`);
    hero.style.setProperty("--steer-roll",`${.55+wantedX*1.5}deg`);wake();
  }
  function switchMotion() {
    paused=!paused;leave();hero.toggleAttribute("data-motion-paused",paused);
    const text=paused ? "Resume hero animation" : "Pause hero animation";toggle.setAttribute("aria-label",text);toggle.title=text;last=0;wake();
  }
  function preference() {toggle.hidden=reduced.matches;leave();last=0;wake();}
  function sample(now: number): HeroDrift | undefined {
    if (reduced.matches) return;
    const dt=last ? Math.min(.12,Math.max(0,(now-last)/1000)) : 0;last=now;
    if (!paused) {
      clock+=dt;const ease=1-Math.exp(-dt*7.5);
      follow+=(Number(tracking)-follow)*ease;dx+=(wantedX-dx)*ease;dy+=(wantedY-dy)*ease;
    }
    return {
      x: .0036*Math.sin(clock*.71) + .008*follow + .018*dx,
      y: .0055*Math.sin(clock*.87+.4) - .014*follow + .018*dy,
      roll: .011*Math.sin(clock*.76) - .012*follow - .027*dx,
      pitch: .011*Math.sin(clock*.57) + .049*dy,
      yaw: .045*Math.sin(clock*.56) + .115*dx,
      running: !paused,
    };
  }
  readMask();poster.addEventListener("load",readMask);hero.addEventListener("pointermove",move,{passive:true});hero.addEventListener("pointerleave",leave);window.addEventListener("blur",leave);
  reduced.addEventListener("change",preference);toggle.addEventListener("click",switchMotion);toggle.hidden=reduced.matches;
  const observer=new IntersectionObserver(([e])=>{hero.toggleAttribute("data-in-sky",e.isIntersecting);if(!e.isIntersecting)leave();});observer.observe(hero);
  return {sample,leave,dispose(){observer.disconnect();poster.removeEventListener("load",readMask);hero.removeEventListener("pointermove",move);hero.removeEventListener("pointerleave",leave);window.removeEventListener("blur",leave);reduced.removeEventListener("change",preference);toggle.removeEventListener("click",switchMotion);toggle.hidden=true;hero.removeAttribute("data-motion-paused");hero.removeAttribute("data-in-sky");leave();}};
}
