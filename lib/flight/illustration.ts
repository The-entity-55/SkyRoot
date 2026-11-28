import * as T from "three";
import { anchor, dimensions, models, partNames, views, type Model, type Part, type View } from "./direction";
import { makeVehicle } from "./model";

const mix = T.MathUtils.lerp;
export interface Pin { model: Model; part: Part; x: number; y: number; strength: number }
export interface HeroDrift { x:number; y:number; roll:number; pitch:number; yaw:number; running:boolean }

function vapourTexture(jet: boolean) {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const fill = g.createRadialGradient(64,64,0,64,64,64);
  if (jet) {
    fill.addColorStop(0,"rgba(255,250,206,1)"); fill.addColorStop(.15,"rgba(255,226,137,.97)"); fill.addColorStop(.37,"rgba(255,159,60,.86)"); fill.addColorStop(.69,"rgba(247,113,34,.3)"); fill.addColorStop(1,"rgba(230,119,48,0)");
  } else {
    fill.addColorStop(0,"rgba(199,167,149,.85)"); fill.addColorStop(.38,"rgba(207,179,158,.68)"); fill.addColorStop(.71,"rgba(218,192,172,.30)"); fill.addColorStop(1,"rgba(229,209,194,0)");
  }
  g.fillStyle = fill; g.fillRect(0,0,128,128);
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; return tex;
}

function makePlume() {
  const group = new T.Group();
  const smoke = vapourTexture(false), glow = vapourTexture(true);
  function sprite(map: T.Texture) {
    const s = new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false})); group.add(s); return s;
  }
  const jet = sprite(glow), core = sprite(glow), puffs = Array.from({length: 22},() => sprite(smoke));
  function draw(flame: number, cloud: number, time: number, small: boolean) {
    group.visible = flame > .015; if (!group.visible) return;
    group.scale.setScalar(small ? .35 : 1);
    const pulse = 1 + Math.sin(time*11)*.038, length = (1.3 + 4.2 * flame)*pulse;
    jet.scale.set(.88*flame,length,1); jet.position.set(0,-length*.46,-.08); jet.material.opacity = flame;
    core.scale.set(.59*flame,1.65*flame,1); core.position.set(0,-.63*flame,.02); core.material.opacity = flame;
    puffs.forEach((p,i) => {
      const phase = (i/22 + time*.17) % 1, side = i%2 ? -1 : 1;
      const size = (1.02 + phase*2.8)*(.64+.36*cloud);
      p.scale.set(size*1.25,size,1);
      p.position.set(side*(.27 + phase*(2.8+cloud*2.8)), -.28-phase*.44+phase*phase*1.17 + Math.sin(i*3.4)*.39, -.3-Math.abs(Math.cos(i))*1.9);
      p.material.rotation = i*2.5+phase*.3; p.material.opacity = cloud * Math.sin(Math.PI*phase)*.76;
    });
  }
  return {group,draw};
}

function interpretation(view: View, model: Model): View | undefined {
  if (view.family) return {...view, model, shift: model === "vs" ? -2.9 : model === "v2" ? 3.55 : 0, yaw: model === "v2" ? .15 : -.17, lift: model === "v2" ? -.33 : model === "vs" ? .65 : 0};
  return view.model === model ? view : undefined;
}

