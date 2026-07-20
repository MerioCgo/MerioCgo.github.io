"use client";

import { useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
}

/**
 * A button that subtly follows the cursor within its bounds,
 * creating a "magnetic" premium feel on hover.
 */
export default function MagneticButton({
  children,
  onClick,
  href,
  className,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.35, y: y * 0.35 });
  };

  const reset = () => setPos({ x: 0, y: 0 });

  const Comp: any = href ? motion.a : motion.button;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.3 }}
      className="inline-block"
    >
      <Comp
        href={href}
        onClick={onClick}
        whileTap={{ scale: 0.96 }}
        className={clsx(
          "relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-accent text-sm tracking-wide",
          "bg-gradient-to-r from-glow-blue to-glow-purple text-white shadow-glow",
          "transition-shadow duration-300 hover:shadow-glow-purple",
          className
        )}
      >
        {children}
      </Comp>
    </motion.div>
  );
}
