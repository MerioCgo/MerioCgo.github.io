import type { Metadata } from "next";
import { Space_Grotesk, Inter, Poppins } from "next/font/google";
import "./globals.css";
import CursorGlow from "@/components/layout/CursorGlow";
import Navbar from "@/components/layout/Navbar";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "AKIRA'S HOUSE",
  description:
    "A digital home — memories, artworks, thoughts, projects, dreams, and music, all in one place.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${poppins.variable}`}>
      <body className="font-body bg-navy antialiased">
        <CursorGlow />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
