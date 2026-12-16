import {
  places as generatedPlaces,
  getPlaceById as getGeneratedPlaceById,
  getPlacesByDistrict as getGeneratedPlacesByDistrict,
  getPlacesByCategory as getGeneratedPlacesByCategory,
} from "./generatedTourVista";

import type { PlaceCategory } from "./generatedTourVista";

export type { Place, PlaceCategory } from "./generatedTourVista";

const districtIdAliases: Record<string, string> = {
  kancheepuram: "kanchipuram",
  tirupathur: "tirupattur",
  tiruvarur: "thiruvarur",
};

const normalizeDistrictId = (id?: string) => districtIdAliases[id ?? ""] ?? id ?? "";

export const places = generatedPlaces.map((place) => ({
  ...place,
  districtId: normalizeDistrictId(place.districtId),
  relatedDistrictIds: place.relatedDistrictIds?.map((districtId) => normalizeDistrictId(districtId)),
  image: place.image || `/images/districts/${normalizeDistrictId(place.districtId)}.jpg`,
}));

export const categoryLabels: Record<string, string> = {
  attraction: "Attractions",
  hotel: "Hotels",
  restaurant: "Restaurants",
  hospital: "Hospitals",
  petrol_bunk: "Petrol Bunks",
  temple: "Temples",
  college: "Colleges",
  marriage_hall: "Marriage Halls",
};

export const categoryIcons: Record<string, string> = {
  attraction: "🏛️",
  hotel: "🏨",
  restaurant: "🍽️",
  hospital: "🏥",
  petrol_bunk: "⛽",
  temple: "🛕",
  college: "🎓",
  marriage_hall: "💒",
};

export function getPlaceById(id: string) {
  return places.find((place) => place.id === id) ?? getGeneratedPlaceById(id);
}

export function getPlacesByDistrict(districtId: string) {
  const normalized = normalizeDistrictId(districtId);
  return places.filter(
    (place) => place.districtId === normalized || place.relatedDistrictIds?.includes(normalized),
  ) ?? getGeneratedPlacesByDistrict(districtId);
}

export function getPlacesByCategory(category: PlaceCategory) {
  return places.filter((place) => place.category === category) ?? getGeneratedPlacesByCategory(category);
}

export function searchPlaces(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return places;
  return places.filter(
    (place) =>
      place.name.toLowerCase().includes(q) ||
      place.description.toLowerCase().includes(q) ||
      place.districtId.toLowerCase().includes(q) ||
      place.tags.some((tag) => tag.toLowerCase().includes(q)),
  );
}
