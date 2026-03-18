import { motion } from "framer-motion";
import { Shield, Clock, Award, Headphones, IndianRupee, Truck } from "lucide-react";
import { fadeInUp, staggerContainer, hoverLift } from "@/lib/animations";

const reasons = [
  {
    icon: Shield,
    title: "100% Safe & Secure",
    desc: "Multi-layer packing with high-quality materials to ensure zero damage during transit.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "Strict adherence to schedules and real-time tracking for punctual delivery every time.",
  },
  {
    icon: Award,
    title: "Experienced Team",
    desc: "Over 7 years of expertise with professionally trained packing and moving experts.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    desc: "Transparent quotes with no hidden charges. Premium service at competitive rates.",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    desc: "Dedicated support team available round the clock to resolve your queries instantly.",
  },
  {
    icon: Truck,
    title: "Pan India Service",
    desc: "Wide network across India ensuring smooth relocation to any city or state.",
  },
];

const WhyChooseUs = () => (
  <section id="why-us" className="section-padding section-alt overflow-hidden">
    <div className="container mx-auto">
      <motion.div
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-6">
          Why Choose <span className="text-secondary">Arsh Packers</span>
        </h2>
        <p className="text-muted-foreground text-lg">
          We combine traditional care with modern technology to provide you with the most reliable moving experience in the industry.
        </p>
      </motion.div>

      <motion.div 
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {reasons.map((r, i) => (
          <motion.div
            key={i}
            variants={fadeInUp}
            {...hoverLift}
            className="bg-card p-8 rounded-2xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 group"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:rotate-6 transition-all duration-300">
              <r.icon className="text-primary group-hover:text-white transition-colors" size={28} />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-secondary transition-colors">{r.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{r.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default WhyChooseUs;
