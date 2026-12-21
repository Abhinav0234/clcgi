# Media Credits and Licensing Registry

All third-party NASA imagery and video (including astronaut spacewalks, NASA personnel, Canadarm2, Cygnus NG-11, and Astrobee footage) have been removed from this site. Every active video and still asset in `public/media/` is an original **Unreal Engine 5.8** 3D illustrative simulation authored for Clove Robotics using Clove Robotics / Total Kinematics first-party CAD models, verified **CC BY 4.0** 8K satellite Earth maps, and verified **CC0 1.0 Universal (Public Domain)** textures and scanned laboratory props kept strictly in the local UE 5.8 rendering project.

Illustrative simulations are explicitly labeled in page captions and the site footer to distinguish them from deployed flight hardware and physical Clove Robotics facilities.

## Active Video and Still Assets (`public/media/`)

| Asset files | Placement | Description | Rendering & Source Components | License | Attribution Requirements | Compliance Notes |
|---|---|---|---|---|---|---|
| `flight.mp4`, `flight.av1.mp4`, `flight-portrait.mp4`, `flight-portrait.av1.mp4`, `flight.webp` | Homepage hero (`/`) | 24-second silent 4-scene loop (4 × 6 s scenes with 1 s cross-dissolves) showcasing all three Clove companies: `banû` Resku LiDAR & thermal sensor pod, `TK-1` forward locomotion, `Hand-1` dexterous manipulation macro, and `Wiresharks` offline local security compute module. | Rendered in **Unreal Engine 5.8** (Hardware Ray Tracing Hit Lighting + Volumetric Fog) using Clove/Total Kinematics first-party `TK-1` & `Hand-1` CAD models, original high-poly CNC CAD for `banû` & `Wiresharks`, and verified CC0 1.0 Poly Haven scanned PCB (`circuit_board`), dark concrete floor, studio HDRI, and AmbientCG metal PBR maps. | Original rendered video owned by Clove Robotics; all studio/hardware textures, HDRI, and scanned PCB licensed **CC0 1.0 Universal** (Public Domain). | Labeled `Illustrative simulation` on page. No attribution required for CC0 1.0 assets (documented below for transparency). | No third-party footage, no third-party spacecraft/marks, no identifiable individuals. Raw third-party models and textures remain strictly local and are not redistributed in this repository. |
| `grasp.mp4`, `grasp.av1.mp4`, `grasp.webp` | Homepage "For space" panel (`/`) | 15-second silent 1x uncut take of the first-party `Hand-1` tendon-driven robotic hand articulating in orbit above curved 8K Earth. | Rendered in **Unreal Engine 5.8** using Clove/Total Kinematics first-party `Hand-1` CAD & coupler kinematics + Solar System Scope 8K Earth maps (CC BY 4.0) + AmbientCG CC0 metal surface maps. | Original rendered video owned by Clove Robotics; Earth textures **CC BY 4.0**; metal micro-surface maps **CC0 1.0 Universal**. | Solar System Scope (CC BY 4.0) credited in footer and this registry; labeled `Hand-1 orbital grasp · Illustrative simulation · 1x`. | First-party Clove CAD only; no third-party spacecraft, logos, or identifiable individuals. |
| `bench.mp4`, `bench.av1.mp4`, `bench.webp` | Careers page (`/careers/`) | 12-second silent 1x uncut take of Clove's first-party `Hand-1` and `Glove-1` exoskeleton running a synchronized actuation test on a dark robotics engineering workbench. | Rendered in **Unreal Engine 5.8** using Clove/Total Kinematics first-party `Hand-1` & `Glove-1` CAD models + verified **CC0 1.0** Poly Haven scanned laboratory props (`circuit_board`, `industrial_microscope`, `bench_vice_01`, `metal_tool_chest`, `metal_office_desk`, `aircraft_workshop_01_2k.exr`) & AmbientCG CC0 textures. | Original rendered video owned by Clove Robotics; all studio/lab props, HDRI, and PBR textures strictly **CC0 1.0 Universal** (Public Domain, `https://polyhaven.com/license`, `https://docs.ambientcg.com/license/`). | No attribution required for CC0 1.0 assets (documented below for transparency); labeled `Robotics hardware bench · Illustrative simulation · 1x`. | Zero identifiable individuals, zero third-party logos or trademarks, no stock video dependencies. Raw CC0 3D models and textures stay strictly local in the UE 5.8 project and are not redistributed on GitHub. |

## Third-Party Texture & Prop Provenance (Kept Locally in UE 5.8 Project — Not Committed to GitHub)

| Source | Assets Used in UE 5.8 Renders | Direct URL | Verified License | Commercial & Web Video Use |
|---|---|---|---|---|
| **Solar System Scope** | `8k_earth_daymap.jpg`, `8k_earth_nightmap.jpg`, `8k_earth_clouds.jpg`, `8k_earth_specular_map.tif`, `8k_earth_normal_map.tif` | `https://www.solarsystemscope.com/textures/` | **Creative Commons Attribution 4.0 International (CC BY 4.0)** | Explicitly permitted for commercial websites, videos, and promotional works with attribution (credited in site footer and this file). |
| **Poly Haven** | `circuit_board`, `industrial_microscope`, `bench_vice_01`, `metal_tool_chest`, `metal_office_desk`, `concrete_floor_02`, `studio_small_09_2k.exr`, `aircraft_workshop_01_2k.exr` | `https://polyhaven.com/license` | **CC0 1.0 Universal (Public Domain Dedication)** | Unrestricted commercial use, modification, and publication with no attribution required. |
| **AmbientCG** | `Metal032`, `Metal009`, `Rubber004` | `https://docs.ambientcg.com/license/` | **CC0 1.0 Universal (Public Domain Dedication)** | Unrestricted commercial use, modification, and publication with no attribution required. |

## Other Owned / First-Party Visual Assets

| Path | Description | Source / Ownership | License & Attribution |
|---|---|---|---|
| `public/brand/*`, `public/favicon.svg`, `public/apple-touch-icon.png` | Clove Robotics and Total Kinematics brand marks, lockups, and downloadable brand kit. | Clove Robotics / Total Kinematics (Clove Robotics group). | Proprietary first-party assets. |
| `public/og/*.png` | Open Graph social preview cards generated programmatically from Clove's brand SVGs and self-hosted fonts (`scripts/og.mjs`). | Clove Robotics (`scripts/og.mjs`). | Proprietary first-party assets. |
| `public/models/{tk1,hand1,glove1,dog1}/*` | 3D CAD geometry and MuJoCo/kinematic simulation loops rendered in the interactive WebGL `<Stage>` component and in the UE 5.8 illustrative simulations. | Total Kinematics (Clove Robotics). | Proprietary first-party assets; explicitly labeled `(in design and simulation)` on `/total-kinematics/` and `CAD model · Walking simulation in MuJoCo` on `/`. |

## Removed Legacy Assets

The following NASA and earlier stock/procedural assets were removed and replaced:

- Previous NASA JSC *Earth in 4K*, *US EVA 69*, *Cygnus NG-11 / Canadarm2*, and NASA Ames *Astrobee* clips (`flight.*`, `grasp.*`, `bench.*`, `eva69.*`, `orbit.*`, `build.*`) — permanently removed.
- Earlier Mixkit stock video (`bench.*`) and Three.js procedural placeholder renders (`flight.*`, `grasp.*`) — replaced with custom Unreal Engine 5.8 ray-traced simulations.
