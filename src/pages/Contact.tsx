import TopHeader from "@/components/TopHeader";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Contact = () => (
  <div className="min-h-screen">
    <TopHeader />
    <Navbar />
    <div className="bg-primary text-primary-foreground py-20 px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contact Us</h1>
      <p className="text-primary-foreground/80 max-w-2xl mx-auto">Get in touch for a free quote or any questions about our services.</p>
    </div>
    <ContactSection />
    <Footer />
  </div>
);

export default Contact;
