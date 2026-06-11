import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const storySlug = "thai-cave-rescue-ar-ul";
const sourceRel = `${storySlug}/captures/active`;
const sourceRoot = path.join(repoRoot, sourceRel);
const outputPath = path.join(repoRoot, `${storySlug}/webxr-adaptation/data/story-instance.json`);

const colors = {
  limestone: "#d1c5a8",
  water: "#5ab0c8",
  moss: "#8ea66f",
  mud: "#8b684f",
  caution: "#e6a443",
  darkness: "#12181a",
  sky: "#5ab0c8",
  flame: "#e6a443",
  ember: "#8b684f",
  pine: "#8ea66f",
  neutral: "#f3ead9",
};

const assets = {
  cutawayModel: "models/cutaways_simple_v10-ef458fdfbffd.glb",
  diverModel: "models/diver_4-07a7fc171d85.glb",
  heroImage: "textures/thailand-cave-augmented-reality-ar-videoSixteenByNineJumbo1600-72d67bc398b5.jpg",
  coverImage: "textures/ar-cover-519338ce9117.jpg",
  desktopCover: "textures/desktop-cover-0f9e6cb01f01.jpg",
  mountainImage: "textures/mountain-540-3a8d0f07ea7a.png",
  routeMap: "textures/map19-fa994e2f1512.png",
  narrowMap: "textures/map111-1d3c810484a6.png",
  junctionMap: "textures/map201-50c7b54ca938.png",
  smallestMap: "textures/map281-3627d59ddce8.png",
  cavernMap: "textures/map311-6e378b42daa5.png",
};

const models = {
  cutaway: {
    key: "cutaway",
    label: "Tham Luang cutaway",
    path: assets.cutawayModel,
    targetHeight: 1.14,
    stageOffset: { x: 0, y: 0, z: 0 },
    color: colors.limestone,
    role: "Captured cave cutaway GLB used to keep the route, chambers and choke points visible during guided narration.",
  },
  diver: {
    key: "diver",
    label: "Rescuer scale model",
    path: assets.diverModel,
    targetHeight: 0.42,
    stageOffset: { x: 0, y: 0.04, z: 0.2 },
    color: colors.water,
    role: "Captured diver/scale GLB used for human-scale beats about current, zero visibility and narrow openings.",
  },
};

const photoSets = {
  opening: {
    key: "opening",
    beforeLabel: "Story cover",
    afterLabel: "AR cover",
    before: assets.heroImage,
    after: assets.coverImage,
    beforeAspect: 1600 / 900,
    afterAspect: 1,
    caption: "Captured source imagery introduces the Tham Luang rescue and the article's AR premise.",
    credit: "Pongmanat Tasiri/EPA-EFE/Shutterstock and captured NYT assets",
  },
  caveMap: {
    key: "caveMap",
    beforeLabel: "Route map",
    afterLabel: "Cave profile",
    before: assets.routeMap,
    after: assets.mountainImage,
    beforeAspect: 1121 / 974,
    afterAspect: 1080 / 866,
    caption: "The source maps locate the entrance, chambers and long underground route to the boys.",
    credit: "Association Pyreneenne de Speleologie, Shepton Mallet Caving Club, Esri Thailand; via captured assets",
  },
  narrowPoint: {
    key: "narrowPoint",
    beforeLabel: "Narrowing",
    afterLabel: "Full route",
    before: assets.narrowMap,
    after: assets.routeMap,
    beforeAspect: 1120 / 973,
    afterAspect: 1121 / 974,
    caption: "A source map callout marks the first point where the cave begins to narrow.",
    credit: "Captured NYT map assets",
  },
  tJunction: {
    key: "tJunction",
    beforeLabel: "T junction",
    afterLabel: "Cave profile",
    before: assets.junctionMap,
    after: assets.mountainImage,
    beforeAspect: 1120 / 973,
    afterAspect: 1080 / 866,
    caption: "The junction beat preserves the source callout where divers found the tunnel to the team.",
    credit: "Captured NYT map assets",
  },
  smallestOpening: {
    key: "smallestOpening",
    beforeLabel: "Smallest opening",
    afterLabel: "Cutaway cover",
    before: assets.smallestMap,
    after: assets.desktopCover,
    beforeAspect: 1120 / 973,
    afterAspect: 1200 / 824,
    caption: "The smallest opening is staged as a scale problem rather than a forced crawl in VR.",
    credit: "Captured NYT map and cover assets",
  },
  cavern: {
    key: "cavern",
    beforeLabel: "Found",
    afterLabel: "AR cover",
    before: assets.cavernMap,
    after: assets.coverImage,
    beforeAspect: 1120 / 973,
    afterAspect: 1,
    caption: "The final source callout marks the cavern where the boys were found.",
    credit: "Captured NYT map assets",
  },
};

