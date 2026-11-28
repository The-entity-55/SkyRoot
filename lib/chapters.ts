export type Pair = readonly [string, string];

export interface Chapter {
  id: string;
  nav: string;
  eyebrow: string;
  title: string;
  paragraphs?: string[];
  facts?: string[];
  stats?: Pair[];
  timeline?: Pair[];
  note?: string;
  closing?: string;
}

// The order here is also the order of the camera stops in flight/direction.ts.
export const chapters: readonly Chapter[] = [
  {
    id: "top", nav: "Skyroot", eyebrow: "Skyroot Aerospace · Hyderabad, India", title: "SKYROOT",
    paragraphs: ["India’s first private company in orbit, and what it is building next. Start with the newest rocket, then scroll back through how it all began."],
    stats: [["Next", "Vikram-2"], ["In orbit", "2026"], ["First rocket", "2022"], ["Founded", "2018"]],
  },
  {
    id: "vikram-2", nav: "Vikram-2", eyebrow: "Chapter 1 · Next", title: "Vikram-2: going cryogenic",
    paragraphs: ["Skyroot’s next rocket keeps Vikram-1’s proven solid motors at the bottom and swaps the upper stages for a cryogenic one, fed by super-cold liquid fuel. That nearly triples what it can carry. Scroll on to take it apart, from the ground up."],
    stats: [["Height", "≈ 23 m"], ["To LEO", "900 kg"], ["To SSO", "600 kg"], ["First flight", "Target 2027"]],
  },
  {
    id: "v2-stage-1", nav: "V2 · Stage 1", eyebrow: "Vikram-2 · Stage 1 · Liftoff", title: "Kalam-1200, carried over",
    paragraphs: ["Vikram-2 is built on Vikram-1’s flight-proven first stage. Its top tapers into a long shoulder, narrowing the rocket to the slimmer upper stages."],
    facts: ["The largest of the Kalam motors", "Carbon-fibre motor case", "Flew on Mission Aagaman, July 2026"],
    note: "The planned Vikram-2 builds on the solid stages developed for Vikram-1.",
  },
  {
    id: "v2-stage-2", nav: "V2 · Stage 2", eyebrow: "Vikram-2 · Stage 2", title: "Kalam-250",
    paragraphs: ["The second solid motor takes over high in the atmosphere. The interstage below it, the tapered shoulder, falls away with the spent first stage."],
    facts: ["Second member of the Kalam family", "Carbon-composite motor case", "Also flown on Vikram-1"],
  },
  {
    id: "v2-interstage", nav: "V2 · Separation", eyebrow: "Vikram-2 · Interstage", title: "A short ring with a big job",
    paragraphs: ["A slim interstage joins the solid second stage to the cryogenic stage above, and houses the Dhawan engine until separation."],
    facts: ["Sits just below the cryogenic stage", "Released by the separation system"],
  },
  {
    id: "v2-dhawan", nav: "V2 · Cryogenic stage", eyebrow: "Vikram-2 · Stage 3 · Cryogenic", title: "Dhawan: the cryogenic engine",
    paragraphs: ["Named after Satish Dhawan, the 3D-printed Dhawan engine is the centrepiece of the new upper stage. Its cryogenic propellants are stored far below freezing."],
    facts: ["A new upper stage for Vikram-2", "Dhawan-II engine trial in April 2023", "Dhawan-III tested in February 2026"],
    note: "Tank and engine layout shown is illustrative.",
  },
  {
    id: "v2-payload", nav: "V2 · Payload", eyebrow: "Vikram-2 · Payload", title: "Bigger satellites",
    paragraphs: ["With the cryogenic stage, Vikram-2 can carry nearly three times as much as Vikram-1."],
    facts: ["Up to 900 kg to low Earth orbit", "Up to 600 kg to sun-synchronous orbit"], note: "Satellite shown is illustrative.",
  },
  {
    id: "v2-fairing", nav: "V2 · Fairing", eyebrow: "Vikram-2 · Payload fairing", title: "A wider nose for bigger satellites",
    paragraphs: ["Vikram-2’s fairing bulges wider than the rocket below it, a ‘hammerhead’ shape that makes room for larger satellites."],
    facts: ["Two-piece clamshell, like Vikram-1", "Carbon-composite structure"],
  },
  {
    id: "v2-exploded", nav: "V2 · All parts", eyebrow: "Vikram-2 · Exploded view", title: "Seven parts, a heavier lift",
    paragraphs: ["Every Vikram-2 part, from the ground up: two proven solid stages, a new cryogenic upper stage, and a hammerhead fairing wide enough for satellites up to 900 kg."],
  },
  {
    id: "whats-next", nav: "What’s next", eyebrow: "Chapter 2 · Ahead", title: "What comes next",
    timeline: [["Late 2026", "Second Vikram-1 flight"], ["2027", "Vikram-1U: strap-on boosters, up to 550 kg to LEO"], ["End 2027", "Vikram-2 maiden flight (target)"]],
  },
  {
    id: "v2-preview", nav: "V2 · Ignition", eyebrow: "Vikram-2 · Target: end of 2027", title: "First flight, previewed",
    paragraphs: ["Vikram-2’s first launch is planned for the end of 2027 from Sriharikota. Here’s how it should look: the same Kalam-1200 lights first, wrapping the pad in smoke."],
    note: "Visualisation of a planned launch.",
  },
  {
    id: "v2-liftoff", nav: "V2 · Liftoff", eyebrow: "Vikram-2 · Liftoff", title: "Heavier, higher",
    paragraphs: ["The solid stages carry the rocket through the atmosphere. Then, in space, the cryogenic Dhawan stage takes over to deliver up to 900 kg to orbit."],
  },
  {
    id: "vikram-1", nav: "Vikram-1", eyebrow: "Chapter 3 · Vikram-1", title: "The rocket that got there",
    paragraphs: ["Three solid-fuel stages push it out of the atmosphere. A small liquid-fuel stage then places each satellite in its orbit. Scroll on to take it apart, from the ground up."],
    stats: [["Height", "≈ 22 m"], ["Diameter", "1.7 m"], ["To LEO", "350 kg"], ["To SSO", "260 kg"]],
  },
  {
    id: "v1-stage-1", nav: "V1 · Stage 1", eyebrow: "Vikram-1 · Stage 1 · Liftoff", title: "Kalam-1200",
    paragraphs: ["The biggest motor lifts the whole rocket off the pad. Its long carbon-fibre casing makes up much of Vikram-1’s blue-and-white silhouette."],
    facts: ["First part to burn out and drop away", "Ground-tested in August 2025", "Flew on Vikram-1’s maiden mission"],
  },
  {
    id: "v1-stage-2", nav: "V1 · Stage 2", eyebrow: "Vikram-1 · Stage 2", title: "Kalam-250",
    paragraphs: ["The second solid motor takes over once stage 1 burns out, pushing the rocket through the thin upper atmosphere."],
    facts: ["Second of three solid stages", "Carbon-composite motor case", "Tested at Sriharikota in March 2024"],
  },
  {
    id: "v1-interstage", nav: "V1 · Separation", eyebrow: "Vikram-1 · Interstage", title: "Letting go cleanly",
    paragraphs: ["Interstage rings hold the stages together until the moment of separation. Skyroot’s low-shock system releases the spent stage without jolting the one above it."],
    facts: ["Separation demonstrated in May 2025", "Each ring sits between two neighbouring stages"],
  },
  {
    id: "v1-stage-3", nav: "V1 · Stage 3", eyebrow: "Vikram-1 · Stage 3", title: "Kalam-100",
    paragraphs: ["The third solid motor finishes the climb. From the outside, it looks like a shorter version of the white stage beneath it."],
    facts: ["The uppermost Kalam motor", "Carbon-composite case", "Named for former Indian president A. P. J. Abdul Kalam"],
  },
  {
    id: "v1-raman", nav: "V1 · Stage 4", eyebrow: "Vikram-1 · Stage 4 · Orbital adjustment module", title: "Raman: the precision stage",
    paragraphs: ["The only liquid-fuel stage on Vikram-1. Its 3D-printed Raman engines can restart in space, so the stage can place each satellite in its intended orbit."],
    facts: ["Named after physicist C. V. Raman", "First Skyroot engine family tested, in 2020"],
  },
  {
    id: "v1-payload", nav: "V1 · Payload", eyebrow: "Vikram-1 · Payload", title: "What it carries",
    paragraphs: ["Small satellites ride on an adapter ring at the very top, on dedicated or rideshare missions."],
    facts: ["Up to 350 kg to low Earth orbit", "Up to 260 kg to sun-synchronous orbit"], note: "Satellite shown is illustrative.",
  },
  {
    id: "v1-fairing", nav: "V1 · Fairing", eyebrow: "Vikram-1 · Payload fairing", title: "The nose cone that splits in two",
    paragraphs: ["A two-piece carbon-composite clamshell shields the satellites on the way up. Once the air is thin enough, it splits down the middle and both halves fall away."],
    facts: ["Separation proven on the ground in June 2025"],
  },
  {
    id: "v1-exploded", nav: "V1 · All parts", eyebrow: "Vikram-1 · Exploded view", title: "Nine parts, one mission",
    paragraphs: ["Every part you have just seen, from the ground up. The spent stages fall away first, the fairing goes once the air thins out, and the Raman stage stays with the satellites until the very end."],
  },
  {
    id: "hyderabad", nav: "2023–25 · Scaling up", eyebrow: "Chapter 4 · 2023–2025", title: "Built in Hyderabad",
    timeline: [["Oct 2023", "MAX-Q opens in Hyderabad: 60,000 sq ft, India’s largest private rocket facility. A $27.5 M funding round follows."], ["Mar 2024", "Kalam-250 completes its second-stage motor test"], ["Aug 2025", "Kalam-1200, the biggest motor, completes its first full-duration ground test"], ["Nov 2025", "Infinity Campus opens: 200,000 sq ft, built to make one orbital rocket a month"]],
  },
  {
    id: "aagaman-ignition", nav: "2026 · Ignition", eyebrow: "Chapter 5 · 18 Jul 2026 · Sriharikota", title: "T-0: ignition",
    paragraphs: ["The Kalam-1200 lights. In a fraction of a second the whole 22 m rocket disappears into its own smoke."], note: "Keep scrolling to launch.",
  },
  {
    id: "mission-aagaman", nav: "2026 · Liftoff", eyebrow: "Mission Aagaman · Liftoff", title: "Mission Aagaman: orbit on the first try",
    paragraphs: ["Vikram-1 lifted off from Sriharikota and released its satellites at about 450 km, including Skyroot’s own SCOPE. Skyroot became the first private Indian company to reach orbit, and on its very first attempt."],
    timeline: [["May 2026", "A $60 M round values Skyroot above $1.1 billion: India’s first space-tech unicorn"], ["Jul 2026", "Mission Aagaman reaches orbit"], ["Oct 2026", "Launch agreements with Reflect Orbital and Brazil’s Concert Technologies"]],
  },
  {
    id: "vikram-s", nav: "2022 · Vikram-S", eyebrow: "Chapter 6 · 18 Nov 2022", title: "Vikram-S: where it began",
    paragraphs: ["‘Prarambh’ means ‘the beginning’. A 6 m, single-stage rocket lifted off from Sriharikota and became India’s first privately built rocket to reach space, on a short suborbital hop."],
    stats: [["Height", "6 m"], ["Mass", "545 kg"], ["Motor", "Kalam-80"], ["Apogee", "88.8 km"]], note: "Carried payloads from Space Kidz, Bazoomq and N-Space Tech.",
  },
  {
    id: "prarambh-ignition", nav: "VS · Ignition", eyebrow: "Vikram-S · 18 Nov 2022 · Sriharikota", title: "T-0 for Prarambh",
    paragraphs: ["Late morning on 18 November 2022, the Kalam-80 motor lights. India’s first privately built rocket leaves the rail."],
  },
  {
    id: "mission-prarambh", nav: "VS · Liftoff", eyebrow: "Vikram-S · Flight", title: "Up to 88.8 km",
    paragraphs: ["Prarambh climbs past the 80 km mark that many count as the edge of space, then falls back into the Bay of Bengal. A short flight, and the start of everything that followed."],
  },
  {
    id: "first-engines", nav: "2020 · Engines", eyebrow: "Chapter 7 · Rewind to 2020", title: "First, build the engines",
    paragraphs: ["Before any rocket, Skyroot proved its engines: a 3D-printed liquid engine, a cryogenic engine and a solid-motor demonstrator, all within a few months."],
    timeline: [["Aug 2020", "Raman upper-stage engine fires for the first time"], ["Sep 2020", "Dhawan-I unveiled: India’s first privately developed cryogenic rocket engine"], ["Dec 2020", "Kalam-5 solid-motor demonstrator test-fired"]],
  },
  {
    id: "the-family", nav: "2018 · The start", eyebrow: "Chapter 8 · 2018", title: "Where it all started",
    paragraphs: ["On 12 June 2018, Pawan Kumar Chandana and Naga Bharath Daka left the Indian Space Research Organisation to build rockets of their own in Hyderabad. Their aim: on-demand launches for the boom in small satellites.", "They named their rocket family Vikram, after Vikram Sarabhai, the founder of India’s space programme."],
    facts: ["Co-founder & CEO: Pawan Kumar Chandana", "Co-founder & COO: Naga Bharath Daka"], closing: "Eight years later: three rockets, one in orbit, and a factory built to make one a month.",
  },
];
