import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const sourceRel = "global-migration/captures/active";
const sourceRoot = path.join(repoRoot, sourceRel);
const outputPath = path.join(repoRoot, "global-migration/webxr-adaptation/data/story-instance.json");

const colors = {
  inflow: "#3da5ff",
  outflow: "#ff7a45",
  legal: "#f2d06b",
  shock: "#ff4d5a",
  reverse: "#9b7cff",
  neutral: "#f6efe0",
};

const sectionBySlide = [
  { range: [1, 5], section: "Immigration to the United States is exceptional" },
  { range: [6, 12], section: "Sudden migration is an adaptation to intolerable conditions" },
  { range: [13, 21], section: "Most migration is regular and legal" },
  { range: [22, 28], section: "Migration is a ladder" },
  { range: [29, 33], section: "Migration patterns are rooted in colonial history" },
  { range: [34, 37], section: "Migration has two faces" },
];

const beatSpecs = {
  0: {
    section: "Opening",
    focusCountries: [],
    focusCorridors: [
      ["MX", "US"],
      ["UA", "PL"],
      ["IN", "AE"],
      ["MM", "TH"],
      ["BD", "SA"],
      ["PK", "SA"],
      ["UA", "DE"],
      ["IN", "SA"],
    ],
    yearRange: [2019, 2022],
    visualMode: "global-faint",
    transition: "fade-in",
  },
  1: {
    focusCountries: ["US", "MX", "CO", "IN", "GT", "NI", "HN", "VE", "EC", "PE", "BR", "DO", "SV"],
    focusCorridors: [
      ["MX", "US"],
      ["CO", "US"],
      ["IN", "US"],
      ["GT", "US"],
      ["NI", "US"],
      ["HN", "US"],
      ["VE", "US"],
      ["EC", "US"],
      ["PE", "US"],
      ["BR", "US"],
    ],
    yearRange: [2022, 2022],
    visualMode: "net-recipient",
    transition: "ease-rotation",
  },
  2: {
    focusCountries: ["US", "MX", "CO", "GT", "NI", "HN", "VE", "EC", "PE", "BR", "DO", "SV", "CR", "PA", "BO", "PY", "UY", "GY", "BZ"],
    focusCorridors: [
      ["MX", "US"],
      ["CO", "US"],
      ["GT", "US"],
      ["NI", "US"],
      ["HN", "US"],
      ["VE", "US"],
      ["EC", "US"],
      ["PE", "US"],
      ["BR", "US"],
      ["DO", "US"],
      ["SV", "US"],
    ],
    yearRange: [2022, 2022],
    visualMode: "corridor-focus",
    transition: "ease-rotation",
  },
  3: {
    focusCountries: ["US", "MX", "CO", "GT", "NI", "HN", "VE", "EC", "PE", "BR", "DO", "SV", "IN", "JP", "PH", "KR", "GB", "DE", "ES"],
    focusCorridors: [
      ["MX", "US"],
      ["CO", "US"],
      ["IN", "US"],
      ["GT", "US"],
      ["NI", "US"],
      ["HN", "US"],
      ["VE", "US"],
      ["JP", "US"],
      ["PH", "US"],
      ["GB", "US"],
      ["DE", "US"],
      ["ES", "US"],
    ],
    yearRange: [2022, 2022],
    visualMode: "regional-share",
    transition: "ease-rotation",
  },
  4: {
    focusCountries: ["US", "IN", "JP", "PH", "KR"],
    focusCorridors: [
      ["IN", "US"],
      ["JP", "US"],
      ["PH", "US"],
      ["KR", "US"],
    ],
    yearRange: [2022, 2022],
    visualMode: "corridor-focus",
    transition: "ease-rotation",
  },
  5: {
    focusCountries: ["US", "GB", "DE", "ES"],
    focusCorridors: [
      ["GB", "US"],
      ["DE", "US"],
      ["ES", "US"],
    ],
    yearRange: [2022, 2022],
    visualMode: "corridor-focus",
    transition: "ease-rotation",
  },
  6: {
    focusCountries: ["UA", "RU", "MM", "AF", "PL", "DE", "TH", "MY", "PK", "US", "TR"],
    focusCorridors: [
      ["UA", "PL"],
      ["UA", "DE"],
      ["RU", "AM"],
      ["RU", "GE"],
      ["MM", "TH"],
      ["MM", "MY"],
      ["AF", "PK"],
      ["AF", "US"],
      ["AF", "TR"],
    ],
    yearRange: [2019, 2022],
    visualMode: "shock-overview",
    transition: "fade-dissolve",
  },
  7: {
    focusCountries: ["UA", "PL", "DE", "CZ", "US"],
    focusCorridors: [
      ["UA", "PL"],
      ["UA", "DE"],
      ["UA", "CZ"],
      ["UA", "US"],
    ],
    yearRange: [2019, 2019],
    visualMode: "shock-baseline",
    transition: "ease-rotation",
  },
  8: {
    focusCountries: ["UA", "PL", "DE", "CZ", "US", "GB", "IT", "FR", "ES", "NL", "CA", "CH", "AT", "IE", "SK", "BE"],
    focusCorridors: [
      ["UA", "PL"],
      ["UA", "DE"],
      ["UA", "CZ"],
      ["UA", "US"],
      ["UA", "GB"],
      ["UA", "IT"],
      ["UA", "FR"],
      ["UA", "ES"],
      ["UA", "NL"],
      ["UA", "CA"],
    ],
    yearRange: [2022, 2022],
    visualMode: "shock-outflow",
    transition: "same-focus-intensify",
  },
  9: {
    focusCountries: ["RU", "AM", "GE", "UZ", "IL", "TR"],
    focusCorridors: [
      ["RU", "AM"],
      ["RU", "GE"],
      ["RU", "UZ"],
      ["RU", "IL"],
      ["RU", "TR"],
    ],
    yearRange: [2019, 2019],
    visualMode: "shock-baseline",
    transition: "fade-dissolve",
  },
  10: {
    focusCountries: ["RU", "UZ", "AM", "GE", "KG", "TR", "TJ", "US", "IL", "AZ", "DE", "KZ"],
    focusCorridors: [
      ["RU", "UZ"],
      ["RU", "AM"],
      ["RU", "GE"],
      ["RU", "KG"],
      ["RU", "TR"],
      ["RU", "TJ"],
      ["RU", "US"],
      ["RU", "IL"],
      ["RU", "AZ"],
      ["RU", "DE"],
    ],
    yearRange: [2022, 2022],
    visualMode: "shock-outflow",
    transition: "same-focus-intensify",
  },
  11: {
    focusCountries: ["MM", "TH", "MY", "CN"],
    focusCorridors: [
      ["MM", "TH"],
      ["MM", "MY"],
    ],
    yearRange: [2022, 2022],
    visualMode: "shock-outflow",
    transition: "fade-dissolve",
  },
  12: {
    focusCountries: ["AF", "PK", "US", "TR"],
    focusCorridors: [
      ["AF", "PK"],
      ["AF", "US"],
      ["AF", "TR"],
    ],
    yearRange: [2021, 2021],
    monthRange: ["2021-09-01", "2021-11-01"],
    visualMode: "monthly-spike",
    transition: "fade-dissolve",
  },
  13: {
    focusCountries: ["FR", "DE", "ES", "IT", "PT", "AR", "BR", "PY", "UY", "AE", "IN", "BD", "PK", "PH"],
    focusCorridors: [
      ["PL", "DE"],
      ["RO", "DE"],
      ["PY", "AR"],
      ["UY", "AR"],
      ["IN", "AE"],
      ["BD", "SA"],
      ["PK", "SA"],
      ["PH", "AE"],
    ],
    yearRange: [2022, 2022],
    visualMode: "legal-ribbons",
    transition: "fade-dissolve",
  },
  14: {
    focusCountries: ["FR", "DE", "ES", "IT", "PT", "PL", "RO", "NL", "BE"],
    focusCorridors: [
      ["PL", "DE"],
      ["RO", "DE"],
      ["IT", "DE"],
      ["ES", "FR"],
      ["PT", "FR"],
      ["BE", "FR"],
    ],
    yearRange: [2022, 2022],
    visualMode: "legal-ribbons",
    transition: "ease-rotation",
  },
  15: {
    focusCountries: ["AR", "BR", "PY", "UY"],
    focusCorridors: [
      ["PY", "AR"],
      ["UY", "AR"],
      ["BR", "AR"],
      ["AR", "BR"],
    ],
    yearRange: [2022, 2022],
    visualMode: "legal-ribbons",
    transition: "ease-rotation",
  },
  16: {
    focusCountries: ["NG", "GH", "CI", "SN", "KE", "ZA", "ML", "BF"],
    focusCorridors: [
      ["BF", "CI"],
      ["ML", "CI"],
      ["GH", "NG"],
      ["KE", "ZA"],
      ["NG", "GH"],
    ],
    yearRange: [2022, 2022],
    visualMode: "policy-goal",
    transition: "ease-rotation",
  },
  17: {
    focusCountries: ["AE", "IN", "BD", "PK", "PH", "EG"],
    focusCorridors: [
      ["IN", "AE"],
      ["BD", "AE"],
      ["PK", "AE"],
      ["PH", "AE"],
      ["EG", "AE"],
    ],
    yearRange: [2022, 2022],
    visualMode: "labor-magnet",
    transition: "fade-dissolve",
  },
  18: {
    focusCountries: ["AE", "SA", "IN", "BD", "PK", "PH", "EG"],
    focusCorridors: [
      ["IN", "AE"],
      ["BD", "AE"],
      ["PK", "AE"],
      ["IN", "SA"],
      ["BD", "SA"],
      ["PK", "SA"],
      ["PH", "AE"],
    ],
    yearRange: [2022, 2022],
    visualMode: "labor-ribbons",
    transition: "same-focus-intensify",
  },
  19: {
    focusCountries: ["PH", "AE", "SA", "US", "CA", "GB"],
    focusCorridors: [
      ["PH", "AE"],
      ["PH", "SA"],
      ["PH", "US"],
      ["PH", "CA"],
      ["PH", "GB"],
    ],
    yearRange: [2022, 2022],
    visualMode: "source-country",
    transition: "fade-dissolve",
  },
  20: {
    focusCountries: ["PH", "AE", "SA", "QA", "KW"],
    focusCorridors: [
      ["PH", "AE"],
      ["PH", "SA"],
      ["PH", "QA"],
      ["PH", "KW"],
    ],
    yearRange: [2022, 2022],
    visualMode: "source-country",
    transition: "same-focus-intensify",
  },
  21: {
    focusCountries: ["PH", "US", "CA", "GB", "AE", "SA", "IT", "ES"],
    focusCorridors: [
      ["PH", "US"],
      ["PH", "CA"],
      ["PH", "GB"],
      ["PH", "AE"],
      ["PH", "SA"],
      ["PH", "IT"],
      ["PH", "ES"],
    ],
    yearRange: [2022, 2022],
    visualMode: "remittance-network",
    transition: "same-focus-intensify",
  },
  22: {
    focusCountries: ["EC", "VE", "CL", "ES", "US", "CA", "TR", "DE", "FR", "NL"],
    focusCorridors: [
      ["EC", "CL"],
      ["VE", "CL"],
      ["CL", "ES"],
      ["CL", "US"],
      ["TR", "DE"],
      ["TR", "FR"],
      ["TR", "NL"],
    ],
    yearRange: [2022, 2022],
    visualMode: "ladder-chain",
    transition: "fade-dissolve",
  },
  23: {
    focusCountries: ["CL", "EC", "VE"],
    focusCorridors: [
      ["EC", "CL"],
      ["VE", "CL"],
    ],
    yearRange: [2022, 2022],
    visualMode: "ladder-destination",
    transition: "ease-rotation",
  },
  24: {
    focusCountries: ["EC", "VE", "CL"],
    focusCorridors: [
      ["EC", "CL"],
      ["VE", "CL"],
    ],
    yearRange: [2022, 2022],
    visualMode: "ladder-destination",
    transition: "same-focus-intensify",
  },
  25: {
    focusCountries: ["CL", "ES", "US", "CA", "GB", "DE"],
    focusCorridors: [
      ["CL", "ES"],
      ["CL", "US"],
      ["CL", "CA"],
      ["CL", "GB"],
      ["CL", "DE"],
    ],
    yearRange: [2022, 2022],
    visualMode: "ladder-source",
    transition: "same-focus-intensify",
  },
  26: {
    focusCountries: ["TR", "SY", "IQ", "AF", "EG", "DE", "FR", "NL"],
    focusCorridors: [
      ["SY", "TR"],
      ["IQ", "TR"],
      ["AF", "TR"],
      ["EG", "TR"],
      ["TR", "DE"],
      ["TR", "FR"],
      ["TR", "NL"],
    ],
    yearRange: [2022, 2022],
    visualMode: "gateway",
    transition: "fade-dissolve",
  },
  27: {
    focusCountries: ["TR", "SY", "IQ", "AF", "EG", "SD"],
    focusCorridors: [
      ["SY", "TR"],
      ["IQ", "TR"],
      ["AF", "TR"],
      ["EG", "TR"],
      ["SD", "TR"],
    ],
    yearRange: [2022, 2022],
    visualMode: "gateway-inflow",
    transition: "same-focus-intensify",
  },
  28: {
    focusCountries: ["TR", "DE", "FR", "NL"],
    focusCorridors: [
      ["TR", "DE"],
      ["TR", "FR"],
      ["TR", "NL"],
    ],
    yearRange: [2022, 2022],
    visualMode: "gateway-outflow",
    transition: "same-focus-intensify",
  },
  29: {
    focusCountries: ["GB", "PT", "FR", "ES", "IN", "BR", "NG", "AO", "CV", "TN", "DZ", "MA", "HK"],
    focusCorridors: [
      ["IN", "GB"],
      ["NG", "GB"],
      ["HK", "GB"],
      ["BR", "PT"],
      ["AO", "PT"],
      ["CV", "PT"],
      ["TN", "FR"],
      ["DZ", "FR"],
      ["MA", "FR"],
    ],
    yearRange: [2022, 2022],
    visualMode: "historical-ties",
    transition: "fade-dissolve",
  },
  30: {
    focusCountries: ["GB", "IN", "NG", "HK"],
    focusCorridors: [
      ["IN", "GB"],
      ["NG", "GB"],
      ["HK", "GB"],
    ],
    yearRange: [2022, 2022],
    visualMode: "historical-ties",
    transition: "ease-rotation",
  },
  31: {
    focusCountries: ["PT", "BR", "AO", "CV"],
    focusCorridors: [
      ["BR", "PT"],
      ["AO", "PT"],
      ["CV", "PT"],
    ],
    yearRange: [2022, 2022],
    visualMode: "historical-ties",
    transition: "ease-rotation",
  },
  32: {
    focusCountries: ["FR", "UA", "TN", "DZ", "MA"],
    focusCorridors: [
      ["UA", "FR"],
      ["TN", "FR"],
      ["DZ", "FR"],
      ["MA", "FR"],
    ],
    yearRange: [2022, 2022],
    visualMode: "historical-ties",
    transition: "ease-rotation",
  },
  33: {
    focusCountries: ["ES", "CO", "VE", "EC", "PE", "AR", "MX"],
    focusCorridors: [
      ["CO", "ES"],
      ["VE", "ES"],
      ["EC", "ES"],
      ["PE", "ES"],
      ["AR", "ES"],
      ["MX", "ES"],
    ],
    yearRange: [2022, 2022],
    visualMode: "policy-labor",
    transition: "ease-rotation",
  },
  34: {
    focusCountries: ["US", "MX", "AE", "IN", "CO", "VE"],
    focusCorridors: [
      ["MX", "US"],
      ["US", "MX"],
      ["IN", "AE"],
      ["AE", "IN"],
      ["CO", "VE"],
      ["VE", "CO"],
    ],
    yearRange: [2019, 2022],
    visualMode: "bidirectional",
    transition: "fade-dissolve",
  },
  35: {
    focusCountries: ["AE", "IN", "PK", "PH"],
    focusCorridors: [
      ["IN", "AE"],
      ["AE", "IN"],
      ["PK", "AE"],
      ["AE", "PK"],
      ["PH", "AE"],
      ["AE", "PH"],
    ],
    yearRange: [2020, 2020],
    monthRange: ["2020-04-01", "2020-11-01"],
    visualMode: "reverse-flow",
    transition: "fade-dissolve",
  },
  36: {
    focusCountries: ["JP", "KR", "PH", "US", "BR"],
    focusCorridors: [
      ["KR", "JP"],
      ["JP", "KR"],
      ["PH", "JP"],
      ["JP", "US"],
      ["US", "JP"],
      ["BR", "JP"],
    ],
    yearRange: [2020, 2021],
    visualMode: "reverse-flow",
    transition: "fade-dissolve",
  },
  37: {
    focusCountries: ["US", "MX", "BR", "CO", "AR", "PE", "VE", "CL", "EC", "GT", "HN", "NI", "SV"],
    focusCorridors: [
      ["MX", "US"],
      ["US", "MX"],
      ["BR", "US"],
      ["US", "BR"],
      ["CO", "US"],
      ["US", "CO"],
      ["AR", "US"],
      ["US", "AR"],
      ["PE", "US"],
      ["US", "PE"],
      ["VE", "US"],
      ["US", "VE"],
      ["CL", "US"],
      ["US", "CL"],
      ["EC", "US"],
      ["US", "EC"],
    ],
    yearRange: [2020, 2020],
    monthRange: ["2020-05-01", "2020-07-01"],
    visualMode: "reverse-flow",
    transition: "same-focus-intensify",
  },
};

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(sourceRoot, relPath), "utf8"));
}

