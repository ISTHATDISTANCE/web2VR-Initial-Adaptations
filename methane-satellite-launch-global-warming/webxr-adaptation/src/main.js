import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { VRButton } from "three/examples/jsm/webxr/VRButton.js";

const INSTANCE_URL = new URL("../data/story-instance.json", import.meta.url).href;
const EARTH_RADIUS = 0.95;
const TEXT_PAGE_CHAR_LIMIT = 760;
const ORBIT_RADIUS = 1.42;

const dom = {
  scene: document.querySelector("#scene"),
  sectionLabel: document.querySelector("#sectionLabel"),
  beatCounter: document.querySelector("#beatCounter"),
  beatTitle: document.querySelector("#beatTitle"),
  beatText: document.querySelector("#beatText"),
  pageCounter: document.querySelector("#pageCounter"),
  dataDrawer: document.querySelector("#dataDrawer"),
  backButton: document.querySelector("#backButton"),
  replayButton: document.querySelector("#replayButton"),
  pauseButton: document.querySelector("#pauseButton"),
  dataButton: document.querySelector("#dataButton"),
  nextButton: document.querySelector("#nextButton"),
};

const state = {
  instance: null,
  beatIndex: 0,
  pageIndex: 0,
  pages: [],
  paused: false,
  showData: false,
  transition: {
    start: 0,
    duration: 1500,
    from: new THREE.Euler(0, 0, 0),
    to: new THREE.Euler(0, 0, 0),
  },
  targetVector: new THREE.Vector3(0, 0, EARTH_RADIUS),
  beatStartedAt: 0,
  lastFrameTime: performance.now(),
  plumes: [],
  satelliteNodes: {},
  componentLabelGroups: new Map(),
  componentAnchors: new Map(),
};

const scene = new THREE.Scene();
scene.background = new THREE.Color("#0e1110");
scene.fog = new THREE.Fog("#0e1110", 7, 12);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.01, 100);
camera.position.set(0, 1.55, 0.15);
camera.lookAt(0.56, 1.38, -2.72);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.xr.enabled = true;
dom.scene.appendChild(renderer.domElement);

const vrButton = VRButton.createButton(renderer);
vrButton.classList.add("vr-entry-button");
document.body.appendChild(vrButton);

const worldGroup = new THREE.Group();
worldGroup.position.set(0.7, 1.34, -2.82);
scene.add(worldGroup);

const earthGroup = new THREE.Group();
const markerGroup = new THREE.Group();
const effectGroup = new THREE.Group();
const satelliteRoot = new THREE.Group();
const modelLabelGroup = new THREE.Group();
worldGroup.add(earthGroup, markerGroup, effectGroup, satelliteRoot);
satelliteRoot.add(modelLabelGroup);

const atmosphere = new THREE.Mesh(
  new THREE.SphereGeometry(EARTH_RADIUS * 1.035, 96, 48),
  new THREE.MeshBasicMaterial({
    color: "#9af2ff",
    transparent: true,
    opacity: 0.1,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }),
);
earthGroup.add(atmosphere);

const orbitRing = new THREE.Mesh(
  new THREE.TorusGeometry(ORBIT_RADIUS, 0.006, 8, 160),
  new THREE.MeshBasicMaterial({ color: "#f3d86b", transparent: true, opacity: 0.34 }),
);
orbitRing.rotation.x = THREE.MathUtils.degToRad(58);
effectGroup.add(orbitRing);

const targetFootprint = new THREE.Mesh(
  new THREE.RingGeometry(0.14, 0.2, 72),
  new THREE.MeshBasicMaterial({
    color: "#f3d86b",
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),
);
effectGroup.add(targetFootprint);

const beamLine = new THREE.Line(
  new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, 1)]),
  new THREE.LineBasicMaterial({
    color: "#f3d86b",
    transparent: true,
    opacity: 0.8,
  }),
);
effectGroup.add(beamLine);

const downlinkLine = new THREE.Line(
  new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, 1)]),
  new THREE.LineBasicMaterial({
    color: "#58b8ff",
    transparent: true,
    opacity: 0.0,
  }),
);
effectGroup.add(downlinkLine);

const textPanel = createPanelMesh(1.55, 1.05);
textPanel.position.set(-1.17, 1.55, -2.08);
textPanel.rotation.y = THREE.MathUtils.degToRad(-8);
textPanel.visible = false;
scene.add(textPanel);

