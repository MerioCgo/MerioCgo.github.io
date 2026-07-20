"use client";

import { useEffect, useRef } from "react";

interface StarFieldProps {
  density?: number;
  className?: string;
}

/**
 * Renders a soft field of twinkling stars on a canvas.
 * Used as the atmospheric backdrop for the Hero and Footer,
 * tying the "every memory is a star" motif together.
 */
export default function StarField({ density = 140, className = "" }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const stars = Array.from({ length: density }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.3,
      speed: Math.random() * 0.015 + 0.003,
      phase: Math.random() * Math.PI * 2,
    }));

    let frame: number;
    let t = 0;

    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);
      stars.forEach((s) => {
        const twinkle = 0.4 + Math.sin(t * s.speed + s.phase) * 0.6;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 234, 243, ${Math.max(0.15, twinkle)})`;
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    draw();

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
