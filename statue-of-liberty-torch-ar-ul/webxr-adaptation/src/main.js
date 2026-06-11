import * as THREE from "three";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { VRButton } from "three/examples/jsm/webxr/VRButton.js";

const INSTANCE_URL = new URL("../data/story-instance.json", import.meta.url).href;
const TEXT_PAGE_CHAR_LIMIT = 780;
const PHOTO_MAX = { width: 1.16, height: 0.78 };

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
  routeProgress: 0,
  routeProgressFrom: 0,
  routeProgressTo: 0,
  transitionStart: performance.now(),
  transitionDuration: 1000,
  photoKey: null,
  textureCache: new Map(),
};

const scene = new THREE.Scene();
scene.background = new THREE.Color("#11130f");
scene.fog = new THREE.Fog("#11130f", 6.4, 10.8);

const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.01, 100);
camera.position.set(0, 1.58, 0.75);
camera.lookAt(0.1, 0.95, -2.7);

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
storyRoot.position.set(0, 0.02, -2.75);
scene.add(storyRoot);

const modelPivot = new THREE.Group();
modelPivot.position.set(0, 0, 0.02);
storyRoot.add(modelPivot);

const routeGroup = new THREE.Group();
routeGroup.position.set(0, 0.01, 0);
storyRoot.add(routeGroup);

const focusGroup = new THREE.Group();
storyRoot.add(focusGroup);

const activeMarker = new THREE.Group();
routeGroup.add(activeMarker);

const photoPanel = createPhotoPanel();
photoPanel.group.position.set(1.38, 1.13, -0.34);
photoPanel.group.rotation.y = THREE.MathUtils.degToRad(-18);
storyRoot.add(photoPanel.group);

const backdropGroup = new THREE.Group();
backdropGroup.position.set(0.1, 1.27, -1.25);
storyRoot.add(backdropGroup);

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
let routeCurve = null;

init();

async function init() {
  addRoom();
  addLights();
  wireControls();

  state.instance = await fetchJson(INSTANCE_URL);
  buildRoute();
  buildActiveMarker();
  await Promise.all([loadBackdrop(), loadTorch()]);

  applyBeat(0);
  document.body.classList.add("ready");
  renderer.setAnimationLoop(render);
}

function addRoom() {
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.4, 112),
    new THREE.MeshBasicMaterial({ color: "#171a14", transparent: true, opacity: 0.86 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  scene.add(floor);

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.68, 0.16, 64),
    new THREE.MeshStandardMaterial({ color: "#5e5547", roughness: 0.82, metalness: 0.04 }),
  );
  plinth.position.set(0, 0.08, -2.73);
  scene.add(plinth);

  const roomRing = new THREE.Mesh(
    new THREE.RingGeometry(1.52, 1.56, 160),
    new THREE.MeshBasicMaterial({ color: "#6e654f", transparent: true, opacity: 0.36, side: THREE.DoubleSide }),
  );
  roomRing.rotation.x = -Math.PI / 2;
  roomRing.position.set(0, 0.012, -2.75);
  roomRing.scale.set(1.28, 0.72, 1);
  scene.add(roomRing);
}

function addLights() {
  scene.add(new THREE.HemisphereLight("#fff3de", "#1e332e", 1.35));
  const key = new THREE.DirectionalLight("#fff1d0", 2.35);
  key.position.set(-2.4, 4.2, 2.2);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#76c7cf", 1.25);
  rim.position.set(3.2, 2.2, -3.6);
  scene.add(rim);
  const warm = new THREE.PointLight("#c88447", 1.4, 5.2);
  warm.position.set(-1.4, 1.8, -1.6);
  scene.add(warm);
}

async function loadBackdrop() {
  try {
    const texture = await loadCachedTexture(state.instance.assets.heroImage);
    const backdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(3.05, 1.72),
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      }),
    );
    backdropGroup.add(backdrop);
  } catch (error) {
    console.warn("Backdrop texture unavailable:", error);
  }
}

async function loadTorch() {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/node_modules/three/examples/jsm/libs/draco/");
  loader.setDRACOLoader(dracoLoader);

  try {
    const gltf = await loader.loadAsync(assetUrl(state.instance.assets.torchModel));
    const torch = gltf.scene.clone(true);
    normalizeObject(torch, 1.72);
    torch.traverse((child) => {
      if (!child.isMesh) return;
      const material = child.material?.clone?.() || new THREE.MeshStandardMaterial({ color: state.instance.colors.copper });
      material.roughness = Math.min(material.roughness ?? 0.72, 0.82);
      material.metalness = Math.max(material.metalness ?? 0.08, 0.08);
      if ("emissive" in material) {
        material.emissive = new THREE.Color("#2b2015");
        material.emissiveIntensity = 0.08;
      }
      child.material = material;
    });
    modelPivot.add(torch);
  } catch (error) {
    console.warn("Falling back to procedural torch:", error);
    modelPivot.add(makeFallbackTorch());
  }
}

