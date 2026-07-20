"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/hooks/gsapSetup";
import { ArrowDown } from "lucide-react";
import StarField from "@/components/layout/StarField";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP-driven parallax on the ambient glow, tied to scroll —
    // this is the one place GSAP earns its keep over Framer Motion.
    const ctx = gsap.context(() => {
      gsap.to(glowRef.current, {
        yPercent: 40,
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-navy"
    >
      <StarField density={180} />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-glow-radial blur-3xl"
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="eyebrow mb-6"
        >
          Welcome to my digital home
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-medium text-6xl sm:text-8xl lg:text-[10rem] leading-none tracking-tight text-ink"
        >
          AKIRA HOME
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="body-text text-lg md:text-xl mt-8 max-w-xl leading-relaxed"
        >
          Every memory. <span className="text-ink">Every project.</span>{" "}
          Every dream.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-12"
        >
          <MagneticButton href="#about">
            Explore
            <ArrowDown size={16} />
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 text-ink-faint"
        aria-hidden="true"
      >
        <ArrowDown size={18} />
      </motion.div>
    </section>
  );
}
