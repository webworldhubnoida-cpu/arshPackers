import { motion } from "framer-motion";
import { CalendarCheck, Package, Truck, ArrowUpFromLine, MapPin } from "lucide-react";

const steps = [
  { icon: CalendarCheck, step: "Step 1", title: "Book Your Move", desc: "Call us or fill the form to schedule your relocation." },
  { icon: Package, step: "Step 2", title: "Packing", desc: "Our experts pack all your belongings with premium materials." },
  { icon: ArrowUpFromLine, step: "Step 3", title: "Loading", desc: "Careful loading onto our fleet of well-maintained trucks." },
  { icon: Truck, step: "Step 4", title: "Transportation", desc: "Safe transit with GPS-tracked vehicles and trained drivers." },
  { icon: MapPin, step: "Step 5", title: "Delivery", desc: "On-time delivery and unpacking at your new destination." },
];

const MovingProcess = () => (
  <section className="section-padding section-alt">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-3">Our Moving Process</h2>
        <p className="text-muted-foreground">Simple, transparent, and stress-free — from start to finish.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center relative"
          >
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
              <s.icon className="text-primary-foreground" size={28} />
            </div>
            <span className="text-xs font-bold text-secondary uppercase tracking-wider">{s.step}</span>
            <h3 className="font-bold text-foreground mt-1 mb-1">{s.title}</h3>
            <p className="text-muted-foreground text-sm">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MovingProcess;
