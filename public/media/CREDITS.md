# Media Credits and Licensing Registry

All third-party NASA imagery and video (including astronaut spacewalks, NASA personnel, Canadarm2, Cygnus NG-11, and Astrobee footage) have been removed from this site. Every active video and still asset in `public/media/` is an original **Unreal Engine 5.8** 3D illustrative simulation authored for Clove Robotics using Clove Robotics / Total Kinematics first-party CAD models, verified **CC BY 4.0** 8K satellite Earth maps, and verified **CC0 1.0 Universal (Public Domain)** textures and scanned laboratory props kept strictly in the local UE 5.8 rendering project.

Illustrative simulations are disclosed in the site footer across all pages to distinguish them from deployed flight hardware and physical Clove Robotics facilities.

## Active Video and Still Assets (`public/media/`)

| Asset files | Placement | Description | Rendering & Source Components | License | Attribution Requirements | Compliance Notes |
|---|---|---|---|---|---|---|
| `flight.mp4`, `flight.av1.mp4`, `flight-portrait.mp4`, `flight-portrait.av1.mp4`, `flight.webp` | Homepage hero (`/`) | 18-second silent 3-scene loop (3 × 6 s scenes with 1 s cross-dissolves): `Banu` top-down 360° `Resku` LiDAR SLAM scan, `TK Hand1` dexterous manipulation macro, and `TK1` forward locomotion. | Rendered in **Unreal Engine 5.8** (Hardware Ray Tracing Hit Lighting) using Clove/Total Kinematics first-party `TK Hand1` & `TK1` CAD models, original high-poly precision geometry for `Banu`, and verified CC0 1.0 Poly Haven dark concrete floor, studio HDRI, and AmbientCG metal PBR maps. | Original rendered video owned by Clove Robotics; all studio textures and HDRI licensed **CC0 1.0 Universal** (Public Domain). | Disclosed as illustrative 3D simulation in site footer. No attribution required for CC0 1.0 assets (documented below for transparency). | No third-party footage, no third-party spacecraft/marks, no identifiable individuals. Raw third-party models and textures remain strictly local and are not redistributed in this repository. |
| `home.mp4`, `home.av1.mp4`, `home.webp` | Homepage "For the home" panel (`/`) | 15-second silent 1x uncut take of the first-party `TK1` humanoid walking via its real MuJoCo locomotion policy through a sunlit modern kitchen while carrying a stack of glazed porcelain plates. | Rendered in **Unreal Engine 5.8** (Unbiased Path Tracer, 96 spp denoised + reference DoF) using Clove/Total Kinematics first-party `TK1` CAD & MuJoCo gait + verified CC0 1.0 Poly Haven kitchen models and textures + original beveled architectural cabinetry, countertop/sink, dining table, ceramic plates, and faucet geometry. | Original rendered video owned by Clove Robotics; all Poly Haven kitchen textures and scanned props licensed **CC0 1.0 Universal** (Public Domain). | Captioned `TK1 kitchen carry · 1x`; disclosed as illustrative 3D simulation in site footer. No attribution required for CC0 1.0 assets (documented below for transparency). | First-party Clove CAD only; no third-party brands or identifiable individuals. Raw third-party props and textures remain strictly local. |
| `grasp.mp4`, `grasp.av1.mp4`, `grasp.webp` | Homepage "For space" panel (`/`) | 15-second silent 1x uncut take of the first-party `TK Hand1` tendon-driven robotic hand (with thermal wrist sleeve) articulating in low Earth orbit above curved 8K Earth. | Rendered in **Unreal Engine 5.8** using Clove/Total Kinematics first-party `TK Hand1` CAD & coupler kinematics + Solar System Scope 8K Earth maps (CC BY 4.0) + AmbientCG CC0 metal surface maps. | Original rendered video owned by Clove Robotics; Earth textures **CC BY 4.0**; metal micro-surface maps **CC0 1.0 Universal**. | Solar System Scope (CC BY 4.0) credited in footer and this registry; captioned `TK Hand1 orbital grasp · 1x`. | First-party Clove CAD only; no third-party spacecraft, logos, or identifiable individuals. |

## Third-Party Texture & Prop Provenance (Kept Locally in UE 5.8 Project — Not Committed to GitHub)

| Source | Assets Used in UE 5.8 Renders | Direct URL | Verified License | Commercial & Web Video Use |
|---|---|---|---|---|
| **Solar System Scope** | `8k_earth_daymap.jpg`, `8k_earth_nightmap.jpg`, `8k_earth_clouds.jpg`, `8k_earth_specular_map.tif`, `8k_earth_normal_map.tif` | `https://www.solarsystemscope.com/textures/` | **Creative Commons Attribution 4.0 International (CC BY 4.0)** | Explicitly permitted for commercial websites, videos, and promotional works with attribution (credited in site footer and this file). |
| **Poly Haven** | `concrete_floor_02`, `studio_small_09_2k.exr`, `laminate_floor_02`, `long_white_tiles`, `grey_plaster_02`, `oak_veneer_02`, `dining_chair_02`, `tea_set_01`, `ceramic_vase_01`, `ceramic_vase_02`, `ceramic_vase_03`, `ceramic_pot`, `pot_enamel_01`, `jug_01`, `food_apple_01`, `food_avocado_01`, `lemon`, `calathea_orbifolia_01`, `potted_plant_01`, `potted_plant_04`, `hanging_picture_frame_01`, `hanging_picture_frame_02`, `modern_ceiling_lamp_01` | `https://polyhaven.com/license` | **CC0 1.0 Universal (Public Domain Dedication)** | Unrestricted commercial use, modification, and publication with no attribution required. |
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
- Earlier Mixkit stock video, Three.js procedural placeholder renders, and the Careers workbench video (`bench.*`) — removed.
