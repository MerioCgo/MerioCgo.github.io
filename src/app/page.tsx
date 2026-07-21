import Hero from "@/components/sections/Hero";
import ArchiveGrid from "@/components/sections/ArchiveGrid";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <ArchiveGrid />
      <Footer />
    </main>
  );
}
