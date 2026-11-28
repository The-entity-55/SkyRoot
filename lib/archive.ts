export type VehicleId = "vikram-ii" | "vikram-i" | "vikram-s";

export interface Vehicle {
  id: VehicleId;
  name: string;
  plate: string;
  year: string;
  status: string;
  subtitle: string;
  description: string;
  facts: readonly (readonly [string, string])[];
}

export const vehicles: readonly Vehicle[] = [
  {
    id: "vikram-ii", name: "Vikram-II", plate: "01", year: "2027", status: "In development",
    subtitle: "The next horizon.",
    description: "A wider fairing gives Skyroot’s next vehicle its distinctive silhouette. A new cryogenic upper stage is intended to carry larger groups of small satellites into orbit.",
    facts: [["Flight target", "2027"], ["Capacity to low Earth orbit", "Up to 900 kg"], ["Role", "Satellite launcher"]],
  },
  {
    id: "vikram-i", name: "Vikram-I", plate: "02", year: "2026", status: "Reached orbit",
    subtitle: "From the pad to orbit.",
    description: "On 18 July 2026, Mission Aagaman took off from Sriharikota. Vikram-I placed its satellites in orbit on its first flight, a first for a privately built Indian launch vehicle.",
    facts: [["Mission", "Aagaman"], ["Capacity to low Earth orbit", "Up to 350 kg"], ["First flight", "18 Jul 2026"]],
  },
  {
    id: "vikram-s", name: "Vikram-S", plate: "03", year: "2022", status: "Suborbital flight",
    subtitle: "Five minutes that mattered.",
    description: "India’s first privately built rocket to launch carried three experiments on a short flight over the Bay of Bengal. Its mission name, Prarambh, means “the beginning.”",
    facts: [["Mission", "Prarambh"], ["Peak altitude", "88.8 km"], ["First flight", "18 Nov 2022"]],
  },
];

export const flightLog = [
  { date: "2027", stamp: "Target", title: "Vikram-II, on the horizon", text: "Skyroot lists 2027 as the target for Vikram-II’s debut. Its larger payload envelope opens up room for a different class of satellite mission.", source: "https://www.skyroot.in/", credit: "Vehicle programme" },
  { date: "18 Jul 2026", stamp: "Orbit", title: "Mission Aagaman", text: "With Vikram-I’s maiden flight, Skyroot became the first private Indian company to put satellites into orbit. The journey began at the Satish Dhawan Space Centre on India’s east coast.", source: "https://www.skyroot.in/", credit: "Skyroot’s flight announcement" },
  { date: "2023", stamp: "On the ground", title: "A home for the rocket builders", text: "Skyroot opened its MAX-Q facility in Hyderabad. The site brought design, assembly and testing together as the team moved from its first suborbital flight to an orbital vehicle.", source: "https://www.skyroot.in/about-skyroot", credit: "Company history" },
  { date: "18 Nov 2022", stamp: "First flight", title: "Mission Prarambh", text: "Vikram-S climbed to 88.8 kilometres with payloads from Space Kidz India, N-Space Tech India and Armenia’s Bazoomq. Just over five minutes after liftoff, the flight ended in the Bay of Bengal.", source: "https://www.skyroot.in/mission-prarambh", credit: "Mission record" },
  { date: "2018", stamp: "Origin", title: "Two engineers in Hyderabad", text: "Pawan Kumar Chandana and Naga Bharath Daka founded Skyroot Aerospace after working at the Indian Space Research Organisation. Their question: could small satellites have dedicated rides to space?", source: "https://www.skyroot.in/about-skyroot", credit: "Company history" },
] as const;
