import { districts as generatedDistricts, getDistrictById as getGeneratedDistrictById } from "./generatedTourVista";

export type { District } from "./generatedTourVista";

const districtIdAliases: Record<string, string> = {
  kancheepuram: "kanchipuram",
  tirupathur: "tirupattur",
  tiruvarur: "thiruvarur",
};

const normalizeDistrictId = (id?: string) => districtIdAliases[id ?? ""] ?? id ?? "";

export const districts = generatedDistricts.map((district) => ({
  ...district,
  id: normalizeDistrictId(district.id),
  image: normalizeDistrictId(district.image),
  slug: normalizeDistrictId(district.slug),
  nearbyDistricts: district.nearbyDistricts.map((neighbor) => normalizeDistrictId(neighbor)),
}));

export function getDistrictById(id: string) {
  const normalized = normalizeDistrictId(id);
  return districts.find((district) => district.id === normalized || district.id === id)
    ?? getGeneratedDistrictById(id)
    ?? getGeneratedDistrictById(normalized);
}
