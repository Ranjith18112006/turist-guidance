import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Users, Ruler, Calendar, Utensils, Languages, Map, BedDouble, CarFront, Bus, CreditCard } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PlaceCard from "@/components/PlaceCard";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import { normalizeDistrictId } from "@/data/districts";
import { type PlaceCategory } from "@/data/places";
import { getDistrictImage } from "@/lib/districtImages";
import { useAppData } from "@/data/useAppData";

const DistrictDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { districts, places } = useAppData();
  const districtId = normalizeDistrictId(id);
  const district = districts.find((item) => item.id === districtId);
  const allPlaces = places.filter(
    (place) => place.districtId === districtId || place.relatedDistrictIds?.includes(districtId),
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<PlaceCategory | "all">("all");

  const filtered = useMemo(() => {
    return allPlaces.filter((p) => {
      const matchSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchCat = category === "all" || p.category === category;
      return matchSearch && matchCat;
    });
  }, [allPlaces, search, category]);

  if (!district) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-foreground">District not found</h1>
          <Link to="/districts" className="text-primary mt-4 inline-block">
            ← Back to districts
          </Link>
        </div>
      </div>
    );
  }

  const bannerImg = getDistrictImage(district.image);

  const nearbyDistrictObjects = district.nearbyDistricts
    .map((nid) => districts.find((d) => d.id === normalizeDistrictId(nid)))
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Banner */}
      <div className="relative h-72 md:h-96">
        <img src={bannerImg} alt={district.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/20 to-transparent" />
        <div className="absolute bottom-6 left-0 right-0 container mx-auto px-4">
          <Link
            to="/districts"
            className="inline-flex items-center gap-1 text-primary-foreground/80 text-sm mb-3 hover:text-primary-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All Districts
          </Link>
          <p className="text-primary-foreground/70 text-sm font-body">{district.tamilName}</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
            {district.name}
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary-foreground/80 font-body">
              {district.placesCount} places · {district.region} Tamil Nadu
            </span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Description */}
        <p className="text-muted-foreground max-w-3xl font-body text-base leading-relaxed">
          {district.description}
        </p>

        {/* Rich Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-card rounded-xl p-4 border border-border flex flex-col gap-1.5 col-span-1">
            <div className="flex items-center gap-2 text-primary">
              <Ruler className="w-4 h-4" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Area</span>
            </div>
            <p className="font-display text-base font-bold text-foreground">{district.area}</p>
          </div>

          <div className="bg-card rounded-xl p-4 border border-border flex flex-col gap-1.5 col-span-1">
            <div className="flex items-center gap-2 text-primary">
              <Users className="w-4 h-4" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Population</span>
            </div>
            <p className="font-display text-base font-bold text-foreground">{district.population}</p>
          </div>

          <div className="bg-card rounded-xl p-4 border border-border flex flex-col gap-1.5 col-span-1">
            <div className="flex items-center gap-2 text-primary">
              <Calendar className="w-4 h-4" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Best Season</span>
            </div>
            <p className="font-display text-sm font-bold text-foreground">{district.bestSeason}</p>
          </div>

          <div className="bg-card rounded-xl p-4 border border-border flex flex-col gap-1.5 col-span-1">
            <div className="flex items-center gap-2 text-primary">
              <Languages className="w-4 h-4" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Languages</span>
            </div>
            <p className="font-body text-sm text-foreground leading-snug">
              {district.languages.join(", ")}
            </p>
          </div>

          <div className="bg-card rounded-xl p-4 border border-border flex flex-col gap-1.5 col-span-2">
            <div className="flex items-center gap-2 text-primary">
              <Utensils className="w-4 h-4" />
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Famous Foods</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {district.famousFoods.map((food) => (
                <span
                  key={food}
                  className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium border border-primary/20"
                >
                  {food}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div>
          <h2 className="font-display text-xl font-bold text-foreground mb-3">Must-See Highlights</h2>
          <div className="flex flex-wrap gap-2">
            {district.highlights.map((h) => (
              <span
                key={h}
                className="text-sm px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-medium border border-border"
              >
                ✦ {h}
              </span>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div id="explore-places" className="scroll-mt-24">
          <h2 className="font-display text-xl font-bold text-foreground mb-4">
            Explore Places in {district.name}
          </h2>
          <div className="space-y-4 mb-6">
            <SearchBar value={search} onChange={setSearch} placeholder={`Search in ${district.name}...`} />
            <CategoryFilter selected={category} onChange={setCategory} />
          </div>

          {/* Places */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((p) => (
                <PlaceCard key={p.id} place={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground font-body">
                {allPlaces.length === 0
                  ? "Places coming soon for this district!"
                  : "No places match your filters."}
              </p>
            </div>
          )}
        </div>

        {/* Location Map */}
        <div className="bg-card rounded-2xl p-6 md:p-8 border border-border mt-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Map className="w-5 h-5 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-semibold">Map of {district.name}</h2>
          </div>
          <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-sm border border-border">
            <iframe
              title={`Map of ${district.name}`}
              src={`https://maps.google.com/maps?q=${district.name},%20Tamil%20Nadu&t=&z=11&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Booking System */}
        <div className="bg-card rounded-2xl p-6 md:p-8 border border-border mt-12 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-semibold">Bookings for {district.name}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Rooms */}
            <div
              onClick={(e) => {
                e.preventDefault();
                setCategory("hotel");
                setTimeout(() => {
                  document.getElementById('explore-places')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 50);
              }}
              className="group rounded-xl border border-border p-6 hover:border-primary/50 hover:shadow-card-hover transition-all text-center cursor-pointer bg-gradient-to-br from-background to-muted/20 relative z-10"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-teal-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BedDouble className="w-7 h-7 text-teal-500" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">Room Cap</h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">Book hotels, resorts & homestays near your destination.</p>
              <button className="text-sm font-semibold text-teal-600 bg-teal-50 rounded-lg px-4 py-2 w-full group-hover:bg-teal-500 group-hover:text-white transition-colors dark:bg-teal-500/20 dark:text-teal-400 pointer-events-none">
                Find Stays
              </button>
            </div>

            {/* Cabs */}
            <div
              onClick={(e) => {
                e.preventDefault();
                setCategory("all");
                setTimeout(() => {
                  document.getElementById('explore-places')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 50);
              }}
              className="group rounded-xl border border-border p-6 hover:border-primary/50 hover:shadow-card-hover transition-all text-center cursor-pointer bg-gradient-to-br from-background to-muted/20 relative z-10"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <CarFront className="w-7 h-7 text-amber-500" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">Cab Booking</h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">Hire private cabs for local sightseeing and outstation trips.</p>
              <button className="text-sm font-semibold text-amber-600 bg-amber-50 rounded-lg px-4 py-2 w-full group-hover:bg-amber-500 group-hover:text-white transition-colors dark:bg-amber-500/20 dark:text-amber-400 pointer-events-none">
                Explore Cabs & Places
              </button>
            </div>

            {/* Travels */}
            <div
              onClick={(e) => {
                e.preventDefault();
                setCategory("all");
                setTimeout(() => {
                  document.getElementById('explore-places')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 50);
              }}
              className="group rounded-xl border border-border p-6 hover:border-primary/50 hover:shadow-card-hover transition-all text-center cursor-pointer bg-gradient-to-br from-background to-muted/20 relative z-10"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-rose-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Bus className="w-7 h-7 text-rose-500" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">Travels</h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">Book bus or train tickets for your journey to the destination.</p>
              <button className="text-sm font-semibold text-rose-600 bg-rose-50 rounded-lg px-4 py-2 w-full group-hover:bg-rose-500 group-hover:text-white transition-colors dark:bg-rose-500/20 dark:text-rose-400 pointer-events-none">
                Explore Routes
              </button>
            </div>
          </div>
        </div>

        {/* Nearby Districts */}
        {nearbyDistrictObjects.length > 0 && (
          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Map className="w-5 h-5 text-primary" /> Nearby Districts
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {nearbyDistrictObjects.map((nd) => {
                if (!nd) return null;
                const ndImg = getDistrictImage(nd.image);
                return (
                  <Link
                    key={nd.id}
                    to={`/district/${nd.id}`}
                    className="group flex items-center gap-3 bg-card rounded-xl p-3 border border-border hover:border-primary/50 hover:shadow-card transition-all"
                  >
                    <img
                      src={ndImg}
                      alt={nd.name}
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors">
                        {nd.name}
                      </p>
                      <p className="text-xs text-muted-foreground font-body">{nd.tamilName}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default DistrictDetailPage;
