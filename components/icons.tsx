export function Arrow({ direction = "up-right", size = 18 }: { direction?: "up-right" | "down-right" | "right" | "up" | "down"; size?: number }) {
  const rotation = { "up-right": -45, "down-right": 45, right: 0, up: -90, down: 90 }[direction];
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M4 12h15m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" transform={`rotate(${rotation} 12 12)`} /></svg>;
}

export function ArchiveMark({ size = 34 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="1.4" /><path d="M6 29 30 7 20 25l-4-1-10 5Z" fill="currentColor" /><path d="m7 34 12-9" stroke="currentColor" strokeWidth="1.3" /><circle cx="29" cy="29" r="1.7" fill="currentColor" /></svg>;
}

export function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label mono"><span>{number}</span><i aria-hidden="true" />{children}</div>;
}
