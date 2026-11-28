"use client";

import { useEffect, useRef } from "react";
import { ArchiveMark, Arrow } from "./icons";

const links = [["Vehicles", "#vehicles"], ["Flight log", "#flight-log"], ["Origins", "#origins"]] as const;

export function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", escape); };
  }, []);
  return <header className="site-header"><div className="shell header-inner">
    <a className="brand" href="#top" aria-label="Skyroot Flight Archive, back to top"><ArchiveMark /><span className="brand-name">SKYROOT</span><span className="brand-edition mono">Flight Archive</span></a>
    <nav aria-label="Main navigation" className="desktop-nav">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
    <a className="official-link desktop-official" href="https://www.skyroot.in/">Official site <Arrow size={15} /></a>
    <details className="mobile-menu" ref={menu}><summary>Index <span className="menu-lines" aria-hidden="true" /></summary>
      <nav aria-label="Mobile navigation" onClick={(e) => { if ((e.target as Element).closest("a") && menu.current) menu.current.open = false; }}>
        {links.map(([label, href], i) => <a href={href} key={href}><span className="mono">0{i + 1}</span>{label}<Arrow direction="down-right" size={17} /></a>)}
        <a href="https://www.skyroot.in/">Official Skyroot site <Arrow size={16} /></a>
      </nav>
    </details>
  </div></header>;
}
