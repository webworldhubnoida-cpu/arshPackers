import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { FileText, Download, Eye, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const certificates = [
  {
    title: "GST Registration Certificate",
    id: "23AFPPI7896L1ZL",
    type: "GST",
    description: "Goods and Services Tax registration certificate issued by the Government of India.",
    viewLink: "/gallery/gst.pdf",
    downloadLink: "/gallery/gst.pdf",
  },
  {
    title: "UDYAM Registration Certificate",
    id: "UDYAM-MP-03-0010071",
    type: "UDYAM",
    description: "Ministry of Micro, Small and Medium Enterprises (MSME) registration certificate.",
    viewLink: "/gallery/udyam.pdf",
    downloadLink: "/gallery/udyam.pdf",
  },
];

const Certificates = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-6">
              Our <span className="text-secondary">Certifications</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Arsh Packers and Movers is a fully licensed and government-recognized relocation service provider. We maintain all necessary legal documentations to ensure a trustworthy service for our clients.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.type}
                initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-card border border-border rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <FileText size={80} />
                </div>
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-secondary/10 p-3 rounded-xl text-secondary">
                    <CheckCircle size={24} />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">{cert.title}</h2>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground font-medium">Registration No:</span>
                    <span className="text-foreground font-bold">{cert.id}</span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a href={cert.viewLink} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button variant="outline" className="w-full gap-2 border-primary text-primary hover:bg-primary hover:text-white">
                      <Eye size={18} />
                      View Certificate
                    </Button>
                  </a>
                  <a href={cert.downloadLink} download={`${cert.type}-Certificate-ArshPackers.pdf`} className="flex-1">
                    <Button className="w-full gap-2 bg-secondary text-secondary-foreground hover:opacity-90">
                      <Download size={18} />
                      Download PDF
                    </Button>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-20 p-8 bg-primary/5 rounded-2xl border border-primary/10 text-center max-w-4xl mx-auto"
          >
            <h3 className="text-xl font-bold text-primary mb-4">Why Verification Matters?</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Choosing a registered mover ensures that you are dealing with a legitimate business entity. It provides you with legal recourse and guarantees that the company follows standard industry practices and government regulations for transport and logistics.
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default Certificates;
