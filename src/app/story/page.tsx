import type { Metadata } from "next";
import BackToHub from "@/components/layout/BackToHub";
import StoryArchive from "@/components/sections/StoryArchive";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Story Archive — The Akira Archive",
};

export default function StoryPage() {
  return (
    <main className="relative">
      <BackToHub />
      <StoryArchive />
      <Footer />
    </main>
  );
}
