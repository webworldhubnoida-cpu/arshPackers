import { Truck, Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground pt-16 pb-6">
    <div className="container mx-auto px-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Company */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Truck className="text-secondary" size={28} />
            <span className="font-display font-extrabold text-lg">Arsh Packers & Movers</span>
          </div>
          <p className="text-primary-foreground/70 text-sm leading-relaxed mb-4">
            Trusted packers and movers since 2017. We provide safe, fast & affordable relocation services across Madhya Pradesh and Chhattisgarh.
          </p>
          <p className="text-xs text-primary-foreground/50">GST: 23AFPPI7896L1ZL</p>
          <p className="text-xs text-primary-foreground/50">UDYAM: UDYAM-MP-03-0010071</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-secondary mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            {["Home", "About", "Services", "Service Areas", "Gallery", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase().replace(" ", "-")}`} className="hover:text-secondary transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-bold text-secondary mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/70">
            {["House Shifting", "Office Relocation", "Car Transport", "Bike Transport", "Packing & Unpacking", "Warehouse Storage"].map((s) => (
              <li key={s}>
                <a href="#services" className="hover:text-secondary transition-colors">{s}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-secondary mb-4">Contact Info</h4>
          <div className="space-y-3 text-sm text-primary-foreground/70">
            <div className="flex items-start gap-2">
              <Phone size={16} className="shrink-0 mt-0.5 text-secondary" />
              <div>
                <a href="tel:+919424364906" className="hover:text-secondary transition-colors">+91 9424364906</a>
                <br />
                <a href="tel:+919329124527" className="hover:text-secondary transition-colors">+91 9329124527</a>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Mail size={16} className="shrink-0 mt-0.5 text-secondary" />
              <a href="mailto:info@arshpackersandmovers.com" className="hover:text-secondary transition-colors break-all">info@arshpackersandmovers.com</a>
            </div>
            <div className="flex items-start gap-2">
              <MapPin size={16} className="shrink-0 mt-0.5 text-secondary" />
              <span>Shop No. 4, Kotma Road, Anuppur, Bijuri, MP 484224</span>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <a href="https://www.instagram.com/arsh_packers/" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
              <Instagram size={20} />
            </a>
            <a href="https://www.facebook.com/arshpackersandmovers/" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
              <Facebook size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 pt-6 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} Arsh Packers and Movers. All Rights Reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