const routeStops = [
  {
    id: "entrance",
    label: "Entrance",
    role: "The rescue path begins at the Tham Luang cave entrance.",
    color: colors.moss,
    position: { x: -1.34, z: 0.2 },
  },
  {
    id: "narrow",
    label: "Narrowing",
    role: "The cave first begins to narrow, turning the route into a body-scale obstacle.",
    color: colors.caution,
    position: { x: -0.84, z: -0.08 },
  },
  {
    id: "chambers",
    label: "Chambers 2-3",
    role: "Rescuers climbed, stooped and crawled between the early chambers.",
    color: colors.limestone,
    position: { x: -0.3, z: 0.16 },
  },
  {
    id: "water",
    label: "Floodwater",
    role: "Submerged stretches introduced current, cold, zero visibility and mask-ripping force.",
    color: colors.water,
    position: { x: 0.22, z: -0.18 },
  },
  {
    id: "junction",
    label: "T junction",
    role: "Divers found the tunnel that led toward the Wild Boars team.",
    color: colors.mud,
    position: { x: 0.72, z: 0.1 },
  },
  {
    id: "atrium",
    label: "Atrium",
    role: "The boys and their coach waited on a rocky reach above the water.",
    color: colors.sky,
    position: { x: 1.26, z: -0.12 },
  },
];

const html = fs.readFileSync(path.join(sourceRoot, "html/page.html"), "utf8");
const bodyParagraphs = [...html.matchAll(/<p class="g-body">([\s\S]*?)<\/p>/g)]
  .map((match) => htmlText(match[1]))
  .filter(Boolean);
const storyParagraphs = bodyParagraphs
  .filter((text) => !/^(Written by|Produced by|Executive Producers:|Photograph by|Map sources:)/.test(text))
  .slice(0, 15);
const credits = bodyParagraphs.filter((text) =>
  /^(Written by|Produced by|Executive Producers:|Photograph by|Map sources:)/.test(text),
);
const titleText = extractTitle() || metaContent("og:title")?.replace(/ \(Published 2018\)$/, "") || "Step Inside the Thai Cave in Augmented Reality";
const lead = metaContent("lp") || metaContent("description");
const byline = metaContent("byl") || "By The New York Times";
const publishedAt = metaContent("article:published_time", "property");
const sourceUrl = "https://www.nytimes.com/interactive/2018/07/21/world/asia/thai-cave-rescue-ar-ul.html";
const introSummary = htmlText((html.match(/<p class="interactive-leadin summary">([\s\S]*?)<\/p>/) || [])[1] || "");

const slideTexts = unique(
  [...html.matchAll(/<div class="g-slide-text-annotation">([\s\S]*?)<\/div>/g)]
    .map((match) => htmlText(match[1]))
    .filter(Boolean),
).slice(0, 7);

