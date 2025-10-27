import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Bio from "@/components/Bio";
import MusicPlayer from "@/components/MusicPlayer";
import TourSection from "@/components/TourSection";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div id="top">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <SiteHeader />
      <Hero />
      <main id="main">
        <Bio />
        <MusicPlayer />
        <TourSection />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
