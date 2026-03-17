import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "How much does shifting cost?", a: "The cost depends on the volume of goods, distance, and services required. We provide free, no-obligation quotes. Call us at +91 9424364906 for an instant estimate." },
  { q: "How long does relocation take?", a: "Local moves within the same city typically take 1 day. Inter-city moves can take 2–5 days depending on the distance and volume of goods." },
  { q: "Do you provide packing materials?", a: "Yes! We provide premium packing materials including bubble wrap, corrugated sheets, thermocol, wooden crates, and high-quality carton boxes at no extra charge." },
  { q: "Is my furniture safe during transport?", a: "Absolutely. We use multi-layer packing, blanket wrapping, and secure fastening. All goods are insured during transit for complete peace of mind." },
  { q: "Do you offer warehouse storage?", a: "Yes, we offer secure short-term and long-term warehouse storage facilities in Anuppur and nearby areas with 24/7 surveillance." },
  { q: "Can you transport vehicles?", a: "Yes, we provide safe car and bike transport services using enclosed carrier trucks with full insurance coverage." },
];

const FAQSection = () => (
  <section className="section-padding section-alt">
    <div className="container mx-auto max-w-3xl">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-extrabold text-primary text-center mb-12"
      >
        Frequently Asked Questions
      </motion.h2>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="bg-card border border-border rounded-lg px-5">
            <AccordionTrigger className="text-left font-semibold text-foreground hover:text-secondary">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
