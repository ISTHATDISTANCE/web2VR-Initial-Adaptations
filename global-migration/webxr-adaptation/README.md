# Global Migration WebXR Adaptation

Runnable WebXR/desktop adaptation for the captured NYT story assets in:

`global-migration/captures/active`

## Commands

- Generate the adaptation instance: `npm run build:webxr-data`
- Run locally: `npm run dev:webxr`, then open `http://127.0.0.1:5173/global-migration/webxr-adaptation/`
- Run for a headset on the same Wi-Fi/LAN: `npm run serve:https:lan`, then open the printed `https://<LAN-IP>:8443/global-migration/webxr-adaptation/` URL in the headset browser.
- Build static output: `npm run build:webxr`

## Notes

- `data/story-instance.json` contains the public instance shape, 38 ordered beats, verbatim source text, focus countries, focus corridors, asset roles, and precomputed corridor totals.
- Desktop uses the HTML HUD; WebXR sessions use in-scene canvas panels plus controller select for advancing.
- The original `earth-b1dd4b37eed7.glb` is used, but only its `ICOSPHERE` node is staged as the central globe.
- The default HTTPS cert only covers local addresses. `serve:https:lan` regenerates the local self-signed cert with the detected LAN IP so another device can reach the Mac. The headset may still require accepting the self-signed certificate warning, or installing/trusting the generated cert for stricter browsers.
