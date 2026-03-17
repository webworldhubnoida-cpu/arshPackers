import { motion } from "framer-motion";
import {
  Package, Home, Building2, Truck, PackageOpen, Warehouse,
  Car, Bike, PawPrint,
} from "lucide-react";

import servicePackingImg from "@/assets/service-packing.jpg";
import serviceHouseImg from "@/assets/service-house.jpg";
import serviceOfficeImg from "@/assets/service-office.jpg";
import serviceLoadingImg from "@/assets/service-loading.jpg";
import serviceWarehouseImg from "@/assets/service-warehouse.jpg";
import serviceCarImg from "@/assets/service-car.jpg";
import serviceBikeImg from "@/assets/service-bike.jpg";
import servicePetImg from "@/assets/service-pet.jpg";
import transportImg from "@/assets/transport-service.jpg";

const services = [
  { icon: Package, title: "Packers and Movers", desc: "Complete packing and moving solutions with premium materials for safe relocation.", image: transportImg },
  { icon: Home, title: "House Shifting", desc: "Hassle-free residential shifting with careful handling of all household goods.", image: serviceHouseImg },
  { icon: Building2, title: "Office Relocation", desc: "Minimize downtime with our efficient office and commercial relocation services.", image: serviceOfficeImg },
  { icon: Truck, title: "Loading & Unloading", desc: "Professional loading and unloading with trained manpower and modern equipment.", image: serviceLoadingImg },
  { icon: PackageOpen, title: "Packing & Unpacking", desc: "Expert packing using bubble wrap, corrugated sheets, and sturdy cartons.", image: servicePackingImg },
  { icon: Warehouse, title: "Warehouse & Storage", desc: "Secure short-term and long-term storage in our modern warehousing facilities.", image: serviceWarehouseImg },
  { icon: Car, title: "Car Transport", desc: "Safe car transportation using enclosed carriers with full insurance coverage.", image: serviceCarImg },
  { icon: Bike, title: "Bike Transport", desc: "Two-wheeler transport with specialized crating and secure fastening.", image: serviceBikeImg },
  { icon: PawPrint, title: "Pet Transport", desc: "Comfortable and safe pet relocation with proper ventilation and care.", image: servicePetImg },
];

const ServicesSection = () => (
  <section id="services" className="section-padding section-alt">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-3">Our Services</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          From packing your first box to delivering at your new doorstep — we handle everything.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="bg-card rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-lg hover:border-secondary/50 hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="h-44 overflow-hidden">
              <img
                src={s.image}
                alt={s.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/10 transition-colors">
                <s.icon className="text-primary group-hover:text-secondary transition-colors" size={24} />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
