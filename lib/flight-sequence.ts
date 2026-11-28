import { vehicles, type VehicleId } from "./archive";

export type Part = "foot" | "booster" | "collar" | "middle" | "upper" | "cargo" | "noseL" | "noseR";
export const parts: readonly Part[] = ["foot", "booster", "collar", "middle", "upper", "cargo", "noseL", "noseR"];
// Display coordinates shared by the WebGL miniature, ink fallback and projected captions.
export const levels: Record<Part, number> = { foot: -3, booster: -1.35, collar: .23, middle: .79, upper: 1.46, cargo: 2.02, noseL: 2.47, noseR: 2.47 };
export const offsets: Record<Part, number> = { foot: -1.32, booster: -.95, collar: -.30, middle: .13, upper: .69, cargo: 1.27, noseL: 1.82, noseR: 1.82 };

export interface Frame { spread:number; opening:number; aim:number; zoom:number; tilt:number; turn:number; altitude:number; opacity:number }
const frame = (values: Partial<Frame> = {}): Frame => ({spread:0, opening:0, aim:0, zoom:.99, tilt:.21, turn:0, altitude:0, opacity:1, ...values});
export type Beat = {id:string; vehicle:VehicleId; title:string; kind:string; date:string; text:string; frame:Frame; pins:readonly Part[]};
const [ii,i,s]=vehicles;
function overview(v:typeof ii):Beat {return {id:v.id,vehicle:v.id,title:v.name,kind:"Vehicle profile",date:v.status,text:v.description,frame:frame(),pins:[]};}
const exploded=frame({spread:1,opening:1,tilt:.012,zoom:.99,aim:.08,turn:.03});
const onPad=frame({tilt:0,zoom:.95,turn:.04});
const ascent=frame({altitude:1,zoom:.57,tilt:.19,turn:.23});

