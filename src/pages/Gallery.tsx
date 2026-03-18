import TopHeader from "@/components/TopHeader";
import Navbar from "@/components/Navbar";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

const Gallery = () => (
  <div className="min-h-screen">
    <TopHeader />
    <Navbar />
    <div className="bg-primary text-primary-foreground py-20 px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Gallery</h1>
      <p className="text-primary-foreground/80 max-w-2xl mx-auto">See our professional packing, moving, and logistics work in action.</p>
    </div>
    <GallerySection disableAnimation />
    <Footer />
  </div>
);

export default Gallery;
