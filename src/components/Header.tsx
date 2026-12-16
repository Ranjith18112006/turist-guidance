import { Link, useNavigate } from "react-router-dom";
import { MapPin, Search, Menu, X, ArrowLeft, LogOut } from "lucide-react";
import { useEffect, useState } from "react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ fullName?: string; email?: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("tn-guide-current-user");
      setCurrentUser(storedUser ? JSON.parse(storedUser) : null);
    } catch {
      setCurrentUser(null);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("tn-guide-current-user");
    setCurrentUser(null);
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-1.5 -ml-1 text-muted-foreground hover:text-primary transition-colors rounded-full hover:bg-muted"
            aria-label="Go Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">
              TN <span className="text-primary">Guide</span>
            </span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/districts" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Districts
          </Link>
          <Link to="/contribute" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Contribute
          </Link>
          <Link to="/admin" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Admin
          </Link>
          <Link to="/plan-trip" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Plan Trip
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {currentUser ? (
            <>
              <span className="text-sm font-medium text-foreground">Hi, {currentUser.fullName || currentUser.email}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-medium hover:border-primary hover:text-primary transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background text-foreground text-sm font-medium hover:border-primary hover:text-primary transition-colors"
            >
              Login
            </Link>
          )}
          <Link
            to="/districts"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Search className="w-4 h-4" />
            Explore
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-foreground"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 py-4 space-y-3">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-foreground py-2">Home</Link>
          <Link to="/districts" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-foreground py-2">Districts</Link>
          <Link to="/contribute" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-foreground py-2">Contribute</Link>
          <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-foreground py-2">Admin</Link>
          <Link to="/plan-trip" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-foreground py-2">Plan Trip</Link>
          {currentUser ? (
            <button
              type="button"
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          ) : (
            <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-foreground py-2">Login</Link>
          )}
          <Link
            to="/districts"
            onClick={() => setMobileMenuOpen(false)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium"
          >
            <Search className="w-4 h-4" />
            Explore
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
