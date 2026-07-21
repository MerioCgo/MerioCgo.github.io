import type { Metadata } from "next";
import { Space_Grotesk, Inter, Poppins } from "next/font/google";
import "./globals.css";
import CursorGlow from "@/components/layout/CursorGlow";
import Navbar from "@/components/layout/Navbar";
import IntroScreen from "@/components/layout/IntroScreen";
import MusicToggle from "@/components/layout/MusicToggle";
import { MusicProvider } from "@/context/MusicContext";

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
  title: "The Akira Archive",
  description:
    "A collection of memories, stories, dreams, and creations — a digital archive of everything I've made.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${poppins.variable}`}>
      <body className="font-body bg-navy antialiased">
        <MusicProvider>
          <IntroScreen />
          <CursorGlow />
          <Navbar />
          {children}
          <MusicToggle />
        </MusicProvider>
      </body>
    </html>
  );
}
