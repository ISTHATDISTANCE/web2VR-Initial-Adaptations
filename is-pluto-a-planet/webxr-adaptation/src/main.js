import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { VRButton } from "three/examples/jsm/webxr/VRButton.js";

const INSTANCE_URL = new URL("../data/story-instance.json", import.meta.url).href;
const TEXT_PAGE_CHAR_LIMIT = 760;
const BODY_ROTATION_SPEED = 0.22;

const dom = {
  scene: document.querySelector("#scene"),
  sectionLabel: document.querySelector("#sectionLabel"),
  beatCounter: document.querySelector("#beatCounter"),
  beatTitle: document.querySelector("#beatTitle"),
  beatText: document.querySelector("#beatText"),
  questionPanel: document.querySelector("#questionPanel"),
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
  bodyRecords: new Map(),
  transitionStartedAt: performance.now(),
  transitionDuration: 1050,
  lastFrameTime: performance.now(),
  activeMode: "lineup",
};

const scene = new THREE.Scene();
scene.background = new THREE.Color("#090b12");
scene.fog = new THREE.Fog("#090b12", 7.5, 13.2);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.01, 100);
camera.position.set(0, 1.55, 0.22);
camera.lookAt(0, 1.12, -3.0);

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
worldGroup.position.set(0, 0, 0);
scene.add(worldGroup);

const bodyGroup = new THREE.Group();
const railGroup = new THREE.Group();
const labelGroup = new THREE.Group();
const markerGroup = new THREE.Group();
worldGroup.add(bodyGroup, railGroup, markerGroup, labelGroup);

const textPanel = createPanelMesh(1.48, 1.02);
textPanel.position.set(-1.28, 1.54, -2.12);
textPanel.rotation.y = THREE.MathUtils.degToRad(-9);
textPanel.visible = false;
scene.add(textPanel);

const pollPanel = createPanelMesh(1.16, 0.86);
pollPanel.position.set(1.42, 1.4, -2.24);
pollPanel.rotation.y = THREE.MathUtils.degToRad(13);
pollPanel.visible = false;
scene.add(pollPanel);

const textureLoader = new THREE.TextureLoader();
const gltfLoader = new GLTFLoader();

init();

async function init() {
  addRoom();
  addLights();
  addStars();
  buildDefinitionRails();
  wireControls();
  wireControllers();

  state.instance = await fetchJson(INSTANCE_URL);
  await Promise.all([loadBackdrop(), loadBodies()]);
  applyBeat(0, true);

  document.body.classList.add("ready");
  renderer.setAnimationLoop(render);
}

function addRoom() {
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.5, 128),
    new THREE.MeshBasicMaterial({ color: "#121622", transparent: true, opacity: 0.82 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.03;
  scene.add(floor);

  const horizon = new THREE.Mesh(
    new THREE.RingGeometry(1.84, 1.88, 180),
    new THREE.MeshBasicMaterial({ color: "#36445d", transparent: true, opacity: 0.35 }),
  );
  horizon.rotation.x = -Math.PI / 2;
  horizon.position.set(0, 0.02, -3.02);
  horizon.scale.set(1.16, 0.56, 1);
  scene.add(horizon);

  const centerLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-2.1, 0.03, -3.02),
      new THREE.Vector3(2.1, 0.03, -3.02),
    ]),
    new THREE.LineBasicMaterial({ color: "#f7f4ec", transparent: true, opacity: 0.18 }),
  );
  scene.add(centerLine);
}

function addLights() {
  scene.add(new THREE.HemisphereLight("#fff4e8", "#131a2b", 1.42));
  const key = new THREE.DirectionalLight("#fff0dc", 2.3);
  key.position.set(-3.2, 4.4, 2.6);
  scene.add(key);

  const rim = new THREE.DirectionalLight("#74c7ff", 1.4);
  rim.position.set(3.6, 2.2, -4.4);
  scene.add(rim);
}

function addStars() {
  const positions = [];
  for (let i = 0; i < 520; i += 1) {
    const radius = 8.5 + Math.random() * 4.5;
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
    new THREE.PointsMaterial({ color: "#f7f4ec", size: 0.013, transparent: true, opacity: 0.54 }),
  );
  scene.add(stars);
}

