"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Story } from "@/types";

interface StoryReaderProps {
  story: Story | null;
  onClose: () => void;
}

export default function StoryReader({ story, onClose }: StoryReaderProps) {
  // Lock background scroll while the reader is open — the reader itself
  // handles its own internal vertical scroll.
  useEffect(() => {
    document.body.style.overflow = story ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [story]);

  return (
    <AnimatePresence>
      {story && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[70] bg-navy-deep overflow-y-auto"
        >
          {/* Sticky header */}
          <div className="sticky top-0 z-10 glass border-b border-white/[0.06] px-6 py-4 flex items-center justify-between">
            <div>
              <span className="eyebrow">{story.genre}</span>
              <h2 className="font-display text-lg md:text-xl text-ink mt-1">
                {story.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close story"
              className="w-10 h-10 rounded-full glass glass-hover flex items-center justify-center text-ink shrink-0"
            >
              <X size={20} />
            </button>
          </div>

          {/* Vertical scrolling content — Webtoon-style, no page flip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="max-w-2xl mx-auto px-0 md:px-6 pb-24"
          >
            {story.format === "panels" ? (
              <div className="flex flex-col">
                {story.content.map((panel, i) => (
                  <motion.img
                    key={i}
                    src={panel}
                    alt={`${story.title} — panel ${i + 1}`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-full block"
                  />
                ))}
              </div>
            ) : (
              <div className="px-6 md:px-0 pt-10 space-y-6">
                <p className="font-accent text-xs text-ink-faint tracking-widest uppercase">
                  {story.readingTime}
                </p>
                {story.content.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5 }}
                    className="body-text text-base md:text-lg leading-relaxed"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            )}

            <div className="text-center mt-16">
              <span className="eyebrow">— End —</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
