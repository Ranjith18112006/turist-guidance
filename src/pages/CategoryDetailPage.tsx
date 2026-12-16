import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { categories } from "@/data/categories";

const CategoryDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const category = categories.find((c) => c.id === id);

    if (!category) {
        return (
            <div className="min-h-screen bg-background flex flex-col">
                <Header />
                <main className="flex-1 flex flex-col items-center justify-center p-4">
                    <h1 className="text-2xl font-bold text-foreground mb-4">Category not found</h1>
                    <Link to="/" className="text-primary hover:underline flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back to Home
                    </Link>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />

            <main className="flex-1 pb-20">
                {/* Hero Section */}
                <section className="bg-primary/5 py-16 md:py-24 border-b border-border">
                    <div className="container mx-auto px-4 text-center">
                        <div className="text-6xl mb-6">{category.icon}</div>
                        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
                            {category.name}
                        </h1>
                        <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
                            Explore the finest {category.name.toLowerCase()} in Tamil Nadu.
                        </p>
                    </div>
                </section>

                <div className="container mx-auto px-4 mt-12 space-y-16">
                    {category.sections.map((section, idx) => (
                        <div key={idx} className="space-y-8">
                            <h2 className="font-display text-3xl font-bold text-foreground pb-4 border-b border-border">
                                {section.title}
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {section.items.map((item, itemIdx) => (
                                    <div key={itemIdx} className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden hover:shadow-md transition-shadow group">
                                        <div className="h-48 bg-muted overflow-hidden relative">
                                            {item.image ? (
                                                <img
                                                    src={(item.image.startsWith('http') || item.image.startsWith('/')) ? item.image : `/images/districts/${item.image}.jpg`}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                    onError={(e) => {
                                                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800&auto=format&fit=crop';
                                                    }}
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                                                    <span className="text-4xl">{category.icon}</span>
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                                                <h3 className="text-xl font-bold text-white leading-tight">{item.name}</h3>
                                            </div>
                                        </div>

                                        <div className="p-5">
                                            {item.description && (
                                                <p className="text-sm text-foreground/80 mb-4 font-medium">{item.description}</p>
                                            )}

                                            {item.subItems && item.subItems.length > 0 && (
                                                <ul className="space-y-2">
                                                    {item.subItems.map((sub, subIdx) => (
                                                        <li key={subIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                                                            <span className="leading-snug">{sub}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="mt-16 bg-primary/5 rounded-2xl p-8 border border-primary/10 text-center max-w-2xl mx-auto flex flex-col items-center">
                        <h3 className="font-display text-2xl font-bold mb-3">Ready to visit?</h3>
                        <p className="text-muted-foreground mb-6 text-center">
                            Find out more detailed views and specific locations across all interconnected districts.
                        </p>
                        <Link
                            to="/districts"
                            className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-sm"
                        >
                            Explore All Districts
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CategoryDetailPage;
