import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const storySlug = "polar-vortex-extreme-cold";
const sourceRel = `${storySlug}/captures/active`;
const sourceRoot = path.join(repoRoot, sourceRel);
const outputPath = path.join(repoRoot, `${storySlug}/webxr-adaptation/data/story-instance.json`);

const colors = {
  night: "#07121b",
  panel: "#0f1b24",
  ice: "#87d8ff",
  arctic: "#d9f4ff",
  wind: "#f8f6eb",
  warm: "#f08c5a",
  cold: "#4bb7ff",
  alert: "#f4cf69",
  neutral: "#f3ead9",
};

const html = fs.readFileSync(path.join(sourceRoot, "html/page.html"), "utf8");
const structure = readJson(path.join(sourceRoot, "metadata/story_structure_candidates.json"));
const manifest = readJson(path.join(sourceRoot, "metadata/asset_manifest.json"));
const allFiles = listFiles(sourceRoot).map((filePath) => ({
  abs: filePath,
  rel: path.relative(sourceRoot, filePath).split(path.sep).join("/"),
  name: path.basename(filePath),
}));

const title = htmlText(matchOne(html, /<h1[^>]*class="[^"]*story-heading[^"]*"[^>]*>([\s\S]*?)<\/h1>/i))
  || cleanTitle(structure.title)
  || "A Closer Look at the Polar Vortex's Dangerously Cold Winds";
const lead = metaContent("lp") || metaContent("description") || "Chicago will be as cold as the Arctic on Wednesday. We'll show you why.";
const byline = metaContent("byl") || "By The New York Times";
const displayDate = metaContent("dat") || "Jan. 30, 2019";
const publishedAt = metaContent("article:published_time", "property") || "2019-01-30T06:32:52.000Z";
const sourceUrl = structure.story_url || metaContent("og:url", "property") || "https://www.nytimes.com/interactive/2019/01/30/science/polar-vortex-extreme-cold.html";

const webglData = extractWebglData();
const bodyParagraphs = [...html.matchAll(/<p class="g-body">([\s\S]*?)<\/p>/gi)]
  .map((match) => htmlText(match[1]))
  .filter(Boolean);
const introParagraphs = bodyParagraphs
  .filter((text) => !isCreditOrSource(text))
  .slice(0, 2);
const closingParagraphs = bodyParagraphs.filter((text) =>
  /^Dr\. Cohen said/.test(text) || /^The effects of the polar vortex/.test(text),
);
const credits = bodyParagraphs.filter(isCreditOrSource);

const assets = {
  vortexModel: findOne("models/", /^vortex_190129_d.*\.glb$/),
  coverImage: findOne("textures/", /^polar-vortex-image-promo-videoSixteenByNineJumbo1600.*\.jpg$/)
    || findOne("textures/", /^polar-vortex-image-promo-videoSixteenByNine3000.*\.jpg$/),
  coverSquare: findOne("textures/", /^polar-vortex-image-promo-superJumbo.*\.jpg$/),
  desktopCover: findOne("textures/", /^vortex_cover_d1.*\.jpg$/),
  mobileCover: findOne("textures/", /^vortex_cover_m1.*\.jpg$/),
  windKey: findOne("textures/", /^wind-key.*\.png$/),
  tempKey: findOne("textures/", /^temp-key.*\.png$/),
  windRamp: findOne("textures/", /^wind-ramp.*\.png$/),
  defaultBase: findOne("textures/", /^base-default.*\.png$/),
};

const layers = Object.fromEntries(
  webglData.slides.map((slide) => {
    const key = normalizeLayerKey(slide.shaderSrc || slide.baseSrc);
    const layer = layerAssets(key);
    return [key, {
      key,
      sourceShaderKey: slide.shaderSrc,
      sourceBaseKey: slide.baseSrc,
      dataPath: layer.dataPath,
      windTexture: layer.windTexture,
      baseTexture: layer.baseTexture,
      legendImage: slide.img === "temp-key.png" ? assets.tempKey : assets.windKey,
      sourcePosition: Number.parseFloat(slide.position || "0"),
      sourceDateLabel: layer.dateLabel,
      dataDate: layer.data?.date || null,
      dataSource: layer.data?.source || null,
      width: layer.data?.width || null,
      height: layer.data?.height || null,
      windBounds: layer.data ? {
        uMin: layer.data.uMin,
        uMax: layer.data.uMax,
        vMin: layer.data.vMin,
        vMax: layer.data.vMax,
      } : null,
    }];
  }),
);

