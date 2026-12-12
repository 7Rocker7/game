# PTFS World Flight Simulator — NYC · Dubai · India (Static Web Edition)

A 100% client-side 3D WebGL Flight Simulator inspired by PTFS featuring **15 realistic aircraft** (IndiGo A320neo, Air India A350-900, Air India Express 737, SpiceJet 737-800, Qatar 777-300ER, Emirates A380, Dassault Rafale IAF, Su-30MKI IAF, Su-57 Felon, F-16, F-22, B-2 Spirit, SR-71 Blackbird, Citation BizJet, Skyhawk 182), **6 airports** with textured taxiways & gates, **5,057 real OpenStreetMap buildings**, live AI air/land/sea traffic, **Day / Sunset / Night**, **Rain**, **localized Snow Zones**, and procedural Web Audio sound.

## Deploy to GitHub Pages in 3 Steps

1. Create a new repository on GitHub (e.g. `ptfs-world-flight-sim`).
2. Upload the contents of this folder (`index.html`, `.nojekyll`, `css/`, `js/`, `vendor/`, `data/`, `README.md`) to the repository root (`main` branch).
3. In your GitHub repo, open **Settings → Pages → Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → **Save**

Your live flight simulator website will be ready at `https://<your-username>.github.io/<repo-name>/`.

## Flight Controls

- **Throttle & Reverse Thrust**: Drag the **Throttle Slider**, click `REV / 0% / TAXI / 70% / MAX`, or hold `W` / `S`
- **Steering & Pitch**: Drag the **Flight Stick Pad** (bottom-right), press `A`/`D` or `←`/`→` + `↑`/`↓`, or enable **Mouse Yoke (`[T]`)** / drag anywhere on the sky
- **Gate Pushback**: `P` when parked at a terminal gate
- **Gear & Flaps & Brakes**: `G` Gear · `Y`/`H` Flaps · `B` Brake (or `HOLD BRK`) · `Space` (`LEVEL`)
- **Day / Night & Weather**: `O` Day / Sunset / Night / Auto · `U` Weather (Localized Snow Zones / Rain / Snow Areas / Clear)
- **Views, Fleet & Map**: `V` Camera (`PLANE` → `COCKPIT` → `CHASE` → `ORBIT`) · `X` Next Plane · `M` Hangar & World Map · `N` Sound · `?` Controls Guide
