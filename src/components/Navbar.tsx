import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import QuoteForm from "./QuoteForm";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "House Shifting",
  "Office Relocation",
  "Car Transport",
  "Bike Transport",
  "Packing & Unpacking",
  "Warehouse & Storage",
  "Loading & Unloading",
  "Pet Relocation",
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleQuoteClick = (service?: string) => {
    setSelectedService(service);
    setShowQuote(true);
    setDropdownOpen(false);
  };

  return (
    <>
      <nav 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-card/95 backdrop-blur-md shadow-md py-2" : "bg-card py-4"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between ">
          <Link to="/" className="flex items-center h-full hover:opacity-80 transition-opacity">
            <img src="/gallery/logo-navbar.png" alt="Arsh Packers and Movers Logo" className="h-14 w-auto object-contain " />
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className={`relative text-sm font-medium transition-colors hover:text-secondary group ${
                  location.pathname === l.href ? "text-secondary" : "text-foreground"
                }`}
              >
                {l.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full ${
                  location.pathname === l.href ? "w-full" : ""
                }`} />
              </Link>
            ))}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="bg-secondary text-secondary-foreground px-6 py-2 rounded-md text-sm font-semibold shadow-sm hover:shadow-md transition-all flex items-center gap-2"
              >
                Get Quote
                <ChevronDown size={16} className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
              </motion.button>
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-56 bg-card rounded-md shadow-lg border border-border z-10"
                  >
                    <div className="py-1">
                      {services.map((service) => (
                        <a
                          key={service}
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            handleQuoteClick(service);
                          }}
                          className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-secondary"
                        >
                          {service}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden bg-card border-t border-border overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                {navLinks.map((l) => (
                  <Link
                    key={l.href}
                    to={l.href}
                    onClick={() => setOpen(false)}
                    className={`text-lg font-medium transition-colors hover:text-secondary ${
                      location.pathname === l.href ? "text-secondary" : "text-foreground"
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
                <button
                  onClick={() => {
                    setOpen(false);
                    handleQuoteClick();
                  }}
                  className="w-full mt-2 bg-secondary text-secondary-foreground text-center px-4 py-3 rounded-md font-semibold text-lg shadow-sm"
                >
                  Get Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      {showQuote && <QuoteForm onClose={() => setShowQuote(false)} selectedService={selectedService} />}
    </>
  );
};

export default Navbar;
