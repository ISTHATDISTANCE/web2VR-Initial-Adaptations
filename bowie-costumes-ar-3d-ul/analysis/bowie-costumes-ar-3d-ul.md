# David Bowie Costumes WebXR Adaptation

## WebXR Adaptation Concept

The adaptation turns the original AR article into a guided costume-gallery experience centered on four captured Bowie costume GLBs. The reader stays in one comfortable viewing position while one costume at a time appears on a central plinth, source photos and sketches appear on side panels, and a short floor route moves from persona to Tokyo Pop, lightning bolt, Ashes to Ashes, 1980 Floorshow and legacy. This keeps the original meaning: Bowie used costume, character, humor, gender play and meticulous design as one artistic language.

## Story Beat Transformation Plan

1. Opening: preserve headline, byline and lead while staging the first costume against the captured cover art.
2. Persona: preserve the Laurie Anderson and early-stagewear paragraphs to frame Bowie's playfulness before object inspection.
3. Influence: preserve the Nile Rodgers and "See for yourself" context as the bridge into close costume study.
4. Tokyo Pop: preserve the Kansai Yamamoto paragraphs and the Tokyo Pop WebGL annotation while showing the TokyoPop GLB.
5. Lightning bolt: preserve the Aladdin Sane paragraph and lightning-bolt suit WebGL annotation while showing the JumpSuit GLB.
6. Method: preserve the handwritten-direction and Let's Dance paragraphs with captured notes/sketch imagery.
7. Ashes to Ashes: preserve the Trent Reznor, persona and Ashes to Ashes paragraphs plus the Ashes to Ashes WebGL annotation.
8. Risk: preserve the mid-90s tour and rigor paragraphs as a transition toward the final costume.
9. Floorshow: preserve the Beth Ditto paragraphs and 1980 Floorshow WebGL annotation while showing the GoldHands GLB.
10. Credits: preserve the source production credits and cover illustration credit.

## Asset-Role Plan

- `models/TokyoPop-9fdf7b67dafc.glb`: primary 1973 Kansai Yamamoto Tokyo Pop jumpsuit inspection object.
- `models/JumpSuit-a8d9d56edc60.glb`: lightning bolt suit / Aladdin Sane inspection object.
- `models/AshesToAshes-8bb9b5725ee4.glb`: Ashes to Ashes costume inspection object tied to mask, video and persona narration.
- `models/GoldHands-f2610f21fd55.glb`: 1980 Floorshow body suit inspection object tied to theatrical excess and gender play.
- `textures/bowie-costumes-ar-3d-ul-1521581553549-*.jpg`: cover and backdrop assets for the gallery setting.
- `textures/00bowie-jumpsuit*.jpg`: Tokyo Pop reference photos.
- `textures/visual-bowie-slide-QRAC*.jpg` and `visual-bowie-slide-A6U6*.jpg`: Aladdin Sane / lightning makeup references.
- `textures/visual-bowie-slide-FNA1*.jpg` and `visual-bowie-slide-LTVZ*.jpg`: Ashes to Ashes sketch and cover references.
- `textures/visual-bowie-slide-X6KB*.jpg` and `visual-bowie-slide-SUWA*.jpg`: 1980 Floorshow performance/backstage references.
- `data/*-env-*.json`: retained with the active capture for provenance, but not loaded by the WebXR prototype.
- Captured HTML and metadata: source of title, lead, byline, body paragraphs, captions, credits and WebGL annotations.

## Spatial Layout Plan

The viewer faces a central plinth at a fixed distance. One costume model is visible at a time, normalized to a comparable human scale. Two side panels flank the model with captured source imagery. A low floor route arcs across the gallery with six stops: Persona, Tokyo Pop, Lightning, Ashes, Floorshow and Legacy. Desktop HUD text appears in the upper-left; in XR, canvas text panels appear in front of the viewer.

## Interaction Plan

The experience is linear and guided. Desktop users use Back, Replay, Pause, Notes and Next; right arrow or space advances, left arrow goes back, P pauses, R replays and D toggles notes. Pointer drag rotates the active costume. WebXR users advance with controller select and pause with squeeze. There is no required locomotion, grabbing, or free exploration.

## Transition And Pacing Plan

Transitions are object swaps, short model rotations, route-marker moves and focus-ring changes. The camera remains fixed for comfort. Longer article-text beats paginate the original text; object beats keep the model in view long enough for visual inspection. The floor marker makes the narrative path visible without forcing movement.

## Narration And Text Preservation Plan

`tools/build-story-instance.mjs` extracts the source headline, byline, lead, `g-body` paragraphs, credits and unique `g-slide-text-annotation` strings from `captures/active/html/page.html`. The generated beats store source text in `beats[].verbatimText` and paginate it in the app instead of rewriting it. The four unique WebGL annotations are preserved exactly as ordered beats for Tokyo Pop, lightning bolt, Ashes to Ashes and 1980 Floorshow.

## WebXR Implementation Notes

The prototype is a Vite/Three.js app in `bowie-costumes-ar-3d-ul/webxr-adaptation/`. It uses `GLTFLoader`, `DRACOLoader`, `VRButton`, a fixed WebXR camera, side image panels, in-scene canvas text, an HTML desktop HUD and procedural fallback mannequin forms if GLB loading fails. Static build output is expected at `bowie-costumes-ar-3d-ul/dist-webxr-adaptation/` with Vite base `/bowie-costumes-ar-3d-ul/dist-webxr-adaptation/`. Headset-ready testing should use the root HTTPS server: `npm run serve:https:lan`, then the printed LAN URL.

## Ambiguities, Assumptions And Human Review

- The capture includes four GLBs and four meaningful WebGL annotations; the unrelated BMW WebGL ad found in the source HTML is excluded from the adaptation.
- The source WebGL data does not provide useful named component highlights for the costumes, so the prototype uses model-level focus rings instead of node-level callouts.
- The environment JSON shadow-plane assets are retained but not loaded; the GLBs and source photos carry the visual meaning in this version.
- Caption and credit wording is preserved where available in capture metadata, but publication-grade rights review should confirm final credit display before public release.

## Generated WebXR Instance

The prototype uses `bowie-costumes-ar-3d-ul/webxr-adaptation/data/story-instance.json`, generated by `bowie-costumes-ar-3d-ul/webxr-adaptation/tools/build-story-instance.mjs`.
