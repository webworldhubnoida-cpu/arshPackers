import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, hoverLift } from "@/lib/animations";
import serviceHouse from "@/assets/service-house.jpg";
import serviceOffice from "@/assets/service-office.jpg";
import serviceCar from "@/assets/service-car.jpg";
import serviceBike from "@/assets/service-bike.jpg";
import servicePacking from "@/assets/service-packing.jpg";
import serviceWarehouse from "@/assets/service-warehouse.jpg";
import serviceLoading from "@/assets/service-loading.jpg";
import servicePet from "@/assets/service-pet.jpg";

const services = [
  {
    title: "House Shifting",
    desc: "Expert handling of your household belongings with utmost care and safety.",
    img: serviceHouse,
  },
  {
    title: "Office Relocation",
    desc: "Efficient moving services for businesses to minimize downtime and ensure safety.",
    img: serviceOffice,
  },
  {
    title: "Car Transport",
    desc: "Secure transportation of your four-wheeler to any destination in India.",
    img: serviceCar,
  },
  {
    title: "Bike Transport",
    desc: "Specialized crating and safe transit for your valuable two-wheelers.",
    img: serviceBike,
  },
  {
    title: "Packing & Unpacking",
    desc: "High-quality materials and professional techniques for zero-damage packing.",
    img: servicePacking,
  },
  {
    title: "Warehouse & Storage",
    desc: "Short and long-term storage solutions with 24/7 security and insurance.",
    img: serviceWarehouse,
  },
  {
    title: "Loading & Unloading",
    desc: "Trained staff for systematic and damage-free handling of heavy items.",
    img: serviceLoading,
  },
  {
    title: "Pet Relocation",
    desc: "Safe and comfortable travel arrangements for your furry family members.",
    img: servicePet,
  },
];

const ServicesSection = () => (
  <section id="services" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-6">
          Our Premium <span className="text-secondary">Services</span>
        </h2>
        <p className="text-muted-foreground text-lg">
          Comprehensive relocation solutions tailored to your specific needs. We ensure a stress-free moving experience every time.
        </p>
      </motion.div>

      <motion.div 
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true, amount: 0.2 }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {services.map((s, i) => (
          <motion.div
            key={i}
            variants={fadeInUp}
            {...hoverLift}
            className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
          >
            <div className="h-48 overflow-hidden">
              <img
                src={s.img}
                alt={s.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-secondary transition-colors">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default ServicesSection;
