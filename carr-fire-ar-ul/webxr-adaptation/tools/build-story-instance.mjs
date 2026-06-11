import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const storySlug = "carr-fire-ar-ul";
const sourceRel = `${storySlug}/captures/active`;
const sourceRoot = path.join(repoRoot, sourceRel);
const outputPath = path.join(repoRoot, `${storySlug}/webxr-adaptation/data/story-instance.json`);

const colors = {
  ember: "#e06d35",
  flame: "#ffb35c",
  ash: "#d6d0c7",
  smoke: "#778999",
  pine: "#7ca66a",
  sky: "#6ab9c8",
  warning: "#d84f3f",
  neutral: "#f6efe8",
};

const assets = {
  bedModel: "models/bed_webgl-anim-004-211e547a9ce0.glb",
  slideModel: "models/slide_webgl-anim-023-fa3c313c3c19.glb",
  chimneyModel: "models/chimney_webgl-anim-008-3a87e11779fe.glb",
  heroImage: "textures/promo-carr-arr-videoSixteenByNineJumbo1600-v3-015034da1aa2.jpg",
  coverImage: "textures/angel_cover-a2635f5df283.jpg",
};

const models = {
  bed: {
    key: "bed",
    label: "Bed frame",
    path: assets.bedModel,
    targetHeight: 0.88,
    stageOffset: { x: 0, y: 0, z: 0 },
    color: colors.flame,
    role: "Source AR model for the burned bed-frame inspection beat.",
  },
  slide: {
    key: "slide",
    label: "Children's slide",
    path: assets.slideModel,
    targetHeight: 0.92,
    stageOffset: { x: 0, y: 0, z: 0 },
    color: colors.sky,
    role: "Source AR model for the heat-damaged slide inspection beat.",
  },
  chimney: {
    key: "chimney",
    label: "Standing chimney",
    path: assets.chimneyModel,
    targetHeight: 1.34,
    stageOffset: { x: 0, y: 0, z: 0 },
    color: colors.ember,
    role: "Source AR model for the only-standing-home-fragment inspection beat.",
  },
};

const photoSets = {
  opening: {
    key: "opening",
    beforeLabel: "Story image",
    afterLabel: "AR cover",
    before: assets.heroImage,
    after: assets.coverImage,
    beforeAspect: 1600 / 900,
    afterAspect: 1600 / 1067,
    caption: "Captured source imagery introduces the Carr Fire story and the AR-style object inspection.",
    credit: "Niko Koppel/The New York Times, via captured assets",
  },
  menloFirst: {
    key: "menloFirst",
    beforeLabel: "Before",
    afterLabel: "After",
    before: "textures/first_before1-1200-ddc94718e8d0.jpg",
    after: "textures/first_after2-1200-854f3a0576c5.jpg",
    beforeAspect: 2400 / 1362,
    afterAspect: 2400 / 1362,
    caption: "A before-and-after comparison from the captured Lake Keswick Estates image sequence.",
    credit: "Captured NYT before/after imagery",
  },
  areaTwo: {
    key: "areaTwo",
    beforeLabel: "Before",
    afterLabel: "After",
    before: "textures/area2_beforer1-1200-8f222ea8a199.jpg",
    after: "textures/area2_after1-1200-a38537c182b8.jpg",
    beforeAspect: 2400 / 1362,
    afterAspect: 2400 / 1362,
    caption: "A second before-and-after view shows how familiar residential texture was erased.",
    credit: "Captured NYT before/after imagery",
  },
  areaThree: {
    key: "areaThree",
    beforeLabel: "Before",
    afterLabel: "After",
    before: "textures/area3_before1-1200-7ef171667df7.jpg",
    after: "textures/area3_after1-1200-3cca068a795e.jpg",
    beforeAspect: 2400 / 1362,
    afterAspect: 2400 / 1362,
    caption: "A third comparison keeps the neighborhood-scale transformation visible during the personal account.",
    credit: "Captured NYT before/after imagery",
  },
  domesticRemains: {
    key: "domesticRemains",
    beforeLabel: "Object view",
    afterLabel: "Street view",
    before: "textures/bed_wide-8f65982443a5.jpg",
    after: "textures/field1200-564d4e8e100f.jpg",
    beforeAspect: 1050 / 700,
    afterAspect: 1600 / 1067,
    caption: "The captured object photo and Menlo Way remains connect the AR models to the street-level damage.",
    credit: "Niko Koppel/The New York Times, via captured assets",
  },
};

