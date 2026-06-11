# Web2VR Initial Adaptations

This package contains ten WebXR adaptations of captured interactive story assets. Each story keeps its source capture, generated WebXR data, source app, and static build output inside its own story folder.

## Requirements

- Node.js 24 or newer
- npm
- Python 3
- OpenSSL, used by `https_server.py` to generate a local self-signed certificate
- A WebXR-capable browser or headset browser for immersive testing

## Setup

```sh
git clone https://github.com/ISTHATDISTANCE/web2VR-Initial-Adaptations.git
cd web2VR-Initial-Adaptations
npm install
npm run check
```

Build every static adaptation:

```sh
npm run build:all
```

Build one adaptation:

```sh
npm run build:webxr
npm run build:methane-webxr
npm run build:kadarius-webxr
npm run build:wales-webxr
npm run build:statue-webxr
npm run build:carr-webxr
npm run build:thai-cave-webxr
npm run build:bowie-webxr
npm run build:pluto-webxr
npm run build:polar-webxr
```

## Adaptations

| Story folder | Adaptation | Beats |
| --- | --- | ---: |
| `global-migration` | Global migration flows and corridors | 38 |
| `methane-satellite-launch-global-warming` | MethaneSAT and orbital climate monitoring | 11 |
| `kadarius-toney-punt-return-super-bowl-chiefs` | Kansas City's 65-yard Super Bowl punt return | 16 |
| `wales-usmnt-world-cup-goal-pulisic` | Christian Pulisic's U.S. goal against Wales | 7 |
| `statue-of-liberty-torch-ar-ul` | Lady Liberty's torch in AR/WebXR | 10 |
| `carr-fire-ar-ul` | Carr Fire tornado damage and aftermath | 9 |
| `thai-cave-rescue-ar-ul` | Thai cave rescue route and environment | 8 |
| `bowie-costumes-ar-3d-ul` | David Bowie costumes as staged 3D objects | 10 |
| `is-pluto-a-planet` | Pluto and planetary classification | 7 |
| `polar-vortex-extreme-cold` | Polar vortex formation and cold-air movement | 5 |

Each folder follows this layout:

```text
<story-slug>/
  captures/active/            captured source assets
  webxr-adaptation/           Vite/Three.js source app
  webxr-adaptation/data/      generated story instance JSON
  dist-webxr-adaptation/      static build output
  analysis/                   adaptation notes
  discovery/                  source discovery JSON
```

## Local HTTPS Server

WebXR requires a secure context. Use the bundled Python server from this package root:

```sh
npm run serve:https
```

The server generates a local self-signed certificate under `.certs/` if one is missing or does not match the required hosts. The default certificate includes these subject alternative names:

- `localhost`
- `127.0.0.1`

Open source apps with:

```text
https://127.0.0.1:8443/<story-slug>/webxr-adaptation/
```

Open static builds with:

```text
https://127.0.0.1:8443/<story-slug>/dist-webxr-adaptation/
```

For example:

```text
https://127.0.0.1:8443/global-migration/webxr-adaptation/
https://127.0.0.1:8443/global-migration/dist-webxr-adaptation/
```

The browser may show a certificate warning because the certificate is self-signed. Accept the warning for local testing, or install/trust the generated certificate if your browser or headset requires that.

## Headset/LAN Testing

Put the computer and headset on the same Wi-Fi/LAN, then run:

```sh
npm run serve:https:lan
```

LAN mode binds the server to `0.0.0.0`, detects this computer's LAN IP, includes that IP in the certificate subject alternative names, and prints headset-ready URLs:

```text
https://<LAN-IP>:8443/<story-slug>/webxr-adaptation/
```

If the LAN IP changes, or if the headset browser rejects the certificate, delete `.certs/` and rerun `npm run serve:https:lan` so the certificate is regenerated. You can also pass a specific reachable host or IP:

```sh
python3 https_server.py --lan --public-host 192.168.1.25
```

If port `8443` is already in use, choose another port:

```sh
python3 https_server.py --lan --port 8444
```

Then open the printed `https://<LAN-IP>:8444/...` URL in the headset browser.

## Development Notes

- Source apps use Vite and Three.js and load captured assets from `/<story-slug>/captures/active`.
- Static builds use a Vite base path of `/<story-slug>/dist-webxr-adaptation/`.
- The HTTPS server serves this package root, so `node_modules`, story app files, static builds, and captured assets resolve from one origin.
- Per-story README files live under `<story-slug>/webxr-adaptation/README.md`.
