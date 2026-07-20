import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Gallery from "@/components/sections/Gallery";
import Memories from "@/components/sections/Memories";
import Projects from "@/components/sections/Projects";
import Journal from "@/components/sections/Journal";
import Music from "@/components/sections/Music";
import Football from "@/components/sections/Football";
import Dreams from "@/components/sections/Dreams";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <About />
      <Gallery />
      <Memories />
      <Projects />
      <Journal />
      <Music />
      <Football />
      <Dreams />
      <Footer />
    </main>
  );
}
