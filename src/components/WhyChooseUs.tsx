import { motion } from "framer-motion";
import { Award, IndianRupee, ShieldCheck, Clock, Star } from "lucide-react";

const reasons = [
  { icon: Award, title: "Experienced Team", desc: "8+ years of professional relocation expertise across India." },
  { icon: IndianRupee, title: "Affordable Pricing", desc: "Transparent, competitive rates with no hidden charges." },
  { icon: ShieldCheck, title: "Safe Packing Materials", desc: "Premium bubble wrap, corrugated sheets, and wooden crating." },
  { icon: Clock, title: "On-Time Delivery", desc: "We value your time — punctual pickup and delivery guaranteed." },
  { icon: Star, title: "100% Satisfaction", desc: "Thousands of happy customers across Madhya Pradesh & Chhattisgarh." },
];

const WhyChooseUs = () => (
  <section className="section-padding">
    <div className="container mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-extrabold text-primary text-center mb-12"
      >
        Why Choose Arsh Packers & Movers?
      </motion.h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="text-center"
          >
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
              <r.icon className="text-secondary" size={28} />
            </div>
            <h3 className="font-bold text-foreground mb-1">{r.title}</h3>
            <p className="text-muted-foreground text-sm">{r.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
