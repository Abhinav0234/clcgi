# Media Credits and Licensing Registry

All third-party NASA imagery and video (including astronaut spacewalks, NASA personnel, Canadarm2, Cygnus NG-11, and Astrobee footage) have been removed from this site. Every active visual asset is either an original Clove Robotics creation or commercially licensed stock footage verified against its original source and license terms.

Illustrative visuals and stock video are explicitly labeled in page captions and the site footer to distinguish them from actual Clove Robotics hardware, flight systems, and facilities.

## Active Video and Still Assets (`public/media/`)

| Asset files | Placement | Description | Original Source / URL | License | Attribution Requirements | Compliance Notes |
|---|---|---|---|---|---|---|
| `flight.mp4`, `flight.av1.mp4`, `flight-portrait.mp4`, `flight-portrait.av1.mp4`, `flight.webp` | Homepage hero (`/`) | 24-second silent 4-scene orbital montage: Earth from orbit, generic robotic manipulator, orbital capture sequence, and orbital dawn (4 × 6 s scenes with 1 s cross-dissolves, seamless loop). | Original Clove Robotics procedural Three.js / WebGL render (`scripts/film/film.mjs`, built via `scripts/film/build-media.mjs`). | Original work owned by Clove Robotics. Full commercial website and promotional rights. | None required; labeled `Illustrative simulation` on page and in footer. | No third-party footage, no third-party spacecraft/marks, no identifiable individuals. |
| `grasp.mp4`, `grasp.av1.mp4`, `grasp.webp` | Homepage "For space" panel (`/`) | 15-second silent 1x uncut take of a generic orbital robotic arm approaching and grasping a modular orbital payload above Earth. | Original Clove Robotics procedural Three.js / WebGL render (`scripts/film/film.mjs`, scene `panel`). | Original work owned by Clove Robotics. Full commercial website and promotional rights. | None required; labeled `Illustrative simulation · 1x` on page and in footer. | Generic original geometry only; no resemblance to Canadarm2, Cygnus, or third-party flight hardware. |
| `bench.mp4`, `bench.av1.mp4`, `bench.webp` | Careers page (`/careers/`) | 11-second silent 1x uncut close-up of a precision electromechanical carriage and fan housing moving along a dark aluminum rail. | Mixkit — *3D printer engine working* (`https://mixkit.co/free-stock-video/3d-printer-engine-working-2519/`, direct asset `https://assets.mixkit.co/videos/2519/2519-720.mp4`). | **Mixkit Stock Video Free License** (`https://mixkit.co/license/#videoFree`), verified 2026-12-20 directly from item metadata (`"copyrightNotice":"Free"`, `"license":"https://mixkit.co/license/#videoFree"`, `"Free Download"`) and Mixkit license terms. Explicitly permits commercial projects, websites, online marketing, modification, distribution, and public performance worldwide without additional approval. | Attribution not required by license; Mixkit is credited in the caption and in this file. Labeled `Illustrative stock footage · Mixkit · 1x` to clarify it does not depict Clove Robotics facilities or hardware. | Visually inspected across all frames: no identifiable individuals, no third-party logos or trademarks. Color-graded slightly for visual cohesion and stripped of audio. |

## Other Owned / First-Party Visual Assets

| Path | Description | Source / Ownership | License & Attribution |
|---|---|---|---|
| `public/brand/*`, `public/favicon.svg`, `public/apple-touch-icon.png` | Clove Robotics and Total Kinematics brand marks, lockups, and downloadable brand kit. | Clove Robotics / Total Kinematics (Clove Robotics group). | Proprietary first-party assets. |
| `public/og/*.png` | Open Graph social preview cards generated programmatically from Clove's brand SVGs and self-hosted fonts (`scripts/og.mjs`). | Clove Robotics (`scripts/og.mjs`). | Proprietary first-party assets. |
| `public/models/{tk1,hand1,glove1,dog1}/*` | 3D CAD geometry and MuJoCo simulation motion loops rendered in the interactive WebGL `<Stage>` component. | Total Kinematics (Clove Robotics). | Proprietary first-party assets; explicitly labeled `(in design and simulation)` on `/total-kinematics/` and `CAD model · Walking simulation in MuJoCo` on `/`. |

## Removed Legacy Assets (Compliance Pass — 2026-12-20)

The following NASA assets were removed and replaced to eliminate identifiable individuals, third-party hardware/affiliation risks (Canadarm2, Northrop Grumman Cygnus, NASA Astrobee), and NASA commercial-use approval ambiguities:

- `flight.*`, `flight-portrait.*` (previous NASA JSC *Earth in 4K* & *Spacewalks in HD / US EVA 69* montage) — replaced with original procedural orbital simulation.
- `grasp.*` (previous NASA *Cygnus NG-11 / Canadarm2* clip) — replaced with original procedural orbital capture simulation.
- `bench.*` (previous NASA Ames *Astrobee* bench clip with gloved hands) — replaced with Mixkit Free License hardware carriage close-up.
- `eva69.*` (unused NASA *US EVA 69* spacewalk clip) — deleted.
- `orbit.*` (unused NASA *Cygnus NG-11* approach clip) — deleted.
- `build.*` (unused NASA Ames *Astrobee* technician clip) — deleted.
