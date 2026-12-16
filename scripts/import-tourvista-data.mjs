import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DISTRICT_META, canonicalSlug } from "./district-meta.mjs";
import { findEnrichment } from "./place-enrichment.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = path.join(projectRoot, "data", "files");
const outputFile = path.join(projectRoot, "src", "data", "generatedTourVista.ts");

const TN_LAT_MIN = 8;
const TN_LAT_MAX = 13.6;
const TN_LON_MIN = 76.2;
const TN_LON_MAX = 80.4;
const MAX_KM_FROM_DISTRICT = 120;

const parseCsv = (csvText) => {
  const lines = csvText.replace(/\r/g, "").split("\n").filter((line) => line.trim() !== "");
  if (lines.length === 0) return [];

  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const values = parseCsvLine(line);
    const row = {};
    headers.forEach((header, index) => {
      row[header] = values[index] ?? "";
    });
    return row;
  });
};

const parseCsvLine = (line) => {
  const values = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      values.push(current);
      current = "";
    } else {
      current += char;
    }
  }

  values.push(current);
  return values.map((value) => value.trim());
};

const toNumber = (value) => {
  const num = Number.parseFloat(value ?? "");
  return Number.isFinite(num) ? num : undefined;
};

const slugify = (value) => canonicalSlug(
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, ""),
);

const toTitleCase = (value) => value
  .replace(/[_-]+/g, " ")
  .split(/\s+/)
  .filter(Boolean)
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
  .join(" ");

const haversineKm = (lat1, lon1, lat2, lon2) => {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
};

const isDirectImageUrl = (url) => {
  if (!url) return false;
  if (url.includes("index.php?search=")) return false;
  return (
    /\.(jpe?g|png|webp|gif|svg)(\?|$)/i.test(url) ||
    url.includes("upload.wikimedia.org") ||
    url.includes("maps.wikimedia.org") ||
    url.includes("staticmap.openstreetmap.de")
  );
};

