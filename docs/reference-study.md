# Reference study: Skyroot, rocket by rocket

Reference: <https://sumandr.dev/skyroot/>. Scope: the public landing page and its reading experience, observed on 28 November 2026.

| Question | Observation | Decision for this edition |
| --- | --- | --- |
| What is the reading order? | The REA accessibility capture lists Vikram-2, Vikram-1, Vikram-S and the founding story, with chapter buttons for stages and launches. | Keep the reverse chronology. Give each vehicle one chapter and gather company dates in a separate flight log. |
| How is it presented? | The interactive browser showed a pale sky, a large angled rocket, a text column and chapter markers. Its DOM contained 29 story panels and a fixed scene canvas; its loaded resources included three vehicle models. | Draw a new opening plate; build three original exterior miniatures and a shared, scroll-linked exhibit in Three.js. |
| How does the reader move? | REA navigated to the supplied URL, pressed Page Down and captured the resulting DOM and accessibility tree on the same URL. The rendered page exposes named chapter and mission controls. | Use native scrolling, real fragment links, a sticky model plate, explicit separation/ascent controls and a native expandable log. |

**REA records:** Completed browser scenario `ev_331c468c670e45cd8c05ccac90b125ee8b47e9fa5e58bad62cd33714e2f4dc71`. An earlier scenario, `ev_607fecee8ce548684d79c43d2327b3aef4585131425f8af328be1483ffbe516b`, reached the site but timed out trying to click a chapter marker. That attempt does not establish the marker’s post-click state. Neither scenario measured the reference’s animation curves, verified every transition, or inspected a server implementation.

**Editorial sources:** [Skyroot Aerospace](https://www.skyroot.in/) (Aagaman, vehicle capabilities and Vikram-II’s target year); [Mission Prarambh](https://www.skyroot.in/mission-prarambh) (date, payloads, **88.8 km** apogee, as reported in the company’s mission narrative); [company history](https://www.skyroot.in/about-skyroot) (founders and Hyderabad). Planned events are labelled as targets. Exterior illustrations and ascent sequences are interpretations, not flight footage or scale models.

**Art:** Original SVG vehicle plates, procedural 3D miniatures, orbital sketch and cloud texture. Map coastline adapted from the public-domain [Natural Earth 1:110m land dataset](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/). Space Grotesk and IBM Plex Mono are self-hosted from their Fontsource packages (SIL OFL).
