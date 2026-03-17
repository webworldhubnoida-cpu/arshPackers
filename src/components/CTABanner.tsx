import { motion } from "framer-motion";
import ctaImg from "@/assets/cta-banner.jpg";

const CTABanner = () => (
  <section className="relative py-20 md:py-28 overflow-hidden">
    <img
      src={ctaImg}
      alt="Moving truck on the road"
      className="absolute inset-0 w-full h-full object-cover"
      loading="lazy"
    />
    <div className="absolute inset-0 overlay-dark" />

    <div className="relative z-10 container mx-auto text-center px-4">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-foreground mb-6"
      >
        Looking for Reliable Packers and Movers?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto"
      >
        Get a free quote today and experience hassle-free relocation with Arsh Packers and Movers.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <a
          href="tel:+919424364906"
          className="bg-secondary text-secondary-foreground px-8 py-3.5 rounded-lg font-bold text-lg hover:opacity-90 transition-opacity"
        >
          Call Now
        </a>
        <a
          href="#contact"
          className="border-2 border-primary-foreground text-primary-foreground px-8 py-3.5 rounded-lg font-bold text-lg hover:bg-primary-foreground/10 transition-colors"
        >
          Get Free Quote
        </a>
      </motion.div>
    </div>
  </section>
);

export default CTABanner;
