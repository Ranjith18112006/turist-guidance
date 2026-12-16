import type { Place } from "@/data/places";
import type { District } from "@/data/districts";

export function getMapImage(latitude: number, longitude: number, zoom = 14): string {
  return `https://maps.wikimedia.org/img/osm-intl,${zoom},${latitude},${longitude},800x480.png`;
}

export function getPlaceImage(place: Place): string | undefined {
  if (place.image) return place.image;
  const photo = place.photos?.find((url) => !url.includes("index.php?search="));
  if (photo) return photo;
  if (place.latitude != null && place.longitude != null) {
    return getMapImage(place.latitude, place.longitude);
  }
  return undefined;
}

export function getDistrictFallbackImage(district: District): string | undefined {
  if (district.imageUrl) return district.imageUrl;
  if (district.latitude != null && district.longitude != null) {
    return getMapImage(district.latitude, district.longitude, 10);
  }
  return undefined;
}

export function googleMapsEmbedUrl(place: Place): string {
  if (place.latitude != null && place.longitude != null) {
    return `https://maps.google.com/maps?q=${place.latitude},${place.longitude}&z=15&output=embed`;
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(`${place.name} ${place.address}`)}&output=embed`;
}

export function googleMapsDirectionsUrl(place: Place): string {
  if (place.latitude != null && place.longitude != null) {
    return `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name} ${place.address}`)}`;
}
