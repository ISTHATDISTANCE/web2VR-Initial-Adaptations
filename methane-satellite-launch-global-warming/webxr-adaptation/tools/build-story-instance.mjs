import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const storySlug = "methane-satellite-launch-global-warming";
const sourceRel = `${storySlug}/captures/active`;
const sourceRoot = path.join(repoRoot, sourceRel);
const outputPath = path.join(repoRoot, `${storySlug}/webxr-adaptation/data/story-instance.json`);

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(sourceRoot, relPath), "utf8"));
}

function decodeEntities(value) {
  return value
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function htmlToText(html) {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

function extractParagraphs() {
  const html = fs.readFileSync(path.join(sourceRoot, "html/page.html"), "utf8");
  return [...html.matchAll(/<p\b[\s\S]*?<\/p>/gi)]
    .map((match) => htmlToText(match[0]))
    .filter((text) => text.length > 40)
    .filter((text) => !/^(Advertisement|SKIP ADVERTISEMENT|Share full article)/.test(text));
}

function compactParagraphs(paragraphs, indexes) {
  return indexes.map((index) => paragraphs[index]).filter(Boolean).join("\n\n");
}

const structure = readJson("metadata/story_structure_candidates.json");
const manifest = readJson("metadata/asset_manifest.json");
const paragraphs = extractParagraphs();

const title = "Tracking an Invisible Climate Menace From 360 Miles Above";
const byline = "By Malika Khurana and Hiroko Tabuchi\nMarch 3, 2024";
const threebirdIds = ["headline-slide", "first-slide", "slide-2", "slide-3", "slide-4"];

function threebirdAnnotationById(id) {
  const slide = structure.slides.find((candidate) => {
    const className = candidate.attributes?.class || "";
    return candidate.attributes?.id === id && className.includes("g-annotation");
  });
  if (!slide) {
    throw new Error(`Missing threebird annotation: ${id}`);
  }
  return slide.text;
}

const sites = {
  texas: {
    id: "texas",
    name: "Texas oil and gas sites",
    lat: 31.7,
    lon: -102.1,
    role: "The story opens with E.D.F. research across Texas finding methane leaks faster than company disclosures.",
  },
  permian: {
    id: "permian",
    name: "Permian Basin",
    lat: 31.9,
    lon: -103.4,
    role: "Representative oil and gas basin used for the leak-finding beat.",
  },
  gulf: {
    id: "gulf",
    name: "Persian Gulf production",
    lat: 25.4,
    lon: 51.2,
    role: "Illustrative global oil and gas production region within MethaneSAT's intended coverage.",
  },
  northSea: {
    id: "northSea",
    name: "North Sea platforms",
    lat: 57.4,
    lon: 2.2,
    role: "Illustrative offshore oil and gas source region.",
  },
  nigeria: {
    id: "nigeria",
    name: "Niger Delta",
    lat: 5.2,
    lon: 6.5,
    role: "Illustrative oil and gas source region for global methane accountability.",
  },
  turkmenistan: {
    id: "turkmenistan",
    name: "Central Asia gas fields",
    lat: 39.1,
    lon: 58.5,
    role: "Illustrative gas field region used to show broad global scanning.",
  },
  alberta: {
    id: "alberta",
    name: "Western Canada production",
    lat: 55.0,
    lon: -114.0,
    role: "Illustrative North American production region for methane monitoring.",
  },
  landfill: {
    id: "landfill",
    name: "Landfills and agriculture",
    lat: 40.0,
    lon: -88.0,
    role: "Secondary methane sources mentioned in the article but outside the oil and gas focus of the mission.",
  },
};

const threebirdBeats = [
  {
    id: "beat-00-headline-slide",
    sourceKind: "threebird-annotation",
    sourceId: "headline-slide",
    section: "Threebird Intro",
    title,
    verbatimText: `${title}\n\n${byline}`,
    focusSites: ["texas", "gulf", "northSea", "nigeria", "turkmenistan", "alberta"],
    targetSite: "texas",
    visualMode: "model-overview",
    sceneMode: "model-title",
    modelFocus: "whole-satellite",
    componentLabels: [
      {
        id: "gas-sensor-housing",
        text: "Gas sensor housing",
        nodeName: "mSat_reduced_uni_body_reduced",
        role: "Original threebird marker naming the sensor housing on the satellite body.",
      },
    ],
    readerAction: "Start with the large MethaneSAT model; no locomotion required.",
    transition: "fade-in",
    orbitProgress: 0.02,
    dataFacts: [
      "This beat is sourced from the threebird headline slide, which drives the original 3D intro.",
      "The MethaneSAT GLB is the canonical satellite asset for the adaptation.",
      "The model is staged large before the story moves into orbit and global context.",
    ],
  },
  {
    id: "beat-01-first-slide-eye-in-the-sky",
    sourceKind: "threebird-annotation",
    sourceId: "first-slide",
    section: "Threebird Intro",
    title: "A new eye in the sky",
    verbatimText: threebirdAnnotationById("first-slide"),
    focusSites: ["texas", "gulf", "northSea", "nigeria", "turkmenistan", "alberta"],
    targetSite: "texas",
    visualMode: "model-eye",
    sceneMode: "model-eye",
    modelFocus: "whole-satellite",
    componentLabels: [
      {
        id: "gas-sensor-housing",
        text: "Gas sensor housing",
        nodeName: "mSat_reduced_uni_body_reduced",
        role: "Original marker showing that the 3D model is an instrument, not decorative spacecraft art.",
      },
    ],
    readerAction: "Use the full model as the visual focus for the invisible-gas premise.",
    transition: "same-focus-intensify",
    orbitProgress: 0.08,
    dataFacts: [
      "The first threebird text introduces methane as invisible, potent and dangerously warming the world.",
      "This is main narrative copy, not caption or supporting text.",
      "The large model preserves the original scroll-driven 3D reveal.",
    ],
  },
  {
    id: "beat-02-slide-2-infrared-sensor",
    sourceKind: "threebird-annotation",
    sourceId: "slide-2",
    section: "Threebird Intro",
    title: "High-resolution infrared sensing",
    verbatimText: threebirdAnnotationById("slide-2"),
    focusSites: ["texas"],
    targetSite: "texas",
    visualMode: "sensor-beam",
    sceneMode: "model-infrared",
    modelFocus: "infrared-sensor",
    componentLabels: [
      {
        id: "infrared-sensor",
        text: "Infrared sensor",
        nodeName: "methaneSAT-ray",
        role: "Original marker tied to the sensor beam and the highlighted infrared-sensor narration.",
      },
    ],
    readerAction: "Follow the scan beam from the model toward the Earth surface.",
    transition: "same-focus-intensify",
    orbitProgress: 0.16,
    dataFacts: [
      "The original slide highlights the words high-resolution infrared sensor.",
      "The GLB includes a named methaneSAT-ray mesh that can stand in for the scan path.",
      "This beat connects model anatomy to the global leak-detection claim.",
    ],
  },
  {
    id: "beat-03-slide-3-spectrometer",
    sourceKind: "threebird-annotation",
    sourceId: "slide-3",
    section: "Threebird Intro",
    title: "The spectrometer reads reflected light",
    verbatimText: threebirdAnnotationById("slide-3"),
    focusSites: ["texas"],
    targetSite: "texas",
    visualMode: "spectrometer",
    sceneMode: "model-spectrometer",
    modelFocus: "spectrometer",
    componentLabels: [
      {
        id: "spectrometer",
        text: "Spectrometer",
        nodeName: "mSat_reduced_uni_spectros_reduced",
        role: "Original marker and highlighted term explaining how reflected light becomes methane measurement.",
      },
    ],
    readerAction: "Hold the model close while the spectrometer label anchors the measurement explanation.",
    transition: "same-focus-intensify",
    orbitProgress: 0.24,
    dataFacts: [
      "The original slide highlights the word spectrometer.",
      "The GLB exposes a named spectrometer node for direct component labeling.",
      "This beat preserves the causal link between reflected light and methane calculation.",
    ],
  },
  {
    id: "beat-04-slide-4-public-data",
    sourceKind: "threebird-annotation",
    sourceId: "slide-4",
    section: "Threebird Intro",
    title: "The data is beamed down and made public",
    verbatimText: threebirdAnnotationById("slide-4"),
    focusSites: ["texas", "gulf", "northSea", "nigeria", "turkmenistan", "alberta"],
    targetSite: "northSea",
    visualMode: "downlink",
    sceneMode: "model-downlink",
    modelFocus: "data-downlink",
    componentLabels: [
      {
        id: "infrared-sensor",
        text: "Infrared sensor",
        nodeName: "methaneSAT-ray",
        role: "Sensor output becomes the public emissions picture described by the slide.",
      },
      {
        id: "spectrometer",
        text: "Spectrometer",
        nodeName: "mSat_reduced_uni_spectros_reduced",
        role: "The spectrometer reading is the measurement source for the downlinked data.",
      },
    ],
    readerAction: "Watch the scan line become the public-data downlink.",
    transition: "same-focus-intensify",
    orbitProgress: 0.32,
    dataFacts: [
      "The fourth threebird slide turns instrument sensing into public accountability.",
      "This is the bridge from the 3D intro to the article body about leaks and responsibility.",
      "The adaptation shows both the scan path and the blue data downlink.",
    ],
  },
];

threebirdIds.forEach((id) => threebirdAnnotationById(id));

const bodyBeats = [
  {
    id: "beat-05-texas-leaks-become-global-question",
    sourceKind: "article-body",
    sourceParagraphs: [5, 6, 7, 8, 9, 10],
    section: "Origin",
    title: "Texas leaks become a global question",
    verbatimText: compactParagraphs(paragraphs, [5, 6, 7, 8, 9, 10]),
    focusSites: ["texas", "permian"],
    targetSite: "texas",
    visualMode: "leak-discovery",
    sceneMode: "orbit-leak-discovery",
    modelFocus: "orbiting-satellite",
    componentLabels: [],
    readerAction: "Watch the local plume widen into the global orbit path.",
    transition: "ease-rotation",
    orbitProgress: 0.42,
    dataFacts: [
      "E.D.F. began from field research across Texas oil and gas sites.",
      "The project grew into a satellite effort after the team asked whether similar leaks were happening worldwide.",
      "The article describes about 70 scientists and engineers and about $88 million raised.",
    ],
  },
  {
    id: "beat-06-why-methane-matters",
    sourceKind: "article-body",
    sourceParagraphs: [11, 12, 13, 14],
    section: "Climate Risk",
    title: "Why an invisible gas is a climate threat",
    verbatimText: compactParagraphs(paragraphs, [11, 12, 13, 14]),
    focusSites: ["texas", "gulf", "northSea", "nigeria", "turkmenistan", "alberta", "landfill"],
    targetSite: "gulf",
    visualMode: "heat-blanket",
    sceneMode: "orbit-heat-blanket",
    modelFocus: "orbiting-satellite",
    componentLabels: [],
    readerAction: "Use the plume markers as anchors while the atmosphere shell intensifies.",
    transition: "fade-dissolve",
    orbitProgress: 0.5,
    dataFacts: [
      "The story explains methane as colorless, odorless and leak-prone.",
      "It notes methane traps more than 80 times as much heat as carbon dioxide in its first 20 years.",
      "The article says human-caused methane emissions are responsible for up to 30 percent of current warming.",
    ],
  },
  {
    id: "beat-07-how-the-spectrometer-sees",
    sourceKind: "article-body",
    sourceParagraphs: [15, 16],
    section: "Instrument",
    title: "How reflected light becomes a methane reading",
    verbatimText: compactParagraphs(paragraphs, [15, 16]),
    focusSites: ["texas"],
    targetSite: "texas",
    visualMode: "sensor-beam",
    sceneMode: "orbit-sensor-beam",
    modelFocus: "orbiting-satellite",
    componentLabels: [],
    readerAction: "Follow the scan line from the satellite to the Earth-facing target.",
    transition: "same-focus-intensify",
    orbitProgress: 0.58,
    dataFacts: [
      "The washing-machine-sized satellite carries precision instruments.",
      "The spectrometer uses light reflected from Earth's surface to calculate methane in a slice of atmosphere.",
      "The article contrasts MethaneSAT's middle-ground approach with satellites that are wider and lower resolution or narrower and target-specific.",
    ],
  },
  {
    id: "beat-08-bifocals-wide-and-specific",
    sourceKind: "article-body",
    sourceParagraphs: [17, 18, 20],
    section: "Coverage",
    title: "Bifocals for smaller leaks and superemitters",
    verbatimText: compactParagraphs(paragraphs, [17, 18, 20]),
    focusSites: ["texas", "gulf", "northSea", "nigeria", "turkmenistan", "alberta"],
    targetSite: "turkmenistan",
    visualMode: "wide-scan",
    sceneMode: "orbit-wide-scan",
    modelFocus: "orbiting-satellite",
    componentLabels: [],
    readerAction: "Compare the wide field-of-view footprint with the individual plume markers.",
    transition: "ease-rotation",
    orbitProgress: 0.66,
    dataFacts: [
      "MethaneSAT can detect changes as small as three parts per billion, according to E.D.F. scientists.",
      "The field of view is about 125 miles by 125 miles.",
      "The mission aims to see about 80 to 90 percent of global oil and gas production during daily 15 rotations.",
    ],
  },
  {
    id: "beat-09-public-data-and-accountability",
    sourceKind: "article-body",
    sourceParagraphs: [19, 21, 22, 23, 24, 25],
    section: "Accountability",
    title: "Public data turns detection into pressure",
    verbatimText: compactParagraphs(paragraphs, [19, 21, 22, 23, 24, 25]),
    focusSites: ["texas", "gulf", "northSea", "nigeria", "turkmenistan", "alberta"],
    targetSite: "northSea",
    visualMode: "downlink",
    sceneMode: "orbit-downlink",
    modelFocus: "orbiting-satellite",
    componentLabels: [],
    readerAction: "Open Data to see how the beat connects sensor readings to public accountability.",
    transition: "fade-dissolve",
    orbitProgress: 0.78,
    dataFacts: [
      "The article says Google cloud-computing and A.I. technology will support analysis.",
      "Data is intended for Google Earth Engine and public access.",
      "The accountability question is whether producers and regulators act on the leak information.",
    ],
  },
  {
    id: "beat-10-north-star-emissions-down",
    sourceKind: "article-body",
    sourceParagraphs: [27, 28, 29],
    section: "Outcome",
    title: "The measure of success is emissions going down",
    verbatimText: compactParagraphs(paragraphs, [27, 28, 29]),
    focusSites: ["texas", "gulf", "northSea", "nigeria", "turkmenistan", "alberta", "landfill"],
    targetSite: "landfill",
    visualMode: "reduction",
    sceneMode: "orbit-reduction",
    modelFocus: "orbiting-satellite",
    componentLabels: [],
    readerAction: "End on the reduced-plume view, with the same source regions still visible.",
    transition: "same-focus-intensify",
    orbitProgress: 0.88,
    dataFacts: [
      "The article distinguishes oil and gas leaks from harder methane sources such as agriculture and landfills.",
      "It reports estimates that a concerted methane effort could reduce methane emissions by up to 57 percent by 2030.",
      "Dr. Hamburg frames success as whether emissions go down.",
    ],
  },
];

const beats = [...threebirdBeats, ...bodyBeats];

const instance = {
  id: "methane-satellite-launch-global-warming-webxr",
  title,
  sourceUrl: structure.story_url || manifest[0]?.story_url || "https://www.nytimes.com/interactive/2024/03/03/climate/methane-satellite-launch-global-warming.html",
  sourceTitle: structure.title || "How MethaneSAT Will Track an Invisible Climate Menace From Space - The New York Times",
  assetRoot: `/${sourceRel}`,
  colors: {
    methane: "#7be495",
    scan: "#f3d86b",
    downlink: "#58b8ff",
    warning: "#ff8b55",
    atmosphere: "#9af2ff",
    neutral: "#f7f1e5",
  },
  assets: {
    satelliteModel: "models/methaneSAT_VRspec-7fb414f05a0c.glb",
    earthTexture: "textures/epic_1b_20240227022435_crop-f779f03ea6dc.png",
    heroImage: "textures/2024-02-20-methanesat-3d-index-videoSixteenByNine3000-abd63ec6e3b4.jpg",
    socialImage: "textures/2024-02-20-methanesat-3d-index-facebookJumbo-a6909fcbff1a.jpg",
  },
  assetRoles: [
    "MethaneSAT GLB: primary model for the first five threebird beats, then the orbiting satellite for body beats.",
    "NASA EPIC Earth image: texture for the globe, preserving the source story's Earth-from-space framing.",
    "NYT index stills: retained as captured assets and available for fallback/reference imagery.",
    "Threebird annotation metadata: preserves the original scroll-driven intro narration and component labels.",
    "Source metadata JSON: used to preserve the story title, URL and captured asset provenance.",
  ],
  modelNodes: [
    "mSat_reduced_uni_body_reduced",
    "mSat_reduced_uni_bus_reduced",
    "mSat_reduced_uni_spectros_reduced",
    "mSat_reduced_uni_wings_skin7",
    "methaneSAT-ray",
  ],
  sites,
  beats,
  generatedAt: new Date().toISOString(),
};

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(instance, null, 2)}\n`);
console.log(`Wrote ${path.relative(repoRoot, outputPath)} with ${beats.length} beats.`);
