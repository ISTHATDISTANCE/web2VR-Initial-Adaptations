# MethaneSAT WebXR Adaptation

Runnable WebXR/desktop adaptation for the captured NYT story assets in:

`methane-satellite-launch-global-warming/captures/active`

## Commands

- Generate the adaptation instance: `npm run build:methane-webxr-data`
- Run locally with Vite: `npm run dev:methane-webxr`, then open `http://127.0.0.1:5173/methane-satellite-launch-global-warming/webxr-adaptation/`
- Run for a headset on the same Wi-Fi/LAN: `npm run serve:https:lan`, then open `https://<LAN-IP>:8443/methane-satellite-launch-global-warming/webxr-adaptation/` in the headset browser.
- Build static output: `npm run build:methane-webxr`
- Static build URL over the HTTPS server: `https://127.0.0.1:8443/methane-satellite-launch-global-warming/dist-webxr-adaptation/`

## Notes

- `data/story-instance.json` contains eleven ordered beats: five threebird intro/model beats followed by six article-body beats, selected source text, story-specific site anchors, asset roles and visual modes.
- Desktop uses the HTML HUD; WebXR sessions use in-scene canvas panels plus controller select for advancing.
- The captured `methaneSAT_VRspec-7fb414f05a0c.glb` is staged large with component labels for the threebird intro, then reused as the orbiting satellite. The NASA EPIC texture is wrapped on the Earth sphere.
- The plume locations are illustrative narrative anchors because the capture does not include measured MethaneSAT emissions data.
- `serve:https:lan` regenerates the local self-signed certificate with the detected LAN IP so another device can reach the Mac. The headset and computer must be on the same Wi-Fi/LAN, and the headset browser may require accepting the self-signed certificate warning or trusting the generated certificate.
