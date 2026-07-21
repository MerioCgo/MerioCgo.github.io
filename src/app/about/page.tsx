import type { Metadata } from "next";
import BackToHub from "@/components/layout/BackToHub";
import About from "@/components/sections/About";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "About — The Akira Archive",
};

export default function AboutPage() {
  return (
    <main className="relative">
      <BackToHub />
      <About />
      <Footer />
    </main>
  );
}
