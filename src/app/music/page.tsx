import type { Metadata } from "next";
import BackToHub from "@/components/layout/BackToHub";
import Music from "@/components/sections/Music";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Music — The Akira Archive",
};

export default function MusicPage() {
  return (
    <main className="relative">
      <BackToHub />
      <Music />
      <Footer />
    </main>
  );
}
