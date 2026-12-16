import { categoryLabels, categoryIcons, type PlaceCategory } from "@/data/places";

interface CategoryFilterProps {
  selected: PlaceCategory | "all";
  onChange: (cat: PlaceCategory | "all") => void;
}

const categories: (PlaceCategory | "all")[] = [
  "all",
  "temple",
  "attraction",
  "hotel",
  "college",
  "marriage_hall",
  "restaurant",
  "hospital",
  "petrol_bunk",
];

const CategoryFilter = ({ selected, onChange }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selected === cat
              ? "bg-primary text-primary-foreground shadow-hero"
              : "bg-card text-muted-foreground hover:bg-muted shadow-card"
          }`}
        >
          {cat !== "all" && <span>{categoryIcons[cat]}</span>}
          {cat === "all" ? "All" : categoryLabels[cat]}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
