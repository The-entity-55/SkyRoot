import * as T from "three";

type Paint = "booster" | "name" | "maker" | "flag" | "small";

// Circumferential artwork for the display models. Canvas UVs keep the markings
// on the skin as the camera moves around it, including when the nose opens.
export function paintedSkin(kind: Paint, label: string, height: number, radius: number) {
  const canvas = document.createElement("canvas");
  const w = canvas.width = 768;
  const h = canvas.height = Math.min(2048, Math.max(160, Math.round(w * height / (Math.PI * 2 * radius))));
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#e9e5e0"; ctx.fillRect(0, 0, w, h);

  function column(text: string, x: number, top: number, bottom: number, size: number, color: string) {
    const letters = text.split("|");
    ctx.fillStyle = color; ctx.font = `400 ${size}px Arial, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    letters.forEach((c, i) => ctx.fillText(c, x, h * (top + (bottom - top) * i / Math.max(1, letters.length - 1))));
  }
  function flag(x: number, y: number, width: number) {
    const row = width * 2 / 9;
    ["#ef9833", "#fffaf2", "#268347"].forEach((color, i) => { ctx.fillStyle = color; ctx.fillRect(x - width / 2, y + (i - 1.5) * row, width, row + 1); });
    ctx.strokeStyle = "#192e65"; ctx.lineWidth = Math.max(1, width / 75); ctx.beginPath(); ctx.arc(x, y, row * .4, 0, 2 * Math.PI); ctx.stroke();
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + row * .39 * Math.cos(a), y + row * .39 * Math.sin(a)); ctx.stroke(); }
  }
  function maker(x: number, y: number, width: number, emblem: boolean) {
    ctx.save(); ctx.translate(x, y); ctx.scale(width / 160, width / 160); ctx.fillStyle = "#313435"; ctx.strokeStyle = "#313435"; ctx.lineWidth = 2.6;
    if (emblem) { ctx.beginPath(); ctx.moveTo(0,-67); ctx.lineTo(19,-59); ctx.lineTo(0,-43); ctx.lineTo(-19,-59); ctx.closePath(); ctx.moveTo(-16,-49); ctx.lineTo(-30,-31); ctx.lineTo(0,-43); ctx.lineTo(30,-31); ctx.lineTo(16,-49); ctx.stroke(); }
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = "21px Arial"; ctx.fillText("S K Y R O O T", 0, -10); ctx.font = "10px Arial"; ctx.fillText("A E R O S P A C E", 0, 8); ctx.restore();
  }

  // Cylinder UV 0/1 is the front seam. Continue the print across it.
  if (kind === "booster" || kind === "small") {
    const top = kind === "small" ? .53 : .15;
    const band = kind === "small" ? .052 : .085;
    for (const [i, color] of ["#c5c4c2", "#dfdcd6", "#f6ac32", "#fb7a1b", "#e95512", "#25479a", "#111e61"].entries()) {
      ctx.fillStyle = color; ctx.beginPath();
      for (let x = 0; x <= w; x += w / 32) {
        const tooth = Math.abs(((x / (w / 8) + .96) % 2) - 1);
        const y = h * (top + (i - 2) * band * .26 + band * tooth * (i > 4 ? 1.25 : 1));
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    }
    for (const dx of [-w, 0, w]) {
      if (kind === "booster") {
        column("I|N|D|I|A", dx - w * .038, .40, .83, w * .097, "#f4f3e9");
        column("S|K|Y|R|O|O|T", dx + w * .175, .39, .84, w * .075, "#f4f3e9");
      } else {
        column("S|K|Y|R|O|O|T", dx, .67, .91, w * .10, "#f5f4ef");
        column("V|I|K|R|A|M|S", dx + w * .04, .20, .45, w * .066, "#292b30"); flag(dx, h * .095, w * .20);
      }
    }
  } else {
    if (kind === "flag") {
      ctx.fillStyle = "rgba(88,97,108,.20)";
      for (const x of [0,w/2,w-1]) ctx.fillRect(x,0,1,h);
    }
    if (kind === "maker" && height > radius*3) {
      for (let i=0;i<8;i++) {
        const x = (i+.48)*w/8, y = h*.105;
        ctx.fillStyle = "#c9c6c1"; ctx.fillRect(x,y,w*.006,h*.019);
        ctx.fillStyle = "#f3f0ea"; ctx.fillRect(x+1,y,w*.004,h*.015);
      }
    }
    for (const dx of [-w, 0, w, w * .5]) {
      if (kind === "name") column(`V|I|K|R|A|M|${label}`, dx + w * .083, .16, .72, w * .074, "#34383b");
      if (kind === "maker") maker(dx + w * .035, h * .78, w * .31, h > 350);
      if (kind === "flag") flag(dx + w * .08, h * .54, w * .099);
    }
  }
  const tex = new T.CanvasTexture(canvas); tex.colorSpace = T.SRGBColorSpace; tex.wrapS = T.RepeatWrapping; tex.anisotropy = 4;
  return tex;
}
