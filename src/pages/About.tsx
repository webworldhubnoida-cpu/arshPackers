import TopHeader from "@/components/TopHeader";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import TeamSection from "@/components/TeamSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

const About = () => (
  <div className="min-h-screen">
    <TopHeader />
    <Navbar />
    <div className="bg-primary text-primary-foreground py-20 px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About Us</h1>
      <p className="text-primary-foreground/80 max-w-2xl mx-auto">Learn about Arsh Packers and Movers — your trusted relocation partner since 2017.</p>
    </div>
    <AboutSection />
    <TeamSection />
    <WhyChooseUs />
    <Testimonials />
    <CTABanner />
    <Footer />
  </div>
);

export default About;
