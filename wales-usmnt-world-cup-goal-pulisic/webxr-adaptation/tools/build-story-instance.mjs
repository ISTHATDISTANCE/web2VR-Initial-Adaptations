import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const storySlug = "wales-usmnt-world-cup-goal-pulisic";
const sourceRoot = path.join(repoRoot, storySlug, "captures", "active");
const outputPath = path.join(repoRoot, storySlug, "webxr-adaptation", "data", "story-instance.json");

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(sourceRoot, relPath), "utf8"));
}

function firstMatchingFile(dir, pattern) {
  const entry = fs.readdirSync(path.join(sourceRoot, dir)).find((file) => pattern.test(file));
  if (!entry) throw new Error(`Missing ${pattern} in ${dir}`);
  return `${dir}/${entry}`;
}

const docPath = firstMatchingFile("data", /^doc-.*\.json$/);
const doc = readJson(docPath);
const storyStructure = readJson("metadata/story_structure_candidates.json");
const manifest = readJson("metadata/asset_manifest.json");

const imrBlock = doc.body.find((block) => block.type === "imr-webgl");
if (!imrBlock?.value?.slides?.length) {
  throw new Error(`No imr-webgl slides found in ${docPath}`);
}

const sourceUrl = manifest.find((entry) => entry.story_url)?.story_url || storyStructure.story_url;
const slides = imrBlock.value.slides;
const title = "How Pulisic Crafted the U.S. Goal in Its World Cup Opener";
const byline = "By Chloe Desaulles, Alexandre Devaux, Or Fleisher, Malika Khurana, Allison McCann, Mark McKeague, Scott Reinhard and Bedel Saget\nNov. 21, 2022";

const beatTitles = [
  "The U.S. attack ran through Pulisic",
  "Sargent opens the lane",
  "Pulisic carries through midfield",
  "Weah times the diagonal run",
  "The through ball splits Wales",
  "Weah finishes with one touch",
  "The draw changes the path forward",
];

const sections = [
  "Setup",
  "Release",
  "Carry",
  "Run",
  "Pass",
  "Finish",
  "Aftermath",
];

const visualModes = [
  "full-field-context",
  "sargent-layoff",
  "pulisic-carry",
  "weah-run",
  "through-ball",
  "goal-finish",
  "match-context",
];

const routeProgresses = [0.06, 0.19, 0.37, 0.52, 0.72, 0.9, 1];

const highlightNodes = [
  ["player_usa_passer", "OpenSpace"],
  ["player_usa_passer", "ball_texture", "player_wales_4"],
  ["player_usa_passer", "player_wales_3", "player_wales_4", "player_wales_back"],
  ["player_usa_21", "player_wales_top", "player_wales_goalkeeper"],
  ["player_usa_passer", "player_usa_21", "ball_texture", "ArrowBall"],
  ["player_usa_21", "ball_texture", "player_wales_goalkeeper", "LowPolyGoal"],
  ["player_usa_passer", "player_usa_21", "LowPolyGoal"],
];

const showRoutes = [
  ["pulisic"],
  ["pulisic"],
  ["pulisic", "weah"],
  ["pulisic", "weah"],
  ["pulisic", "weah", "pass"],
  ["pulisic", "weah", "pass", "shot"],
  ["pulisic", "weah", "pass", "shot"],
];

const storyPath = [
  { id: "start", label: "Sargent layoff", x: 2.42, y: 0.04, z: 0.18, role: "Josh Sargent keeps the ball alive and draws a Welsh defender out of the center." },
  { id: "lane", label: "Open lane", x: 2.68, y: 0.04, z: 0.12, role: "Pulisic receives with open space in front of him." },
  { id: "carry", label: "Central carry", x: 3.02, y: 0.04, z: 0.24, role: "Pulisic drives through the central channel past multiple Welsh defenders." },
  { id: "release", label: "Release point", x: 3.28, y: 0.04, z: 0.45, role: "Pulisic shapes the pass between the two central defenders." },
  { id: "weah-run", label: "Weah run", x: 3.58, y: 0.04, z: 0.77, role: "Weah's diagonal run arrives behind the last line." },
  { id: "finish", label: "One touch", x: 4.02, y: 0.04, z: 0.58, role: "Weah meets the pass and shoots with the outside of his right foot." },
  { id: "goal", label: "U.S. 1-0", x: 4.46, y: 0.04, z: 0.48, role: "The shot beats Wayne Hennessey and gives the United States a 1-0 lead." },
];

const routes = {
  pulisic: {
    label: "Pulisic carry",
    color: "#ffd23f",
    points: [
      { x: 2.42, y: 0.052, z: 0.18 },
      { x: 2.68, y: 0.052, z: 0.12 },
      { x: 3.02, y: 0.052, z: 0.24 },
      { x: 3.28, y: 0.052, z: 0.45 },
    ],
  },
  weah: {
    label: "Weah diagonal run",
    color: "#64b5ff",
    points: [
      { x: 2.55, y: 0.06, z: -0.35 },
      { x: 2.96, y: 0.06, z: 0.02 },
      { x: 3.42, y: 0.06, z: 0.54 },
      { x: 3.84, y: 0.06, z: 0.76 },
    ],
  },
  pass: {
    label: "Through ball",
    color: "#ffffff",
    points: [
      { x: 3.28, y: 0.075, z: 0.45 },
      { x: 3.52, y: 0.08, z: 0.59 },
      { x: 3.84, y: 0.075, z: 0.76 },
    ],
  },
  shot: {
    label: "One-touch finish",
    color: "#ff5c5c",
    points: [
      { x: 3.84, y: 0.085, z: 0.76 },
      { x: 4.1, y: 0.075, z: 0.58 },
      { x: 4.46, y: 0.07, z: 0.48 },
    ],
  },
};

