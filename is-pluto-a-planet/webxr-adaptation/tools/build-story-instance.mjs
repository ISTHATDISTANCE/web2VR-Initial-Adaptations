import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const storySlug = "is-pluto-a-planet";
const sourceRoot = path.join(repoRoot, storySlug, "captures", "active");
const outputPath = path.join(repoRoot, storySlug, "webxr-adaptation", "data", "story-instance.json");

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(sourceRoot, relPath), "utf8"));
}

function readText(relPath) {
  return fs.readFileSync(path.join(sourceRoot, relPath), "utf8");
}

function normalizeText(text) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .trim();
}

function stripMarkdownHeading(text) {
  return normalizeText(text).replace(/^#+\s*/, "");
}

function extractStoryGraph(html) {
  const marker = "e.exports=JSON.parse('{\"entitiesById\"";
  const start = html.indexOf(marker);
  if (start === -1) throw new Error("Could not find NYT story entity graph in page HTML.");

  const quoteStart = html.indexOf("'", start);
  let quoteEnd = quoteStart + 1;
  let escaped = false;
  for (; quoteEnd < html.length; quoteEnd += 1) {
    const char = html[quoteEnd];
    if (escaped) {
      escaped = false;
    } else if (char === "\\") {
      escaped = true;
    } else if (char === "'") {
      break;
    }
  }

  if (quoteEnd >= html.length) throw new Error("Unterminated story graph string in page HTML.");
  const jsonText = vm.runInNewContext(html.slice(quoteStart, quoteEnd + 1));
  return JSON.parse(jsonText).entitiesById;
}

function collectText(graph, id, depth = 0, seen = new Set()) {
  if (!id || seen.has(id) || depth > 7) return [];
  seen.add(id);
  const entity = graph[id];
  if (!entity) return [];
  const own = entity.type === "text" && entity.data?.content ? [{ id, text: normalizeText(entity.data.content) }] : [];
  return (entity.entities || []).reduce((items, childId) => (
    items.concat(collectText(graph, childId, depth + 1, seen))
  ), own);
}

function firstText(graph, id) {
  return collectText(graph, id)[0]?.text || "";
}

function localAssetPath(entry) {
  const file = path.basename(entry.local_path || entry.final_url || entry.asset_url);
  if (entry.asset_type === "model") return `models/${file}`;
  if (entry.asset_type === "texture") return `textures/${file}`;
  if (entry.asset_type === "data") return `data/${file}`;
  return file;
}

function findManifestAsset(manifest, needle, type) {
  const asset = manifest.find((entry) => (
    entry.asset_type === type
    && [entry.asset_url, entry.final_url, entry.local_path].some((value) => String(value || "").includes(needle))
  ));
  if (!asset) throw new Error(`Missing ${type} asset matching ${needle}`);
  return localAssetPath(asset);
}

function questionFromEntity(graph, statsById, questionId) {
  const question = graph[questionId];
  if (!question || question.type !== "multiple_choice_question") {
    throw new Error(`Missing multiple_choice_question ${questionId}`);
  }

  const prompt = question.entities
    .map((id) => graph[id])
    .find((entity) => entity?.type === "text")?.data?.content;

  const answers = question.entities
    .map((id) => graph[id])
    .filter((entity) => entity?.type === "poll_answer")
    .map((answer, index) => {
      const text = firstText(graph, answer.id);
      const stats = statsById[answer.id] || {};
      return {
        id: answer.id,
        sourceValue: answer.data?.value || `answer-${index + 1}`,
        label: normalizeText(text),
        count: Number(stats.completeCount || 0),
      };
    });

  const total = answers.reduce((sum, answer) => sum + answer.count, 0);
  return {
    id: question.id,
    prompt: normalizeText(prompt),
    answers: answers.map((answer) => ({
      ...answer,
      percent: total ? Number(((answer.count / total) * 100).toFixed(1)) : 0,
    })),
    total,
  };
}

function conclusionSummary(graph, id) {
  const text = collectText(graph, id).map((item) => item.text).join("\n\n");
  const [heading = "", ...rest] = text.split(/\n\n+/);
  return {
    id,
    match: graph[id]?.data || {},
    title: stripMarkdownHeading(heading),
    summary: normalizeText(rest.join("\n\n")).split(/\n\n+/)[0] || stripMarkdownHeading(heading),
  };
}

const html = readText("html/page.html");
const graph = extractStoryGraph(html);
const storyStructure = readJson("metadata/story_structure_candidates.json");
const manifest = readJson("metadata/asset_manifest.json");
const stats = readJson("data/stats-1a70d2430c55.json");
const statsById = Object.fromEntries(stats.results.map((entry) => [entry._id, entry.value]));

const questions = {
  pluto: questionFromEntity(graph, statsById, "multiple_choice_question-1642170103218"),
  eris: questionFromEntity(graph, statsById, "multiple_choice_question-1634060768177"),
  ceres: questionFromEntity(graph, statsById, "multiple_choice_question-1634928681596"),
  moon: questionFromEntity(graph, statsById, "multiple_choice_question-1634928732202"),
  final: questionFromEntity(graph, statsById, "multiple_choice_question-1641835000138"),
};

const sourceModels = {
  pluto: findManifestAsset(manifest, "simple_pluto_alone", "model"),
  eris: findManifestAsset(manifest, "simple_eris_alone", "model"),
  ceres: findManifestAsset(manifest, "simple_ceres_alone", "model"),
  moon: findManifestAsset(manifest, "simple_moon_alone", "model"),
  vesta: findManifestAsset(manifest, "simple_vesta_alone", "model"),
};

const bodies = [
  {
    id: "pluto",
    label: "Pluto",
    model: sourceModels.pluto,
    sourceCanvasId: "three_canvas-1637601485764",
    role: "Former ninth planet and the source story's emotional entry point.",
    realScaleLabel: "About one-fifth Earth's radius",
    category: "Kuiper belt dwarf",
    color: "#d98055",
    accent: "#f5d3bd",
    defaultPosition: { x: -1.15, y: 1.18, z: -2.92 },
    defaultDiameter: 0.72,
  },
  {
    id: "eris",
    label: "Eris",
    model: sourceModels.eris,
    sourceCanvasId: "three_canvas-1637601605681",
    role: "Pluto-like Kuiper belt world whose discovery forced astronomers to define planet more formally.",
    realScaleLabel: "Nearly Pluto-sized and more massive",
    category: "Kuiper belt dwarf",
    color: "#bfc7cc",
    accent: "#edf5f8",
    defaultPosition: { x: -0.3, y: 1.1, z: -3.08 },
    defaultDiameter: 0.7,
  },
  {
    id: "ceres",
    label: "Ceres",
    model: sourceModels.ceres,
    sourceCanvasId: "three_canvas-1637601689295",
    role: "Former planet and largest asteroid, used to show that planetary categories have changed before.",
    realScaleLabel: "About one-thirteenth Earth's radius",
    category: "Dwarf / asteroid belt",
    color: "#9c9488",
    accent: "#e5ded4",
    defaultPosition: { x: 0.48, y: 0.98, z: -3.0 },
    defaultDiameter: 0.46,
  },
  {
    id: "moon",
    label: "Moon",
    model: sourceModels.moon,
    sourceCanvasId: "three_canvas-1637601743612",
    role: "The orbit-definition test: a round world larger than Pluto that orbits Earth instead of the sun.",
    realScaleLabel: "Bigger than Pluto",
    category: "Natural satellite",
    color: "#c9c9bf",
    accent: "#ffffff",
    defaultPosition: { x: 1.13, y: 1.05, z: -3.15 },
    defaultDiameter: 0.58,
  },
  {
    id: "vesta",
    label: "Vesta",
    model: sourceModels.vesta,
    sourceCanvasId: "derived-from-counterargument",
    role: "Lumpy boundary case for the roundness argument.",
    realScaleLabel: "Roundish but lumpy",
    category: "Asteroid",
    color: "#8b8f87",
    accent: "#d9ddd2",
    defaultPosition: { x: 1.62, y: 0.84, z: -3.02 },
    defaultDiameter: 0.3,
  },
];

const outcomeIds = [
  "conclusion-1634926665597",
  "conclusion-1634915249321",
  "conclusion-1639771514342",
  "conclusion-1634926664533",
  "conclusion-1639167790754",
  "conclusion-1634926680436",
];

const beatDefinitions = [
  {
    id: "beat-01-pluto",
    sourceStepId: "step-1634843600030",
    section: "Opening Poll",
    title: "Pluto Starts as a Feeling",
    narration: normalizeText(graph["text-1637076079791"].data.content),
    questionKey: "pluto",
    focusBodies: ["pluto"],
    mode: "single-focus",
    readerAction: "Advance after reading the Pluto poll and looking at the centered model.",
    transition: "Pluto enlarges at center while the other bodies remain dim reference points.",
    dataFacts: [
      "Source step name: pluto.",
      "The source introduces Pluto as a linguistic and scientific debate, then asks whether Pluto should be considered a planet.",
      "The poll data in the capture records a majority of readers answering yes.",
    ],
  },
  {
    id: "beat-02-eris",
    sourceStepId: "step-1634843610900",
    section: "Comparison",
    title: "Eris Makes Sentiment Harder",
    narration: stripMarkdownHeading(graph["text-1639771227313"].data.content),
    questionKey: "eris",
    focusBodies: ["pluto", "eris"],
    mode: "paired-comparison",
    readerAction: "Compare Pluto and Eris side by side before advancing.",
    transition: "Eris slides beside Pluto at nearly the same scale.",
    dataFacts: [
      "Source step name: eris.",
      "The source says Eris is almost the same size as Pluto and was the domino that led to Pluto's new category.",
      "The adaptation keeps the source Eris question as the beat's central text.",
    ],
  },
  {
    id: "beat-03-ceres",
    sourceStepId: "step-1634928681593",
    section: "History",
    title: "Ceres Shows Categories Can Change",
    narration: "Ceres, like Pluto, is a former planet. The question shifts from one favorite object to a history of names, lists and minimum thresholds.",
    questionKey: "ceres",
    focusBodies: ["ceres", "vesta"],
    mode: "former-planets",
    readerAction: "Look from Ceres to Vesta to see the size and roundness boundary become less clean.",
    transition: "Ceres moves forward and Vesta appears as a smaller lumpy boundary case.",
    dataFacts: [
      "Source step name: ceres.",
      "The source uses Ceres to explain that planet lists changed after asteroids were discovered.",
      "Vesta is included because the captured source assets include a Vesta GLB and the counterargument discusses lumpy roundness.",
    ],
  },
  {
    id: "beat-04-moon",
    sourceStepId: "step-1634928732199",
    section: "Boundary Test",
    title: "The Moon Tests the Orbit Rule",
    narration: "The Moon is round and larger than Pluto, but it orbits Earth. This makes the definition depend on what a body does, not just what it is.",
    questionKey: "moon",
    focusBodies: ["moon", "pluto"],
    mode: "orbit-test",
    readerAction: "Use the orbit ring to compare a direct solar planet definition with a geophysical one.",
    transition: "The Moon gets an orbit ring while Pluto remains visible for scale comparison.",
    dataFacts: [
      "Source step name: moon.",
      "The source question asks whether Earth's moon should also be called a planet.",
      "This beat maps the source's dynamical-versus-geophysical distinction into a visible orbit cue.",
    ],
  },
  {
    id: "beat-05-outcomes",
    sourceStepId: "step-1634915222437",
    section: "Answer Type",
    title: "Your Answers Pick a Taxonomy",
    narration: "Based on the four source questions, the story maps readers into competing definitions: traditional eight, Pluto sentimentalist, a ten-planet compromise, Team Round or a fallback mixed view.",
    focusBodies: ["pluto", "eris", "ceres", "moon", "vesta"],
    mode: "lineup",
    readerAction: "Read the outcome summaries in the data drawer or continue to the definition dispute.",
    transition: "All bodies align on a shared comparison rail.",
    dataFacts: [
      "Source step name: your-planet-type.",
      "The original story uses conditional conclusions; this adaptation summarizes all major outcome categories instead of requiring VR branching.",
    ],
  },
  {
    id: "beat-06-definition-dispute",
    sourceStepId: "step-1639685561687",
    section: "Definition",
    title: "What Makes a Planet a Planet?",
    narration: stripMarkdownHeading(graph["text-1639611976599"].data.content).split("\n\n").slice(0, 5).join("\n\n"),
    focusBodies: ["pluto", "eris", "ceres", "moon", "vesta"],
    mode: "definition-rails",
    readerAction: "Compare the two rails: orbit dominance and round-world geology.",
    transition: "Bodies sort between two labeled rails without moving the reader.",
    dataFacts: [
      "Source step name: Counterarguments.",
      "The source frames the dispute as what a planet is versus what it does.",
      "This beat intentionally avoids a single answer because the source argues the disagreement is scientifically meaningful.",
    ],
  },
  {
    id: "beat-07-final",
    sourceStepId: "step-1641834474359",
    section: "Final Poll",
    title: "The Definition Is Still Open",
    narration: stripMarkdownHeading(graph["text-1641834474360"].data.content),
    questionKey: "final",
    focusBodies: ["pluto", "eris", "ceres", "moon", "vesta"],
    mode: "final-poll",
    readerAction: "Use the final poll choices as a summary of the competing definitions.",
    transition: "The bodies return to a stable arc and the final answer bars appear.",
    dataFacts: [
      "Source step name: Final-Opinion.",
      "The final source response says there is no consensus and that changing science may explain the disagreement.",
      "The prototype closes on ambiguity rather than a forced answer.",
    ],
  },
];

const beats = beatDefinitions.map((beat, index) => ({
  ...beat,
  index,
  question: beat.questionKey ? questions[beat.questionKey] : null,
  sourceKind: "nyt-adventure-quiz-step",
  sourceTextIds: (graph[beat.sourceStepId]?.entities || []).filter((id) => graph[id]?.type === "text"),
}));

const instance = {
  id: `${storySlug}-webxr`,
  storySlug,
  title: "Is Pluto a Planet? What's a Planet, Anyway?",
  sourceTitle: storyStructure.title,
  byline: "By Kenneth Chang",
  sourceUrl: storyStructure.story_url,
  captureTimestamp: storyStructure.timestamp,
  assetRoot: `/${storySlug}/captures/active`,
  colors: {
    background: "#090b12",
    ink: "#f7f4ec",
    muted: "#aeb8c7",
    railDynamical: "#74c7ff",
    railGeophysical: "#ffd166",
    accent: "#f28055",
    panel: "#111725",
  },
  assets: {
    heroImage: findManifestAsset(manifest, "17pluto-color-videoSixteenByNineJumbo1600", "texture"),
    socialImage: findManifestAsset(manifest, "17pluto-color-facebookJumbo", "texture"),
    statsData: findManifestAsset(manifest, "stats", "data"),
  },
  bodies,
  questions,
  outcomeSummaries: outcomeIds.map((id) => conclusionSummary(graph, id)),
  counterargumentSummaries: [
    conclusionSummary(graph, "conclusion-1639417313104"),
    conclusionSummary(graph, "conclusion-1639581425577"),
    conclusionSummary(graph, "conclusion-1639609248881"),
  ],
  assetRoles: [
    "Pluto GLB: centered emotional and scientific entry point for the first poll.",
    "Eris GLB: Pluto-like comparison body that forces consistency in any definition.",
    "Ceres GLB: former planet and asteroid belt example used to explain historical category changes.",
    "Moon GLB: round body larger than Pluto that tests whether direct solar orbit is required.",
    "Vesta GLB: lumpy asteroid boundary case for the roundness criterion.",
    "Pluto texture PNGs: retained as source provenance and non-WebXR backdrop material.",
    "Stats JSON: poll counts displayed as source reader-result bars.",
  ],
  implementationNotes: [
    "The runtime normalizes GLB bounds before scaling because the source models use different internal unit ranges.",
    "The app preserves source prompts, answer labels, source IDs and poll counts; it condenses long article branches into representative guided beats.",
    "Desktop HUD controls mirror the repo's existing WebXR adaptation controls; controller select advances beats in VR.",
  ],
  beats,
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(instance, null, 2)}\n`);
console.log(`Wrote ${path.relative(repoRoot, outputPath)} with ${beats.length} beats.`);