function makeFallbackTorch() {
  const group = new THREE.Group();
  const copper = new THREE.MeshStandardMaterial({ color: state.instance.colors.copper, roughness: 0.62, metalness: 0.18 });
  const glass = new THREE.MeshStandardMaterial({
    color: "#f1c766",
    emissive: "#4a2d0b",
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.04,
    transparent: true,
    opacity: 0.86,
  });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 1.05, 36), copper);
  stem.position.y = 0.62;
  group.add(stem);
  const balcony = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.026, 10, 80), copper);
  balcony.rotation.x = Math.PI / 2;
  balcony.position.y = 0.82;
  group.add(balcony);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.23, 0.62, 42), glass);
  flame.position.y = 1.43;
  group.add(flame);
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
  clearGroup(routeGroup);
  routeGroup.add(activeMarker);
  const points = state.instance.routeStops.map((stop) => new THREE.Vector3(stop.position.x, 0.035, stop.position.z));
  routeCurve = new THREE.CatmullRomCurve3(points);

  const shadow = new THREE.Mesh(
    new THREE.TubeGeometry(routeCurve, 120, 0.026, 10, false),
    new THREE.MeshBasicMaterial({ color: "#070807", transparent: true, opacity: 0.78 }),
  );
  shadow.position.y = -0.016;
  routeGroup.add(shadow);

  const route = new THREE.Mesh(
    new THREE.TubeGeometry(routeCurve, 120, 0.018, 10, false),
    new THREE.MeshBasicMaterial({
      color: state.instance.colors.sea,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    }),
  );
  routeGroup.add(route);

  state.instance.routeStops.forEach((stop) => {
    const marker = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.018, 32),
      new THREE.MeshBasicMaterial({ color: stop.color, transparent: true, opacity: 0.92 }),
    );
    marker.position.set(stop.position.x, 0.03, stop.position.z);
    routeGroup.add(marker);

    const label = makeLabelSprite(stop.label, { color: stop.color, background: "rgba(12,13,11,0.86)" });
    label.position.set(stop.position.x, 0.22, stop.position.z);
    label.scale.set(0.48, 0.12, 1);
    routeGroup.add(label);
  });
}

function buildActiveMarker() {
  clearGroup(activeMarker);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.095, 0.135, 48),
    new THREE.MeshBasicMaterial({
      color: state.instance.colors.gold,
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
      color: state.instance.colors.gold,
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

function rebuildFocus(beat) {
  clearGroup(focusGroup);
  const focus = beat.focus || {};
  if (focus.kind === "route") {
    const stop = state.instance.routeStops.find((entry) => entry.id === focus.routeStop);
    if (stop) addFocusColumn(new THREE.Vector3(stop.position.x, 0, stop.position.z), 0.62, focus.color || state.instance.colors.gold);
    return;
  }

  const color = focus.color || state.instance.colors.gold;
  const heights = focus.kind === "whole" ? [0.52, 1.18, 1.55] : [focus.height ?? 1.0];
  heights.forEach((height, index) => {
    const radius = focus.radius ?? (index === 0 ? 0.46 : 0.32);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.008, 8, 96),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.82 - index * 0.12,
        depthWrite: false,
      }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, height, 0.02);
    ring.userData.phase = index * 0.8;
    focusGroup.add(ring);
  });
  addFocusColumn(new THREE.Vector3(0, 0, 0.02), heights[heights.length - 1], color);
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
  state.transitionStart = performance.now();
  state.transitionDuration = transitionDuration(beat.transition);
  state.modelYawFrom = state.modelYaw;
  state.modelYawTo = THREE.MathUtils.degToRad(beat.modelYaw ?? 0);
  state.routeProgressFrom = state.routeProgress;
  state.routeProgressTo = beat.routeProgress ?? state.routeProgress;
  state.beatStartedAt = performance.now();
  setPhoto(beat);
  rebuildFocus(beat);
  updatePanels();
}

