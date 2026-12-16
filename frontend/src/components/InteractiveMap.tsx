import { MapPin } from "lucide-react";
import { useState } from "react";
import { useAppData } from "@/data/useAppData";
import { Link } from "react-router-dom";

// Approximate relative coordinates for some major districts (0-100% scale)
const districtCoordinates: Record<string, { top: string; left: string }> = {
    chennai: { top: "15%", left: "85%" },
    kanchipuram: { top: "20%", left: "78%" },
    vellore: { top: "18%", left: "65%" },
    viluppuram: { top: "35%", left: "70%" },
    salem: { top: "40%", left: "50%" },
    erode: { top: "45%", left: "38%" },
    coimbatore: { top: "52%", left: "25%" },
    nilgiris: { top: "45%", left: "20%" },
    tiruchirappalli: { top: "55%", left: "60%" },
    thanjavur: { top: "60%", left: "75%" },
    nagapattinam: { top: "62%", left: "88%" },
    madurai: { top: "72%", left: "55%" },
    dindigul: { top: "68%", left: "45%" },
    ramanathapuram: { top: "80%", left: "72%" },
    thoothukudi: { top: "88%", left: "62%" },
    tirunelveli: { top: "90%", left: "50%" },
    kanyakumari: { top: "98%", left: "45%" },
};

interface InteractiveMapProps {
    onDistrictSelect: (districtId: string) => void;
    selectedDistrict: string;
}

const InteractiveMap = ({ onDistrictSelect, selectedDistrict }: InteractiveMapProps) => {
    const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);
    const { districts } = useAppData();

    // Map silhouette background (using a stylized vector placeholder that resembles a map)
    return (
        <div className="relative w-full aspect-[4/5] md:aspect-[3/2] bg-accent/20 rounded-2xl border border-border overflow-hidden flex items-center justify-center p-4">
            {/* Decorative background resembling a map grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '24px 24px' }} />

            {/* Container for the map points */}
            <div className="relative w-full max-w-md h-full max-h-[600px] border border-primary/10 rounded-xl bg-gradient-to-br from-background to-muted/30 shadow-inner">

                {/* Connection lines (simplified decoration) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" preserveAspectRatio="none">
                    <path d="M 85% 15% L 78% 20% L 65% 18% L 70% 35% L 60% 55% L 75% 60% L 88% 62%" stroke="currentColor" fill="none" strokeWidth="1" strokeDasharray="4 4" />
                    <path d="M 70% 35% L 50% 40% L 38% 45% L 25% 52% L 45% 68% L 55% 72% L 50% 90% L 45% 98%" stroke="currentColor" fill="none" strokeWidth="1" strokeDasharray="4 4" />
                </svg>

                {Object.entries(districtCoordinates).map(([id, coords]) => {
                    const district = districts.find((d) => d.id === id);
                    if (!district) return null;

                    const isSelected = selectedDistrict === id;
                    const isHovered = hoveredDistrict === id;

                    return (
                        <div
                            key={id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                            style={{ top: coords.top, left: coords.left }}
                            onClick={() => onDistrictSelect(id)}
                            onMouseEnter={() => setHoveredDistrict(id)}
                            onMouseLeave={() => setHoveredDistrict(null)}
                        >
                            <div className={`relative flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${isSelected ? 'bg-primary/20 scale-125' : 'hover:bg-primary/10 hover:scale-110'}`}>
                                <MapPin className={`w-5 h-5 transition-colors ${isSelected ? 'text-primary' : 'text-muted-foreground group-hover:text-primary'}`} />

                                {/* Ping animation for selected */}
                                {isSelected && (
                                    <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-30 animate-ping" />
                                )}
                            </div>

                            {/* Tooltip visible on hover or select */}
                            {(isHovered || isSelected) && (
                                <div className={`absolute left-1/2 -translate-x-1/2 mt-1 px-3 py-1.5 rounded-lg bg-popover text-popover-foreground text-xs font-semibold whitespace-nowrap shadow-md border border-border z-10 transition-all ${isSelected ? 'scale-100 opacity-100' : 'animate-in fade-in zoom-in duration-200'}`}>
                                    {district.name}
                                    <div className="text-[10px] text-muted-foreground font-normal">{district.tamilName}</div>
                                </div>
                            )}
                        </div>
                    );
                })}

                {/* Info Box for Selected District */}
                {selectedDistrict && (
                    <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-64 bg-card/90 backdrop-blur-md border border-border p-4 rounded-xl shadow-lg animate-in slide-in-from-bottom-4 fade-in">
                        {(() => {
                            const d = districts.find(x => x.id === selectedDistrict);
                            if (!d) return null;
                            return (
                                <>
                                    <h3 className="font-display font-bold text-lg text-primary">{d.name}</h3>
                                    <p className="text-xs text-muted-foreground mb-3">{d.region} Tamil Nadu</p>
                                    <Link to={`/district/${d.id}`} className="inline-flex items-center justify-center w-full py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity">
                                        Explore <MapPin className="ml-2 w-3 h-3" />
                                    </Link>
                                </>
                            )
                        })()}
                    </div>
                )}
            </div>

            <div className="absolute top-4 left-4 text-xs font-medium text-muted-foreground bg-background/80 px-3 py-1.5 rounded-full border border-border backdrop-blur-sm">
                Interactive Map (Top Destinations)
            </div>
        </div>
    );
};

export default InteractiveMap;
