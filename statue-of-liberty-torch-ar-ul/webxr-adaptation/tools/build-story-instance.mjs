import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const storySlug = "statue-of-liberty-torch-ar-ul";
const sourceRel = `${storySlug}/captures/active`;
const sourceRoot = path.join(repoRoot, sourceRel);
const outputPath = path.join(repoRoot, `${storySlug}/webxr-adaptation/data/story-instance.json`);

const colors = {
  copper: "#c88447",
  sea: "#57b8c6",
  green: "#88ad76",
  gold: "#f0c766",
  glass: "#f2d891",
  warning: "#df6b4f",
  neutral: "#f7efe4",
};

const assets = {
  torchModel: "models/torch_8-2d6fb4d7e4d6.glb",
  heroImage: "textures/Statue-videoSixteenByNineJumbo1600-a5b5cef3c1f4.jpg",
  socialImage: "textures/Statue-facebookJumbo-89e49d704d54.jpg",
  qrImage: "textures/torch-qr-598cd5701523.png",
};

const images = {
  torchDetail: {
    path: "textures/torch_1-31dce071a660.jpg",
    aspect: 5322 / 3628,
    caption: "The original torch photographed before the move.",
    credit: "Burt Glinn/Magnum Photos, via captured NYT asset",
  },
  paris1883: {
    path: "textures/torch_2-9a05d362e677.jpg",
    aspect: 2988 / 5029,
    caption: "The Statue of Liberty in Paris being assembled in 1883.",
    credit: "Albert Fernique, via New York Public Library",
  },
  exhibition1876: {
    path: "textures/torch_3-a4c9cacfb221.jpg",
    aspect: 5770 / 3636,
    caption: "The torch and part of the arm of the Statue of Liberty, on display at the 1876 Centennial Exhibition in Philadelphia.",
    credit: "Centennial Photographic Company, via Library of Congress",
  },
  glassPrep: {
    path: "textures/torch_5-5253f2c3b749.jpg",
    aspect: 2014 / 3000,
    caption: "In preparation for the removing of the torch in 1985, individual panes of glass are taped so they won't fall out of place.",
    credit: "Keith Meyers/The New York Times",
  },
  lowered1984: {
    path: "textures/torch_4-d054987d4146.jpg",
    aspect: 1344 / 2048,
    caption: "The torch was lowered during repairs in 1984.",
    credit: "New York Daily News Archive, via Getty Images",
  },
  museumConstruction: {
    path: "textures/torchnew_3-1fa057c9b515.jpg",
    aspect: 6720 / 4480,
    caption: "The Statue of Liberty Museum on Liberty Island is under construction and will open in 2019.",
    credit: "Gabriella Angotti-Jones/The New York Times",
  },
  parkGuests: {
    path: "textures/torchnew_1-6aad7d36d03a.jpg",
    aspect: 6720 / 4480,
    caption: "Park guests viewed the original Statue of Liberty torch before it is moved.",
    credit: "Gabriella Angotti-Jones/The New York Times",
  },
  constructionWorkers: {
    path: "textures/torchnew_2-fe8eedf871a6.jpg",
    aspect: 6334 / 4223,
    caption: "Construction workers work at the new Statue of Liberty Museum.",
    credit: "Gabriella Angotti-Jones/The New York Times",
  },
};

const routeStops = [
  {
    id: "pedestal",
    label: "Pedestal",
    role: "The old museum inside the statue's pedestal, where the replaced torch had been displayed.",
    color: colors.copper,
    position: { x: -1.18, z: -0.08 },
  },
  {
    id: "disassembly",
    label: "Two pieces",
    role: "The flame and tube separate from the base and balcony so the torch can fit out.",
    color: colors.warning,
    position: { x: -0.54, z: 0.24 },
  },
  {
    id: "crane",
    label: "Crane",
    role: "Crane work lifts the pieces after the tourists have left Liberty Island.",
    color: colors.gold,
    position: { x: 0.18, z: 0.28 },
  },
  {
    id: "transport",
    label: "Transport",
    role: "A hydraulic transport vehicle carries the torch across the plaza.",
    color: colors.sea,
    position: { x: 0.72, z: -0.02 },
  },
  {
    id: "museum",
    label: "Museum",
    role: "The new Statue of Liberty Museum becomes the torch's new home and centerpiece.",
    color: colors.green,
    position: { x: 1.24, z: -0.34 },
  },
];

