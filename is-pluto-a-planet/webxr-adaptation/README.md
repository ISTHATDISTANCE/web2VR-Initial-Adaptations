# Pluto Planet Debate WebXR Adaptation

Runnable WebXR/desktop adaptation for the captured NYT story assets in:

`is-pluto-a-planet/captures/active`

## Commands

- Generate the adaptation instance: `npm run build:pluto-webxr-data`
- Run locally with Vite: `npm run dev:pluto-webxr`, then open `http://127.0.0.1:5173/is-pluto-a-planet/webxr-adaptation/`
- Run for a headset on the same Wi-Fi/LAN: `npm run serve:https:lan`, then open `https://<LAN-IP>:8443/is-pluto-a-planet/webxr-adaptation/` in the headset browser.
- Build static output: `npm run build:pluto-webxr`
- Static build URL over the HTTPS server: `https://127.0.0.1:8443/is-pluto-a-planet/dist-webxr-adaptation/`
- If `8443` is already occupied, use another port, for example: `python3 https_server.py --lan --port 8444`, then open `https://<LAN-IP>:8444/is-pluto-a-planet/webxr-adaptation/`.

## Notes

- `data/story-instance.json` contains seven ordered beats from the captured quiz graph: Pluto, Eris, Ceres, Moon, reader taxonomy, definition dispute and final poll.
- The source quiz prompts, answer labels, source IDs and captured poll counts are preserved in the generated instance.
- Desktop uses the HTML HUD; WebXR sessions use in-scene canvas panels plus controller select for advancing.
- The five captured GLBs are normalized by bounding box at runtime because their original units differ.
- `serve:https:lan` regenerates the local self-signed certificate with the detected LAN IP so another device can reach the Mac. The headset and computer must be on the same Wi-Fi/LAN, and the headset browser may require accepting the self-signed certificate warning or trusting the generated certificate.
