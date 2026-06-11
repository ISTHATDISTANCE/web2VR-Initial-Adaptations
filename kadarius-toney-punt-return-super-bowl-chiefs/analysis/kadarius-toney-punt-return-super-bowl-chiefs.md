# Kadarius Toney Punt Return WebXR Adaptation Plan

## One-Paragraph WebXR Adaptation Concept

This adaptation turns the article into a guided tabletop replay of the Chiefs' fourth-quarter comeback sequence. The reader stands still in front of a reconstructed football field, with the captured Super Bowl GLB staged as the source moment and a gold route line restaging Toney's 65-yard return from the Kansas City 30 to the Philadelphia 5. Each beat advances the highlighted route marker, player labels and notes while preserving the original slide text. After the record return, a blue red-zone inset keeps the causal handoff visible: the return sets up Mahomes, Moore's route produces the touchdown, and the late field goal secures the win.

## Story Beat Transformation Plan

1. Setup: Stage the full field reconstruction and introduce the Chiefs' comeback context.
2. Punt setup: Highlight Toney and the ball as the Eagles punt for only the second time.
3. Low ball: Anchor the catch near Kansas City's 30-yard line.
4. Cornered: Emphasize Toney, Pascal and the traffic around the first cut.
5. Reverse: Move the gold marker through the change of direction.
6. Blocker wall: Reveal the lane forming to Toney's right.
7. Horizontal sprint: Stretch the route across the 35-yard-line idea without moving the camera.
8. Midfield block: Advance the marker to the block on the punter.
9. Domino block: Add pressure rings around the blockers and defenders.
10. Record return: Land the marker at the Philadelphia 5 and name the Super Bowl record.
11. Goal-to-go: Bring up the red-zone inset while retaining the punt-return path as cause.
12. Moore alignment: Use the inset to show the top-of-formation setup.
13. Man coverage: Show the first movement drawing the defender inside.
14. Hairpin route: Complete the blue route back toward the sideline for the touchdown.
15. Finish: Hold both route diagrams while the story moves to the final field goal.
16. Aftermath: End with the midseason pickup and rookie as the visual focus, not just Mahomes.

## Asset-Role Plan

- `models/3d_moment_superbowl_2023-0014-098857832e4c.glb`: Primary WebXR reconstruction, including field, player and ball nodes.
- GLB nodes: `player_19` anchors Toney; `player_3` anchors Pascal; `ball` anchors the pickup; `field_plane` and `field_lines` preserve the original field geometry; `player_89`, `player_32` and `player_57` support blocker and traffic beats.
- `textures/kadarius-toney-punt-return-super-bowl-chiefs-promo-videoSixteenByNine3000-a7a9e520c68c.jpg`: Subtle background reference image behind the 3D field.
- `textures/kcp*.webp`: Retained capture sequence frames for provenance and fallback/reference use.
- `data/doc-2ca57204bb43.json` and `metadata/story_structure_candidates.json`: Source of ordered slide text, scroll percentages and story metadata.
- `discovery/nyt_asset_discovery_kadarius-toney-punt-return-super-bowl-chiefs.json`: Root discovery capture retained under the story container.

## Spatial Layout Plan

The reader remains at standing eye height near the origin. The field sits forward as a low tabletop, centered for comfortable inspection on desktop and in headset. The captured 3D moment is recentered around the Toney/Pascal action, while the gold route line extends across the tabletop to show the full return. The red-zone inset stays on the same field surface so the scoring sequence reads as a continuation rather than a separate scene. Text panels sit to the left in XR, and notes sit to the right only when requested.

## Interaction Plan

Interaction remains guided and minimal. Desktop users click Back, Replay, Pause, Notes and Next. Keyboard users can use ArrowRight or Space to advance, ArrowLeft to go back, P to pause, R to replay and D to toggle notes. In WebXR, controller select advances and squeeze pauses. There is no free locomotion because the story is a causal replay, not an exploration task.

## Transition and Pacing Plan

Each beat advances the route marker with a short ease and pulses only the relevant players or ball. The camera does not move. The field has a very small idle rotation for depth, but the reader's viewpoint stays fixed to avoid uncomfortable motion. Red-zone beats fade in as a stable inset after the punt-return beats complete.

## Narration and Text Preservation Plan

The generated instance preserves the 16 captured `imr-webgl` slide texts as `verbatimText` in source order, along with source slide IDs and scroll percentages. The adaptation adds short beat titles and notes, but those do not replace the source narration. The record-return beat, Moore touchdown sequence, final field goal and concluding "midseason pick-up and rookie" meaning are preserved as ordered beats.

## WebXR Implementation Notes

- App source: `kadarius-toney-punt-return-super-bowl-chiefs/webxr-adaptation/`
- Generated instance: `kadarius-toney-punt-return-super-bowl-chiefs/webxr-adaptation/data/story-instance.json`
- Static build output: `kadarius-toney-punt-return-super-bowl-chiefs/dist-webxr-adaptation/`
- Screenshots: `kadarius-toney-punt-return-super-bowl-chiefs/screenshots/playwright/`
- Captured assets resolve from `/kadarius-toney-punt-return-super-bowl-chiefs/captures/active`.
- HTTPS headset URL pattern: `https://127.0.0.1:8443/kadarius-toney-punt-return-super-bowl-chiefs/webxr-adaptation/` or `https://<LAN-IP>:8443/kadarius-toney-punt-return-super-bowl-chiefs/webxr-adaptation/`.
- The root HTTPS server serves the package root so source files, built files, node modules and captures share one origin.

## Ambiguities, Assumptions and Human Review

- The GLB is a captured key moment, not a full play animation. The gold line restages the complete return path for WebXR clarity.
- `player_19` is treated as Toney and `player_3` as Pascal because the source marker coordinates align with those nodes and the ball.
- The blocker identities for `player_89`, `player_32` and `player_57` are visual roles in the prototype; the source text names Fortson and Harris, but the capture does not provide per-node player names for all blockers.
- The red-zone Moore route is a diagrammatic inset because the available GLB is from the punt-return moment.
- Headset testing still requires a real headset on the same Wi-Fi/LAN and acceptance or trust of the self-signed certificate.

## Generated Prototype Instance

The prototype uses `kadarius-toney-punt-return-super-bowl-chiefs/webxr-adaptation/data/story-instance.json`, generated by `kadarius-toney-punt-return-super-bowl-chiefs/webxr-adaptation/tools/build-story-instance.mjs`.
