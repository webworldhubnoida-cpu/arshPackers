import { motion } from "framer-motion";
import { Package, Headphones, Clock, MapPin, type LucideIcon } from "lucide-react";
import CountUp from "react-countup";
import heroImg from "@/assets/hero-truck.jpg";
import transportImg from "@/assets/transport-service.jpg";
import serviceCarImg from "@/assets/service-car.jpg";
import serviceLoadingImg from "@/assets/service-loading.jpg";

const stats: { icon: LucideIcon; value: number; suffix: string; label: string; desc: string; color: "primary" | "secondary" }[] = [
  { icon: Package, value: 5000, suffix: "+", label: "Successful Shifts", desc: "Safe packing & reliable transport for every move.", color: "primary" },
  { icon: Headphones, value: 24, suffix: "/7", label: "Customer Support", desc: "Always here to assist you with smooth moving solutions.", color: "secondary" },
  { icon: Clock, value: 8, suffix: "+", label: "Years of Experience", desc: "Trusted relocation services across India.", color: "secondary" },
  { icon: MapPin, value: 50, suffix: "+", label: "Cities Covered", desc: "Delivering relocation services across urban & rural India.", color: "primary" },
];

const StatCard = ({ stat, delay }: { stat: typeof stats[0]; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm border border-border"
  >
    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${stat.color === "primary" ? "bg-primary/10" : "bg-secondary/10"}`}>
      <stat.icon className={stat.color === "primary" ? "text-primary" : "text-secondary"} size={22} />
    </div>
    <span className={`text-3xl md:text-4xl font-extrabold ${stat.color === "primary" ? "text-primary" : "text-secondary"}`}>
      <CountUp end={stat.value} duration={2.5} enableScrollSpy scrollSpyOnce />
      {stat.suffix}
    </span>
    <p className="font-bold text-foreground mt-1">{stat.label}</p>
    <p className="text-muted-foreground text-xs mt-1">{stat.desc}</p>
  </motion.div>
);

const ImageCard = ({ src, alt, delay, className = "" }: { src: string; alt: string; delay: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className={`rounded-2xl overflow-hidden shadow-md ${className}`}
  >
    <img src={src} alt={alt} className="w-full h-full object-cover" loading="lazy" />
  </motion.div>
);

const StatsSection = () => (
  <section className="section-padding overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(210 33% 98%), hsl(200 40% 95%))" }}>
    <div className="container mx-auto">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[180px] md:auto-rows-[200px]">
        <ImageCard src={heroImg} alt="Fleet of moving trucks" delay={0} className="row-span-2" />
        <StatCard stat={stats[0]} delay={0.05} />
        <ImageCard src={serviceCarImg} alt="Car transport service" delay={0.1} className="row-span-2" />
        <StatCard stat={stats[1]} delay={0.15} />
        <StatCard stat={stats[2]} delay={0.2} />
        <ImageCard src={transportImg} alt="Container truck on highway" delay={0.25} />
        <StatCard stat={stats[3]} delay={0.3} />
        <ImageCard src={serviceLoadingImg} alt="Loading operations" delay={0.35} />
      </div>
    </div>
  </section>
);

export default StatsSection;
