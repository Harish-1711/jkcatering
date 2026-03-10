import { Link } from "react-router-dom";
import { Phone, MapPin, Clock, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-brown text-cream/80">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-display text-xl font-bold text-gold mb-4">New JK Caterers</h3>
            <p className="text-sm leading-relaxed mb-4">
              Premium catering services in Chennai for weddings, corporate events, and family functions. Serving delicious food with professional service since years.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center text-gold hover:bg-gold/20 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-gold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Home", "About", "Services", "Menu", "Gallery", "Reviews", "Contact"].map((link) => (
                <Link
                  key={link}
                  to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                  className="text-sm hover:text-gold transition-colors"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-gold mb-4">Our Services</h4>
            <div className="flex flex-col gap-2 text-sm">
              <span>Wedding Catering</span>
              <span>Corporate Events</span>
              <span>Birthday Parties</span>
              <span>Outdoor Catering</span>
              <span>Buffet Catering</span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-gold mb-4">Contact Info</h4>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>Old No: 27, New No: 1, Khan 7th Street, Thousand Lights, Chennai 600006</span>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href="tel:+919840045414" className="hover:text-gold transition-colors">+91 98400 45414</a>
              </div>
              <div className="flex gap-3 items-center">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span>Daily: 6:00 AM – 10:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/10">
        <div className="container mx-auto px-4 py-4 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} New JK Caterers And Contractors. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
