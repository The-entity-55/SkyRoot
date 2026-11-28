// Make the atmospheric backdrop from seeded value noise. Run from the project root.
// The generated PNG is committed; this script is not part of the site build.
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";

const width = 1000, height = 680;
const mix = (a, b, t) => a + (b - a) * t;
const clamp = n => Math.max(0, Math.min(1, n));
const smooth = v => { const t = clamp(v); return t * t * (3 - 2 * t); };
const hash = (x, y) => { let h = Math.imul(x ^ 647, 374761393) + Math.imul(y, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j);
  return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
}
function fbm(x, y) {
  let n = 0, a = .51;
  for (let k = 0; k < 7; k++) { n += noise(x, y) * a; [x, y] = [x * 1.92 + y * .55 + 4.2, y * 1.92 - x * .55 + 9.6]; a *= .5; }
  return n;
}
const pixels = Buffer.alloc((width * 3 + 1) * height);
for (let j = 0; j < height; j++) for (let i = 0; i < width; i++) {
  const x = i / width, y = j / height;
  const warp = fbm(x * 3 + 10, y * 3 - 2);
  const billow = fbm(x * 5.8 + 1.6 * warp, y * 7.7 + warp * 3.4);
  const wisps = fbm(x * 5 + 32, y * 18 + x * 3);
  const altitude = .93 - .24 * x + .075 * Math.sin(8 * x + .7) + .09 * Math.sin(3.4 * x);
  const cloud = smooth((y - altitude + (billow - .48) * 1.12) * 7.2 + .30);
  const haze = clamp(.05 + .4 * y + .40 * smooth((wisps - .44) * 3));
  const k = j * (1 + width * 3) + i * 3 + 1;
  for (let c = 0; c < 3; c++) {
    const sky = mix([161,183,190][c], [232,237,232][c], haze);
    const vapour = mix([186,201,204][c], [253,251,242][c], smooth(billow * 1.8 - .35));
    pixels[k + c] = Math.round(mix(sky, vapour, cloud));
  }
}
const table = Array.from({length:256}, (_, i) => { let v = i; for (let j=0; j<8; j++) v = v & 1 ? 0xedb88320 ^ (v >>> 1) : v >>> 1; return v; });
const chunk = (name, bytes) => {
  const data = Buffer.concat([Buffer.from(name), bytes]); let crc = -1;
  for (const b of data) crc = (crc >>> 8) ^ table[(crc ^ b) & 255];
  const out = Buffer.alloc(data.length + 8); out.writeUInt32BE(bytes.length); data.copy(out, 4); out.writeUInt32BE((crc ^ -1) >>> 0, data.length + 4); return out;
};
const info = Buffer.alloc(13); info.writeUInt32BE(width); info.writeUInt32BE(height, 4); info[8] = 8; info[9] = 2;
mkdirSync("public/art", {recursive:true});
writeFileSync("public/art/atmosphere.png", Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]), chunk("IHDR", info), chunk("IDAT", deflateSync(pixels, {level:9})), chunk("IEND", Buffer.alloc(0))]));
