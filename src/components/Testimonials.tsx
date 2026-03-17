import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Rajesh Kumar", city: "Anuppur", text: "Excellent service! They packed everything so carefully. Not a single scratch on my furniture. Highly recommended for anyone shifting in MP.", rating: 5 },
  { name: "Priya Sharma", city: "Bilaspur", text: "Very professional team. They arrived on time, packed everything neatly, and delivered within the promised timeframe. Great value for money.", rating: 5 },
  { name: "Amit Patel", city: "Raipur", text: "Shifted my entire office from Kotma to Raipur. The team handled all equipment with care. Minimal downtime for my business. Thank you Arsh Packers!", rating: 5 },
  { name: "Sunita Devi", city: "Shahdol", text: "They transported my car safely from Bijuri to Shahdol. Very reliable service with proper insurance coverage. Will use again.", rating: 4 },
  { name: "Mohammad Faizan", city: "Korba", text: "Best packers and movers in the region. Affordable rates and honest people. They took care of my belongings like their own.", rating: 5 },
];

const Testimonials = () => (
  <section className="section-padding section-alt">
    <div className="container mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-extrabold text-primary text-center mb-12"
      >
        What Our Customers Say
      </motion.h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.slice(0, 3).map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl p-6 shadow-sm border border-border"
          >
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: r.rating }).map((_, j) => (
                <Star key={j} className="text-secondary fill-secondary" size={16} />
              ))}
            </div>
            <p className="text-muted-foreground text-sm mb-4 italic">"{r.text}"</p>
            <div>
              <p className="font-bold text-foreground text-sm">{r.name}</p>
              <p className="text-xs text-muted-foreground">{r.city}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mt-6 max-w-2xl mx-auto">
        {reviews.slice(3).map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl p-6 shadow-sm border border-border"
          >
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: r.rating }).map((_, j) => (
                <Star key={j} className="text-secondary fill-secondary" size={16} />
              ))}
            </div>
            <p className="text-muted-foreground text-sm mb-4 italic">"{r.text}"</p>
            <div>
              <p className="font-bold text-foreground text-sm">{r.name}</p>
              <p className="text-xs text-muted-foreground">{r.city}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
