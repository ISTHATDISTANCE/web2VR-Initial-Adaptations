import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { VRButton } from "three/examples/jsm/webxr/VRButton.js";

const INSTANCE_URL = new URL("../data/story-instance.json", import.meta.url).href;
const GLOBE_RADIUS = 1.05;
const TEXT_PAGE_CHAR_LIMIT = 880;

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
  lastFrameTime: performance.now(),
  particles: [],
};

const scene = new THREE.Scene();
scene.background = new THREE.Color("#15110c");
scene.fog = new THREE.Fog("#15110c", 7, 12);

const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.01, 100);
camera.position.set(0, 1.6, 0);
camera.lookAt(0.55, 1.42, -3);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.xr.enabled = true;
dom.scene.appendChild(renderer.domElement);

const vrButton = VRButton.createButton(renderer);
vrButton.classList.add("vr-entry-button");
document.body.appendChild(vrButton);

const globeGroup = new THREE.Group();
globeGroup.position.set(0.82, 1.42, -3);
scene.add(globeGroup);

const earthGroup = new THREE.Group();
const arcsGroup = new THREE.Group();
const markerGroup = new THREE.Group();
globeGroup.add(earthGroup, arcsGroup, markerGroup);

const textPanel = createPanelMesh(1.55, 1.05);
textPanel.position.set(-1.2, 1.58, -2.15);
textPanel.rotation.y = THREE.MathUtils.degToRad(-8);
textPanel.visible = false;
scene.add(textPanel);

const dataPanel = createPanelMesh(1.15, 0.82);
dataPanel.position.set(1.82, 1.46, -2.25);
dataPanel.rotation.y = THREE.MathUtils.degToRad(14);
dataPanel.visible = false;
scene.add(dataPanel);

const textureLoader = new THREE.TextureLoader();
let particleTexture = null;

init();

async function init() {
  addRoom();
  addLights();
  wireControls();

  const instance = await fetchJson(INSTANCE_URL);
  state.instance = instance;
  particleTexture = textureLoader.load(assetUrl("textures/particles-7-rgb-f17f4f8cfba2.png"));
  particleTexture.colorSpace = THREE.SRGBColorSpace;

  await loadEarth();
  applyBeat(0);
  document.body.classList.add("ready");
renderer.setAnimationLoop(render);
}

function addRoom() {
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.25, 96),
    new THREE.MeshBasicMaterial({ color: "#211b13", transparent: true, opacity: 0.62 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  scene.add(floor);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.35, 1.37, 128),
    new THREE.MeshBasicMaterial({ color: "#66573f", transparent: true, opacity: 0.38 }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0.82, 0.01, -3);
  scene.add(ring);
}

function addLights() {
  scene.add(new THREE.HemisphereLight("#f8ead5", "#473826", 1.4));
  const key = new THREE.DirectionalLight("#fff6e8", 2.4);
  key.position.set(-2, 4, 2);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#7fc1ff", 1.1);
  rim.position.set(4, 2, -4);
  scene.add(rim);
}

async function loadEarth() {
  const loader = new GLTFLoader();
  try {
    const gltf = await loader.loadAsync(assetUrl("models/earth-b1dd4b37eed7.glb"));
    const sphereNode = gltf.scene.getObjectByName("ICOSPHERE") || gltf.scene;
    const earth = sphereNode.clone(true);
    const box = new THREE.Box3().setFromObject(earth);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    earth.position.sub(center);
    earth.scale.setScalar((GLOBE_RADIUS * 2) / maxDim);
    earth.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = false;
        child.receiveShadow = false;
      }
    });
    earthGroup.add(earth);
  } catch (error) {
    console.warn("Falling back to procedural globe:", error);
    const fallback = new THREE.Mesh(
      new THREE.SphereGeometry(GLOBE_RADIUS, 96, 48),
      new THREE.MeshStandardMaterial({
        color: "#d8c9a9",
        roughness: 0.78,
        metalness: 0.04,
      }),
    );
    earthGroup.add(fallback);
  }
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
    } else if (event.code === "KeyE") {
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
  dom.pauseButton.textContent = state.paused ? "Resume motion" : "Pause motion";
}

function toggleData() {
  state.showData = !state.showData;
  dom.dataDrawer.classList.toggle("visible", state.showData);
  updateXrPanelVisibility();
  updatePanels();
}

function applyBeat(index, options = {}) {
  state.beatIndex = THREE.MathUtils.clamp(index, 0, state.instance.beats.length - 1);
  const beat = currentBeat();
  state.pages = paginateText(beat.verbatimText);
  state.pageIndex = options.page === "last" ? state.pages.length - 1 : 0;

  const nextRotation = rotationForFocus(beat.focusPoint);
  state.transition.start = performance.now();
  state.transition.duration = transitionDuration(beat.transition);
  state.transition.from.copy(globeGroup.rotation);
  state.transition.to.copy(nextRotation);

  rebuildGlobeFocus(beat);
  updatePanels();
}

