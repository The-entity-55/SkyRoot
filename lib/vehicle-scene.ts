import * as T from "three";
import type { VehicleId } from "./archive";

export type PlatePose = { id: VehicleId; separated: boolean; turning: number; progress: number; launching: boolean };
export type PlateScene = { update: (pose: PlatePose) => void; setVisible: (visible: boolean) => void; dispose: () => void };

// Original exterior display miniatures. All dimensions are arbitrary illustration units.
function miniature(id: VehicleId) {
  const small = id === "vikram-s", wide = id === "vikram-ii";
  const r = small ? .28 : .38, neck = wide ? .32 : r, shoulder = wide ? .49 : small ? .28 : .40;
  const root = new T.Group();
  const layers = Array.from({length:4}, () => new T.Group());
  root.add(...layers);
  const enamel = new T.MeshStandardMaterial({ color: 0xe9e8dd, roughness: .58, metalness: .06 });
  const alloy = new T.MeshStandardMaterial({ color: 0xa0adaf, roughness: .39, metalness: .30 });
  const carbon = new T.MeshStandardMaterial({ color: 0x28373c, roughness: .6, metalness: .12 });
  const copper = new T.MeshStandardMaterial({ color: 0xc3623c, roughness: .6, metalness: .12 });
  const mesh = (group: T.Group, geo: T.BufferGeometry, mat: T.Material, y = 0) => {
    const item = new T.Mesh(geo, mat); item.position.y = y; group.add(item); return item;
  };
  const tube = (g:T.Group, a:number, b:number, radius:number, mat:T.Material, top = radius) => mesh(g, new T.CylinderGeometry(top, radius, b-a, 64), mat, (a+b)/2);
  const lathe = (g:T.Group, points:number[][], mat:T.Material) => mesh(g, new T.LatheGeometry(points.map(([y,radius]) => new T.Vector2(radius,y)), 64), mat);
  const seam = (g:T.Group,y:number,radius:number,thickness=.022,mat=alloy) => tube(g,y-thickness/2,y+thickness/2,radius+.004,mat);

  // Printed wraps: a label is ink, not raised geometry. Print each on both sides of the model.
  function wrap(g:T.Group, y:number, height:number, radius:number, label:"name"|"maker"|"flag") {
    const canvas=document.createElement("canvas"); canvas.width=1024; canvas.height=Math.round(1024 * height/(2*Math.PI*radius));
    const ctx=canvas.getContext("2d"); if (!ctx) return;
    const w=canvas.width,h=canvas.height;
    for (const x of [w*.5,w*.024,w*1.024]) {
      ctx.save(); ctx.translate(x,h*.5); ctx.textAlign="center"; ctx.textBaseline="middle";
      if (label === "name") {
        ctx.rotate(-Math.PI/2); ctx.font=`600 ${Math.round(w*.073)}px Arial`; ctx.fillStyle="#28393f";
        ctx.fillText(wide ? "V I K R A M - I I" : small ? "V I K R A M - S" : "V I K R A M - I",0,0,h*.8);
      } else if (label === "maker") {
        ctx.fillStyle="#36464d";ctx.beginPath();ctx.moveTo(-49,-13);ctx.lineTo(43,-77);ctx.lineTo(0,-14);ctx.lineTo(-16,-19);ctx.closePath();ctx.fill();
        ctx.font="bold 26px Arial";ctx.fillText("SKYROOT",0,11);ctx.font="13px monospace";ctx.fillText("A E R O S P A C E",0,38);
      } else {
        const fw=w*.126, row=fw*2/9;
        ["#d6813e","#fff9e8","#407955"].forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(-fw/2,(i-1.5)*row,fw,row);});
        ctx.strokeStyle="#264866";ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,0,row*.39,0,Math.PI*2);ctx.stroke();
        ctx.font="16px monospace";ctx.fillStyle="#36464c";ctx.fillText("I N D I A",0,row*2.35);
      }
      ctx.restore();
    }
    const texture=new T.CanvasTexture(canvas); texture.colorSpace=T.SRGBColorSpace;
    const material=new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
    const geo=new T.CylinderGeometry(radius+.0025,radius+.0025,height,64,1,true); geo.rotateY(Math.PI);
    mesh(g,geo,material,y);
  }

  const [base, body, upper, cap] = layers;
  lathe(base,[[-3.25,0],[-3.25,r*.62],[-3.18,r*.60],[-3.05,r*.35],[-2.91,r*.45]],carbon);
  tube(base,-3.02,-2.80,r*.76,alloy,r*.85);
  tube(body,-2.81,.10,r,enamel);
  seam(body,-2.75,r,.09,carbon); seam(body,-2.48,r,.10,small?copper:carbon); seam(body,-2.39,r,.017); seam(body,-.25,r,.024);
  const checkY=-2.65, count=24;
  for(let i=0;i<count;i+=2) {
    mesh(body,new T.CylinderGeometry(r+.003,r+.003,.052,3,1,true,Math.PI*2*i/count,Math.PI*2/count),carbon,checkY);
    mesh(body,new T.CylinderGeometry(r+.003,r+.003,.052,3,1,true,Math.PI*2*(i+1)/count,Math.PI*2/count),carbon,checkY+.052);
  }
  wrap(body,-1.33,1.98,r,"name");
  const rib=mesh(body,new T.BoxGeometry(.023,2.37,.026),alloy,-1.40);rib.position.x=r-.015;rib.position.z=.06;
  tube(upper,.10,.39,r,enamel,neck); tube(upper,.39,1.63,neck,enamel);
  seam(upper,.12,r,.044,carbon);seam(upper,.40,neck);seam(upper,1.4,neck);
  wrap(upper,.94,.67,neck,"maker");
  if(small) wrap(upper,1.40,.34,neck,"flag");
  lathe(cap,[[1.63,0],[1.63,neck],[1.85,shoulder],[2.07,shoulder],[2.25,shoulder],[2.42,shoulder*.96],[2.6,shoulder*.87],[2.81,shoulder*.7],[3.02,shoulder*.48],[3.15,shoulder*.25],[3.25,0]],enamel);
  seam(cap,1.64,neck);if(wide)seam(cap,1.86,shoulder,.014);
  if(!small)wrap(cap,2.11,.37,shoulder,"flag");
  if(small) {
    for(let i=0;i<3;i++){
      const shape=new T.Shape();shape.moveTo(.18,-1.61);shape.lineTo(.66,-2.69);shape.lineTo(.66,-2.85);shape.lineTo(.18,-2.57);shape.closePath();
      const fin=mesh(base,new T.ExtrudeGeometry(shape,{depth:.035,bevelEnabled:false}),copper);fin.rotation.y=2*Math.PI*i/3;
    }
  }
  const flame=mesh(base,new T.ConeGeometry(.13,.86,24),new T.MeshBasicMaterial({color:0xf1a45e,transparent:true,opacity:.87}),-3.67);
  flame.rotation.z=Math.PI;flame.visible=false;
  return {root,layers,flame};
}

