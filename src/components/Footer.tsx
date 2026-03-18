import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin, Youtube, Twitter, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const Footer = () => {
  useEffect(() => {
    const addGoogleTranslate = () => {
      if (document.getElementById("google-translate-script")) return;

      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);

      (window as any).googleTranslateElementInit = () => {
        if ((window as any).google && (window as any).google.translate) {
          new (window as any).google.translate.TranslateElement(
            {
              pageLanguage: "en",
              layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
            },
            "google_translate_element"
          );
        }
      };
    };

    addGoogleTranslate();
  }, []);

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* COMPANY */}
          <div>
            <div className="bg-white/90 p-3 rounded-xl shadow-lg inline-block mb-6">
              <img
                src="/gallery/logo-footer.jpeg"
                alt="Arsh Packers Logo"
                className="h-14 w-auto object-contain"
              />
            </div>

            <p className="text-slate-400 mb-6 leading-relaxed text-sm">
              Trusted packers and movers since 2017. We provide safe, fast & affordable relocation services across Madhya Pradesh and Chhattisgarh.
            </p>

            <p className="text-xs text-slate-500">GST: 23AFPPI7896L1ZL</p>
            <p className="text-xs text-slate-500 mb-6">UDYAM: UDYAM-MP-03-0010071</p>

            {/* SOCIAL ICONS */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: <Instagram size={18} />, link: "https://www.instagram.com/arsh_packers/", color: "hover:bg-pink-600" },
                { icon: <Facebook size={18} />, link: "https://www.facebook.com/arshpackersandmovers/", color: "hover:bg-blue-600" },
                { icon: <Linkedin size={18} />, link: "#", color: "hover:bg-blue-700" },
                { icon: <Youtube size={18} />, link: "#", color: "hover:bg-red-600" },
                { icon: <Twitter size={18} />, link: "#", color: "hover:bg-sky-500" },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-white/10 p-3 rounded-xl transition-all duration-300 text-white/80 hover:text-white border border-white/10 ${item.color} hover:scale-110 hover:-translate-y-1`}
                >
                  {item.icon}
                </a>
              ))}
            </div>

            {/* VISITOR COUNTER */}
            <div className="mt-8 bg-white/5 p-4 rounded-xl border border-white/10 w-fit">
              <p className="text-xs text-slate-500 uppercase mb-1">Visitors</p>
              <img
                src="https://hitwebcounter.com/counter/counter.php?page=arshpackers&style=0007&nbdigits=5&type=page&initCount=1250"
                alt="counter"
              />
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-secondary">
              Quick Links
            </h4>

            <ul className="space-y-4">
              {["Home", "About", "Services", "Service Areas", "Gallery", "Contact"].map((l) => (
                <li key={l}>
                  <Link
                    to={l === "Home" ? "/" : `/${l.toLowerCase().replace(" ", "-")}`}
                    className="text-slate-400 hover:text-secondary transition-all flex items-center gap-2 group"
                  >
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {l}
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  to="/certificates"
                  className="text-secondary font-semibold flex items-center gap-2 group"
                >
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  Our Certificates
                </Link>
              </li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-secondary">
              Our Services
            </h4>

            <ul className="space-y-4">
              {[
                "House Shifting",
                "Office Relocation",
                "Car Transport",
                "Bike Transport",
                "Packing & Unpacking",
                "Warehouse Storage",
              ].map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-slate-400 hover:text-secondary transition-all flex items-center gap-2 group"
                  >
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-secondary">
              Contact Us
            </h4>

            <div className="space-y-5 mb-6 text-slate-400 text-sm">
              <p className="flex items-start gap-3">
                <MapPin size={24} className="text-secondary shrink-0 mt-1" />
                <span>Shop No. 4, Ground Floor, Shri Nearby Ganesh Auto Parts, Ward No. 4, Kotma Road, Anuppur, Bijuri, Madhya Pradesh 484224</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone size={16} className="text-secondary" />
                <span>
                  <a href="tel:+919424364906" className="hover:text-secondary">+91 9424364906</a>, <a href="tel:+919329124527" className="hover:text-secondary">+91 9329124527</a>
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Mail size={16} className="text-secondary" />
                <a href="mailto:info@arshpackersandmovers.com" className="hover:text-secondary break-all">info@arshpackersandmovers.com</a>
              </p>
            </div>

            {/* GOOGLE TRANSLATE */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-slate-500 mb-2 uppercase">Translate</p>
              <div id="google_translate_element" className="rounded overflow-hidden"></div>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Arsh Packers and Movers. All Rights Reserved.</p>

          <p>
            Designed & Developed By{" "}
            <a
              href="https://www.webworldhub.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-white font-semibold"
            >
              Web World Hub
            </a>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;