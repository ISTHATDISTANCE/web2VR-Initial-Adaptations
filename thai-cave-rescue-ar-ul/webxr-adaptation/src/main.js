import * as THREE from "three";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { VRButton } from "three/examples/jsm/webxr/VRButton.js";

const INSTANCE_URL = new URL("../data/story-instance.json", import.meta.url).href;
const TEXT_PAGE_CHAR_LIMIT = 760;
const PHOTO_MAX = { width: 1.18, height: 0.68 };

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
  modelYaw: 0,
  modelYawFrom: 0,
  modelYawTo: 0,
  userYawOffset: 0,
  routeProgress: 0,
  routeProgressFrom: 0,
  routeProgressTo: 0,
  transitionStart: performance.now(),
  transitionDuration: 1000,
  activeModelKey: null,
  photoSetKey: null,
  textureCache: new Map(),
  modelObjects: new Map(),
  drag: {
    active: false,
    pointerId: null,
    lastX: 0,
  },
};

const scene = new THREE.Scene();
scene.background = new THREE.Color("#0f1618");
scene.fog = new THREE.Fog("#0f1618", 6.6, 11.2);

const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.01, 100);
camera.position.set(0, 1.58, 0.76);
camera.lookAt(0, 1.02, -2.75);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.xr.enabled = true;
dom.scene.appendChild(renderer.domElement);

const vrButton = VRButton.createButton(renderer);
vrButton.classList.add("vr-entry-button");
document.body.appendChild(vrButton);

const storyRoot = new THREE.Group();
storyRoot.position.set(0, 0.02, -2.74);
scene.add(storyRoot);

const modelPivot = new THREE.Group();
modelPivot.position.set(0, 0.18, 0.03);
storyRoot.add(modelPivot);

const routeGroup = new THREE.Group();
routeGroup.position.set(0, 0.01, 0);
storyRoot.add(routeGroup);

const routeLineGroup = new THREE.Group();
routeGroup.add(routeLineGroup);

const activeMarker = new THREE.Group();
routeGroup.add(activeMarker);

const focusGroup = new THREE.Group();
storyRoot.add(focusGroup);

const backdropGroup = new THREE.Group();
backdropGroup.position.set(0, 1.34, -1.36);
storyRoot.add(backdropGroup);

const beforePanel = createPhotoPanel();
beforePanel.group.position.set(-1.45, 1.15, -0.36);
beforePanel.group.rotation.y = THREE.MathUtils.degToRad(18);
storyRoot.add(beforePanel.group);

const afterPanel = createPhotoPanel();
afterPanel.group.position.set(1.45, 1.15, -0.36);
afterPanel.group.rotation.y = THREE.MathUtils.degToRad(-18);
storyRoot.add(afterPanel.group);

const textPanel = createPanelMesh(1.56, 1.05);
textPanel.position.set(-1.18, 1.52, -2.02);
textPanel.rotation.y = THREE.MathUtils.degToRad(-8);
textPanel.visible = false;
scene.add(textPanel);

const dataPanel = createPanelMesh(1.15, 0.82);
dataPanel.position.set(1.74, 1.38, -2.15);
dataPanel.rotation.y = THREE.MathUtils.degToRad(14);
dataPanel.visible = false;
scene.add(dataPanel);

const textureLoader = new THREE.TextureLoader();
let routeCurve = null;

init();

async function init() {
  addRoom();
  addLights();
  wireControls();

  state.instance = await fetchJson(INSTANCE_URL);
  document.title = `${state.instance.title} WebXR Adaptation`;

  buildRoute();
  buildActiveMarker();
  await Promise.all([loadBackdrop(), loadModels()]);

  applyBeat(0);
  document.body.classList.add("ready");
  renderer.setAnimationLoop(render);
}