function release(root:T.Object3D) {
  const materials=new Set<T.Material>();
  root.traverse(item => { if(item instanceof T.Mesh) { item.geometry.dispose(); for(const m of Array.isArray(item.material)?item.material:[item.material]) materials.add(m); } });
  for(const m of materials) { if("map" in m && m.map instanceof T.Texture) m.map.dispose(); m.dispose(); }
}

export function createPlateScene(canvas:HTMLCanvasElement, initial:PlatePose): PlateScene | null {
  const context=canvas.getContext("webgl2",{alpha:true,antialias:true,powerPreference:"low-power",premultipliedAlpha:true});
  if(!context)return null;
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  renderer.setClearColor(0x000000,0);renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,1.75));
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.16;
  const scene=new T.Scene(), camera=new T.OrthographicCamera(-4,4,4,-4,.01,40);
  camera.position.set(0,1.05,12);camera.lookAt(0,0,0);
  scene.add(new T.HemisphereLight(0xf8fcff,0x889b9c,1.5));
  const key=new T.DirectionalLight(0xfff4d9,2.65);key.position.set(-4,7,5);scene.add(key);
  const rim=new T.DirectionalLight(0xc0dae1,1.7);rim.position.set(3,1,-4);scene.add(rim);
  let pose=initial, model=miniature(pose.id), angle=pose.turning, split=Number(pose.separated), drift=pose.progress;
  let raf=0, visible=true, disposed=false;
  scene.add(model.root);
  function draw() {
    raf=0;if(disposed||!visible)return;
    angle+=(pose.turning-angle)*.17;split+=(Number(pose.separated)-split)*.16;drift+=(pose.progress-drift)*.20;
    model.root.rotation.set(.055,0,-.24+.15*(drift-.5));
    model.root.scale.setScalar(1-.07*split);
    model.layers.forEach((layer,i)=>{layer.rotation.y=angle+.62*(drift-.5);layer.position.y=[-.69,-.30,.24,.82][i]*split;});
    model.flame.visible=pose.launching;
    renderer.render(scene,camera);
    if(Math.abs(angle-pose.turning)>.001||Math.abs(split-Number(pose.separated))>.001||Math.abs(drift-pose.progress)>.001)schedule();
  }
  function schedule(){ if(!raf&&visible&&!disposed)raf=requestAnimationFrame(draw); }
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
    renderer.setSize(w,h,false);const hh=3.97, hw=hh*w/h;
    camera.left=-hw;camera.right=hw;camera.top=hh;camera.bottom=-hh;camera.updateProjectionMatrix();schedule();
  }
  const observer=new ResizeObserver(resize);observer.observe(canvas);resize();draw();
  return {
    update(next){
      if(next.id!==pose.id){scene.remove(model.root);release(model.root);model=miniature(next.id);scene.add(model.root);}
      pose=next;schedule();
    },
    setVisible(next){visible=next;if(next)schedule();else if(raf){cancelAnimationFrame(raf);raf=0;}},
    dispose(){disposed=true;observer.disconnect();cancelAnimationFrame(raf);release(model.root);renderer.dispose();},
  };
}