function normalizeWhitespace(value) {
  return value.replace(/\s+/g, " ").trim();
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
  return normalizeWhitespace(
    decodeEntities(
      html
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " "),
    ),
  );
}

function getIntroText() {
  const page = fs.readFileSync(path.join(sourceRoot, "html/page.html"), "utf8");
  const text = htmlToText(page);
  const title = "To Understand Global Migration, You Have to See It First";
  const deck = "New estimates based on location data from Meta reveal a picture of humanity in motion.";
  const byline = "By Kathleen Kingsbury Opinion Editor April 17, 2025";
  const start = text.indexOf("The human species is on the move.");
  const end = text.indexOf("Explore the full interactive map Explore the full interactive map");
  const introBody = start >= 0 && end > start ? text.slice(start, end).trim() : "";
  return [title, deck, byline, introBody].filter(Boolean).join("\n\n");
}

function sectionForSlide(index) {
  const found = sectionBySlide.find(({ range }) => index >= range[0] && index <= range[1]);
  return found ? found.section : "Opening";
}

function corridor(from, to) {
  return { from, to };
}

function codeSetFromSpecs() {
  const codes = new Set();
  Object.values(beatSpecs).forEach((spec) => {
    spec.focusCountries?.forEach((code) => codes.add(code));
    spec.focusCorridors?.forEach(([from, to]) => {
      codes.add(from);
      codes.add(to);
    });
  });
  return codes;
}

