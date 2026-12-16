import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import path from "node:path";

const defaultDatabasePath = fileURLToPath(
  new URL("../../database/files/tourvista.db", import.meta.url),
);
const defaultCatalogPath = fileURLToPath(new URL("../../database/catalog.json", import.meta.url));
const districtIdAliases = {
  kancheepuram: "kanchipuram",
  tirupathur: "tirupattur",
  tiruvarur: "thiruvarur",
};

const normalizeDistrictId = (id) => districtIdAliases[id] ?? id;

const mapCategory = (category, name, details) => {
  if (category === "hotel" || category === "college" || category === "marriage_hall") {
    return category;
  }

  return /temple|kovil|koil|mandir|amman|murugan|shiva|vishnu|perumal|vinayagar|ganesha|dargah|basilica|church|mosque|mutt|ashram/i.test(
    `${name} ${details ?? ""}`,
  )
    ? "temple"
    : "attraction";
};

const sendJson = (response, statusCode, payload) => {
  response.writeHead(statusCode, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(statusCode === 204 ? undefined : JSON.stringify(payload));
};

export const createApiServer = ({
  databasePath = defaultDatabasePath,
  catalogPath = defaultCatalogPath,
} = {}) => {
  const resolvedDatabasePath = path.resolve(databasePath);
  const database = new DatabaseSync(resolvedDatabasePath, { readOnly: true });
  const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
  if (!Array.isArray(catalog.districts) || !Array.isArray(catalog.places)) {
    database.close();
    throw new Error("The generated catalog must contain district and place lists");
  }
  const catalogDistricts = new Map(catalog.districts.map((district) => [district.id, district]));
  const catalogPlaces = new Map(catalog.places.map((place) => [place.id, place]));

  const getDistricts = () =>
    database
      .prepare(
        `SELECT d.district_id, d.name, d.slug, d.latitude, d.longitude, d.centroid_source,
                COUNT(DISTINCT dp.place_id) AS places_count
         FROM districts d
         LEFT JOIN district_places dp ON dp.district_id = d.district_id
         GROUP BY d.district_id
         ORDER BY d.name`,
      )
      .all()
      .map((row) => {
        const districtId = normalizeDistrictId(row.slug);
        const district = catalogDistricts.get(districtId);
        if (!district) {
          throw new Error(`Missing generated metadata for district ${districtId}`);
        }

        const latitude = row.latitude ?? district.latitude;
        const longitude = row.longitude ?? district.longitude;
        return {
          ...district,
          id: districtId,
          slug: districtId,
          image: districtId,
          placesCount: row.places_count,
          latitude,
          longitude,
          centroidSource: row.centroid_source ?? district.centroidSource,
          coordinates:
            latitude != null && longitude != null ? { latitude, longitude } : undefined,
        };
      });

  const getPlaces = () => {
    const relatedDistricts = new Map();
    const relatedRows = database
      .prepare(
        `SELECT dp.place_id, d.slug
         FROM district_places dp
         JOIN districts d ON d.district_id = dp.district_id
         ORDER BY dp.place_id, d.slug`,
      )
      .all();

    for (const row of relatedRows) {
      const districts = relatedDistricts.get(row.place_id) ?? [];
      districts.push(normalizeDistrictId(row.slug));
      relatedDistricts.set(row.place_id, districts);
    }

    return database
      .prepare(
        `SELECT p.place_id, p.category, p.name, p.details, p.latitude, p.longitude,
                p.coord_quality, d.slug AS district_slug
         FROM places p
         JOIN districts d ON d.district_id = p.primary_district_id
         ORDER BY p.place_id`,
      )
      .all()
      .map((row) => {
        const place = catalogPlaces.get(String(row.place_id));
        if (!place) {
          throw new Error(`Missing generated metadata for place ${row.place_id}`);
        }

        const districts = relatedDistricts.get(row.place_id) ?? [row.district_slug];
        const districtId = normalizeDistrictId(row.district_slug);
        const relatedDistrictIds = districts.filter((id) => id !== districtId);

        return {
          ...place,
          id: String(row.place_id),
          districtId,
          relatedDistrictIds,
          category: mapCategory(row.category, row.name, row.details),
        };
      });
  };

  const server = createServer((request, response) => {
    if (request.method === "OPTIONS") {
      sendJson(response, 204, {});
      return;
    }

    if (request.method !== "GET") {
      sendJson(response, 405, { error: "Method not allowed" });
      return;
    }

    const url = new URL(request.url ?? "/", "http://localhost");

    try {
      if (url.pathname === "/api/health") {
        sendJson(response, 200, { status: "ok" });
        return;
      }

      if (url.pathname === "/api/districts") {
        sendJson(response, 200, { data: getDistricts() });
        return;
      }

      if (url.pathname === "/api/places") {
        sendJson(response, 200, { data: getPlaces() });
        return;
      }

      const placeMatch = url.pathname.match(/^\/api\/places\/([^/]+)$/);
      if (placeMatch) {
        let placeId;
        try {
          placeId = decodeURIComponent(placeMatch[1]);
        } catch {
          sendJson(response, 400, { error: "Invalid place id" });
          return;
        }
        const place = getPlaces().find((item) => item.id === placeId);
        sendJson(response, place ? 200 : 404, place ? { data: place } : { error: "Place not found" });
        return;
      }

      sendJson(response, 404, { error: "Route not found" });
    } catch (error) {
      console.error("API request failed:", error);
      sendJson(response, 500, { error: "Internal server error" });
    }
  });

  server.on("close", () => database.close());
  return server;
};

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number.parseInt(process.env.PORT ?? "3001", 10);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new Error("PORT must be a valid TCP port");
  }

  const databasePath = process.env.DATABASE_PATH ?? defaultDatabasePath;
  const server = createApiServer({ databasePath });
  server.listen(port, "0.0.0.0", () => {
    const address = server.address();
    console.log(`TourVista API listening on port ${typeof address === "object" ? address.port : port}`);
  });
}
