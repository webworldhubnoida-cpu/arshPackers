import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { fadeInUp } from "@/lib/animations";

const reviews = [
  { name: "Rajesh Kumar", city: "Anuppur", text: "Excellent service! They packed everything so carefully. Not a single scratch on my furniture. Highly recommended for anyone shifting in MP.", rating: 5 },
  { name: "Priya Sharma", city: "Bilaspur", text: "Very professional team. They arrived on time, packed everything neatly, and delivered within the promised timeframe. Great value for money.", rating: 5 },
  { name: "Amit Patel", city: "Raipur", text: "Shifted my entire office from Kotma to Raipur. The team handled all equipment with care. Minimal downtime for my business. Thank you Arsh Packers!", rating: 5 },
  { name: "Sunita Devi", city: "Shahdol", text: "They transported my car safely from Bijuri to Shahdol. Very reliable service with proper insurance coverage. Will use again.", rating: 4 },
  { name: "Mohammad Faizan", city: "Korba", text: "Best packers and movers in the region. Affordable rates and honest people. They took care of my belongings like their own.", rating: 5 },
  { name: "Vikas Singh", city: "Jabalpur", text: "I was worried about my fragile items, but they handled everything perfectly. The packing was top-notch. Truly professional service.", rating: 5 },
];

const Testimonials = () => (
  <section className="section-padding section-alt overflow-hidden">
    <div className="container mx-auto">
      <motion.div
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-6">
          What Our Customers <span className="text-secondary">Say</span>
        </h2>
        <p className="text-muted-foreground text-lg">
          We take pride in our happy customers. Here’s what they have to say about their experience with Arsh Packers and Movers.
        </p>
      </motion.div>
    </div>

    <div className="relative flex overflow-x-hidden group">
      <div className="flex animate-marquee group-hover:[animation-play-state:paused] whitespace-nowrap py-4">
        {[...reviews, ...reviews].map((r, i) => (
          <div
            key={i}
            className="mx-4 w-[350px] flex-shrink-0 bg-card rounded-2xl p-8 shadow-md border border-border/50 flex flex-col justify-between h-[280px] whitespace-normal"
          >
            <div>
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="text-secondary fill-secondary" size={18} />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic text-base leading-relaxed">"{r.text}"</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-secondary/20 shrink-0 shadow-sm">
                <img 
                  src={`https://i.pravatar.cc/100?u=${encodeURIComponent(r.name)}`} 
                  alt={r.name} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="text-left">
                <p className="font-bold text-foreground text-base leading-tight">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.city}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="absolute top-0 flex animate-marquee2 group-hover:[animation-play-state:paused] whitespace-nowrap py-4">
        {[...reviews, ...reviews].map((r, i) => (
          <div
            key={i}
            className="mx-4 w-[350px] flex-shrink-0 bg-card rounded-2xl p-8 shadow-md border border-border/50 flex flex-col justify-between h-[280px] whitespace-normal"
          >
            <div>
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <Star key={j} className="text-secondary fill-secondary" size={18} />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 italic text-base leading-relaxed">"{r.text}"</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-secondary/20 shrink-0 shadow-sm">
                <img 
                  src={`https://i.pravatar.cc/100?u=${encodeURIComponent(r.name)}`} 
                  alt={r.name} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="text-left">
                <p className="font-bold text-foreground text-base leading-tight">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.city}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
