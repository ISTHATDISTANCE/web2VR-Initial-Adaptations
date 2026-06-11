import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { VRButton } from "three/examples/jsm/webxr/VRButton.js";

const INSTANCE_URL = new URL("../data/story-instance.json", import.meta.url).href;
const TEXT_PAGE_CHAR_LIMIT = 780;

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
  beatStartedAt: performance.now(),
  transitionStart: performance.now(),
  transitionDuration: 1200,
  modelYaw: 0,
  modelYawFrom: 0,
  modelYawTo: 0,
  orbitTilt: 0,
  orbitTiltFrom: 0,
  orbitTiltTo: 0,
  userYawOffset: 0,
  activeAccent: new THREE.Color("#87d8ff"),
  textureCache: new Map(),
  nodeMaterials: new Map(),
  nodeObjects: new Map(),
  layerRequestId: 0,
  drag: {
    active: false,
    pointerId: null,
    lastX: 0,
  },
};

const scene = new THREE.Scene();
scene.background = new THREE.Color("#07121b");
scene.fog = new THREE.Fog("#07121b", 6.8, 12);

const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.01, 100);
camera.position.set(0, 1.55, 0.68);
camera.lookAt(0.18, 1.28, -2.75);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.xr.enabled = true;
dom.scene.appendChild(renderer.domElement);

const vrButton = VRButton.createButton(renderer);
vrButton.classList.add("vr-entry-button");
document.body.appendChild(vrButton);

const modelStage = new THREE.Group();
modelStage.position.set(0.08, 1.28, -2.72);
scene.add(modelStage);

const modelPivot = new THREE.Group();
modelStage.add(modelPivot);

const orbitGroup = new THREE.Group();
modelStage.add(orbitGroup);

const splitGroup = new THREE.Group();
modelStage.add(splitGroup);

const flowGroup = new THREE.Group();
modelStage.add(flowGroup);

const particleGroup = new THREE.Group();
modelStage.add(particleGroup);

const labelGroup = new THREE.Group();
modelStage.add(labelGroup);

const layerPanel = createLayerPanel();
layerPanel.group.position.set(1.55, 1.28, -2.4);
layerPanel.group.rotation.y = THREE.MathUtils.degToRad(-20);
scene.add(layerPanel.group);

const textPanel = createPanelMesh(1.58, 1.05);
textPanel.position.set(-1.23, 1.55, -2.05);
textPanel.rotation.y = THREE.MathUtils.degToRad(-8);
textPanel.visible = false;
scene.add(textPanel);

const dataPanel = createPanelMesh(1.16, 0.84);
dataPanel.position.set(1.74, 1.36, -2.15);
dataPanel.rotation.y = THREE.MathUtils.degToRad(14);
dataPanel.visible = false;
scene.add(dataPanel);

const textureLoader = new THREE.TextureLoader();
let lastRenderTime = performance.now();

init();

async function init() {
  addRoom();
  addLights();
  buildWeatherGeometry();
  buildParticleField();
  wireControls();

  state.instance = await fetchJson(INSTANCE_URL);
  document.title = `${state.instance.title} WebXR Adaptation`;

  await loadVortexModel();
  applyBeat(0);
  document.body.classList.add("ready");
  renderer.setAnimationLoop(render);
}

