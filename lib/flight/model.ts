import * as T from "three";
import { dimensions, partNames, type Model, type Part } from "./direction";
import { paintedSkin } from "./livery";

export interface Layer { group: T.Group; ghost: {value: number} }
type Profile = [number, number][]; // [height, radius] of a display silhouette
const tau = 2 * Math.PI;

export function makeVehicle(id: Model) {
  const root = new T.Group(), stack = new T.Group(); root.add(stack);
  const d = dimensions[id];
  const layers = Object.fromEntries(partNames.map(key => {
    const group = new T.Group(); stack.add(group);
    return [key, {group, ghost: {value: 0}}];
  })) as Record<Part, Layer>;
  const texture = (paint: Parameters<typeof paintedSkin>[0], h: number, r: number) => paintedSkin(paint, id === "v2" ? "II" : "I", h, r);

  function material(part: Part, color: T.ColorRepresentation, map?: T.Texture, metalness = .04) {
    const mat = new T.MeshStandardMaterial({color, map: map ?? null, roughness: .64 - metalness * .42, metalness, side: T.DoubleSide});
    // A pale ink wash keeps neighbouring pieces legible without the sorting
    // artifacts of stacks of partly transparent cylindrical shells.
    mat.onBeforeCompile = shader => {
      shader.uniforms.uWash = layers[part].ghost;
      shader.fragmentShader = "uniform float uWash;\n" + shader.fragmentShader.replace("#include <colorspace_fragment>", "#include <colorspace_fragment>\n gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.838,.885,.935), uWash * .83);");
    };
    return mat;
  }
  function mesh(part: Part, geometry: T.BufferGeometry, mat: T.Material, y = 0) {
    const obj = new T.Mesh(geometry, mat); obj.position.y = y; layers[part].group.add(obj); return obj;
  }
  function lathe(part: Part, pts: Profile, mat: T.Material, start = 0, arc = tau) {
    const seg = arc < tau ? 48 : 88;
    const geo = new T.LatheGeometry(pts.map(([y,r]) => new T.Vector2(r,y)), seg, start, arc);
    const low = Math.min(...pts.map(p => p[0])), high = Math.max(...pts.map(p => p[0]));
    const uv = geo.getAttribute("uv");
    for (let i = 0; i <= seg; i++) for (let j = 0; j < pts.length; j++) uv.setXY(i*pts.length+j, (start + arc*i/seg)/tau, (pts[j][0]-low)/(high-low || 1));
    return mesh(part,geo,mat);
  }
  function band(part: Part, y: number, radius: number, height: number, color: string) {
    return mesh(part, new T.CylinderGeometry(radius,radius,height,72),material(part,color),y);
  }
  function bell(part: Part, r: number, length: number) {
    lathe(part, [[-length,r*.59],[-length+.03,r*.63],[-length*.91,r*.5],[-length*.45,r*.29],[-length*.13,r*.205],[-.025,r*.24],[.02,r*.24]], material(part,"#41444b",undefined,.33));
    band(part,-length+.012,r*.58,.025,"#292b30");
  }
  function shell(part: Part, paint: "name" | "maker", nozzle: number) {
    const {radius:r,height:h} = d[part];
    lathe(part, [[0,r*.86],[.025,r*.975],[.052,r],[h-.018,r],[h,r*.994]],material(part,"#fff",texture(paint,h,r)));
    lathe(part, [[h,r*.994],[h,r*.97],[h*.82,r*.968]],material(part,"#959da7",undefined,.18));
    band(part,h*.817,r*.968,.015,"#bbbfc4");
    bell(part,r,nozzle);
  }

  if (id === "vs") {
    const p = "first", r = .185, h = 4.92;
    lathe(p, [[.06,r*.9],[.095,r],[h,r]],material(p,"#fff",texture("small",h,r)));
    lathe(p, [[h,r],[5.1,r*.98],[5.42,r*.82],[5.7,r*.5],[5.98,.008]],material(p,"#e6e3df"));
    bell(p,r,.055);
    for (let i = 0; i < 4; i++) {
      const shape = new T.Shape(); shape.moveTo(r*.94,1.47); shape.lineTo(.62,.47); shape.lineTo(.62,-.055); shape.lineTo(r*.94,.15); shape.closePath();
      const fin = mesh(p,new T.ExtrudeGeometry(shape,{depth:.027,bevelEnabled:false}),material(p,"#e86411")); fin.rotation.y = i*Math.PI/2-.2;
    }
    return {root,stack,layers};
  }

  const a = d.first, b = d.shoulder;
  const r = a.radius, h = a.height;
  lathe("first", [[.04,r*.80],[.075,r*.965],[.19,r*.976],[h*.40,r],[h*.75,r],[h-.06,id === "v2" ? r*.92 : r],[h,id === "v2" ? r*.90 : r*.986]],material("first","#fff",texture("booster",h,r)));
  band("first",h-.013,id === "v2" ? r*.90 : r*.983,.026,"#d9d6d1");
  bell("first",r*1.17,.17);
  const lower = id === "v2" ? r*.91 : r, upper = d.second.radius;
  lathe("shoulder", [[0,lower],[.035,lower],[b.height-.07,upper],[b.height,upper],[b.height,upper*.97],[.07,lower*.96]],material("shoulder","#e8e3dd"));
  band("shoulder",.058,lower+.003,.032,"#c4c7c7");
  shell("second","name",id === "v2" ? 1.39 : .58);

  const ring = d.ring;
  lathe("ring", [[0,ring.radius*.987],[.018,ring.radius],[ring.height,ring.radius]],material("ring","#fff",texture("maker",ring.height,ring.radius)));
  lathe("ring", [[ring.height,ring.radius],[ring.height,ring.radius*.98],[0,ring.radius*.98],[0,ring.radius*.99]],material("ring","#9299a3",undefined,.16));
  shell("third",id === "v2" ? "maker" : "name",id === "v2" ? .40 : .21);
  if (id === "v1") {
    const {radius:r,height:h} = d.raman;
    shell("raman","maker",.30);
    for (let j=0;j<4;j++) {
      const orb = mesh("raman",new T.SphereGeometry(r*.224,28,18),material("raman","#9299a4",undefined,.7),h*.86);
      orb.position.x = Math.cos(j*Math.PI/2+.45)*r*.50; orb.position.z = Math.sin(j*Math.PI/2+.45)*r*.50;
    }
    for (let j=0;j<8;j++) {
      const tab = mesh("raman",new T.BoxGeometry(.056,.18,.05),material("raman","#c8c6c3"),.16);
      tab.position.x = r*Math.sin(j*Math.PI/4); tab.position.z = r*Math.cos(j*Math.PI/4); tab.rotation.y = j*Math.PI/4;
    }
  }

  const cargo = d.payload;
  const cradle = id === "v2" ? "#a26c4e" : "#d4cec7";
  lathe("payload", [[.01,cargo.radius*.83],[.05,cargo.radius*.87],[.24,cargo.radius*.66],[.285,cargo.radius],[.312,cargo.radius],[.312,.01]],material("payload",cradle,undefined,.28));
  const bh = cargo.height*.78, bw = cargo.radius*.99;
  const box = mesh("payload",new T.BoxGeometry(bw,bh,bw*.83),material("payload","#b27f2a",undefined,.38),.32+bh/2); box.rotation.y = -.54;
  const panel = mesh("payload",new T.PlaneGeometry(bw*.83*.96,bh*.96),material("payload","#172b54",undefined,.25),box.position.y);
  const offset = new T.Vector3(-bw/2-.002,0,0).applyAxisAngle(new T.Vector3(0,1,0),box.rotation.y);
  panel.position.x = offset.x; panel.position.z = offset.z; panel.rotation.y = box.rotation.y - Math.PI/2;
  mesh("payload",new T.SphereGeometry(bw*.13,24,12),material("payload","#a8abb4",undefined,.63),.30+bh);

  const nose = d.right, nr = nose.radius, nh = nose.height, neck = d.third.radius;
  const profile: Profile = [[0,neck],[.05,neck],[nh*.058,Math.min(nr,neck*1.015)],[nh*.105,id === "v2" ? nr*.86 : nr],[nh*.165,id === "v2" ? nr*.97 : nr],[nh*.19,nr],[nh*.49,nr],[nh*.58,nr*.987],[nh*.66,nr*.94],[nh*.74,nr*.855],[nh*.81,nr*.74],[nh*.87,nr*.615],[nh*.924,nr*.465],[nh*.967,nr*.304],[nh*.989,nr*.174],[nh*.998,nr*.073],[nh,.002]];
  for (const side of ["left","right"] as const) {
    const start = side === "right" ? 0 : Math.PI;
    lathe(side,profile,material(side,"#fff",texture("flag",nh,nr)),start,Math.PI);
    lathe(side,profile.map(([y,r]) => [y,Math.max(.001,r-.021)] as [number,number]).reverse(),material(side,"#a8acb2"),start,Math.PI);
    // Narrow edges make the split down the shell read at close range.
    for (const angle of [start,start+Math.PI]) {
      const shape = new T.Shape(); profile.forEach(([y,r],i) => { if (i === 0) shape.moveTo(r,y); else shape.lineTo(r,y); });
      for (const [y,r] of [...profile].reverse()) shape.lineTo(Math.max(.001,r-.023),y);
      const lip = mesh(side,new T.ShapeGeometry(shape),material(side,"#d6d5d1")); lip.rotation.y = angle-Math.PI/2;
    }
  }
  return {root,stack,layers};
}