const bodyOpening = introParagraphs.join("\n\n");
const closingText = closingParagraphs.join("\n\n");
const slides = webglData.slides;

const beats = [
  {
    id: "beat-00-opening",
    sourceSlideIndex: null,
    section: "Opening",
    title,
    verbatimText: `${title}\n\n${lead}\n\n${byline}. ${displayDate}.\n\n${bodyOpening}`.trim(),
    layerKey: normalizeLayerKey(slides[0]?.shaderSrc),
    panelImage: assets.coverImage,
    modelYaw: -18,
    orbitTilt: 8,
    particleMode: "overview",
    particleColor: colors.arctic,
    accentColor: colors.alert,
    nodeOpacities: {
      globe: 1,
      opacity_target_1: 0.42,
      opacity_target_2: 0.42,
      opacity_target_3: 0.34,
      opacity_target_4: 0.34,
      opacity_target_5: 0.42,
    },
    visualFocus: "A readable, room-scale version of the captured polar vortex model floats at eye level with the source weather layer beside it.",
    readerAction: "Advance when ready; no locomotion required.",
    transition: "fade-in",
    dataFacts: [
      "The prototype preserves the source opening paragraphs before moving into the three captured WebGL beats.",
      "The captured GLB contains a globe plus named opacity targets for wind, warm-air, cold-air and jet-stream layers.",
      `Primary source model: ${assets.vortexModel}`,
    ],
    sourceTextPreservation: "Headline, deck, byline/date and the two opening source paragraphs are preserved as the opening beat.",
  },
  makeSlideBeat(1, slides[0], {
    id: "beat-01-vortex-forms",
    modelYaw: -6,
    orbitTilt: 16,
    particleMode: "single-center",
    particleColor: colors.wind,
    accentColor: colors.ice,
    nodeOpacities: {
      globe: 1,
      opacity_target_1: 0.86,
      opacity_target_2: 0.36,
      opacity_target_3: 0.12,
      opacity_target_4: 0.12,
      opacity_target_5: 0.24,
    },
    visualFocus: "The stratospheric wind wall is staged as a single rotating crown above the North Pole.",
    transition: "slow-inspect",
  }),
  makeSlideBeat(2, slides[1], {
    id: "beat-02-splits-apart",
    modelYaw: 22,
    orbitTilt: 30,
    particleMode: "split",
    particleColor: colors.alert,
    accentColor: colors.warm,
    nodeOpacities: {
      globe: 1,
      opacity_target_1: 0.52,
      opacity_target_2: 0.68,
      opacity_target_3: 0.78,
      opacity_target_4: 0.36,
      opacity_target_5: 0.66,
    },
    visualFocus: "The centered vortex separates into two offset gyres while the jet stream begins to deform.",
    transition: "split-shift",
  }),
  makeSlideBeat(3, slides[2], {
    id: "beat-03-cold-arrives",
    modelYaw: 38,
    orbitTilt: 38,
    particleMode: "southward-cold",
    particleColor: colors.cold,
    accentColor: colors.cold,
    nodeOpacities: {
      globe: 1,
      opacity_target_1: 0.36,
      opacity_target_2: 0.48,
      opacity_target_3: 0.74,
      opacity_target_4: 0.94,
      opacity_target_5: 0.82,
    },
    visualFocus: "Blue cold-air flow bends south while orange warm-air flow is held north of the fractured jet stream.",
    transition: "cold-drop",
  }),
  {
    id: "beat-04-aftereffects",
    sourceSlideIndex: null,
    section: "Aftereffects",
    title: "What Could Follow",
    verbatimText: closingText,
    layerKey: normalizeLayerKey(slides[2]?.shaderSrc),
    panelImage: layerAssets(normalizeLayerKey(slides[2]?.shaderSrc)).baseTexture,
    modelYaw: 62,
    orbitTilt: 26,
    particleMode: "aftereffects",
    particleColor: colors.arctic,
    accentColor: colors.alert,
    nodeOpacities: {
      globe: 1,
      opacity_target_1: 0.38,
      opacity_target_2: 0.46,
      opacity_target_3: 0.62,
      opacity_target_4: 0.7,
      opacity_target_5: 0.78,
    },
    visualFocus: "The same system remains visible while the story broadens from the event to possible recurring cold snaps and storms.",
    readerAction: "Advance/back through the closing context without moving around the room.",
    transition: "hold-context",
    dataFacts: [
      "The closing beat preserves the post-visualization paragraphs about six-to-eight-week effects and possible links to a warming Arctic.",
      credits.find((text) => /^Sources:/.test(text)) || "Sources are retained from the captured article footer.",
    ],
    sourceTextPreservation: "The two source paragraphs immediately after the WebGL sequence are preserved as closing narration.",
  },
];