const labels = [
  { text: "Pulisic", nodeName: "player_usa_passer", color: "#ffd23f", offset: { x: -0.12, y: 0.42, z: -0.1 } },
  { text: "Weah", nodeName: "player_usa_21", color: "#64b5ff", offset: { x: 0.08, y: 0.42, z: 0.08 } },
  { text: "Open Space", nodeName: "OpenSpace", color: "#ffd23f", offset: { x: 0, y: 0.28, z: -0.1 } },
  { text: "Goal", nodeName: "LowPolyGoal", color: "#f8f1e7", offset: { x: 0, y: 0.55, z: 0 } },
];

const beats = slides.map((slide, index) => ({
  id: `beat-${String(index + 1).padStart(2, "0")}-${slide.id.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`,
  sourceKind: "imr-webgl-slide",
  sourceId: slide.id,
  sourceProgress: Number(slide.percentage),
  section: sections[index] || "Story",
  title: beatTitles[index] || `Beat ${index + 1}`,
  verbatimText: slide.text,
  routeProgress: routeProgresses[index] ?? 1,
  visualMode: visualModes[index] || "guided-replay",
  highlightNodes: highlightNodes[index] || [],
  showRoutes: showRoutes[index] || Object.keys(routes),
  readerAction: "Stay in place and advance through the guided replay as the highlighted route and player labels explain the goal.",
  transition: index < slides.length - 1 ? "route-advance" : "hold-context",
  dataFacts: [
    `Source slide: ${slide.id} at scroll percentage ${slide.percentage}.`,
    "The captured World Cup GLB provides the static player, ball, field and goal reconstruction; route lines restage the movement for WebXR clarity.",
    "The adaptation preserves the original slide narration verbatim and adds only spatial labels and beat titles.",
    highlightNodes[index]?.length
      ? `Highlighted GLB nodes: ${highlightNodes[index].join(", ")}.`
      : "This beat uses the full reconstructed field as context.",
  ],
}));

const instance = {
  id: `${storySlug}-webxr`,
  title,
  byline,
  sourceUrl,
  sourceTitle: storyStructure.title || title,
  assetRoot: `/${storySlug}/captures/active`,
  colors: {
    field: "#286344",
    line: "#f6f2e9",
    usaBlue: "#244c9a",
    usaWhite: "#f4f6f8",
    walesRed: "#c91f37",
    route: "#ffd23f",
    pass: "#ffffff",
    weah: "#64b5ff",
    shot: "#ff5c5c",
    neutral: "#f8f1e7",
  },
  assets: {
    mainModel: "models/world-cup-main-scene-v1-24d29cd21d82.glb",
    annotationModel: "models/FieldAnnotations_USA_Wales2-ffaa28078101.glb",
    heroImage: "textures/wales-usmnt-world-cup-goal-pulisic-promo-videoSixteenByNine3000-749cf282e282.jpg",
    socialImage: "textures/wales-usmnt-world-cup-goal-pulisic-promo-facebookJumbo-de6b2e3edc3f.jpg",
  },
  assetRoles: [
    "world-cup-main-scene GLB: primary WebXR reconstruction of the goal moment, including U.S. players, Wales defenders, the ball and goalkeeper.",
    "FieldAnnotations_USA_Wales2 GLB: field lines, goal, open-space patch and arrow annotations retained from the source visual system.",
    "player_usa_passer: staged as Christian Pulisic, the carrier and passer who creates the goal.",
    "player_usa_21: staged as Tim Weah, the diagonal runner and one-touch scorer.",
    "ball_texture and ArrowBall: used to anchor the through ball and finish.",
    "Frame textures: retained captured sequence frames for provenance and visual reference.",
    "Doc and story-structure metadata: source of the seven ordered scroll beats and exact source text.",
  ],
  modelNodes: [
    "player_usa_passer",
    "player_usa_21",
    "ball_texture",
    "player_wales_3",
    "player_wales_4",
    "player_wales_5",
    "player_wales_back",
    "player_wales_bottom",
    "player_wales_goalkeeper",
    "player_wales_top",
    "OpenSpace",
    "LowPolyGoal",
    "ArrowPlayer",
    "ArrowBall",
    "FieldLines_Merged",
  ],
  keyPlayers: {
    pulisic: {
      label: "Pulisic",
      nodeName: "player_usa_passer",
      role: "Christian Pulisic carries through the central lane and threads the final pass.",
    },
    weah: {
      label: "Weah",
      nodeName: "player_usa_21",
      role: "Tim Weah times the diagonal run and scores with one touch.",
    },
    ball: {
      label: "Ball",
      nodeName: "ball_texture",
      role: "The ball anchors the layoff, through pass and one-touch shot.",
    },
    goalkeeper: {
      label: "Hennessey",
      nodeName: "player_wales_goalkeeper",
      role: "Wayne Hennessey is the outstretched Wales goalkeeper beaten by the finish.",
    },
  },
  storyPath,
  routes,
  labels,
  markers: imrBlock.value.markers || [],
  beats,
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(instance, null, 2)}\n`);
console.log(`Wrote ${path.relative(repoRoot, outputPath)} with ${beats.length} beats`);