function rebuildGlobeFocus(beat) {
  clearGroup(arcsGroup);
  clearGroup(markerGroup);
  state.particles.length = 0;

  const countryCodes = new Set(beat.focusCountries);
  beat.focusCorridors.forEach((flow) => {
    countryCodes.add(flow.from);
    countryCodes.add(flow.to);
  });

  [...countryCodes].forEach((code) => addCountryMarker(code, beat.visualMode));
  beat.focusCorridors.forEach((flow, index) => addArc(flow, beat.visualMode, index));
}

function addCountryMarker(code, visualMode) {
  const country = state.instance.countries[code];
  if (!country) return;
  const position = latLonToVector(country.lat, country.lon, GLOBE_RADIUS * 1.025);
  const color = colorForMode(visualMode);
  const marker = new THREE.Mesh(
    new THREE.SphereGeometry(0.024, 18, 12),
    new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 1.15,
      roughness: 0.45,
    }),
  );
  marker.position.copy(position);
  markerGroup.add(marker);

  const label = makeLabelSprite(country.name);
  label.position.copy(latLonToVector(country.lat, country.lon, GLOBE_RADIUS * 1.18));
  markerGroup.add(label);
}

function addArc(flow, visualMode, index) {
  const from = state.instance.countries[flow.from];
  const to = state.instance.countries[flow.to];
  if (!from || !to) return;

  const start = latLonToVector(from.lat, from.lon, GLOBE_RADIUS * 1.035);
  const end = latLonToVector(to.lat, to.lon, GLOBE_RADIUS * 1.035);
  const distance = start.clone().normalize().distanceTo(end.clone().normalize());
  const height = GLOBE_RADIUS * (1.18 + distance * 0.34);
  const middle = start.clone().add(end).normalize().multiplyScalar(height);
  const curve = new THREE.CatmullRomCurve3([start, middle, end]);
  const radius = Math.min(0.026, 0.007 + Math.log10((flow.total || 0) + 10) * 0.0026);
  const geometry = new THREE.TubeGeometry(curve, 42, radius, 8, false);
  const material = new THREE.MeshBasicMaterial({
    color: colorForMode(visualMode, flow),
    transparent: true,
    opacity: visualMode === "global-faint" ? 0.34 : 0.82,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  arcsGroup.add(mesh);

  const particle = makeParticle(colorForMode(visualMode, flow));
  particle.userData.curve = curve;
  particle.userData.offset = (index * 0.19) % 1;
  particle.userData.speed = visualMode === "reverse-flow" ? 0.13 : 0.09;
  state.particles.push(particle);
  arcsGroup.add(particle);
}

function makeParticle(color) {
  const material = new THREE.SpriteMaterial({
    map: particleTexture || null,
    color,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(0.08, 0.08, 0.08);
  return sprite;
}

function makeLabelSprite(text) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(18, 15, 11, 0.72)";
  roundedRect(ctx, 8, 24, 496, 68, 8);
  ctx.fill();
  ctx.fillStyle = "#f7efe1";
  ctx.font = "700 30px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(truncate(text, 25), 256, 58);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
  sprite.scale.set(0.34, 0.085, 1);
  return sprite;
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
  dom.dataButton.setAttribute("aria-pressed", String(state.showData));
  drawStoryPanel(textPanel, beat, pageText);
  drawDataDrawer(beat);
  drawDataPanel(dataPanel, beat);
}

function drawStoryPanel(panel, beat, pageText) {
  const { ctx, texture, canvas } = panel.userData;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawPanelBackground(ctx, canvas.width, canvas.height);

  ctx.fillStyle = "#c9bda9";
  ctx.font = "700 24px Arial, sans-serif";
  ctx.textBaseline = "top";
  ctx.fillText(`${state.beatIndex + 1} / ${state.instance.beats.length}`, 48, 42);

  ctx.fillStyle = "#f2d06b";
  ctx.font = "700 26px Arial, sans-serif";
  drawWrapped(ctx, beat.section, 48, 78, 920, 32, 2);

  ctx.fillStyle = "#f7efe1";
  ctx.font = "700 34px Georgia, serif";
  const titleBottom = drawWrapped(ctx, beat.title, 48, 150, 920, 42, 2);

  ctx.fillStyle = "#f3eadc";
  ctx.font = "28px Arial, sans-serif";
  const bodyY = titleBottom + 22;
  drawWrapped(ctx, pageText, 48, bodyY, 920, 38, 12);

  if (state.pages.length > 1) {
    ctx.fillStyle = "#f2d06b";
    ctx.font = "700 22px Arial, sans-serif";
    ctx.fillText(`Page ${state.pageIndex + 1} of ${state.pages.length}`, 48, canvas.height - 58);
  }
  texture.needsUpdate = true;
}

function drawDataDrawer(beat) {
  const corridors = [...beat.focusCorridors].sort((a, b) => (b.total || 0) - (a.total || 0));
  const dateText = beat.monthRange
    ? `${beat.monthRange[0]} to ${beat.monthRange[1]}`
    : `${beat.yearRange[0]}-${beat.yearRange[1]}`;
  const items = corridors
    .slice(0, 12)
    .map((flow) => {
      const total = flow.total ? formatNumber(flow.total) : "No captured total";
      return `<li>${escapeHtml(flow.fromName)} to ${escapeHtml(flow.toName)}: <strong>${total}</strong></li>`;
    })
    .join("");
  dom.dataDrawer.innerHTML = `
    <h2>${escapeHtml(beat.title)}</h2>
    <div class="drawer-meta">${escapeHtml(beat.visualMode)} | ${escapeHtml(dateText)}</div>
    <ol>${items || "<li>No corridor overlay for this beat.</li>"}</ol>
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
  ctx.fillStyle = "#f2d06b";
  ctx.font = "700 28px Arial, sans-serif";
  ctx.fillText("Current data", 42, 42);
  ctx.fillStyle = "#f3eadc";
  ctx.font = "24px Arial, sans-serif";
  let y = 92;
  const corridors = [...beat.focusCorridors].sort((a, b) => (b.total || 0) - (a.total || 0)).slice(0, 8);
  corridors.forEach((flow) => {
    const line = `${flow.fromName} to ${flow.toName}: ${flow.total ? formatNumber(flow.total) : "n/a"}`;
    y = drawWrapped(ctx, line, 42, y, 690, 32, 2) + 8;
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
    animateParticles(delta);
  }
  renderer.render(scene, camera);
}

function updateXrPanelVisibility() {
  const inXr = renderer.xr.isPresenting;
  textPanel.visible = inXr;
  dataPanel.visible = inXr && state.showData;
}

function animateTransition() {
  const { start, duration, from, to } = state.transition;
  const raw = THREE.MathUtils.clamp((performance.now() - start) / duration, 0, 1);
  const t = easeInOutCubic(raw);
  globeGroup.rotation.x = THREE.MathUtils.lerp(from.x, to.x, t);
  globeGroup.rotation.y = THREE.MathUtils.lerp(from.y, to.y, t);
  globeGroup.rotation.z = 0;
}

function animateParticles(delta) {
  state.particles.forEach((particle) => {
    const curve = particle.userData.curve;
    particle.userData.offset = (particle.userData.offset + delta * particle.userData.speed) % 1;
    particle.position.copy(curve.getPointAt(particle.userData.offset));
  });
}

function currentBeat() {
  return state.instance.beats[state.beatIndex];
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

function rotationForFocus(focusPoint) {
  const lat = focusPoint?.lat || 8;
  const lon = focusPoint?.lon || 0;
  return new THREE.Euler(
    THREE.MathUtils.degToRad(THREE.MathUtils.clamp(lat * 0.38, -28, 28)),
    THREE.MathUtils.degToRad(-lon),
    0,
  );
}

function transitionDuration(transition) {
  if (transition === "same-focus-intensify") return 900;
  if (transition === "fade-dissolve") return 1800;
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

function colorForMode(mode, flow = null) {
  const colors = state.instance?.colors || {};
  if (mode.includes("shock") || mode === "monthly-spike") return colors.shock || "#ff4d5a";
  if (mode.includes("legal") || mode.includes("labor") || mode.includes("remittance")) return colors.legal || "#f2d06b";
  if (mode.includes("reverse") || mode === "bidirectional") return colors.reverse || "#9b7cff";
  if (mode.includes("historical")) return "#75d2a6";
  if (flow && flow.to === "US") return colors.inflow || "#3da5ff";
  return colors.outflow || "#ff7a45";
}

function drawPanelBackground(ctx, width, height) {
  ctx.fillStyle = "rgba(18, 15, 11, 0.86)";
  roundedRect(ctx, 0, 0, width, height, 34);
  ctx.fill();
  ctx.strokeStyle = "rgba(247, 239, 225, 0.28)";
  ctx.lineWidth = 4;
  roundedRect(ctx, 8, 8, width - 16, height - 16, 26);
  ctx.stroke();
}

function drawWrapped(ctx, text, x, y, maxWidth, lineHeight, maxLines = 100) {
  const words = text.split(/\s+/);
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
  while (group.children.length) {
    const child = group.children.pop();
    child.traverse?.((node) => {
      node.geometry?.dispose?.();
      if (node.material) {
        if (Array.isArray(node.material)) node.material.forEach((material) => material.dispose?.());
        else node.material.dispose?.();
      }
    });
  }
}

function assetUrl(assetPath) {
  return `${state.instance.assetRoot}/${assetPath}`;
}

function fetchJson(url) {
  return fetch(url).then((response) => {
    if (!response.ok) throw new Error(`Failed to fetch ${url}: ${response.status}`);
    return response.json();
  });
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(Math.round(value));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function truncate(value, maxLength) {
  return value.length > maxLength ? `${value.slice(0, maxLength - 1)}...` : value;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