const dataPanel = createPanelMesh(1.12, 0.82);
dataPanel.position.set(1.78, 1.43, -2.18);
dataPanel.rotation.y = THREE.MathUtils.degToRad(14);
dataPanel.visible = false;
scene.add(dataPanel);

const textureLoader = new THREE.TextureLoader();

init();

async function init() {
  addRoom();
  addLights();
  addStars();
  wireControls();

  state.instance = await fetchJson(INSTANCE_URL);
  await addEarth();
  await loadSatellite();

  applyBeat(0);
  document.body.classList.add("ready");
  renderer.setAnimationLoop(render);
}

function addRoom() {
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.4, 96),
    new THREE.MeshBasicMaterial({ color: "#171916", transparent: true, opacity: 0.7 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  scene.add(floor);

  const horizon = new THREE.Mesh(
    new THREE.RingGeometry(1.52, 1.55, 160),
    new THREE.MeshBasicMaterial({ color: "#46533f", transparent: true, opacity: 0.26 }),
  );
  horizon.rotation.x = -Math.PI / 2;
  horizon.position.set(0.7, 0.01, -2.82);
  scene.add(horizon);
}

function addLights() {
  scene.add(new THREE.HemisphereLight("#f7f1e5", "#1d2c22", 1.35));
  const key = new THREE.DirectionalLight("#fff4da", 2.5);
  key.position.set(-2, 4, 3);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#7be495", 1.2);
  rim.position.set(4, 2, -4);
  scene.add(rim);
}

function addStars() {
  const positions = [];
  for (let i = 0; i < 450; i += 1) {
    const radius = 8 + Math.random() * 4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(THREE.MathUtils.randFloatSpread(1));
    positions.push(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.cos(phi),
      radius * Math.sin(phi) * Math.sin(theta),
    );
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const stars = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({ color: "#f7f1e5", size: 0.012, transparent: true, opacity: 0.5 }),
  );
  scene.add(stars);
}

async function addEarth() {
  const texture = await loadTexture(assetUrl(state.instance.assets.earthTexture));
  texture.colorSpace = THREE.SRGBColorSpace;
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(EARTH_RADIUS, 128, 64),
    new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.84,
      metalness: 0.02,
    }),
  );
  earth.rotation.y = THREE.MathUtils.degToRad(-28);
  earthGroup.add(earth);
}

async function loadSatellite() {
  const loader = new GLTFLoader();
  try {
    const gltf = await loader.loadAsync(assetUrl(state.instance.assets.satelliteModel));
    const satellite = gltf.scene.clone(true);
    normalizeObject(satellite, 0.7, { excludeNames: new Set(["methaneSAT-ray"]) });
    satellite.rotation.set(THREE.MathUtils.degToRad(8), THREE.MathUtils.degToRad(90), THREE.MathUtils.degToRad(-8));
    satellite.traverse((child) => {
      if (child.isMesh && child.material) {
        child.material = child.material.clone();
        if ("emissive" in child.material) {
          child.material.emissive = new THREE.Color("#24342e");
          child.material.emissiveIntensity = 0.18;
        }
        if (child.name === "methaneSAT-ray") {
          child.material.transparent = true;
          child.material.opacity = 0.72;
          child.material.depthWrite = false;
        }
        child.material.envMapIntensity = 0.9;
      }
    });
    satelliteRoot.add(satellite);
    registerSatelliteNodes(satellite);
    createComponentLabels();
  } catch (error) {
    console.warn("Falling back to procedural satellite:", error);
    satelliteRoot.add(makeFallbackSatellite());
    createFallbackComponentLabels();
  }
}

function makeFallbackSatellite() {
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.18, 0.28),
    new THREE.MeshStandardMaterial({ color: "#d7d1bd", roughness: 0.45, metalness: 0.35 }),
  );
  const panelMaterial = new THREE.MeshStandardMaterial({ color: "#476a85", roughness: 0.4, metalness: 0.2 });
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.02, 0.18), panelMaterial);
  const right = left.clone();
  left.position.x = -0.34;
  right.position.x = 0.34;
  group.add(body, left, right);
  return group;
}

function normalizeObject(object, targetSize, options = {}) {
  const box = boxForVisibleHardware(object, options.excludeNames);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  object.position.sub(center);
  object.scale.setScalar(targetSize / maxDim);
}

