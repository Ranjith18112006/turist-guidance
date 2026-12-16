import { Link } from "react-router-dom";
import { Star, MapPin } from "lucide-react";
import type { Place } from "@/data/places";
import { categoryIcons } from "@/data/places";

interface PlaceCardProps {
  place: Place;
}

const PlaceCard = ({ place }: PlaceCardProps) => {
  const cardImage = place.image || `/images/districts/${place.districtId}.jpg`;

  return (
    <Link
      to={`/place/${place.id}`}
      className="group block rounded-xl bg-card shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 p-5"
    >
      <div className="flex items-start gap-4">
        <img
          src={cardImage}
          alt={place.name}
          className="w-12 h-12 rounded-lg object-cover border border-border shrink-0 bg-muted"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-base font-semibold text-foreground group-hover:text-primary transition-colors truncate">
            {place.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
            {place.description}
          </p>

          <div className="flex items-center gap-4 mt-3">
            {place.rating > 0 && (
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                <span className="text-sm font-medium text-foreground">{place.rating}</span>
                {place.reviewsCount > 0 && (
                  <span className="text-xs text-muted-foreground">({place.reviewsCount})</span>
                )}
              </div>
            )}
            {place.entryFee && (
              <span className="text-xs text-muted-foreground">{place.entryFee}</span>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 mt-2">
            {place.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PlaceCard;
