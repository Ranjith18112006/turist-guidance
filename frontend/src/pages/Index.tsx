import { Link } from "react-router-dom";
import { MapPin, Compass, Star, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DistrictCard from "@/components/DistrictCard";
import { districts } from "@/data/districts";
import { places } from "@/data/places";
import { categories } from "@/data/categories";
import { useAppData } from "@/data/useAppData";
const heroImg = "/images/tourvista-tamil-nadu-collage.png";

const FEATURED_DISTRICT_IDS = ["chennai", "madurai", "thanjavur", "kanyakumari", "nilgiris", "coimbatore"];

const Index = () => {
  const { districts, places } = useAppData();
  const featuredDistricts = FEATURED_DISTRICT_IDS.map((id) =>
    districts.find((district) => district.id === id),
  ).filter((district) => district != null);
  const topPlaces = (
    places.filter((place) => place.rating >= 4.7).length
      ? places.filter((place) => place.rating >= 4.7)
      : places.filter((place) => place.category === "temple" || place.category === "attraction")
  ).slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden py-16">
        <img
          src={heroImg}
          alt="TourVista collage showcasing Tamil Nadu destinations and attractions"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        <div className="relative container mx-auto px-4">
          <div className="w-full max-w-[820px] animate-fade-in">
            <p className="text-primary font-medium text-sm tracking-widest uppercase mb-4 font-body">
              Discover Tamil Nadu
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground leading-[0.9] mb-6">
              Explore the Land of{" "}
              <span className="text-gradient">Tamil Nadu</span>
            </h1>
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-8 max-w-xl font-body">
              Your travel companion across 38 districts — from ancient temples to misty hill stations,
              pristine beaches to vibrant cities.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link
                to="/districts"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-hero hover:opacity-90 transition-opacity"
              >
                <Compass className="w-5 h-5" />
                Explore Districts
              </Link>
            </div>

            {/* Feature Categories */}
            <div className="flex flex-wrap gap-3 mb-12 max-w-[700px]">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/category/${category.id}`}
                  className="inline-flex items-center px-4 py-2 rounded-full bg-primary-foreground/15 text-primary-foreground text-sm font-medium backdrop-blur-md border border-primary-foreground/20 hover:bg-primary-foreground/25 transition-colors shadow-sm gap-1.5"
                >
                  <span className="text-base">{category.icon}</span> {category.name}
                </Link>
              ))}
            </div>

            {/* Stats */}
            <div className="flex w-full max-w-[620px] justify-between gap-4 sm:gap-6 md:gap-8">
              {[
                { label: "Districts", value: "38" },
                { label: "Places", value: "600+" },
                { label: "Temples", value: "300+" },
              ].map((stat) => (
                <div key={stat.label} className="flex-1 min-w-0">
                  <p className="font-display text-3xl md:text-5xl font-bold text-primary-foreground leading-none">
                    {stat.value}
                  </p>
                  <p className="text-xs text-primary-foreground/60 font-body mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Districts */}
      <section id="featured" className="container mx-auto px-4 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-primary font-medium text-sm tracking-widest uppercase mb-2 font-body">
              Popular Destinations
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Featured Districts
            </h2>
          </div>
          <Link
            to="/districts"
            className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            View all 38 districts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDistricts.map((d, i) => (
            <DistrictCard key={d.id} district={d} index={i} />
          ))}
        </div>

        <div className="sm:hidden mt-6 text-center">
          <Link
            to="/districts"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary"
          >
            View all 38 districts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Top Rated */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary font-medium text-sm tracking-widest uppercase mb-2 font-body">
              Highly Rated
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Must-Visit Places
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {topPlaces.map((place) => (
              <Link
                key={place.id}
                to={`/place/${place.id}`}
                className="group flex items-start gap-4 p-6 rounded-xl bg-card shadow-card hover:shadow-card-hover transition-all hover:-translate-y-0.5"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-hero flex items-center justify-center">
                  <Star className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                    {place.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{place.description}</p>
                  {place.rating > 0 && (
                    <div className="flex items-center gap-2 mt-2">
                      <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                      <span className="text-sm font-medium">{place.rating}</span>
                      {place.reviewsCount > 0 && (
                        <span className="text-xs text-muted-foreground">
                          ({place.reviewsCount} reviews)
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-hero p-12 md:p-16 text-center">
          <div className="relative z-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Explore Tamil Nadu?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto font-body">
              Discover temples, hill stations, beaches, and authentic cuisine across all 38 districts.
            </p>
            <Link
              to="/districts"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-card text-foreground font-semibold shadow-card-hover hover:shadow-hero transition-all"
            >
              <MapPin className="w-5 h-5 text-primary" />
              Start Exploring
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
