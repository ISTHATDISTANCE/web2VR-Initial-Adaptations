import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const storySlug = "bowie-costumes-ar-3d-ul";
const sourceRel = `${storySlug}/captures/active`;
const sourceRoot = path.join(repoRoot, sourceRel);
const outputPath = path.join(repoRoot, `${storySlug}/webxr-adaptation/data/story-instance.json`);

const colors = {
  vermilion: "#e0442e",
  electricBlue: "#43b9df",
  gold: "#e0b657",
  silver: "#d8d5cb",
  blackVinyl: "#191512",
  magenta: "#d86aa9",
  green: "#86a85d",
  neutral: "#f5eee6",
};

const assets = {
  coverImage: "textures/bowie-costumes-ar-3d-ul-1521581553549-videoSixteenByNineJumbo1600-v2-01be56e896e9.jpg",
  heroImage: "textures/bowie-costumes-ar-3d-ul-1521581553549-superJumbo-v4-597dc2e3c30b.jpg",
  socialImage: "textures/bowie-costumes-ar-3d-ul-1521581553549-facebookJumbo-v2-b40902f0aa3a.jpg",
  tokyoPopModel: "models/TokyoPop-9fdf7b67dafc.glb",
  lightningModel: "models/JumpSuit-a8d9d56edc60.glb",
  ashesModel: "models/AshesToAshes-8bb9b5725ee4.glb",
  floorshowModel: "models/GoldHands-f2610f21fd55.glb",
};

const models = {
  tokyoPop: {
    key: "tokyoPop",
    label: "Tokyo Pop jumpsuit",
    path: assets.tokyoPopModel,
    targetHeight: 1.32,
    stageOffset: { x: 0, y: 0, z: 0 },
    color: colors.vermilion,
    role: "Captured source GLB for Kansai Yamamoto's black-and-white patent leather jumpsuit, staged as the first close inspection object.",
  },
  lightning: {
    key: "lightning",
    label: "Lightning bolt suit",
    path: assets.lightningModel,
    targetHeight: 1.32,
    stageOffset: { x: 0, y: 0, z: 0 },
    color: colors.electricBlue,
    role: "Captured source GLB for the turquoise Aladdin Sane-era suit associated with Bowie and Freddie Burretti.",
  },
  ashes: {
    key: "ashes",
    label: "Ashes to Ashes costume",
    path: assets.ashesModel,
    targetHeight: 1.28,
    stageOffset: { x: 0, y: 0, z: 0 },
    color: colors.silver,
    role: "Captured source GLB for the harlequin Ashes to Ashes costume by Natasha Korniloff.",
  },
  floorshow: {
    key: "floorshow",
    label: "1980 Floorshow body suit",
    path: assets.floorshowModel,
    targetHeight: 1.3,
    stageOffset: { x: 0, y: 0, z: 0 },
    color: colors.gold,
    role: "Captured source GLB for the body suit with gold hands, used to close on Bowie's theatrical gender play and performance permission.",
  },
};

