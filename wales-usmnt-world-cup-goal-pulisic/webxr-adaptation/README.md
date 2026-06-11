# Pulisic U.S. Goal WebXR Adaptation

Runnable WebXR/desktop adaptation for the captured NYT story assets in:

`wales-usmnt-world-cup-goal-pulisic/captures/active`

## Commands

- Generate the adaptation instance: `npm run build:wales-webxr-data`
- Run locally with Vite: `npm run dev:wales-webxr`, then open `http://127.0.0.1:5173/wales-usmnt-world-cup-goal-pulisic/webxr-adaptation/`
- Run for a headset on the same Wi-Fi/LAN: `npm run serve:https:lan`, then open `https://<LAN-IP>:8443/wales-usmnt-world-cup-goal-pulisic/webxr-adaptation/` in the headset browser.
- Build static output: `npm run build:wales-webxr`
- Static build URL over the HTTPS server: `https://127.0.0.1:8443/wales-usmnt-world-cup-goal-pulisic/dist-webxr-adaptation/`

## Notes

- `data/story-instance.json` contains seven ordered beats sourced from the captured `imr-webgl` doc slides.
- Desktop uses the HTML HUD; WebXR sessions use in-scene canvas panels plus controller select for advancing.
- The captured `world-cup-main-scene-v1-24d29cd21d82.glb` is staged as a tabletop soccer reconstruction. The adaptation highlights `player_usa_passer` as Christian Pulisic, `player_usa_21` as Tim Weah, `ball_texture` as the ball and `player_wales_goalkeeper` as Wayne Hennessey.
- The captured `FieldAnnotations_USA_Wales2-ffaa28078101.glb` keeps the source field lines, goal, open-space marker and arrows in the WebXR scene.
- Route lines restage Pulisic's carry, Weah's run, the through ball and the one-touch finish for spatial clarity because the GLB captures a static reconstructed moment.
- `serve:https:lan` regenerates the local self-signed certificate with the detected LAN IP so another device can reach the Mac. The headset and computer must be on the same Wi-Fi/LAN, and the headset browser may require accepting the self-signed certificate warning or trusting the generated certificate.
