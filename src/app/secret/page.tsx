"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import StarField from "@/components/layout/StarField";

export default function SecretRoom() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-navy-deep px-6 text-center">
      <StarField density={220} />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 glass rounded-3xl p-10 md:p-16 max-w-lg"
      >
        <span className="eyebrow">You found it</span>
        <h1 className="heading-lg mt-4 gradient-text">The Secret Room</h1>
        <p className="body-text mt-6 leading-relaxed">
          Not everything about a home is meant to be on the main floor. This
          is the quiet corner — unfinished ideas, private thoughts, and one
          honest confession: I built this whole site partly to teach myself
          what "premium" actually means in code, not just in Figma.
        </p>
        <p className="body-text mt-4 leading-relaxed">
          Thanks for being curious enough to click five times. That says
          something good about you.
        </p>

        <Link
          href="/"
          className="inline-block mt-8 px-6 py-3 rounded-full font-accent text-sm bg-white/[0.06] border border-white/10 text-ink hover:bg-white/[0.1] transition-colors"
        >
          Back to the house
        </Link>
      </motion.div>
    </main>
  );
}