const photoSets = {
  opening: {
    key: "opening",
    beforeLabel: "Cover",
    afterLabel: "Gallery",
    before: assets.coverImage,
    after: assets.heroImage,
    beforeAspect: 1600 / 900,
    afterAspect: 1600 / 1200,
    caption: "Captured source art frames the AR premise: Bowie's face and costumes in a mirrored three-dimensional gallery.",
    credit: "Captured New York Times visual-story assets",
  },
  tokyoPop: {
    key: "tokyoPop",
    beforeLabel: "Standing",
    afterLabel: "Stage Shape",
    before: "textures/00bowie-jumpsuit1-blog480-v3-03fcc60e5376.jpg",
    after: "textures/00bowie-jumpsuit2-blog480-v2-0c9c74d7b827.jpg",
    beforeAspect: 480 / 600,
    afterAspect: 480 / 600,
    caption: "The Kansai Yamamoto jumpsuit photos show the black patent leather form that the Tokyo Pop model preserves.",
    credit: "Masayoshi Sukita, via captured NYT assets",
  },
  lightning: {
    key: "lightning",
    beforeLabel: "Aladdin",
    afterLabel: "Lightning",
    before: "textures/visual-bowie-slide-QRAC-blog480-v3-1342fd04b1ff.jpg",
    after: "textures/visual-bowie-slide-A6U6-blog480-v5-d87f72aff10b.jpg",
    beforeAspect: 480 / 480,
    afterAspect: 480 / 480,
    caption: "The Aladdin Sane portraits connect the suit beat to the lightning-bolt makeup that became Bowie's durable visual shorthand.",
    credit: "Captured NYT image assets",
  },
  ashes: {
    key: "ashes",
    beforeLabel: "Sketch",
    afterLabel: "Single",
    before: "textures/visual-bowie-slide-FNA1-blog480-v3-fd2705e49686.jpg",
    after: "textures/visual-bowie-slide-LTVZ-blog480-v2-86a47780f99d.jpg",
    beforeAspect: 480 / 522,
    afterAspect: 480 / 480,
    caption: "Bowie's sketches and Ashes to Ashes cover imagery support the costume's role as a designed character system.",
    credit: "Vincent Tullo for The New York Times and captured source assets",
  },
  floorshow: {
    key: "floorshow",
    beforeLabel: "Performance",
    afterLabel: "Backstage",
    before: "textures/visual-bowie-slide-X6KB-blog480-v3-c8535dc4e5bc.jpg",
    after: "textures/visual-bowie-slide-SUWA-blog480-v3-5ff8ef2f73ff.jpg",
    beforeAspect: 480 / 720,
    afterAspect: 480 / 720,
    caption: "The body-suit images place the fourth GLB in the live-performance and backstage context described in the article.",
    credit: "Captured NYT image assets",
  },
  notes: {
    key: "notes",
    beforeLabel: "Lyrics",
    afterLabel: "Storyboard",
    before: "textures/visual-bowie-slide-MYQX-blog480-v3-f4ae067dd396.jpg",
    after: "textures/visual-bowie-slide-KP2M-blog480-v4-d8b84ac3d613.jpg",
    beforeAspect: 480 / 606,
    afterAspect: 480 / 480,
    caption: "Handwritten lyrics and storyboards preserve the article's emphasis on detail, planning and character construction.",
    credit: "Captured NYT image assets",
  },
};

const routeStops = [
  {
    id: "opening",
    label: "Persona",
    role: "The story opens on Bowie's playfulness, surprise and self-transformation.",
    color: colors.magenta,
    position: { x: -1.38, z: 0.1 },
  },
  {
    id: "tokyo-pop",
    label: "Tokyo Pop",
    role: "Kansai Yamamoto's quick-change patent leather jumpsuit anchors the first AR inspection.",
    color: colors.vermilion,
    position: { x: -0.82, z: -0.12 },
  },
  {
    id: "lightning",
    label: "Lightning",
    role: "The Aladdin Sane suit connects costume, makeup and character commitment.",
    color: colors.electricBlue,
    position: { x: -0.24, z: 0.14 },
  },
  {
    id: "ashes",
    label: "Ashes",
    role: "The harlequin Ashes to Ashes costume shows Bowie treating video and costume as one designed role.",
    color: colors.silver,
    position: { x: 0.36, z: -0.14 },
  },
  {
    id: "floorshow",
    label: "Floorshow",
    role: "The 1980 Floorshow body suit closes on theatrical absurdity and gender play.",
    color: colors.gold,
    position: { x: 0.92, z: 0.12 },
  },
  {
    id: "legacy",
    label: "Legacy",
    role: "The final article beats connect Bowie's costume language to Reznor, Ditto and later artists.",
    color: colors.green,
    position: { x: 1.42, z: -0.08 },
  },
];

