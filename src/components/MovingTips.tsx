import { motion } from "framer-motion";
import { ClipboardList, PackageSearch, Tag, Route } from "lucide-react";

const tips = [
  { icon: ClipboardList, title: "Prepare Early", desc: "Start planning your move at least 2 weeks in advance. Create a checklist of tasks and items to pack." },
  { icon: PackageSearch, title: "Pack Fragile Items Carefully", desc: "Use bubble wrap, newspaper, and padded boxes for glass, electronics, and delicate items." },
  { icon: Tag, title: "Label Every Box", desc: "Write the contents and destination room on each box. This makes unpacking 10x easier." },
  { icon: Route, title: "Plan a Smooth Move", desc: "Confirm dates with your mover, arrange parking, and keep essentials in a separate bag." },
];

const MovingTips = () => (
  <section className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-3">Moving Tips</h2>
        <p className="text-muted-foreground">Helpful advice to make your relocation smoother.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {tips.map((t, i) => (
          <motion.div
            key={t.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
              <t.icon className="text-secondary" size={24} />
            </div>
            <h3 className="font-bold text-foreground mb-2">{t.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{t.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default MovingTips;
