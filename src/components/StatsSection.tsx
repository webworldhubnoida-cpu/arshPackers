import { motion } from "framer-motion";
import { Package, Headphones, Clock, MapPin } from "lucide-react";
import heroImg from "@/assets/hero-truck.jpg";
import transportImg from "@/assets/transport-service.jpg";
import serviceCarImg from "@/assets/service-car.jpg";
import serviceLoadingImg from "@/assets/service-loading.jpg";

const stats = [
  { icon: Package, value: "5000+", label: "Successful Shifts", desc: "Safe packing & reliable transport for every move." },
  { icon: Headphones, value: "24/7", label: "Customer Support", desc: "Always here to assist you with smooth moving solutions." },
  { icon: Clock, value: "8+", label: "Years of Experience", desc: "Trusted relocation services across India." },
  { icon: MapPin, value: "50+", label: "Cities Covered", desc: "Delivering relocation services across urban & rural India." },
];

const images = [
  { src: heroImg, alt: "Fleet of moving trucks", className: "col-span-1 row-span-2" },
  { src: transportImg, alt: "Container truck on highway", className: "col-span-1 row-span-1" },
  { src: serviceCarImg, alt: "Crane loading containers", className: "col-span-1 row-span-2" },
  { src: serviceLoadingImg, alt: "Logistics operations", className: "col-span-1 row-span-1" },
];

const StatsSection = () => (
  <section className="section-padding overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(210 33% 98%), hsl(200 40% 95%))" }}>
    <div className="container mx-auto">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Image 1 - tall */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="row-span-2 rounded-2xl overflow-hidden shadow-md"
        >
          <img src={images[0].src} alt={images[0].alt} className="w-full h-full object-cover" loading="lazy" />
        </motion.div>

        {/* Stat 1 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm border border-border"
        >
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
            <stats[0].icon className="text-primary" size={22} />
          </div>
          <span className="text-3xl md:text-4xl font-extrabold text-primary">{stats[0].value}</span>
          <p className="font-bold text-foreground mt-1">{stats[0].label}</p>
          <p className="text-muted-foreground text-xs mt-1">{stats[0].desc}</p>
        </motion.div>

        {/* Image 2 - tall */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="row-span-2 rounded-2xl overflow-hidden shadow-md"
        >
          <img src={images[2].src} alt={images[2].alt} className="w-full h-full object-cover" loading="lazy" />
        </motion.div>

        {/* Stat 2 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm border border-border"
        >
          <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-3">
            <Headphones className="text-secondary" size={22} />
          </div>
          <span className="text-3xl md:text-4xl font-extrabold text-secondary">{stats[1].value}</span>
          <p className="font-bold text-foreground mt-1">{stats[1].label}</p>
          <p className="text-muted-foreground text-xs mt-1">{stats[1].desc}</p>
        </motion.div>

        {/* Stat 3 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm border border-border"
        >
          <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-3">
            <Clock className="text-secondary" size={22} />
          </div>
          <span className="text-3xl md:text-4xl font-extrabold text-secondary">{stats[2].value}</span>
          <p className="font-bold text-foreground mt-1">{stats[2].label}</p>
          <p className="text-muted-foreground text-xs mt-1">{stats[2].desc}</p>
        </motion.div>

        {/* Image 3 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="rounded-2xl overflow-hidden shadow-md"
        >
          <img src={images[1].src} alt={images[1].alt} className="w-full h-full object-cover" loading="lazy" />
        </motion.div>

        {/* Stat 4 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm border border-border"
        >
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
            <MapPin className="text-primary" size={22} />
          </div>
          <span className="text-3xl md:text-4xl font-extrabold text-primary">{stats[3].value}</span>
          <p className="font-bold text-foreground mt-1">{stats[3].label}</p>
          <p className="text-muted-foreground text-xs mt-1">{stats[3].desc}</p>
        </motion.div>

        {/* Image 4 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="rounded-2xl overflow-hidden shadow-md"
        >
          <img src={images[3].src} alt={images[3].alt} className="w-full h-full object-cover" loading="lazy" />
        </motion.div>
      </div>
    </div>
  </section>
);

export default StatsSection;
