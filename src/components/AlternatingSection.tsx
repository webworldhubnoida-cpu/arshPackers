import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";

interface AlternatingSectionProps {
  id?: string;
  title: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  reverse?: boolean;
  alt?: boolean;
  features?: { icon: LucideIcon; text: string }[];
}

const AlternatingSection = ({
  id,
  title,
  paragraphs,
  image,
  imageAlt,
  reverse = false,
  alt = false,
  features,
}: AlternatingSectionProps) => (
  <section id={id} className={`section-padding ${alt ? "section-alt" : ""}`}>
    <div className="container mx-auto">
      <div className={`grid md:grid-cols-2 gap-12 items-center ${reverse ? "md:[direction:rtl]" : ""}`}>
        <motion.div
          initial={{ opacity: 0, x: reverse ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="[direction:ltr]"
        >
          <img
            src={image}
            alt={imageAlt}
            className="rounded-xl shadow-lg w-full object-cover max-h-[420px]"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: reverse ? -40 : 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="[direction:ltr]"
        >
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-4">{title}</h2>
          {paragraphs.map((p, i) => (
            <p key={i} className="text-muted-foreground mb-3 leading-relaxed">{p}</p>
          ))}
          {features && (
            <div className="grid grid-cols-2 gap-3 mt-4">
              {features.map((f) => (
                <div key={f.text} className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <f.icon className="text-secondary shrink-0" size={18} />
                  {f.text}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  </section>
);

export default AlternatingSection;
