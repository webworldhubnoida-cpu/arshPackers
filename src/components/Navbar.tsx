import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Truck } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-md shadow-md">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="flex items-center gap-2">
          <Truck className="text-secondary" size={32} />
          <span className="font-display font-extrabold text-xl text-primary">
            Arsh Packers<span className="text-secondary"> & Movers</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className="text-sm font-medium text-foreground hover:text-secondary transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:+919424364906"
            className="bg-secondary text-secondary-foreground px-4 py-2 rounded-md text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Call Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-card border-t border-border px-4 pb-4">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-foreground hover:text-secondary transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:+919424364906"
            className="block mt-2 bg-secondary text-secondary-foreground text-center px-4 py-2 rounded-md font-semibold"
          >
            Call Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
