# Polar Vortex Extreme Cold WebXR Adaptation Notes

## Concept

A guided WebXR science room turns the source scroll graphic into a seated/standing polar-vortex briefing: the captured globe model floats at comfortable reading distance, source text advances one beat at a time, and dated wind/temperature layers appear as side panels while particle motion clarifies how a stable stratospheric vortex breaks apart and later drives Arctic air south.

## Story Beat Transformation Plan

1. Opening context: preserve the headline, deck, byline/date and two opening paragraphs; stage the full captured model as the orienting object.
2. The Vortex Forms: map the Dec. 22 stratosphere slide to a single centered wind crown around the North Pole.
3. Splits Apart: map the Jan. 3 source slide to split gyres and more visible warm/jet-stream layers.
4. Then the Cold Arrives: map the Jan. 29 troposphere slide to southward blue cold-air flow and warped jet stream.
5. Aftereffects: preserve the two closing paragraphs and keep the system in view for causal continuity.

## Asset-Role Plan

- `models/vortex_190129_d-91cd3815cf18.glb`: primary 3D story object, preserving the original WebGL globe and weather-layer meshes.
- `data/20181222-stratosphere-7116f67c6897.json` and companion textures: source evidence for the initial stratospheric vortex.
- `data/20190103-stratosphere-e3768db469f7.json` and companion textures: source evidence for the split beat.
- `data/20190129-troposphere-fa047612a1b6.json` and companion textures: source evidence for the cold-arrival beat.
- `wind-key`, `temp-key`, `wind-ramp` and cover imagery: supporting legends and orientation panels.

## Spatial Layout Plan

The reader remains at the center of a circular stage. The captured vortex model sits ahead at eye level, the source layer panel sits to the right, desktop/mobile narration uses the HTML HUD, and immersive XR uses canvas text panels placed in front-left and notes front-right.

## Interaction Plan

Only Back, Replay, Pause, Notes and Next are exposed. XR controller select advances; squeeze pauses. No free locomotion is added because the source story is a short causal explainer.

## Transition and Pacing Plan

Each beat eases model yaw, layer opacity, procedural ring behavior and source panel image over roughly one to two seconds. All motion is local to the model or panels, with a fixed camera, to avoid uncomfortable camera movement.

## Narration and Text Preservation Plan

`webxr-adaptation/data/story-instance.json` stores all important source narration in `beat.verbatimText`: headline/deck/byline, two opening paragraphs, all three WebGL slide annotations and the two closing paragraphs after the visual sequence.

## WebXR Implementation Notes

The prototype uses Three.js, GLTFLoader and VRButton. The app source is story-scoped under `polar-vortex-extreme-cold/webxr-adaptation/`, static output builds to `polar-vortex-extreme-cold/dist-webxr-adaptation/`, and secure-context testing should use the root `https_server.py` so captured assets and app files resolve from one origin.

Story-scoped URLs:

- Source app: `https://127.0.0.1:8443/polar-vortex-extreme-cold/webxr-adaptation/`
- Static build: `https://127.0.0.1:8443/polar-vortex-extreme-cold/dist-webxr-adaptation/`
- Headset/LAN source app: `https://<LAN-IP>:8443/polar-vortex-extreme-cold/webxr-adaptation/`
- Headset/LAN static build: `https://<LAN-IP>:8443/polar-vortex-extreme-cold/dist-webxr-adaptation/`

The headset and computer must be on the same Wi-Fi/LAN, and the headset browser may require accepting or trusting the local self-signed certificate.

## Ambiguities, Assumptions and Decisions Needing Human Review

- The captured data JSON for the Jan. 3 layer reports `2016-11-20T00:00Z`, while the source annotation says Jan. 3, 2019. The prototype preserves source narration and surfaces data metadata in notes.
- The GLB mesh names are generic `opacity_target_*`; semantic roles are inferred from material names and source layer behavior.
- The experience is guided rather than exploratory because extra navigation would not clarify the causal story.

## Generated Prototype

- App source: `polar-vortex-extreme-cold/webxr-adaptation/`
- Generated instance: `polar-vortex-extreme-cold/webxr-adaptation/data/story-instance.json`
- Static build output: `polar-vortex-extreme-cold/dist-webxr-adaptation/`
