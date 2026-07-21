"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import StarField from "@/components/layout/StarField";
import { useMusic } from "@/context/MusicContext";

export default function IntroScreen() {
  const [entered, setEntered] = useState(false);
  const { start } = useMusic();

  // Lock page scroll while the opening screen is up, so nothing behind it
  // can be scrolled or interacted with before "Enter Archive" is pressed.
  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  const handleEnter = () => {
    start();
    setEntered(true);
  };

  return (
    <AnimatePresence>
      {!entered && (
        <motion.div
          key="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-navy-deep"
        >
          <StarField density={220} />
          <div
            aria-hidden="true"
            className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-glow-radial blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-6"
          >
            <span className="eyebrow mb-6">Welcome</span>
            <h1 className="heading-xl gradient-text">The Akira Archive</h1>
            <p className="body-text text-lg md:text-xl mt-6 max-w-md leading-relaxed">
              A collection of memories, stories, dreams, and creations.
            </p>

            <motion.button
              onClick={handleEnter}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="mt-12 inline-flex items-center gap-2 px-8 py-4 rounded-full font-accent text-sm tracking-wide bg-gradient-to-r from-glow-blue to-glow-purple text-white shadow-glow hover:shadow-glow-purple transition-shadow duration-300"
            >
              Enter Archive
              <ArrowRight size={16} />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