function boxForVisibleHardware(object, excludeNames = new Set()) {
  const box = new THREE.Box3();
  object.updateMatrixWorld(true);
  object.traverse((child) => {
    if (!child.isMesh || shouldExcludeFromBounds(child, excludeNames)) return;
    const childBox = new THREE.Box3().setFromObject(child);
    if (!childBox.isEmpty()) box.union(childBox);
  });
  return box.isEmpty() ? new THREE.Box3().setFromObject(object) : box;
}

function shouldExcludeFromBounds(child, excludeNames) {
  if (!excludeNames?.size) return false;
  let current = child;
  while (current) {
    if (excludeNames.has(current.name)) return true;
    current = current.parent;
  }
  return false;
}

function registerSatelliteNodes(root) {
  state.satelliteNodes = {};
  root.updateMatrixWorld(true);
  root.traverse((child) => {
    if (child.name) {
      state.satelliteNodes[child.name] = child;
    }
  });
}

function createComponentLabels() {
  clearGroup(modelLabelGroup);
  state.componentLabelGroups.clear();
  state.componentAnchors.clear();
  scene.updateMatrixWorld(true);
  [
    {
      id: "gas-sensor-housing",
      text: "Gas sensor housing",
      nodeName: "mSat_reduced_uni_body_reduced",
      fallback: new THREE.Vector3(-0.08, 0.08, 0.02),
      offset: new THREE.Vector3(-0.22, 0.18, 0.1),
      color: "#f7f1e5",
    },
    {
      id: "infrared-sensor",
      text: "Infrared sensor",
      nodeName: "methaneSAT-ray",
      anchorMode: "box-max",
      fallback: new THREE.Vector3(0.08, -0.02, 0.18),
      offset: new THREE.Vector3(0.2, 0.16, 0.12),
      color: "#f3d86b",
    },
    {
      id: "spectrometer",
      text: "Spectrometer",
      nodeName: "mSat_reduced_uni_spectros_reduced",
      fallback: new THREE.Vector3(0.08, 0.02, -0.06),
      offset: new THREE.Vector3(0.24, -0.14, 0.08),
      color: "#58b8ff",
    },
  ].forEach((config) => {
    const anchor = componentAnchor(config.nodeName, config.fallback, config.anchorMode);
    const labelPosition = anchor.clone().add(config.offset);
    const group = new THREE.Group();
    group.visible = false;

    const marker = new THREE.Mesh(
      new THREE.SphereGeometry(0.018, 18, 12),
      new THREE.MeshBasicMaterial({ color: config.color }),
    );
    marker.position.copy(anchor);
    group.add(marker);

    const leader = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([anchor, labelPosition]),
      new THREE.LineBasicMaterial({ color: config.color, transparent: true, opacity: 0.86 }),
    );
    group.add(leader);

    const label = makeLabelSprite(config.text);
    label.position.copy(labelPosition);
    label.scale.set(0.22, 0.055, 1);
    group.add(label);

    modelLabelGroup.add(group);
    state.componentLabelGroups.set(config.id, group);
    state.componentAnchors.set(config.id, anchor);
  });
}

function createFallbackComponentLabels() {
  state.satelliteNodes = {};
  createComponentLabels();
}

function componentAnchor(nodeName, fallback, anchorMode = "center") {
  const node = state.satelliteNodes[nodeName];
  if (!node) return fallback.clone();
  const box = new THREE.Box3().setFromObject(node);
  if (box.isEmpty()) return fallback.clone();
  const point = anchorMode === "box-max" ? box.max.clone() : box.getCenter(new THREE.Vector3());
  return satelliteRoot.worldToLocal(point);
}

function wireControls() {
  dom.backButton.addEventListener("click", back);
  dom.replayButton.addEventListener("click", replayBeat);
  dom.pauseButton.addEventListener("click", togglePause);
  dom.dataButton.addEventListener("click", toggleData);
  dom.nextButton.addEventListener("click", next);
  window.addEventListener("keydown", (event) => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
    if (event.code === "ArrowRight" || event.code === "Space") {
      event.preventDefault();
      next();
    } else if (event.code === "ArrowLeft") {
      event.preventDefault();
      back();
    } else if (event.code === "KeyP") {
      event.preventDefault();
      togglePause();
    } else if (event.code === "KeyR") {
      event.preventDefault();
      replayBeat();
    } else if (event.code === "KeyD") {
      event.preventDefault();
      toggleData();
    }
  });
  window.addEventListener("resize", onResize);

  const controllerA = renderer.xr.getController(0);
  const controllerB = renderer.xr.getController(1);
  [controllerA, controllerB].forEach((controller) => {
    controller.addEventListener("select", next);
    controller.addEventListener("squeeze", togglePause);
    scene.add(controller);
  });
  renderer.xr.addEventListener("sessionstart", updateXrPanelVisibility);
  renderer.xr.addEventListener("sessionend", updateXrPanelVisibility);
}

