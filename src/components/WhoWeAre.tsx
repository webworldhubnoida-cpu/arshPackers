import { motion } from "framer-motion";
import { Truck, Clock, CalendarDays, ShieldCheck } from "lucide-react";
import teamGroupImg from "@/assets/team-group.jpg";

const features = [
  { icon: Truck, title: "RELIABLE MOVES", desc: "Every relocation is handled with precision, ensuring complete safety of your belongings.", bg: "bg-primary" },
  { icon: Clock, title: "TIMELY DELIVERY", desc: "We value your time — on-time pickup and delivery is our promise.", bg: "bg-secondary" },
  { icon: CalendarDays, title: "FLEXIBLE SCHEDULING", desc: "We adapt to your schedule — weekends, holidays, or evenings.", bg: "bg-muted" },
  { icon: ShieldCheck, title: "INSURED SAFETY", desc: "Full insurance coverage gives you peace of mind at every step.", bg: "bg-secondary" },
];

const WhoWeAre = () => (
  <section className="section-padding">
    <div className="container mx-auto">
      <div className="grid lg:grid-cols-3 gap-6 items-center">
        {/* Left - 2 feature cards stacked */}
        <div className="flex flex-col gap-6">
          {features.slice(0, 2).map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`${f.bg} rounded-2xl p-6 text-center ${f.bg === "bg-muted" ? "text-foreground" : "text-primary-foreground"}`}
            >
              <div className="flex justify-center mb-3">
                <f.icon size={32} className={f.bg === "bg-muted" ? "text-secondary" : "text-primary-foreground"} />
              </div>
              <h3 className="font-extrabold text-sm tracking-widest mb-2">{f.title}</h3>
              <p className={`text-sm ${f.bg === "bg-muted" ? "text-muted-foreground" : "text-primary-foreground/80"}`}>{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Center - Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden shadow-lg"
        >
          <img
            src={teamGroupImg}
            alt="Arsh Packers and Movers professional team"
            className="w-full h-[400px] lg:h-[500px] object-cover"
            loading="lazy"
          />
        </motion.div>

        {/* Right - About text + 2 feature cards */}
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              <span className="text-primary">WHO </span>
              <span className="text-secondary">WE ARE?</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              At <strong className="text-secondary">Arsh Packers and Movers</strong>, we go beyond shifting goods — we move your trust, comfort, and memories. Since our inception, we've built a reputation for delivering stress-free relocations across India with a strong focus on <strong className="text-foreground">safety</strong>, <strong className="text-secondary">reliability</strong>, and <strong className="text-foreground">customer satisfaction</strong>.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {features.slice(2).map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`${f.bg} rounded-2xl p-5 text-center ${f.bg === "bg-muted" ? "text-foreground" : "text-primary-foreground"}`}
              >
                <div className="flex justify-center mb-2">
                  <f.icon size={28} className={f.bg === "bg-muted" ? "text-secondary" : "text-primary-foreground"} />
                </div>
                <h3 className="font-extrabold text-xs tracking-widest mb-1">{f.title}</h3>
                <p className={`text-xs ${f.bg === "bg-muted" ? "text-muted-foreground" : "text-primary-foreground/80"}`}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default WhoWeAre;
