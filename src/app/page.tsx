import Navbar from "@/components/Navbar";
import StoryHero from "@/components/StoryHero";
import Products from "@/components/Products";
import Features from "@/components/Features";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="reel-container">
      {/* Navigation is global */}
      <Navbar />
      
      {/* Storytelling introduction replaces the static hero */}
      <StoryHero />

      <section className="reel-section">
        <Products />
      </section>

      <section className="reel-section">
        <Features />
      </section>

      <section className="reel-section">
        <Location />
      </section>

      <section className="reel-section">
        <Contact />
      </section>

      <Footer />
    </main>
  );
}
