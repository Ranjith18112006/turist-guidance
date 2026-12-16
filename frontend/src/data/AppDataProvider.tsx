import { useEffect, useState, type ReactNode } from "react";
import { CatalogContext } from "./AppDataContext";
import type { District, Place } from "./types";

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "http://localhost:3001").replace(/\/+$/, "");

const fetchCatalog = async <T,>(resource: string, signal: AbortSignal): Promise<T[]> => {
  const response = await fetch(`${apiBaseUrl}/api/${resource}`, { signal });
  if (!response.ok) {
    throw new Error(`${resource} request failed with HTTP ${response.status}`);
  }

  const payload: { data?: T[] } = await response.json();
  if (!Array.isArray(payload.data)) {
    throw new Error(`${resource} response did not contain a data list`);
  }

  return payload.data;
};

export const AppDataProvider = ({ children }: { children: ReactNode }) => {
  const [districts, setDistricts] = useState<District[]>([]);
  const [places, setPlaces] = useState<Place[]>([]);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setConnectionError(null);

    const loadCatalog = async () => {
      try {
        const [remoteDistricts, remotePlaces] = await Promise.all([
          fetchCatalog<District>("districts", controller.signal),
          fetchCatalog<Place>("places", controller.signal),
        ]);
        setDistricts(remoteDistricts);
        setPlaces(remotePlaces);
      } catch (error) {
        if (controller.signal.aborted) return;
        setConnectionError(error instanceof Error ? error.message : "Unknown connection error");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void loadCatalog();
    return () => controller.abort();
  }, [retryCount]);

  if (isLoading) {
    return (
      <div className="grid min-h-screen place-items-center bg-background text-foreground">
        <p>Loading the TourVista catalog...</p>
      </div>
    );
  }

  if (connectionError) {
    return (
      <div className="grid min-h-screen place-items-center bg-background px-4 text-foreground">
        <div role="alert" className="max-w-xl rounded-xl border border-amber-300 bg-amber-50 p-6 text-amber-950 shadow-lg">
          <h1 className="text-lg font-semibold">Could not connect to the backend</h1>
          <p className="mt-2 text-sm">
            {connectionError}. Check the backend service and set <code>VITE_API_BASE_URL</code> to its public URL.
          </p>
          <button
            type="button"
            className="mt-4 rounded-lg bg-amber-900 px-4 py-2 text-sm font-medium text-white"
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <CatalogContext.Provider value={{ districts, places }}>
      {children}
    </CatalogContext.Provider>
  );
};
