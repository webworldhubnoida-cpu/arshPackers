import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How much time does it take to move a 2BHK house?",
    a: "Usually, it takes 4-6 hours for local shifting and 2-4 days for long-distance shifting, depending on the destination and quantity of items.",
  },
  {
    q: "Do you provide insurance for my household goods?",
    a: "Yes, we provide comprehensive transit insurance for your valuable belongings to ensure peace of mind during the relocation process.",
  },
  {
    q: "What items are not allowed to be transported?",
    a: "Items like jewelry, cash, inflammable materials (gas cylinders, oils), and pets require special arrangements. Please contact us for details.",
  },
  {
    q: "How do I get a quote for my move?",
    a: "You can click on 'Get Quote' button, fill the form, or call us directly at +91 9424364906. We provide free on-site estimates.",
  },
  {
    q: "Do you provide warehouse storage facilities?",
    a: "Yes, we have safe and secure warehousing facilities for both short-term and long-term storage of your household or commercial goods.",
  },
];

const FAQSection = () => (
  <section id="faq" className="section-padding overflow-hidden">
    <div className="container mx-auto px-4">
      <motion.div
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-6">
          Frequently Asked <span className="text-secondary">Questions</span>
        </h2>
        <p className="text-muted-foreground text-lg">
          Got questions? We've got answers. Everything you need to know about our relocation process and services.
        </p>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((f, i) => (
            <motion.div key={i} variants={fadeInUp}>
              <AccordionItem
                value={`item-${i}`}
                className="bg-card border border-border rounded-xl px-6 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <AccordionTrigger className="text-left font-bold text-lg py-5 hover:text-secondary hover:no-underline transition-colors">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FAQSection;
