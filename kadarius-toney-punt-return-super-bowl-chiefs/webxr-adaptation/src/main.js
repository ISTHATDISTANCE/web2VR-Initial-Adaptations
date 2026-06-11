import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { VRButton } from "three/examples/jsm/webxr/VRButton.js";

const INSTANCE_URL = new URL("../data/story-instance.json", import.meta.url).href;
const TEXT_PAGE_CHAR_LIMIT = 760;
const FIELD_SCALE = 0.052;
const SOURCE_OFFSET = new THREE.Vector3(-28, 0, -24);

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
  lastFrameTime: performance.now(),
  beatStartedAt: performance.now(),
  progress: 0,
  progressFrom: 0,
  progressTo: 0,
  progressStart: performance.now(),
  progressDuration: 900,
  modelNodes: {},
  highlightNodes: new Set(),
  routeCurve: null,
  landmarkSprites: [],
};

const scene = new THREE.Scene();
scene.background = new THREE.Color("#11110f");
scene.fog = new THREE.Fog("#11110f", 6.5, 11);

const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.01, 100);
camera.position.set(0, 1.58, 0.88);
camera.lookAt(0.06, 0.18, -2.75);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.xr.enabled = true;
dom.scene.appendChild(renderer.domElement);

const vrButton = VRButton.createButton(renderer);
vrButton.classList.add("vr-entry-button");
document.body.appendChild(vrButton);

const fieldRoot = new THREE.Group();
fieldRoot.position.set(0, 0.06, -2.75);
fieldRoot.scale.setScalar(FIELD_SCALE);
scene.add(fieldRoot);

const sourceLayer = new THREE.Group();
sourceLayer.position.copy(SOURCE_OFFSET);
fieldRoot.add(sourceLayer);

const fieldOverlayGroup = new THREE.Group();
const routeGroup = new THREE.Group();
const redZoneGroup = new THREE.Group();
const highlightGroup = new THREE.Group();
const labelGroup = new THREE.Group();
sourceLayer.add(fieldOverlayGroup, routeGroup, redZoneGroup, highlightGroup, labelGroup);

const activeMarker = new THREE.Group();
routeGroup.add(activeMarker);

const textPanel = createPanelMesh(1.55, 1.05);
textPanel.position.set(-1.18, 1.52, -2.0);
textPanel.rotation.y = THREE.MathUtils.degToRad(-8);
textPanel.visible = false;
scene.add(textPanel);

const dataPanel = createPanelMesh(1.15, 0.82);
dataPanel.position.set(1.74, 1.38, -2.15);
dataPanel.rotation.y = THREE.MathUtils.degToRad(14);
dataPanel.visible = false;
scene.add(dataPanel);

const textureLoader = new THREE.TextureLoader();

init();

async function init() {
  addRoom();
  addLights();
  wireControls();

  state.instance = await fetchJson(INSTANCE_URL);
  await Promise.all([loadFieldModel(), loadBackdrop()]);
  buildFieldOverlay();
  buildRoute();
  buildRedZoneRoute();
  addPersistentLabels();

  applyBeat(0);
  document.body.classList.add("ready");
  renderer.setAnimationLoop(render);
}

function addRoom() {
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.3, 96),
    new THREE.MeshBasicMaterial({ color: "#171612", transparent: true, opacity: 0.78 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  scene.add(floor);

  const fieldFrame = new THREE.Mesh(
    new THREE.RingGeometry(1.62, 1.66, 128),
    new THREE.MeshBasicMaterial({ color: "#5a5041", transparent: true, opacity: 0.48 }),
  );
  fieldFrame.rotation.x = -Math.PI / 2;
  fieldFrame.position.set(0, 0.012, -2.75);
  fieldFrame.scale.set(1.75, 0.72, 1);
  scene.add(fieldFrame);

  const bowl = new THREE.Mesh(
    new THREE.TorusGeometry(2.08, 0.045, 10, 160),
    new THREE.MeshBasicMaterial({ color: "#6b604d", transparent: true, opacity: 0.28 }),
  );
  bowl.rotation.x = Math.PI / 2;
  bowl.position.set(0, 0.1, -2.75);
  bowl.scale.set(1.1, 0.42, 1);
  scene.add(bowl);
}

function addLights() {
  scene.add(new THREE.HemisphereLight("#fff4e8", "#26362a", 1.35));
  const key = new THREE.DirectionalLight("#fff6e5", 2.4);
  key.position.set(-2.6, 4, 1.8);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#6bb6ff", 1.15);
  rim.position.set(3.2, 2.4, -4);
  scene.add(rim);
}

async function loadBackdrop() {
  try {
    const texture = await loadTexture(assetUrl(state.instance.assets.heroImage));
    texture.colorSpace = THREE.SRGBColorSpace;
    const backdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(2.9, 1.63),
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      }),
    );
    backdrop.position.set(0.18, 1.35, -4.15);
    scene.add(backdrop);
  } catch (error) {
    console.warn("Backdrop texture unavailable:", error);
  }
}

