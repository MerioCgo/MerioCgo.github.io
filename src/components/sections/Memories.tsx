"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { memories } from "@/data/memories";

export default function Memories() {
  return (
    <section id="memories" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="Kenangan"
          title="Momen yang layak disimpan"
          description="Timeline dari hal-hal kecil sampai besar yang bentuk rumah ini jadi sekarang."
        />

        <div className="relative pl-8 md:pl-0">
          {/* Garis vertikal — tiap titiknya jadi "bintang" dalam motif kenangan */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-glow-blue/60 via-glow-purple/40 to-transparent md:-translate-x-1/2" />

          {memories.map((memory, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={`relative mb-16 md:w-1/2 ${
                  isLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:ml-auto"
                }`}
              >
                {/* Titik */}
                <span
                  className="absolute -left-8 md:left-auto top-2 w-3 h-3 rounded-full bg-glow-blue shadow-glow"
                  style={
                    isLeft
                      ? { right: "-1.65rem", left: "auto" }
                      : { left: "-1.65rem" }
                  }
                />

                <div className="glass glass-hover rounded-2xl overflow-hidden">
                  <img
                    src={memory.image}
                    alt={memory.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <span className="eyebrow">{memory.date}</span>
                    <h3 className="font-display text-xl text-ink mt-2 mb-2">
                      {memory.title}
                    </h3>
                    <p className="body-text text-sm">{memory.story}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}