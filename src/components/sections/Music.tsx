"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { albums, playlist } from "@/data/music";

export default function Music() {
  const [playing, setPlaying] = useState(false);
  const [activeAlbum, setActiveAlbum] = useState(albums[0]);

  return (
    <section id="music" className="section-padding relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-aurora rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <SectionHeading
          eyebrow="Musik"
          title="Soundtrack dari semua ini"
          description="Lagu yang lagi sering diputar akhir-akhir ini, sama album yang nggak pernah absen dari playlist."
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Vinyl player */}
          <div className="flex flex-col items-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <motion.div
                animate={playing ? { rotate: 360 } : {}}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="w-full h-full rounded-full bg-navy-deep border border-white/10 shadow-glow flex items-center justify-center relative"
                style={{
                  backgroundImage:
                    "repeating-radial-gradient(circle, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 2px, transparent 6px)",
                }}
              >
                <img
                  src={activeAlbum.cover}
                  alt={activeAlbum.title}
                  className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-4 border-navy-deep"
                />
              </motion.div>
            </div>

            <div className="text-center mt-6">
              <p className="font-display text-xl text-ink">{activeAlbum.title}</p>
              <p className="body-text text-sm">{activeAlbum.artist}</p>
            </div>

            <button
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Jeda" : "Putar"}
              className="mt-6 w-14 h-14 rounded-full bg-gradient-to-r from-glow-blue to-glow-purple flex items-center justify-center shadow-glow hover:shadow-glow-purple transition-shadow"
            >
              {playing ? (
                <Pause size={20} className="text-white" />
              ) : (
                <Play size={20} className="text-white ml-0.5" />
              )}
            </button>

            {/* Pemilih album */}
            <div className="flex gap-3 mt-8 flex-wrap justify-center">
              {albums.map((album) => (
                <button
                  key={album.id}
                  onClick={() => setActiveAlbum(album)}
                  className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all ${
                    activeAlbum.id === album.id
                      ? "border-glow-blue scale-110"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={album.cover} alt={album.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Playlist */}
          <div className="glass rounded-3xl p-6 md:p-8">
            <p className="font-accent text-xs tracking-widest uppercase text-ink-dim mb-4">
              Playlist Favorit
            </p>
            <ul className="divide-y divide-white/[0.06]">
              {playlist.map((song, i) => (
                <li
                  key={song.id}
                  className="flex items-center justify-between py-3 group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-accent text-xs text-ink-faint w-4">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-body text-sm text-ink group-hover:text-glow-blue transition-colors">
                        {song.title}
                      </p>
                      <p className="font-accent text-xs text-ink-faint">{song.artist}</p>
                    </div>
                  </div>
                  <span className="font-accent text-xs text-ink-faint">{song.duration}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}