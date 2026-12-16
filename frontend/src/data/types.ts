export type PlaceCategory =
  | "attraction"
  | "hotel"
  | "restaurant"
  | "hospital"
  | "petrol_bunk"
  | "temple"
  | "college"
  | "marriage_hall";

export interface District {
  id: string;
  name: string;
  tamilName: string;
  description: string;
  image: string;
  imageUrl?: string;
  placesCount: number;
  highlights: string[];
  region: "North" | "South" | "East" | "West" | "Central";
  area: string;
  population: string;
  famousFoods: string[];
  bestSeason: string;
  languages: string[];
  nearbyDistricts: string[];
  slug?: string;
  latitude?: number;
  longitude?: number;
  centroidSource?: string;
  coordinates?: { latitude: number; longitude: number };
}

export interface Place {
  id: string;
  name: string;
  districtId: string;
  relatedDistrictIds?: string[];
  category: PlaceCategory;
  description: string;
  rating: number;
  reviewsCount: number;
  address: string;
  timings?: string;
  entryFee?: string;
  tags: string[];
  latitude?: number;
  longitude?: number;
  coordQuality?: string;
  coordinates?: { latitude: number; longitude: number };
  photos?: string[];
  image?: string;
}
