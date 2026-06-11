import * as THREE from "three";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { VRButton } from "three/examples/jsm/webxr/VRButton.js";

const INSTANCE_URL = new URL("../data/story-instance.json", import.meta.url).href;
const TEXT_PAGE_CHAR_LIMIT = 760;
const SOURCE_OFFSET = new THREE.Vector3(-3.28, 0, -0.52);
const SOURCE_SCALE = 0.78;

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
  progressDuration: 950,
  modelNodes: {},
  highlightNodes: new Set(),
  storyCurve: null,
  routeMeshes: new Map(),
  routeLabels: new Map(),
};

const scene = new THREE.Scene();
scene.background = new THREE.Color("#0f1211");
scene.fog = new THREE.Fog("#0f1211", 5.8, 10.5);

const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.01, 100);
camera.position.set(0, 1.58, 0.92);
camera.lookAt(0, 0.28, -2.45);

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
fieldRoot.position.set(0, 0.2, -2.45);
scene.add(fieldRoot);

const sourceLayer = new THREE.Group();
sourceLayer.position.copy(SOURCE_OFFSET);
sourceLayer.scale.setScalar(SOURCE_SCALE);
fieldRoot.add(sourceLayer);

const fallbackFieldGroup = new THREE.Group();
const routeGroup = new THREE.Group();
const highlightGroup = new THREE.Group();
const labelGroup = new THREE.Group();
sourceLayer.add(fallbackFieldGroup, routeGroup, highlightGroup, labelGroup);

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
  await Promise.all([loadBackdrop(), loadModels()]);
  ensureFieldGeometry();
  buildRoutes();
  buildActiveMarker();
  addPersistentLabels();

  applyBeat(0);
  document.body.classList.add("ready");
  renderer.setAnimationLoop(render);
}

function addRoom() {
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.4, 96),
    new THREE.MeshBasicMaterial({ color: "#151814", transparent: true, opacity: 0.86 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  scene.add(floor);

  const pitchFrame = new THREE.Mesh(
    new THREE.RingGeometry(1.48, 1.52, 128),
    new THREE.MeshBasicMaterial({ color: "#65705e", transparent: true, opacity: 0.38 }),
  );
  pitchFrame.rotation.x = -Math.PI / 2;
  pitchFrame.position.set(0, 0.05, -2.45);
  pitchFrame.scale.set(1.72, 0.88, 1);
  scene.add(pitchFrame);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(1.95, 0.034, 10, 160),
    new THREE.MeshBasicMaterial({ color: "#d7d2c9", transparent: true, opacity: 0.16 }),
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.set(0, 0.1, -2.45);
  rim.scale.set(1.12, 0.54, 1);
  scene.add(rim);
}

function addLights() {
  scene.add(new THREE.HemisphereLight("#fff6e8", "#203c32", 1.45));
  const key = new THREE.DirectionalLight("#fff4df", 2.2);
  key.position.set(-2.8, 4.2, 1.5);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#64b5ff", 1.25);
  rim.position.set(3.2, 2.4, -4);
  scene.add(rim);
}

async function loadBackdrop() {
  try {
    const texture = await loadTexture(assetUrl(state.instance.assets.heroImage));
    texture.colorSpace = THREE.SRGBColorSpace;
    const backdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(2.95, 1.66),
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      }),
    );
    backdrop.position.set(0.12, 1.36, -4.18);
    scene.add(backdrop);
  } catch (error) {
    console.warn("Backdrop texture unavailable:", error);
  }
}

async function loadModels() {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/node_modules/three/examples/jsm/libs/draco/");
  loader.setDRACOLoader(dracoLoader);
  const models = [
    [state.instance.assets.mainModel, "main"],
    [state.instance.assets.annotationModel, "annotation"],
  ];

  await Promise.all(models.map(async ([relPath, role]) => {
    try {
      const gltf = await loader.loadAsync(assetUrl(relPath));
      const model = gltf.scene.clone(true);
      model.traverse((child) => {
        if (child.name) state.modelNodes[child.name] = child;
        if (child.isMesh) styleMesh(child, role);
      });
      sourceLayer.add(model);
    } catch (error) {
      console.warn(`Falling back because ${relPath} could not be loaded:`, error);
    }
  }));
}

