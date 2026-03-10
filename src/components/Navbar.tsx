import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brown/95 backdrop-blur-sm border-b border-gold/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="font-display text-lg md:text-xl font-bold text-gold">
            New JK Caterers
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                  location.pathname === link.to
                    ? "text-gold bg-gold/10"
                    : "text-cream/80 hover:text-gold hover:bg-gold/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href="tel:+919840045414"
            className="hidden md:flex items-center gap-2 bg-primary px-4 py-2 rounded-md text-primary-foreground text-sm font-semibold hover:bg-red-light transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-cream p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brown border-t border-gold/20 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === link.to
                      ? "text-gold bg-gold/10"
                      : "text-cream/80 hover:text-gold"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="tel:+919840045414"
                className="flex items-center gap-2 bg-primary px-4 py-3 rounded-md text-primary-foreground text-sm font-semibold mt-2"
              >
                <Phone className="w-4 h-4" />
                +91 98400 45414
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
