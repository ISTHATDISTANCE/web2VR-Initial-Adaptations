# Pulisic U.S. Goal WebXR Adaptation Plan

## One-Paragraph WebXR Adaptation Concept

This adaptation turns the NYT interactive into a guided tabletop replay of the United States' opening goal against Wales. The reader stands still in front of a reconstructed soccer field, with the captured World Cup GLB staged as the frozen source moment and four overlaid paths showing the causal sequence: Josh Sargent's layoff creates the lane, Christian Pulisic carries through the middle, Tim Weah times the diagonal run, and the through ball becomes a one-touch finish past Wayne Hennessey. Each beat advances the route marker, player highlights and notes while preserving the original slide text exactly.

## Story Beat Transformation Plan

1. Setup: Stage the full field reconstruction and introduce Pulisic as the U.S. attacking engine.
2. Sargent layoff: Highlight the ball, Pulisic and the central Welsh defender pulled out of position.
3. Pulisic carry: Reveal the yellow carry path through the middle and highlight the defender cluster.
4. Weah run: Add the blue diagonal route from the right, making the timing visible before the pass.
5. Through ball: Add the white pass line between the central defenders into Weah's path.
6. One-touch finish: Add the red shot line toward the goal and highlight Hennessey and the goal frame.
7. Match context: Hold the complete diagram while the narration explains the 1-1 draw and group-stage stakes.

## Asset-Role Plan

- `models/world-cup-main-scene-v1-24d29cd21d82.glb`: Primary 3D reconstruction of the play, including U.S. players, Wales defenders, the ball and goalkeeper.
- `models/FieldAnnotations_USA_Wales2-ffaa28078101.glb`: Source field annotation layer, including `FieldLines_Merged`, `LowPolyGoal`, `OpenSpace`, `ArrowPlayer` and `ArrowBall`.
- `player_usa_passer`: Staged as Christian Pulisic, the carrier and passer.
- `player_usa_21`: Staged as Tim Weah, the runner and scorer.
- `ball_texture`: Anchors the layoff, through pass and shot beats.
- `player_wales_goalkeeper`: Staged as Wayne Hennessey for the finishing beat.
- Promo and frame textures: Retained for provenance and subtle background reference.
- `data/doc-5b117ba2ecde.json` and `metadata/story_structure_candidates.json`: Source of the seven ordered slide texts, scroll percentages and story metadata.
- `discovery/nyt_asset_discovery_wales-usmnt-world-cup-goal-pulisic.json`: Discovery capture retained under the story container.

## Spatial Layout Plan

The reader remains at standing eye height near the origin. The field sits forward as a low tabletop, centered so desktop and headset users can inspect the full attack without locomotion. The source GLBs are recentered around the attacking lane and goal. The left-side text panel carries the preserved narration, while an optional notes panel appears on the right. Pulisic's carry, Weah's run, the through ball and the shot all share the same field plane so the causal relationship stays clear.

## Interaction Plan

Interaction is guided and minimal. Desktop users click Back, Replay, Pause, Notes and Next. Keyboard users can use ArrowRight or Space to advance, ArrowLeft to go back, P to pause, R to replay and D to toggle notes. In WebXR, controller select advances and squeeze pauses. There is no free locomotion because the story is a choreographed explanation of one attacking move.

## Transition and Pacing Plan

Each beat advances the marker along the route with a short ease and pulses only the relevant players, ball or annotation node. The field has a tiny idle rotation for depth, but the reader's viewpoint stays fixed to avoid uncomfortable camera motion. Route layers accumulate gradually: carry first, then Weah's run, then the pass, then the shot.

## Narration and Text Preservation Plan

The generated instance preserves the seven captured `imr-webgl` slide texts as `verbatimText` in source order, along with source slide IDs and scroll percentages. The adaptation adds short beat titles, route labels and notes, but those do not replace the source narration. The Sargent layoff, Pulisic carry, Weah run, threaded pass, one-touch finish, 1-0 lead and final 1-1 draw are preserved as ordered beats.

## WebXR Implementation Notes

- App source: `wales-usmnt-world-cup-goal-pulisic/webxr-adaptation/`
- Generated instance: `wales-usmnt-world-cup-goal-pulisic/webxr-adaptation/data/story-instance.json`
- Static build output: `wales-usmnt-world-cup-goal-pulisic/dist-webxr-adaptation/`
- Screenshots: `wales-usmnt-world-cup-goal-pulisic/screenshots/playwright/`
- Captured assets resolve from `/wales-usmnt-world-cup-goal-pulisic/captures/active`.
- HTTPS headset URL pattern: `https://127.0.0.1:8443/wales-usmnt-world-cup-goal-pulisic/webxr-adaptation/` or `https://<LAN-IP>:8443/wales-usmnt-world-cup-goal-pulisic/webxr-adaptation/`.
- The root HTTPS server serves the package root so source files, built files, node modules and captures share one origin.

## Ambiguities, Assumptions and Human Review

- The GLB is a static reconstructed moment, not a full animation of the play. The overlaid route paths restage motion for VR clarity.
- `player_usa_passer` is treated as Pulisic and `player_usa_21` as Weah based on the source label markers and node naming.
- Defender nodes do not include individual player names, so Wales players are identified by tactical role rather than biography.
- The exact route curves are diagrammatic and constrained to the available captured field coordinates.
- Headset testing still requires a real headset on the same Wi-Fi/LAN and acceptance or trust of the self-signed certificate.

## Generated Prototype Instance

The prototype uses `wales-usmnt-world-cup-goal-pulisic/webxr-adaptation/data/story-instance.json`, generated by `wales-usmnt-world-cup-goal-pulisic/webxr-adaptation/tools/build-story-instance.mjs`.
