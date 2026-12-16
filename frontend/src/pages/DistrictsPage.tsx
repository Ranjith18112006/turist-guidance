import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DistrictCard from "@/components/DistrictCard";
import SearchBar from "@/components/SearchBar";
import { useAppData } from "@/data/useAppData";

const regions = ["All", "North", "South", "Central", "West"] as const;

const DistrictsPage = () => {
  const { districts } = useAppData();
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState<string>("All");

  const filtered = useMemo(() => {
    return districts.filter((d) => {
      const matchSearch =
        !search ||
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.tamilName.includes(search) ||
        d.highlights.some((h) => h.toLowerCase().includes(search.toLowerCase()));
      const matchRegion = regionFilter === "All" || d.region === regionFilter;
      return matchSearch && matchRegion;
    });
  }, [districts, search, regionFilter]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-10">
        {/* Page header */}
        <div className="mb-8">
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-2 font-body">
            Browse
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            All 38 Districts
          </h1>
          <p className="text-muted-foreground mt-2 font-body">
            Explore tourist attractions, hotels, restaurants, and more across Tamil Nadu.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1">
            <SearchBar value={search} onChange={setSearch} placeholder="Search districts..." />
          </div>
          <div className="flex flex-wrap gap-2">
            {regions.map((r) => (
              <button
                key={r}
                onClick={() => setRegionFilter(r)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  regionFilter === r
                    ? "bg-primary text-primary-foreground shadow-hero"
                    : "bg-card text-muted-foreground hover:bg-muted shadow-card"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((d, i) => (
              <DistrictCard key={d.id} district={d} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-body">No districts found matching your search.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default DistrictsPage;
