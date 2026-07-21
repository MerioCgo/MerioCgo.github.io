import type { Metadata } from "next";
import BackToHub from "@/components/layout/BackToHub";
import Dreams from "@/components/sections/Dreams";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Dreams — The Akira Archive",
};

export default function DreamsPage() {
  return (
    <main className="relative">
      <BackToHub />
      <Dreams />
      <Footer />
    </main>
  );
}