const html = fs.readFileSync(path.join(sourceRoot, "html/page.html"), "utf8");
const storyParagraphs = [...html.matchAll(/<p class="g-body">([\s\S]*?)<\/p>/g)]
  .map((match) => htmlText(match[1]))
  .filter((text) => !/^(Written by|Produced by|Executive Producers:|Cover photo by)/.test(text));
const lead = metaContent("lp");
const byline = metaContent("byl");
const webglSlideText = "The torch stands more than 16 feet tall and weighs 3,600 pounds.";
const titleText = "Take a Tour of Lady Liberty\u2019s Torch (Right This Second)";

const beats = [];

beats.push({
  id: "beat-00-title",
  sourceKind: "headline-and-lead",
  sourceId: "story-header",
  section: "Opening",
  title: "Take a Tour of Lady Liberty\u2019s Torch",
  verbatimText: `${titleText}\n\n${byline}\n\n${lead}`,
  imageKey: "torchDetail",
  visualFocus: "The original torch stands at museum scale, with the article lead as the entry point.",
  readerAction: "Begin facing the torch; advance when ready.",
  transition: "fade-in",
  modelYaw: -12,
  routeProgress: 0,
  focus: { kind: "whole", color: colors.gold },
  sourceTextPreservation: "Headline, byline and article lead are preserved from the captured HTML metadata.",
  dataFacts: [
    "The source story frames the object as the original torch, 3,600 pounds of copper and glass and 16 feet tall.",
    "The captured GLB is staged as the primary object rather than a decorative background.",
  ],
});

beats.push({
  id: "beat-01-move-problem",
  sourceKind: "body-paragraphs",
  sourceId: "paragraphs-0-3",
  section: "The Move",
  title: "A careful move out of the pedestal",
  verbatimText: joinParagraphs([0, 1, 2, 3]),
  imageKey: "torchDetail",
  visualFocus: "The route begins at the pedestal and the torch is shown as too large for ordinary doors.",
  readerAction: "Stay at the pedestal stop and compare the torch scale against the exit path.",
  transition: "slow-inspect",
  modelYaw: 22,
  routeProgress: 0.05,
  focus: { kind: "route", routeStop: "pedestal", color: colors.copper },
  sourceTextPreservation: "The first four body paragraphs are grouped without rewriting.",
  dataFacts: [
    "The move was part of a $100 million upgrade.",
    "A crew of 15 would move the 3,600-pound torch from one side of Liberty Island to the other.",
    "The doors were not quite eight feet high, so the torch had to be disassembled.",
  ],
});

beats.push({
  id: "beat-02-three-dimensional-capture",
  sourceKind: "body-and-webgl-annotation",
  sourceId: "paragraphs-4-5-webgl-slide",
  section: "3D Capture",
  title: "See the torch up close",
  verbatimText: `${storyParagraphs[5]}\n\n${webglSlideText}`,
  imageKey: "torchDetail",
  visualFocus: "The GLB is isolated, scaled and ringed to preserve the source WebGL inspection beat.",
  readerAction: "Inspect the torch as the single source annotation anchors scale.",
  transition: "hold-context",
  modelYaw: 0,
  routeProgress: 0.12,
  focus: { kind: "whole", color: colors.gold },
  sourceTextPreservation: "The fallback capture paragraph and the unique WebGL slide annotation are preserved exactly.",
  dataFacts: [
    "The source AR/WebGL slide has one unique annotation: the torch stands more than 16 feet tall and weighs 3,600 pounds.",
    "The article says 675 photographs were used to capture the torch in three dimensions.",
  ],
});

beats.push({
  id: "beat-03-origin-and-balcony",
  sourceKind: "body-paragraphs",
  sourceId: "paragraphs-6-7",
  section: "Origins",
  title: "From France to Bedloe\u2019s Island",
  verbatimText: joinParagraphs([6, 7]),
  imageKey: "paris1883",
  visualFocus: "Archival imagery sits beside the model while the balcony level is highlighted.",
  readerAction: "Read the origin beat while the balcony ring identifies the inaccessible viewpoint.",
  transition: "slow-inspect",
  modelYaw: -34,
  routeProgress: 0.18,
  focus: { kind: "model", height: 0.82, radius: 0.38, color: colors.sea },
  sourceTextPreservation: "The 1885 transport and early visitor-access paragraphs are preserved as a single beat.",
  dataFacts: [
    "The torch was shipped in crates from France to Bedloe\u2019s Island.",
    "Early V.I.P. visitors climbed a 40-foot ladder into the torch and looked out from the balcony.",
  ],
});

