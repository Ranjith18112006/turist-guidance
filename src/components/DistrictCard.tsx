import { Link } from "react-router-dom";
import { MapPin, Calendar } from "lucide-react";
import type { District } from "@/data/districts";
import { getDistrictImage } from "@/lib/districtImages";

interface DistrictCardProps {
  district: District;
  index?: number;
}

const DistrictCard = ({ district, index = 0 }: DistrictCardProps) => {
  const img = getDistrictImage(district.image);

  return (
    <Link
      to={`/district/${district.id}`}
      className="group block rounded-xl overflow-hidden bg-card shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={img}
          alt={district.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-xs font-medium text-primary-foreground/80 font-body">
            {district.tamilName}
          </p>
          <h3 className="font-display text-lg font-bold text-primary-foreground">
            {district.name}
          </h3>
        </div>
        <div className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1">
          <MapPin className="w-3 h-3 text-primary" />
          <span className="text-xs font-medium text-foreground">{district.placesCount}</span>
        </div>
        {district.bestSeason && (
          <div className="absolute top-3 left-3 bg-primary/90 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1">
            <Calendar className="w-3 h-3 text-primary-foreground" />
            <span className="text-xs font-medium text-primary-foreground truncate max-w-[120px]">
              {district.bestSeason}
            </span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2 font-body">
          <span>📐 {district.area}</span>
          <span>👥 {district.population}</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {district.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {district.highlights.slice(0, 3).map((h) => (
            <span
              key={h}
              className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium"
            >
              {h}
            </span>
          ))}
        </div>
        {district.famousFoods && district.famousFoods.length > 0 && (
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground font-body">
              🍽️ <span className="font-medium text-foreground">Famous for:</span>{" "}
              {district.famousFoods.slice(0, 2).join(", ")}
            </p>
          </div>
        )}
      </div>
    </Link>
  );
};

export default DistrictCard;
