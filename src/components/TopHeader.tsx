import { Phone, Mail, Instagram, Facebook } from "lucide-react";

const TopHeader = () => {
  return (
    <div className="bg-primary overflow-hidden">
      <div className="animate-scroll-left whitespace-nowrap py-2 flex items-center gap-8 text-primary-foreground text-sm">
        {[1, 2].map((i) => (
          <div key={i} className="flex items-center gap-8 shrink-0">
            <a href="tel:+919424364906" className="flex items-center gap-1.5 hover:text-secondary transition-colors">
              <Phone size={14} /> +91 9424364906
            </a>
            <a href="tel:+919329124527" className="flex items-center gap-1.5 hover:text-secondary transition-colors">
              <Phone size={14} /> +91 9329124527
            </a>
            <a href="mailto:info@arshpackersandmovers.com" className="flex items-center gap-1.5 hover:text-secondary transition-colors">
              <Mail size={14} /> info@arshpackersandmovers.com
            </a>
            <a href="https://www.instagram.com/arsh_packers/" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
              <Instagram size={14} />
            </a>
            <a href="https://www.facebook.com/arshpackersandmovers/" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
              <Facebook size={14} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopHeader;
