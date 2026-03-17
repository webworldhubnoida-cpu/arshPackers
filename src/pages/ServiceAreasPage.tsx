import TopHeader from "@/components/TopHeader";
import Navbar from "@/components/Navbar";
import ServiceAreas from "@/components/ServiceAreas";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

const ServiceAreasPage = () => (
  <div className="min-h-screen">
    <TopHeader />
    <Navbar />
    <div className="bg-primary text-primary-foreground py-20 px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Service Areas</h1>
      <p className="text-primary-foreground/80 max-w-2xl mx-auto">We operate across Madhya Pradesh and Chhattisgarh — serving 15+ cities.</p>
    </div>
    <ServiceAreas />
    <CTABanner />
    <Footer />
  </div>
);

export default ServiceAreasPage;