function next() {
  if (!state.instance) return;
  if (state.pageIndex < state.pages.length - 1) {
    state.pageIndex += 1;
    updatePanels();
    return;
  }
  if (state.beatIndex < state.instance.beats.length - 1) {
    applyBeat(state.beatIndex + 1);
  }
}

function back() {
  if (!state.instance) return;
  if (state.pageIndex > 0) {
    state.pageIndex -= 1;
    updatePanels();
    return;
  }
  if (state.beatIndex > 0) {
    applyBeat(state.beatIndex - 1, { page: "last" });
  }
}

function replayBeat() {
  applyBeat(state.beatIndex);
}

function togglePause() {
  state.paused = !state.paused;
  dom.pauseButton.textContent = state.paused ? "Resume" : "Pause";
}

function toggleData() {
  state.showData = !state.showData;
  dom.dataDrawer.classList.toggle("visible", state.showData);
  dom.dataButton.textContent = state.showData ? "Hide data" : "Data";
  dom.dataButton.setAttribute("aria-pressed", String(state.showData));
  updateXrPanelVisibility();
  updatePanels();
}

function applyBeat(index, options = {}) {
  state.beatIndex = THREE.MathUtils.clamp(index, 0, state.instance.beats.length - 1);
  const beat = currentBeat();
  state.pages = paginateText(beat.verbatimText);
  state.pageIndex = options.page === "last" ? state.pages.length - 1 : 0;

  const targetSite = siteForBeat(beat);
  state.targetVector.copy(latLonToVector(targetSite.lat, targetSite.lon, EARTH_RADIUS * 1.01));

  state.transition.start = performance.now();
  state.transition.duration = transitionDuration(beat.transition);
  state.transition.from.copy(worldGroup.rotation);
  state.transition.to.copy(isModelScene(beat) ? new THREE.Euler(0, 0, 0) : rotationForFocus(targetSite));
  state.beatStartedAt = performance.now();

  rebuildSceneFocus(beat);
  updateModeEffects(beat);
  updatePanels();
}

function rebuildSceneFocus(beat) {
  clearGroup(markerGroup);
  state.plumes.length = 0;
  if (isModelScene(beat)) {
    return;
  }

  const focusSites = new Set(beat.focusSites || []);
  Object.values(state.instance.sites).forEach((site) => {
    if (focusSites.has(site.id)) {
      addSiteMarker(site, beat.visualMode);
    }
  });
}

function addSiteMarker(site, visualMode) {
  const color = colorForMode(visualMode);
  const activeScale = site.id === currentBeat().targetSite ? 1.18 : 0.9;
  const intensity = plumeIntensity(visualMode) * activeScale;
  const normal = latLonToVector(site.lat, site.lon, 1).normalize();
  const surface = normal.clone().multiplyScalar(EARTH_RADIUS * 1.015);

  const dot = new THREE.Mesh(
    new THREE.SphereGeometry(0.024 * activeScale, 18, 12),
    new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 1.15,
      roughness: 0.5,
    }),
  );
  dot.position.copy(surface);
  markerGroup.add(dot);

  const plume = new THREE.Mesh(
    new THREE.ConeGeometry(0.075 * intensity, 0.42 * intensity, 28, 1, true),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: visualMode === "reduction" ? 0.22 : 0.38,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  plume.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
  plume.position.copy(surface.clone().add(normal.clone().multiplyScalar(0.18 * intensity)));
  plume.userData.phase = Math.random() * Math.PI * 2;
  plume.userData.baseScale = intensity;
  markerGroup.add(plume);
  state.plumes.push(plume);

  const label = makeLabelSprite(site.name);
  label.position.copy(normal.clone().multiplyScalar(EARTH_RADIUS * 1.22));
  markerGroup.add(label);
}