const escapeXml = (value = "") => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/\"/g, "&quot;")
  .replace(/'/g, "&apos;");

const makeUniquePlaceImage = (name, category, districtName) => {
  const palettes = {
    attraction: ["#f59e0b", "#f97316", "#fb923c", "#fde68a"],
    hotel: ["#0ea5e9", "#38bdf8", "#2563eb", "#bae6fd"],
    temple: ["#7c3aed", "#a855f7", "#c084fc", "#ddd6fe"],
    college: ["#10b981", "#34d399", "#059669", "#a7f3d0"],
    marriage_hall: ["#ec4899", "#f472b6", "#db2777", "#fbcfe8"],
    restaurant: ["#ef4444", "#f87171", "#b91c1c", "#fecaca"],
    hospital: ["#14b8a6", "#2dd4bf", "#0f766e", "#99f6e4"],
    petrol_bunk: ["#eab308", "#fbbf24", "#b45309", "#fef3c7"],
  };

  const icons = {
    attraction: "🏛️",
    hotel: "🏨",
    temple: "🛕",
    college: "🎓",
    marriage_hall: "💒",
    restaurant: "🍽️",
    hospital: "🏥",
    petrol_bunk: "⛽",
  };

  const palette = palettes[category] ?? palettes.attraction;
  const icon = icons[category] ?? icons.attraction;
  const hash = [...(name || "")].reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const start = palette[hash % palette.length];
  const end = palette[(hash + 2) % palette.length];

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="bg-${hash}" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${start}"/>
          <stop offset="100%" stop-color="${end}"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="18" fill="url(#bg-${hash})"/>
      <circle cx="92" cy="32" r="22" fill="rgba(255,255,255,0.16)"/>
      <text x="60" y="72" text-anchor="middle" font-size="34" dominant-baseline="middle" font-family="Segoe UI Emoji, Apple Color Emoji, Noto Color Emoji, sans-serif">${escapeXml(icon)}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const mapImageUrl = (lat, lon, zoom = 14) =>
  `https://maps.wikimedia.org/img/osm-intl,${zoom},${lat},${lon},800x480.png`;

const mapCategory = (rawCategory, name, details) => {
  if (rawCategory === "hotel") return "hotel";
  if (rawCategory === "college") return "college";
  if (rawCategory === "marriage_hall") return "marriage_hall";

  const text = `${name} ${details || ""}`.toLowerCase();
  if (
    /temple|kovil|koil|mandir|amman|murugan|shiva|vishnu|perumal|vinayagar|ganesha|dargah|basilica|church|mosque|mutt|ashram/.test(
      text,
    )
  ) {
    return "temple";
  }
  return "attraction";
};

const splitTags = (name, details, category) => {
  const extras = {
    temple: ["Temple"],
    attraction: ["Destination"],
    hotel: ["Stay"],
    college: ["College"],
    marriage_hall: ["Marriage Hall"],
  }[category] ?? ["Travel"];

  const text = `${name} ${details || ""}`;
  const raw = text.match(/[A-Za-z]{4,}/g) ?? [];
  const seen = new Set(extras.map((tag) => tag.toLowerCase()));
  const tags = [...extras];

  for (const term of raw) {
    const cleaned = term.replace(/[^a-z]/gi, "");
    if (!cleaned || cleaned.length < 4) continue;
    const key = cleaned.toLowerCase();
    if (["about", "from", "with", "this", "that", "popular", "famous", "where", "tier", "near", "into", "also"].includes(key)) continue;
    if (!seen.has(key)) {
      seen.add(key);
      tags.push(toTitleCase(cleaned));
    }
    if (tags.length >= 5) break;
  }

  return tags;
};

const districtRows = parseCsv(fs.readFileSync(path.join(dataDir, "districts.csv"), "utf8"));
const placeRows = parseCsv(fs.readFileSync(path.join(dataDir, "places.csv"), "utf8"));
const districtPlaceRows = parseCsv(fs.readFileSync(path.join(dataDir, "district_places.csv"), "utf8"));
const photoRows = parseCsv(fs.readFileSync(path.join(dataDir, "place_photos.csv"), "utf8"));

const districtIdMap = new Map();
const districtCentroid = new Map();

for (const row of districtRows) {
  const districtId = slugify(row.slug || row.name);
  districtIdMap.set(Number(row.district_id), districtId);
  districtCentroid.set(districtId, {
    latitude: toNumber(row.latitude),
    longitude: toNumber(row.longitude),
  });
}

const relatedDistrictsByPlace = new Map();
const districtPlaceIds = new Map();

for (const row of districtPlaceRows) {
  const numericDistrictId = Number(row.district_id);
  const numericPlaceId = Number(row.place_id);
  const districtId = districtIdMap.get(numericDistrictId);
  if (!districtId) continue;

  const placeIds = districtPlaceIds.get(districtId) ?? new Set();
  placeIds.add(numericPlaceId);
  districtPlaceIds.set(districtId, placeIds);

  const existing = relatedDistrictsByPlace.get(numericPlaceId) ?? [];
  if (!existing.includes(districtId)) existing.push(districtId);
  relatedDistrictsByPlace.set(numericPlaceId, existing);
}

const photoMap = new Map();
for (const row of photoRows) {
  const key = Number(row.place_id);
  const existing = photoMap.get(key) ?? [];
  if (row.url && isDirectImageUrl(row.url)) existing.push(row.url);
  photoMap.set(key, existing);
}

const districtRecords = districtRows.map((row) => {
  const districtId = slugify(row.slug || row.name);
  const meta = DISTRICT_META[districtId] ?? {};
  const latitude = toNumber(row.latitude);
  const longitude = toNumber(row.longitude);
  const image = latitude !== undefined && longitude !== undefined
    ? mapImageUrl(latitude, longitude, 10)
    : undefined;

  return {
    id: districtId,
    name: meta.name ?? row.name,
    tamilName: meta.tamilName ?? row.name,
    description: meta.description ?? `${row.name} is a district in Tamil Nadu.`,
    image: districtId,
    imageUrl: image,
    placesCount: districtPlaceIds.get(districtId)?.size ?? 0,
    highlights: meta.highlights ?? ["Heritage sites", "Local cuisine", "Scenic landscapes"],
    region: meta.region ?? "Central",
    area: meta.area ?? "",
    population: meta.population ?? "",
    famousFoods: meta.famousFoods ?? ["Local meals"],
    bestSeason: meta.bestSeason ?? "October to March",
    languages: meta.languages ?? ["Tamil"],
    nearbyDistricts: meta.nearbyDistricts ?? [],
    slug: districtId,
    latitude,
    longitude,
    centroidSource: row.centroid_source,
    coordinates:
      latitude !== undefined && longitude !== undefined
        ? { latitude, longitude }
        : undefined,
  };
});

const sanitizeCoords = (latitude, longitude, districtId) => {
  if (latitude === undefined || longitude === undefined) return {};
  if (latitude < TN_LAT_MIN || latitude > TN_LAT_MAX || longitude < TN_LON_MIN || longitude > TN_LON_MAX) {
    return {};
  }

  const centroid = districtCentroid.get(districtId);
  if (centroid?.latitude !== undefined && centroid?.longitude !== undefined) {
    const distance = haversineKm(latitude, longitude, centroid.latitude, centroid.longitude);
    if (distance > MAX_KM_FROM_DISTRICT) return {};
  }

  return { latitude, longitude };
};

const placeRecords = placeRows.map((row) => {
  const districtId = districtIdMap.get(Number(row.primary_district_id)) ?? "chennai";
  const category = mapCategory(row.category, row.name, row.details);
  const rawLat = toNumber(row.latitude);
  const rawLon = toNumber(row.longitude);
  const { latitude, longitude } = sanitizeCoords(rawLat, rawLon, districtId);
  const placeIdNumber = Number(row.place_id);
  const relatedDistrictIds = (relatedDistrictsByPlace.get(placeIdNumber) ?? [districtId])
    .filter((id) => id !== districtId);
  const photos = photoMap.get(placeIdNumber) ?? [];
  const districtName = DISTRICT_META[districtId]?.name ?? toTitleCase(districtId);
  const enrichment = findEnrichment(row.name);
  const name = enrichment?.name ?? row.name;
  const image =
    photos[0] && isDirectImageUrl(photos[0])
      ? photos[0]
      : makeUniquePlaceImage(name, category, districtName);

  const thinDetails = /^(popular hotel|marriage hall|college|nearby college|arts and science college|engineering college|women’s college|women's college)$/i.test(
    (row.details || "").trim(),
  );

  return {
    id: String(row.place_id),
    name,
    districtId,
    relatedDistrictIds,
    category,
    description:
      enrichment?.description
      || (!thinDetails && row.details)
      || `${name} is a notable ${category.replace("_", " ")} in ${districtName}.`,
    rating: enrichment?.rating ?? 0,
    reviewsCount: enrichment?.reviewsCount ?? 0,
    address: enrichment?.address ?? `${name}, ${districtName}`,
    timings: enrichment?.timings ?? (category === "hotel" ? "Open 24 hours" : undefined),
    entryFee:
      enrichment?.entryFee
      ?? (category === "hotel" || category === "marriage_hall" || category === "college" ? "Varies" : undefined),
    tags: enrichment?.tags ?? splitTags(name, row.details, category),
    latitude,
    longitude,
    coordQuality: latitude !== undefined ? (row.coord_quality || "approx_unverified") : "missing",
    coordinates:
      latitude !== undefined && longitude !== undefined
        ? { latitude, longitude }
        : undefined,
    photos,
    image,
  };
});

const generated = `// This file is auto-generated from data/files/*.csv.
// Do not edit by hand. Re-run: npm run import:data

export type PlaceCategory =
  | "attraction"
  | "hotel"
  | "restaurant"
  | "hospital"
  | "petrol_bunk"
  | "temple"
  | "college"
  | "marriage_hall";

export interface District {
  id: string;
  name: string;
  tamilName: string;
  description: string;
  image: string;
  imageUrl?: string;
  placesCount: number;
  highlights: string[];
  region: "North" | "South" | "East" | "West" | "Central";
  area: string;
  population: string;
  famousFoods: string[];
  bestSeason: string;
  languages: string[];
  nearbyDistricts: string[];
  slug?: string;
  latitude?: number;
  longitude?: number;
  centroidSource?: string;
  coordinates?: { latitude: number; longitude: number };
}

export interface Place {
  id: string;
  name: string;
  districtId: string;
  relatedDistrictIds?: string[];
  category: PlaceCategory;
  description: string;
  rating: number;
  reviewsCount: number;
  address: string;
  timings?: string;
  entryFee?: string;
  tags: string[];
  latitude?: number;
  longitude?: number;
  coordQuality?: string;
  coordinates?: { latitude: number; longitude: number };
  photos?: string[];
  image?: string;
}

export const districts: District[] = ${JSON.stringify(districtRecords, null, 2)};

export const places: Place[] = ${JSON.stringify(placeRecords, null, 2)};

export const getDistrictById = (id: string): District | undefined => {
  const canonical = {
    kancheepuram: "kanchipuram",
    tirupathur: "tirupattur",
    tiruvarur: "thiruvarur",
  }[id] ?? id;
  return districts.find((d) => d.id === canonical || d.id === id);
};

export const getPlacesByDistrict = (districtId: string) => {
  const canonical = getDistrictById(districtId)?.id ?? districtId;
  return places.filter(
    (p) => p.districtId === canonical || p.relatedDistrictIds?.includes(canonical),
  );
};

export const getPlaceById = (id: string) => places.find((p) => p.id === id);

export const getPlacesByCategory = (category: PlaceCategory) => places.filter((p) => p.category === category);

export const searchPlaces = (query: string) => {
  const q = query.toLowerCase();
  return places.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((tag) => tag.toLowerCase().includes(q)),
  );
};
`;

fs.writeFileSync(outputFile, generated, "utf8");

const withCoords = placeRecords.filter((p) => p.latitude !== undefined).length;
const withImages = placeRecords.filter((p) => p.image).length;
console.log(
  `Generated ${outputFile} with ${districtRecords.length} districts and ${placeRecords.length} places (${withCoords} with coordinates, ${withImages} with images).`,
);
