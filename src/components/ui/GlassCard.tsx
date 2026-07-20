import { ReactNode } from "react";
import clsx from "clsx";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div className={clsx("glass glass-hover rounded-3xl", className)}>
      {children}
    </div>
  );
}
