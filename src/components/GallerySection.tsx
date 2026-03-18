import { motion } from "framer-motion";
import heroImg from "@/assets/hero-truck.jpg";
import packingImg from "@/assets/packing-service.jpg";
import transportImg from "@/assets/transport-service.jpg";
import householdImg from "@/assets/household-shifting.jpg";
import officeImg from "@/assets/office-relocation.jpg";
import carBikeImg from "@/assets/car-bike-transport.jpg";
import warehouseImg from "@/assets/warehouse-storage.jpg";
import teamImg from "@/assets/team-photo.jpg";

const images = [
  { src: heroImg, alt: "Moving truck on highway" },
  { src: packingImg, alt: "Professional packing services" },
  { src: transportImg, alt: "Loading and unloading services" },
  { src: householdImg, alt: "Family house shifting" },
  { src: officeImg, alt: "Office relocation" },
  { src: carBikeImg, alt: "Car and bike transport" },
  { src: warehouseImg, alt: "Warehouse storage facility" },
  { src: teamImg, alt: "Professional moving team" },
];

const GallerySection = ({ disableAnimation = false }: { disableAnimation?: boolean }) => (
  <section id="gallery" className="py-20 bg-muted/30 overflow-hidden">
    <div className="container mx-auto px-4 mb-12">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-extrabold text-primary text-center"
      >
        Our Gallery
      </motion.h2>
    </div>

    <div className={`relative flex ${!disableAnimation ? "overflow-x-hidden" : ""}`}>
      <div className={`flex ${!disableAnimation ? "animate-marquee" : "flex-wrap justify-center"} whitespace-nowrap py-4`}>
        {[...images, ...(disableAnimation ? [] : images)].map((img, i) => (
          <div
            key={i}
            className="mx-4 w-64 md:w-80 flex-shrink-0 overflow-hidden rounded-xl shadow-md group mb-8"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        ))}
      </div>
      
      {!disableAnimation && (
        <div className="absolute top-0 flex animate-marquee2 whitespace-nowrap py-4">
          {[...images, ...images].map((img, i) => (
            <div
              key={i}
              className="mx-4 w-64 md:w-80 flex-shrink-0 overflow-hidden rounded-xl shadow-md group"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  </section>
);

export default GallerySection;