const html = fs.readFileSync(path.join(sourceRoot, "html/page.html"), "utf8");
const storyStructure = readJson("metadata/story_structure_candidates.json");
const manifest = readJson("metadata/asset_manifest.json");
const allParagraphs = [...html.matchAll(/<p class="g-body">([\s\S]*?)<\/p>/g)]
  .map((match) => htmlText(match[1]))
  .filter(Boolean);
const storyParagraphs = allParagraphs.filter((text) => !/^(Written by|Cover illustration:)/.test(text));
const credits = allParagraphs.filter((text) => /^(Written by|Cover illustration:)/.test(text));
const annotations = unique(
  [...html.matchAll(/<div class="g-slide-text-annotation">([\s\S]*?)<\/div>/g)]
    .map((match) => htmlText(match[1]))
    .filter(Boolean),
);
const captions = (storyStructure.captions || []).map((caption) => caption.text).filter(Boolean);

const titleText = metaContent("hdl") || extractTitle() || "Augmented Reality: David Bowie in Three Dimensions";
const title = titleText.replace(/ - The New York Times$/, "");
const lead = metaContent("lp") || metaContent("description") || "Get incredibly close to the groundbreaking costumes of a legendary performer.";
const byline = metaContent("byl") || "By The New York Times";
const publishedAt = metaContent("article:published_time", "property") || "2018-03-20T21:33:44.000Z";
const sourceUrl = storyStructure.story_url || manifest.find((entry) => entry.story_url)?.story_url;

