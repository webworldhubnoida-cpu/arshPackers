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

const GallerySection = () => (
  <section id="gallery" className="section-padding">
    <div className="container mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-extrabold text-primary text-center mb-12"
      >
        Our Gallery
      </motion.h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="overflow-hidden rounded-lg group"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