function updateModeEffects(beat) {
  updateComponentLabels(beat);
  const mode = beat.visualMode;
  const modelScene = isModelScene(beat);

  if (modelScene) {
    earthGroup.position.set(-0.18, -0.12, -0.35);
    earthGroup.scale.setScalar(0.72);
    markerGroup.visible = false;
    orbitRing.visible = false;
    atmosphere.material.opacity = mode === "model-eye" ? 0.16 : 0.1;
    const showBeam = ["model-infrared", "model-spectrometer", "model-downlink"].includes(beat.sceneMode);
    beamLine.visible = showBeam;
    targetFootprint.visible = showBeam;
    downlinkLine.visible = beat.sceneMode === "model-downlink";
    beamLine.material.opacity = showBeam ? 0.9 : 0;
    targetFootprint.material.opacity = beat.sceneMode === "model-infrared" ? 0.78 : 0.56;
    downlinkLine.material.opacity = beat.sceneMode === "model-downlink" ? 0.82 : 0;
    setRayVisibility(showBeam);
    return;
  }

  earthGroup.position.set(0, 0, 0);
  earthGroup.scale.setScalar(1);
  markerGroup.visible = true;
  orbitRing.visible = true;
  beamLine.visible = true;
  targetFootprint.visible = true;
  downlinkLine.visible = true;
  setRayVisibility(mode === "sensor-beam" || mode === "wide-scan" || mode === "downlink");
  atmosphere.material.opacity = mode === "heat-blanket" ? 0.26 : mode === "reduction" ? 0.08 : 0.12;
  orbitRing.material.opacity = mode === "global-orbit" || mode === "wide-scan" ? 0.5 : 0.28;
  beamLine.material.opacity = mode === "sensor-beam" || mode === "wide-scan" || mode === "downlink" ? 0.86 : 0.46;
  downlinkLine.material.opacity = mode === "downlink" ? 0.76 : 0.0;
  targetFootprint.material.color.set(mode === "downlink" ? "#58b8ff" : "#f3d86b");
  targetFootprint.material.opacity = mode === "wide-scan" ? 0.86 : 0.62;
  targetFootprint.scale.setScalar(mode === "wide-scan" ? 1.55 : 1);
}

function updateComponentLabels(beat) {
  state.componentLabelGroups.forEach((group) => {
    group.visible = false;
  });
  (beat.componentLabels || []).forEach((label) => {
    const group = state.componentLabelGroups.get(label.id);
    if (group) group.visible = true;
  });
}

function setRayVisibility(visible) {
  const ray = state.satelliteNodes["methaneSAT-ray"];
  if (!ray) return;
  ray.visible = visible;
  ray.traverse?.((child) => {
    if (child.material) {
      child.material.opacity = visible ? 0.72 : 0.18;
    }
  });
}

function updatePanels() {
  const beat = currentBeat();
  const pageText = state.pages[state.pageIndex] || "";
  dom.sectionLabel.textContent = beat.section;
  dom.beatCounter.textContent = `${state.beatIndex + 1} / ${state.instance.beats.length}`;
  dom.beatTitle.textContent = beat.title;
  dom.beatText.innerHTML = paragraphsToHtml(pageText);
  dom.pageCounter.textContent = state.pages.length > 1 ? `Page ${state.pageIndex + 1} of ${state.pages.length}` : "";
  dom.backButton.disabled = state.beatIndex === 0 && state.pageIndex === 0;
  dom.nextButton.disabled = state.beatIndex === state.instance.beats.length - 1 && state.pageIndex === state.pages.length - 1;
  drawStoryPanel(textPanel, beat, pageText);
  drawDataDrawer(beat);
  drawDataPanel(dataPanel, beat);
}

function drawStoryPanel(panel, beat, pageText) {
  const { ctx, texture, canvas } = panel.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPanelBackground(ctx, canvas.width, canvas.height);

  ctx.fillStyle = "#b9c1b4";
  ctx.font = "700 24px Arial, sans-serif";
  ctx.textBaseline = "top";
  ctx.fillText(`${state.beatIndex + 1} / ${state.instance.beats.length}`, 48, 42);

  ctx.fillStyle = "#f3d86b";
  ctx.font = "700 26px Arial, sans-serif";
  drawWrapped(ctx, beat.section, 48, 78, 920, 32, 2);

  ctx.fillStyle = "#f7f1e5";
  ctx.font = "700 34px Georgia, serif";
  const titleBottom = drawWrapped(ctx, beat.title, 48, 150, 920, 42, 2);

  ctx.fillStyle = "#efe7da";
  ctx.font = "28px Arial, sans-serif";
  const bodyY = titleBottom + 22;
  drawWrapped(ctx, pageText, 48, bodyY, 920, 38, 12);

  if (state.pages.length > 1) {
    ctx.fillStyle = "#f3d86b";
    ctx.font = "700 22px Arial, sans-serif";
    ctx.fillText(`Page ${state.pageIndex + 1} of ${state.pages.length}`, 48, canvas.height - 58);
  }
  texture.needsUpdate = true;
}