export function createIllustration(canvas: HTMLCanvasElement, options: {pixelRatio?:number; capture?:boolean} = {}) {
  const gl = canvas.getContext("webgl2",{alpha:true,antialias:true,powerPreference:"low-power",preserveDrawingBuffer:!!options.capture});
  if (!gl) throw new Error("No WebGL2 context");
  const renderer = new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,preserveDrawingBuffer:!!options.capture});
  renderer.setPixelRatio(options.pixelRatio ?? 1); renderer.setClearColor(0x000000,0);
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-10,10,10,-10,.05,180);
  camera.position.z = 80; camera.updateMatrixWorld();
  const sky = new T.HemisphereLight(0xfbfaff,0x9aa6b9,1.72); scene.add(sky);
  const key = new T.DirectionalLight(0xfff4e8,1.72); key.position.set(-4,7,8); scene.add(key);
  const rim = new T.DirectionalLight(0xcbdbf6,.64); rim.position.set(5,2,-3); scene.add(rim);
  const fleet = Object.fromEntries(models.map(id => {
    const vehicle = makeVehicle(id), plume = makePlume(); vehicle.layers.first.group.add(plume.group); scene.add(vehicle.root);
    return [id,{...vehicle,plume}];
  })) as Record<Model,ReturnType<typeof makeVehicle> & {plume:ReturnType<typeof makePlume>}>;
  const point = new T.Vector3();
  function resize(w: number,h: number) {
    const width = Math.max(1,w), height = Math.max(1,h), spanX = 20*width/height;
    camera.left = -spanX*anchor; camera.right = spanX*(1-anchor); camera.updateProjectionMatrix(); renderer.setSize(width,height,false);
  }
  function draw(position: number, time = 0, drift?: HeroDrift) {
    const pos = T.MathUtils.clamp(position,0,views.length-1), index = Math.floor(pos);
    const from = views[index], to = views[Math.min(index+1,views.length-1)], t = T.MathUtils.smoothstep(pos-index,.065,.935);
    const opening = index === 0 ? 1-t : 0;
    sky.intensity = 1.72 + .27*opening; key.intensity = 1.72 + .65*opening; rim.intensity = .64 + 1.18*opening;
    const pins: Pin[] = []; let moving = false;
    for (const id of models) {
      const v = fleet[id], oldView = interpretation(from,id), newView = interpretation(to,id);
      const weight = mix(oldView ? 1 : 0,newView ? 1 : 0,t);
      v.root.visible = weight > .003; if (!v.root.visible) continue;
      const a = (oldView ?? newView)!, b = (newView ?? oldView)!;
      const span = Math.exp(mix(Math.log(a.span),Math.log(b.span),t)), scale = 20/span;
      const aim = mix(a.aim,b.aim,t), spread = mix(a.spread,b.spread,t), fan = mix(a.fan,b.fan,t);
      v.root.position.set(mix(a.shift,b.shift,t)*scale,mix(a.lift,b.lift,t)*scale + (1-weight)*23*(newView ? -1 : 1),0);
      v.root.scale.setScalar(scale); v.root.rotation.set(mix(a.pitch,b.pitch,t),mix(a.yaw,b.yaw,t),mix(a.roll,b.roll,t),"ZXY");
      if (id === "v2" && drift && opening > 0) {
        v.root.position.x += drift.x*20*opening; v.root.position.y -= drift.y*20*opening;
        v.root.rotation.x += drift.pitch*opening; v.root.rotation.y += drift.yaw*opening; v.root.rotation.z += drift.roll*opening;
        moving ||= drift.running;
      }
      v.stack.position.y = -aim;
      for (const part of partNames) {
        const layer = v.layers[part], d = dimensions[id][part], isNose = part === "left" || part === "right";
        const side = part === "left" ? -1 : 1;
        layer.group.position.set(isNose ? side*fan*1.51 : 0, id === "vs" ? 0 : d.base+d.step*spread,0);
        layer.group.rotation.set(0,isNose ? side*fan*.47 : 0,isNose ? -side*fan*.13 : 0);
        const washed = (s: View) => Number(!!s.focus && s.focus !== part && !(s.focus === "right" && part === "left"));
        layer.ghost.value = mix(washed(a),washed(b),t);
      }
      const fire = mix(a.flame,b.flame,t), smoke = mix(a.smoke,b.smoke,t);
      v.plume.draw(fire,smoke,time,id === "vs"); moving ||= fire > .02;
      v.root.updateMatrixWorld(true);
      for (const part of partNames) {
        const strength = mix(Number(a.pins.includes(part)),Number(b.pins.includes(part)),t)*weight;
        if (strength < .012) continue;
        const d = dimensions[id][part]; point.set(0,d.height*(part === "second" ? .26 : .53),0);
        v.layers[part].group.localToWorld(point); point.x += d.radius * scale + .25; point.project(camera);
        const x = (point.x+1)*50, y = (1-point.y)*50;
        if (y > -3 && y < 103) pins.push({model:id,part,x,y,strength});
      }
    }
    renderer.render(scene,camera); return {pins,moving};
  }
  function dispose() {
    const geometries = new Set<T.BufferGeometry>(), materials = new Set<T.Material>(), textures = new Set<T.Texture>();
    scene.traverse(obj => {
      if (obj instanceof T.Mesh) geometries.add(obj.geometry);
      if (obj instanceof T.Mesh || obj instanceof T.Sprite) for (const m of Array.isArray(obj.material) ? obj.material : [obj.material]) materials.add(m);
    });
    for (const m of materials) { if ("map" in m && m.map instanceof T.Texture) textures.add(m.map); m.dispose(); }
    for (const t of textures) t.dispose(); for (const g of geometries) g.dispose(); renderer.dispose();
  }
  return {draw,resize,dispose};
}
