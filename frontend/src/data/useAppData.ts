import { useContext } from "react";
import { CatalogContext } from "./AppDataContext";

export const useAppData = () => {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error("useAppData must be used within AppDataProvider");
  }
  return context;
};