function drawDataDrawer(beat) {
  const focusSites = (beat.focusSites || [])
    .map((id) => state.instance.sites[id])
    .filter(Boolean)
    .slice(0, 8);
  const facts = (beat.dataFacts || [])
    .map((fact) => `<li>${escapeHtml(fact)}</li>`)
    .join("");
  const labels = (beat.componentLabels || [])
    .map((label) => `<li><strong>${escapeHtml(label.text)}:</strong> ${escapeHtml(label.role)}</li>`)
    .join("");
  const sites = focusSites
    .map((site) => `<li><strong>${escapeHtml(site.name)}:</strong> ${escapeHtml(site.role)}</li>`)
    .join("");
  const source = beat.sourceKind
    ? `<li><strong>Source:</strong> ${escapeHtml(beat.sourceKind)}${beat.sourceId ? ` / ${escapeHtml(beat.sourceId)}` : ""}</li>`
    : "";
  dom.dataDrawer.innerHTML = `
    <h2>${escapeHtml(beat.title)}</h2>
    <div class="drawer-meta">${escapeHtml(beat.sceneMode || beat.visualMode)} | ${escapeHtml(beat.readerAction)}</div>
    <ul>${source}${facts}${labels}${sites}</ul>
  `;
}

function drawDataPanel(panel, beat) {
  const { ctx, texture, canvas } = panel.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!state.showData) {
    texture.needsUpdate = true;
    return;
  }
  drawPanelBackground(ctx, canvas.width, canvas.height);
  ctx.fillStyle = "#58b8ff";
  ctx.font = "700 28px Arial, sans-serif";
  ctx.fillText("Current beat data", 42, 42);
  ctx.fillStyle = "#efe7da";
  ctx.font = "24px Arial, sans-serif";
  let y = 92;
  (beat.dataFacts || []).slice(0, 6).forEach((fact) => {
    y = drawWrapped(ctx, fact, 42, y, 690, 32, 2) + 8;
  });
  texture.needsUpdate = true;
}

function createPanelMesh(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 768;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
  mesh.userData.canvas = canvas;
  mesh.userData.ctx = canvas.getContext("2d");
  mesh.userData.texture = texture;
  return mesh;
}

function render(frameTime = performance.now()) {
  const delta = Math.min((frameTime - state.lastFrameTime) / 1000, 0.05);
  state.lastFrameTime = frameTime;
  if (!state.paused) {
    animateTransition();
    animateSatellite(frameTime);
    animatePlumes(frameTime, delta);
    earthGroup.rotation.y += delta * 0.025;
  }
  updateBeamGeometry();
  renderer.render(scene, camera);
}

function animateTransition() {
  const { start, duration, from, to } = state.transition;
  const raw = THREE.MathUtils.clamp((performance.now() - start) / duration, 0, 1);
  const t = easeInOutCubic(raw);
  worldGroup.rotation.x = THREE.MathUtils.lerp(from.x, to.x, t);
  worldGroup.rotation.y = THREE.MathUtils.lerp(from.y, to.y, t);
  worldGroup.rotation.z = 0;
}

function animateSatellite(frameTime) {
  const beat = currentBeat();
  if (isModelScene(beat)) {
    animateStagedModel(beat, frameTime);
    return;
  }
  satelliteRoot.scale.setScalar(0.72);
  const base = beat?.orbitProgress || 0;
  const progress = (base + (frameTime - state.beatStartedAt) * 0.000035) % 1;
  const angle = progress * Math.PI * 2;
  const targetNormal = state.targetVector.clone().normalize();
  const axis = Math.abs(targetNormal.dot(new THREE.Vector3(0, 1, 0))) > 0.9
    ? new THREE.Vector3(1, 0, 0)
    : new THREE.Vector3(0, 1, 0);
  const tangent = new THREE.Vector3().crossVectors(axis, targetNormal).normalize();
  const bitangent = new THREE.Vector3().crossVectors(targetNormal, tangent).normalize();
  satelliteRoot.position.copy(targetNormal.multiplyScalar(ORBIT_RADIUS));
  satelliteRoot.position.add(tangent.multiplyScalar(Math.cos(angle) * 0.2));
  satelliteRoot.position.add(bitangent.multiplyScalar(Math.sin(angle) * 0.16));
  satelliteRoot.lookAt(new THREE.Vector3(0, 0, 0));
}