function ensureFieldGeometry() {
  if (!state.modelNodes.FieldLines_Merged) {
    const fallback = makeFallbackScene();
    fallback.traverse((child) => {
      if (child.name) state.modelNodes[child.name] = child;
    });
    fallbackFieldGroup.add(fallback);
  }
}

function styleMesh(mesh, role) {
  const nodeName = mesh.name || mesh.parent?.name || "";
  if (role === "annotation") {
    styleAnnotationMesh(mesh, nodeName);
    return;
  }
  if (/player_mesh_usa|player_usa/.test(nodeName)) {
    mesh.material = new THREE.MeshStandardMaterial({
      color: nodeName.includes("21") ? state.instance.colors.usaWhite : state.instance.colors.usaBlue,
      roughness: 0.62,
      metalness: 0.05,
      emissive: new THREE.Color(nodeName.includes("21") ? "#0e254d" : "#061734"),
      emissiveIntensity: 0.14,
    });
    return;
  }
  if (/player_mesh_wales|player_wales/.test(nodeName)) {
    mesh.material = new THREE.MeshStandardMaterial({
      color: nodeName.includes("goalkeeper") ? "#8bd2ff" : state.instance.colors.walesRed,
      roughness: 0.62,
      metalness: 0.05,
      emissive: new THREE.Color("#2a050b"),
      emissiveIntensity: nodeName.includes("goalkeeper") ? 0.1 : 0.12,
    });
    return;
  }
  if (nodeName === "projection_plane") {
    mesh.material = new THREE.MeshBasicMaterial({
      color: "#1d241f",
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    return;
  }
  if (nodeName === "shadow_floor") {
    mesh.material = new THREE.MeshBasicMaterial({
      color: "#07100a",
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    return;
  }
  if (nodeName === "ball_texture") {
    const material = mesh.material?.clone?.() || new THREE.MeshStandardMaterial({ color: "#f5e6c7" });
    if ("emissive" in material) {
      material.emissive = new THREE.Color("#4c3610");
      material.emissiveIntensity = 0.28;
    }
    mesh.material = material;
  }
}

function styleAnnotationMesh(mesh, nodeName) {
  const colorByNode = {
    FieldLines_Merged: "#f8f4e9",
    LowPolyGoal: "#f8f4e9",
    OpenSpace: "#ffd23f",
    ArrowPlayer: "#ffd23f",
    ArrowBall: "#ffffff",
    PenaltyPoint: "#ff5c5c",
    FlagLeft: "#c91f37",
    FlagRight: "#c91f37",
  };
  mesh.material = new THREE.MeshBasicMaterial({
    color: colorByNode[nodeName] || "#f8f4e9",
    transparent: true,
    opacity: nodeName === "OpenSpace" ? 0.42 : 0.7,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
}

function makeFallbackScene() {
  const group = new THREE.Group();
  const field = new THREE.Mesh(
    new THREE.PlaneGeometry(2.75, 2.15),
    new THREE.MeshStandardMaterial({ color: state.instance.colors.field, roughness: 0.94 }),
  );
  field.name = "FieldLines_Merged";
  field.rotation.x = -Math.PI / 2;
  field.position.set(3.26, 0.012, 0.45);
  group.add(field);

  const lineMaterial = new THREE.LineBasicMaterial({ color: "#f8f4e9", transparent: true, opacity: 0.74 });
  [
    [[2.0, -0.7], [4.55, -0.7]],
    [[2.0, 1.6], [4.55, 1.6]],
    [[2.0, -0.7], [2.0, 1.6]],
    [[4.55, -0.7], [4.55, 1.6]],
    [[3.72, 0.06], [3.72, 1.02]],
  ].forEach(([a, b]) => {
    group.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(a[0], 0.03, a[1]),
        new THREE.Vector3(b[0], 0.03, b[1]),
      ]),
      lineMaterial,
    ));
  });

  const goal = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.28, 0.72),
    new THREE.MeshBasicMaterial({ color: "#f8f4e9", transparent: true, opacity: 0.72, wireframe: true }),
  );
  goal.name = "LowPolyGoal";
  goal.position.set(4.48, 0.16, 0.48);
  group.add(goal);

  [
    ["player_usa_passer", 2.54, 0.09, 0.22, state.instance.colors.usaBlue],
    ["player_usa_21", 2.58, 0.09, 0.28, state.instance.colors.usaWhite],
    ["player_wales_goalkeeper", 3.98, 0.09, 0.5, "#8bd2ff"],
    ["player_wales_3", 2.84, 0.09, 1.0, state.instance.colors.walesRed],
    ["player_wales_4", 2.83, 0.09, 0.35, state.instance.colors.walesRed],
    ["player_wales_top", 2.62, 0.09, -0.35, state.instance.colors.walesRed],
    ["ball_texture", 2.59, 0.08, 0.24, "#f5e6c7"],
    ["OpenSpace", 3.36, 0.025, -0.02, "#ffd23f"],
  ].forEach(([name, x, y, z, color]) => {
    const mesh = new THREE.Mesh(
      name === "ball_texture" ? new THREE.SphereGeometry(0.035, 16, 12) : new THREE.CapsuleGeometry(0.035, 0.18, 4, 10),
      new THREE.MeshStandardMaterial({ color }),
    );
    mesh.name = name;
    mesh.position.set(x, y, z);
    group.add(mesh);
  });

  return group;
}

