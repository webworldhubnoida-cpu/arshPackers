import { Phone, Mail, Instagram, Facebook, Linkedin, Youtube, Twitter, ShieldCheck, FileCheck } from "lucide-react";

const TopHeader = () => {
  return (
    <div className="bg-primary text-primary-foreground py-2 text-xs md:text-sm">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Left Side: GST, UDYAM, Email, Mobile */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-secondary" />
            <span className="font-semibold text-secondary">GST:</span> 23AFPPI7896L1ZL
          </div>
          <div className="flex items-center gap-1.5">
            <FileCheck size={14} className="text-secondary" />
            <span className="font-semibold text-secondary">UDYAM:</span> UDYAM-MP-03-0010071
          </div>
          <a href="mailto:info@arshpackersandmovers.com" className="hidden md:flex items-center gap-1.5 hover:text-secondary transition-colors">
            <Mail size={14} /> info@arshpackersandmovers.com
          </a>
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+919424364906" className="flex items-center gap-1.5 hover:text-secondary transition-colors whitespace-nowrap">
              <Phone size={14} /> +91 9424364906
            </a>
            <a href="tel:+919329124527" className="flex items-center gap-1.5 hover:text-secondary transition-colors whitespace-nowrap">
              <Phone size={14} /> +91 9329124527
            </a>
          </div>
        </div>

        {/* Right Side: Social Media Icons */}
        <div className="flex items-center gap-4">
          <a href="https://www.instagram.com/arsh_packers/" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
            <Instagram size={16} />
          </a>
          <a href="https://www.facebook.com/arshpackersandmovers/" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
            <Facebook size={16} />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
            <Linkedin size={16} />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
            <Youtube size={16} />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
            <Twitter size={16} />
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.965 1.406-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.261 7.929-7.261 4.162 0 7.398 2.967 7.398 6.93 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592 0 12.017 0z"/></svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
