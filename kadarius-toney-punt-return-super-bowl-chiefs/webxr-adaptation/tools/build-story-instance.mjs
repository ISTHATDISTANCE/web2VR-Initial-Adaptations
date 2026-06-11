import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const storySlug = "kadarius-toney-punt-return-super-bowl-chiefs";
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
const manifest = readJson("metadata/asset_manifest.json");
const storyStructure = readJson("metadata/story_structure_candidates.json");

const imrBlock = doc.body.find((block) => block.type === "imr-webgl");
if (!imrBlock?.value?.slides?.length) {
  throw new Error(`No imr-webgl slides found in ${docPath}`);
}

const sourceUrl = manifest.find((entry) => entry.story_url)?.story_url || storyStructure.story_url;
const slides = imrBlock.value.slides;
const title = "See How Kansas City Secured Its Comeback With a 65-Yard Punt Return";
const byline = "By Weiyi Cai, Or Fleisher, Malika Khurana, Mark McKeague, Yuliya Parshina-Kottas, Pablo Robles, Bedel Saget and Jenny Vrentas\nFeb. 13, 2023";

const beatTitles = [
  "The comeback hinged on special teams",
  "Toney waits for the second Eagles punt",
  "A low punt reaches the Kansas City 30",
  "Toney looks cornered",
  "The reverse begins",
  "A wall of blockers appears",
  "The run turns horizontal",
  "A block clears midfield",
  "The domino block",
  "The longest Super Bowl punt return",
  "Mahomes inherits goal-to-go",
  "Moore lines up outside",
  "Man coverage follows the first move",
  "The hairpin route breaks free",
  "The late field goal finishes it",
  "A midseason pickup and a rookie meet the moment",
];

const sections = [
  "Setup",
  "Punt Return",
  "Punt Return",
  "Punt Return",
  "Punt Return",
  "Punt Return",
  "Punt Return",
  "Punt Return",
  "Punt Return",
  "Record Return",
  "Red Zone",
  "Red Zone",
  "Red Zone",
  "Touchdown",
  "Finish",
  "Aftermath",
];

const progresses = [0.02, 0.08, 0.14, 0.22, 0.3, 0.38, 0.48, 0.6, 0.7, 0.82, 0.86, 0.9, 0.94, 0.98, 1, 1];
const visualModes = [
  "overview",
  "punt-setup",
  "low-ball",
  "pressure",
  "reverse",
  "blocker-wall",
  "sprint",
  "midfield-block",
  "domino",
  "record-return",
  "red-zone",
  "red-zone",
  "coverage",
  "touchdown",
  "finish",
  "aftermath",
];

const highlightNodes = [
  ["player_19", "ball"],
  ["player_19", "ball"],
  ["player_19", "ball"],
  ["player_19", "player_3", "ball"],
  ["player_19", "player_3"],
  ["player_19", "player_89", "player_32"],
  ["player_19"],
  ["player_19", "player_89"],
  ["player_19", "player_57", "player_32"],
  ["player_19", "ball"],
  ["player_19"],
  ["player_89", "player_32"],
  ["player_89", "player_32"],
  ["player_89", "player_32"],
  ["player_19", "player_89", "player_32"],
  ["player_19", "player_89", "player_32", "ball"],
];

const route = [
  { id: "catch", label: "KC 30", x: 23.3, y: 0.22, z: 23.6, role: "Toney fields the low punt near Kansas City's 30-yard line." },
  { id: "cornered", label: "Traffic", x: 21.3, y: 0.22, z: 25.4, role: "Eagles coverage closes in, including Pascal near the first cut." },
  { id: "reverse", label: "Reverse", x: 24.5, y: 0.22, z: 31.2, role: "Toney changes direction toward open field on his right." },
  { id: "wall", label: "Wall", x: 32.5, y: 0.22, z: 33.4, role: "Kansas City blockers form the lane." },
  { id: "numbers", label: "Right numbers", x: 40.5, y: 0.22, z: 34.6, role: "The return stretches horizontally before turning upfield." },
  { id: "midfield", label: "50", x: 47.5, y: 0.22, z: 33.6, role: "The punter is blocked near midfield in the story sequence." },
  { id: "domino", label: "Domino", x: 52.8, y: 0.22, z: 31.2, role: "A second block produces a chain reaction among Eagles players." },
  { id: "phi5", label: "PHI 5", x: 57.5, y: 0.22, z: 27.5, role: "The record return ends when Toney is pushed out at Philadelphia's 5-yard line." },
];

