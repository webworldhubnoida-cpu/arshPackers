import { ShieldCheck, Truck as TruckIcon, Navigation, Package, Car, Warehouse } from "lucide-react";
import TopHeader from "@/components/TopHeader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import WhoWeAre from "@/components/WhoWeAre";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import TeamSection from "@/components/TeamSection";
import AlternatingSection from "@/components/AlternatingSection";
import MovingProcess from "@/components/MovingProcess";
import ServiceAreas from "@/components/ServiceAreas";
import Testimonials from "@/components/Testimonials";
import MovingTips from "@/components/MovingTips";
import FAQSection from "@/components/FAQSection";
import CTABanner from "@/components/CTABanner";
import GallerySection from "@/components/GallerySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

import packingImg from "@/assets/packing-service.jpg";
import transportImg from "@/assets/transport-service.jpg";
import householdImg from "@/assets/household-shifting.jpg";
import officeImg from "@/assets/office-relocation.jpg";
import carBikeImg from "@/assets/car-bike-transport.jpg";
import warehouseImg from "@/assets/warehouse-storage.jpg";

const Index = () => (
  <div className="min-h-screen">
    <TopHeader />
    <Navbar />
    <HeroSection />
    <StatsSection />
    <WhoWeAre />
    <AboutSection />
  
    <ServicesSection />
    <WhyChooseUs />

    <AlternatingSection
      title="Professional Packing Services in Anuppur"
      image={packingImg}
      imageAlt="Professional movers carefully packing household items"
      paragraphs={[
        "At Arsh Packers and Movers, we understand that proper packing is the foundation of a safe move. Our trained professionals use multi-layer packing techniques with bubble wrap, thermocol, corrugated sheets, and high-quality carton boxes to protect every item.",
        "From delicate glassware and electronics to heavy furniture and appliances — we ensure each item is wrapped, cushioned, and secured to withstand the journey. Our packing materials are sourced from industry-leading suppliers to guarantee maximum protection.",
      ]}
      features={[
        { icon: Package, text: "Multi-layer Protection" },
        { icon: ShieldCheck, text: "Fragile Item Handling" },
      ]}
    />

    <AlternatingSection
      reverse
      alt
      title="Safe Transportation Services"
      image={transportImg}
      imageAlt="Moving truck being loaded with goods"
      paragraphs={[
        "Our fleet of well-maintained trucks is equipped with GPS tracking, ensuring you know the exact location of your goods at all times. Our trained drivers follow safe driving protocols and use designated routes for efficient delivery.",
        "Whether you're moving locally within Anuppur or across state lines to Chhattisgarh, our logistics team plans every route for safety and speed. All goods are insured during transit for your complete peace of mind.",
      ]}
      features={[
        { icon: Navigation, text: "GPS-Tracked Vehicles" },
        { icon: TruckIcon, text: "Trained Drivers" },
      ]}
    />

    <AlternatingSection
      title="Household Shifting Services in Anuppur"
      image={householdImg}
      imageAlt="Family moving to new home with packed boxes"
      paragraphs={[
        "Relocating your home doesn't have to be stressful. Arsh Packers and Movers takes care of every detail — from disassembling furniture to carefully packing kitchen items, clothes, and personal belongings.",
        "We work around your schedule to ensure minimal disruption. Our team handles everything so your family can focus on settling into your new home. We serve Kotma, Anuppur, Bijuri, and all major cities in MP and CG.",
      ]}
    />

    <AlternatingSection
      reverse
      alt
      title="Office Relocation Services"
      image={officeImg}
      imageAlt="Office furniture and equipment being moved"
      paragraphs={[
        "Business moves require precision and speed. We specialize in relocating offices with minimal downtime — carefully handling computers, servers, furniture, and sensitive documents.",
        "Our dedicated project manager coordinates every aspect of your office move, ensuring your team is up and running at the new location as quickly as possible.",
      ]}
    />

    <AlternatingSection
      title="Car & Bike Transport Services"
      image={carBikeImg}
      imageAlt="Car and motorcycle being transported on carrier truck"
      paragraphs={[
        "Need to transport your car or bike to another city? We use enclosed carrier trucks and specialized crating to ensure your vehicle arrives without a scratch.",
        "Our vehicle transport service covers all major cities across Madhya Pradesh and Chhattisgarh with full insurance coverage. Whether it's a sedan, SUV, or motorcycle — we handle it with care.",
      ]}
      features={[
        { icon: Car, text: "Enclosed Carriers" },
        { icon: ShieldCheck, text: "Full Insurance" },
      ]}
    />

    <AlternatingSection
      reverse
      alt
      title="Warehouse & Storage Services in Madhya Pradesh"
      image={warehouseImg}
      imageAlt="Modern warehouse with organized storage racks"
      paragraphs={[
        "Need a safe place to store your belongings? Our modern warehousing facilities offer secure short-term and long-term storage solutions with 24/7 surveillance, fire safety systems, and pest control.",
        "Whether you're between moves, renovating your home, or need extra space for business inventory — our warehouse in Anuppur is the perfect solution.",
      ]}
      features={[
        { icon: Warehouse, text: "24/7 Surveillance" },
        { icon: ShieldCheck, text: "Climate Controlled" },
      ]}
    />

    <MovingProcess />
    <Testimonials />
    <MovingTips />
    <FAQSection />
    <CTABanner />
          <TeamSection />

    <GallerySection />
    <ContactSection />
    <Footer />
    <FloatingButtons />
  </div>
);

export default Index;
