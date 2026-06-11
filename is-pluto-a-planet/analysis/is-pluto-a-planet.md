# Is Pluto a Planet? WebXR Adaptation Plan

## WebXR Adaptation Concept

The WebXR adaptation turns the source quiz into a guided planet-definition table in space. The reader stays at a stable viewing position while Pluto, Eris, Ceres, Earth's Moon and Vesta are arranged as comparable 3D bodies, with each beat advancing the same question the source story asks: whether "planet" should mean a large body that directly orbits the sun, any round geologically complex world, or something too fluid for a single rigid label. The experience preserves the source quiz prompts and answer choices as the main narration, while using proximity, highlights, orbit rings and poll bars to make the semantic tension visible in VR.

## Story Beat Transformation Plan

1. **Opening Pluto Poll**: Pluto is isolated at center stage with the preserved first question and reader poll split. The visual focus is the captured Pluto GLB and its "former ninth planet" status.
2. **Eris Forces Consistency**: Eris moves beside Pluto at nearly the same scale. The beat reframes the issue from affection for Pluto to whether a Pluto-like Kuiper belt object should also count.
3. **Ceres and Former Planets**: Ceres appears between the larger dwarf planets and the smaller lumpy Vesta. This beat shows that planet definitions have changed before.
4. **The Moon Boundary**: The Moon is given a direct orbit ring and a "moon or secondary planet?" comparison line. The beat tests whether orbit or roundness matters more.
5. **Reader Planet Type**: All bodies gather in a lineup. Outcome labels summarize the source conclusion categories: traditional eight, sentimental Pluto, ten-planet compromise, Team Round and confused/fallback.
6. **Definition Dispute**: The scene switches to two opposing definition rails: dynamical dominance versus geophysical roundness. The bodies sort along both rails to show why the argument is not settled by size alone.
7. **Final Definition Poll**: The final source question appears with four answer choices. The scene returns to the whole lineup and holds on the unresolved nature of the terminology.

## Asset-Role Plan

- `simple_pluto_alone-*.glb`: primary subject and opening focus.
- `simple_eris_alone-*.glb`: comparison object that triggered the modern planethood dispute.
- `simple_ceres_alone-*.glb`: former planet / dwarf planet / asteroid belt example.
- `simple_moon_alone-*.glb`: moon-boundary test case.
- `simple_vesta_alone-*.glb`: lumpy roundness-boundary example used in the counterargument beat.
- Pluto PNG textures: 2D provenance/backdrop asset for the opening and loading state.
- `stats-*.json`: source poll counts used for answer bars in the desktop HUD and data drawer.
- Captured page graph: source of ordered steps, exact question text, answer choices, model references and response IDs.

## Spatial Layout Plan

The reader stands at a fixed, comfortable scale facing a shallow arc of bodies about 2.8 meters away. Focused beats enlarge the relevant body and dim nonessential objects. Comparison beats place bodies on a common horizontal baseline with labels and a subtle orbit floor, avoiding forced camera motion. Vesta is intentionally small and off-axis until the roundness-boundary argument.

## Interaction Plan

Desktop interaction uses Back, Replay, Pause, Data and Next controls. WebXR interaction uses the VR button plus controller select to advance beats. No free locomotion is required. The reader can inspect by moving their head, but the story remains guided because the source story is a quiz-driven explanation rather than an exploratory simulation.

## Transition and Pacing Plan

Transitions interpolate body positions, scale and opacity over about one second. Each beat has a stable hold state; the app does not auto-advance. Replay restarts the current beat transition. The text panel is paginated only when needed, and the data drawer remains optional.

## Narration and Text Preservation Plan

The adaptation preserves the source quiz prompts, answer choices, source step IDs, model canvas IDs and poll counts exactly in `data/story-instance.json`. Supporting explanation is condensed in the HUD to avoid reproducing the whole article, but every beat includes source references and the core source claim that drives the visual comparison.

## WebXR Implementation Notes

The prototype is a Vite/Three.js application in `is-pluto-a-planet/webxr-adaptation/`. It loads captured assets from `/is-pluto-a-planet/captures/active`, normalizes each GLB from its bounding box, and displays both desktop HUD text and in-scene canvas panels for WebXR. The root `https_server.py` should serve the package root for headset access.

Use:

- `npm run build:pluto-webxr-data`
- `npm run dev:pluto-webxr`
- `npm run build:pluto-webxr`
- `npm run serve:https:lan`

Headset URL pattern:

- `https://127.0.0.1:8443/is-pluto-a-planet/webxr-adaptation/`
- `https://<LAN-IP>:8443/is-pluto-a-planet/webxr-adaptation/`

The headset and computer must be on the same Wi-Fi/LAN. The headset browser may require accepting or trusting the local self-signed certificate.

## Ambiguities, Assumptions and Human Review

- The source story is an interactive quiz with conditional responses. The prototype preserves representative outcomes and the exact prompts rather than replaying every possible branch verbatim.
- The GLB source units are not physical units. The runtime normalizes models visually and separately labels approximate real-world scale relationships.
- Poll counts are from the captured 2022 stats JSON and are treated as provenance data, not current live reader results.
- The final WebXR scene intentionally avoids asking the reader to answer the quiz in VR; preserving all branching logic would add interaction that does not improve the guided adaptation.

## Generated Prototype

The generated WebXR adaptation instance is built by `is-pluto-a-planet/webxr-adaptation/tools/build-story-instance.mjs` and used by the prototype at `is-pluto-a-planet/webxr-adaptation/data/story-instance.json`.