function buildRoutes() {
  clearGroup(routeGroup);
  state.routeMeshes.clear();
  state.routeLabels.clear();
  routeGroup.add(activeMarker);

  Object.entries(state.instance.routes).forEach(([key, route]) => {
    const points = route.points.map((point) => new THREE.Vector3(point.x, point.y, point.z));
    const shadow = makeTubePath(points, "#050606", 0.62, 0.028);
    shadow.position.y = -0.012;
    routeGroup.add(shadow);

    const mesh = makeTubePath(points, route.color, 0.9, key === "pass" || key === "shot" ? 0.018 : 0.024);
    mesh.userData.routeKey = key;
    mesh.userData.baseOpacity = key === "pass" ? 0.96 : 0.9;
    routeGroup.add(mesh);
    state.routeMeshes.set(key, mesh);

    const lastPoint = points[points.length - 1];
    const label = makeLabelSprite(route.label, { background: "rgba(12,16,17,0.82)", color: route.color });
    label.position.copy(lastPoint);
    label.position.y += 0.18;
    label.scale.set(0.42, 0.105, 1);
    routeGroup.add(label);
    state.routeLabels.set(key, label);
  });

  const storyPoints = state.instance.storyPath.map((point) => new THREE.Vector3(point.x, point.y, point.z));
  state.storyCurve = new THREE.CatmullRomCurve3(storyPoints);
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

function buildActiveMarker() {
  clearGroup(activeMarker);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.105, 0.145, 48),
    new THREE.MeshBasicMaterial({
      color: state.instance.colors.route,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  activeMarker.add(ring);

  const beacon = new THREE.Mesh(
    new THREE.ConeGeometry(0.045, 0.42, 24, 1, true),
    new THREE.MeshBasicMaterial({
      color: state.instance.colors.route,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  beacon.position.y = 0.23;
  activeMarker.add(beacon);
}

function addPersistentLabels() {
  clearGroup(labelGroup);
  state.instance.labels.forEach((labelInfo) => {
    const position = localPositionForNode(labelInfo.nodeName);
    if (!position) return;
    const sprite = makeLabelSprite(labelInfo.text, { background: "rgba(12,16,17,0.84)", color: labelInfo.color });
    sprite.position.set(
      position.x + labelInfo.offset.x,
      position.y + labelInfo.offset.y,
      position.z + labelInfo.offset.z,
    );
    sprite.scale.set(labelInfo.text === "Open Space" ? 0.62 : 0.48, 0.12, 1);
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
  state.progressDuration = beat.transition === "hold-context" ? 650 : 1000;
  state.beatStartedAt = performance.now();
  state.highlightNodes = new Set(beat.highlightNodes || []);
  setRouteVisibility(beat.showRoutes || []);
  updateHighlightRings();
  updateNodeEmphasis();
  updatePanels();
}

function setRouteVisibility(visibleRoutes) {
  const visible = new Set(visibleRoutes);
  state.routeMeshes.forEach((mesh, key) => {
    mesh.material.opacity = visible.has(key) ? mesh.userData.baseOpacity : 0.12;
  });
  state.routeLabels.forEach((label, key) => {
    label.material.opacity = visible.has(key) ? 0.95 : 0.22;
  });
}

function updateHighlightRings() {
  clearGroup(highlightGroup);
  state.highlightNodes.forEach((nodeName) => {
    const position = localPositionForNode(nodeName);
    if (!position) return;
    const color = colorForHighlight(nodeName);
    const radius = nodeName === "LowPolyGoal" ? 0.23 : nodeName === "OpenSpace" ? 0.2 : 0.105;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(radius, radius * 1.34, 48),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.88,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(position.x, 0.07, position.z);
    ring.userData.phase = Math.random() * Math.PI * 2;
    highlightGroup.add(ring);
  });
}

function colorForHighlight(nodeName) {
  if (nodeName.includes("usa_21")) return state.instance.colors.weah;
  if (nodeName.includes("usa_passer") || nodeName === "OpenSpace" || nodeName === "ArrowPlayer") return state.instance.colors.route;
  if (nodeName === "ball_texture" || nodeName === "ArrowBall") return state.instance.colors.pass;
  if (nodeName === "LowPolyGoal") return state.instance.colors.shot;
  return state.instance.colors.neutral;
}

function updateNodeEmphasis() {
  Object.entries(state.modelNodes).forEach(([name, node]) => {
    const highlighted = state.highlightNodes.has(name);
    node.traverse?.((child) => {
      if (!child.isMesh || !child.material) return;
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material) => {
        if ("emissive" in material) {
          material.emissive = new THREE.Color(highlighted ? colorForHighlight(name) : "#111111");
          material.emissiveIntensity = highlighted ? 0.45 : 0.04;
        }
        if (child.parent?.name === "OpenSpace" || child.name === "OpenSpace") {
          material.opacity = highlighted ? 0.6 : 0.28;
        }
      });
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
  const routeFact = nearestRoutePoint(beat.routeProgress);
  const visibleRoutes = (beat.showRoutes || [])
    .map((key) => state.instance.routes[key]?.label)
    .filter(Boolean)
    .join(", ");
  dom.dataDrawer.innerHTML = `
    <h2>${escapeHtml(beat.title)}</h2>
    <div class="drawer-meta">${escapeHtml(beat.visualMode)} | ${escapeHtml(beat.readerAction)}</div>
    <ul>
      ${routeFact ? `<li><strong>${escapeHtml(routeFact.label)}:</strong> ${escapeHtml(routeFact.role)}</li>` : ""}
      ${visibleRoutes ? `<li><strong>Visible routes:</strong> ${escapeHtml(visibleRoutes)}</li>` : ""}
      ${facts}
      ${highlighted}
    </ul>
  `;
}

function drawStoryPanel(panel, beat, pageText) {
  const { ctx, texture, canvas } = panel.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPanelBackground(ctx, canvas.width, canvas.height);
  ctx.textBaseline = "top";
  ctx.fillStyle = "#c7c2b8";
  ctx.font = "700 24px Arial, sans-serif";
  ctx.fillText(`${state.beatIndex + 1} / ${state.instance.beats.length}`, 48, 42);
  ctx.fillStyle = "#ffd23f";
  ctx.font = "700 26px Arial, sans-serif";
  drawWrapped(ctx, beat.section, 48, 78, 920, 32, 2);
  ctx.fillStyle = "#f8f1e7";
  ctx.font = "700 34px Georgia, serif";
  const titleBottom = drawWrapped(ctx, beat.title, 48, 150, 920, 42, 2);
  ctx.fillStyle = "#efe6da";
  ctx.font = "28px Arial, sans-serif";
  drawWrapped(ctx, pageText, 48, titleBottom + 22, 920, 38, 12);
  if (state.pages.length > 1) {
    ctx.fillStyle = "#ffd23f";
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
  ctx.fillStyle = "#64b5ff";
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
  state.lastFrameTime = frameTime;
  if (!state.paused) {
    animateProgress(frameTime);
    animateMarkers(frameTime);
    fieldRoot.rotation.y = Math.sin((frameTime - state.beatStartedAt) * 0.00024) * 0.025;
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
}

function updateActiveMarker() {
  if (!state.storyCurve) return;
  const position = state.storyCurve.getPoint(THREE.MathUtils.clamp(state.progress, 0, 1));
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
  node.updateWorldMatrix(true, true);
  return sourceLayer.worldToLocal(node.getWorldPosition(new THREE.Vector3()));
}

function nearestRoutePoint(progress) {
  const points = state.instance.storyPath || [];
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
  ctx.font = "700 38px Arial, sans-serif";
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
  ctx.fillStyle = "rgba(12,15,14,0.93)";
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
