"use client";

import { useEffect, useRef } from "react";

/**
 * A soft radial glow that follows the cursor, giving the whole page
 * an ambient, alive feeling. Disabled automatically on touch devices
 * and respects prefers-reduced-motion.
 */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduceMotion) return;

    const el = ref.current;
    if (!el) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let curX = x;
    let curY = y;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    let frame: number;
    const animate = () => {
      curX += (x - curX) * 0.12;
      curY += (y - curY) * 0.12;
      el.style.transform = `translate3d(${curX - 200}px, ${curY - 200}px, 0)`;
      frame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 w-[400px] h-[400px] rounded-full z-[1] hidden md:block"
      style={{
        background:
          "radial-gradient(circle, rgba(76,141,255,0.10) 0%, rgba(155,107,255,0.05) 40%, transparent 70%)",
        willChange: "transform",
      }}
    />
  );
}
