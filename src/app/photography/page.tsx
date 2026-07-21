import type { Metadata } from "next";
import BackToHub from "@/components/layout/BackToHub";
import Gallery from "@/components/sections/Gallery";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Photography — The Akira Archive",
};

export default function PhotographyPage() {
  return (
    <main className="relative">
      <BackToHub />
      <Gallery />
      <Footer />
    </main>
  );
}