const webglAnnotations = [
  {
    sourceId: "g-webgl-slide-0",
    modelKey: "cutaway",
    mapPath: assets.narrowMap,
    text: slideTexts[0],
    role: "Source callout marking the first point where the cave begins to narrow.",
  },
  {
    sourceId: "g-webgl-slide-1",
    modelKey: "diver",
    mapPath: null,
    text: slideTexts[1],
    role: "Source underwater-current and zero-visibility narration.",
  },
  {
    sourceId: "g-webgl-slide-2",
    modelKey: "cutaway",
    mapPath: assets.junctionMap,
    text: slideTexts[2],
    role: "Source callout for the T junction where the tunnel to the team was found.",
  },
  {
    sourceId: "g-webgl-slide-3",
    modelKey: "diver",
    mapPath: null,
    text: slideTexts[3],
    role: "Source narration about feeling along rock faces, tying guidelines and wriggling through crevices.",
  },
  {
    sourceId: "g-webgl-slide-4",
    modelKey: "diver",
    mapPath: assets.smallestMap,
    text: slideTexts[4],
    role: "Source callout for the smallest opening in the cave.",
  },
  {
    sourceId: "g-webgl-slide-5",
    modelKey: "cutaway",
    mapPath: null,
    text: slideTexts[5],
    role: "Source deepest-reaches narration that identifies the 350-meter underwater section and rocky atrium.",
  },
  {
    sourceId: "g-webgl-slide-6",
    modelKey: "cutaway",
    mapPath: assets.cavernMap,
    text: slideTexts[6],
    role: "Source callout for the cavern where the boys were found.",
  },
];