function addRoom() {
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.45, 128),
    new THREE.MeshBasicMaterial({ color: "#111a1b", transparent: true, opacity: 0.92 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  scene.add(floor);

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.64, 0.78, 0.18, 72),
    new THREE.MeshStandardMaterial({ color: "#485148", roughness: 0.9, metalness: 0.03 }),
  );
  plinth.position.set(0, 0.09, -2.71);
  scene.add(plinth);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.42, 1.46, 160),
    new THREE.MeshBasicMaterial({ color: "#5ab0c8", transparent: true, opacity: 0.3, side: THREE.DoubleSide }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, 0.014, -2.74);
  ring.scale.set(1.22, 0.7, 1);
  scene.add(ring);

  const ash = makeAshField();
  ash.position.set(0, 0.02, -2.74);
  scene.add(ash);
}

function makeAshField() {
  const geometry = new THREE.BufferGeometry();
  const count = 220;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [new THREE.Color("#405052"), new THREE.Color("#8b684f"), new THREE.Color("#d1c5a8")];
  for (let i = 0; i < count; i += 1) {
    const radius = 0.8 + Math.random() * 2.85;
    const angle = Math.random() * Math.PI * 2;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = Math.random() * 0.015;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
    const color = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size: 0.016,
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    }),
  );
}

function addLights() {
  scene.add(new THREE.HemisphereLight("#fff1df", "#1f3338", 1.22));
  const key = new THREE.DirectionalLight("#f7e4bf", 2.35);
  key.position.set(-2.3, 4.2, 2.5);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#6fd0e6", 1.35);
  rim.position.set(3.2, 2.4, -3.4);
  scene.add(rim);
  const lamp = new THREE.PointLight("#e6a443", 1.5, 5.4);
  lamp.position.set(-1.6, 1.15, -1.6);
  scene.add(lamp);
}

async function loadBackdrop() {
  try {
    const texture = await loadCachedTexture(state.instance.assets.coverImage);
    const backdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(3.24, 2.16),
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
      }),
    );
    backdropGroup.add(backdrop);
  } catch (error) {
    console.warn("Backdrop texture unavailable:", error);
  }
}

async function loadModels() {
  const entries = Object.entries(state.instance.models);
  await Promise.all(entries.map(([key, model]) => loadModel(key, model)));
}

async function loadModel(key, modelSpec) {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/node_modules/three/examples/jsm/libs/draco/");
  loader.setDRACOLoader(dracoLoader);

  let object = null;
  try {
    const gltf = await loader.loadAsync(assetUrl(modelSpec.path));
    object = gltf.scene.clone(true);
    normalizeObject(object, modelSpec.targetHeight || 1);
    object.traverse((child) => {
      if (!child.isMesh) return;
      const material = child.material?.clone?.() || new THREE.MeshStandardMaterial({ color: modelSpec.color });
      material.roughness = Math.max(material.roughness ?? 0.7, 0.54);
      material.metalness = Math.min(material.metalness ?? 0.06, 0.18);
      if ("emissive" in material) {
        material.emissive = new THREE.Color("#1e120b");
        material.emissiveIntensity = 0.05;
      }
      child.material = material;
    });
  } catch (error) {
    console.warn(`Falling back to procedural ${key} model:`, error);
    object = makeFallbackModel(key, modelSpec.color);
  }

  const offset = modelSpec.stageOffset || { x: 0, y: 0, z: 0 };
  object.position.add(new THREE.Vector3(offset.x || 0, offset.y || 0, offset.z || 0));
  object.visible = false;
  modelPivot.add(object);
  state.modelObjects.set(key, object);
}