const redZoneRoute = [
  { x: 45.5, y: 0.35, z: 14.0 },
  { x: 42.5, y: 0.35, z: 20.8 },
  { x: 47.0, y: 0.35, z: 24.8 },
  { x: 54.5, y: 0.35, z: 21.5 },
];

const beats = slides.map((slide, index) => ({
  id: `beat-${String(index + 1).padStart(2, "0")}-${slide.id.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`,
  sourceKind: "imr-webgl-slide",
  sourceId: slide.id,
  sourceProgress: Number(slide.percentage),
  section: sections[index] || "Story",
  title: beatTitles[index] || `Beat ${index + 1}`,
  verbatimText: slide.text,
  routeProgress: progresses[index] ?? 1,
  visualMode: visualModes[index] || "overview",
  highlightNodes: highlightNodes[index] || [],
  readerAction: index < 10
    ? "Follow the gold return path across the reconstructed field without moving your viewpoint."
    : "Keep the field in view while the inset red-zone route explains the scoring sequence that followed.",
  transition: index < 10 ? "route-advance" : "red-zone-advance",
  dataFacts: [
    `Source slide: ${slide.id} at scroll percentage ${slide.percentage}.`,
    index < 10
      ? "The captured GLB preserves the field, player and ball positions for the Toney/Pascal moment; the gold line restages the full return path for VR clarity."
      : "The source article moves from the punt return to Kansas City's red-zone touchdown and final field goal; the inset route keeps that causal sequence visible.",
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
    chiefsRed: "#d94332",
    chiefsGold: "#f4c542",
    field: "#326a43",
    eaglesSilver: "#d8d8d2",
    route: "#f4c542",
    redZone: "#6bb6ff",
    neutral: "#f8f1e7",
  },
  assets: {
    momentModel: "models/3d_moment_superbowl_2023-0014-098857832e4c.glb",
    heroImage: "textures/kadarius-toney-punt-return-super-bowl-chiefs-promo-videoSixteenByNine3000-a7a9e520c68c.jpg",
    socialImage: "textures/kadarius-toney-punt-return-super-bowl-chiefs-promo-facebookJumbo-9b1e885ee827.jpg",
  },
  assetRoles: [
    "3D Super Bowl moment GLB: primary WebXR field reconstruction, including field, player and ball nodes.",
    "GLB player_19 and ball: staged as Toney and the carried football based on the source marker and object positions.",
    "GLB player_3: staged as Pascal, matching the source Pascal marker near Toney's first reversal.",
    "Promo and sequence textures: retained captured assets for provenance and supporting visual reference.",
    "Doc and story-structure metadata: source of the 16 ordered scroll beats and their original text.",
  ],
  modelNodes: [
    "field_lines",
    "field_plane",
    "player_89",
    "player_32",
    "player_57",
    "player_3",
    "player_19",
    "ball",
  ],
  keyPlayers: {
    toney: {
      label: "Toney",
      nodeName: "player_19",
      role: "Receiver Kadarius Toney fields the punt and returns it 65 yards.",
    },
    pascal: {
      label: "Pascal",
      nodeName: "player_3",
      role: "Zach Pascal dives during Toney's change of direction.",
    },
    ball: {
      label: "Ball",
      nodeName: "ball",
      role: "The football anchors the low-punt pickup and return path.",
    },
  },
  route,
  redZoneRoute,
  beats,
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(instance, null, 2)}\n`);
console.log(`Wrote ${path.relative(repoRoot, outputPath)} with ${beats.length} beats`);
