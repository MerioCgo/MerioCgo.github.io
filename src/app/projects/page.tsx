import type { Metadata } from "next";
import BackToHub from "@/components/layout/BackToHub";
import Projects from "@/components/sections/Projects";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Projects — The Akira Archive",
};

export default function ProjectsPage() {
  return (
    <main className="relative">
      <BackToHub />
      <Projects />
      <Footer />
    </main>
  );
}