async function loadBackdrop() {
  try {
    const texture = await loadTexture(assetUrl(state.instance.assets.heroImage));
    texture.colorSpace = THREE.SRGBColorSpace;
    const backdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(3.9, 2.2),
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
      }),
    );
    backdrop.position.set(0.05, 1.52, -4.42);
    scene.add(backdrop);
  } catch (error) {
    console.warn("Backdrop texture unavailable:", error);
  }
}

async function loadBodies() {
  await Promise.all(state.instance.bodies.map(async (body) => {
    const root = new THREE.Group();
    root.name = `body-${body.id}`;
    root.position.copy(vectorFrom(body.defaultPosition));
    bodyGroup.add(root);

    const modelRoot = new THREE.Group();
    root.add(modelRoot);

    const record = {
      body,
      root,
      modelRoot,
      label: createLabelSprite(body.label, body.accent),
      categoryLabel: createSmallLabel(body.category, body.accent),
      orbit: createOrbitRing(body.accent),
      glow: createGlow(body.accent),
      sourceDiameter: body.defaultDiameter,
      current: {
        position: root.position.clone(),
        scale: 1,
        opacity: 1,
      },
      from: null,
      to: null,
      highlighted: false,
    };
    state.bodyRecords.set(body.id, record);
    root.add(record.glow);
    root.add(record.orbit);
    labelGroup.add(record.label);
    labelGroup.add(record.categoryLabel);

    try {
      const gltf = await gltfLoader.loadAsync(assetUrl(body.model));
      const model = gltf.scene;
      model.traverse((child) => {
        if (child.isMesh) styleBodyMesh(child, body);
      });
      normalizeModel(model, body.defaultDiameter);
      modelRoot.add(model);
    } catch (error) {
      console.warn(`Using fallback body for ${body.label}:`, error);
      modelRoot.add(createFallbackBody(body));
    }
  }));
}

function normalizeModel(model, targetDiameter) {
  const box = new THREE.Box3().setFromObject(model);
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);
  const maxAxis = Math.max(size.x, size.y, size.z) || 1;
  model.position.sub(center);
  model.scale.setScalar(targetDiameter / maxAxis);
}

function styleBodyMesh(mesh, body) {
  const material = mesh.material?.clone ? mesh.material.clone() : new THREE.MeshStandardMaterial();
  material.roughness = 0.74;
  material.metalness = 0.02;
  material.emissive = new THREE.Color(body.color);
  material.emissiveIntensity = 0.035;
  if (!material.map && material.color) {
    material.color = new THREE.Color(body.color);
  }
  mesh.material = material;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
}

function createFallbackBody(body) {
  return new THREE.Mesh(
    new THREE.SphereGeometry(body.defaultDiameter / 2, 48, 24),
    new THREE.MeshStandardMaterial({
      color: body.color,
      roughness: 0.78,
      metalness: 0.02,
      emissive: new THREE.Color(body.color),
      emissiveIntensity: 0.06,
    }),
  );
}

function createOrbitRing(color) {
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.004, 8, 120),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
    }),
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.01;
  return ring;
}

function createGlow(color) {
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 48, 24),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.06,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  glow.scale.setScalar(1.24);
  return glow;
}

function buildDefinitionRails() {
  const dynamicalRail = makeRail("#74c7ff", -0.52, "Directly orbits sun / clears orbit");
  const geophysicalRail = makeRail("#ffd166", 0.52, "Round geologic world");
  railGroup.add(dynamicalRail.group, geophysicalRail.group);
  railGroup.visible = false;
}

function makeRail(color, yOffset, label) {
  const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.72 });
  const line = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-1.88, 0.64 + yOffset, -3.36),
      new THREE.Vector3(1.88, 0.64 + yOffset, -3.36),
    ]),
    material,
  );
  const group = new THREE.Group();
  group.add(line);
  const labelSprite = createSmallLabel(label, color);
  labelSprite.position.set(-1.5, 0.74 + yOffset, -3.34);
  group.add(labelSprite);
  return { group, line, labelSprite };
}

function createLabelSprite(text, color) {
  return createTextSprite(text, {
    color,
    fontSize: 54,
    width: 480,
    height: 128,
    background: "rgba(9, 11, 18, 0.72)",
  });
}

function createSmallLabel(text, color) {
  return createTextSprite(text, {
    color,
    fontSize: 30,
    width: 560,
    height: 96,
    background: "rgba(9, 11, 18, 0.58)",
  });
}

