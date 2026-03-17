import { motion } from "framer-motion";
import { Shield, Clock, Users, ThumbsUp } from "lucide-react";
import teamImg from "@/assets/team-photo.jpg";

const highlights = [
  { icon: Users, label: "Experienced Team" },
  { icon: Shield, label: "Reliable Services" },
  { icon: ThumbsUp, label: "Customer Satisfaction" },
  { icon: Clock, label: "On-Time Delivery" },
];

const AboutSection = () => (
  <section id="about" className="section-padding">
    <div className="container mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={teamImg}
            alt="Arsh Packers and Movers professional team"
            className="rounded-xl shadow-lg w-full"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4">
            About Arsh Packers and Movers
          </h2>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            Established on 02 September 2017, Arsh Packers and Movers has become one of the most trusted names in the relocation industry across Madhya Pradesh and Chhattisgarh. Founded by <strong>Mohammad Iqbal</strong> and led by CEO <strong>Mohammad Arsh</strong>, we provide comprehensive packing, moving, and logistics solutions.
          </p>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Our dedicated team ensures every item — from delicate glassware to heavy furniture — is packed with premium materials and transported safely. We serve residential, commercial, and industrial clients with equal care and professionalism.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((h) => (
              <div key={h.label} className="flex items-center gap-3 bg-muted rounded-lg p-3">
                <h.icon className="text-secondary shrink-0" size={24} />
                <span className="font-semibold text-sm text-foreground">{h.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;
