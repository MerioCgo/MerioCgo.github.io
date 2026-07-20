"use client";

import { motion } from "framer-motion";
import { CloudRain, Music2, Smile, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { journalEntries } from "@/data/journal";

export default function Journal() {
  return (
    <section id="journal" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="Jurnal"
          title="Pikiran, apa adanya"
          description="Apa aja yang lagi kepikiran, ditulis sebelum sempat mikir ulang buat nggak nulisnya."
        />

        <div className="space-y-10">
          {journalEntries.map((entry, i) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="glass glass-hover rounded-3xl p-8 md:p-10"
            >
              <span className="font-accent text-xs text-ink-faint tracking-widest uppercase">
                {entry.date}
              </span>
              <h3 className="font-display text-3xl md:text-4xl text-ink mt-3 mb-4 leading-tight">
                {entry.title}
              </h3>
              <p className="body-text text-base md:text-lg leading-relaxed mb-6">
                {entry.excerpt}
              </p>

              <div className="flex flex-wrap gap-5 text-xs font-accent text-ink-dim">
                <span className="flex items-center gap-1.5">
                  <Smile size={14} className="text-glow-blue" /> {entry.mood}
                </span>
                <span className="flex items-center gap-1.5">
                  <CloudRain size={14} className="text-glow-blue" /> {entry.weather}
                </span>
                <span className="flex items-center gap-1.5">
                  <Music2 size={14} className="text-glow-blue" /> {entry.music}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} className="text-glow-blue" /> {entry.readingTime}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}