const routeStops = [
  {
    id: "redding",
    label: "Redding",
    role: "The article opens with the Carr Fire displacing thousands in Shasta County and damaging Redding.",
    color: colors.sky,
    position: { x: -1.22, z: 0.16 },
  },
  {
    id: "winds",
    label: "Fire tornado",
    role: "High winds and a fire tornado become the causal force behind the neighborhood destruction.",
    color: colors.warning,
    position: { x: -0.55, z: -0.12 },
  },
  {
    id: "lake-keswick",
    label: "Lake Keswick",
    role: "The Lake Keswick Estates area is presented as one of the worst-hit neighborhoods.",
    color: colors.ember,
    position: { x: 0.12, z: 0.1 },
  },
  {
    id: "home",
    label: "Home remains",
    role: "The AR models isolate domestic remnants: a bed frame, a melted slide and a chimney.",
    color: colors.flame,
    position: { x: 0.68, z: -0.18 },
  },
  {
    id: "return",
    label: "Return",
    role: "Justin Sanchez returns to rubble and the story closes on uncertainty after evacuation.",
    color: colors.pine,
    position: { x: 1.24, z: 0.14 },
  },
];

const html = fs.readFileSync(path.join(sourceRoot, "html/page.html"), "utf8");
const allParagraphs = [...html.matchAll(/<p class="g-body">([\s\S]*?)<\/p>/g)]
  .map((match) => htmlText(match[1]))
  .filter(Boolean);
const storyParagraphs = allParagraphs.filter((text) => !/^(Written by|Produced by|Executive Producers:|Photographs by|Map sources:)/.test(text));
const credits = allParagraphs.filter((text) => /^(Written by|Produced by|Executive Producers:|Photographs by|Map sources:)/.test(text));
const titleText = extractTitle() || "A Fire Tornado Hit Their Neighborhood. This Is All That's Left.";
const lead = metaContent("lp");
const byline = metaContent("byl") || "By The New York Times";

const webglAnnotations = [
  {
    sourceId: "g-webgl-slide-bed",
    modelKey: "bed",
    modelPath: "bed_webgl-anim-004.glb",
    text: "Rotate the bed to investigate the fire\u2019s aftermath.",
    role: "Preserved as the source AR inspection prompt for the burned bed frame.",
  },
  {
    sourceId: "g-webgl-slide-slide",
    modelKey: "slide",
    modelPath: "slide_webgl-anim-023.glb",
    text: "Rotate the slide to explore the damage.",
    role: "Preserved as the source AR inspection prompt for heat damage to a children's slide.",
  },
  {
    sourceId: "g-webgl-slide-chimney",
    modelKey: "chimney",
    modelPath: "chimney_webgl-anim-008.glb",
    text: "Rotate the chimney. This was the only part of the home left standing.",
    role: "Preserved as the source AR inspection prompt for the remaining chimney.",
  },
];

