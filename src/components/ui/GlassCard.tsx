"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** Set false to disable the subtle hover lift (e.g. inside another hoverable parent). */
  hoverLift?: boolean;
}

export default function GlassCard({
  children,
  className,
  hoverLift = true,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -4 } : undefined}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={clsx("glass glass-hover rounded-3xl", className)}
    >
      {children}
    </motion.div>
  );
}