beats.push({
  id: "beat-04-windows-and-closure",
  sourceKind: "body-paragraphs",
  sourceId: "paragraphs-8-11",
  section: "Closure",
  title: "Windows, damage and a locked torch",
  verbatimText: joinParagraphs([8, 9, 10, 11]),
  imageKey: "exhibition1876",
  visualFocus: "The flame and glass area are highlighted as the story moves from design to damage.",
  readerAction: "Hold position while the focus moves from the redesigned flame to the closure consequence.",
  transition: "slow-inspect",
  modelYaw: 38,
  routeProgress: 0.26,
  focus: { kind: "model", height: 1.46, radius: 0.28, color: colors.warning },
  sourceTextPreservation: "The 1916 redesign, Black Tom explosion, closure and Briganti quote are kept together.",
  dataFacts: [
    "The 1916 window redesign leaked when it rained.",
    "The Black Tom explosion weakened the torch and ended public visits.",
    "The article distinguishes the closed torch from the still-open crown.",
  ],
});

beats.push({
  id: "beat-05-lowered-and-replaced",
  sourceKind: "body-paragraphs",
  sourceId: "paragraphs-12-13",
  section: "Restoration",
  title: "Lowered, replaced and sent on tour",
  verbatimText: joinParagraphs([12, 13]),
  imageKey: "lowered1984",
  visualFocus: "A crane stop on the route is emphasized while the model turns toward the flame replacement beat.",
  readerAction: "Follow the marker from the pedestal toward the crane stop.",
  transition: "slow-inspect",
  modelYaw: 72,
  routeProgress: 0.48,
  focus: { kind: "route", routeStop: "crane", color: colors.gold },
  sourceTextPreservation: "The restoration paragraph and July 4, 1984 quote are preserved.",
  dataFacts: [
    "The island closed during the 1980s restoration.",
    "The original torch was lowered by crane and replaced by a new gilded torch.",
    "The old torch toured the country and led the Rose Bowl parade in 1985.",
  ],
});

beats.push({
  id: "beat-06-new-museum",
  sourceKind: "body-paragraph",
  sourceId: "paragraph-14",
  section: "New Home",
  title: "The torch becomes the centerpiece",
  verbatimText: storyParagraphs[14],
  imageKey: "museumConstruction",
  visualFocus: "The route advances from the old pedestal toward the new museum stop.",
  readerAction: "Use the museum marker to connect visitor growth to the new destination.",
  transition: "hold-context",
  modelYaw: -72,
  routeProgress: 0.86,
  focus: { kind: "route", routeStop: "museum", color: colors.green },
  sourceTextPreservation: "The pedestal return and new museum paragraph is preserved as one beat.",
  dataFacts: [
    "The torch was too large for the pedestal doors without lowering the grade.",
    "The article cites around four million visitors to Liberty Island each year.",
    "The new museum was scheduled to open in May 2019 with the original torch as centerpiece.",
  ],
});

beats.push({
  id: "beat-07-taking-it-apart",
  sourceKind: "body-paragraphs",
  sourceId: "paragraphs-15-16",
  section: "Logistics",
  title: "Two pieces and a soft cradle",
  verbatimText: joinParagraphs([15, 16]),
  imageKey: "parkGuests",
  visualFocus: "The base and balcony level are highlighted while the route pauses at disassembly.",
  readerAction: "Compare the highlighted base and balcony with the two-piece removal plan.",
  transition: "slow-inspect",
  modelYaw: 118,
  routeProgress: 0.28,
  focus: { kind: "model", height: 0.56, radius: 0.42, color: colors.warning },
  sourceTextPreservation: "The Park Service, visitor-count and two-piece disassembly paragraphs are preserved.",
  dataFacts: [
    "Work happened from the park closing at 4 p.m. until 2 a.m.",
    "A small Spyder crane could fit inside the building.",
    "The torch was separated into flame-and-tube and base-and-balcony pieces.",
  ],
});

