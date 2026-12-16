import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, Clock, MapPin, IndianRupee, Navigation, Car } from "lucide-react";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { categoryLabels, categoryIcons } from "@/data/places";
import { useAppData } from "@/data/useAppData";

const PlaceDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { districts, places } = useAppData();
  const place = places.find((item) => item.id === (id || ""));
  const district = place ? districts.find((item) => item.id === place.districtId) : null;

  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState<string>("");

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error obtaining location", error);
          setLocationError("Could not retrieve your location. Showing generic map instead.");
        }
      );
    } else {
      setLocationError("Geolocation is not supported by your browser.");
    }
  }, []);

  if (!place) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center flex-1">
          <h1 className="font-display text-2xl font-bold text-foreground">Place not found</h1>
          <Link to="/districts" className="text-primary mt-4 inline-block hover:underline">
            ← Browse districts
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const placeImage = place.image || `/images/districts/${place.districtId}.jpg`;

  // Pre-generate Map URL & Cab/Bus Deep links
  const destinationCoords = place.latitude && place.longitude
    ? `${place.latitude},${place.longitude}`
    : undefined;

  const mapQuery = userLocation
    ? `saddr=${userLocation.lat},${userLocation.lng}&daddr=${encodeURIComponent(destinationCoords ?? (place.name + " " + place.address))}`
    : destinationCoords
      ? `q=${encodeURIComponent(destinationCoords)}`
      : `q=${encodeURIComponent(place.name + " " + place.address)}`;

  const mapIframeUrl = `https://maps.google.com/maps?${mapQuery}&output=embed`;

  const uberUrl = `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=${encodeURIComponent(place.name + ", " + place.address)}`;
  const olaUrl = `https://book.olacabs.com/?drop_name=${encodeURIComponent(place.name)}`;
  const redbusUrl = `https://www.redbus.in/search?destination=${encodeURIComponent(district ? district.name : place.name)}`;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6 font-body">
          <Link to="/districts" className="hover:text-primary transition-colors">Districts</Link>
          <span>/</span>
          {district && (
            <>
              <Link to={`/district/${district.id}`} className="hover:text-primary transition-colors">
                {district.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-foreground">{place.name}</span>
        </div>

        <div className="overflow-hidden rounded-2xl bg-card shadow-card mb-6">
          <img
            src={placeImage}
            alt={place.name}
            className="h-56 w-full object-cover"
            onError={(event) => {
              event.currentTarget.src = `/images/districts/${place.districtId}.jpg`;
            }}
          />
        </div>

        {/* Header card */}
        <div className="rounded-2xl bg-card shadow-card p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-xl bg-gradient-hero flex items-center justify-center text-3xl">
              {categoryIcons[place.category]}
            </div>
            <div>
              <span className="text-xs font-medium text-primary uppercase tracking-wider font-body">
                {categoryLabels[place.category]}
              </span>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground mt-1">
                {place.name}
              </h1>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed font-body mb-6">
            {place.description}
          </p>

          {/* Info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {place.rating > 0 && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-muted">
                <Star className="w-5 h-5 text-accent fill-accent" />
                <div>
                  <p className="text-sm font-semibold text-foreground">{place.rating} / 5</p>
                  <p className="text-xs text-muted-foreground">
                    {place.reviewsCount > 0 ? `${place.reviewsCount} reviews` : "Visitor rating"}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 p-4 rounded-xl bg-muted">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm font-semibold text-foreground">Location</p>
                <p className="text-xs text-muted-foreground">{place.address}</p>
              </div>
            </div>

            {place.timings && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-muted">
                <Clock className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Timings</p>
                  <p className="text-xs text-muted-foreground">{place.timings}</p>
                </div>
              </div>
            )}

            {place.entryFee && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-muted">
                <IndianRupee className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Entry Fee</p>
                  <p className="text-xs text-muted-foreground">{place.entryFee}</p>
                </div>
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {place.tags.map((tag) => (
              <span
                key={tag}
                className="text-sm px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Map and Cabs Section */}
          <div className="border-t border-border pt-8 mt-4">
            <h3 className="text-xl font-display font-bold mb-4 flex items-center gap-2 text-foreground">
              <Navigation className="w-6 h-6 text-primary" />
              How to get there
            </h3>

            {locationError && (
              <div className="mb-4 p-3 bg-muted text-muted-foreground text-sm rounded-lg border border-border">
                {locationError}
              </div>
            )}

            <div className="w-full h-80 md:h-96 rounded-2xl overflow-hidden shadow-inner border border-border relative bg-muted mb-6">
              <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}
                src={mapIframeUrl}
                title={`Route map to ${place.name}`}
                className="absolute inset-0 z-10"
              ></iframe>
            </div>

            <div className="bg-secondary/30 rounded-2xl p-6 border border-border">
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Car className="w-5 h-5 text-primary" />
                Book a Ride or Travel
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <a
                  href={uberUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-black text-white py-3 px-4 rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-sm cursor-pointer border border-transparent"
                >
                  <span className="text-base tracking-wide">Uber</span>
                </a>

                <a
                  href={olaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#dcf444] text-black py-3 px-4 rounded-xl font-bold hover:bg-[#c9df3e] transition-colors shadow-sm cursor-pointer border border-transparent"
                >
                  <span className="text-base tracking-wide">Ola</span>
                </a>

                <a
                  href={redbusUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#d73f42] text-white py-3 px-4 rounded-xl font-bold hover:bg-[#bd3235] transition-colors shadow-sm cursor-pointer border border-transparent"
                >
                  <span className="text-base tracking-wide">RedBus</span>
                </a>
              </div>
              <p className="text-xs text-muted-foreground text-center mt-4">
                Opens externally. Prices and availability depend on the provider.
              </p>
            </div>
          </div>
        </div>

        {/* Back link */}
        <div className="mt-8">
          {district && (
            <Link
              to={`/district/${district.id}`}
              className="inline-flex items-center gap-2 text-sm text-primary font-medium hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to {district.name}
            </Link>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PlaceDetailPage;
