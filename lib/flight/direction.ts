// Display proportions and camera coordinates, in arbitrary illustration units.
export const partNames = ["first", "shoulder", "second", "ring", "third", "raman", "payload", "left", "right"] as const;
export type Part = (typeof partNames)[number];
export type Model = "v2" | "v1" | "vs";
export const models: readonly Model[] = ["v2", "v1", "vs"];
export const anchor = 0.42;

export interface Piece { base: number; height: number; radius: number; step: number }
export function proportions(model: Model): Record<Part, Piece> {
  const two = model === "v2";
  const heights = two ? [8.05, 1.52, 3.45, .48, 3.15, 0, 1.76, 3.75] : [7.5, .67, 2.68, .43, 1.44, 1.06, 1.68, 3.23];
  const widths = two ? [.72, .72, .62, .62, .62, 0, .51, .87] : [.73, .73, .73, .73, .73, .73, .64, .74];
  let base = 0, step = 0;
  const pieces = {} as Record<Part, Piece>;
  for (let i = 0; i < 7; i++) {
    pieces[partNames[i]] = {base, height: heights[i], radius: widths[i], step};
    if (heights[i]) { if (i < 6) base += heights[i]; step++; }
  }
  pieces.left = pieces.right = {base, height: heights[7], radius: widths[7], step};
  return pieces;
}

export const dimensions = { v2: proportions("v2"), v1: proportions("v1"), vs: proportions("vs") };
export interface View {
  model: Model; span: number; aim: number; spread: number; fan: number;
  pitch: number; roll: number; yaw: number; shift: number; lift: number;
  flame: number; smoke: number; focus?: Part; pins: readonly Part[]; family?: boolean;
}
const view = (model: Model, values: Partial<View> = {}): View => ({model, span: model === "vs" ? 8.3 : 23.5, aim: model === "vs" ? 2.96 : 9.9, spread: 0, fan: 0, pitch: .065, roll: 0, yaw: -.16, shift: 0, lift: 0, flame: 0, smoke: 0, pins: [], ...values});

function detail(model: "v2" | "v1", part: Part, span: number, options: Partial<View> = {}): View {
  const p = dimensions[model][part];
  const spread = part === "left" || part === "right" ? 1.6 : 1.15;
  const aim = p.base + p.step * spread + p.height * .45;
  return view(model, {spread, aim, span, focus: part, pins: [part], pitch: part === "ring" || part === "payload" || part === "raman" ? .27 : .092, fan: p.step >= dimensions[model].payload.step ? 1 : 0, ...options});
}
const exploded = (model: "v2" | "v1") => view(model, {span: 34.6, aim: 14.9, spread: 1.23, fan: .81, pitch: .135, pins: ["first", "shoulder", "second", "ring", "third", ...(model === "v1" ? ["raman" as const] : []), "payload", "right"]});
const ignition = (model: Model) => view(model, {span: model === "vs" ? 8.8 : 23.5, aim: model === "vs" ? 2.1 : 8.0, flame: .92, smoke: .87});
const ascent = (model: Model) => view(model, {span: model === "vs" ? 12.5 : 33, aim: model === "vs" ? .3 : 2.2, lift: model === "vs" ? 3.5 : 7.9, roll: -.018, flame: 1, smoke: .18});

export const views: readonly View[] = [
  // Opening portrait: the camera sits high on the assembled vehicle. The
  // fairing enters from the lower left and points into the clear upper sky.
  view("v2", {span: 11.6, aim: 17.12, roll: -.474, pitch: .043, yaw: -.26}),
  view("v2", {roll: -.125, yaw: .18, span: 22.2, aim: 10.0}),
  detail("v2", "first", 10.1, {pitch: .1}), detail("v2", "second", 6.8),
  detail("v2", "ring", 4.05), detail("v2", "third", 5.6), detail("v2", "payload", 3.55), detail("v2", "right", 5.9),
  exploded("v2"), view("v2"), ignition("v2"), ascent("v2"),
  view("v1", {roll: -.07, yaw: .11, span: 21.7, aim: 8.45}),
  detail("v1", "first", 9.1), detail("v1", "second", 4.75), detail("v1", "ring", 3.75),
  detail("v1", "third", 3.7), detail("v1", "raman", 3.37), detail("v1", "payload", 3.4), detail("v1", "right", 5.65),
  exploded("v1"), view("v1", {span: 20.2, aim: 8.55}), ignition("v1"), ascent("v1"),
  view("vs"), ignition("vs"), ascent("vs"), view("vs", {span: 8.65, aim: 2.84, roll: -.025}),
  view("v1", {family: true, span: 25.3, aim: 9.15}),
];

export function annotation(model: Model, part: Part): readonly [string, string] {
  const two = model === "v2";
  switch (part) {
    case "first": return ["Stage 1 · Kalam-1200", two ? "Solid · carried over" : "Solid first stage"];
    case "shoulder": return ["Interstage 1/2", two ? "Tapered shoulder" : "Lower interstage"];
    case "second": return ["Stage 2 · Kalam-250", two ? "Solid · carried over" : "Solid second stage"];
    case "ring": return ["Interstage 2/3", "Separation system"];
    case "third": return two ? ["Stage 3 · Dhawan", "Cryogenic upper stage"] : ["Stage 3 · Kalam-100", "Solid upper stage"];
    case "raman": return ["Stage 4 · Raman", "Liquid · restartable"];
    case "payload": return ["Payload", `Up to ${two ? 900 : 350} kg to LEO`];
    default: return [two ? "Hammerhead fairing" : "Payload fairing", two ? "Wider than the rocket" : "Carbon-composite clamshell"];
  }
}
