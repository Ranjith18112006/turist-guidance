PRAGMA foreign_keys=ON;
CREATE TABLE districts(
  district_id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE, slug TEXT NOT NULL UNIQUE,
  latitude REAL, longitude REAL, centroid_source TEXT);
CREATE TABLE places(
  place_id INTEGER PRIMARY KEY,
  category TEXT NOT NULL CHECK(category IN('tourist_place','hotel','marriage_hall','college')),
  name TEXT NOT NULL, details TEXT,
  primary_district_id INTEGER NOT NULL REFERENCES districts(district_id),
  latitude REAL CHECK(latitude BETWEEN 8 AND 13.6), longitude REAL CHECK(longitude BETWEEN 76.2 AND 80.4),
  coord_quality TEXT NOT NULL DEFAULT 'missing' CHECK(coord_quality IN('approx_unverified','verified','missing')));
CREATE INDEX idx_places_cat ON places(category);
CREATE INDEX idx_places_dist ON places(primary_district_id);
CREATE TABLE district_places(   -- many-to-many: one place can belong/relate to several districts
  id INTEGER PRIMARY KEY,
  district_id INTEGER NOT NULL REFERENCES districts(district_id),
  place_id INTEGER NOT NULL REFERENCES places(place_id),
  is_nearby_ref INTEGER NOT NULL DEFAULT 0 CHECK(is_nearby_ref IN(0,1)),
  UNIQUE(district_id,place_id));
CREATE TABLE place_photos(
  photo_id INTEGER PRIMARY KEY, place_id INTEGER NOT NULL REFERENCES places(place_id),
  url TEXT NOT NULL, source TEXT, status TEXT NOT NULL DEFAULT 'unverified' CHECK(status IN('unverified','verified','rejected')),
  credit TEXT, license TEXT);