const beats = [
  {
    id: "beat-00-opening",
    sourceKind: "headline-lead-summary",
    sourceId: "story-header",
    section: "Opening",
    title: "Inside Tham Luang",
    verbatimText: [titleText, byline, lead, introSummary].filter(Boolean).join("\n\n"),
    photoSetKey: "opening",
    modelKey: "cutaway",
    modelYaw: 180,
    routeProgress: 0,
    focus: { kind: "route", routeStop: "entrance", color: colors.moss },
    visualFocus: "The viewer faces the cutaway model, cover imagery and the route's cave entrance marker.",
    readerAction: "Begin from a fixed, comfortable viewpoint before moving into the route.",
    transition: "fade-in",
    sourceTextPreservation: "The headline, byline, metadata lead and captured interactive summary are preserved.",
    dataFacts: [
      "The source story was published on July 21, 2018.",
      "The adaptation keeps the AR story's scale and passage constraints but avoids forcing crawling or fast camera motion in VR.",
    ],
  },
  {
    id: "beat-01-hazards",
    sourceKind: "body-paragraphs",
    sourceId: "g-body-0-1",
    section: "Hazards",
    title: "Light vanished",
    verbatimText: joinParagraphs([0, 1]),
    photoSetKey: "caveMap",
    modelKey: "cutaway",
    modelYaw: 158,
    routeProgress: 0.12,
    focus: { kind: "route", routeStop: "narrow", color: colors.caution },
    visualFocus: "The cave route and profile panels frame the first description of darkness, mud, water and panic control.",
    readerAction: "Read the hazard setup while the route marker leaves the entrance.",
    transition: "slow-inspect",
    sourceTextPreservation: "The first two core body paragraphs are grouped without rewriting.",
    dataFacts: [
      "Ruengrit Changkwanyuen is the quoted rescuer whose account guides the physical constraints.",
      "The beat keeps the source's mental-focus warning as narration instead of turning it into a game mechanic.",
    ],
  },
  {
    id: "beat-02-uncharted-path",
    sourceKind: "body-paragraphs",
    sourceId: "g-body-2-3",
    section: "Route",
    title: "A mile and a half underground",
    verbatimText: joinParagraphs([2, 3]),
    photoSetKey: "caveMap",
    modelKey: "cutaway",
    modelYaw: 190,
    routeProgress: 0.26,
    focus: { kind: "route", routeStop: "chambers", color: colors.limestone },
    visualFocus: "The floor route and full cave map show the distance from the entrance toward the team.",
    readerAction: "Follow the marker rather than moving physically through the cave.",
    transition: "slow-inspect",
    sourceTextPreservation: "The background paragraph and uncharted-path paragraph are preserved.",
    dataFacts: [
      "The article describes the route as deep underground and a mile and a half long.",
      "It compares one submerged stretch to seven Olympic swimming pools.",
    ],
  },
  {
    id: "beat-03-first-narrowing",
    sourceKind: "body-and-webgl-annotation",
    sourceId: "g-body-4-6-webgl-0",
    section: "Chambers",
    title: "Stooping, climbing and crawling",
    verbatimText: `${webglAnnotations[0].text}\n\n${joinParagraphs([4, 5, 6])}`,
    photoSetKey: "narrowPoint",
    modelKey: "cutaway",
    modelYaw: 210,
    routeProgress: 0.38,
    focus: { kind: "route", routeStop: "chambers", color: colors.caution },
    visualFocus: "The first source map callout appears while the cutaway stays centered at readable scale.",
    readerAction: "Use the map callout to connect the body text to the narrowing route.",
    transition: "hold-context",
    sourceTextPreservation: "The first WebGL annotation and the chamber-climb paragraphs are preserved exactly.",
    dataFacts: [
      "The source slide identifies the point where the cave first begins to narrow.",
      "The adaptation presents life-size passages as a scale reference, not as required physical crawling.",
    ],
  },
  {
    id: "beat-04-floodwater",
    sourceKind: "body-and-webgl-annotation",
    sourceId: "g-body-7-8-webgl-1",
    section: "Floodwater",
    title: "Current like a waterfall",
    verbatimText: `${webglAnnotations[1].text}\n\n${joinParagraphs([7, 8])}`,
    photoSetKey: "tJunction",
    modelKey: "diver",
    modelYaw: 180,
    routeProgress: 0.52,
    focus: { kind: "route", routeStop: "water", color: colors.water },
    visualFocus: "The diver-scale model replaces the cutaway while map panels keep the viewer oriented.",
    readerAction: "Inspect the human-scale model as the text explains current, mask force and zero visibility.",
    transition: "object-swap",
    sourceTextPreservation: "The underwater WebGL slide and matching body paragraphs are preserved.",
    dataFacts: [
      "The source says one underwater stretch near a fork took about an hour to swim.",
      "The adaptation keeps the camera fixed because simulated current and darkness would be uncomfortable in VR.",
    ],
  },
  {
    id: "beat-05-guidelines",
    sourceKind: "webgl-annotations-and-body",
    sourceId: "g-body-9-10-webgl-2-3-4",
    section: "Guidelines",
    title: "Inch by inch",
    verbatimText: `${webglAnnotations[2].text}\n\n${webglAnnotations[3].text}\n\n${webglAnnotations[4].text}\n\n${joinParagraphs([9, 10])}`,
    photoSetKey: "smallestOpening",
    modelKey: "diver",
    modelYaw: 156,
    routeProgress: 0.7,
    focus: { kind: "route", routeStop: "junction", color: colors.mud },
    visualFocus: "The T junction and smallest-opening callouts surround the diver-scale model.",
    readerAction: "Connect the source callouts to the guideline and crevice narration.",
    transition: "hold-context",
    sourceTextPreservation: "The T junction, guideline and smallest-opening WebGL annotations are preserved with the related body paragraphs.",
    dataFacts: [
      "The source specifically says rescuers detached air tanks and went through crevices feet first.",
      "The map callouts are treated as main narration because they drive the original WebGL sequence.",
    ],
  },
  {
    id: "beat-06-deepest-reaches",
    sourceKind: "body-and-webgl-annotation",
    sourceId: "g-body-11-webgl-5-6",
    section: "Atrium",
    title: "Where the boys were found",
    verbatimText: `${webglAnnotations[5].text}\n\n${webglAnnotations[6].text}\n\n${storyParagraphs[11]}`,
    photoSetKey: "cavern",
    modelKey: "cutaway",
    modelYaw: 196,
    routeProgress: 0.9,
    focus: { kind: "route", routeStop: "atrium", color: colors.sky },
    visualFocus: "The marker reaches the atrium while the final source map callout identifies the cavern.",
    readerAction: "Hold on the destination marker and read the survival detail in place.",
    transition: "object-swap",
    sourceTextPreservation: "The deepest-reaches and cavern WebGL annotations are preserved with the matching body paragraph.",
    dataFacts: [
      "The source describes roughly 350 meters of underwater passage in the deeper reaches.",
      "The boys survived in the atrium by licking condensation from limestone walls.",
    ],
  },
  {
    id: "beat-07-rescue-labor",
    sourceKind: "body-paragraphs",
    sourceId: "g-body-12-14",
    section: "Afterward",
    title: "Thunder, gear and endurance",
    verbatimText: joinParagraphs([12, 13, 14]),
    photoSetKey: "opening",
    modelKey: "cutaway",
    modelYaw: 180,
    routeProgress: 1,
    focus: { kind: "route", routeStop: "atrium", color: colors.moss },
    visualFocus: "The route resolves at the atrium while the cutaway model returns as a whole-system view.",
    readerAction: "End with the physical labor and the cave diver's own explanation of why he kept going.",
    transition: "slow-inspect",
    sourceTextPreservation: "The final three body paragraphs are preserved as the closing beat.",
    dataFacts: [
      "The story closes on the sound of water, gear hauling and the rescuer's quote about cave diving.",
      "Credits remain in the generated metadata rather than interrupting the guided sequence.",
    ],
  },
];