function createTextSprite(text, options) {
  const canvas = document.createElement("canvas");
  canvas.width = options.width;
  canvas.height = options.height;
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  roundRect(context, 8, 10, canvas.width - 16, canvas.height - 20, 18);
  context.fillStyle = options.background;
  context.fill();
  context.strokeStyle = "rgba(247, 244, 236, 0.18)";
  context.stroke();
  context.fillStyle = options.color;
  context.font = `700 ${options.fontSize}px Arial`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, canvas.width / 2, canvas.height / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
  }));
  sprite.scale.set(options.width / 620, options.height / 620, 1);
  return sprite;
}

function applyBeat(index, immediate = false) {
  state.beatIndex = THREE.MathUtils.clamp(index, 0, state.instance.beats.length - 1);
  state.pageIndex = 0;
  const beat = currentBeat();
  state.activeMode = beat.mode;
  state.pages = splitPages(beat.narration || "");
  state.transitionStartedAt = performance.now();
  railGroup.visible = beat.mode === "definition-rails";

  const layout = layoutForBeat(beat);
  for (const [id, record] of state.bodyRecords) {
    const target = layout[id] || layout.default;
    record.from = {
      position: record.root.position.clone(),
      scale: record.root.scale.x,
      opacity: record.current.opacity,
    };
    record.to = {
      position: vectorFrom(target.position),
      scale: target.scale,
      opacity: target.opacity,
    };
    record.highlighted = target.highlighted;
    record.orbit.visible = target.showOrbit;
    record.glow.visible = target.highlighted;
    if (immediate) {
      record.root.position.copy(record.to.position);
      record.root.scale.setScalar(record.to.scale);
      setRecordOpacity(record, record.to.opacity);
    }
  }

  updateHud();
  updateScenePanels();
}

function layoutForBeat(beat) {
  const dim = 0.22;
  const base = Object.fromEntries(state.instance.bodies.map((body) => [
    body.id,
    {
      position: body.defaultPosition,
      scale: 0.82,
      opacity: beat.focusBodies.includes(body.id) ? 1 : dim,
      highlighted: beat.focusBodies.includes(body.id),
      showOrbit: body.id === "moon" && beat.mode === "orbit-test",
    },
  ]));

  if (beat.mode === "single-focus") {
    return {
      ...base,
      pluto: { position: { x: 0, y: 1.2, z: -2.85 }, scale: 1.42, opacity: 1, highlighted: true, showOrbit: false },
      eris: { position: { x: -1.3, y: 0.8, z: -3.35 }, scale: 0.48, opacity: 0.16, highlighted: false, showOrbit: false },
      ceres: { position: { x: 1.12, y: 0.74, z: -3.28 }, scale: 0.48, opacity: 0.16, highlighted: false, showOrbit: false },
      moon: { position: { x: 1.52, y: 0.82, z: -3.5 }, scale: 0.48, opacity: 0.16, highlighted: false, showOrbit: false },
      vesta: { position: { x: -1.7, y: 0.68, z: -3.46 }, scale: 0.42, opacity: 0.1, highlighted: false, showOrbit: false },
    };
  }

  if (beat.mode === "paired-comparison") {
    return {
      ...base,
      pluto: { position: { x: -0.52, y: 1.15, z: -2.92 }, scale: 1.08, opacity: 1, highlighted: true, showOrbit: false },
      eris: { position: { x: 0.52, y: 1.15, z: -2.92 }, scale: 1.08, opacity: 1, highlighted: true, showOrbit: false },
    };
  }

  if (beat.mode === "former-planets") {
    return {
      ...base,
      ceres: { position: { x: -0.34, y: 1.05, z: -2.85 }, scale: 1.28, opacity: 1, highlighted: true, showOrbit: false },
      vesta: { position: { x: 0.55, y: 0.92, z: -2.82 }, scale: 1.06, opacity: 1, highlighted: true, showOrbit: false },
      pluto: { position: { x: -1.44, y: 0.88, z: -3.2 }, scale: 0.62, opacity: 0.25, highlighted: false, showOrbit: false },
      eris: { position: { x: 1.42, y: 0.9, z: -3.2 }, scale: 0.62, opacity: 0.25, highlighted: false, showOrbit: false },
    };
  }

  if (beat.mode === "orbit-test") {
    return {
      ...base,
      moon: { position: { x: 0.46, y: 1.12, z: -2.84 }, scale: 1.22, opacity: 1, highlighted: true, showOrbit: true },
      pluto: { position: { x: -0.56, y: 1.08, z: -2.9 }, scale: 0.92, opacity: 1, highlighted: true, showOrbit: false },
    };
  }

  if (beat.mode === "definition-rails") {
    return {
      pluto: { position: { x: -1.06, y: 1.17, z: -3.22 }, scale: 0.82, opacity: 1, highlighted: true, showOrbit: false },
      eris: { position: { x: -0.28, y: 1.17, z: -3.22 }, scale: 0.82, opacity: 1, highlighted: true, showOrbit: false },
      ceres: { position: { x: 0.52, y: 1.17, z: -3.22 }, scale: 0.82, opacity: 1, highlighted: true, showOrbit: false },
      moon: { position: { x: 1.22, y: 1.17, z: -3.22 }, scale: 0.82, opacity: 1, highlighted: true, showOrbit: true },
      vesta: { position: { x: 0.95, y: 0.18, z: -3.18 }, scale: 0.72, opacity: 0.9, highlighted: true, showOrbit: false },
      default: { position: { x: 0, y: 1, z: -3.1 }, scale: 0.7, opacity: dim, highlighted: false, showOrbit: false },
    };
  }

  return base;
}