const beats = [
  {
    id: "beat-00-title",
    sourceKind: "headline-lead",
    sourceId: "story-header",
    section: "Opening",
    title: "A fire tornado in Redding",
    verbatimText: `${titleText}\n\n${byline}\n\n${lead}`,
    photoSetKey: "opening",
    modelKey: "chimney",
    modelYaw: -18,
    routeProgress: 0,
    focus: { kind: "route", routeStop: "redding", color: colors.sky },
    visualFocus: "The viewer faces a quiet reconstruction space with the story image, the AR cover and the chimney model establishing the damage-first frame.",
    readerAction: "Begin with the headline and lead before advancing into the neighborhood sequence.",
    transition: "fade-in",
    sourceTextPreservation: "Headline, byline and article lead are preserved from the captured HTML metadata.",
    dataFacts: [
      "The source story was published on August 4, 2018 and centers on Redding, California.",
      "The adaptation keeps the AR object-inspection premise but restages it for a stable WebXR viewpoint.",
    ],
  },
  {
    id: "beat-01-fire-arrival",
    sourceKind: "body-paragraphs",
    sourceId: "paragraphs-0-1",
    section: "Fire Arrival",
    title: "The Carr Fire reaches Redding",
    verbatimText: joinParagraphs([0, 1]),
    photoSetKey: "menloFirst",
    modelKey: "chimney",
    modelYaw: 18,
    routeProgress: 0.18,
    focus: { kind: "route", routeStop: "winds", color: colors.warning },
    visualFocus: "The floor route moves from Redding toward the fire-tornado marker while the first before/after pair appears.",
    readerAction: "Compare the first neighborhood image pair while the article establishes the fire's arrival.",
    transition: "slow-inspect",
    sourceTextPreservation: "The first two body paragraphs are grouped without rewriting.",
    dataFacts: [
      "The story identifies July 23 as the Carr Fire's start date.",
      "It describes the fire tornado through local accounts and video documentation.",
    ],
  },
  {
    id: "beat-02-wind-and-heat",
    sourceKind: "body-paragraphs",
    sourceId: "paragraphs-2-3",
    section: "Wind And Heat",
    title: "Winds powerful enough to remake the ground",
    verbatimText: joinParagraphs([2, 3]),
    photoSetKey: "areaTwo",
    modelKey: "slide",
    modelYaw: -34,
    routeProgress: 0.35,
    focus: { kind: "route", routeStop: "lake-keswick", color: colors.ember },
    visualFocus: "The second before/after pair replaces the first as the slide model waits on the central plinth.",
    readerAction: "Hold position and connect the wind description to the stripped neighborhood views.",
    transition: "slow-inspect",
    sourceTextPreservation: "The wind, charred-bedrock and containment paragraphs are preserved as a single causal beat.",
    dataFacts: [
      "The article cites National Weather Service wind speeds in excess of 143 miles per hour.",
      "At this point in the source article, the fire is described as still burning and 41 percent contained.",
    ],
  },
  {
    id: "beat-03-scale",
    sourceKind: "body-paragraphs-and-caption",
    sourceId: "paragraphs-4-5-caption-0",
    section: "Scale",
    title: "A neighborhood barely recognizable",
    verbatimText: `${joinParagraphs([4, 5])}\n\n${captionText()}`,
    photoSetKey: "areaThree",
    modelKey: "bed",
    modelYaw: 28,
    routeProgress: 0.52,
    focus: { kind: "route", routeStop: "lake-keswick", color: colors.ember },
    visualFocus: "A third before/after pair surrounds the viewer while the bed frame appears as the first domestic remnant.",
    readerAction: "Use the captioned Menlo Way context to place the object models inside the broader neighborhood damage.",
    transition: "hold-context",
    sourceTextPreservation: "The evacuation, acreage, destroyed-home figures, Lake Keswick paragraph and captured caption are preserved.",
    dataFacts: [
      "The article reports nearly 40,000 evacuees at the height of the assault on Redding.",
      "It reports more than 142,000 acres burned, 1,073 homes destroyed and 190 additional homes damaged.",
      "The caption identifies Menlo Way in Lake Keswick Estates as a devastated row of houses.",
    ],
  },
  {
    id: "beat-04-bed",
    sourceKind: "body-and-webgl-annotation",
    sourceId: "paragraph-6-webgl-bed",
    section: "Domestic Remains",
    title: "A bed frame in the aftermath",
    verbatimText: `${webglAnnotations[0].text}\n\n${storyParagraphs[6]}`,
    photoSetKey: "domesticRemains",
    modelKey: "bed",
    modelYaw: 62,
    routeProgress: 0.68,
    focus: { kind: "model", color: colors.flame },
    visualFocus: "The bed GLB is isolated at arm's length, with domestic remains imagery and the Menlo Way view on either side.",
    readerAction: "Inspect the bed frame as the source prompt and domestic-life paragraph are read together.",
    transition: "object-swap",
    sourceTextPreservation: "The exact bed WebGL annotation is preserved, followed by the paragraph about domestic objects and a melted children's slide.",
    dataFacts: [
      "The source WebGL data maps this beat to bed_webgl-anim-004.glb.",
      "The adaptation keeps the object stationary in space and allows desktop drag rotation for inspection.",
    ],
  },
  {
    id: "beat-05-slide",
    sourceKind: "body-and-webgl-annotation",
    sourceId: "paragraphs-7-8-webgl-slide",
    section: "Impact",
    title: "A slide distorted by heat",
    verbatimText: `${webglAnnotations[1].text}\n\n${joinParagraphs([7, 8])}`,
    photoSetKey: "menloFirst",
    modelKey: "slide",
    modelYaw: -68,
    routeProgress: 0.76,
    focus: { kind: "model", color: colors.sky },
    visualFocus: "The slide replaces the bed while the first before/after pair returns to connect the quote to the neighborhood.",
    readerAction: "Compare the damaged slide with Justin Sanchez's account of the fire moving toward the neighborhood.",
    transition: "object-swap",
    sourceTextPreservation: "The exact slide WebGL annotation is preserved with the two Sanchez setup paragraphs.",
    dataFacts: [
      "The source WebGL data maps this beat to slide_webgl-anim-023.glb.",
      "Sanchez's account is preserved as direct quotation from the captured article text.",
    ],
  },
  {
    id: "beat-06-evacuation",
    sourceKind: "body-paragraphs",
    sourceId: "paragraphs-9-10",
    section: "Evacuation",
    title: "Ten minutes at the edge of the neighborhood",
    verbatimText: joinParagraphs([9, 10]),
    photoSetKey: "areaTwo",
    modelKey: "slide",
    modelYaw: 42,
    routeProgress: 0.84,
    focus: { kind: "route", routeStop: "return", color: colors.pine },
    visualFocus: "The floor marker advances toward the return point while the slide remains as evidence of heat and speed.",
    readerAction: "Stay seated as the route, rather than the camera, carries the story through evacuation and return.",
    transition: "hold-context",
    sourceTextPreservation: "The chaotic-evacuation and return-to-rubble paragraphs are preserved together.",
    dataFacts: [
      "This beat intentionally avoids simulated fast motion because the source describes panic and bottlenecked evacuation.",
      "The visual emphasis shifts to evidence and aftermath instead of reenactment.",
    ],
  },
  {
    id: "beat-07-chimney",
    sourceKind: "body-and-webgl-annotation",
    sourceId: "paragraphs-11-13-webgl-chimney",
    section: "What Was Left",
    title: "The chimney still standing",
    verbatimText: `${webglAnnotations[2].text}\n\n${joinParagraphs([11, 12, 13])}`,
    photoSetKey: "areaThree",
    modelKey: "chimney",
    modelYaw: -22,
    routeProgress: 0.93,
    focus: { kind: "model", color: colors.ember },
    visualFocus: "The chimney model becomes the final AR object, framed by before/after imagery and the personal account of saved photographs.",
    readerAction: "Inspect the chimney while the text narrows from neighborhood scale to what one family carried out.",
    transition: "object-swap",
    sourceTextPreservation: "The exact chimney WebGL annotation and the three paragraphs about photos, loss and fear are preserved.",
    dataFacts: [
      "The source WebGL data maps this beat to chimney_webgl-anim-008.glb.",
      "The adaptation keeps the phrase about the chimney as the only part left standing directly attached to the model.",
    ],
  },
  {
    id: "beat-08-day-by-day",
    sourceKind: "body-paragraph",
    sourceId: "paragraph-14",
    section: "Afterward",
    title: "Day by day",
    verbatimText: storyParagraphs[14],
    photoSetKey: "opening",
    modelKey: "chimney",
    modelYaw: 12,
    routeProgress: 1,
    focus: { kind: "route", routeStop: "return", color: colors.pine },
    visualFocus: "The route resolves at the return marker and the chimney stays centered as the final unresolved object.",
    readerAction: "End with the uncertainty of what comes next rather than a spectacle of the fire itself.",
    transition: "hold-context",
    sourceTextPreservation: "The final Sanchez paragraph is preserved as the closing beat.",
    dataFacts: [
      "The closing line is staged as unresolved recovery, matching the source story's ending.",
      "Credits remain in the generated instance metadata rather than as a separate narrated beat.",
    ],
  },
];

