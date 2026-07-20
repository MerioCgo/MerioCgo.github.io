"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { dreams as initialDreams } from "@/data/dreams";

export default function Dreams() {
  const [dreams, setDreams] = useState(initialDreams);

  const toggle = (id: string) => {
    setDreams((prev) =>
      prev.map((d) => (d.id === id ? { ...d, done: !d.done } : d))
    );
  };

  const doneCount = dreams.filter((d) => d.done).length;
  const progress = Math.round((doneCount / dreams.length) * 100);

  return (
    <section id="dreams" className="section-padding relative">
      <div className="max-w-2xl mx-auto">
        <SectionHeading
          eyebrow="Dreams"
          title="The bucket list"
          description="Some checked off, some still waiting. Feel free to imagine tapping along with me."
        />

        {/* Progress bar */}
        <div className="mb-10">
          <div className="flex justify-between mb-2">
            <span className="font-accent text-xs text-ink-dim tracking-wide">Progress</span>
            <span className="font-accent text-xs text-ink-dim tracking-wide">{progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-glow-blue to-glow-purple"
            />
          </div>
        </div>

        <ul className="space-y-3">
          {dreams.map((dream, i) => (
            <motion.li
              key={dream.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <button
                onClick={() => toggle(dream.id)}
                className="w-full flex items-center gap-4 glass glass-hover rounded-2xl px-5 py-4 text-left"
              >
                <span
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-300 ${
                    dream.done
                      ? "bg-gradient-to-r from-glow-blue to-glow-purple border-transparent"
                      : "border-white/20"
                  }`}
                >
                  {dream.done && <Check size={14} className="text-white" />}
                </span>
                <span
                  className={`font-body text-sm md:text-base transition-colors ${
                    dream.done ? "text-ink-faint line-through" : "text-ink"
                  }`}
                >
                  {dream.label}
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
