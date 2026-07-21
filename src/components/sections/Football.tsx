"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { dreamFormation } from "@/data/players";
import { Player } from "@/types";

function PlayerPhoto({ player }: { player: Player }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    // Graceful fallback -- a silhouette icon on a gradient field, never a
    // text-letter monogram. Swapped automatically for a real photo once
    // one exists at the path in src/data/players.ts.
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-soft to-navy-deep">
        <User size={44} strokeWidth={1.2} className="text-ink-faint" />
      </div>
    );
  }

  return (
    <img
      src={player.photo}
      alt={player.name}
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
  );
}

export default function Football() {
  const [active, setActive] = useState<string | null>(null);
  const activePlayer = dreamFormation.find((p) => p.id === active);

  return (
    <section id="football" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Football"
          title="My dream lineup"
          description="A 4-3-3 built from years of watching, arguing about, and loving this game. Tap a position on the pitch, or browse the squad cards below."
        />

        {/* Tactical pitch */}
        <div className="glass rounded-3xl p-4 md:p-8 mb-14 max-w-2xl mx-auto">
          <div
            className="relative w-full rounded-2xl overflow-hidden border border-white/10"
            style={{
              aspectRatio: "2 / 3",
              background:
                "repeating-linear-gradient(180deg, #0f1a33 0px, #0f1a33 60px, #101c38 60px, #101c38 120px)",
            }}
          >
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
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActive(player.id)}
                style={{ left: `${player.x}%`, bottom: `${player.y}%` }}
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
                  {activePlayer.position} · #{activePlayer.number}
                </p>
              </>
            ) : (
              <p className="body-text text-sm">Tap any position to see who plays there.</p>
            )}
          </motion.div>
        </div>

        {/* Premium squad cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {dreamFormation.map((player, i) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative glass rounded-2xl overflow-hidden cursor-default"
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <PlayerPhoto player={player} />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent" />

                <span className="absolute top-3 left-3 font-display text-2xl text-white/90 drop-shadow">
                  {player.number}
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-accent tracking-wide glass text-ink">
                  {player.position}
                </span>

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-display text-base text-white leading-tight">
                    {player.name}
                  </p>
                  {player.club && (
                    <p className="font-accent text-[10px] text-white/60 uppercase tracking-widest mt-1">
                      {player.club}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
