# Kadarius Toney Punt Return WebXR Adaptation

Runnable WebXR/desktop adaptation for the captured NYT story assets in:

`kadarius-toney-punt-return-super-bowl-chiefs/captures/active`

## Commands

- Generate the adaptation instance: `npm run build:kadarius-webxr-data`
- Run locally with Vite: `npm run dev:kadarius-webxr`, then open `http://127.0.0.1:5173/kadarius-toney-punt-return-super-bowl-chiefs/webxr-adaptation/`
- Run for a headset on the same Wi-Fi/LAN: `npm run serve:https:lan`, then open `https://<LAN-IP>:8443/kadarius-toney-punt-return-super-bowl-chiefs/webxr-adaptation/` in the headset browser.
- Build static output: `npm run build:kadarius-webxr`
- Static build URL over the HTTPS server: `https://127.0.0.1:8443/kadarius-toney-punt-return-super-bowl-chiefs/dist-webxr-adaptation/`

## Notes

- `data/story-instance.json` contains sixteen ordered beats sourced from the captured `imr-webgl` doc slides.
- Desktop uses the HTML HUD; WebXR sessions use in-scene canvas panels plus controller select for advancing.
- The captured `3d_moment_superbowl_2023-0014-098857832e4c.glb` is staged as a tabletop field reconstruction. The adaptation highlights `player_19` as Toney, `player_3` as Pascal and `ball` as the football based on source marker positions.
- The gold return path restages the full 65-yard return for spatial clarity because the GLB captures a key frozen moment rather than every frame of the run.
- `serve:https:lan` regenerates the local self-signed certificate with the detected LAN IP so another device can reach the Mac. The headset and computer must be on the same Wi-Fi/LAN, and the headset browser may require accepting the self-signed certificate warning or trusting the generated certificate.
