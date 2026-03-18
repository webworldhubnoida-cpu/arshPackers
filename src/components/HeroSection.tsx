import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroImg from "@/assets/hero-truck.jpg";
import packingImg from "@/assets/packing-service.jpg";
import transportImg from "@/assets/transport-service.jpg";
import householdImg from "@/assets/household-shifting.jpg";
import officeImg from "@/assets/office-relocation.jpg";
import QuoteForm from "./QuoteForm";

const heroImages = [heroImg, packingImg, transportImg, householdImg, officeImg];

const cities = ["Kotma", "Anuppur", "Bijuri", "Shahdol", "Bilaspur"];

const HeroSection = () => {
  const [cityIndex, setCityIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);
  const [showQuote, setShowQuote] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % heroImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const city = cities[cityIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(city.slice(0, displayText.length + 1));
          if (displayText.length + 1 === city.length) {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          setDisplayText(city.slice(0, displayText.length - 1));
          if (displayText.length === 0) {
            setIsDeleting(false);
            setCityIndex((i) => (i + 1) % cities.length);
          }
        }
      },
      isDeleting ? 60 : 120
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, cityIndex]);

  const handleQuoteClick = (service?: string) => {
    setSelectedService(service);
    setShowQuote(true);
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={imgIndex}
          src={heroImages[imgIndex]}
          alt="Arsh Packers and Movers service"
          className="absolute inset-0 w-full h-full object-cover scale-110"
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ 
            opacity: 1, 
            scale: 1.1,
            x: -mousePosition.x,
            y: -mousePosition.y,
          }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{ 
            opacity: { duration: 1 },
            scale: { duration: 1.5 },
            x: { type: "spring", stiffness: 30, damping: 20 },
            y: { type: "spring", stiffness: 30, damping: 20 }
          }}
          loading="eager"
        />
      </AnimatePresence>
      <div className="absolute inset-0 overlay-dark" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-primary-foreground leading-tight mb-6"
        >
          Trusted Packers and Movers in{" "}
          <span className="text-secondary">
            {displayText}
            <span className="animate-pulse">|</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto"
        >
          Safe, Fast & Affordable Relocation Services Across Madhya Pradesh and Chhattisgarh
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleQuoteClick()}
            className="bg-secondary text-secondary-foreground px-8 py-3 rounded-lg font-bold text-lg transition-all"
          >
            Get Free Quote
          </motion.button>
          <motion.a
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            whileTap={{ scale: 0.95 }}
            href="tel:+919424364906"
            className="border-2 border-primary-foreground text-primary-foreground px-8 py-3.5 rounded-lg font-bold text-lg transition-all"
          >
            Call Now
          </motion.a>
        </motion.div>
      </div>
      {showQuote && <QuoteForm onClose={() => setShowQuote(false)} selectedService={selectedService} />}
    </section>
  );
};

export default HeroSection;
