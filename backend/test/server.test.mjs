import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { createApiServer } from "../src/server.mjs";

const databasePath = fileURLToPath(new URL("../../database/files/tourvista.db", import.meta.url));
const server = createApiServer({ databasePath });
let baseUrl;

before(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("health endpoint works without credentials", async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
  assert.equal(response.headers.get("access-control-allow-origin"), "*");
});

test("district and place endpoints return SQLite catalog records", async () => {
  const [districtResponse, placesResponse] = await Promise.all([
    fetch(`${baseUrl}/api/districts`),
    fetch(`${baseUrl}/api/places`),
  ]);
  const districts = (await districtResponse.json()).data;
  const places = (await placesResponse.json()).data;

  assert.equal(districts.length, 38);
  assert.equal(places.length, 630);
  assert.ok(districts.some((district) => district.id === "chennai"));
  assert.ok(districts.some((district) => district.id === "kanchipuram"));
  assert.ok(places.some((place) => place.districtId === "chennai"));
  assert.ok(places.some((place) => place.districtId === "kanchipuram"));
  assert.ok(places.every((place) => !place.relatedDistrictIds?.includes(place.districtId)));
  assert.ok(districts.every((district) => Array.isArray(district.highlights)));
  assert.ok(places.every((place) => Array.isArray(place.tags) && place.description));

  const placeResponse = await fetch(`${baseUrl}/api/places/${places[0].id}`);
  assert.equal(placeResponse.status, 200);
  assert.equal((await placeResponse.json()).data.id, places[0].id);
});

test("unknown API routes return a clear not-found response", async () => {
  const response = await fetch(`${baseUrl}/api/missing`);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "Route not found" });
});