function render(time) {
  const delta = Math.min((time - state.lastFrameTime) / 1000, 0.05);
  state.lastFrameTime = time;
  updateTransitions();

  for (const record of state.bodyRecords.values()) {
    if (!state.paused) {
      const direction = record.body.id === "vesta" ? -1 : 1;
      record.modelRoot.rotation.y += delta * BODY_ROTATION_SPEED * direction;
    }
    updateLabelPositions(record);
  }

  renderer.render(scene, camera);
}

function updateTransitions() {
  const t = state.transitionDuration
    ? easeInOutCubic(THREE.MathUtils.clamp((performance.now() - state.transitionStartedAt) / state.transitionDuration, 0, 1))
    : 1;

  for (const record of state.bodyRecords.values()) {
    if (!record.from || !record.to) continue;
    record.root.position.lerpVectors(record.from.position, record.to.position, t);
    const scale = THREE.MathUtils.lerp(record.from.scale, record.to.scale, t);
    record.root.scale.setScalar(scale);
    setRecordOpacity(record, THREE.MathUtils.lerp(record.from.opacity, record.to.opacity, t));
  }
}

function updateLabelPositions(record) {
  const worldPosition = new THREE.Vector3();
  record.root.getWorldPosition(worldPosition);
  record.label.position.copy(worldPosition).add(new THREE.Vector3(0, 0.5 * record.root.scale.x + 0.22, 0));
  record.categoryLabel.position.copy(worldPosition).add(new THREE.Vector3(0, -0.46 * record.root.scale.x - 0.1, 0));
  record.label.material.opacity = record.current.opacity;
  record.categoryLabel.material.opacity = record.current.opacity * 0.86;
}

function setRecordOpacity(record, opacity) {
  record.current.opacity = opacity;
  record.root.visible = opacity > 0.02;
  record.modelRoot.traverse((child) => {
    if (child.isMesh && child.material) {
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material) => {
        material.transparent = opacity < 0.98;
        material.opacity = opacity;
      });
    }
  });
  record.orbit.material.opacity = record.orbit.visible ? opacity * 0.42 : 0;
  record.glow.material.opacity = record.highlighted ? opacity * 0.13 : 0;
}

function updateHud() {
  const beat = currentBeat();
  dom.sectionLabel.textContent = beat.section;
  dom.beatCounter.textContent = `${state.beatIndex + 1}/${state.instance.beats.length}`;
  dom.beatTitle.textContent = beat.title;
  dom.beatText.innerHTML = paragraphsHtml(state.pages[state.pageIndex] || "");
  dom.pageCounter.textContent = state.pages.length > 1 ? `Text ${state.pageIndex + 1}/${state.pages.length}` : "";
  dom.backButton.disabled = state.beatIndex === 0 && state.pageIndex === 0;
  dom.pauseButton.textContent = state.paused ? "Resume" : "Pause";
  dom.dataButton.textContent = state.showData ? "Hide" : "Data";
  renderQuestion(beat.question);
  updateDataDrawer();
}