function loadCountries() {
  const rows = readJson("data/country-data-2-17677952f308.json");
  const fallbackRows = readJson("data/country-data-dcb172f97d92.json");
  const countries = {};
  [...fallbackRows, ...rows].forEach(([code, name, lat, lon], index) => {
    countries[code] = { code, name, lat, lon, index };
  });
  return countries;
}

function readCsvRows(relPath, onRow) {
  const csv = fs.readFileSync(path.join(sourceRoot, relPath), "utf8");
  const lines = csv.trim().split(/\r?\n/);
  const headers = lines[0].split(",");
  for (const line of lines.slice(1)) {
    const parts = line.split(",");
    const row = {};
    headers.forEach((header, index) => {
      row[header] = parts[index];
    });
    onRow(row);
  }
}

function keyFor(from, to) {
  return `${from}>${to}`;
}

function buildFlowSummaries(requiredCorridors) {
  const required = new Set(requiredCorridors.map(({ from, to }) => keyFor(from, to)));
  const yearly = new Map();
  const monthly = new Map();
  const uaeMonthlyNet2020 = new Map();

  readCsvRows("data/all-49f294fda013.csv", (row) => {
    const value = Number(row.num_migrants);
    const key = keyFor(row.country_from, row.country_to);
    if (required.has(key)) {
      const yearlyKey = `${key}:${row.year}`;
      yearly.set(yearlyKey, (yearly.get(yearlyKey) || 0) + value);
      const monthlyKey = `${key}:${row.date}`;
      monthly.set(monthlyKey, (monthly.get(monthlyKey) || 0) + value);
    }
    if (row.year === "2020" && (row.country_from === "AE" || row.country_to === "AE")) {
      const netValue = (row.country_to === "AE" ? value : 0) - (row.country_from === "AE" ? value : 0);
      uaeMonthlyNet2020.set(row.date, (uaeMonthlyNet2020.get(row.date) || 0) + netValue);
    }
  });

  return { yearly, monthly, uaeMonthlyNet2020 };
}