const beats = [
  {
    id: "beat-00-opening",
    sourceKind: "headline-lead",
    sourceId: "story-header",
    section: "Opening",
    title: "David Bowie in three dimensions",
    verbatimText: [title, byline, lead].filter(Boolean).join("\n\n"),
    photoSetKey: "opening",
    modelKey: "tokyoPop",
    modelYaw: -18,
    routeProgress: 0,
    focus: { kind: "route", routeStop: "opening", color: colors.magenta },
    visualFocus: "The viewer enters a compact gallery with Bowie's mirrored cover art behind the first costume model.",
    readerAction: "Begin facing the central costume and advance through the guided gallery.",
    transition: "fade-in",
    sourceTextPreservation: "Headline, byline and article lead are preserved from captured HTML metadata.",
    dataFacts: [
      "The source story was published on March 20, 2018.",
      "The original presentation was AR-first; the adaptation keeps the objects central while avoiding required room-scale walking.",
    ],
  },
  {
    id: "beat-01-playfulness",
    sourceKind: "body-paragraphs",
    sourceId: "paragraphs-0-4",
    section: "Persona",
    title: "Playfulness as a design principle",
    verbatimText: joinParagraphs([0, 1, 2, 3, 4]),
    photoSetKey: "opening",
    modelKey: "tokyoPop",
    modelYaw: 24,
    routeProgress: 0.08,
    focus: { kind: "route", routeStop: "opening", color: colors.magenta },
    visualFocus: "The first costume remains in view while the article frames Bowie as playful, theatrical and unexpected.",
    readerAction: "Stay seated or standing and read the source setup before inspecting individual costumes.",
    transition: "slow-inspect",
    sourceTextPreservation: "The first five body paragraphs are grouped without rewriting.",
    dataFacts: [
      "The source article introduces Laurie Anderson's memory of Bowie's laugh before it discusses costume details.",
      "The adaptation uses the central gallery plinth to connect personality, performance and clothing.",
    ],
  },
  {
    id: "beat-02-blueprint",
    sourceKind: "body-paragraphs",
    sourceId: "paragraphs-5-7",
    section: "Influence",
    title: "A blueprint for artists",
    verbatimText: joinParagraphs([5, 6, 7]),
    photoSetKey: "notes",
    modelKey: "tokyoPop",
    modelYaw: -36,
    routeProgress: 0.17,
    focus: { kind: "route", routeStop: "tokyo-pop", color: colors.vermilion },
    visualFocus: "The floor marker moves from persona to the first costume stop as the article shifts from influence to invitation.",
    readerAction: "Compare the notes images to the model and continue into the first AR costume annotation.",
    transition: "slow-inspect",
    sourceTextPreservation: "The Nile Rodgers influence paragraph, blueprint paragraph and 'See for yourself' line are preserved.",
    dataFacts: [
      "The story explicitly asks readers to examine Bowie's costumes up close.",
      "This beat positions the WebXR format as a guided inspection rather than a new interactive game.",
    ],
  },
  {
    id: "beat-03-tokyo-pop",
    sourceKind: "body-and-webgl-annotation",
    sourceId: "paragraphs-8-9-webgl-slide-0",
    section: "Tokyo Pop",
    title: "Kabuki, patent leather and quick changes",
    verbatimText: `${joinParagraphs([8, 9])}\n\n${annotationText(0)}`,
    photoSetKey: "tokyoPop",
    modelKey: "tokyoPop",
    modelYaw: 42,
    routeProgress: 0.29,
    focus: { kind: "model", color: colors.vermilion },
    visualFocus: "The Tokyo Pop model is isolated between two reference photos so the unsnapping sides and stage silhouette become the focal point.",
    readerAction: "Rotate the model with pointer drag on desktop, or advance after inspection in XR.",
    transition: "object-swap",
    sourceTextPreservation: "The two surrounding body paragraphs and the first unique WebGL annotation are preserved verbatim.",
    dataFacts: [
      "Source WebGL model path: _TokyoPop/TokyoPop.glb.",
      "The source annotation identifies the 1973 Tokyo Pop jumpsuit and its quick-change construction.",
    ],
  },
  {
    id: "beat-04-lightning",
    sourceKind: "body-and-webgl-annotation",
    sourceId: "paragraph-10-webgl-slide-1",
    section: "Lightning Bolt",
    title: "A single suit, an enduring face",
    verbatimText: `${joinParagraphs([10])}\n\n${annotationText(1)}`,
    photoSetKey: "lightning",
    modelKey: "lightning",
    modelYaw: -28,
    routeProgress: 0.43,
    focus: { kind: "model", color: colors.electricBlue },
    visualFocus: "The lightning-bolt suit replaces Tokyo Pop while Aladdin Sane portraits make the makeup/costume relationship explicit.",
    readerAction: "Inspect the model and side images as one character system.",
    transition: "object-swap",
    sourceTextPreservation: "The Aladdin Sane paragraph and second unique WebGL annotation are preserved verbatim.",
    dataFacts: [
      "Source WebGL model path: _JumpSuit/JumpSuit.glb.",
      "The source annotation names Freddie Burretti and ties the designer to Bowie's longtime tailoring relationship.",
    ],
  },
  {
    id: "beat-05-method",
    sourceKind: "body-paragraphs",
    sourceId: "paragraphs-11-14",
    section: "Method",
    title: "Meticulous planning behind the spectacle",
    verbatimText: joinParagraphs([11, 12, 13, 14]),
    photoSetKey: "notes",
    modelKey: "lightning",
    modelYaw: 26,
    routeProgress: 0.52,
    focus: { kind: "route", routeStop: "ashes", color: colors.silver },
    visualFocus: "The handwritten lyrics and Ashes to Ashes sketch images connect the costume gallery to Bowie's broader working process.",
    readerAction: "Read the production-method beat before the next costume appears.",
    transition: "slow-inspect",
    sourceTextPreservation: "The source paragraphs about handwritten directions and the Let's Dance sessions are preserved without rewriting.",
    dataFacts: [
      "This is a context beat, not a new object interaction.",
      "The side panels use captured handwritten-note assets because the article emphasizes Bowie's directions, lyrics and planning.",
    ],
  },
  {
    id: "beat-06-ashes",
    sourceKind: "body-and-webgl-annotation",
    sourceId: "paragraphs-15-19-webgl-slide-2",
    section: "Ashes To Ashes",
    title: "Costume as a script for character",
    verbatimText: `${joinParagraphs([15, 16, 17, 18, 19])}\n\n${annotationText(2)}`,
    photoSetKey: "ashes",
    modelKey: "ashes",
    modelYaw: -34,
    routeProgress: 0.66,
    focus: { kind: "model", color: colors.silver },
    visualFocus: "The Ashes to Ashes model and sketch/cover images show Bowie building persona through video, costume and performance.",
    readerAction: "Hold position and advance through the paginated source text.",
    transition: "object-swap",
    sourceTextPreservation: "The Reznor paragraphs and third unique WebGL annotation are preserved verbatim.",
    dataFacts: [
      "Source WebGL model path: _AshesToAshes/AshesToAshes.glb.",
      "The source annotation notes that mannequin faces in the show are based on a 1973 Bowie life mask.",
    ],
  },
  {
    id: "beat-07-risk",
    sourceKind: "body-paragraphs",
    sourceId: "paragraphs-20-23",
    section: "Risk",
    title: "Every detail mattered on tour",
    verbatimText: joinParagraphs([20, 21, 22, 23]),
    photoSetKey: "ashes",
    modelKey: "ashes",
    modelYaw: 38,
    routeProgress: 0.76,
    focus: { kind: "route", routeStop: "floorshow", color: colors.gold },
    visualFocus: "The route marker moves toward the final body-suit stop while the source narration describes touring risk and discipline.",
    readerAction: "Use the beat as a transition from Ashes to Ashes to the final Floorshow costume.",
    transition: "slow-inspect",
    sourceTextPreservation: "The four source paragraphs about Bowie's mid-90s tour, bravery and rigor are preserved.",
    dataFacts: [
      "The adaptation avoids dramatic camera movement here because the source meaning is about choice and rigor, not spectacle.",
      "The same fixed viewpoint lets the reader compare model changes beat by beat.",
    ],
  },
  {
    id: "beat-08-floorshow",
    sourceKind: "body-and-webgl-annotation",
    sourceId: "paragraphs-24-27-webgl-slide-3",
    section: "Floorshow",
    title: "Permission through theatrical excess",
    verbatimText: `${joinParagraphs([24, 25, 26, 27])}\n\n${annotationText(3)}`,
    photoSetKey: "floorshow",
    modelKey: "floorshow",
    modelYaw: -18,
    routeProgress: 0.9,
    focus: { kind: "model", color: colors.gold },
    visualFocus: "The gold-hands body suit is staged as the final object while Beth Ditto's source text frames Bowie's permission-giving legacy.",
    readerAction: "Inspect the final costume, then advance to credits.",
    transition: "object-swap",
    sourceTextPreservation: "The Beth Ditto paragraphs and fourth unique WebGL annotation are preserved verbatim.",
    dataFacts: [
      "Source WebGL model path: _GoldHands/GoldHands.glb.",
      "The source annotation preserves the NBC censorship note and the 23-inch-waist detail.",
    ],
  },
  {
    id: "beat-09-credits",
    sourceKind: "credits",
    sourceId: "paragraphs-28-29",
    section: "Credits",
    title: "Source production credits",
    verbatimText: credits.join("\n\n"),
    photoSetKey: "opening",
    modelKey: "floorshow",
    modelYaw: 24,
    routeProgress: 1,
    focus: { kind: "route", routeStop: "legacy", color: colors.green },
    visualFocus: "The gallery returns to the cover imagery while preserving the captured production credits.",
    readerAction: "Review the credits and source provenance.",
    transition: "hold-context",
    sourceTextPreservation: "The source credit paragraphs are preserved as the final beat.",
    dataFacts: [
      "The generated instance keeps the exact story text in `beats[].verbatimText`.",
      "The discovery and active capture are story-scoped under bowie-costumes-ar-3d-ul/.",
    ],
  },
];