function makeFallbackModel(key, color) {
  const group = new THREE.Group();
  const baseMaterial = new THREE.MeshStandardMaterial({ color: color || "#d1c5a8", roughness: 0.82, metalness: 0.03 });
  const darkMaterial = new THREE.MeshStandardMaterial({ color: "#283237", roughness: 0.9, metalness: 0.02 });
  const waterMaterial = new THREE.MeshStandardMaterial({
    color: "#5ab0c8",
    roughness: 0.28,
    metalness: 0.02,
    transparent: true,
    opacity: 0.64,
  });
  if (key === "diver") {
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.44, 8, 18), baseMaterial);
    body.rotation.x = Math.PI / 2;
    body.position.set(0, 0.38, -0.08);
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.42, 20), darkMaterial);
    tank.rotation.x = Math.PI / 2;
    tank.position.set(0, 0.43, 0.1);
    const water = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.035, 1.35), waterMaterial);
    water.position.set(0, 0.2, 0);
    group.add(water, body, tank);
  } else {
    const tunnel = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.075, 18, 96, Math.PI * 1.55), baseMaterial);
    tunnel.rotation.set(Math.PI / 2, 0, THREE.MathUtils.degToRad(18));
    tunnel.position.set(0, 0.52, 0);
    const chamberA = new THREE.Mesh(new THREE.SphereGeometry(0.27, 24, 16), darkMaterial);
    chamberA.scale.set(1.1, 0.62, 0.82);
    chamberA.position.set(-0.42, 0.35, -0.16);
    const chamberB = chamberA.clone();
    chamberB.position.set(0.42, 0.35, 0.2);
    const water = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.035, 0.32), waterMaterial);
    water.position.set(0, 0.19, 0.22);
    group.add(tunnel, chamberA, chamberB, water);
  }
  return group;
}

function normalizeObject(object, targetHeight) {
  const box = new THREE.Box3().setFromObject(object);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const height = size.y || Math.max(size.x, size.z, 1);
  const scale = targetHeight / height;
  object.position.sub(center);
  object.scale.setScalar(scale);
  object.position.y += (height * scale) / 2;
}

function buildRoute() {
  clearGroup(routeLineGroup);
  const stops = state.instance.routeStops || [];
  const points = stops.map((stop) => new THREE.Vector3(stop.position.x, 0.035, stop.position.z));
  routeCurve = points.length > 1 ? new THREE.CatmullRomCurve3(points) : null;
  if (!routeCurve) return;

  const shadow = new THREE.Mesh(
    new THREE.TubeGeometry(routeCurve, 110, 0.026, 10, false),
    new THREE.MeshBasicMaterial({ color: "#080807", transparent: true, opacity: 0.74 }),
  );
  shadow.position.y = -0.016;
  routeLineGroup.add(shadow);

  const route = new THREE.Mesh(
    new THREE.TubeGeometry(routeCurve, 110, 0.017, 10, false),
    new THREE.MeshBasicMaterial({
      color: state.instance.colors.sky,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
    }),
  );
  routeLineGroup.add(route);

  stops.forEach((stop) => {
    const marker = new THREE.Mesh(
      new THREE.CylinderGeometry(0.061, 0.061, 0.018, 32),
      new THREE.MeshBasicMaterial({ color: stop.color, transparent: true, opacity: 0.94 }),
    );
    marker.position.set(stop.position.x, 0.03, stop.position.z);
    routeLineGroup.add(marker);

    const label = makeLabelSprite(stop.label, { color: stop.color, background: "rgba(14,13,11,0.86)" });
    label.position.set(stop.position.x, 0.22, stop.position.z);
    label.scale.set(0.46, 0.115, 1);
    routeLineGroup.add(label);
  });
}

function buildActiveMarker() {
  clearGroup(activeMarker);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.095, 0.135, 48),
    new THREE.MeshBasicMaterial({
      color: state.instance.colors.flame,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  activeMarker.add(ring);

  const beacon = new THREE.Mesh(
    new THREE.ConeGeometry(0.05, 0.36, 28, 1, true),
    new THREE.MeshBasicMaterial({
      color: state.instance.colors.flame,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  beacon.position.y = 0.23;
  activeMarker.add(beacon);
}

function rebuildFocus(beat) {
  clearGroup(focusGroup);
  const focus = beat.focus || {};
  if (focus.kind === "route") {
    const stop = state.instance.routeStops.find((entry) => entry.id === focus.routeStop);
    if (stop) addFocusColumn(new THREE.Vector3(stop.position.x, 0, stop.position.z), 0.58, focus.color || state.instance.colors.flame);
    return;
  }

  const color = focus.color || state.instance.colors.flame;
  [0.38, 0.74, 1.02].forEach((height, index) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.46 - index * 0.06, 0.008, 8, 96),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.78 - index * 0.13,
        depthWrite: false,
      }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, height + 0.18, 0.03);
    ring.userData.phase = index * 0.8;
    focusGroup.add(ring);
  });
  addFocusColumn(new THREE.Vector3(0, 0, 0.03), 1.25, color);
}