const instance = {
  id: `${storySlug}-webxr`,
  title: titleText,
  byline,
  sourceUrl,
  sourceTitle: "Step Inside the Thai Cave in Augmented Reality - The New York Times",
  publishedAt,
  assetRoot: `/${sourceRel}`,
  colors,
  assets,
  models,
  photoSets,
  routeStops,
  sourceWebglAnnotations: webglAnnotations,
  credits,
  adaptationConcept:
    "A fixed-view WebXR cave briefing restages the Thai cave rescue AR story as a guided route through a cutaway model, source map callouts and a diver-scale hazard model, preserving the article's sequence of narrowing, floodwater, guideline work, smallest opening and final cavern without requiring uncomfortable crawling or simulated underwater motion.",
  storyBeatTransformationPlan: beats.map((beat) => ({
    id: beat.id,
    source: beat.sourceId,
    transformation: `${beat.title}: ${beat.visualFocus}`,
  })),
  assetRoles: [
    "cutaways_simple_v10 GLB: primary spatial model for the Tham Luang route, chambers, narrowing and final atrium beats.",
    "diver_4 GLB: human-scale reference for current, zero-visibility, crevice and smallest-opening beats.",
    "map19, map111, map201, map281 and map311 PNGs: source callout panels tied to the ordered WebGL slide annotations.",
    "desktop, mobile, AR and NYT story cover images: opening and context panels that preserve the source AR-story framing.",
    "mountain profile PNGs: supporting profile views that help translate the cave route into a stable VR briefing space.",
    "Captured HTML: source for exact headline, lead, byline, body paragraphs, credits and WebGL annotation text.",
  ],
  spatialLayoutPlan: {
    viewer: "Fixed seated/standing viewpoint facing a low central model plinth.",
    centralObject: "The cutaway model or diver-scale model appears at the center depending on the beat.",
    mapPanels: "Left and right panels show the current source map, full route, cave profile or cover image.",
    floorRoute: "A low route line marks Entrance, Narrowing, Chambers 2-3, Floodwater, T junction and Atrium.",
    xrPanels: "Canvas story and notes panels appear only inside immersive sessions; desktop uses the HTML HUD.",
  },
  interactionPlan: [
    "Advance and back through the guided beat sequence from desktop buttons or keyboard.",
    "Controller select advances in WebXR; squeeze pauses ambient motion.",
    "Desktop pointer drag rotates the active GLB for inspection.",
    "Notes expose source mapping, asset roles and preservation decisions without adding required exploration.",
  ],
  transitionAndPacingPlan: [
    "Transitions move the floor marker and swap maps/models while the camera stays fixed.",
    "Hazard beats slow down for reading and inspection; model swaps are short and readable.",
    "No forced locomotion, crawl simulation, rapid darkness changes or underwater motion is used.",
  ],
  narrationAndTextPreservationPlan:
    "The prototype preserves the headline, byline, metadata lead, interactive summary, all 15 core g-body story paragraphs and all seven unique WebGL slide annotations. Duplicate fallback paragraphs and unrelated NYTimes page furniture are excluded.",
  implementationNotes: [
    "Runs as a Vite/Three.js WebXR app using local captured assets from thai-cave-rescue-ar-ul/captures/active.",
    "Static build output is written to thai-cave-rescue-ar-ul/dist-webxr-adaptation with base /thai-cave-rescue-ar-ul/dist-webxr-adaptation/.",
    "For headset use, serve the package root with https_server.py so captured assets, app files and node_modules resolve from one secure origin.",
  ],
  ambiguitiesAndAssumptions: [
    "The capture includes source WebGL slide text and GLB paths but no explicit semantic node labels inside the GLBs; route-stop focus is therefore mapped from source slide order and map filenames.",
    "The source story had both AR and fallback immersive modes; this adaptation uses a guided WebXR briefing rather than recreating phone AR placement.",
    "The diver GLB includes a long scale/route asset, so it is normalized smaller than the cutaway to keep it comfortable in the central plinth.",
    "Credit wording is preserved from the captured page where available; publication-grade review should confirm final image-credit wording.",
  ],
  beats,
};