async function loadFieldModel() {
  const loader = new GLTFLoader();
  try {
    const gltf = await loader.loadAsync(assetUrl(state.instance.assets.momentModel));
    const model = gltf.scene.clone(true);
    model.traverse((child) => {
      if (child.name) state.modelNodes[child.name] = child;
      if (child.isMesh) styleMesh(child);
    });
    sourceLayer.add(model);
  } catch (error) {
    console.warn("Falling back to procedural field:", error);
    sourceLayer.add(makeFallbackMoment());
  }
}

function styleMesh(mesh) {
  const material = mesh.material?.clone?.() || new THREE.MeshStandardMaterial();
  const color = colorForNode(mesh.name);
  if (mesh.name === "field_plane") {
    mesh.material = new THREE.MeshStandardMaterial({
      color: "#326a43",
      roughness: 0.92,
      metalness: 0.02,
    });
    mesh.receiveShadow = true;
    return;
  }
  if (mesh.name === "field_lines") {
    mesh.material = new THREE.MeshBasicMaterial({
      color: "#f1eee5",
      transparent: true,
      opacity: 0.72,
    });
    return;
  }
  material.color = new THREE.Color(color);
  material.roughness = 0.58;
  material.metalness = 0.08;
  if ("emissive" in material) {
    material.emissive = new THREE.Color(mesh.name === "player_19" ? "#4c100b" : "#111111");
    material.emissiveIntensity = mesh.name === "player_19" ? 0.22 : 0.04;
  }
  mesh.material = material;
}

function colorForNode(name) {
  if (name === "player_19") return "#d94332";
  if (name === "ball") return "#4b2b18";
  if (name === "player_3" || name === "player_57") return "#d8d8d2";
  if (name === "player_89" || name === "player_32") return "#f8f1e7";
  return "#b9b5aa";
}

function makeFallbackMoment() {
  const group = new THREE.Group();
  const field = new THREE.Mesh(
    new THREE.PlaneGeometry(105, 46),
    new THREE.MeshStandardMaterial({ color: "#326a43", roughness: 0.9 }),
  );
  field.rotation.x = -Math.PI / 2;
  group.add(field);
  [
    ["player_19", 23.3, 2.0, 23.6, "#d94332"],
    ["player_3", 21.5, 1.0, 24.3, "#d8d8d2"],
    ["player_89", 21.8, 1.0, 29.7, "#f8f1e7"],
    ["player_32", 18.1, 1.0, 24.4, "#f8f1e7"],
    ["player_57", 18.9, 1.0, 18.9, "#d8d8d2"],
    ["ball", 23.3, 1.7, 23.6, "#4b2b18"],
  ].forEach(([name, x, y, z, color]) => {
    const mesh = new THREE.Mesh(
      name === "ball" ? new THREE.SphereGeometry(0.65, 18, 12) : new THREE.CapsuleGeometry(0.65, 2.3, 6, 12),
      new THREE.MeshStandardMaterial({ color }),
    );
    mesh.name = name;
    mesh.position.set(x, y, z);
    state.modelNodes[name] = mesh;
    group.add(mesh);
  });
  return group;
}

function buildFieldOverlay() {
  clearGroup(fieldOverlayGroup);
  const lineMaterial = new THREE.LineBasicMaterial({ color: "#f8f1e7", transparent: true, opacity: 0.46 });
  for (let x = -45; x <= 60; x += 5) {
    const opacity = x % 10 === 0 ? 0.68 : 0.34;
    const material = lineMaterial.clone();
    material.opacity = opacity;
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, 0.08, 7.5),
        new THREE.Vector3(x, 0.08, 38.5),
      ]),
      material,
    );
    fieldOverlayGroup.add(line);
  }
  const sidelineMaterial = new THREE.LineBasicMaterial({ color: "#f8f1e7", transparent: true, opacity: 0.74 });
  [
    [new THREE.Vector3(-48, 0.1, 7.5), new THREE.Vector3(60, 0.1, 7.5)],
    [new THREE.Vector3(-48, 0.1, 38.5), new THREE.Vector3(60, 0.1, 38.5)],
  ].forEach((points) => {
    fieldOverlayGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), sidelineMaterial));
  });
  [
    ["KC 30", 22.5, 6.4],
    ["50", 47.5, 6.4],
    ["PHI 5", 57.5, 6.4],
  ].forEach(([text, x, z]) => {
    const sprite = makeLabelSprite(text, { background: "rgba(17,17,15,0.72)", color: "#f8f1e7" });
    sprite.position.set(x, 0.5, z);
    sprite.scale.set(7.2, 1.45, 1);
    fieldOverlayGroup.add(sprite);
  });
}