function corridorSummaries(corridors, yearRange, monthRange, flowSummaries, countries) {
  return corridors.map(({ from, to }) => {
    let total = 0;
    for (let year = yearRange[0]; year <= yearRange[1]; year += 1) {
      total += flowSummaries.yearly.get(`${keyFor(from, to)}:${year}`) || 0;
    }
    const monthlyValues = monthRange
      ? [...flowSummaries.monthly.entries()]
          .filter(([key]) => key.startsWith(`${keyFor(from, to)}:`))
          .map(([key, value]) => ({ date: key.split(":").at(-1), value }))
          .filter(({ date }) => date >= monthRange[0] && date <= monthRange[1])
      : [];
    return {
      from,
      to,
      fromName: countries[from]?.name || from,
      toName: countries[to]?.name || to,
      total,
      monthlyValues,
    };
  });
}

function focusPointForCodes(codes, countries) {
  const points = codes.map((code) => countries[code]).filter(Boolean);
  if (!points.length) return { lat: 12, lon: 0 };
  const lat = points.reduce((sum, country) => sum + country.lat, 0) / points.length;
  const lon = points.reduce((sum, country) => sum + country.lon, 0) / points.length;
  return { lat: Number(lat.toFixed(3)), lon: Number(lon.toFixed(3)) };
}

