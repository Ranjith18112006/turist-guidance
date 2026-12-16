import { useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Map, Search, BedDouble, CarFront, Bus, CreditCard, ChevronRight, IndianRupee } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";
import { useAppData } from "@/data/useAppData";
import { Link } from "react-router-dom";

const COLORS = ['#0ea5e9', '#8b5cf6', '#f59e0b', '#10b981'];

type TripPlan = {
    districtName: string;
    totalBudget: number;
    summary: string[];
    days: Array<{
        day: string;
        title: string;
        cost: number;
        description: string;
    }>;
};

const PlanTripDashboard = () => {
    const { districts } = useAppData();
    const [budget, setBudget] = useState({
        stay: 5000,
        travel: 3000,
        food: 2000,
        activities: 1500,
    });

    const [searchDistrict, setSearchDistrict] = useState("");
    const [selectedDistrictId, setSelectedDistrictId] = useState("madurai");
    const [tripPlan, setTripPlan] = useState<TripPlan | null>(null);

    const totalBudget = Object.values(budget).reduce((a, b) => a + b, 0);
    const selectedDistrict = districts.find((district) => district.id === selectedDistrictId) ?? districts[0];

    const budgetData = [
        { name: "Accommodation", value: budget.stay },
        { name: "Transport", value: budget.travel },
        { name: "Food", value: budget.food },
        { name: "Activities", value: budget.activities },
    ];

    const filteredDistricts = useMemo(() => {
        const query = searchDistrict.trim().toLowerCase();

        if (!query) {
            return districts.slice(0, 5);
        }

        return districts.filter(d =>
            d.name.toLowerCase().includes(query) ||
            d.region.toLowerCase().includes(query) ||
            d.tamilName.toLowerCase().includes(query)
        ).slice(0, 5);
    }, [searchDistrict, districts]);

    const handleBudgetChange = (category: keyof typeof budget, value: string) => {
        const num = parseInt(value, 10);
        if (!isNaN(num)) {
            setBudget(prev => ({ ...prev, [category]: num }));
        } else {
            setBudget(prev => ({ ...prev, [category]: 0 }));
        }
    };

    const budgetSuggestedDistricts = useMemo(() => {
        if (selectedDistrict) {
            const nearbyDistricts = selectedDistrict.nearbyDistricts
                .map((id) => districts.find((d) => d.id === id))
                .filter((district): district is (typeof districts)[number] => Boolean(district));

            return [selectedDistrict, ...nearbyDistricts].slice(0, 4);
        }

        let matches: string[] = [];

        if (totalBudget < 10000) {
            matches = ["kanyakumari", "dindigul", "pudukkottai", "ariyalur"];
        } else if (totalBudget >= 10000 && totalBudget < 25000) {
            matches = ["madurai", "thanjavur", "ramanathapuram", "tiruchirappalli", "salem", "vellore"];
        } else {
            matches = ["chennai", "nilgiris", "coimbatore", "kanyakumari", "madurai"];
        }

        return districts
            .filter(d => matches.includes(d.id))
            .slice(0, 4);
    }, [selectedDistrict, totalBudget, districts]);

    const handleStartPlanning = () => {
        const destination = selectedDistrict ?? budgetSuggestedDistricts[0] ?? filteredDistricts[0] ?? districts[0];

        const plan: TripPlan = {
            districtName: destination.name,
            totalBudget,
            summary: [
                `${destination.name} is the strongest match for your current budget range.`,
                `Estimated stay cost: ₹${budget.stay.toLocaleString()}`,
                `Travel and local movement: ₹${budget.travel.toLocaleString()}`,
                `Food and activities remain well within your total plan.`,
            ],
            days: [
                {
                    day: "Day 1",
                    title: "Arrival and local heritage walk",
                    cost: Math.round(budget.stay * 0.45 + budget.food * 0.25),
                    description: `Check in, settle into ${destination.name}, and enjoy a relaxed evening with local cuisine and landmarks close to your stay.`,
                },
                {
                    day: "Day 2",
                    title: "District highlights and food trail",
                    cost: Math.round(budget.activities * 0.55 + budget.food * 0.35 + budget.travel * 0.2),
                    description: `Visit the most popular sightseeing areas, try regional dishes, and keep enough buffer for travel between locations.`,
                },
                {
                    day: "Day 3",
                    title: "Scenic outing and departure",
                    cost: Math.round(budget.travel * 0.3 + budget.activities * 0.25 + budget.stay * 0.2),
                    description: `Wrap up with a scenic stop, quick shopping, and smooth departure planning before leaving ${destination.name}.`,
                },
            ],
        };

        setTripPlan(plan);
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero Section */}
            <section className="bg-muted py-12 md:py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
                        Plan Your <span className="text-primary">Perfect Trip</span>
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
                        Set your budget, find the best districts to explore, and book your stay and travel elements all in one place.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12 space-y-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Content Area */}
                    <div className="lg:col-span-3 space-y-8 max-w-4xl mx-auto">

                        {/* Map & District Search Integration */}
                        <div className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-sm">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Map className="w-5 h-5 text-primary" />
                                </div>
                                <h2 className="font-display text-2xl font-semibold">Where do you want to go?</h2>
                            </div>

                            <div className="relative mb-6">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search over 38 districts in Tamil Nadu..."
                                    className="w-full bg-muted/50 border border-border rounded-xl py-3 pl-12 pr-4 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-body"
                                    value={searchDistrict}
                                    onChange={(e) => setSearchDistrict(e.target.value)}
                                />
                            </div>

                            <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 px-3 py-2">
                                <div>
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-primary/80">Selected district</p>
                                    <p className="font-display text-lg font-semibold text-foreground">{selectedDistrict.name}</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSearchDistrict(selectedDistrict.name)}
                                    className="rounded-full border border-primary/20 bg-background px-3 py-1.5 text-xs font-medium text-primary"
                                >
                                    Use this district
                                </button>
                            </div>

                            {filteredDistricts.length > 0 ? (
                                <div className="space-y-3">
                                    {filteredDistricts.map((district) => {
                                        const isSelected = district.id === selectedDistrictId;

                                        return (
                                            <button
                                                key={district.id}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedDistrictId(district.id);
                                                    setSearchDistrict(district.name);
                                                }}
                                                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors ${isSelected
                                                    ? "border-primary/60 bg-primary/5"
                                                    : "border-border bg-background hover:border-primary/60 hover:bg-primary/5"}`}
                                            >
                                                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                    <Map className="h-5 w-5" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-display text-base font-semibold text-foreground">{district.name}</p>
                                                    <p className="text-sm text-muted-foreground">{district.region} · {district.placesCount} places</p>
                                                </div>
                                                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                            </button>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="rounded-xl border border-dashed border-border bg-muted/30 p-4 text-sm text-muted-foreground">
                                    No districts match your search. Try a district name or region like “Madurai”, “North”, or “Coimbatore”.
                                </div>
                            )}
                        </div>

                        {/* Sidebar Area - Budget Planner */}
                        <div className="lg:col-span-3 max-w-2xl mx-auto w-full">
                            <div className="bg-card rounded-2xl p-6 md:p-8 border border-border shadow-sm sticky top-24">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                            <IndianRupee className="w-5 h-5 text-primary" />
                                        </div>
                                        <h2 className="font-display text-2xl font-semibold">Budget Planner</h2>
                                    </div>
                                </div>

                                <div className="mb-4 rounded-xl border border-border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
                                    Planning for <span className="font-semibold text-foreground">{selectedDistrict.name}</span>
                                </div>

                                <div className="mb-6">
                                    <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold mb-1">Total Estimated</p>
                                    <p className="font-display text-4xl font-bold text-primary flex items-center">
                                        ₹{totalBudget.toLocaleString()}
                                    </p>
                                </div>

                                {/* Chart */}
                                <div className="h-48 mb-6">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={budgetData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {budgetData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <RechartsTooltip
                                                formatter={(value: number) => [`₹${value.toLocaleString()}`, "Budget"]}
                                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>

                                {/* Form Inputs */}
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-sm font-medium flex justify-between mb-1">
                                            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#0ea5e9]"></span> Accommodation</span>
                                            <span className="text-muted-foreground">₹{budget.stay.toLocaleString()}</span>
                                        </label>
                                        <input
                                            type="range"
                                            min="0" max="50000" step="500"
                                            value={budget.stay}
                                            onChange={(e) => handleBudgetChange('stay', e.target.value)}
                                            className="w-full accent-[#0ea5e9]"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium flex justify-between mb-1">
                                            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#8b5cf6]"></span> Transport/Travels</span>
                                            <span className="text-muted-foreground">₹{budget.travel.toLocaleString()}</span>
                                        </label>
                                        <input
                                            type="range"
                                            min="0" max="20000" step="500"
                                            value={budget.travel}
                                            onChange={(e) => handleBudgetChange('travel', e.target.value)}
                                            className="w-full accent-[#8b5cf6]"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium flex justify-between mb-1">
                                            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#f59e0b]"></span> Food</span>
                                            <span className="text-muted-foreground">₹{budget.food.toLocaleString()}</span>
                                        </label>
                                        <input
                                            type="range"
                                            min="0" max="15000" step="500"
                                            value={budget.food}
                                            onChange={(e) => handleBudgetChange('food', e.target.value)}
                                            className="w-full accent-[#f59e0b]"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium flex justify-between mb-1">
                                            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#10b981]"></span> Activities</span>
                                            <span className="text-muted-foreground">₹{budget.activities.toLocaleString()}</span>
                                        </label>
                                        <input
                                            type="range"
                                            min="0" max="10000" step="500"
                                            value={budget.activities}
                                            onChange={(e) => handleBudgetChange('activities', e.target.value)}
                                            className="w-full accent-[#10b981]"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleStartPlanning}
                                    className="w-full mt-8 bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity shadow-hero"
                                >
                                    Start Planning
                                </button>

                                {tripPlan && (
                                    <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                                        <div className="flex items-center justify-between gap-3">
                                            <div>
                                                <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Trip plan</p>
                                                <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">{tripPlan.districtName}</h3>
                                            </div>
                                            <div className="rounded-full bg-background px-3 py-2 text-sm font-semibold text-primary">
                                                ₹{tripPlan.totalBudget.toLocaleString()}
                                            </div>
                                        </div>

                                        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                                            {tripPlan.summary.map((item) => (
                                                <li key={item} className="flex gap-2">
                                                    <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="mt-5 space-y-3">
                                            {tripPlan.days.map((day) => (
                                                <div key={day.day} className="rounded-xl border border-border bg-background p-3">
                                                    <div className="flex items-center justify-between gap-2">
                                                        <p className="font-semibold text-foreground">{day.day}</p>
                                                        <span className="text-xs font-medium text-primary">₹{day.cost.toLocaleString()}</span>
                                                    </div>
                                                    <p className="mt-1 text-sm font-medium text-foreground">{day.title}</p>
                                                    <p className="mt-1 text-sm text-muted-foreground">{day.description}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Budget Suggestions */}
                                <div className="mt-8 pt-8 border-t border-border">
                                    <h3 className="font-display font-semibold text-lg mb-4 text-foreground">
                                        Recommended based on budget:
                                    </h3>
                                    <div className="space-y-3">
                                        {budgetSuggestedDistricts.map(d => (
                                            <Link to={`/district/${d.id}`} key={`budget-rec-${d.id}`} className="flex items-center gap-3 p-3 rounded-xl border border-border bg-background hover:border-primary/50 hover:shadow-sm transition-all group">
                                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                                    <Map className="w-4 h-4 text-primary" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="font-display font-semibold text-sm truncate group-hover:text-primary transition-colors">{d.name}</p>
                                                    <p className="text-xs text-muted-foreground truncate">{d.region} Tamil Nadu</p>
                                                </div>
                                                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default PlanTripDashboard;