function renderQuestion(question) {
  if (!question) {
    dom.questionPanel.innerHTML = "";
    return;
  }
  const answers = question.answers.map((answer) => `
    <div class="answer-row">
      <div>${escapeHtml(answer.label)} <span class="answer-percent">${answer.percent}%</span></div>
      <div class="bar-shell"><div class="bar-fill" style="--bar:${answer.percent}%"></div></div>
    </div>
  `).join("");
  dom.questionPanel.innerHTML = `
    <div class="question-prompt">${escapeHtml(question.prompt)}</div>
    ${answers}
  `;
}

function updateDataDrawer() {
  const beat = currentBeat();
  const source = [
    `Source step: ${beat.sourceStepId}`,
    `Mode: ${beat.mode}`,
    beat.question ? `Question: ${beat.question.id}` : null,
  ].filter(Boolean).join(" · ");

  const facts = beat.dataFacts.map((fact) => `<li>${escapeHtml(fact)}</li>`).join("");
  const bodyFacts = beat.focusBodies.map((id) => {
    const body = state.instance.bodies.find((item) => item.id === id);
    return body ? `<li><strong>${escapeHtml(body.label)}:</strong> ${escapeHtml(body.role)} ${escapeHtml(body.realScaleLabel)}.</li>` : "";
  }).join("");

  const outcomes = beat.mode === "lineup"
    ? `<h2>Source Outcome Categories</h2><ul>${state.instance.outcomeSummaries.map((item) => (
      `<li><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.summary)}</li>`
    )).join("")}</ul>`
    : "";

  const counters = beat.mode === "definition-rails"
    ? `<h2>Source Counterarguments</h2><ul>${state.instance.counterargumentSummaries.map((item) => (
      `<li><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.summary)}</li>`
    )).join("")}</ul>`
    : "";

  dom.dataDrawer.innerHTML = `
    <h2>${escapeHtml(beat.title)}</h2>
    <div class="drawer-meta">${escapeHtml(source)}</div>
    <ul>${facts}${bodyFacts}</ul>
    ${outcomes}
    ${counters}
  `;
  dom.dataDrawer.classList.toggle("visible", state.showData);
}

function updateScenePanels() {
  const beat = currentBeat();
  drawTextPanel(textPanel, {
    eyebrow: beat.section,
    title: beat.title,
    body: state.pages[state.pageIndex] || beat.narration || "",
  });
  drawPollPanel(pollPanel, beat.question);
  textPanel.visible = true;
  pollPanel.visible = Boolean(beat.question);
}

function drawTextPanel(panel, content) {
  const { canvas, context, texture } = panel.userData;
  context.clearRect(0, 0, canvas.width, canvas.height);
  drawPanelBase(context, canvas, "#0d121e");
  context.fillStyle = "#ffd166";
  context.font = "700 30px Arial";
  context.fillText(content.eyebrow.toUpperCase(), 54, 70);
  context.fillStyle = "#f7f4ec";
  context.font = "700 54px Georgia";
  wrapCanvasText(context, content.title, 54, 138, canvas.width - 108, 61, 2);
  context.fillStyle = "#e8edf7";
  context.font = "32px Arial";
  wrapCanvasText(context, content.body.replace(/\n+/g, " "), 54, 280, canvas.width - 108, 45, 8);
  texture.needsUpdate = true;
}

function drawPollPanel(panel, question) {
  const { canvas, context, texture } = panel.userData;
  context.clearRect(0, 0, canvas.width, canvas.height);
  if (!question) return;
  drawPanelBase(context, canvas, "#111725");
  context.fillStyle = "#74c7ff";
  context.font = "700 30px Arial";
  context.fillText("SOURCE POLL", 48, 62);
  context.fillStyle = "#f7f4ec";
  context.font = "700 34px Arial";
  wrapCanvasText(context, question.prompt, 48, 112, canvas.width - 96, 40, 3);

  let y = 252;
  question.answers.forEach((answer) => {
    context.fillStyle = "#e8edf7";
    context.font = "26px Arial";
    wrapCanvasText(context, answer.label, 48, y, canvas.width - 220, 31, 2);
    context.fillStyle = "#ffd166";
    context.font = "700 28px Arial";
    context.fillText(`${answer.percent}%`, canvas.width - 150, y);
    context.fillStyle = "rgba(247, 244, 236, 0.14)";
    roundedRectPath(context, 48, y + 47, canvas.width - 96, 14, 7);
    context.fill();
    context.fillStyle = "#f28055";
    roundedRectPath(context, 48, y + 47, (canvas.width - 96) * (answer.percent / 100), 14, 7);
    context.fill();
    y += 105;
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
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
  mesh.userData = { canvas, context: canvas.getContext("2d"), texture };
  return mesh;
}

function drawPanelBase(context, canvas, color) {
  context.fillStyle = "rgba(4, 7, 13, 0.12)";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = color;
  roundedRectPath(context, 24, 24, canvas.width - 48, canvas.height - 48, 32);
  context.fill();
  context.strokeStyle = "rgba(247, 244, 236, 0.22)";
  context.lineWidth = 3;
  context.stroke();
}

function wireControls() {
  dom.nextButton.addEventListener("click", advance);
  dom.backButton.addEventListener("click", back);
  dom.replayButton.addEventListener("click", () => applyBeat(state.beatIndex));
  dom.pauseButton.addEventListener("click", () => {
    state.paused = !state.paused;
    updateHud();
  });
  dom.dataButton.addEventListener("click", () => {
    state.showData = !state.showData;
    updateHud();
  });
  window.addEventListener("resize", handleResize);
  window.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === " ") advance();
    if (event.key === "ArrowLeft") back();
  });
}