function addFocusColumn(position, height, color) {
  const geometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(position.x, 0.05, position.z),
    new THREE.Vector3(position.x, height, position.z),
  ]);
  const line = new THREE.Line(
    geometry,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.62 }),
  );
  focusGroup.add(line);

  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 20, 12),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 }),
  );
  cap.position.set(position.x, height, position.z);
  focusGroup.add(cap);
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
  state.userYawOffset += dx * 0.0075;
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
  state.pages = paginateText(beat.verbatimText);
  state.pageIndex = options.page === "last" ? state.pages.length - 1 : 0;
  state.transitionStart = performance.now();
  state.transitionDuration = transitionDuration(beat.transition);
  state.modelYawFrom = state.modelYaw;
  state.modelYawTo = THREE.MathUtils.degToRad(beat.modelYaw ?? 0);
  state.routeProgressFrom = state.routeProgress;
  state.routeProgressTo = beat.routeProgress ?? state.routeProgress;
  state.userYawOffset = 0;
  state.beatStartedAt = performance.now();
  setActiveModel(beat.modelKey);
  setPhotoSet(beat);
  rebuildFocus(beat);
  updatePanels();
}

function setActiveModel(modelKey) {
  if (state.activeModelKey === modelKey) return;
  state.activeModelKey = modelKey;
  state.modelObjects.forEach((object, key) => {
    object.visible = key === modelKey;
  });
  const modelSpec = state.instance.models[modelKey];
  if (modelSpec) {
    drawModelLabel(modelSpec.label, modelSpec.role, modelSpec.color);
  }
}

async function setPhotoSet(beat) {
  const setKey = beat.photoSetKey || "opening";
  if (state.photoSetKey === setKey) return;
  state.photoSetKey = setKey;
  const set = state.instance.photoSets[setKey] || state.instance.photoSets.opening;
  try {
    const [beforeTexture, afterTexture] = await Promise.all([
      loadCachedTexture(set.before),
      loadCachedTexture(set.after),
    ]);
    updatePhotoPanel(beforePanel, beforeTexture, set.beforeAspect || 1.5, set.beforeLabel || "Before", set.caption, set.credit);
    updatePhotoPanel(afterPanel, afterTexture, set.afterAspect || 1.5, set.afterLabel || "After", set.caption, set.credit);
  } catch (error) {
    console.warn("Photo set unavailable:", error);
    drawPhotoCaption(beforePanel.caption, "Captured image unavailable", "");
    drawPhotoCaption(afterPanel.caption, "Captured image unavailable", "");
  }
}

function updatePhotoPanel(panel, texture, aspect, label, caption, credit) {
  panel.photo.material.map = texture;
  panel.photo.material.opacity = 0.96;
  panel.photo.material.needsUpdate = true;
  fitPhotoPanel(panel, aspect);
  drawPhotoHeader(panel.header, label);
  drawPhotoCaption(panel.caption, caption, credit);
}

function drawModelLabel(label, role, color) {
  const sprite = modelPivot.userData.label || makeCanvasSprite(768, 168);
  modelPivot.userData.label = sprite;
  if (!sprite.parent) {
    sprite.position.set(0, 1.46, 0);
    sprite.scale.set(0.92, 0.2, 1);
    modelPivot.add(sprite);
  }
  const { canvas, ctx, texture } = sprite.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(13,13,11,0.84)";
  roundedRect(ctx, 0, 0, canvas.width, canvas.height, 20);
  ctx.fill();
  ctx.strokeStyle = "rgba(246,238,232,0.24)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = color || state.instance.colors.flame;
  ctx.font = "700 28px Arial, sans-serif";
  ctx.textBaseline = "top";
  ctx.fillText(label || "", 26, 22);
  ctx.fillStyle = "#f6efe8";
  ctx.font = "21px Arial, sans-serif";
  drawWrapped(ctx, role || "", 26, 62, canvas.width - 52, 27, 2);
  texture.needsUpdate = true;
}

