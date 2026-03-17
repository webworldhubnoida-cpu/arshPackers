import { motion } from "framer-motion";
import { Instagram, Facebook } from "lucide-react";
import ownerImg from "@/assets/owner-iqbal.jpg";
import ceoImg from "@/assets/ceo-arsh.jpg";
import teamGroupImg from "@/assets/team-group.jpg";
import member1Img from "@/assets/team-member1.jpg";
import member2Img from "@/assets/team-member2.jpg";
import member3Img from "@/assets/team-member3.jpg";

const teamMembers = [
  { name: "Mohammad Iqbal", role: "Founder & Owner", image: ownerImg, highlight: true },
  { name: "Mohammad Arsh", role: "CEO", image: ceoImg, highlight: true },
  { name: "Rajesh Kumar", role: "Operations Manager", image: member1Img },
  { name: "Sunil Yadav", role: "Senior Driver", image: member2Img },
  { name: "Priya Sharma", role: "Office Coordinator", image: member3Img },
  { name: "Our Team", role: "Dedicated Professionals", image: teamGroupImg },
];

const TeamSection = () => (
  <section className="section-padding section-alt overflow-hidden">
    <div className="container mx-auto mb-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-3">
          Meet Our Team
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          The dedicated professionals behind every successful move.
        </p>
      </motion.div>
    </div>

    {/* Horizontally scrolling team cards */}
    <div className="relative">
      <div className="flex animate-scroll-team gap-6 w-max hover:[animation-play-state:paused]">
        {[...teamMembers, ...teamMembers].map((member, i) => (
          <motion.div
            key={`${member.name}-${i}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % teamMembers.length) * 0.1 }}
            className={`shrink-0 w-64 bg-card rounded-xl border overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 ${
              member.highlight ? "border-secondary/50 ring-2 ring-secondary/20" : "border-border"
            }`}
          >
            <div className="h-72 overflow-hidden">
              <img
                src={member.image}
                alt={`${member.name} - ${member.role} at Arsh Packers and Movers`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div className="p-4 text-center">
              <h3 className="font-bold text-foreground text-lg">{member.name}</h3>
              <p className={`text-sm font-medium ${member.highlight ? "text-secondary" : "text-muted-foreground"}`}>
                {member.role}
              </p>
              {member.highlight && (
                <div className="flex justify-center gap-3 mt-3">
                  <a
                    href="https://www.instagram.com/arsh_packers/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-secondary transition-colors"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href="https://www.facebook.com/arshpackersandmovers/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-secondary transition-colors"
                  >
                    <Facebook size={18} />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;
