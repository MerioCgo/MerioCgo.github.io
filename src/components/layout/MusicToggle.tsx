"use client";

import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useMusic } from "@/context/MusicContext";

export default function MusicToggle() {
  const { isOn, toggle, hasEntered } = useMusic();

  // Stay out of the way until the archive has actually been entered.
  if (!hasEntered) return null;

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      onClick={toggle}
      aria-label={isOn ? "Turn music off" : "Turn music on"}
      aria-pressed={isOn}
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full glass glass-hover shadow-glow flex items-center justify-center text-ink"
    >
      {isOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </motion.button>
  );
}
