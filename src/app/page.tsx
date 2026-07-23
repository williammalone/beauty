import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { FeaturedLooks } from "@/components/FeaturedLooks";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <FeaturedLooks />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