export const sequence: readonly Beat[] = [
  overview(ii),
  {id:"ii-first-stage",vehicle:ii.id,kind:"Lower stage",date:"Vikram-II",title:"The familiar first stage.",text:"Start at the foot of the vehicle. The long lower section belongs to the Kalam family, the link between Vikram-II and the rocket that preceded it.",frame:frame({spread:.42,aim:-1.55,zoom:1.55,tilt:.07,turn:.32}),pins:["booster"]},
  {id:"ii-dhawan",vehicle:ii.id,kind:"Upper stage",date:"2023 · Engine trials",title:"The Dhawan chapter.",text:"Higher up sits the new cryogenic stage. Its engine takes its name from Satish Dhawan, who led India’s space programme for more than a decade. Skyroot tested the Dhawan-II in 2023.",frame:frame({spread:.78,aim:1.70,zoom:1.65,tilt:.055,turn:-.23}),pins:["upper"]},
  {id:"ii-payload",vehicle:ii.id,kind:"Payload bay",date:"Vikram-II",title:"What the nose protects.",text:"The wider nose is Vikram-II’s most recognisable feature. The two halves open in this study to show where the satellite rides; the gold spacecraft is an artist’s stand-in.",frame:frame({spread:.74,opening:1,aim:3.1,zoom:1.65,tilt:.015,turn:.08}),pins:["noseR","cargo"]},
  {id:"ii-exploded",vehicle:ii.id,kind:"Exploded view",date:"Plate 01",title:"One vehicle, in layers.",text:"With the pieces apart, the change of scale is visible: a broad lower body, a slimmer upper stack and a fairing that widens again around its cargo.",frame:exploded,pins:["noseR","cargo","upper","middle","booster"]},
  {id:"ii-assembled",vehicle:ii.id,kind:"Reassembly",date:"Hyderabad · 2025",title:"Back under one skin.",text:"The sections close back into one silhouette. At Skyroot’s Infinity Campus in Hyderabad, the work of building a family of orbital vehicles got a new home in 2025.",frame:onPad,pins:[]},
  {id:"ii-ascent",vehicle:ii.id,kind:"Illustrated ascent",date:"2027 · Target",title:"A flight still to come.",text:"Vikram-II’s first flight is targeted for 2027. This launch is a preview. To find the vehicle that already made the trip, scroll back one generation.",frame:ascent,pins:[]},

  overview(i),
  {id:"i-first-stage",vehicle:i.id,kind:"Lower stage",date:"2025 · Ground tests",title:"Before the first orbit.",text:"The lower Kalam stage made its ground-test appearance before the complete vehicle reached the pad. Around it, the once-small Hyderabad team was growing into a rocket factory.",frame:frame({spread:.44,aim:-1.55,zoom:1.55,tilt:.08,turn:.28}),pins:["booster"]},
  {id:"i-middle",vehicle:i.id,kind:"Middle stage",date:"2024 · Ground tests",title:"A stage of its own.",text:"The short collar and the next section part company in the illustration. Skyroot tested the Kalam-250 in 2024, one of the milestones between Prarambh’s brief flight and Aagaman’s orbital one.",frame:frame({spread:.85,aim:.58,zoom:1.62,tilt:.035,turn:-.25}),pins:["middle","collar"]},
  {id:"i-raman",vehicle:i.id,kind:"Orbital module",date:"2020 · First engine test",title:"Raman, near the top.",text:"The small orbital module sits beneath the spacecraft. Raman is also part of Skyroot’s earliest history: the company first tested an engine bearing that name in 2020.",frame:frame({spread:.82,opening:.55,aim:1.95,zoom:1.64,tilt:.045,turn:.20}),pins:["upper"]},
  {id:"i-exploded",vehicle:i.id,kind:"Exploded view",date:"Plate 02",title:"Read the whole stack.",text:"Follow the eye upward from the lower stage, past the collar and the shorter upper sections. At the very top, the fairing has opened around an illustrative satellite.",frame:exploded,pins:["noseR","cargo","upper","middle","booster"]},
  {id:"i-assembled",vehicle:i.id,kind:"Reassembly",date:"18 Jul 2026 · Sriharikota",title:"Together on the pad.",text:"The miniature closes into its flight shape. On the east coast of India, the actual Vikram-I stood ready for the mission Skyroot called Aagaman: “arrival.”",frame:onPad,pins:[]},
  {id:"i-aagaman",vehicle:i.id,kind:"Mission Aagaman",date:"18 Jul 2026 · Orbit",title:"Arrival, on the first flight.",text:"Vikram-I lifted off and placed its satellites in orbit. For the first time, an Indian company had reached orbit with a privately built launch vehicle.",frame:ascent,pins:[]},

  overview(s),
  {id:"s-passengers",vehicle:s.id,kind:"Experiment bay",date:"2022 · Three payloads",title:"Three small passengers.",text:"Lift the nose of this single-stage rocket and the experiment bay comes into view. Its passengers came from Space Kidz India, N-Space Tech India and Armenia’s Bazoomq.",frame:frame({spread:.85,opening:.92,aim:2.35,zoom:1.52,tilt:.06,turn:-.18}),pins:["cargo"]},
  {id:"s-exploded",vehicle:s.id,kind:"Exterior study",date:"Plate 03",title:"A much simpler vehicle.",text:"The fins, airframe and nose tell a different story from the orbital vehicles. These are separated display pieces; Vikram-S flew with just one stage.",frame:exploded,pins:["noseR","cargo","booster","foot"]},
  {id:"s-assembled",vehicle:s.id,kind:"Reassembly",date:"18 Nov 2022 · Sriharikota",title:"The beginning, assembled.",text:"The nose meets the airframe and the fins close into place. Prarambh, meaning “the beginning,” was ready for India’s first private rocket launch.",frame:onPad,pins:[]},
  {id:"s-prarambh",vehicle:s.id,kind:"Mission Prarambh",date:"18 Nov 2022 · First flight",title:"Five minutes over the bay.",text:"Vikram-S reached 88.8 kilometres before falling back into the Bay of Bengal. The entire flight took just over five minutes. Its story had started four years earlier.",frame:ascent,pins:[]},
  {id:"hyderabad-2018",vehicle:s.id,kind:"Company origins",date:"2018 · Hyderabad",title:"Before there was a rocket.",text:"Pawan Kumar Chandana and Naga Bharath Daka founded Skyroot after working at ISRO. They named their rockets for Vikram Sarabhai. The little vehicle on this plate was their first to fly.",frame:frame({zoom:.84,tilt:.24,turn:-.35}),pins:[]},
];

export function partName(id:VehicleId, part:Part) {
  if (id === "vikram-s") return ({foot:"Tail fins",booster:"Single stage",collar:"Airframe",middle:"Airframe",upper:"Bay",cargo:"Experiments",noseL:"Nose",noseR:"Nose"})[part];
  return ({foot:"Base",booster:"Kalam first stage",collar:"Interstage",middle:"Kalam-250",upper:id === "vikram-ii" ? "Dhawan stage" : "Raman module",cargo:"Payload",noseL:"Fairing",noseR:"Fairing"})[part];
}
