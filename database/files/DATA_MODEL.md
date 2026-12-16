# TourVista – Data Model (Tamil Nadu, 38 districts)

Source: Tamil_Nadu_All_Places_Project.xlsx (669 rows) + PDFs (district GPS, photo links).
This directory is the database source for the backend API. The API reads `tourvista.db` and uses the generated `catalog.json` for display metadata.

## ER
districts 1──< district_places >──1 places 1──< place_photos
places.primary_district_id -> districts.district_id

## Tables
- districts(district_id PK, name, slug, latitude, longitude, centroid_source)  -- 38 rows
- places(place_id PK, category, name, details, primary_district_id FK, latitude, longitude, coord_quality)  -- 630 rows
- district_places(id PK, district_id FK, place_id FK, is_nearby_ref)  -- 669 rows (= original rows)
- place_photos(photo_id PK, place_id FK, url, source, status, credit, license)  -- 192 rows

category = tourist_place | hotel | marriage_hall | college

## Import order
districts -> places -> district_places -> place_photos  (schema.sql, then CSVs; or use tourvista.db directly)

## Known data issues (fix before production)
1. Coordinates: tourist_place 192/192 have them; hotel 8/148, marriage_hall 13/157, college 18/133 -> rest missing.
2. Coordinates are approximate: many places share identical lat/lon (e.g. 4 Kanyakumari places at 8.0883,77.5385). Treat as unverified.
3. Photos: all 192 URLs are Wikimedia Commons *search* links, not actual image files. No credit/license yet.
4. Generic names: hotels "Hotel Saratha"(23 districts), "Hotel Grand Park"(21), halls "Sakthi Mahal"(30) etc. are placeholders, not verified real venues. Kept as separate rows per district.
5. Details text is thin for hotel/hall/college ("Popular hotel", "Marriage hall"). No address, phone, price, rating.
6. 10 districts had no GPS in the PDF; centroid derived from tourist places (centroid_source column).
7. Multi-district places (Courtallam Falls, Hogenakkal, Mettur Dam, ...) stored once, linked to each district via district_places.
8. 34 "(nearby)" rows are references to a place in another district -> is_nearby_ref=1.