function fitPhotoPanel(panel, aspect) {
  let width = PHOTO_MAX.width;
  let height = width / aspect;
  if (height > PHOTO_MAX.height) {
    height = PHOTO_MAX.height;
    width = height * aspect;
  }
  panel.photo.scale.set(width, height, 1);
  panel.frame.scale.set(width + 0.07, height + 0.07, 1);
  panel.header.position.y = height / 2 + 0.13;
  panel.caption.position.y = -height / 2 - 0.17;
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
  const source = beat.sourceTextPreservation ? `<li><strong>Source copy:</strong> ${escapeHtml(beat.sourceTextPreservation)}</li>` : "";
  const route = nearestRouteStop(beat.routeProgress);
  const model = state.instance.models[beat.modelKey];
  dom.dataDrawer.innerHTML = `
    <h2>${escapeHtml(beat.title)}</h2>
    <div class="drawer-meta">${escapeHtml(beat.visualFocus)} | ${escapeHtml(beat.readerAction)}</div>
    <ul>
      ${route ? `<li><strong>${escapeHtml(route.label)}:</strong> ${escapeHtml(route.role)}</li>` : ""}
      ${model ? `<li><strong>${escapeHtml(model.label)}:</strong> ${escapeHtml(model.role)}</li>` : ""}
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
  ctx.fillStyle = "#cfc6b9";
  ctx.font = "700 24px Arial, sans-serif";
  ctx.fillText(`${state.beatIndex + 1} / ${state.instance.beats.length}`, 48, 42);
  ctx.fillStyle = state.instance.colors.flame;
  ctx.font = "700 26px Arial, sans-serif";
  drawWrapped(ctx, beat.section, 48, 78, 920, 32, 2);
  ctx.fillStyle = "#f6efe8";
  ctx.font = "700 34px Georgia, serif";
  const titleBottom = drawWrapped(ctx, beat.title, 48, 150, 920, 42, 2);
  ctx.fillStyle = "#f1e8da";
  ctx.font = "28px Arial, sans-serif";
  drawWrapped(ctx, pageText, 48, titleBottom + 22, 920, 38, 12);
  if (state.pages.length > 1) {
    ctx.fillStyle = state.instance.colors.flame;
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
  ctx.fillStyle = state.instance.colors.sky;
  ctx.font = "700 28px Arial, sans-serif";
  ctx.fillText("Beat notes", 42, 42);
  ctx.fillStyle = "#f1e8da";
  ctx.font = "24px Arial, sans-serif";
  let y = 92;
  (beat.dataFacts || []).slice(0, 6).forEach((fact) => {
    y = drawWrapped(ctx, fact, 42, y, 690, 32, 2) + 8;
  });
  texture.needsUpdate = true;
}

function render(frameTime = performance.now()) {
  const raw = THREE.MathUtils.clamp((frameTime - state.transitionStart) / state.transitionDuration, 0, 1);
  const eased = easeInOutCubic(raw);
  state.modelYaw = THREE.MathUtils.lerp(state.modelYawFrom, state.modelYawTo, eased);
  state.routeProgress = THREE.MathUtils.lerp(state.routeProgressFrom, state.routeProgressTo, eased);

  const autoYaw = state.paused ? 0 : Math.sin((frameTime - state.beatStartedAt) * 0.00042) * 0.05;
  modelPivot.rotation.y = state.modelYaw + state.userYawOffset + autoYaw;

  if (!state.paused) {
    activeMarker.scale.setScalar(1 + Math.sin(frameTime * 0.004) * 0.12);
    focusGroup.children.forEach((child) => {
      if (child.userData.phase !== undefined) {
        child.scale.setScalar(1 + Math.sin(frameTime * 0.0038 + child.userData.phase) * 0.08);
      }
    });
  }
  updateActiveMarker();
  renderer.render(scene, camera);
}

function updateActiveMarker() {
  if (!routeCurve) return;
  const position = routeCurve.getPoint(THREE.MathUtils.clamp(state.routeProgress, 0, 1));
  activeMarker.position.copy(position);
  activeMarker.position.y = 0.055;
}

function updateXrPanelVisibility() {
  const inXr = renderer.xr.isPresenting;
  textPanel.visible = inXr;
  dataPanel.visible = inXr && state.showData;
}

function createPhotoPanel() {
  const group = new THREE.Group();
  const frame = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ color: "#0f1618", transparent: true, opacity: 0.9, side: THREE.DoubleSide }),
  );
  frame.position.z = -0.014;
  group.add(frame);

  const photo = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({
      color: "#f6efe8",
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
    }),
  );
  group.add(photo);

  const header = makeCanvasSprite(512, 128);
  header.scale.set(0.42, 0.105, 1);
  group.add(header);

  const caption = makeCanvasSprite(768, 198);
  caption.scale.set(0.92, 0.235, 1);
  group.add(caption);

  return { group, frame, photo, header, caption };
}

function drawPhotoHeader(sprite, label) {
  const { canvas, ctx, texture } = sprite.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(13,13,11,0.88)";
  roundedRect(ctx, 18, 24, canvas.width - 36, 74, 16);
  ctx.fill();
  ctx.strokeStyle = "rgba(246,238,232,0.24)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = state.instance?.colors?.flame || "#e6a443";
  ctx.font = "700 34px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label || "", canvas.width / 2, 62);
  ctx.textAlign = "start";
  texture.needsUpdate = true;
}

function drawPhotoCaption(sprite, caption, credit) {
  const { canvas, ctx, texture } = sprite.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(13,13,11,0.9)";
  roundedRect(ctx, 0, 0, canvas.width, canvas.height, 20);
  ctx.fill();
  ctx.strokeStyle = "rgba(246,238,232,0.22)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.textBaseline = "top";
  ctx.fillStyle = "#f6efe8";
  ctx.font = "700 24px Arial, sans-serif";
  const bottom = drawWrapped(ctx, caption || "", 28, 22, canvas.width - 56, 30, 3);
  if (credit) {
    ctx.fillStyle = "#cfc6b9";
    ctx.font = "19px Arial, sans-serif";
    drawWrapped(ctx, credit, 28, bottom + 7, canvas.width - 56, 24, 1);
  }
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

function makeLabelSprite(text, options = {}) {
  const sprite = makeCanvasSprite(512, 128);
  const { canvas, ctx, texture } = sprite.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = options.background || "rgba(17,16,14,0.84)";
  ctx.strokeStyle = "rgba(246,238,232,0.26)";
  ctx.lineWidth = 2;
  roundedRect(ctx, 12, 18, 488, 84, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = options.color || "#f6efe8";
  ctx.font = "700 34px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, canvas.width / 2, 60);
  texture.needsUpdate = true;
  return sprite;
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
  ctx.fillStyle = "rgba(13,13,11,0.94)";
  roundedRect(ctx, 0, 0, width, height, 28);
  ctx.fill();
  ctx.strokeStyle = "rgba(246,238,232,0.22)";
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

function nearestRouteStop(progress) {
  const stops = state.instance.routeStops || [];
  if (!stops.length) return null;
  const index = Math.round(THREE.MathUtils.clamp(progress ?? 0, 0, 1) * (stops.length - 1));
  return stops[index];
}

function transitionDuration(name) {
  if (name === "hold-context") return 750;
  if (name === "fade-in") return 1300;
  if (name === "slow-inspect") return 1500;
  if (name === "object-swap") return 1150;
  return 1000;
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

function clearGroup(group) {
  while (group.children.length) {
    const child = group.children.pop();
    child.traverse?.((node) => {
      node.geometry?.dispose?.();
      if (Array.isArray(node.material)) {
        node.material.forEach((material) => material.dispose?.());
      } else {
        node.material?.dispose?.();
      }
    });
  }
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