beats.push({
  id: "beat-08-across-the-plaza",
  sourceKind: "body-paragraphs",
  sourceId: "paragraphs-17-18",
  section: "Transport",
  title: "Across the plaza into the new home",
  verbatimText: joinParagraphs([17, 18]),
  imageKey: "constructionWorkers",
  visualFocus: "The active marker travels from crane to hydraulic transport and into the museum.",
  readerAction: "Watch the floor route complete the move while the model remains still for comfort.",
  transition: "slow-inspect",
  modelYaw: -18,
  routeProgress: 1,
  focus: { kind: "route", routeStop: "transport", color: colors.sea },
  sourceTextPreservation: "The night-before crane, skates, transport and museum-entry paragraphs are preserved.",
  dataFacts: [
    "The base had to turn on its side and leave with two inches to spare.",
    "The pieces were carried on a hydraulic transport vehicle to guard against bumps.",
    "Aluminum panels in the new museum were removed before the pieces were lowered inside.",
  ],
});

beats.push({
  id: "beat-09-precious-treasure",
  sourceKind: "body-paragraphs",
  sourceId: "paragraphs-19-20",
  section: "Meaning",
  title: "A precious treasure",
  verbatimText: joinParagraphs([19, 20]),
  imageKey: "torchDetail",
  visualFocus: "The full torch returns to center as the route resolves at the museum stop.",
  readerAction: "End with the object centered again and the completed move visible at your feet.",
  transition: "hold-context",
  modelYaw: 0,
  routeProgress: 1,
  focus: { kind: "whole", color: colors.gold },
  sourceTextPreservation: "The final two Doug Phelps quote paragraphs are preserved.",
  dataFacts: [
    "The adaptation closes on the article's distinction between technical difficulty and cultural importance.",
    "The final focus returns to the complete GLB so the object remains the story's anchor.",
  ],
});

const instance = {
  id: `${storySlug}-webxr`,
  title: titleText,
  byline,
  sourceUrl: "https://www.nytimes.com/interactive/2018/11/13/nyregion/statue-of-liberty-torch-ar-ul.html",
  sourceTitle: `${titleText} - The New York Times`,
  assetRoot: `/${sourceRel}`,
  colors,
  assets,
  images,
  assetRoles: [
    "torch_8 GLB: primary object model, normalized to a comfortable museum-viewing scale for desktop and WebXR.",
    "torch_1 and Statue index images: contextual stills for the opening and object-inspection beats.",
    "torch_2, torch_3, torch_4 and torch_5 images: historical references for assembly, exhibition, repair and replacement beats.",
    "torchnew_1, torchnew_2 and torchnew_3 images: supporting visuals for the 2018 move and new museum construction.",
    "Captured HTML metadata and body paragraphs: source of the ordered narration, exact article text and the single WebGL annotation.",
  ],
  routeStops,
  sourceWebglAnnotation: {
    sourceId: "g-webgl-slide",
    modelPath: "torch_8.glb",
    text: webglSlideText,
    role: "Only unique source WebGL annotation; preserved as the scale beat for the GLB inspection.",
  },
  spatialLayout: {
    centralObject: "Torch GLB on a low plinth at viewer height.",
    rightPanel: "One captured source image changes by beat.",
    floorRoute: "A short pedestal-to-museum route shows the planned move without requiring locomotion.",
    xrPanels: "Canvas text panels appear in immersive sessions; desktop uses the HTML HUD.",
  },
  beats,
};

validateAsset(assets.torchModel);
validateAsset(assets.heroImage);
Object.values(images).forEach((image) => validateAsset(image.path));
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(instance, null, 2)}\n`);
console.log(`Wrote ${path.relative(repoRoot, outputPath)} with ${beats.length} beats.`);

function joinParagraphs(indexes) {
  return indexes.map((index) => storyParagraphs[index]).join("\n\n");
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
    .replace(/&rsquo;/g, "\u2019")
    .replace(/&lsquo;/g, "\u2018")
    .replace(/&ldquo;/g, "\u201c")
    .replace(/&rdquo;/g, "\u201d")
    .replace(/&mdash;/g, "\u2014")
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
