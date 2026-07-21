"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function BackToHub() {
  return (
    <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 pt-28 md:pt-36">
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-accent text-xs tracking-wide text-ink-dim hover:text-ink transition-colors duration-300"
        >
          <ArrowLeft size={14} />
          Back to Archive
        </Link>
      </motion.div>
    </div>
  );
}