const instance = {
  id: `${storySlug}-webxr`,
  title,
  byline,
  lead,
  publishedAt,
  sourceUrl,
  sourceTitle: storyStructure.title || title,
  assetRoot: `/${storySlug}/captures/active`,
  colors,
  assets,
  models,
  photoSets,
  routeStops,
  webglAnnotations: annotations.map((text, index) => ({
    sourceId: `g-webgl-slide-${index}`,
    text,
    modelKey: ["tokyoPop", "lightning", "ashes", "floorshow"][index],
  })),
  captions,
  credits,
  assetRoles: [
    "TokyoPop GLB: primary 1973 Kansai Yamamoto jumpsuit inspection object.",
    "JumpSuit GLB: lightning bolt suit/Aladdin Sane inspection object.",
    "AshesToAshes GLB: harlequin costume inspection object tied to video, mask and character narration.",
    "GoldHands GLB: 1980 Floorshow body suit inspection object tied to theatrical excess and gender play.",
    "Cover and article images: retained as side panels and backdrop to preserve source context.",
    "Captured HTML: source of headline, byline, lead, body paragraphs, credits and four unique WebGL annotations.",
    "Environment JSON files: retained in the active capture for provenance, but the WebXR prototype uses the GLB models directly.",
  ],
  implementationNotes: [
    "The WebXR staging is a fixed-position gallery with a central plinth, two side-image panels, a short floor route and optional source notes.",
    "Desktop users can drag the canvas to rotate the active costume; XR users can advance with controller select and pause with squeeze.",
    "The static build should use Vite base /bowie-costumes-ar-3d-ul/dist-webxr-adaptation/.",
    "Headset-ready testing should use the package root HTTPS server so captured assets and app files resolve from one origin.",
  ],
  beats,
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(instance, null, 2)}\n`);
console.log(`Wrote ${path.relative(repoRoot, outputPath)} with ${beats.length} beats.`);

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(sourceRoot, relPath), "utf8"));
}

function joinParagraphs(indexes) {
  return indexes.map((index) => storyParagraphs[index]).filter(Boolean).join("\n\n");
}

function annotationText(index) {
  return annotations[index] || "";
}

function unique(values) {
  const seen = new Set();
  const result = [];
  values.forEach((value) => {
    if (seen.has(value)) return;
    seen.add(value);
    result.push(value);
  });
  return result;
}

function extractTitle() {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return titleMatch ? htmlText(titleMatch[1]) : "";
}

function metaContent(name, attr = "name") {
  const pattern = new RegExp(`<meta[^>]+${attr}=["']${escapeRegExp(name)}["'][^>]+content=["']([^"']*)["']`, "i");
  const reversePattern = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+${attr}=["']${escapeRegExp(name)}["']`, "i");
  const match = html.match(pattern) || html.match(reversePattern);
  return match ? htmlText(match[1]) : "";
}

function htmlText(value = "") {
  return decodeEntities(
    value
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

function decodeEntities(value) {
  const named = {
    amp: "&",
    apos: "'",
    bull: "*",
    emdash: "-",
    endash: "-",
    hellip: "...",
    laquo: "<<",
    ldquo: "\"",
    lsquo: "'",
    nbsp: " ",
    quot: "\"",
    raquo: ">>",
    rdquo: "\"",
    rsquo: "'",
  };
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (entity, code) => {
    if (code[0] === "#") {
      const radix = code[1]?.toLowerCase() === "x" ? 16 : 10;
      const number = Number.parseInt(code.slice(radix === 16 ? 2 : 1), radix);
      return Number.isFinite(number) ? String.fromCodePoint(number) : entity;
    }
    return Object.hasOwn(named, code.toLowerCase()) ? named[code.toLowerCase()] : entity;
  });
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