async function setPhoto(beat) {
  const imageKey = beat.imageKey || "torchDetail";
  if (state.photoKey === imageKey) return;
  state.photoKey = imageKey;
  const image = state.instance.images[imageKey] || state.instance.images.torchDetail;
  try {
    const texture = await loadCachedTexture(image.path);
    photoPanel.photo.material.map = texture;
    photoPanel.photo.material.opacity = 0.94;
    photoPanel.photo.material.needsUpdate = true;
    fitPhotoPanel(image.aspect || 1.5);
    drawCaption(photoPanel.caption, image.caption, image.credit);
  } catch (error) {
    console.warn("Photo texture unavailable:", error);
    drawCaption(photoPanel.caption, "Captured image unavailable", "");
  }
}

function fitPhotoPanel(aspect) {
  let width = PHOTO_MAX.width;
  let height = width / aspect;
  if (height > PHOTO_MAX.height) {
    height = PHOTO_MAX.height;
    width = height * aspect;
  }
  photoPanel.photo.scale.set(width, height, 1);
  photoPanel.frame.scale.set(width + 0.06, height + 0.06, 1);
  photoPanel.caption.position.y = -(height / 2) - 0.16;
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
  dom.dataDrawer.innerHTML = `
    <h2>${escapeHtml(beat.title)}</h2>
    <div class="drawer-meta">${escapeHtml(beat.visualFocus)} | ${escapeHtml(beat.readerAction)}</div>
    <ul>
      ${route ? `<li><strong>${escapeHtml(route.label)}:</strong> ${escapeHtml(route.role)}</li>` : ""}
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
  ctx.fillStyle = "#c8c0b0";
  ctx.font = "700 24px Arial, sans-serif";
  ctx.fillText(`${state.beatIndex + 1} / ${state.instance.beats.length}`, 48, 42);
  ctx.fillStyle = state.instance.colors.gold;
  ctx.font = "700 26px Arial, sans-serif";
  drawWrapped(ctx, beat.section, 48, 78, 920, 32, 2);
  ctx.fillStyle = "#f7efe4";
  ctx.font = "700 34px Georgia, serif";
  const titleBottom = drawWrapped(ctx, beat.title, 48, 150, 920, 42, 2);
  ctx.fillStyle = "#f1e8da";
  ctx.font = "28px Arial, sans-serif";
  drawWrapped(ctx, pageText, 48, titleBottom + 22, 920, 38, 12);
  if (state.pages.length > 1) {
    ctx.fillStyle = state.instance.colors.gold;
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
  ctx.fillStyle = state.instance.colors.sea;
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
  modelPivot.rotation.y = state.modelYaw;

  if (!state.paused) {
    const drift = Math.sin((frameTime - state.beatStartedAt) * 0.00035) * 0.025;
    storyRoot.rotation.y = drift;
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
    new THREE.MeshBasicMaterial({ color: "#10110e", transparent: true, opacity: 0.86, side: THREE.DoubleSide }),
  );
  frame.position.z = -0.012;
  group.add(frame);

  const photo = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({
      color: "#f7efe4",
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    }),
  );
  group.add(photo);

  const caption = makeCanvasSprite(768, 192);
  caption.scale.set(0.92, 0.23, 1);
  group.add(caption);

  return { group, frame, photo, caption };
}

function drawCaption(sprite, caption, credit) {
  const { canvas, ctx, texture } = sprite.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(12,13,11,0.88)";
  roundedRect(ctx, 0, 0, canvas.width, canvas.height, 20);
  ctx.fill();
  ctx.strokeStyle = "rgba(247,239,228,0.22)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.textBaseline = "top";
  ctx.fillStyle = "#f7efe4";
  ctx.font = "700 26px Arial, sans-serif";
  const bottom = drawWrapped(ctx, caption || "", 28, 24, canvas.width - 56, 31, 3);
  if (credit) {
    ctx.fillStyle = "#c8c0b0";
    ctx.font = "20px Arial, sans-serif";
    drawWrapped(ctx, credit, 28, bottom + 8, canvas.width - 56, 25, 1);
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
  ctx.fillStyle = options.background || "rgba(17,17,15,0.82)";
  ctx.strokeStyle = "rgba(247,239,228,0.26)";
  ctx.lineWidth = 2;
  roundedRect(ctx, 12, 18, 488, 84, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = options.color || "#f7efe4";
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
  ctx.fillStyle = "rgba(13,14,12,0.94)";
  roundedRect(ctx, 0, 0, width, height, 28);
  ctx.fill();
  ctx.strokeStyle = "rgba(247,239,228,0.22)";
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
  if (name === "hold-context") return 650;
  if (name === "fade-in") return 1300;
  if (name === "slow-inspect") return 1500;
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
