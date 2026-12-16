export type { District } from "./types";

const districtIdAliases: Record<string, string> = {
  kancheepuram: "kanchipuram",
  tirupathur: "tirupattur",
  tiruvarur: "thiruvarur",
};

export const normalizeDistrictId = (id?: string) => districtIdAliases[id ?? ""] ?? id ?? "";
