import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const cities = [
  "Anuppur", "Kotma", "Bijuri", "Shahdol", "Surajpur", "Pendra",
  "Bilaspur", "Ambikapur", "Korba", "Raipur", "Singrauli",
  "Baikunthpur", "Manendragarh", "Dindori", "Amarkantak",
];

const ServiceAreas = () => (
  <section id="areas" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-3">Service Areas</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          We provide packers and movers services across Madhya Pradesh and Chhattisgarh.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {cities.map((city, i) => (
          <motion.div
            key={city}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
            className="bg-card border border-border rounded-lg p-4 text-center hover:border-secondary hover:shadow-md transition-all cursor-default"
          >
            <MapPin className="text-secondary mx-auto mb-2" size={24} />
            <span className="font-semibold text-foreground text-sm">{city}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServiceAreas;
