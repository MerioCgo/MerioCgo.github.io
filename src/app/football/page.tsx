import type { Metadata } from "next";
import BackToHub from "@/components/layout/BackToHub";
import Football from "@/components/sections/Football";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Football — The Akira Archive",
};

export default function FootballPage() {
  return (
    <main className="relative">
      <BackToHub />
      <Football />
      <Footer />
    </main>
  );
}
