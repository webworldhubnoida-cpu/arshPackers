import { ShieldCheck, Truck as TruckIcon, Navigation, Package, Car, Warehouse } from "lucide-react";
import TopHeader from "@/components/TopHeader";
import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import AlternatingSection from "@/components/AlternatingSection";
import MovingProcess from "@/components/MovingProcess";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

import packingImg from "@/assets/packing-service.jpg";
import transportImg from "@/assets/transport-service.jpg";
import householdImg from "@/assets/household-shifting.jpg";
import officeImg from "@/assets/office-relocation.jpg";
import carBikeImg from "@/assets/car-bike-transport.jpg";
import warehouseImg from "@/assets/warehouse-storage.jpg";

const Services = () => (
  <div className="min-h-screen">
    <TopHeader />
    <Navbar />
    <div className="bg-primary text-primary-foreground py-20 px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Services</h1>
      <p className="text-primary-foreground/80 max-w-2xl mx-auto">Complete packing, moving, and logistics solutions across Madhya Pradesh and Chhattisgarh.</p>
    </div>
    <ServicesSection />

    <AlternatingSection
      title="Professional Packing Services"
      image={packingImg}
      imageAlt="Professional movers carefully packing household items"
      paragraphs={[
        "Our trained professionals use multi-layer packing techniques with bubble wrap, thermocol, corrugated sheets, and high-quality carton boxes to protect every item.",
        "From delicate glassware and electronics to heavy furniture — we ensure each item is wrapped, cushioned, and secured for the journey.",
      ]}
      features={[
        { icon: Package, text: "Multi-layer Protection" },
        { icon: ShieldCheck, text: "Fragile Item Handling" },
      ]}
    />

    <AlternatingSection
      reverse alt
      title="Safe Transportation Services"
      image={transportImg}
      imageAlt="Moving truck being loaded with goods"
      paragraphs={[
        "Our fleet of well-maintained trucks is equipped with GPS tracking. Our trained drivers follow safe driving protocols.",
        "All goods are insured during transit for your complete peace of mind.",
      ]}
      features={[
        { icon: Navigation, text: "GPS-Tracked Vehicles" },
        { icon: TruckIcon, text: "Trained Drivers" },
      ]}
    />

    <AlternatingSection
      title="Household Shifting Services"
      image={householdImg}
      imageAlt="Family moving to new home"
      paragraphs={[
        "Relocating your home doesn't have to be stressful. We handle everything from furniture to personal belongings.",
        "We serve Kotma, Anuppur, Bijuri, and all major cities in MP and CG.",
      ]}
    />

    <AlternatingSection
      reverse alt
      title="Office Relocation"
      image={officeImg}
      imageAlt="Office furniture and equipment being moved"
      paragraphs={[
        "Business moves require precision. We specialize in relocating offices with minimal downtime.",
        "Our project manager coordinates every aspect to get your team running at the new location quickly.",
      ]}
    />

    <AlternatingSection
      title="Car & Bike Transport"
      image={carBikeImg}
      imageAlt="Car and motorcycle being transported"
      paragraphs={[
        "We use enclosed carrier trucks and specialized crating to ensure your vehicle arrives without a scratch.",
        "Full insurance coverage across all major cities in Madhya Pradesh and Chhattisgarh.",
      ]}
      features={[
        { icon: Car, text: "Enclosed Carriers" },
        { icon: ShieldCheck, text: "Full Insurance" },
      ]}
    />

    <AlternatingSection
      reverse alt
      title="Warehouse & Storage"
      image={warehouseImg}
      imageAlt="Modern warehouse with storage racks"
      paragraphs={[
        "Secure short-term and long-term storage with 24/7 surveillance, fire safety, and pest control.",
        "Whether you're between moves or need extra space — our warehouse is the perfect solution.",
      ]}
      features={[
        { icon: Warehouse, text: "24/7 Surveillance" },
        { icon: ShieldCheck, text: "Climate Controlled" },
      ]}
    />

    <MovingProcess />
    <CTABanner />
    <Footer />
  </div>
);

export default Services;
