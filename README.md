# SkyRoot — the story, rocket by rocket

A scroll-driven guide to Skyroot Aerospace’s Vikram rocket family, built with Next.js, TypeScript, and Three.js. Its 29 panels start with Vikram-2, revisit Vikram-1’s Mission Aagaman and Vikram-S’s Mission Prarambh, and end with the company’s beginnings in Hyderabad.

![The desktop opening: the SKYROOT title and mission milestones sit directly on the sky beside an angled Vikram-2.](docs/skyroot-hero.png)

**UI inspiration:** [Suman D R](https://sumandr.dev/) created the [original Skyroot scroll story](https://sumandr.dev/skyroot/). Its open sky layout, chapter navigation, and scroll-driven rocket views inspired this interface.

Scroll to see the stages separate, read the part labels, and follow each launch. To jump to a panel, use the chapter dots on desktop or **Menu → Story chapters** on mobile. Each panel has a shareable URL fragment; for example, `/#v1-exploded` opens the annotated Vikram-1 view.

The opening rocket gently follows the pointer as the sky trails drift downward. The pause button beside **Scroll** stops both. With reduced motion enabled, each panel shows a still from the same camera angle. The text and illustrations also work without WebGL or JavaScript.

## Run locally

Use a current Node.js LTS release (24 or 26) with npm.

```sh
git clone https://github.com/The-entity-55/SkyRoot.git
cd SkyRoot
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The chapter illustrations and the Michroma and Space Grotesk fonts are included locally; no API keys are needed.

## Build and deploy

```sh
npm run build
npm start -- --listen 4173
```

Open [localhost:4173](http://localhost:4173) to preview the production build. `npm start` serves the last export, so rebuild after making changes. To deploy, publish the contents of **`out/`** at the root of a static host, including `_next/` and `plates/`. The export setting is in [next.config.ts](next.config.ts).

For visitor and page-view counts, enable **Web Analytics** in the Vercel project, deploy, and visit the production site. Counts appear in the project's **Analytics** tab. The local static preview does not send visits.

## Edit the story

| To change | Start here |
| --- | --- |
| Chapter text, statistics, order, or URL fragments | [lib/chapters.ts](lib/chapters.ts). The chapter index uses this list; featured mission links are in [story-navigation.tsx](components/story-navigation.tsx). |
| Layout, typography, or sky trails | [app/globals.css](app/globals.css) styles the text and navigation. [opening-sky.tsx](components/opening-sky.tsx) draws the trails; [hero-motion.css](app/hero-motion.css) animates them. |
| Rocket shape, markings, or camera angle | [model.ts](lib/flight/model.ts) builds the vehicles, [livery.ts](lib/flight/livery.ts) paints them, and [direction.ts](lib/flight/direction.ts) sets the view for each panel. |
| Hover, pause, or the switch from stills to 3D | [hero-interaction.ts](components/hero-interaction.ts) handles pointer input and pause; [flight-player.tsx](components/flight-player.tsx) loads the live renderer when motion and WebGL are available. |

Keep the chapter list and camera views in the same order: the renderer pairs them by index. After changing a rocket, camera view, or chapter ID, regenerate the stills before building:

```sh
npm run plates
```

This renders one transparent 1200 × 900 WebP per chapter to [public/plates/](public/plates/) and writes the matching label positions to [lib/flight/plates.json](lib/flight/plates.json). The script starts its own temporary server. Text-only edits do not require this step.

## Check a change

With the production preview running on port 4173, run these commands in a second terminal:

```sh
npm run lint
npm run typecheck
npm run check:story -- http://127.0.0.1:4173
```

The [browser check](scripts/check-story.mjs) exercises chapter links, rocket hover and pause, the mobile menu, reduced motion, and a no-JavaScript visit. It also reports browser errors and failed local asset requests.

Both `plates` and `check:story` use a local Chrome or Chromium installation. If the executable is not found automatically, set `CHROME_PATH` to its full path. To save desktop and mobile screenshots during `check:story`, set `CAPTURE_DIR` to an output folder (for example, `$env:CAPTURE_DIR = "$env:TEMP\skyroot-captures"` in PowerShell).

## Project sources

The [reference notes](docs/reference-study.md) list the editorial sources for the chapters. This independent educational reconstruction uses rocket models and illustrations built for this repository and is not affiliated with [Skyroot Aerospace](https://www.skyroot.in/).