function buildBeats(storyStructure, flowSummaries, countries) {
  const introSpec = beatSpecs[0];
  const introCorridors = introSpec.focusCorridors.map(([from, to]) => corridor(from, to));
  const beats = [
    {
      id: "beat-00-opening",
      sourceSlideIndex: 0,
      section: introSpec.section,
      title: "Opening",
      verbatimText: getIntroText(),
      focusCountries: introSpec.focusCountries,
      focusCorridors: corridorSummaries(introCorridors, introSpec.yearRange, introSpec.monthRange, flowSummaries, countries),
      yearRange: introSpec.yearRange,
      monthRange: introSpec.monthRange || null,
      visualMode: introSpec.visualMode,
      readerAction: "Advance when ready; no locomotion required.",
      transition: introSpec.transition,
      focusPoint: focusPointForCodes([...new Set(introCorridors.flatMap(({ from, to }) => [from, to]))], countries),
    },
  ];

  storyStructure.slides
    .filter((slide) => slide.index > 0 && normalizeWhitespace(slide.text || ""))
    .forEach((slide) => {
      const spec = beatSpecs[slide.index] || {};
      const rawCorridors = (spec.focusCorridors || []).map(([from, to]) => corridor(from, to));
      const focusCountries = [...new Set([...(spec.focusCountries || []), ...rawCorridors.flatMap(({ from, to }) => [from, to])])].filter((code) => countries[code]);
      const section = spec.section || sectionForSlide(slide.index);
      beats.push({
        id: `beat-${String(slide.index).padStart(2, "0")}-${section.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
        sourceSlideIndex: slide.index,
        section,
        title: section,
        verbatimText: normalizeWhitespace(slide.text || ""),
        focusCountries,
        focusCorridors: corridorSummaries(rawCorridors, spec.yearRange || [2019, 2022], spec.monthRange || null, flowSummaries, countries),
        yearRange: spec.yearRange || [2019, 2022],
        monthRange: spec.monthRange || null,
        visualMode: spec.visualMode || "corridor-focus",
        readerAction: "Advance when ready; Explore current data reveals corridor totals for this beat.",
        transition: spec.transition || "ease-rotation",
        focusPoint: focusPointForCodes(focusCountries, countries),
      });
    });

  return beats;
}

function buildKnownAnchors(flowSummaries) {
  const sumYear = (from, to, year) => flowSummaries.yearly.get(`${keyFor(from, to)}:${year}`) || 0;
  return {
    mexicoToUs2022: sumYear("MX", "US", 2022),
    ukraineToPoland2022: sumYear("UA", "PL", 2022),
    ukraineToGermany2022: sumYear("UA", "DE", 2022),
    uaeMonthlyNet2020: [...flowSummaries.uaeMonthlyNet2020.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, net]) => ({ date, net })),
  };
}

function buildInstance() {
  const storyStructure = readJson("metadata/story_structure_candidates.json");
  const countries = loadCountries();
  const requiredCorridors = Object.values(beatSpecs)
    .flatMap((spec) => spec.focusCorridors || [])
    .map(([from, to]) => corridor(from, to));
  const flowSummaries = buildFlowSummaries(requiredCorridors);
  const beats = buildBeats(storyStructure, flowSummaries, countries);
  const usedCountryCodes = new Set(beats.flatMap((beat) => beat.focusCountries));
  const countryPayload = {};
  usedCountryCodes.forEach((code) => {
    if (countries[code]) countryPayload[code] = countries[code];
  });

  return {
    id: "global-migration-facebook-data-webxr",
    title: "To Understand Global Migration, You Have to See It First",
    sourceUrl: storyStructure.story_url,
    sourceTitle: storyStructure.title,
    assetRoot: `/${sourceRel}`,
    colors,
    beats,
    countries: countryPayload,
    assets: [
      { path: "models/earth-b1dd4b37eed7.glb", type: "model", role: "Primary spatial globe" },
      { path: "models/data-years-6a435a4d1893.bin", type: "data", role: "Compact migration-flow payload", recordCount: fs.statSync(path.join(sourceRoot, "models/data-years-6a435a4d1893.bin")).size / 5 },
      { path: "data/all-49f294fda013.csv", type: "data", role: "Verification and fallback corridor totals" },
      { path: "data/country-data-2-17677952f308.json", type: "data", role: "Country coordinate lookup" },
      { path: "textures/particles-7-rgb-f17f4f8cfba2.png", type: "texture", role: "Animated migration particles" },
      { path: "textures/matcap-cream-59d0d3211f4a.jpg", type: "texture", role: "Globe material lighting" },
      { path: "textures/matcap-reflection-1540c63ef781.jpg", type: "texture", role: "Reflective material lighting" },
      { path: "textures/matcap-toplight-a01d9b3712d7.jpg", type: "texture", role: "Top-light material lighting" },
      { path: "textures/NYTFranklinBold-3d4c892de9ad.png", type: "font-atlas", role: "NYT Franklin bold atlas" },
      { path: "textures/NYTFranklinSemibold-fb14626fead1.png", type: "font-atlas", role: "NYT Franklin semibold atlas" },
      { path: "textures/17migrations-still-videoSixteenByNine3000-v2-eb61f7915d76.jpg", type: "texture", role: "Optional splash thumbnail" },
    ],
    layout: {
      userPose: { x: 0, y: 1.6, z: 0 },
      globe: { x: 0.8, y: 1.45, z: -3, radiusMeters: 1.05 },
      textPanel: { x: -1.35, y: 1.55, z: -2.15, widthMeters: 1.55, heightMeters: 1.05 },
      dataPanel: { x: 1.9, y: 1.45, z: -2.25, widthMeters: 1.1, heightMeters: 0.8 },
    },
    interactions: {
      controls: ["Next", "Back", "Replay beat", "Pause motion", "Explore current data"],
      keyboard: { next: ["ArrowRight", "Space"], back: ["ArrowLeft"], pause: ["KeyP"], replay: ["KeyR"], data: ["KeyE"] },
      xrControllers: { select: "Next", squeeze: "Pause motion" },
      locomotion: "none",
    },
    pacing: {
      shortBeatReadySeconds: [5, 8],
      sectionOpeners: "slower reveal and larger text hierarchy",
      longText: "paginated within the same beat without changing the verbatim source text",
    },
    implementationNotes: [
      "Three.js WebXR implementation with desktop fallback.",
      "StoryBeatController drives text pages, focus countries, visible corridors, globe orientation, and transition timing.",
      "Only beat-specific corridors are rendered at runtime to stay far under the 200k visible-vertex budget.",
      "CSV totals are precomputed into this instance; the CSV remains listed as the verification/fallback source asset.",
    ],
    knownDataAnchors: buildKnownAnchors(flowSummaries),
    generatedAt: new Date().toISOString(),
  };
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(buildInstance(), null, 2)}\n`);
console.log(`Wrote ${path.relative(repoRoot, outputPath)}`);
