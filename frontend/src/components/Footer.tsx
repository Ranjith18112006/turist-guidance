import { MapPin, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <MapPin className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display text-lg font-bold">TN Guide</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Your ultimate travel companion for exploring the beauty and heritage of Tamil Nadu, India.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>All Districts</li>
              <li>Attractions</li>
              <li>Hotels & Stays</li>
              <li>Restaurants</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Popular Districts</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>Chennai</li>
              <li>Madurai</li>
              <li>Thanjavur</li>
              <li>The Nilgiris</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-50">© 2026 TN Guide. All rights reserved.</p>
          <p className="text-xs opacity-50 flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-primary fill-primary" /> for Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