function animateStagedModel(beat, frameTime) {
  const elapsed = (frameTime - state.beatStartedAt) * 0.001;
  const pose = stagedPoseForBeat(beat);
  satelliteRoot.position.copy(pose.position);
  satelliteRoot.scale.setScalar(pose.scale);
  satelliteRoot.rotation.set(
    pose.rotation.x + Math.sin(elapsed * 0.8) * 0.025,
    pose.rotation.y + Math.sin(elapsed * 0.6) * 0.04,
    pose.rotation.z,
  );
}

function animatePlumes(frameTime) {
  state.plumes.forEach((plume) => {
    const pulse = 1 + Math.sin(frameTime * 0.002 + plume.userData.phase) * 0.11;
    plume.scale.setScalar(pulse);
    plume.material.opacity = (currentBeat().visualMode === "reduction" ? 0.18 : 0.32) + (pulse - 1) * 0.22;
  });
}

function updateBeamGeometry() {
  if (!state.instance) return;
  const beat = currentBeat();
  const beamStart = isModelScene(beat)
    ? componentAnchorInWorldGroup("infrared-sensor") || satelliteRoot.position
    : satelliteRoot.position;
  const beamTarget = earthSurfacePoint(state.targetVector, 1.018, beat);
  beamLine.geometry.setFromPoints([beamStart, beamTarget]);

  const downlinkTarget = earthSurfacePoint(latLonToVector(37.4, -122.1, EARTH_RADIUS), 1.03, beat);
  downlinkLine.geometry.setFromPoints([beamStart, downlinkTarget]);

  const normal = state.targetVector.clone().normalize();
  targetFootprint.position.copy(beamTarget);
  targetFootprint.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
}

function earthSurfacePoint(vector, radiusMultiplier, beat) {
  const normal = vector.clone().normalize();
  if (isModelScene(beat)) {
    return earthGroup.position
      .clone()
      .add(normal.multiplyScalar(EARTH_RADIUS * earthGroup.scale.x * radiusMultiplier));
  }
  return normal.multiplyScalar(EARTH_RADIUS * radiusMultiplier);
}

function updateXrPanelVisibility() {
  const inXr = renderer.xr.isPresenting;
  textPanel.visible = inXr;
  dataPanel.visible = inXr && state.showData;
}

function currentBeat() {
  return state.instance.beats[state.beatIndex];
}

function isModelScene(beat) {
  return beat?.sourceKind === "threebird-annotation" || beat?.sceneMode?.startsWith("model-");
}

function stagedPoseForBeat(beat) {
  const compactViewport = window.innerWidth < 700;
  const base = {
    position: compactViewport
      ? new THREE.Vector3(-0.12, 0.9, 1.08)
      : new THREE.Vector3(0.28, 0.52, 1.16),
    scale: compactViewport ? 1.68 : 2.3,
    rotation: new THREE.Euler(
      THREE.MathUtils.degToRad(-8),
      THREE.MathUtils.degToRad(-28),
      THREE.MathUtils.degToRad(3),
    ),
  };
  if (beat.sceneMode === "model-infrared") {
    base.rotation.y = THREE.MathUtils.degToRad(-18);
    base.rotation.x = THREE.MathUtils.degToRad(-4);
  } else if (beat.sceneMode === "model-spectrometer") {
    base.rotation.y = THREE.MathUtils.degToRad(-42);
    base.rotation.x = THREE.MathUtils.degToRad(-2);
  } else if (beat.sceneMode === "model-downlink") {
    base.position.set(
      compactViewport ? -0.12 : 0.28,
      compactViewport ? 0.92 : 0.54,
      compactViewport ? 1.04 : 1.12,
    );
    base.rotation.y = THREE.MathUtils.degToRad(-24);
  }
  return base;
}

function componentAnchorInWorldGroup(labelId) {
  const anchor = state.componentAnchors.get(labelId);
  if (!anchor) return null;
  const world = satelliteRoot.localToWorld(anchor.clone());
  return worldGroup.worldToLocal(world);
}

function siteForBeat(beat) {
  return state.instance.sites[beat.targetSite] || state.instance.sites[beat.focusSites?.[0]] || { lat: 20, lon: 0 };
}

function plumeIntensity(mode) {
  if (mode === "heat-blanket") return 1.24;
  if (mode === "wide-scan") return 0.92;
  if (mode === "reduction") return 0.46;
  if (mode === "leak-discovery") return 1.12;
  return 0.82;
}