function wireControllers() {
  for (let i = 0; i < 2; i += 1) {
    const controller = renderer.xr.getController(i);
    controller.addEventListener("selectend", advance);
    scene.add(controller);
  }
}

function advance() {
  if (state.pageIndex < state.pages.length - 1) {
    state.pageIndex += 1;
    updateHud();
    updateScenePanels();
    return;
  }
  applyBeat((state.beatIndex + 1) % state.instance.beats.length);
}

function back() {
  if (state.pageIndex > 0) {
    state.pageIndex -= 1;
    updateHud();
    updateScenePanels();
    return;
  }
  if (state.beatIndex > 0) applyBeat(state.beatIndex - 1);
}

function handleResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function currentBeat() {
  return state.instance.beats[state.beatIndex];
}

function assetUrl(relPath) {
  return `${state.instance.assetRoot}/${relPath}`;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch ${url}: ${response.status}`);
  return response.json();
}

function loadTexture(url) {
  return new Promise((resolve, reject) => {
    textureLoader.load(url, resolve, undefined, reject);
  });
}

function vectorFrom(value) {
  return new THREE.Vector3(value.x, value.y, value.z);
}

function splitPages(text) {
  const paragraphs = normalizeWhitespace(text).split(/\n\n+/).filter(Boolean);
  const pages = [];
  let current = "";
  paragraphs.forEach((paragraph) => {
    if ((current.length + paragraph.length) > TEXT_PAGE_CHAR_LIMIT && current) {
      pages.push(current.trim());
      current = "";
    }
    current += `${paragraph}\n\n`;
  });
  if (current.trim()) pages.push(current.trim());
  return pages.length ? pages : [""];
}

function normalizeWhitespace(text) {
  return String(text || "").replace(/\r\n/g, "\n").trim();
}

function paragraphsHtml(text) {
  return normalizeWhitespace(text).split(/\n\n+/).map((paragraph) => (
    `<p>${escapeHtml(paragraph)}</p>`
  )).join("");
}

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2;
}

function wrapCanvasText(context, text, x, y, maxWidth, lineHeight, maxLines = 8) {
  const words = String(text || "").split(/\s+/).filter(Boolean);
  let line = "";
  let lines = 0;
  for (let index = 0; index < words.length; index += 1) {
    const testLine = line ? `${line} ${words[index]}` : words[index];
    if (context.measureText(testLine).width > maxWidth && line) {
      context.fillText(line, x, y);
      line = words[index];
      y += lineHeight;
      lines += 1;
      if (lines >= maxLines) return;
    } else {
      line = testLine;
    }
  }
  if (line && lines < maxLines) context.fillText(line, x, y);
}

function roundRect(context, x, y, width, height, radius) {
  roundedRectPath(context, x, y, width, height, radius);
}

function roundedRectPath(context, x, y, width, height, radius) {
  const safeRadius = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + safeRadius, y);
  context.arcTo(x + width, y, x + width, y + height, safeRadius);
  context.arcTo(x + width, y + height, x, y + height, safeRadius);
  context.arcTo(x, y + height, x, y, safeRadius);
  context.arcTo(x, y, x + width, y, safeRadius);
  context.closePath();
}
