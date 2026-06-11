# Polar Vortex WebXR Adaptation

Runnable WebXR/desktop adaptation for the captured NYT story assets in:

`polar-vortex-extreme-cold/captures/active`

## Commands

- Generate the adaptation instance: `npm run build:polar-webxr-data`
- Run locally with Vite: `npm run dev:polar-webxr`, then open `http://127.0.0.1:5173/polar-vortex-extreme-cold/webxr-adaptation/`
- Run for a headset on the same Wi-Fi/LAN: `npm run serve:https:lan`, then open `https://<LAN-IP>:8443/polar-vortex-extreme-cold/webxr-adaptation/` in the headset browser.
- Build static output: `npm run build:polar-webxr`
- Static build URL over the HTTPS server: `https://127.0.0.1:8443/polar-vortex-extreme-cold/dist-webxr-adaptation/`
- If `8443` is already occupied, use another port, for example: `python3 https_server.py --lan --port 8444`, then open `https://<LAN-IP>:8444/polar-vortex-extreme-cold/webxr-adaptation/`.

## Notes

- `data/story-instance.json` contains five ordered beats: opening context, vortex formation, vortex split, cold arrival and aftereffects.
- The generated instance preserves the headline/deck/byline, two opening paragraphs, all three captured WebGL slide annotations and the two closing paragraphs after the visual sequence.
- The primary visual is the captured `vortex_190129_d` GLB, with dated source wind/temperature layers shown as side panels.
- Desktop uses the HTML HUD; WebXR sessions use in-scene canvas panels plus controller select for advancing.
- `serve:https:lan` regenerates the local self-signed certificate with the detected LAN IP so another device can reach the Mac. The headset and computer must be on the same Wi-Fi/LAN, and the headset browser may require accepting the self-signed certificate warning or trusting the generated certificate.
