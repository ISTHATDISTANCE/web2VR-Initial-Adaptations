# Carr Fire WebXR Adaptation Plan

## WebXR Adaptation Concept

A seated WebXR evidence room restages the Carr Fire AR article as a guided aftermath inspection: the viewer stays in one stable position while source before/after neighborhood images flank a central plinth holding the original bed, slide and chimney GLB models. A low floor route moves through Redding, the fire tornado, Lake Keswick Estates, home remains and return, preserving the story's causal movement without reenacting panic or dangerous fire motion.

## Story Beat Transformation Plan

1. Opening: preserve the headline, byline and lead while introducing the AR cover imagery and the chimney as an aftermath signal.
2. Fire arrival: pair the first two body paragraphs with the first before/after neighborhood comparison.
3. Wind and heat: preserve the wind, charred-bedrock and containment paragraphs while the route advances toward Lake Keswick.
4. Scale: preserve evacuation, acreage, destroyed-home counts, the Lake Keswick paragraph and the Menlo Way caption.
5. Bed frame: attach the exact bed WebGL prompt to the domestic-remains paragraph and make the bed GLB the focus.
6. Slide: attach the exact slide WebGL prompt to Justin Sanchez's account of the fire reaching the neighborhood.
7. Evacuation: preserve the bottlenecked evacuation and return-to-rubble paragraphs with no camera chase.
8. Chimney: attach the exact chimney WebGL prompt to the saved-photos, loss and fear paragraphs.
9. Afterward: close on Sanchez's day-by-day uncertainty with the route resolved at the return point.

## Asset-Role Plan

- `bed_webgl-anim-004-211e547a9ce0.glb`: central source model for the bed aftermath beat.
- `slide_webgl-anim-023-fa3c313c3c19.glb`: central source model for the melted-slide heat-damage beat.
- `chimney_webgl-anim-008-3a87e11779fe.glb`: central source model for the only-standing-fragment beat.
- `first_*`, `area2_*`, `area3_*` before/after images: side-wall comparison panels for neighborhood transformation.
- `promo`, `angel_cover`, `field1200` and `bed_wide`: context images for opening and domestic-remains beats.
- Captured HTML `g-body` paragraphs and `g-slide-text-annotation` strings: authoritative source narration.

## Spatial Layout Plan

The viewer faces a central evidence plinth with one active GLB at a time. Left and right image panels display source pairs for comparison. A small route line sits on the floor in front of the plinth, with labels for Redding, fire tornado, Lake Keswick, home remains and return. Desktop users see the HTML HUD; immersive users see canvas text panels in front of them.

## Interaction Plan

Interaction is intentionally limited. Users advance or go back through beats, pause ambient motion and open notes. Desktop pointer drag rotates the active model to preserve the original "Rotate..." source prompts. In WebXR, controller select advances and squeeze pauses ambient motion.

## Transition And Pacing Plan

The camera does not travel. Transitions swap image pairs, change the active GLB and move the floor marker. Object beats hold the exact AR prompt at the start of the text. Fire and evacuation are represented through evidence, source text and stable spatial comparison rather than simulated movement.

## Narration And Text Preservation Plan

The generated instance preserves the headline, byline, lead, all core article body paragraphs, the Menlo Way caption and the three unique WebGL annotations verbatim. Production credits are retained in generated JSON metadata rather than presented as a narrated beat.

## WebXR Implementation Notes

The runnable app is in `carr-fire-ar-ul/webxr-adaptation/` and generated data is written to `carr-fire-ar-ul/webxr-adaptation/data/story-instance.json`. Static output builds to `carr-fire-ar-ul/dist-webxr-adaptation/` with base `/carr-fire-ar-ul/dist-webxr-adaptation/`. For headset access, use the root HTTPS server so the story app, captured assets and `node_modules` resolve from the same secure origin:

`npm run serve:https:lan`

Open the printed `https://<LAN-IP>:8443/carr-fire-ar-ul/webxr-adaptation/` URL in the headset browser. The computer and headset must be on the same Wi-Fi/LAN, and the headset browser may require accepting or trusting the self-signed certificate.

## Ambiguities, Assumptions And Review

- The capture exposes body paragraph order in `html/page.html`; that order is treated as authoritative.
- The before/after image groups are mapped by captured filename patterns, not by additional geospatial metadata.
- The prototype avoids animated flames or evacuation reenactment because the story's primary meaning is aftermath inspection and personal loss.
- Human review should confirm whether the before/after pairs should be labeled by exact street position if additional source notes become available.

## Generated Prototype

The generated WebXR adaptation instance is produced by `carr-fire-ar-ul/webxr-adaptation/tools/build-story-instance.mjs` and consumed by `carr-fire-ar-ul/webxr-adaptation/src/main.js`.