const instance = {
  id: `${storySlug}-webxr`,
  title,
  sourceUrl,
  sourceTitle: structure.title || `${title} - The New York Times`,
  sourceDescription: lead,
  byline,
  publishedAt,
  storySlug,
  assetRoot: `/${sourceRel}`,
  colors,
  assets,
  layers,
  model: {
    key: "vortex",
    label: "Captured polar vortex model",
    path: assets.vortexModel,
    targetSize: 1.46,
    role: "Core captured GLB from the original WebGL story; it carries the globe, jet-stream, warm-air and cold-air visual layers.",
    nodes: [
      "globe",
      "opacity_target_1",
      "opacity_target_2",
      "opacity_target_3",
      "opacity_target_4",
      "opacity_target_5",
    ],
  },
  beats,
  adaptationDeliverables: {
    concept: "A guided WebXR science room turns the source scroll graphic into a seated/standing polar-vortex briefing: the captured globe model floats at comfortable reading distance, source text advances one beat at a time, and dated wind/temperature layers appear as side panels while particle motion clarifies how a stable stratospheric vortex breaks apart and later drives Arctic air south.",
    storyBeatTransformationPlan: [
      "Opening: preserve the headline, deck, byline/date and two lead paragraphs; stage the full captured model as the orienting object.",
      "The Vortex Forms: map the Dec. 22 stratosphere slide to a single centered wind crown around the North Pole.",
      "Splits Apart: map the Jan. 3 source slide to split gyres and more visible warm/jet-stream layers.",
      "Then the Cold Arrives: map the Jan. 29 troposphere slide to southward blue cold-air flow and warped jet stream.",
      "Aftereffects: preserve the two closing paragraphs and keep the system in view for causal continuity.",
    ],
    assetRolePlan: [
      `${assets.vortexModel}: primary 3D story object.`,
      "Dated stratosphere/troposphere JSON and PNG layers: source evidence panels and beat metadata.",
      "Wind and temperature key images: source legends for beat notes.",
      "Cover imagery: opening context panel only; not a replacement for the model.",
    ],
    spatialLayoutPlan: "The reader stands at the center of a low-friction circular stage. The captured model sits ahead at eye level, a source layer panel sits to the right, the HTML HUD sits on desktop/mobile, and canvas text panels mirror narration inside immersive XR sessions.",
    interactionPlan: "Only Back, Replay, Pause, Notes and Next are exposed. XR controller select advances; squeeze pauses. There is no free locomotion.",
    transitionAndPacingPlan: "Each beat eases model yaw, layer opacity, particle behavior and source panel image over roughly one to two seconds. Motion is orbital or local to the model to avoid uncomfortable camera movement.",
    narrationAndTextPreservationPlan: "All important source narration is stored in beat.verbatimText: title/deck/byline, two opening paragraphs, all three WebGL slide annotations, and the two closing paragraphs.",
    webxrImplementationNotes: "The app uses Three.js, GLTFLoader and VRButton. It is built under the story container and is intended for secure-context serving from the package-root HTTPS server at the story-scoped URL.",
    ambiguitiesAssumptionsAndReview: [
      "The captured data JSON for the Jan. 3 layer reports date 2016-11-20T00:00Z even though the source annotation says Jan. 3, 2019; the prototype keeps both by preserving source text and surfacing data metadata in notes.",
      "Opacity target mesh names are generic in the GLB, so semantic roles are inferred from material names and source layering.",
      "No unnecessary free exploration was added because the source is a short causal explainer.",
    ],
    generatedPrototype: `${storySlug}/webxr-adaptation/`,
  },
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(instance, null, 2)}\n`);
console.log(`Wrote ${path.relative(repoRoot, outputPath)} with ${beats.length} beats.`);

function makeSlideBeat(number, slide, spec) {
  const layerKey = normalizeLayerKey(slide.shaderSrc || slide.baseSrc);
  const layer = layers[layerKey] || layerAssets(layerKey);
  return {
    id: spec.id,
    sourceSlideIndex: number - 1,
    section: slide.subhed,
    title: cleanSlideTitle(slide.subhed),
    verbatimText: `${slide.subhed}\n\n${slide.text}`.trim(),
    layerKey,
    panelImage: layer.baseTexture || layer.windTexture,
    modelYaw: spec.modelYaw,
    orbitTilt: spec.orbitTilt,
    particleMode: spec.particleMode,
    particleColor: spec.particleColor,
    accentColor: spec.accentColor,
    nodeOpacities: spec.nodeOpacities,
    visualFocus: spec.visualFocus,
    readerAction: "Advance when ready; the scene changes in place.",
    transition: spec.transition,
    dataFacts: [
      `Source WebGL slide ${number}: shader ${slide.shaderSrc}, source scroll position ${slide.position}.`,
      layer.dataPath ? `Data: ${layer.dataPath}; metadata date ${layer.dataDate || "unknown"}.` : "No local data JSON found for this layer.",
      layer.baseTexture ? `Base layer: ${layer.baseTexture}.` : "No local base layer found for this beat.",
      layer.windTexture ? `Wind/temperature texture: ${layer.windTexture}.` : "No local wind/temperature texture found for this beat.",
    ],
    sourceTextPreservation: "The WebGL slide subhead and annotation are preserved verbatim in this beat.",
  };
}

function extractWebglData() {
  const re = /define\('_nytg\/2018-ar-project\/webgl-data', function\(\) \{ return ([\s\S]*?); \}\);/;
  const match = html.match(re);
  if (!match) {
    throw new Error("Could not find _nytg/2018-ar-project/webgl-data in captured HTML.");
  }
  const data = JSON.parse(match[1]);
  return data[0]?.value || { slides: [], models: [] };
}

function normalizeLayerKey(value = "") {
  const cleaned = String(value).replace(/^_/, "").toLowerCase();
  const match = cleaned.match(/^(\d{8})(stratosphere|troposphere)$/);
  if (!match) return cleaned;
  return `${match[1]}-${match[2]}`;
}

function layerAssets(key) {
  const match = key.match(/^(\d{8})-(stratosphere|troposphere)$/);
  const filePrefix = match ? `${match[1]}-${match[2]}` : key;
  const dataPath = findOne("data/", new RegExp(`^${escapeRegExp(filePrefix)}.*\\.json$`));
  const data = dataPath ? readJson(path.join(sourceRoot, dataPath)) : null;
  return {
    dataPath,
    data,
    windTexture: findOne("textures/", new RegExp(`^${escapeRegExp(filePrefix)}.*\\.png$`)),
    baseTexture: findOne("textures/", new RegExp(`^base-${escapeRegExp(filePrefix)}.*\\.png$`)),
    dateLabel: match ? `${match[1].slice(0, 4)}-${match[1].slice(4, 6)}-${match[1].slice(6, 8)}` : null,
  };
}

function findOne(dirPrefix, nameRe) {
  const found = allFiles.find((file) => file.rel.startsWith(dirPrefix) && nameRe.test(file.name));
  return found?.rel || null;
}

function listFiles(root) {
  const entries = fs.readdirSync(root, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const filePath = path.join(root, entry.name);
    return entry.isDirectory() ? listFiles(filePath) : [filePath];
  });
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function metaContent(name, attrName = "name") {
  for (const tag of html.matchAll(/<meta\b[^>]*>/gi)) {
    const attrs = Object.fromEntries([...tag[0].matchAll(/([\w:-]+)="([^"]*)"/g)].map((match) => [match[1], decodeEntities(match[2])]));
    if (attrs[attrName] === name) return attrs.content || "";
  }
  return "";
}

function matchOne(text, re) {
  return (text.match(re) || [])[1] || "";
}

function htmlText(value = "") {
  return decodeEntities(String(value)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim());
}

function decodeEntities(value = "") {
  return String(value)
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

function cleanTitle(value = "") {
  return value.replace(/\s+-\s+The New York Times$/, "").replace(/\s+\(Published 2019\)$/, "");
}

function cleanSlideTitle(value = "") {
  return String(value)
    .replace(/^[.\u2026\s]+/, "")
    .replace(/[.\u2026\s]+$/, "")
    .trim() || value;
}

function isCreditOrSource(text) {
  return /^(Additional production|Executive Producer|Sources:)/.test(text);
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