validateParagraphCoverage();
validateAnnotations();
Object.values(assets).forEach(validateAsset);
Object.values(models).forEach((model) => validateAsset(model.path));
Object.values(photoSets).forEach((set) => {
  validateAsset(set.before);
  validateAsset(set.after);
});
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(instance, null, 2)}\n`);
console.log(`Wrote ${path.relative(repoRoot, outputPath)} with ${beats.length} beats.`);

function joinParagraphs(indexes) {
  return indexes.map((index) => {
    if (!storyParagraphs[index]) throw new Error(`Missing story paragraph ${index}`);
    return storyParagraphs[index];
  }).join("\n\n");
}

function extractTitle() {
  const match = html.match(/<h1[^>]*class="[^"]*interactive-headline[^"]*"[^>]*>([\s\S]*?)<\/h1>/);
  return match ? htmlText(match[1]) : "";
}

function metaContent(name, attrName = "name") {
  const pattern = new RegExp(`<meta[^>]+${attrName}="${escapeRegExp(name)}"[^>]+content="([^"]*)"`, "i");
  const reversePattern = new RegExp(`<meta[^>]+content="([^"]*)"[^>]+${attrName}="${escapeRegExp(name)}"`, "i");
  const match = html.match(pattern) || html.match(reversePattern);
  return match ? htmlText(match[1]) : "";
}

function htmlText(value) {
  return String(value || "")
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#039;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&rsquo;/g, "\u2019")
    .replace(/&lsquo;/g, "\u2018")
    .replace(/&ldquo;/g, "\u201c")
    .replace(/&rdquo;/g, "\u201d")
    .replace(/&mdash;/g, "\u2014")
    .replace(/&ndash;/g, "\u2013")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function unique(values) {
  return [...new Set(values)];
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function validateAsset(relPath) {
  const fullPath = path.join(sourceRoot, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required captured asset: ${path.relative(repoRoot, fullPath)}`);
  }
}

function validateParagraphCoverage() {
  if (storyParagraphs.length !== 15) {
    throw new Error(`Expected 15 core story paragraphs, found ${storyParagraphs.length}.`);
  }
  if (credits.length < 5) {
    throw new Error(`Expected captured credits, found ${credits.length}.`);
  }
}

function validateAnnotations() {
  if (slideTexts.length !== 7) {
    throw new Error(`Expected 7 unique WebGL slide annotations, found ${slideTexts.length}.`);
  }
  webglAnnotations.forEach((annotation) => {
    if (!annotation.text) throw new Error(`Missing text for ${annotation.sourceId}.`);
  });
}
