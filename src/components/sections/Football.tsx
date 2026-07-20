"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { dreamFormation } from "@/data/players";

export default function Football() {
  const [active, setActive] = useState<string | null>(null);
  const activePlayer = dreamFormation.find((p) => p.id === active);

  return (
    <section id="football" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="Football"
          title="My dream lineup"
          description="A 4-3-3 built from years of watching, arguing about, and loving this game. Tap a player."
        />

        <div className="glass rounded-3xl p-4 md:p-8">
          <div
            className="relative w-full rounded-2xl overflow-hidden border border-white/10"
            style={{
              aspectRatio: "2 / 3",
              background:
                "repeating-linear-gradient(180deg, #0f1a33 0px, #0f1a33 60px, #101c38 60px, #101c38 120px)",
            }}
          >
            {/* Field markings */}
            <div className="absolute inset-4 border border-white/15 rounded-lg" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-white/15" />
            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-40 h-16 border border-white/15 border-t-0" />
            <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-40 h-16 border border-white/15 border-b-0" />

            {dreamFormation.map((player, i) => (
              <motion.button
                key={player.id}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                onClick={() => setActive(player.id)}
                style={{
                  left: `${player.x}%`,
                  bottom: `${player.y}%`,
                }}
                className="absolute -translate-x-1/2 translate-y-1/2 flex flex-col items-center gap-1 group"
              >
                <span
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-[10px] font-accent font-semibold border-2 transition-all ${
                    active === player.id
                      ? "bg-gradient-to-r from-glow-blue to-glow-purple border-white text-white shadow-glow scale-110"
                      : "bg-navy-deep border-white/30 text-ink-dim group-hover:border-glow-blue"
                  }`}
                >
                  {player.position}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Selected player info */}
          <motion.div
            key={activePlayer?.id || "none"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-center min-h-[3rem]"
          >
            {activePlayer ? (
              <>
                <p className="font-display text-xl text-ink">{activePlayer.name}</p>
                <p className="font-accent text-xs text-ink-dim uppercase tracking-widest">
                  {activePlayer.position}
                </p>
              </>
            ) : (
              <p className="body-text text-sm">Tap any position to see who plays there.</p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