function addRoom() {
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.35, 128),
    new THREE.MeshBasicMaterial({ color: "#081521", transparent: true, opacity: 0.9 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  scene.add(floor);

  const stageRing = new THREE.Mesh(
    new THREE.RingGeometry(1.28, 1.32, 144),
    new THREE.MeshBasicMaterial({
      color: "#87d8ff",
      transparent: true,
      opacity: 0.26,
      side: THREE.DoubleSide,
    }),
  );
  stageRing.rotation.x = -Math.PI / 2;
  stageRing.position.set(0.08, 0.012, -2.72);
  scene.add(stageRing);

  const grid = new THREE.GridHelper(5.2, 18, "#123049", "#102638");
  grid.position.y = 0.004;
  grid.material.transparent = true;
  grid.material.opacity = 0.2;
  scene.add(grid);
}

function addLights() {
  scene.add(new THREE.HemisphereLight("#d9f4ff", "#0a1520", 1.42));
  const key = new THREE.DirectionalLight("#f4efe6", 2.1);
  key.position.set(-2.2, 4.2, 2.2);
  scene.add(key);
  const coldRim = new THREE.DirectionalLight("#4bb7ff", 1.35);
  coldRim.position.set(3.3, 2.4, -3.6);
  scene.add(coldRim);
  const warmFill = new THREE.PointLight("#f08c5a", 1.1, 4.8);
  warmFill.position.set(-1.7, 1.2, -2.2);
  scene.add(warmFill);
}

function buildWeatherGeometry() {
  const orbitMaterial = new THREE.MeshBasicMaterial({
    color: "#f8f6eb",
    transparent: true,
    opacity: 0.74,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  [0.72, 0.8, 0.88].forEach((radius, index) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.0065, 8, 160),
      orbitMaterial.clone(),
    );
    ring.rotation.x = Math.PI / 2;
    ring.rotation.z = THREE.MathUtils.degToRad(index * 12);
    ring.userData.baseOpacity = 0.6 - index * 0.08;
    orbitGroup.add(ring);
  });

  const splitMaterialA = new THREE.MeshBasicMaterial({
    color: "#f4cf69",
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const splitMaterialB = new THREE.MeshBasicMaterial({
    color: "#f08c5a",
    transparent: true,
    opacity: 0.52,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  [
    { x: -0.28, z: 0.02, rot: 28, material: splitMaterialA },
    { x: 0.32, z: -0.04, rot: -34, material: splitMaterialB },
  ].forEach((spec) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.0075, 8, 96), spec.material);
    ring.position.set(spec.x, 0.07, spec.z);
    ring.rotation.set(Math.PI / 2, THREE.MathUtils.degToRad(spec.rot), 0);
    splitGroup.add(ring);
  });

  const cold = new THREE.Mesh(
    new THREE.ConeGeometry(0.22, 0.68, 40, 1, true),
    new THREE.MeshBasicMaterial({
      color: "#4bb7ff",
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  cold.position.set(0.18, -0.46, 0.05);
  cold.rotation.z = THREE.MathUtils.degToRad(-18);
  cold.userData.kind = "cold";
  flowGroup.add(cold);

  const warm = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.56, 40, 1, true),
    new THREE.MeshBasicMaterial({
      color: "#f08c5a",
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  warm.position.set(-0.34, 0.43, -0.02);
  warm.rotation.z = THREE.MathUtils.degToRad(154);
  warm.userData.kind = "warm";
  flowGroup.add(warm);
}

function buildParticleField() {
  const count = 560;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const color = new THREE.Color("#d9f4ff");
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const band = Math.floor(Math.random() * 6);
    const radius = 0.78 + Math.random() * 0.16;
    const y = -0.18 + band * 0.075 + (Math.random() - 0.5) * 0.04;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  particleGroup.userData.geometry = geometry;
  particleGroup.add(
    new THREE.Points(
      geometry,
      new THREE.PointsMaterial({
        size: 0.018,
        vertexColors: true,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
      }),
    ),
  );
}

async function loadVortexModel() {
  const modelSpec = state.instance.model;
  const loader = new GLTFLoader();
  let object = null;
  try {
    const gltf = await loader.loadAsync(assetUrl(modelSpec.path));
    object = gltf.scene.clone(true);
    normalizeObject(object, modelSpec.targetSize || 1.45);
    object.traverse((child) => {
      if (!child.isMesh) return;
      const material = child.material?.clone?.() || new THREE.MeshBasicMaterial({ color: "#d9f4ff" });
      material.transparent = true;
      material.depthWrite = child.name === "globe";
      material.side = THREE.DoubleSide;
      material.opacity = 1;
      child.material = material;
      state.nodeMaterials.set(child.name || child.material.name || `mesh-${state.nodeMaterials.size}`, material);
      state.nodeObjects.set(child.name || `mesh-${state.nodeObjects.size}`, child);
    });
  } catch (error) {
    console.warn("Falling back to procedural polar vortex model:", error);
    object = makeFallbackVortex();
  }
  modelPivot.add(object);
  drawModelLabel(modelSpec.label, modelSpec.role, state.instance.colors.ice);
}

function makeFallbackVortex() {
  const group = new THREE.Group();
  const globe = new THREE.Mesh(
    new THREE.SphereGeometry(0.56, 64, 32),
    new THREE.MeshStandardMaterial({
      color: "#1c4b68",
      roughness: 0.72,
      metalness: 0.04,
      transparent: true,
      opacity: 0.82,
    }),
  );
  const crown = new THREE.Mesh(
    new THREE.TorusGeometry(0.72, 0.025, 12, 144),
    new THREE.MeshBasicMaterial({ color: "#f8f6eb", transparent: true, opacity: 0.72 }),
  );
  crown.rotation.x = Math.PI / 2;
  const cold = new THREE.Mesh(
    new THREE.ConeGeometry(0.2, 0.6, 32, 1, true),
    new THREE.MeshBasicMaterial({ color: "#4bb7ff", transparent: true, opacity: 0.4, side: THREE.DoubleSide }),
  );
  cold.position.y = -0.52;
  group.add(globe, crown, cold);
  state.nodeObjects.set("globe", globe);
  state.nodeMaterials.set("globe", globe.material);
  return group;
}

function normalizeObject(object, targetSize) {
  const box = new THREE.Box3().setFromObject(object);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 0.001);
  object.position.sub(center);
  object.scale.setScalar(targetSize / maxDim);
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

  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("pointermove", onPointerMove);
  renderer.domElement.addEventListener("pointerup", onPointerUp);
  renderer.domElement.addEventListener("pointercancel", onPointerUp);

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

function onPointerDown(event) {
  state.drag.active = true;
  state.drag.pointerId = event.pointerId;
  state.drag.lastX = event.clientX;
  renderer.domElement.setPointerCapture?.(event.pointerId);
}

function onPointerMove(event) {
  if (!state.drag.active || event.pointerId !== state.drag.pointerId) return;
  const dx = event.clientX - state.drag.lastX;
  state.drag.lastX = event.clientX;
  state.userYawOffset += dx * 0.0065;
}

function onPointerUp(event) {
  if (event.pointerId !== state.drag.pointerId) return;
  state.drag.active = false;
  state.drag.pointerId = null;
  renderer.domElement.releasePointerCapture?.(event.pointerId);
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
  state.pages = paginateText(beat.verbatimText || "");
  state.pageIndex = options.page === "last" ? state.pages.length - 1 : 0;
  state.transitionStart = performance.now();
  state.transitionDuration = transitionDuration(beat.transition);
  state.modelYawFrom = state.modelYaw;
  state.modelYawTo = THREE.MathUtils.degToRad(beat.modelYaw ?? 0);
  state.orbitTiltFrom = state.orbitTilt;
  state.orbitTiltTo = THREE.MathUtils.degToRad(beat.orbitTilt ?? 0);
  state.beatStartedAt = performance.now();
  state.userYawOffset = 0;
  state.activeAccent.set(beat.accentColor || state.instance.colors.ice);
  setModelLayerOpacities(beat);
  setWeatherMode(beat);
  setLayerPanel(beat);
  drawModelLabel(state.instance.model.label, beat.visualFocus, beat.accentColor || state.instance.colors.ice);
  updatePanels();
}

function setModelLayerOpacities(beat) {
  const targets = beat.nodeOpacities || {};
  state.nodeMaterials.forEach((material, name) => {
    const target = targets[name] ?? targets[material.name] ?? 0.85;
    material.opacity = THREE.MathUtils.clamp(target, 0, 1);
    material.needsUpdate = true;
  });
}

function setWeatherMode(beat) {
  const splitVisible = beat.particleMode === "split" || beat.particleMode === "southward-cold" || beat.particleMode === "aftereffects";
  const coldVisible = beat.particleMode === "southward-cold" || beat.particleMode === "aftereffects";
  const warmVisible = beat.particleMode === "split" || beat.particleMode === "southward-cold" || beat.particleMode === "aftereffects";

  orbitGroup.children.forEach((ring, index) => {
    ring.material.color.set(beat.particleColor || state.instance.colors.wind);
    ring.material.opacity = (ring.userData.baseOpacity || 0.5) * (beat.particleMode === "single-center" ? 1.2 : 0.88);
    ring.scale.setScalar(beat.particleMode === "single-center" ? 1 : 1.03 + index * 0.02);
  });

  splitGroup.children.forEach((ring) => {
    ring.visible = splitVisible;
    ring.material.opacity = splitVisible ? 0.58 : 0;
  });

  flowGroup.children.forEach((flow) => {
    if (flow.userData.kind === "cold") {
      flow.visible = coldVisible;
      flow.material.opacity = coldVisible ? 0.48 : 0;
    } else {
      flow.visible = warmVisible;
      flow.material.opacity = warmVisible ? 0.36 : 0;
    }
  });

  tintParticleField(beat.particleColor || state.instance.colors.arctic);
}

async function setLayerPanel(beat) {
  const requestId = ++state.layerRequestId;
  const layer = state.instance.layers[beat.layerKey] || {};
  const imagePath = beat.panelImage || layer.baseTexture || layer.windTexture || state.instance.assets.coverImage;
  const legendPath = layer.legendImage || state.instance.assets.windKey;
  try {
    const [imageTexture, legendTexture] = await Promise.all([
      loadCachedTexture(imagePath),
      legendPath ? loadCachedTexture(legendPath) : Promise.resolve(null),
    ]);
    if (requestId !== state.layerRequestId) return;
    layerPanel.image.material.map = imageTexture;
    layerPanel.image.material.opacity = 0.96;
    layerPanel.image.material.needsUpdate = true;
    if (legendTexture) {
      layerPanel.legend.material.map = legendTexture;
      layerPanel.legend.material.opacity = 0.92;
      layerPanel.legend.material.needsUpdate = true;
    }
    drawLayerHeader(layerPanel.header, beat.section || beat.title, beat.accentColor || state.instance.colors.ice);
    drawLayerCaption(layerPanel.caption, layer, beat);
  } catch (error) {
    console.warn("Layer panel unavailable:", error);
    drawLayerHeader(layerPanel.header, "Source layer unavailable", state.instance.colors.alert);
    drawLayerCaption(layerPanel.caption, {}, beat);
  }
}

function tintParticleField(colorValue) {
  const geometry = particleGroup.userData.geometry;
  if (!geometry) return;
  const color = new THREE.Color(colorValue);
  const colors = geometry.attributes.color;
  for (let i = 0; i < colors.count; i += 1) {
    const mix = 0.72 + ((i % 7) / 28);
    colors.setXYZ(i, color.r * mix, color.g * mix, color.b * mix);
  }
  colors.needsUpdate = true;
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
  const facts = (beat.dataFacts || []).map((fact) => `<li>${escapeHtml(fact)}</li>`).join("");
  const layer = state.instance.layers[beat.layerKey] || {};
  const layerDetails = layer.dataPath
    ? `<li><strong>Layer:</strong> ${escapeHtml(layer.dataPath)} (${escapeHtml(layer.dataDate || "metadata date unknown")})</li>`
    : "";
  const source = beat.sourceTextPreservation ? `<li><strong>Source copy:</strong> ${escapeHtml(beat.sourceTextPreservation)}</li>` : "";
  dom.dataDrawer.innerHTML = `
    <h2>${escapeHtml(beat.title)}</h2>
    <div class="drawer-meta">${escapeHtml(beat.visualFocus || "")}</div>
    <ul>
      ${layerDetails}
      ${source}
      ${facts}
    </ul>
  `;
}

function drawStoryPanel(panel, beat, pageText) {
  const { ctx, texture, canvas } = panel.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPanelBackground(ctx, canvas.width, canvas.height);
  ctx.textBaseline = "top";
  ctx.fillStyle = "#b9c9d2";
  ctx.font = "700 24px Arial, sans-serif";
  ctx.fillText(`${state.beatIndex + 1} / ${state.instance.beats.length}`, 48, 42);
  ctx.fillStyle = beat.accentColor || state.instance.colors.ice;
  ctx.font = "700 26px Arial, sans-serif";
  drawWrapped(ctx, beat.section || "", 48, 78, 920, 32, 2);
  ctx.fillStyle = "#f4efe6";
  ctx.font = "700 34px Georgia, serif";
  const titleBottom = drawWrapped(ctx, beat.title || "", 48, 150, 920, 42, 2);
  ctx.fillStyle = "#f4efe6";
  ctx.font = "28px Arial, sans-serif";
  drawWrapped(ctx, pageText, 48, titleBottom + 22, 920, 38, 12);
  if (state.pages.length > 1) {
    ctx.fillStyle = state.instance.colors.alert;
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
  ctx.fillStyle = beat.accentColor || state.instance.colors.ice;
  ctx.font = "700 28px Arial, sans-serif";
  ctx.fillText("Beat notes", 42, 42);
  ctx.fillStyle = "#f4efe6";
  ctx.font = "24px Arial, sans-serif";
  let y = 92;
  (beat.dataFacts || []).slice(0, 6).forEach((fact) => {
    y = drawWrapped(ctx, fact, 42, y, 690, 32, 2) + 8;
  });
  texture.needsUpdate = true;
}

function render(frameTime = performance.now()) {
  const delta = Math.min((frameTime - lastRenderTime) / 1000, 0.05);
  lastRenderTime = frameTime;
  const raw = THREE.MathUtils.clamp((frameTime - state.transitionStart) / state.transitionDuration, 0, 1);
  const eased = easeInOutCubic(raw);
  state.modelYaw = THREE.MathUtils.lerp(state.modelYawFrom, state.modelYawTo, eased);
  state.orbitTilt = THREE.MathUtils.lerp(state.orbitTiltFrom, state.orbitTiltTo, eased);

  const elapsed = frameTime - state.beatStartedAt;
  const autoYaw = state.paused ? 0 : Math.sin(elapsed * 0.00042) * 0.045;
  modelPivot.rotation.y = state.modelYaw + state.userYawOffset + autoYaw;
  orbitGroup.rotation.y = modelPivot.rotation.y + elapsed * 0.00024;
  orbitGroup.rotation.x = state.orbitTilt;
  splitGroup.rotation.y = modelPivot.rotation.y - elapsed * 0.00012;
  splitGroup.rotation.x = state.orbitTilt * 0.55;
  flowGroup.rotation.y = modelPivot.rotation.y;
  particleGroup.rotation.y += state.paused ? 0 : delta * 0.16;

  const pulse = state.paused ? 0 : Math.sin(frameTime * 0.0032) * 0.08;
  splitGroup.scale.setScalar(1 + pulse);
  flowGroup.children.forEach((flow, index) => {
    flow.scale.setScalar(1 + Math.sin(frameTime * 0.0028 + index) * 0.06);
  });

  renderer.render(scene, camera);
}

function updateXrPanelVisibility() {
  const inXr = renderer.xr.isPresenting;
  textPanel.visible = inXr;
  dataPanel.visible = inXr && state.showData;
}

function createLayerPanel() {
  const group = new THREE.Group();
  const frame = new THREE.Mesh(
    new THREE.PlaneGeometry(1.36, 0.84),
    new THREE.MeshBasicMaterial({ color: "#07121b", transparent: true, opacity: 0.88, side: THREE.DoubleSide }),
  );
  frame.position.z = -0.016;
  group.add(frame);

  const image = new THREE.Mesh(
    new THREE.PlaneGeometry(1.24, 0.62),
    new THREE.MeshBasicMaterial({
      color: "#d9f4ff",
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
    }),
  );
  image.position.y = 0.02;
  group.add(image);

  const legend = new THREE.Mesh(
    new THREE.PlaneGeometry(0.62, 0.12),
    new THREE.MeshBasicMaterial({
      color: "#f4efe6",
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    }),
  );
  legend.position.set(0.25, -0.36, 0.006);
  group.add(legend);

  const header = makeCanvasSprite(768, 128);
  header.position.set(0, 0.53, 0.02);
  header.scale.set(0.84, 0.14, 1);
  group.add(header);

  const caption = makeCanvasSprite(768, 190);
  caption.position.set(-0.04, -0.56, 0.02);
  caption.scale.set(0.92, 0.23, 1);
  group.add(caption);

  return { group, frame, image, legend, header, caption };
}

function drawLayerHeader(sprite, label, color) {
  const { canvas, ctx, texture } = sprite.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(6, 13, 20, 0.9)";
  roundedRect(ctx, 18, 22, canvas.width - 36, 82, 18);
  ctx.fill();
  ctx.strokeStyle = "rgba(217, 244, 255, 0.26)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = color || "#87d8ff";
  ctx.font = "700 32px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label || "", canvas.width / 2, 63);
  ctx.textAlign = "start";
  texture.needsUpdate = true;
}

function drawLayerCaption(sprite, layer, beat) {
  const { canvas, ctx, texture } = sprite.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(6, 13, 20, 0.9)";
  roundedRect(ctx, 0, 0, canvas.width, canvas.height, 20);
  ctx.fill();
  ctx.strokeStyle = "rgba(217, 244, 255, 0.22)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.textBaseline = "top";
  ctx.fillStyle = "#f4efe6";
  ctx.font = "700 23px Arial, sans-serif";
  const label = layer.sourceShaderKey ? `Source layer: ${layer.sourceShaderKey}` : "Source imagery";
  const bottom = drawWrapped(ctx, label, 28, 20, canvas.width - 56, 29, 2);
  ctx.fillStyle = "#b9c9d2";
  ctx.font = "19px Arial, sans-serif";
  const detail = layer.dataDate
    ? `Metadata date ${layer.dataDate}; scroll position ${layer.sourcePosition ?? beat.sourceSlideIndex ?? ""}.`
    : beat.visualFocus || "";
  drawWrapped(ctx, detail, 28, bottom + 7, canvas.width - 56, 24, 2);
  texture.needsUpdate = true;
}

function drawModelLabel(label, role, color) {
  let sprite = labelGroup.userData.sprite;
  if (!sprite) {
    sprite = makeCanvasSprite(900, 168);
    sprite.position.set(0, 1.02, 0);
    sprite.scale.set(0.98, 0.19, 1);
    labelGroup.userData.sprite = sprite;
    labelGroup.add(sprite);
  }
  const { canvas, ctx, texture } = sprite.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(6, 13, 20, 0.86)";
  roundedRect(ctx, 0, 0, canvas.width, canvas.height, 20);
  ctx.fill();
  ctx.strokeStyle = "rgba(217, 244, 255, 0.24)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = color || "#87d8ff";
  ctx.font = "700 28px Arial, sans-serif";
  ctx.textBaseline = "top";
  ctx.fillText(label || "", 28, 22);
  ctx.fillStyle = "#f4efe6";
  ctx.font = "21px Arial, sans-serif";
  drawWrapped(ctx, role || "", 28, 62, canvas.width - 56, 27, 2);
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

function makeCanvasSprite(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
    }),
  );
  sprite.userData.canvas = canvas;
  sprite.userData.ctx = canvas.getContext("2d");
  sprite.userData.texture = texture;
  return sprite;
}

function drawPanelBackground(ctx, width, height) {
  ctx.fillStyle = "rgba(6, 13, 20, 0.94)";
  roundedRect(ctx, 0, 0, width, height, 28);
  ctx.fill();
  ctx.strokeStyle = "rgba(217, 244, 255, 0.22)";
  ctx.lineWidth = 3;
  ctx.stroke();
}

function drawWrapped(ctx, text, x, y, maxWidth, lineHeight, maxLines = Infinity) {
  const paragraphs = String(text || "").split(/\n/);
  let cursorY = y;
  let linesDrawn = 0;
  for (const paragraph of paragraphs) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    let line = "";
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (ctx.measureText(candidate).width > maxWidth && line) {
        ctx.fillText(line, x, cursorY);
        cursorY += lineHeight;
        linesDrawn += 1;
        line = word;
        if (linesDrawn >= maxLines) return cursorY;
      } else {
        line = candidate;
      }
    }
    if (line && linesDrawn < maxLines) {
      ctx.fillText(line, x, cursorY);
      cursorY += lineHeight;
      linesDrawn += 1;
    }
    if (linesDrawn >= maxLines) return cursorY;
    cursorY += lineHeight * 0.36;
  }
  return cursorY;
}

function roundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function currentBeat() {
  return state.instance.beats[state.beatIndex];
}

function transitionDuration(name) {
  if (name === "fade-in") return 1450;
  if (name === "slow-inspect") return 1550;
  if (name === "split-shift") return 1350;
  if (name === "cold-drop") return 1650;
  if (name === "hold-context") return 950;
  return 1100;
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

function loadCachedTexture(relPath) {
  if (!relPath) return Promise.reject(new Error("No texture path provided."));
  if (state.textureCache.has(relPath)) return state.textureCache.get(relPath);
  const promise = new Promise((resolve, reject) => {
    textureLoader.load(
      assetUrl(relPath),
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
        resolve(texture);
      },
      undefined,
      reject,
    );
  });
  state.textureCache.set(relPath, promise);
  return promise;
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

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
