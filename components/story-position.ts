"use client";

export interface ReadingPosition { position: number; active: number; progress: number; y: number; pastStory: boolean }
type Listener = (reading: ReadingPosition) => void;
const listeners = new Set<Listener>();
let stop: (() => void) | undefined;
let last: ReadingPosition = {position:0,active:0,progress:0,y:0,pastStory:false};

// One passive scroll listener for both the reader controls and the model.
// Panel centres are measured only when layout changes (including font loads).
export function followStory(listener: Listener) {
  listeners.add(listener);
  if (!stop) {
    const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-stop]"));
    let centres: number[] = [], end = 0, raf = 0;
    function update() {
      raf = 0; if (!centres.length) return;
      const y = window.scrollY, eye = y + window.innerHeight/2;
      let i = 0; while (i+1 < centres.length && eye >= centres[i+1]) i++;
      const next = centres[i+1];
      const position = i + (next ? Math.max(0,Math.min(1,(eye-centres[i])/(next-centres[i]))) : 0);
      const progress = Math.max(0,Math.min(1,y/Math.max(1,document.documentElement.scrollHeight-window.innerHeight)));
      last = {position,active:Math.round(position),progress,y,pastStory:y >= end-1};
      listeners.forEach(fn=>fn(last));
    }
    function schedule() { if (!raf) raf = requestAnimationFrame(update); }
    function measure() {
      const rects = panels.map(el=>el.getBoundingClientRect());
      centres = rects.map(r=>r.top+window.scrollY+r.height/2);
      end = rects.length ? rects[rects.length-1].bottom+window.scrollY : 0;
      schedule();
    }
    const observer = new ResizeObserver(measure); panels.forEach(p=>observer.observe(p));
    window.addEventListener("scroll",schedule,{passive:true}); window.addEventListener("resize",measure);
    measure();
    stop = () => { observer.disconnect(); cancelAnimationFrame(raf); window.removeEventListener("scroll",schedule); window.removeEventListener("resize",measure); };
  }
  listener(last);
  return () => {listeners.delete(listener); if (!listeners.size) {stop?.(); stop=undefined;}};
}
