import Navbar from "@/components/Navbar";
import StoryHero from "@/components/StoryHero";
import ParallaxSection from "@/components/ParallaxSection";
import Products from "@/components/Products";
import Features from "@/components/Features";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      {/* Navigation is global */}
      <Navbar />
      
      {/* Storytelling introduction replaces the static hero */}
      <StoryHero />

      {/* Parallax papaya nature scene — scrolls between hero and menu */}
      <ParallaxSection />

      <section id="products" className="reel-section">
        <Products />
      </section>

      <section id="whyus" className="reel-section">
        <Features />
      </section>

      <section id="location" className="reel-section">
        <Location />
      </section>

      <section id="contact" className="reel-section">
        <Contact />
      </section>

      <Footer />
    </main>
  );
}