function buildRoute() {
  clearGroup(routeGroup);
  routeGroup.add(activeMarker);
  const points = state.instance.route.map((point) => new THREE.Vector3(point.x, point.y, point.z));
  state.routeCurve = new THREE.CatmullRomCurve3(points);

  const shadow = makeTubePath(points, "#1b1812", 0.72, 0.42);
  shadow.position.y = -0.03;
  routeGroup.add(shadow);
  routeGroup.add(makeTubePath(points, state.instance.colors.route, 0.92, 0.22));

  buildActiveMarker();

  state.landmarkSprites.length = 0;
}

function buildActiveMarker() {
  clearGroup(activeMarker);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.25, 1.75, 64),
    new THREE.MeshBasicMaterial({
      color: state.instance.colors.route,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  activeMarker.add(ring);

  const beacon = new THREE.Mesh(
    new THREE.ConeGeometry(0.55, 3.2, 24, 1, true),
    new THREE.MeshBasicMaterial({
      color: state.instance.colors.route,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  beacon.position.y = 1.7;
  activeMarker.add(beacon);
}

function buildRedZoneRoute() {
  clearGroup(redZoneGroup);
  const points = state.instance.redZoneRoute.map((point) => new THREE.Vector3(point.x, point.y, point.z));
  redZoneGroup.add(makeTubePath(points, state.instance.colors.redZone, 0.86, 0.2));
  points.forEach((point, index) => {
    const marker = new THREE.Mesh(
      new THREE.SphereGeometry(index === points.length - 1 ? 0.65 : 0.45, 18, 12),
      new THREE.MeshBasicMaterial({ color: index === points.length - 1 ? "#f4c542" : "#6bb6ff" }),
    );
    marker.position.copy(point);
    marker.position.y += 0.55;
    redZoneGroup.add(marker);
  });
  const label = makeLabelSprite("Moore red-zone route", { background: "rgba(13,24,34,0.86)", color: "#6bb6ff" });
  label.position.set(48.5, 5.2, 16.5);
  label.scale.set(12.5, 1.5, 1);
  redZoneGroup.add(label);
  redZoneGroup.visible = false;
}

function makeTubePath(points, color, opacity, radius) {
  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.Mesh(
    new THREE.TubeGeometry(curve, 80, radius, 10, false),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
    }),
  );
}

function addPersistentLabels() {
  const labels = [
    ["Toney", "player_19", "#f4c542", new THREE.Vector3(2.2, 5.8, -2.6)],
    ["Pascal", "player_3", "#f8f1e7", new THREE.Vector3(-4.0, 3.8, 2.6)],
    ["Ball", "ball", "#f4c542", new THREE.Vector3(3.8, 2.6, 2.4)],
  ];
  labels.forEach(([text, nodeName, color, offset]) => {
    const position = localPositionForNode(nodeName);
    if (!position) return;
    const sprite = makeLabelSprite(text, { background: "rgba(17,17,15,0.82)", color });
    sprite.position.copy(position);
    sprite.position.add(offset);
    sprite.scale.set(5.8, 1.28, 1);
    labelGroup.add(sprite);
  });
}

function wireControls() {
  dom.backButton.addEventListener("click", back);
  dom.replayButton.addEventListener("click", replayBeat);
  dom.pauseButton.addEventListener("click", togglePause);
  dom.dataButton.addEventListener("click", toggleData);
  dom.nextButton.addEventListener("click", next);
  window.addEventListener("resize", onResize);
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
  dom.dataButton.textContent = state.showData ? "Hide" : "Notes";
  dom.dataButton.setAttribute("aria-pressed", String(state.showData));
  updatePanels();
  updateXrPanelVisibility();
}

function applyBeat(index, options = {}) {
  state.beatIndex = THREE.MathUtils.clamp(index, 0, state.instance.beats.length - 1);
  const beat = currentBeat();
  state.pages = paginateText(beat.verbatimText);
  state.pageIndex = options.page === "last" ? state.pages.length - 1 : 0;
  state.progressFrom = state.progress;
  state.progressTo = beat.routeProgress;
  state.progressStart = performance.now();
  state.progressDuration = beat.transition === "red-zone-advance" ? 700 : 1100;
  state.beatStartedAt = performance.now();
  state.highlightNodes = new Set(beat.highlightNodes || []);
  redZoneGroup.visible = state.beatIndex >= 10;
  updateHighlightRings();
  updateNodeEmphasis();
  updatePanels();
}

function updateHighlightRings() {
  clearGroup(highlightGroup);
  state.highlightNodes.forEach((nodeName) => {
    const position = localPositionForNode(nodeName);
    if (!position) return;
    const color = nodeName === "player_19" || nodeName === "ball" ? "#f4c542" : "#f8f1e7";
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.0, 1.45, 48),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(position.x, 0.28, position.z);
    ring.userData.phase = Math.random() * Math.PI * 2;
    highlightGroup.add(ring);
  });
}

function updateNodeEmphasis() {
  Object.entries(state.modelNodes).forEach(([name, node]) => {
    const highlighted = state.highlightNodes.has(name);
    node.traverse?.((child) => {
      if (!child.isMesh || !child.material) return;
      const material = child.material;
      if ("emissive" in material) {
        material.emissive = new THREE.Color(highlighted ? "#6a4c13" : name === "player_19" ? "#4c100b" : "#111111");
        material.emissiveIntensity = highlighted ? 0.58 : name === "player_19" ? 0.22 : 0.04;
      }
    });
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

function drawDataDrawer(beat) {
  const highlighted = (beat.highlightNodes || [])
    .map((name) => {
      const player = Object.values(state.instance.keyPlayers).find((entry) => entry.nodeName === name);
      return player ? `<li><strong>${escapeHtml(player.label)}:</strong> ${escapeHtml(player.role)}</li>` : `<li><strong>GLB node:</strong> ${escapeHtml(name)}</li>`;
    })
    .join("");
  const facts = (beat.dataFacts || []).map((fact) => `<li>${escapeHtml(fact)}</li>`).join("");
  const currentPoint = nearestRoutePoint(beat.routeProgress);
  const routeFact = currentPoint
    ? `<li><strong>${escapeHtml(currentPoint.label)}:</strong> ${escapeHtml(currentPoint.role)}</li>`
    : "";
  dom.dataDrawer.innerHTML = `
    <h2>${escapeHtml(beat.title)}</h2>
    <div class="drawer-meta">${escapeHtml(beat.visualMode)} | ${escapeHtml(beat.readerAction)}</div>
    <ul>${routeFact}${facts}${highlighted}</ul>
  `;
}

function drawStoryPanel(panel, beat, pageText) {
  const { ctx, texture, canvas } = panel.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPanelBackground(ctx, canvas.width, canvas.height);
  ctx.textBaseline = "top";
  ctx.fillStyle = "#c4bfb6";
  ctx.font = "700 24px Arial, sans-serif";
  ctx.fillText(`${state.beatIndex + 1} / ${state.instance.beats.length}`, 48, 42);
  ctx.fillStyle = "#f4c542";
  ctx.font = "700 26px Arial, sans-serif";
  drawWrapped(ctx, beat.section, 48, 78, 920, 32, 2);
  ctx.fillStyle = "#f8f1e7";
  ctx.font = "700 34px Georgia, serif";
  const titleBottom = drawWrapped(ctx, beat.title, 48, 150, 920, 42, 2);
  ctx.fillStyle = "#efe6da";
  ctx.font = "28px Arial, sans-serif";
  drawWrapped(ctx, pageText, 48, titleBottom + 22, 920, 38, 12);
  if (state.pages.length > 1) {
    ctx.fillStyle = "#f4c542";
    ctx.font = "700 22px Arial, sans-serif";
    ctx.fillText(`Page ${state.pageIndex + 1} of ${state.pages.length}`, 48, canvas.height - 58);
  }
  texture.needsUpdate = true;
}

function drawDataPanel(panel, beat) {
  const { ctx, texture, canvas } = panel.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!state.showData) {
    texture.needsUpdate = true;
    return;
  }
  drawPanelBackground(ctx, canvas.width, canvas.height);
  ctx.textBaseline = "top";
  ctx.fillStyle = "#6bb6ff";
  ctx.font = "700 28px Arial, sans-serif";
  ctx.fillText("Beat notes", 42, 42);
  ctx.fillStyle = "#efe6da";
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
    animateProgress(frameTime);
    animateMarkers(frameTime);
    fieldRoot.rotation.y = Math.sin((frameTime - state.beatStartedAt) * 0.00028) * 0.025;
  }
  updateActiveMarker();
  renderer.render(scene, camera);
}

function animateProgress(frameTime) {
  const raw = THREE.MathUtils.clamp((frameTime - state.progressStart) / state.progressDuration, 0, 1);
  const t = easeInOutCubic(raw);
  state.progress = THREE.MathUtils.lerp(state.progressFrom, state.progressTo, t);
}

function animateMarkers(frameTime) {
  const pulse = 1 + Math.sin(frameTime * 0.004) * 0.12;
  activeMarker.scale.setScalar(pulse);
  highlightGroup.children.forEach((ring) => {
    const ringPulse = 1 + Math.sin(frameTime * 0.004 + ring.userData.phase) * 0.16;
    ring.scale.setScalar(ringPulse);
  });
  redZoneGroup.children.forEach((child) => {
    if (child.isMesh && child.geometry.type === "SphereGeometry") {
      child.scale.setScalar(1 + Math.sin(frameTime * 0.003 + child.position.x) * 0.08);
    }
  });
}

function updateActiveMarker() {
  if (!state.routeCurve) return;
  const position = state.routeCurve.getPoint(THREE.MathUtils.clamp(state.progress, 0, 1));
  activeMarker.position.copy(position);
}

function updateXrPanelVisibility() {
  const inXr = renderer.xr.isPresenting;
  textPanel.visible = inXr;
  dataPanel.visible = inXr && state.showData;
}

function currentBeat() {
  return state.instance.beats[state.beatIndex];
}

function localPositionForNode(nodeName) {
  const node = state.modelNodes[nodeName];
  if (!node) return null;
  sourceLayer.updateMatrixWorld(true);
  node.updateWorldMatrix(true, false);
  return sourceLayer.worldToLocal(node.getWorldPosition(new THREE.Vector3()));
}

function nearestRoutePoint(progress) {
  const points = state.instance.route || [];
  if (!points.length) return null;
  const index = Math.round(THREE.MathUtils.clamp(progress, 0, 1) * (points.length - 1));
  return points[index];
}

function assetUrl(relPath) {
  return `${state.instance.assetRoot}/${relPath}`.replace(/\/{2,}/g, "/");
}

function fetchJson(url) {
  return fetch(url).then((response) => {
    if (!response.ok) throw new Error(`Failed to fetch ${url}: ${response.status}`);
    return response.json();
  });
}

function loadTexture(url) {
  return new Promise((resolve, reject) => {
    textureLoader.load(url, resolve, undefined, reject);
  });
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

function makeLabelSprite(text, options = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = options.background || "rgba(17,17,15,0.82)";
  ctx.strokeStyle = "rgba(248,241,231,0.28)";
  ctx.lineWidth = 2;
  roundedRect(ctx, 12, 18, 488, 84, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = options.color || "#f8f1e7";
  ctx.font = "700 42px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width / 2, 60);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
    }),
  );
}

function drawPanelBackground(ctx, width, height) {
  ctx.fillStyle = "rgba(12,13,12,0.92)";
  roundedRect(ctx, 0, 0, width, height, 28);
  ctx.fill();
  ctx.strokeStyle = "rgba(248,241,231,0.22)";
  ctx.lineWidth = 3;
  ctx.stroke();
}

function drawWrapped(ctx, text, x, y, maxWidth, lineHeight, maxLines = Infinity) {
  const words = String(text).split(/\s+/).filter(Boolean);
  let line = "";
  let lineCount = 0;
  let currentY = y;
  words.forEach((word) => {
    if (lineCount >= maxLines) return;
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
      lineCount += 1;
    } else {
      line = candidate;
    }
  });
  if (line && lineCount < maxLines) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function clearGroup(group) {
  while (group.children.length) {
    const child = group.children.pop();
    child.traverse?.((node) => {
      node.geometry?.dispose?.();
      if (Array.isArray(node.material)) node.material.forEach((material) => material.dispose?.());
      else node.material?.dispose?.();
    });
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
}
