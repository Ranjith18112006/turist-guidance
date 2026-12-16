import { createContext } from "react";
import type { District, Place } from "./types";

export type CatalogContextValue = {
  districts: District[];
  places: Place[];
};

export const CatalogContext = createContext<CatalogContextValue | null>(null);
