# MethaneSAT WebXR Adaptation Plan

## One-Paragraph WebXR Adaptation Concept

This adaptation turns the story into a guided orbital briefing: the reader first studies the captured MethaneSAT GLB as a large annotated instrument, then watches the same satellite enter a stable orbit above Earth while scan beams, methane plume markers and a public-data downlink change beat by beat. The experience preserves the article's causal chain: the original threebird intro establishes the satellite, infrared sensor, spectrometer and public data; Texas leak measurements explain why E.D.F. built the mission; methane matters because it is invisible, leaky and powerful; MethaneSAT uses reflected infrared light to locate emissions; wide public data can create accountability; the outcome that matters is emissions going down.

## Story Beat Transformation Plan

1. Headline slide: Stage the captured MethaneSAT GLB large in front of Earth and introduce the story title/byline.
2. First slide: Preserve the "new eye in the sky" text as its own beat and label the gas sensor housing.
3. Slide 2: Preserve the infrared-sensor text as its own beat and highlight the GLB scan/ray node.
4. Slide 3: Preserve the spectrometer text as its own beat and label `mSat_reduced_uni_spectros_reduced`.
5. Slide 4: Preserve the public-data text as its own beat and transition from scan beam to downlink.
6. Origin: Rotate focus to Texas and the Permian Basin to show local field measurements widening into a global satellite mission.
7. Climate risk: Expand a transparent atmosphere shell and brighten plume columns to show methane as an invisible heat-trapping gas.
8. Instrument: Emphasize the satellite-to-surface scan line using article-body text that does not duplicate the threebird intro.
9. Coverage: Enlarge the footprint and reveal multiple oil and gas regions to represent the "bifocals" idea: smaller leaks plus wider superemitter context.
10. Accountability: Add the blue downlink line and data drawer to connect orbital readings to public data, regulators, companies and public pressure.
11. Outcome: Reduce plume heights while keeping source regions visible, ending on the article's success measure: whether emissions go down.

## Asset-Role Plan

- `models/methaneSAT_VRspec-7fb414f05a0c.glb`: Primary WebXR object, normalized, staged large for the threebird intro, then reused as the orbiting satellite.
- GLB nodes: `mSat_reduced_uni_body_reduced` anchors "Gas sensor housing"; `methaneSAT-ray` anchors "Infrared sensor"; `mSat_reduced_uni_spectros_reduced` anchors "Spectrometer"; `mSat_reduced_uni_wings_skin7` keeps the solar-wing silhouette visible.
- `textures/epic_1b_20240227022435_crop-f779f03ea6dc.png`: Earth texture, preserving the source story's NASA EPIC Earth-from-space frame.
- `textures/2024-02-20-methanesat-3d-index-*.jpg`: Retained captured stills for reference, fallback imagery and provenance.
- `metadata/story_structure_candidates.json`: Source for the unique `g-annotation` threebird slides and article paragraph ordering.
- `metadata/asset_manifest.json` and story discovery JSON: Asset provenance and capture manifest retained under the story container.

## Spatial Layout Plan

The reader stays near the origin at standing eye height. During the first five beats, the satellite model is staged forward and slightly right with Earth behind it, making the GLB and component labels the visual focus. The later Earth-and-satellite orbit scene remains forward and slightly right so the desktop HUD or in-scene XR panels have clear space to the left. Methane plume markers are placed on a small set of named regions; these are narrative anchors for the article's global monitoring idea, not measured emissions. A floor ring gives scale without requiring walking. The satellite orbit, beam and footprint are always in front of the reader to avoid uncomfortable camera motion.

## Interaction Plan

Interaction remains guided and minimal. Desktop users click Back, Replay, Pause, Data and Next. Keyboard users can use ArrowRight or Space to advance, ArrowLeft to go back, P to pause, R to replay and D to toggle data. In WebXR, controller select advances and squeeze pauses. The Data view adds facts and asset/site roles without turning the story into free exploration.

## Transition and Pacing Plan

Each beat uses a short fade, rotation or same-focus intensification. The world rotates toward the new target region while the reader remains stationary. The satellite continues a slow orbit unless paused. No beat requires locomotion, head-turn whiplash or rapid camera travel.

## Narration and Text Preservation Plan

The generated instance treats the source page's `g-threebird-scroll-annotations` as main text because the original story uses them to drive the 3D intro scene. `headline-slide`, `first-slide`, `slide-2`, `slide-3` and `slide-4` become five separate beats, while duplicate `g-threebird-slide-container` extraction artifacts are ignored. Later article body sections preserve Texas origin, methane climate risk, spectrometer mechanics, coverage claims, public data/accountability and final emissions goal in order. Long body sections paginate automatically in the HUD and XR panel.

## WebXR Implementation Notes

- App source: `methane-satellite-launch-global-warming/webxr-adaptation/`
- Generated instance: `methane-satellite-launch-global-warming/webxr-adaptation/data/story-instance.json`
- Static build output: `methane-satellite-launch-global-warming/dist-webxr-adaptation/`
- Screenshots: `methane-satellite-launch-global-warming/screenshots/playwright/`
- Captured assets resolve from `/methane-satellite-launch-global-warming/captures/active`.
- HTTPS headset URL pattern: `https://127.0.0.1:8443/methane-satellite-launch-global-warming/webxr-adaptation/` or `https://<LAN-IP>:8443/methane-satellite-launch-global-warming/webxr-adaptation/`.
- The root HTTPS server serves the package root so source files, built files, node modules and captures share one origin.

## Ambiguities, Assumptions and Human Review

- The capture does not include a measured MethaneSAT emissions dataset. Plume locations are illustrative source-region anchors, not reported leak measurements.
- The threebird annotation text is treated as authoritative main story text because it controls the original scroll-driven GLB scene.
- Duplicate `g-threebird-slide-container` candidates in discovery metadata are treated as extraction artifacts.
- Some article references are mission claims from E.D.F. scientists; the prototype presents them as story facts, not independent verification.
- A later editorial pass should decide whether to include non-oil-and-gas methane sources as separate beats or keep them as the final context beat.
- Headset testing still requires a real headset on the same Wi-Fi/LAN and acceptance or trust of the self-signed certificate.

## Generated Prototype Instance

The prototype uses `methane-satellite-launch-global-warming/webxr-adaptation/data/story-instance.json`, generated by `methane-satellite-launch-global-warming/webxr-adaptation/tools/build-story-instance.mjs`.