const instance = {
  id: `${storySlug}-webxr`,
  title: titleText,
  byline,
  sourceUrl: "https://www.nytimes.com/interactive/2018/08/04/us/carr-fire-ar-ul.html",
  sourceTitle: `${titleText} - The New York Times`,
  assetRoot: `/${sourceRel}`,
  colors,
  assets,
  models,
  photoSets,
  routeStops,
  sourceWebglAnnotations: webglAnnotations,
  credits,
  adaptationConcept:
    "A seated WebXR evidence room restages the Carr Fire AR article as a guided sequence of neighborhood before/after walls, a small floor route through Redding and Lake Keswick Estates, and three central GLB objects that preserve the original bed, slide and chimney inspection beats without simulating dangerous fire motion.",
  storyBeatTransformationPlan: beats.map((beat) => ({
    id: beat.id,
    source: beat.sourceId,
    transformation: `${beat.title}: ${beat.visualFocus}`,
  })),
  assetRoles: [
    "bed_webgl-anim-004 GLB: central object for the domestic-remains beat, linked to the exact bed rotation annotation.",
    "slide_webgl-anim-023 GLB: central object for the heat-damage beat, linked to the exact slide rotation annotation.",
    "chimney_webgl-anim-008 GLB: central object for the closing standing-remnant beat, linked to the exact chimney annotation.",
    "first, area2 and area3 before/after images: large side panels that preserve the source comparison imagery and avoid turning the fire into a chase sequence.",
    "promo, cover, field and bed-wide images: context panels for the opening and object-evidence beats.",
    "Captured HTML metadata and g-body paragraphs: source of the preserved narration, grouped into nine guided beats.",
  ],
  spatialLayoutPlan: {
    viewer: "Fixed seated/standing viewpoint facing a central evidence plinth.",
    centralObject: "One source GLB appears at a time on the plinth, with a subtle focus ring rather than forced camera movement.",
    photoWalls: "Left and right side panels display source image pairs for before/after comparison.",
    floorRoute: "A low map-like route marks Redding, the fire tornado, Lake Keswick, home remains and return.",
    xrPanels: "Canvas text panels appear only during immersive sessions; desktop uses the HTML HUD.",
  },
  interactionPlan: [
    "Advance and back through story beats from desktop buttons or keyboard.",
    "Controller select advances in WebXR; squeeze pauses ambient motion.",
    "Desktop pointer drag rotates the active model, preserving the source article's object-inspection prompt.",
    "Notes expose source mapping and implementation decisions without adding required exploration.",
  ],
  transitionAndPacingPlan: [
    "Transitions swap objects and image pairs while the camera remains fixed for comfort.",
    "The floor marker advances between locations to imply narrative movement without locomotion.",
    "Object beats hold longer by preserving their exact source AR prompts at the start of the narration.",
  ],
  narrationAndTextPreservationPlan:
    "Headline, byline, lead, all core g-body story paragraphs, the Menlo Way caption and the three unique WebGL annotations are preserved verbatim. Production credits are retained as metadata.",
  implementationNotes: [
    "Runs as a Vite/Three.js WebXR app using local captured assets from carr-fire-ar-ul/captures/active.",
    "Static build output is written to carr-fire-ar-ul/dist-webxr-adaptation with base /carr-fire-ar-ul/dist-webxr-adaptation/.",
    "For headset use, serve the package root with https_server.py so captured assets, app files and node_modules resolve from one secure origin.",
  ],
  ambiguitiesAndAssumptions: [
    "The fetched metadata exposes only one caption and the three AR prompts, so body paragraph order from html/page.html is treated as the authoritative narrative order.",
    "The before/after image filenames are mapped by their source naming pattern; no additional geospatial coordinates were captured for the image panels.",
    "The prototype avoids animated fire, emergency motion or evacuation reenactment because the source story's meaning is aftermath inspection and personal loss.",
  ],
  beats,
};

validateParagraphCoverage();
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

function captionText() {
  const match = html.match(/<span class="g-caption caption">([\s\S]*?)<\/span>/);
  return match ? htmlText(match[1]) : "";
}

function extractTitle() {
  const match = html.match(/<h1[^>]*class="[^"]*interactive-headline[^"]*"[^>]*>([\s\S]*?)<\/h1>/);
  return match ? htmlText(match[1]) : "";
}

function metaContent(name) {
  const pattern = new RegExp(`<meta[^>]+name="${name}"[^>]+content="([^"]*)"`, "i");
  const match = html.match(pattern);
  return match ? htmlText(match[1]) : "";
}

function htmlText(value) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#039;/g, "'")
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

function validateAsset(relPath) {
  const fullPath = path.join(sourceRoot, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required captured asset: ${path.relative(repoRoot, fullPath)}`);
  }
}

function validateParagraphCoverage() {
  if (storyParagraphs.length < 15) {
    throw new Error(`Expected at least 15 story paragraphs, found ${storyParagraphs.length}.`);
  }
  webglAnnotations.forEach((annotation) => {
    if (!html.includes(annotation.text)) {
      throw new Error(`Missing source WebGL annotation: ${annotation.text}`);
    }
  });
}
