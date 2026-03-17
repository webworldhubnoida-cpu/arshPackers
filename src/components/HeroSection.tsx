import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroImg from "@/assets/hero-truck.jpg";
import packingImg from "@/assets/packing-service.jpg";
import transportImg from "@/assets/transport-service.jpg";
import householdImg from "@/assets/household-shifting.jpg";
import officeImg from "@/assets/office-relocation.jpg";

const heroImages = [heroImg, packingImg, transportImg, householdImg, officeImg];

const cities = ["Kotma", "Anuppur", "Bijuri", "Shahdol", "Bilaspur"];

const HeroSection = () => {
  const [cityIndex, setCityIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);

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

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={imgIndex}
          src={heroImages[imgIndex]}
          alt="Arsh Packers and Movers service"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          loading="eager"
        />
      </AnimatePresence>
      <div className="absolute inset-0 overlay-dark" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight mb-6"
        >
          Trusted Packers and Movers in{" "}
          <span className="text-secondary">
            {displayText}
            <span className="animate-pulse">|</span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto"
        >
          Safe, Fast & Affordable Relocation Services Across Madhya Pradesh and Chhattisgarh
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#contact"
            className="bg-secondary text-secondary-foreground px-8 py-3.5 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity"
          >
            Get Free Quote
          </a>
          <a
            href="tel:+919424364906"
            className="border-2 border-primary-foreground text-primary-foreground px-8 py-3.5 rounded-lg font-bold text-lg hover:bg-primary-foreground/10 transition-colors"
          >
            Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
