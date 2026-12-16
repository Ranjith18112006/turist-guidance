import type { PlaceCategory } from "./types";

export type { Place, PlaceCategory } from "./types";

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