function colorForMode(mode) {
  const colors = state.instance?.colors || {};
  if (mode === "downlink") return colors.downlink || "#58b8ff";
  if (mode === "heat-blanket") return colors.warning || "#ff8b55";
  if (mode === "sensor-beam" || mode === "wide-scan") return colors.scan || "#f3d86b";
  return colors.methane || "#7be495";
}

function paginateText(text) {
  const paragraphs = text.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
  const pages = [];
  let current = "";
  paragraphs.forEach((paragraph) => {
    const nextBlock = current ? `${current}\n\n${paragraph}` : paragraph;
    if (nextBlock.length <= TEXT_PAGE_CHAR_LIMIT) {
      current = nextBlock;
      return;
    }
    if (current) pages.push(current);
    current = "";
    const words = paragraph.split(/\s+/);
    let chunk = "";
    words.forEach((word) => {
      const candidate = chunk ? `${chunk} ${word}` : word;
      if (candidate.length > TEXT_PAGE_CHAR_LIMIT && chunk) {
        pages.push(chunk);
        chunk = word;
      } else {
        chunk = candidate;
      }
    });
    current = chunk;
  });
  if (current) pages.push(current);
  return pages.length ? pages : [text];
}

function paragraphsToHtml(text) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function rotationForFocus(site) {
  const lat = site?.lat || 14;
  const lon = site?.lon || 0;
  return new THREE.Euler(
    THREE.MathUtils.degToRad(THREE.MathUtils.clamp(lat * 0.36, -26, 26)),
    THREE.MathUtils.degToRad(-lon),
    0,
  );
}

function transitionDuration(transition) {
  if (transition === "same-focus-intensify") return 900;
  if (transition === "fade-dissolve") return 1700;
  if (transition === "fade-in") return 1500;
  return 1300;
}

function latLonToVector(lat, lon, radius) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.sin(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.cos(theta),
  );
}

function makeLabelSprite(text) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(10, 11, 10, 0.78)";
  roundedRect(ctx, 8, 24, 496, 68, 8);
  ctx.fill();
  ctx.fillStyle = "#f7f1e5";
  ctx.font = "700 29px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(truncate(text, 27), 256, 58);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
  sprite.scale.set(0.35, 0.088, 1);
  return sprite;
}

function drawPanelBackground(ctx, width, height) {
  ctx.fillStyle = "rgba(10, 11, 10, 0.88)";
  roundedRect(ctx, 0, 0, width, height, 34);
  ctx.fill();
  ctx.strokeStyle = "rgba(247, 241, 229, 0.28)";
  ctx.lineWidth = 4;
  roundedRect(ctx, 8, 8, width - 16, height - 16, 26);
  ctx.stroke();
}

function drawWrapped(ctx, text, x, y, maxWidth, lineHeight, maxLines = 100) {
  const words = String(text).split(/\s+/);
  let line = "";
  let lines = 0;
  let cursorY = y;
  words.forEach((word) => {
    if (lines >= maxLines) return;
    const testLine = line ? `${line} ${word}` : word;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, x, cursorY);
      cursorY += lineHeight;
      lines += 1;
      line = word;
    } else {
      line = testLine;
    }
  });
  if (line && lines < maxLines) {
    ctx.fillText(line, x, cursorY);
    cursorY += lineHeight;
  }
  return cursorY;
}

function roundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function clearGroup(group) {
  [...group.children].forEach((child) => {
    group.remove(child);
    disposeObject(child);
  });
}

function disposeObject(object) {
  object.traverse?.((child) => {
    child.geometry?.dispose?.();
    if (Array.isArray(child.material)) {
      child.material.forEach((material) => material.dispose?.());
    } else {
      child.material?.dispose?.();
    }
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function truncate(value, maxLength) {
  return value.length > maxLength ? `${value.slice(0, maxLength - 1)}...` : value;
}

function easeInOutCubic(value) {
  return value < 0.5 ? 4 * value * value * value : 1 - ((-2 * value + 2) ** 3) / 2;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch ${url}: ${response.status}`);
  return response.json();
}

async function loadTexture(url) {
  return new Promise((resolve, reject) => {
    textureLoader.load(url, resolve, undefined, reject);
  });
}

function assetUrl(relPath) {
  const root = state.instance.assetRoot.replace(/\/$/, "");
  return `${root}/${relPath}`;
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
